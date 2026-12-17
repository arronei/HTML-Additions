// Shared by the tree element tests.
'use strict';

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

// An entry's row: its first label child.
const rowOf = (entry) => entry.querySelector(':scope > label');

// The ids of a collection or list of entries.
const ids = (entries) => [...entries].map((entry) => entry.id);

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

// A small file tree. "src" is open and holds a closed folder, "lib", and a file. "docs" is closed.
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
    <entry id="src" open>
      <label>src</label>
      <entry id="lib">
        <label>lib</label>
        <entry id="alpha"><label>alpha.js</label></entry>
        <entry id="beta"><label>beta.js</label></entry>
      </entry>
      <entry id="index"><label>index.js</label></entry>
    </entry>
    <entry id="docs">
      <label>docs</label>
      <entry id="guide"><label><span id="guide-text">guide.md</span></label></entry>
    </entry>
    <entry id="readme"><label>readme.md</label></entry>
  </tree>`;

const files = (attributes = '') => FILES.replace('<tree id="tree"', `<tree id="tree" ${attributes}`);
const withButtons = (html) => `<button id="before">Before</button>${html}<button id="after">After</button>`;
