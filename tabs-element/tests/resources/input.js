// Real keyboard and pointer input for the tabs element tests. Load it after testdriver.js, testdriver-actions.js,
// testdriver-vendor.js, and tabs.js.
'use strict';

const Key = {
  Tab: '\uE004', Left: '\uE012', Up: '\uE013', Right: '\uE014', Down: '\uE015', Home: '\uE011', End: '\uE010',
  Enter: '\uE007', Space: ' ', ShiftTab: '\uE008\uE004',
};

// Presses keys, one after another, at whatever has focus.
async function pressKeys(...keys) {
  for (const key of keys) await test_driver.send_keys(document.activeElement, key);
}

// Clicks at a point of the viewport.
const clickAt = (x, y) => new test_driver.Actions().pointerMove(Math.round(x), Math.round(y)).pointerDown().pointerUp().send();

// A button before and a button after the markup, to tab in from and out to.
const between = (html) => `<button id="before">Before</button>${html}<button id="after">After</button>`;

// Focuses the first button and presses Tab, which goes to the tab strip.
async function tabIn($) {
  $('#before').focus();
  await pressKeys(Key.Tab);
}

// Logs every event the spec fires at a tabs element and its tabs, in the order they fire, each as
// "<id> <type> <old state>><new state>", with the tabs element's id for change.
function logEvents(tabs, ...elements) {
  const log = [];
  for (const element of elements.length ? elements : tabs.querySelectorAll(':scope > tab')) {
    for (const type of ['beforetoggle', 'toggle']) {
      element.addEventListener(type, (event) => {
        if (event.target === element) log.push(`${element.id} ${type} ${event.oldState}>${event.newState}`);
      });
    }
  }
  tabs.addEventListener('change', (event) => { if (event.target === tabs) log.push(`${tabs.id} change`); });
  return log;
}
