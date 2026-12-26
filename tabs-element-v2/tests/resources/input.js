// Real keyboard and pointer input for the tabs element (version 2) tests. Load it after testdriver.js,
// testdriver-actions.js, testdriver-vendor.js, and tabs.js.
'use strict';

// Chromium's own test runner leaves links out of the Tab order unless a test asks for them. Browsers on Windows and
// Linux, and Chrome on macOS, have them in it, and these tests count on that.
if (window.testRunner) testRunner.overridePreference('WebKitTabToLinksPreferenceKey', true);

const Key = {
  Tab: '\uE004', Left: '\uE012', Up: '\uE013', Right: '\uE014', Down: '\uE015', Home: '\uE011', End: '\uE010',
  Enter: '\uE007', Space: ' ', ShiftTab: '\uE008\uE004',
};

// Chromium's own test runner lets a modifier key go before it presses the next key, so there a key with one is sent
// through the runner's eventSender.
const HELD = { '\uE008': 'shiftKey', '\uE009': 'ctrlKey', '\uE00A': 'altKey', '\uE03D': 'metaKey' };
const HELD_KEY_NAMES = { '\uE004': 'Tab', '\uE012': 'ArrowLeft', '\uE014': 'ArrowRight', '\uE011': 'Home', '\uE010': 'End' };

// Presses keys, one after another, at whatever has focus. A key can follow a modifier key, which is held meanwhile.
async function pressKeys(...keys) {
  for (const key of keys) {
    if (window.eventSender && HELD[key[0]] && key.length > 1) {
      if (!HELD_KEY_NAMES[key[1]]) throw new Error('pressKeys() has no name for this key');
      await new Promise((resolve) => requestAnimationFrame(resolve));
      eventSender.keyDown(HELD_KEY_NAMES[key[1]], [HELD[key[0]]]);
    } else {
      await test_driver.send_keys(document.activeElement, key);
    }
  }
}

// A button before and a button after the markup, to tab in from and out to.
const between = (html) => `<button id="before">Before</button>${html}<button id="after">After</button>`;

// Focuses the first button and presses Tab, which goes to the first Tab stop of the tabs element.
async function tabIn($) {
  $('#before').focus();
  await pressKeys(Key.Tab);
}

// Where focus is: the ID of the focused element, or its name.
const where = () => document.activeElement.id || document.activeElement.localName;
// Which element has focus, and which tab is selected.
const focusAndSelection = ($) => `focus ${where()}, selected ${$('#tabs').selectedTab?.id}`;

// Logs every event the spec fires at a tabs element and its panels, in the order they fire, each as
// "<id> <type> <old state>><new state>", with the tabs element's id for change.
function logEvents(tabs, ...panels) {
  const log = [];
  for (const panel of panels.length ? panels : tabs.querySelectorAll(':scope > tabpanels > tabpanel')) {
    for (const type of ['beforetoggle', 'toggle']) {
      panel.addEventListener(type, (event) => {
        if (event.target === panel) log.push(`${panel.id} ${type} ${event.oldState}>${event.newState}`);
      });
    }
  }
  tabs.addEventListener('change', (event) => { if (event.target === tabs) log.push(`${tabs.id} change`); });
  return log;
}

// THREE_TABS with a link in each panel, and attributes for the tabs element and its strip.
const LINKS = (attributes = '', stripAttributes = '') => THREE_TABS.replace('<tabs id="tabs"', `<tabs id="tabs" ${attributes}`)
  .replace('<tabstrip id="strip"', `<tabstrip id="strip" ${stripAttributes}`)
  .replace(/<span id="c(\d)">/g, '<a id="a$1" href="#">Link</a> $&');
