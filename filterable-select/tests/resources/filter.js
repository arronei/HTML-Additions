// Helpers for the filterable select tests.
'use strict';

const settle = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(resolve))));

// Adds markup to the page for one test, and returns a function that finds elements in it.
async function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(async () => { container.remove(); await settle(); });
  await settle();
  return (selector) => container.querySelector(selector);
}

const FRUIT = '<option>Apple</option><option>Banana</option><option>Grape</option><option>Pineapple</option>';

// A select with a filter. Fails, and says so, in a browser without the element.
async function control(t, { options = FRUIT, filter = '', select = '', before = '', after = '' } = {}) {
  assert_true('HTMLSelectFilterElement' in self, 'the browser has the selectfilter element');
  const $ = await fixture(t, `${before}<select id="s" ${select}><selectfilter id="f" ${filter}></selectfilter>${options}</select>${after}`);
  return { $, select: $('#s'), filter: $('#f') };
}

async function open(select) {
  await test_driver.click(select);
  await settle();
  assert_true(select.matches(':open'), 'the picker is open');
}

const shown = (select) => Array.from(select.options).filter((option) => option.checkVisibility()).map((option) => option.label).join(' ');

// The character that WebDriver sends for a key.
const KEY = { enter: '\uE007', escape: '\uE00C', down: '\uE015', up: '\uE013', backspace: '\uE003', tab: '\uE004', left: '\uE012', right: '\uE014', shift: '\uE008' };

// Sends keys to what has the focus.
async function press(...keys) {
  const actions = new test_driver.Actions();
  for (const key of keys.flatMap((text) => [...text])) actions.keyDown(key).keyUp(key);
  await actions.send();
  await settle();
}

// Records the events that reach an element.
function record(element, ...types) {
  const seen = [];
  for (const type of types) element.addEventListener(type, () => seen.push(type));
  return seen;
}

// The options that match :active-option.
const highlighted = (select) => [...select.options].filter((option) => option.matches(':active-option')).map((option) => option.label).join(' ');
