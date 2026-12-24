'use strict';
// Helpers for the rangegroup tests.

// Adds markup for the length of one test, and returns a lookup by ID. Every test starts here, so every test fails at
// once in a browser that doesn't have the element: nothing can pass because the feature is missing.
function fixture(t, html) {
  assert_true('HTMLRangeGroupElement' in window && 'values' in HTMLRangeGroupElement.prototype,
    'precondition: the browser implements rangegroup');
  const container = document.createElement('div');
  container.style.width = '400px';
  container.innerHTML = html;
  document.body.prepend(container);
  t.add_cleanup(() => container.remove());
  return (id) => container.querySelector(`#${id}`);
}

const KEY = {
  TAB: '\uE004', SHIFT: '\uE008', PAGE_UP: '\uE00E', PAGE_DOWN: '\uE00F', END: '\uE010', HOME: '\uE011',
  LEFT: '\uE012', UP: '\uE013', RIGHT: '\uE014', DOWN: '\uE015',
};

function press(key, modifier) {
  const actions = new test_driver.Actions();
  if (modifier) actions.keyDown(modifier);
  actions.keyDown(key).keyUp(key);
  if (modifier) actions.keyUp(modifier);
  return actions.send();
}

// Waits until layout and any mutation observers have run.
const settled = () => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve)));

const PRICE = `
  <button id="before">Before</button>
  <rangegroup id="group" min="0" max="200">
    <legend>Price</legend>
    <label>From <input type="range" id="from" name="price-min" step="5" value="20"></label>
    <label>To <input type="range" id="to" name="price-max" step="5" value="80"></label>
  </rangegroup>
  <button id="after">After</button>`;
