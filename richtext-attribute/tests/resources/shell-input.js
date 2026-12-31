'use strict';

// Only for Chromium's own test runner, content_shell: sends the mouse and keys of test_driver through eventSender, which
// can hold a modifier while it presses another key or the mouse, and drag. Its test_driver can't (crbug.com/893480), and
// it presses other keys for the characters from ! to ' and the period, such as End for "#" and Delete for ".", because it
// uses the character as the key code. In any other browser this file does nothing. Load it after testdriver-vendor.js.
if (window.eventSender) {
  const NAMES = {
    '\uE003': 'Backspace', '\uE004': 'Tab', '\uE007': 'Enter', '\uE00C': 'Escape', '\uE010': 'End', '\uE011': 'Home',
    '\uE012': 'ArrowLeft', '\uE013': 'ArrowUp', '\uE014': 'ArrowRight', '\uE015': 'ArrowDown', '\uE017': 'Delete',
  };
  const MODIFIERS = { '\uE008': 'shiftKey', '\uE009': 'ctrlKey', '\uE00A': 'altKey', '\uE03D': 'metaKey' };
  const turn = () => new Promise((resolve) => setTimeout(resolve));

  function press(key, held) {
    if (/[\uE000-\uF8FF]/.test(key) && !NAMES[key]) throw new Error(`Add the key U+${key.charCodeAt(0).toString(16)} to NAMES`);
    if (/^[!-'.]$/.test(key) && !held.length) textInputController.insertText(key);
    else eventSender.keyDown(NAMES[key] ?? key, held);
  }

  // As in WebDriver, a modifier is held until the end of the keys.
  test_driver.send_keys = async (element, keys) => {
    if (document.activeElement !== element) element.focus();
    await new Promise((resolve) => requestAnimationFrame(resolve));
    const held = new Set();
    for (const key of keys) {
      if (MODIFIERS[key]) held.add(MODIFIERS[key]);
      else press(key, [...held]);
    }
  };

  const send = test_driver.Actions.prototype.send;
  test_driver.Actions.prototype.send = async function() {
    const sources = this.serialize();
    // eventSender's mouse is no finger, and the runner's own test_driver can tap.
    if (sources.some((source) => source.parameters?.pointerType === 'touch')) return send.call(this);
    const held = new Set();
    const ticks = Math.max(...sources.map((source) => source.actions.length));
    for (let tick = 0; tick < ticks; tick++) {
      for (const action of sources.map((source) => source.actions[tick]).filter(Boolean)) {
        const modifiers = [...held];
        if (action.type === 'pause') {
          if (action.duration) await new Promise((resolve) => setTimeout(resolve, action.duration));
        } else if (action.type === 'pointerMove') {
          eventSender.mouseMoveTo(action.x, action.y, modifiers);
        } else if (action.type === 'pointerDown') {
          eventSender.leapForward(1000);  // Never a double click.
          eventSender.mouseDown(action.button ?? 0, modifiers);
        } else if (action.type === 'pointerUp') {
          eventSender.mouseUp(action.button ?? 0, modifiers);
        } else if (action.type === 'keyDown') {
          if (MODIFIERS[action.value]) held.add(MODIFIERS[action.value]);
          else press(action.value, modifiers);
        } else if (action.type === 'keyUp' && MODIFIERS[action.value]) {
          held.delete(MODIFIERS[action.value]);
        }
      }
      await turn();
    }
  };
}
