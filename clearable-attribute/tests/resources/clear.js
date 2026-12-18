// Shared by the clearable attribute tests.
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

// Records the input and change events fired at an element.
function recordEvents(element) {
  const events = [];
  for (const type of ['input', 'change']) element.addEventListener(type, () => events.push(type));
  return events;
}

// Clicks a control `fromEnd` pixels inside one edge of its box, in the middle of its height. The clear button's slot
// is against the inline-end edge of the content box and 1em wide, so with the tests' 16px font and no border, 8px
// from the end is inside the slot.
// With `fromTop`, it clicks that many pixels below the top of the box instead: a textarea's button is at the top of
// its slot.
async function clickNearEdge(input, edge = 'right', fromEnd = 8, fromTop = null) {
  const { width, height } = input.getBoundingClientRect();
  const x = Math.round(width / 2 - fromEnd) * (edge === 'right' ? 1 : -1);
  const y = fromTop === null ? 0 : -Math.round(height / 2 - fromTop);
  await new test_driver.Actions().pointerMove(x, y, { origin: input }).pointerDown().pointerUp().send();
}
const clickClearButton = (input) => clickNearEdge(input, getComputedStyle(input).direction === 'rtl' ? 'left' : 'right',
  8, input.localName === 'textarea' ? 10 : null);

// Presses and releases one key, given as a WebDriver key code.
const press = (key) => new test_driver.Actions().keyDown(key).keyUp(key).send();
const DELETE = '\uE017';
const BACKSPACE = '\uE003';

// Clicks the start of the control, where the text is.
const clickText = (input) => clickNearEdge(input, getComputedStyle(input).direction === 'rtl' ? 'right' : 'left', 4);

// A list of one small text file, for a file control.
function oneFile(name = 'a.txt') {
  const data = new DataTransfer();
  data.items.add(new File(['a'], name, { type: 'text/plain' }));
  return data.files;
}

// A list of small text files with the given names, for a multiple file control.
function someFiles(...names) {
  const data = new DataTransfer();
  for (const name of names) data.items.add(new File([name], name, { type: 'text/plain' }));
  return data.files;
}
const names = (input) => [...input.files].map((file) => file.name);
const ARROW_DOWN = '\uE015';
const ARROW_UP = '\uE013';
