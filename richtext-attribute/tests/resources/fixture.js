'use strict';

// A polyfill can only react to a change of attribute on a mutation observer, which runs at the end of the task. The
// spec has the change take effect at once, so tests wait a task after changing an attribute. A browser that
// implements the spec is unaffected.
const settle = () => new Promise((resolve) => setTimeout(resolve));

// Inserts a form with one textarea and removes it afterward. `content` is the textarea's child text, so it holds
// source: use text() to write markup in it.
//
// It first proves that the browser has rich text fields, with a field of its own: a value set as HTML reads back in
// the canonical form (#value, #serialization). Without that, a plain textarea would pass each test that expects a value
// to read back as it was set, or nothing to happen.
async function field(t, attributes = 'richtext="html"', content = '') {
  const form = document.createElement('form');
  form.innerHTML = `<textarea name="body" ${attributes}>${content}</textarea>`;
  const probe = document.createElement('textarea');
  probe.setAttribute('richtext', 'html');
  document.body.append(form, probe);
  t.add_cleanup(() => { form.remove(); probe.remove(); });
  await settle();
  assert_true('richText' in probe, 'precondition: richText is in a textarea, the spec\'s feature detection (#the-idl-attributes)');
  probe.value = '<b>a</b>';
  assert_equals(probe.value, '<p><strong>a</strong></p>', 'precondition: a rich text field reads back the canonical serialization (#value)');
  probe.remove();
  return form.firstChild;
}

// Escapes markup so it can be the child text of a textarea.
const text = (source) => source.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// Sets the value of a rich text field and returns the value it reads back.
const roundTrip = (ta, source) => {
  ta.value = source;
  return ta.value;
};

// A field with the given value, focused, with the caret or selection at these offsets, counted in visible text. The
// value is HTML, whatever the field's state is, because a change of state keeps the content (#changing-state).
async function editing(t, html, start, end = start, attributes = 'richtext="html"') {
  const ta = await field(t, attributes);
  const state = ta.getAttribute('richtext');
  if (state !== 'html') { ta.setAttribute('richtext', 'html'); await settle(); }
  ta.value = html;
  if (state !== 'html') { ta.setAttribute('richtext', state); await settle(); }
  ta.focus();
  if (start !== undefined) ta.setSelectionRange(start, end);
  return ta;
}

const range = (ta) => [ta.selectionStart, ta.selectionEnd];

// WebDriver's key codes, for test_driver.send_keys() and test_driver.Actions(). Mod is the platform's shortcut key.
const KEY = {
  Backspace: '\uE003', Tab: '\uE004', Enter: '\uE007', Shift: '\uE008', Control: '\uE009', Meta: '\uE03D',
  Left: '\uE012', Up: '\uE013', Right: '\uE014', Down: '\uE015', Delete: '\uE017',
  get Mod() { return navigator.platform.startsWith('Mac') ? this.Meta : this.Control; },
};

// Holds the modifiers, presses the keys one after the other, and lets go. Needs testdriver-actions.js.
function chord(modifiers, ...keys) {
  const actions = new test_driver.Actions();
  for (const modifier of modifiers) actions.keyDown(modifier);
  for (const key of keys) actions.keyDown(key).keyUp(key);
  for (const modifier of modifiers) actions.keyUp(modifier);
  return actions.send();
}
const undo = () => chord([KEY.Mod], 'z');
const redo = () => navigator.platform.startsWith('Mac') ? chord([KEY.Shift, KEY.Meta], 'z') : chord([KEY.Control], 'y');

// Records the editing events that reach an element from now on, as [event type, inputType, data].
function record(target, types = ['beforeinput', 'input']) {
  const seen = [];
  for (const type of types) target.addEventListener(type, (event) => seen.push([type, event.inputType, event.data]));
  return seen;
}
const names = (seen) => seen.map(([type, inputType]) => `${type} ${inputType}`).join(', ');

// Collects the contentloss events that reach an element from now on.
function losses(target) {
  const seen = [];
  target.addEventListener('contentloss', (event) => seen.push(event.source));
  return seen;
}
// Long enough for tasks that were queued before the call.
const tasks = (t) => new Promise((resolve) => t.step_timeout(resolve, 100));
