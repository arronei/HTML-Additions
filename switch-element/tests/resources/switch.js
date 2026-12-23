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
