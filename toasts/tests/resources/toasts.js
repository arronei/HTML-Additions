'use strict';
// Helpers shared by the toast tests.

// Adds the markup for one test, and returns a function that finds its elements by ID.
function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  return (id) => document.getElementById(id);
}

const isOpen = (el) => el.matches(':popover-open');
const nextEvent = (el, type) => new Promise((resolve) => el.addEventListener(type, resolve, { once: true }));
const wait = (t, ms) => new Promise((resolve) => t.step_timeout(resolve, ms));

// Waits until toasts that can be displayed have been: they are at a rendering update, not at showPopover().
async function rendered() {
  for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame);
}

// Shows toasts in order. It first checks that the browser has the feature, so a test that then checks that nothing
// happened can't pass without it: there, popover="toast" is popover="manual".
async function show(...toasts) {
  for (const toast of toasts) {
    assert_equals(toast.popover, 'toast', 'the toast keyword is supported (#the-toast-state)');
    toast.showPopover();
  }
  await rendered();
}

// Longer than any browser should show a one-word toast that nothing holds.
const LONG_ENOUGH = 20_000;
const goes = (t, toast) => Promise.race([
  nextEvent(toast, 'toggle').then(() => !isOpen(toast)),
  wait(t, LONG_ENOUGH).then(() => false),
]);

// ---- For the subtests added after the first ones ----

const isShown = (el) => el.checkVisibility();
const ids = (elements) => elements.map(({ id }) => id).join(' ');
const rectOf = (el) => el.getBoundingClientRect();

// The element that a click in the middle of `el` would reach.
function hitTest(el) {
  const { left, top, width, height } = rectOf(el);
  return el.ownerDocument.elementFromPoint(left + width / 2, top + height / 2);
}

// Every beforetoggle and toggle event at an element, as "type old-state new-state", in a list that grows.
function toggleEvents(el) {
  const events = [];
  for (const type of ['beforetoggle', 'toggle']) el.addEventListener(type, (e) => { if (e.target === el) events.push(`${type} ${e.oldState} ${e.newState}`); });
  return events;
}
const SHOWN_EVENTS = ['beforetoggle closed open', 'toggle closed open'];
const HIDDEN_EVENTS = ['beforetoggle open closed', 'toggle open closed'];

// Fails in a browser without the feature. For subtests that don't call show() first.
const assertSupported = (el = Object.assign(document.createElement('div'), { popover: 'toast' })) =>
  assert_equals(el.popover, 'toast', 'the toast keyword is supported (#the-toast-state)');

// For subtests about time: the toasts of a window that isn't the one the user is working in are held (#clock).
const assertWindowHasFocus = () => assert_true(document.hasFocus(), 'precondition: this window has the focus, so its toasts aren\'t held for that (#clock)');

// A page in a frame, so that its document has a toast list, a stack, and clocks of its own. Resolves to what a test needs
// from it. With ?polyfill in the test's URL, the frame loads the polyfill too. `at` puts it at that place in the viewport.
async function framed(t, html, { width = 300, height = 200, root = {}, at = null } = {}) {
  assertSupported();
  const element = document.createElement('iframe');
  element.style.cssText = `width: ${width}px; height: ${height}px; border: 0; vertical-align: top;`;
  if (at) Object.assign(element.style, { position: 'fixed', left: `${at[0]}px`, top: `${at[1]}px` });
  element.src = `resources/frame.html${location.search}`;
  const loaded = nextEvent(element, 'load');
  document.body.append(element);
  t.add_cleanup(() => element.remove());
  await loaded;
  const doc = element.contentDocument;
  for (const [name, value] of Object.entries(root)) doc.documentElement.setAttribute(name, value);
  doc.body.innerHTML = html;
  return {
    element, doc,
    $: (id) => doc.getElementById(id),
    // The middle of an element of the frame, in this page's viewport, for pointer actions.
    point(el) {
      const frame = rectOf(element);
      const { left, top, width, height } = rectOf(el);
      return [Math.round(frame.left + left + width / 2), Math.round(frame.top + top + height / 2)];
    },
  };
}
