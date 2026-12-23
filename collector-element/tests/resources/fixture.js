'use strict';

// Inserts markup for one test and removes it afterward. The wait lets a polyfill upgrade the parsed elements;
// a browser that supports the element needs none.
async function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  await Promise.resolve();
  return (id) => container.querySelector(`#${id}`);
}

const FLAGS = ['valueMissing', 'typeMismatch', 'patternMismatch', 'tooLong', 'tooShort', 'rangeUnderflow',
  'rangeOverflow', 'stepMismatch', 'badInput', 'customError'];
const flags = (element) => {
  // Without the element there is no validity to read; say so, where a TypeError would say nothing about the spec.
  assert_true(element.validity instanceof ValidityState,
    `${describe(element)} should have a validity attribute that is a ValidityState (#the-dom-interface)`);
  return FLAGS.filter((flag) => element.validity[flag]);
};
const entries = (form) => [...new FormData(form)].map((entry) => entry.join('='));

const PHONE = `
  <form id="form">
    <label for="phone" id="label">Phone number</label>
    <collector id="phone" name="phone" required formatter="({areaCode}) {centralOfficeCode}-{lineNumber}">
      (<input type="tel" id="area" name="areaCode" maxlength="3">)
      <input type="tel" id="office" name="centralOfficeCode" maxlength="3"> -
      <input type="tel" id="line" name="lineNumber" maxlength="4">
    </collector>
  </form>`;

// ---- Helpers for the requirement-by-requirement subtests (see ../REQUIREMENTS.md). ----
// Each assertion message says what the spec expects and which section says so. Sections are anchors in
// https://arronei.github.io/HTML-Additions/collector-element/spec/.

// A precondition for a subtest that checks that something is not collected, not submitted, ignored, or unchanged: a
// collector does combine a control's value into one entry here, so the browser implements the element and the check
// that follows means something. In a browser without the feature it fails, with a message that says so.
function assert_collector_supported(what = 'precondition') {
  const form = document.createElement('form');
  form.innerHTML = '<collector name="probe" formatter="[{a}]"><input name="a" value="1"></collector>';
  document.body.append(form);
  try {
    assert_array_equals(entries(form), ['probe=[1]'],
      `${what}: a collector with formatter="[{a}]" around an input named "a" with the value "1" should submit the one ` +
      'entry probe=[1], which shows that the browser implements the collector element (#patch-construct-the-entry-list)');
  } finally {
    form.remove();
  }
}

// A precondition for a subtest that goes on to call the collector's own methods: the element is an
// HTMLCollectorElement. In a browser without the feature it fails, with a message that says so.
function assert_is_collector(element, what = 'precondition') {
  assert_true(typeof HTMLCollectorElement === 'function' && element instanceof HTMLCollectorElement,
    `${what}: ${describe(element)} should be an HTMLCollectorElement, which shows that the browser implements the ` +
    'collector element (#the-dom-interface)');
}

// Names an element in a message without printing its whole subtree.
function describe(el) {
  if (!el) return 'nothing';
  if (el === document.body) return 'the body';
  return `<${el.localName}${el.id ? ` id="${el.id}"` : ''}>`;
}

function assert_focused(el, what) {
  assert_true(document.activeElement === el,
    `${what}; expected focus on ${describe(el)}, but it is on ${describe(document.activeElement)}`);
}

// Tasks queued before these two timers have run by the time they fire.
const tasks = () => new Promise((resolve) => { setTimeout(() => setTimeout(resolve)); });

// WebDriver's key codes, for testdriver.js.
const KEY = { BACKSPACE: '\uE003', TAB: '\uE004', ENTER: '\uE007', SHIFT: '\uE008', CONTROL: '\uE009', LEFT: '\uE012',
  RIGHT: '\uE014', DELETE: '\uE017', META: '\uE03D' };

// Presses one key in whichever control has focus, as the user would, with the modifier held if one is given.
async function pressKey(key, modifier) {
  const actions = new test_driver.Actions();
  if (modifier) actions.keyDown(modifier);
  actions.keyDown(key).keyUp(key);
  if (modifier) actions.keyUp(modifier);
  await actions.send();
  await tasks();
}

// Types into whichever control has focus, one key at a time, as the user would.
async function typeKeys(text) {
  const actions = new test_driver.Actions();
  for (const key of text) actions.keyDown(key).keyUp(key);
  await actions.send();
  await tasks();
}

// Submits the form into a new iframe with `submit` (a function that starts the submission), and resolves with the
// query string the server would get, without the leading "?". Rejects when nothing has loaded after `wait` milliseconds.
function submitted(t, form, submit, wait = 2000) {
  const name = `frame-${Math.random().toString(36).slice(2)}`;
  const iframe = document.createElement('iframe');
  iframe.name = name;
  document.body.append(iframe);
  t.add_cleanup(() => iframe.remove());
  form.target = name;
  form.method = 'get';
  form.action = new URL('resources/blank.html', location.href).href;
  return new Promise((resolve, reject) => {
    iframe.addEventListener('load', () => {
      const search = iframe.contentWindow.location.search;
      if (search) resolve(search.slice(1));
    });
    t.step_timeout(() => reject(new Error('the form was not submitted: nothing loaded in its target frame')), wait);
    submit(form);
  });
}

// Whether a form's submission starts: resolves to true when the form's target frame loads, and to false when nothing
// has loaded after `wait` milliseconds.
function navigates(t, form, submit, wait = 500) {
  return submitted(t, form, submit, wait).then(() => true, () => false);
}
