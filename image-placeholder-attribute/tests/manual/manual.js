// Shared by the manual pages in this folder. Each page has steps a person checks by eye or with a screen reader:
//
//   <div class="step" id="spins"><h2>1. The spinner turns</h2><p>What to look for.</p></div>
//
// and a script that sets the page up and names each step's precondition:
//
//   manual(async () => { …set up, with held() images… }, { spins: () => assert_showing(img, 'spinner') });
//
// The set-up runs first. Then script checks each step's precondition: that the browser has the feature and the
// element is really showing its placeholder. In a browser without the feature nothing is painted, and for some steps
// "nothing" is what a person can't tell from the right result, so there the step fails at once and its Pass and Fail
// buttons are disabled. Every step is a subtest; it passes or fails when the tester presses a button.
//
// The pages need images that are still arriving. ../held-worker.js, a service worker, answers every URL that has
// ?hold=<id> and sends nothing until the page tells it to, so the pages need a secure context (https, or localhost).
'use strict';

const SPEC = 'https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/';

let heldSerial = 0;
async function holdReady() {
  assert_true(isSecureContext, 'precondition: this page needs a secure context for the service worker that holds images back, so open it over https or from localhost');
  assert_true('serviceWorker' in navigator, 'precondition: this page needs a service worker to hold images back, so open it over https or from localhost');
  await navigator.serviceWorker.register('../held-worker.js');
  if (!navigator.serviceWorker.controller) {
    await new Promise((resolve) => navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true }));
  }
}
// An image, a poster, or a video that arrives only when the page says so: { url, send(n), finish(), fail() }.
function held(file, type) {
  const id = `manual-${location.pathname.split('/').pop()}-${++heldSerial}-${Date.now()}`;
  const tell = (message) => new Promise((resolve) => {
    const channel = new MessageChannel();
    channel.port1.onmessage = resolve;
    navigator.serviceWorker.controller.postMessage({ hold: id, ...message }, [channel.port2]);
  });
  return {
    url: `../resources/${file}?hold=${encodeURIComponent(id)}&type=${encodeURIComponent(type)}`,
    send: (offset) => tell({ send: offset }),
    finish: () => tell({ finish: true }),
    fail: () => tell({ fail: true }),
  };
}
const frames = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Preconditions. Each throws, with what the spec expects, when this browser can't pass the step.
function assert_supported() {
  assert_true('placeholder' in HTMLImageElement.prototype,
    'precondition: this browser should support the placeholder attribute, "HTMLImageElement includes ImagePlaceholder" (#the-idl-attribute)');
  assert_true(CSS.supports('image-placeholder', 'spinner'), 'precondition: this browser should support the image-placeholder property (#the-image-placeholder-property)');
  assert_true(CSS.supports('selector(::image-placeholder)'), 'precondition: this browser should support ::image-placeholder (#the-pseudo-element)');
}
const imagePlaceholder = (element) => getComputedStyle(element).getPropertyValue('image-placeholder');
const placeholderStyle = (element) => getComputedStyle(element, '::image-placeholder');
// The element has that image-placeholder, is waiting for its image, and is showing its placeholder: the user agent
// style sheet gives ::image-placeholder opacity 0 on every element that is not showing its placeholder (#ua-styles).
function assert_showing(element, value, name = `<${element.localName}${element.id ? ` id="${element.id}"` : ''}>`) {
  assert_supported();
  if (value !== undefined) assert_equals(imagePlaceholder(element), value, `precondition: ${name} should have image-placeholder: ${value} (#the-content-attribute)`);
  if (element.matches('img, video')) assert_true(element.matches(':loading'), `precondition: ${name} should be waiting for its image, so it matches :loading (#waiting)`);
  assert_equals(placeholderStyle(element).opacity, '1', `precondition: ${name} should be showing its placeholder: its ::image-placeholder has opacity 1 (#showing, #ua-styles)`);
}
function assert_not_showing(element, name = `<${element.localName}${element.id ? ` id="${element.id}"` : ''}>`) {
  assert_supported();
  assert_not_equals(imagePlaceholder(element), 'none', `precondition: ${name} should have a placeholder (#the-content-attribute)`);
  assert_equals(placeholderStyle(element).opacity, '0', `precondition: ${name} should not be showing its placeholder: its ::image-placeholder has opacity 0 (#showing, #ua-styles)`);
}

function manual(setUp, preconditions) {
  // The set-up starts after the load event: an image that is held back would otherwise hold the load event back too.
  const loaded = new Promise((resolve) => { if (document.readyState === 'complete') resolve(); else addEventListener('load', () => resolve()); });
  const ready = (async () => { await loaded; await setUp(); await frames(); await pause(300); })();
  ready.catch(() => {});
  for (const step of document.querySelectorAll('.step')) {
    const title = step.querySelector('h2').textContent.replace(/^\d+\.\s*/, '');
    const pass = document.createElement('button');
    const fail = document.createElement('button');
    pass.textContent = 'Pass';
    fail.textContent = 'Fail';
    pass.disabled = fail.disabled = true; // Until the precondition has been checked.
    const note = document.createElement('p');
    note.className = 'precondition';
    step.append(pass, fail, note);
    const blocked = (error) => {
      pass.disabled = fail.disabled = true;
      step.dataset.result = 'fail';
      note.textContent = `Failed before you could check it: ${error.message}`;
      throw error;
    };
    const checked = ready.then(async () => {
      const precondition = preconditions[step.id];
      assert_equals(typeof precondition, 'function', `the step #${step.id} should have a precondition`);
      await precondition();
      pass.disabled = fail.disabled = false;
    }).catch(blocked);
    checked.catch(() => {});
    // The answer can be given in any order: the subtests run one at a time and wait for theirs.
    const answer = new Promise((resolve, reject) => {
      pass.onclick = () => { step.dataset.result = 'pass'; resolve(); };
      fail.onclick = () => { step.dataset.result = 'fail'; reject(new Error('the tester saw a different result than the step describes')); };
    });
    answer.catch(() => {});
    promise_test(() => checked.then(() => answer), title);
  }
}
