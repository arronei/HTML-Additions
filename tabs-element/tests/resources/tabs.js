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

// A tab's label: its first label child.
const labelOf = (tab) => tab.querySelector(':scope > label');

// Without support, setting selectedIndex or open would only add expandos, and tests that expect nothing to happen
// would pass.
function assert_supported() {
  assert_true('HTMLTabsElement' in window, 'the tabs element is supported');
}

// Three tabs, none of them marked open or disabled. Each panel holds a span to test visibility.
const THREE_TABS = `
  <tabs id="tabs">
    <tab id="t1"><label>One</label><p><span id="c1">First panel</span></p></tab>
    <tab id="t2"><label>Two</label><p><span id="c2">Second panel</span></p></tab>
    <tab id="t3"><label>Three</label><p><span id="c3">Third panel</span></p></tab>
  </tabs>`;

// Only for Chromium's own test runner, content_shell, where Tab skips links and test_driver can't hold Shift
// or Ctrl (crbug.com/893480). In any other browser this does nothing.
if (window.internals?.settings?.setTabsToLinks) internals.settings.setTabsToLinks(true);
if (window.eventSender && window.test_driver) {
  const NAMES = { '\uE004': 'Tab', '\uE012': 'ArrowLeft', '\uE014': 'ArrowRight', '\uE011': 'Home', '\uE010': 'End' };
  const MODIFIERS = { '\uE008': 'shiftKey', '\uE009': 'ctrlKey' };
  const sendKeys = test_driver.send_keys;
  test_driver.send_keys = async (element, keys) => {
    const modifier = MODIFIERS[keys[0]];
    const name = NAMES[keys.slice(1)];
    if (!modifier || !name) return sendKeys.call(test_driver, element, keys);
    if (document.activeElement !== element) element.focus();
    eventSender.keyDown(name, [modifier]);
    await new Promise((resolve) => setTimeout(resolve));
  };
}
