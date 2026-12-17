// Shared by the tabs element tests.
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

// A tab's label: its first label child.
const labelOf = (tab) => tab.querySelector(':scope > label');

// Without support, setting selectedIndex or open would only add expandos, and tests that expect nothing to happen
// would pass.
function assert_supported() {
  assert_true('HTMLTabsElement' in window, 'the tabs element is supported');
}

// Three tabs, the second disabled unless the markup says otherwise. Each panel holds a span to test visibility.
const THREE_TABS = `
  <tabs id="tabs">
    <tab id="t1"><label>One</label><p><span id="c1">First panel</span></p></tab>
    <tab id="t2"><label>Two</label><p><span id="c2">Second panel</span></p></tab>
    <tab id="t3"><label>Three</label><p><span id="c3">Third panel</span></p></tab>
  </tabs>`;
