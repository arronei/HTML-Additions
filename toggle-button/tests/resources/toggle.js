// Shared by the toggle button tests. Assertion messages say what the spec expects and name its section, as an anchor in
// https://arronei.github.io/HTML-Additions/toggle-button/spec/, so a failure reads as a to-do.
//
// The state is read through the pressed IDL attribute, which is undefined in a browser without the feature, so every
// assertion on it, also one that expects no change, fails there.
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

// Records the input and change events that reach an element, with the state of the button they fired at.
function recordEvents(element) {
  const events = [];
  for (const type of ['input', 'change']) {
    element.addEventListener(type, (event) => events.push(`${type} ${event.target.id} ${event.target.pressed}`));
  }
  return events;
}

// What a form would submit.
const submission = (form) => new URLSearchParams(new FormData(form)).toString();

// The states of the given buttons, which must all exist.
const states = (...buttons) => buttons.map((button) => button.pressed);

// Shows that the feature is active, for a subtest that goes on to check that something has no effect: activating the
// button presses it, and activating it again releases it.
function assert_toggles(button, what = 'precondition') {
  const before = button.pressed;
  assert_equals(before, 'false', `${what}: a toggle button without pressed is not pressed (#the-pressed-attribute)`);
  button.click();
  assert_equals(button.pressed, 'true', `${what}: activating a toggle button presses it (#toggling)`);
  button.click();
  assert_equals(button.pressed, 'false', `${what}: activating it again releases it (#toggling)`);
}

// Every computed style of an element, to compare two of them.
function look(element) {
  const style = getComputedStyle(element);
  return JSON.stringify([...style].map((name) => [name, style.getPropertyValue(name)]));
}
