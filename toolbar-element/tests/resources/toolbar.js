// Helpers for the toolbar tests. Load it after testdriver.js, testdriver-actions.js, and testdriver-vendor.js.
'use strict';

// Chromium's own test runner leaves links out of the Tab order unless a test asks for them. Browsers on Windows and
// Linux, and Chrome on macOS, have them in it, and these tests count on that.
if (window.testRunner) testRunner.overridePreference('WebKitTabToLinksPreferenceKey', true);

const settle = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(resolve))));

// A button whose text is its ID.
const button = (id, attributes = '') => `<button type="button" id="${id}" ${attributes}>${id}</button>`;
const ABC = button('a') + button('b') + button('c');

// Adds a toolbar to the page for one test, between two buttons, and returns a function that finds elements in it. Fails,
// and says so, in a browser without the element.
async function fixture(t, contents = ABC, { attributes = '', before = '', after = '' } = {}) {
  assert_true('HTMLToolbarElement' in self, 'the browser has the toolbar element');
  const container = document.createElement('div');
  container.innerHTML = `${button('before')}${before}<toolbar id="bar" ${attributes}>${contents}</toolbar>${after}${button('after')}`;
  document.body.append(container);
  t.add_cleanup(async () => { container.remove(); await settle(); });
  await settle();
  return (selector) => container.querySelector(selector);
}

// The character that WebDriver sends for each key.
const KEY = {
  Tab: '\uE004', Shift: '\uE008', Control: '\uE009', Alt: '\uE00A', Meta: '\uE03D', Escape: '\uE00C', Enter: '\uE007', Space: ' ',
  Left: '\uE012', Up: '\uE013', Right: '\uE014', Down: '\uE015', Home: '\uE011', End: '\uE010',
};

// Presses keys, such as 'Right' or 'Shift+Tab', one after another, at whatever has the focus.
async function press(...keys) {
  for (const key of keys) {
    const parts = key.split('+').map((name) => KEY[name] ?? name);
    assert_true(parts.every((part) => part.length === 1), `${key} is made of keys that WebDriver has`);
    if (window.eventSender && key.startsWith('Meta+')) {
      // Chromium's own test runner has no Meta key in test_driver.Actions.
      eventSender.keyDown(key.slice('Meta+'.length), ['metaKey']);
      continue;
    }
    const actions = new test_driver.Actions();
    for (const part of parts) actions.keyDown(part);
    for (const part of parts.reverse()) actions.keyUp(part);
    await actions.send();
  }
  await settle();
}

// The ID of what has the focus.
const where = () => document.activeElement.id || document.activeElement.localName;

// Presses each key, and returns where the focus is after each, as one string.
async function path(...keys) {
  const stops = [];
  for (const key of keys) {
    await press(key);
    stops.push(where());
  }
  return stops.join(' ');
}

// Goes into the toolbar with Tab from the button before it.
async function tabIn($) {
  $('#before').focus();
  await press('Tab');
}
