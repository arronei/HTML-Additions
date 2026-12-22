// Shared by the tabs element (version 2) tests.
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

// Without support, setting selectedIndex or selected would only add expandos, and tests that expect nothing to
// happen would pass. HTMLTabPanelElement is the interface only this version of the proposal has.
function assert_supported() {
  assert_true('HTMLTabPanelElement' in window, 'the tabs element, version 2, is supported');
}

// The selected and active attributes, as the IDs of the elements that have them. Reading selectedTab first lets an
// implementation that reflects late catch up.
function state(tabs) {
  const selected = tabs.selectedTab;
  assert_equals(selected?.hasAttribute('selected') ?? true, true, 'the selected tab has the selected attribute');
  return {
    selected: [...tabs.querySelectorAll(':scope > tabstrip > tab[selected]')].map((tab) => tab.id).join(),
    active: [...tabs.querySelectorAll(':scope > tabpanels > tabpanel[active]')].map((panel) => panel.id).join(),
  };
}
const assert_state = (tabs, selected, active, description) => {
  const now = state(tabs);
  assert_equals(now.selected, selected, `${description}: tabs with selected`);
  assert_equals(now.active, active, `${description}: panels with active`);
};

// Three tabs and their panels. Each panel holds a span to test visibility.
const THREE_TABS = `
  <tabs id="tabs">
    <tabstrip id="strip">
      <tab id="t1" for="p1">One</tab>
      <tab id="t2" for="p2">Two</tab>
      <tab id="t3" for="p3">Three</tab>
    </tabstrip>
    <tabpanels id="group">
      <tabpanel id="p1"><p><span id="c1">First panel</span></p></tabpanel>
      <tabpanel id="p2"><p><span id="c2">Second panel</span></p></tabpanel>
      <tabpanel id="p3"><p><span id="c3">Third panel</span></p></tabpanel>
    </tabpanels>
  </tabs>`;
