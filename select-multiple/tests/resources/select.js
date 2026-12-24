// Helpers for the select multiple tests.
'use strict';

// Long enough for the options to be cloned, which waits for a microtask, and for a new layout.
const settle = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(resolve))));

// Adds markup to the page for one test, and returns a function that finds elements in it.
async function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  await settle();
  return (selector) => container.querySelector(selector);
}

// A select with a summary in its button and a list with a template in its picker.
const control = (options, template = '<slot></slot><button type="button" command="deselect">×</button>') => `
  <select id="s" multiple size="1">
    <button><selectedcontent id="summary"></selectedcontent></button>
    <selectedcontent id="list" multipletemplate="chip"></selectedcontent>
    ${options}
  </select>
  <template id="chip">${template}</template>`;
const FRUIT = '<option selected>Apple</option><option selected>Banana</option><option selected>Cherry</option><option>Fig</option>';

const labels = (options) => Array.from(options, (option) => option.label);

// The items a selectedcontent holds: a clone of every option, of which only the selected ones are shown.
const items = (selectedcontent) => Array.from(selectedcontent.children).filter((child) => child.localName === 'option');
const shown = (selectedcontent) => items(selectedcontent).filter((item) => item.checkVisibility());

// The markup of an item. Fails, and says so, when the options haven't been cloned.
function markup(selectedcontent, index = 0) {
  assert_greater_than(items(selectedcontent).length, index, 'the options are cloned');
  return items(selectedcontent)[index].innerHTML;
}

// The deselect button of the item that starts with the text.
function deselectButton(selectedcontent, text) {
  const item = items(selectedcontent).find((el) => el.textContent.startsWith(text));
  assert_not_equals(item, undefined, `there is an item for ${text}`);
  const button = item.querySelector('button');
  assert_not_equals(button, null, `the item for ${text} has the template's button (#filling)`);
  return button;
}

async function openPicker(select) {
  await test_driver.click(select);
  await settle();
  assert_true(select.matches(':open'), 'the picker is open');
}

// Records the types of the events that reach an element.
function record(element, ...types) {
  const seen = [];
  for (const type of types) element.addEventListener(type, () => seen.push(type));
  return seen;
}
