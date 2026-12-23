// Shared by the toggle button tests.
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
