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

// Waits for the toggle events queued so far. The spec queues them on the DOM manipulation task source (#events), and
// tasks of one source run in order, so a details element's own toggle event, queued now, comes after them. A timer
// alone proves nothing: it is on another task source, and a browser may run it first. The timer after it lets anything
// that a listener queued run too, and gives a polyfill, which queues its events with a timer, the time it needs.
async function nextTask(t) {
  await new Promise((resolve) => {
    const details = document.createElement('details');
    details.addEventListener('toggle', resolve, { once: true });
    details.open = true;
  });
  await new Promise((resolve) => t.step_timeout(resolve, 0));
}

// Adds a style sheet for one test.
function addStyle(t, css) {
  const style = document.createElement('style');
  style.textContent = css;
  document.head.append(style);
  t.add_cleanup(() => style.remove());
  return style;
}

// Builds a tabs element with the DOM, outside the document, from the top down: first the wrappers, then a tab and a panel
// for each [id, attribute, …], in order. Tab "a" names panel "pa". The attributes are set before the tab is inserted.
function build(...tabs) {
  const element = document.createElement('tabs');
  const [strip, group] = [document.createElement('tabstrip'), document.createElement('tabpanels')];
  element.append(strip, group);
  for (const [id, ...attributes] of tabs) {
    strip.append(makeTab(id, ...attributes));
    group.append(makePanel(`p${id}`));
  }
  return element;
}
function makeTab(id, ...attributes) {
  const tab = document.createElement('tab');
  tab.id = id;
  tab.setAttribute('for', `p${id}`);
  for (const name of attributes) tab.setAttribute(name, '');
  return tab;
}
function makePanel(id) {
  const panel = document.createElement('tabpanel');
  panel.id = id;
  return panel;
}

// What the attributes say at this moment, as "<tabs with selected> / <panels with active>", read without going through the
// IDL attributes, so an implementation that writes them late is seen.
const marked = (tabs) => ['tabstrip > tab[selected]', 'tabpanels > tabpanel[active]']
  .map((selector) => [...tabs.querySelectorAll(`:scope > ${selector}`)].map((element) => element.id).join(' ') || 'none').join(' / ');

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
