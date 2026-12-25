// Shared helpers for the image placeholder tests.
'use strict';

// Images far below the viewport with loading="lazy" never load, so they wait until a test sets loading="eager".
function fixture(t, html) {
  const container = document.createElement('div');
  container.style.cssText = 'position: absolute; top: 100000px';
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  return (id) => document.getElementById(id);
}

// A new image URL each time, so no image is already in the cache. The time makes it new when the page is loaded again
// too: a test runner that runs a file twice in one browser otherwise gets the first run's images from memory.
let imageSerial = 0;
const freshImage = () => `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="4" height="3"><!--${location.pathname} ${performance.timeOrigin} ${++imageSerial}--></svg>`)}`;
const BROKEN_IMAGE = 'data:image/png;base64,AAAA';

const nextTask = () => new Promise((resolve) => setTimeout(resolve, 0));
const eventOn = (element, type) => new Promise((resolve) => element.addEventListener(type, resolve, { once: true }));

// Everything below was added with tests/REQUIREMENTS.md. The helpers above are unchanged.

const SPEC = 'https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/';

// The computed value of image-placeholder, and the computed style of the element's ::image-placeholder.
const imagePlaceholder = (element) => getComputedStyle(element).getPropertyValue('image-placeholder');
const placeholderStyle = (element) => getComputedStyle(element, '::image-placeholder');

// The user agent style sheet gives ::image-placeholder opacity 0 on every element that is not showing its
// placeholder (#ua-styles), so with no author opacity the computed opacity says whether the placeholder is showing
// (#showing): "1" while it is, "0" when it is not.
const placeholderOpacity = (element) => placeholderStyle(element).opacity;

// The placeholder fades in and out: the user agent style sheet gives it "transition: opacity 0.2s" (#ua-styles). These
// are the fades running on the element's ::image-placeholder now, and the opacity once they have finished.
function placeholderFades(element) {
  placeholderOpacity(element); // Style is up to date, so a fade that is due has started.
  return element.getAnimations({ subtree: true }).filter((animation) => animation.effect?.pseudoElement === '::image-placeholder');
}
async function settledOpacity(element) {
  await Promise.all(placeholderFades(element).map((animation) => animation.finished.catch(() => {})));
  return placeholderOpacity(element);
}
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// The used value of a system color such as GrayText.
function systemColor(t, name) {
  const probe = document.createElement('span');
  probe.style.color = name;
  document.body.append(probe);
  t.add_cleanup(() => probe.remove());
  return getComputedStyle(probe).color;
}

// A precondition for the subtests that check what a placeholder must not change: the element is waiting for its
// image and its image-placeholder is not none, which is when the user agent paints one (#painting). A browser
// without the feature fails here, so those subtests can't pass because nothing happens.
function assert_waiting_with_placeholder(element, name) {
  assert_true(element.matches(':loading'), `precondition: ${name} is waiting for its image, so it matches :loading (#waiting)`);
  assert_not_equals(imagePlaceholder(element), '', `precondition: ${name} has a computed image-placeholder (#the-image-placeholder-property)`);
  assert_not_equals(imagePlaceholder(element), 'none', `precondition: ${name} has a placeholder, so one is painted while it waits (#painting)`);
}

// Resolves once condition() is true. It fails the test, with the description, if that takes longer than the limit.
async function waitFor(t, condition, description, limit = 3000) {
  const end = performance.now() + limit;
  for (;;) {
    if (condition()) return;
    if (performance.now() > end) assert_unreached(`${description} (waited ${limit}ms)`);
    await new Promise((resolve) => t.step_timeout(resolve, 20));
  }
}
const wait = (t, ms) => new Promise((resolve) => t.step_timeout(resolve, ms));

// The promise's value. It fails the test, with the description, if the promise hasn't settled within the limit.
function within(t, promise, description, limit = 3000) {
  return Promise.race([promise, new Promise((resolve, reject) => {
    t.step_timeout(() => reject(new Error(`${description} (waited ${limit}ms)`)), limit);
  })]);
}
const twoFrames = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));

// An image that fails to decode, with a new URL each time: the browser remembers that BROKEN_IMAGE failed, so a
// lazy img with it can fail at once instead of waiting.
const freshBrokenImage = () => `data:image/png,not-a-png-${encodeURIComponent(location.pathname)}-${performance.timeOrigin}-${++imageSerial}`;

// A small video, 32 by 24 pixels and under a second long, that every browser with WebM can play. Each URL is new.
let videoSerial = 0;
const freshVideo = () => `resources/frame.webm?${location.pathname.split('/').pop()}-${performance.timeOrigin}-${++videoSerial}`;

// Requests the test holds back, for images, posters, and videos that have to stay in the middle of loading: nothing
// arrives until the test sends it. tests/held-worker.js, a service worker, answers them. hold = await holdRequests(t);
// then hold(path, type) returns { url, send(n), finish(), fail(), status(code), request() }: send(n) sends the file's
// bytes up to offset n, finish() the rest, fail() is a network error, and status(404) answers with that status.
// request() resolves, once the browser has asked for the URL, with what the request was like: { destination, mode,
// credentials, referrer, referrerPolicy }. Every held request is failed when the test ends, so nothing keeps loading
// into the next test.
let holdSerial = 0;
async function holdRequests(t) {
  // A web-platform-tests server gives a secure context only to files named .https.html, and service workers need one.
  assert_true(isSecureContext, 'precondition: this test holds its requests back with a service worker, which needs a secure context: its file is named .https.html');
  assert_true('serviceWorker' in navigator, 'this test needs a service worker to hold requests back (a secure context)');
  const registration = await navigator.serviceWorker.register('held-worker.js');
  if (!navigator.serviceWorker.controller) {
    await new Promise((resolve) => navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true }));
  }
  const worker = navigator.serviceWorker.controller;
  const tell = (message) => new Promise((resolve) => {
    const channel = new MessageChannel();
    channel.port1.onmessage = resolve;
    worker.postMessage(message, [channel.port2]);
  });
  const open = new Set();
  t.add_cleanup(async () => {
    const soon = new Promise((resolve) => setTimeout(resolve, 500));
    await Promise.race([Promise.all([...open].map((id) => tell({ hold: id, fail: true }))), soon]);
    await registration.unregister();
  });
  return (path, type) => {
    const id = `${location.pathname.split('/').pop()}-${++holdSerial}-${Date.now()}`;
    open.add(id);
    return {
      url: `${path}?hold=${encodeURIComponent(id)}&type=${encodeURIComponent(type)}`,
      send: (offset) => tell({ hold: id, send: offset }),
      finish: () => { open.delete(id); return tell({ hold: id, finish: true }); },
      fail: () => { open.delete(id); return tell({ hold: id, fail: true }); },
      status: (code) => { open.delete(id); return tell({ hold: id, status: code }); },
      request: () => tell({ hold: id, describe: true }).then((event) => event.data),
    };
  };
}

// The held files. progressive.jpg is a progressive JPEG, 96 by 72: its first scan, a rough version of the whole image,
// ends at byte 376 of 2328, and the second scan starts at byte 411, so the first 420 bytes hold a whole first pass and
// tell the decoder that it is over. Its first 300 bytes hold the header and less than half of the first scan, which
// starts at byte 234: the image's size is known, and at most the top rows of the rough version are there.
// baseline.jpg is the same picture as a baseline JPEG, which arrives top row first:
// its header ends at byte 337 of 2158, so its first 1200 bytes hold only the top half.
const PROGRESSIVE = { path: 'resources/progressive.jpg', type: 'image/jpeg', header: 234, startOfFirstScan: 300, firstPass: 420, size: 2328 };
const BASELINE = { path: 'resources/baseline.jpg', type: 'image/jpeg', header: 337, topRows: 1200, size: 2158 };
const PREVIEW = { path: 'resources/preview.png', type: 'image/png', size: 520 };
const VIDEO = { path: 'resources/frame.webm', type: 'video/webm', size: 1608 };
