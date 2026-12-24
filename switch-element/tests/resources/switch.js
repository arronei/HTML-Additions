// Shared by the switch element tests.
'use strict';

// Adds the markup to the page until the test ends, and returns a querySelector for it. It waits a microtask, which
// changes nothing in a browser that implements the spec and lets a polyfill see the new elements.
async function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  await Promise.resolve();
  return (selector) => container.querySelector(selector);
}

// Records the click, input, and change events that reach an element, with the state of the switch they fired at.
function recordEvents(element, types = ['click', 'input', 'change']) {
  const events = [];
  for (const type of types) {
    element.addEventListener(type, (event) => events.push(`${type} ${event.target.id} ${event.target.checked}`));
  }
  return events;
}

// What a form would submit.
const submission = (form) => new URLSearchParams(new FormData(form)).toString();

// Turns off the default transition, so the parts are in place at once.
const still = '<style>switch { transition: none; }</style>';

// Presses the primary button on the element, moves the pointer by each offset in turn, and lets go.
function drag(element, ...offsets) {
  const actions = new test_driver.Actions().pointerMove(0, 0, { origin: element }).pointerDown();
  for (const [x, y] of offsets) actions.pointerMove(x, y, { origin: element });
  return actions.pointerUp().send();
}

// The precondition of every subtest that checks that something is ignored or doesn't change: in a browser without the
// feature, a switch is an unknown element, and most of those subtests would pass for the wrong reason.
function assert_switch(element) {
  assert_true('HTMLSwitchElement' in window && element instanceof HTMLSwitchElement, 'precondition: a <switch> should be an HTMLSwitchElement (#idl)');
}

// Two rendering updates, after which a browser that updates styles or layout later has done so.
const rendered = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));

// Switches of a known size: the thumb is 40px long and travels exactly 200px, so each 2px that the pointer moves is
// 0.01. The margin keeps the pointer in an 800x600 window. `place()` reads switch-position from another property.
const sized = `<style>
  switch { box-sizing: border-box; min-inline-size: 0; inline-size: 240px; padding: 0; border: 0; margin: 20px; transition: none;
    scroll-margin-top: calc(switch-position() * 1000px); }
  switch > thumb { box-sizing: border-box; inline-size: 40px; padding: 0; border: 0; margin-inline: calc(switch-position() * 200px) 0; }
</style>`;
const place = (element) => parseFloat(getComputedStyle(element).scrollMarginTop) / 1000;

// Presses the pointer at `from`, moves it to each point in turn, rests there, and lets go at the last one, all in one
// sequence. The points are [x, y] offsets from the middle of the element. At each one it calls `arrived[i]`, if there is
// one, and keeps what `sample` returns in the last frame before the pointer moves on or lets go. Returns those samples.
// `hold` is how long the pointer stays down before it first moves, in ms, and `button` the mouse button, 0 for the main one.
async function dragAndWatch(element, points, { from = [0, 0], sample = () => {}, arrived = [], touch = false, rest = 120, hold = 0, button = 0 } = {}) {
  const { left, top, width, height } = element.getBoundingClientRect();
  const middle = [left + width / 2, top + height / 2];
  const samples = [];
  const frames = []; // How many frames the pointer has been at each point.
  let failure = null; // What `sample` or `arrived` threw, if either did.
  let pressed = false;
  let at = -1; // Which of the points the pointer is at.
  const listeners = new AbortController();
  const listen = (type, listener) => addEventListener(type, listener, { capture: true, signal: listeners.signal });
  listen('pointerdown', () => { pressed = true; });
  listen('pointermove', (event) => {
    if (!pressed) return;
    const next = points.findIndex(([x, y], i) => i > at && Math.abs(event.clientX - middle[0] - x) < 1.5 && Math.abs(event.clientY - middle[1] - y) < 1.5);
    if (next !== -1) at = next;
  });
  for (const type of ['pointerup', 'pointercancel']) listen(type, () => { pressed = false; });
  const frame = () => {
    if (listeners.signal.aborted) return;
    try {
      if (pressed && at !== -1 && !failure) {
        // In the second frame at a point, so that a browser that moves the thumb after the event has done so.
        frames[at] = (frames[at] ?? 0) + 1;
        if (frames[at] === 2) arrived[at]?.();
        samples[at] = sample();
      }
    } catch (error) {
      failure = error;
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  let actions = new test_driver.Actions();
  if (touch) actions = actions.addPointer('finger', 'touch');
  actions = actions.pointerMove(...from, { origin: element }).pointerDown({ button });
  // Pauses of the pointer itself, which come after its last action. Others run in the same tick, and maybe before it.
  if (hold) actions = actions.pause(hold, 'pointer');
  for (const [x, y] of points) actions = actions.pointerMove(x, y, { origin: element }).pause(rest, 'pointer');
  try {
    await actions.pointerUp({ button }).send();
    await rendered();
  } finally {
    listeners.abort();
  }
  if (failure) throw failure;
  return samples;
}

// Compares the thumb positions that dragAndWatch() sampled with `place()`, one for each point. 0.011 is 2.2px of 200px.
function assert_places(actual, expected, message) {
  assert_equals(actual.length, expected.length, `precondition: the pointer should have rested at every point: ${actual}`);
  expected.forEach((place, i) => assert_approx_equals(actual[i], place, 0.011, `${message}, at point ${i + 1}`));
}

// Everything `click`, `input`, and `change` in the whole page, as "type target", until the test ends.
function recordAllEvents(t) {
  const events = [];
  for (const type of ['click', 'input', 'change']) {
    const listener = (event) => events.push(`${type} ${event.target.id || event.target.localName}`);
    addEventListener(type, listener, true);
    t.add_cleanup(() => removeEventListener(type, listener, true));
  }
  return events;
}
