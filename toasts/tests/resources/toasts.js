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
