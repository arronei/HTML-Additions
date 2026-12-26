// Shared by the tree element tests.
'use strict';

// Chromium's own test runner leaves links out of the Tab order unless a test asks for them. Browsers on Windows and
// Linux, and Chrome on macOS, have them in it, and these tests count on that.
if (window.testRunner) testRunner.overridePreference('WebKitTabToLinksPreferenceKey', true);

// Inserts markup for one test, waits for it to render, and removes it afterward. Returns a function that finds an
// element in it by selector.
async function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  await rendered();
  return (selector) => container.querySelector(selector);
}
const rendered = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

// Waits for queued tasks, such as toggle events.
const nextTask = (t) => new Promise((resolve) => t.step_timeout(resolve, 0));

// An item's row: its first label child.
const rowOf = (item) => item.querySelector(':scope > label');

// The ids of a collection or list of items.
const ids = (items) => [...items].map((item) => item.id);

// Without support, setting open or selected would only add expandos, and tests that expect nothing to happen
// would pass.
function assert_supported() {
  assert_true('HTMLTreeElement' in window, 'the tree element is supported');
}

// WebDriver's key codes, for test_driver.send_keys() and test_driver.Actions().
const KEY = {
  Tab: '\uE004', Enter: '\uE007', Shift: '\uE008', Control: '\uE009', Space: ' ',
  Left: '\uE012', Up: '\uE013', Right: '\uE014', Down: '\uE015', Home: '\uE011', End: '\uE010',
};

// A small file tree. "src" is open and holds a closed branch, "lib", and a file. "docs" is closed.
//
//   src            (open)
//     lib          (closed)
//       alpha.js
//       beta.js
//     index.js
//   docs           (closed)
//     guide.md
//   readme.md
const FILES = `
  <tree id="tree" aria-label="Files">
    <branch id="src" open>
      <label>src</label>
      <branch id="lib">
        <label>lib</label>
        <leaf id="alpha"><label>alpha.js</label></leaf>
        <leaf id="beta"><label>beta.js</label></leaf>
      </branch>
      <leaf id="index"><label>index.js</label></leaf>
    </branch>
    <branch id="docs">
      <label>docs</label>
      <leaf id="guide"><label><span id="guide-text">guide.md</span></label></leaf>
    </branch>
    <leaf id="readme"><label>readme.md</label></leaf>
  </tree>`;

const files = (attributes = '') => FILES.replace('<tree id="tree"', `<tree id="tree" ${attributes}`);
const withButtons = (html) => `<button id="before">Before</button>${html}<button id="after">After</button>`;

// Waits until the toggle events for everything that has happened so far have fired.
async function settled(t) {
  await rendered();
  await nextTask(t);
  await nextTask(t);
}

// A key press on the focused element, with the modifiers held. Needs testdriver-actions.js.
const press = (key) => test_driver.send_keys(document.activeElement, key);
function chord(modifiers, key) {
  const actions = new test_driver.Actions();
  for (const modifier of modifiers) actions.keyDown(modifier);
  actions.keyDown(key).keyUp(key);
  for (const modifier of modifiers) actions.keyUp(modifier);
  return actions.send();
}
const focusedId = () => document.activeElement.id;

// Clicks a point of the viewport, and an item's row at a distance in pixels from its start edge or its end edge. The
// tests' rows are at the font size of the page, so a toggle 1.25em wide is the first 20 pixels after the indentation.
const clickPoint = (x, y) => new test_driver.Actions().pointerMove(Math.round(x), Math.round(y)).pointerDown().pointerUp().send();
function clickRow(item, { start, end }) {
  const { left, right, top, height } = rowOf(item).getBoundingClientRect();
  const fromLeft = (start !== undefined) === item.matches(':dir(ltr)');
  return clickPoint(fromLeft ? left + (start ?? end) : right - (start ?? end), top + height / 2);
}
const TOGGLE = 10; // The middle of a level 1 item's toggle, from the start of its row.

// Where the last text of an item's row starts, as a distance from the row's start edge.
function textStart(item) {
  const row = rowOf(item);
  const range = document.createRange();
  range.selectNodeContents(row.lastChild);
  const text = range.getBoundingClientRect();
  const box = row.getBoundingClientRect();
  return item.matches(':dir(rtl)') ? box.right - text.right : text.left - box.left;
}

const isShown = (element) => element.checkVisibility({ contentVisibilityAuto: true, visibilityProperty: true }) &&
  element.getBoundingClientRect().height > 0;

// Puts back the page's address after a test that follows fragment links.
const keepAddress = (t) => t.add_cleanup(() => history.replaceState(null, '', location.pathname + location.search));

// Records events at an element and everything in it. toggle and beforetoggle don't bubble, so it listens in the
// capture phase.
function record(target, types, describe = (event) => `${event.type} ${event.target.id}`) {
  const log = [];
  for (const type of types) target.addEventListener(type, (event) => log.push(describe(event)), { capture: true });
  return log;
}
