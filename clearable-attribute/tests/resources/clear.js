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

// Moves the pointer to a point of a control, counted from its center. Chromium's own test runner can't find an element in
// a shadow tree, so there the point is given in the viewport.
function pointerTo(control, x, y) {
  const actions = new test_driver.Actions();
  if (control.getRootNode() === document) return actions.pointerMove(x, y, { origin: control });
  control.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  const { left, top, width, height } = control.getBoundingClientRect();
  return actions.pointerMove(Math.round(left + width / 2) + x, Math.round(top + height / 2) + y);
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
  await pointerTo(input, x, y).pointerDown().pointerUp().send();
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

// --- Added for the requirement-by-requirement tests. ---

// The number of pixels the clear button's slot takes in these tests: 1em at 16px (#rendering-and-styling).
const SLOT = 16;

// A point on the clear button, as an offset from the center of the control's border box. The slot is against the
// inline-end edge of the content box, before any scrollbar, and the button is centered in it, or, in a textarea and a
// list box, at its block-start end (#rendering-and-styling). The user agent's own padding on these controls is 2px at
// most, so the middle of a 16px button is within 2px of 8px from the padding edge.
//   slot: the slot's width, if the test gives the control another font size or ::clear-icon another inline size.
//   after: the width of what is after the slot: the padding, if the test sets one, or a drop-down select's arrow.
//   along: moves the point that many pixels toward the inline-start edge.
function buttonOffset(control, { slot = SLOT, after = 0, along = 0 } = {}) {
  const { writingMode, direction, borderLeftWidth, borderTopWidth, borderRightWidth, borderBottomWidth } = getComputedStyle(control);
  const box = control.getBoundingClientRect();
  const atStart = control.localName === 'textarea' ||
    (control.localName === 'select' && (control.multiple || control.size > 1));
  const inward = after + slot / 2 + along;
  // The padding box, without any scrollbar. An input has no scrollbar, and browsers don't agree on what its client*
  // properties measure, so its box is worked out from the borders.
  let { clientLeft: left, clientTop: top, clientWidth: width, clientHeight: height } = control;
  if (control.localName === 'input') {
    left = parseFloat(borderLeftWidth);
    top = parseFloat(borderTopWidth);
    width = box.width - left - parseFloat(borderRightWidth);
    height = box.height - top - parseFloat(borderBottomWidth);
  }
  let x;
  let y;
  if (writingMode === 'horizontal-tb') {
    x = direction === 'rtl' ? left + inward : left + width - inward;
    y = atStart ? top + 2 + SLOT / 2 : top + height / 2;
  } else {
    x = left + width / 2;
    y = top + height - inward;
  }
  return { x: Math.round(x - box.width / 2), y: Math.round(y - box.height / 2) };
}

// Clicks the clear button, or, with `along`, a point beside it.
async function clickButton(control, options) {
  const { x, y } = buttonOffset(control, options);
  await pointerTo(control, x, y).pointerDown().pointerUp().send();
}

// What a control holds, as text.
const content = (control) => (control.type === 'file' ? names(control).join()
  : control.localName === 'select' ? [...control.selectedOptions].map((option) => option.label).join() : control.value);

// Shows that the feature is there: clears a control that isn't empty, with a click on its button, or with the Delete
// key for a drop-down select, whose arrow has no standard width. A subtest that says that something is unchanged, or
// that there is no button, also calls this, so that it fails in a browser without the feature.
async function assert_clears(control, why, options) {
  const dropDown = control.localName === 'select' && !control.multiple && control.size <= 1;
  assert_not_equals(content(control), '', `precondition: ${why}: the control isn't empty`);
  if (dropDown) {
    control.focus();
    await press(DELETE);
    assert_equals(control.value, '', `${why}: Delete should clear the select (#clearing)`);
  } else {
    // The input type tells this clear from a browser's own cancel button, such as the one in a search field.
    const inputTypes = [];
    control.addEventListener('beforeinput', (event) => inputTypes.push(event.inputType));
    await clickButton(control, options);
    assert_equals(content(control), '', `${why}: a click on the clear button should empty the control (#clearing)`);
    assert_equals(inputTypes[0], 'deleteContent', `${why}: and fire beforeinput with the input type deleteContent (#clearing, step 2)`);
  }
}

// Records every beforeinput, input, and change event at a control, with what it holds when each one fires.
function recordAll(control) {
  const events = [];
  for (const type of ['beforeinput', 'input', 'change']) {
    control.addEventListener(type, (event) => events.push({ type, event, content: content(control),
      files: event.dataTransfer ? [...event.dataTransfer.files].map((file) => file.name) : null }));
  }
  return events;
}
const types = (events) => events.map(({ type }) => type);

// Adds a style sheet until the test ends.
function addStyle(t, css) {
  const style = document.createElement('style');
  style.textContent = css;
  document.head.append(style);
  t.add_cleanup(() => style.remove());
  return style.sheet;
}

const TAB = '\uE004';
const ARROW_LEFT = '\uE012';
const ARROW_RIGHT = '\uE014';
