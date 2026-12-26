// Shared by the linked-form-controls tests. Each assertion says what the spec expects and which section says so, so a
// failure reads as a to-do: "<what>: <expectation> (<section>)", followed by the harness's "expected … but got …".
//
// Sections are anchors in https://arronei.github.io/HTML-Additions/linked-form-controls/spec/.
'use strict';

// Adds the HTML to the page for the length of one subtest, and returns a lookup by id.
function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  return (id) => container.querySelector(`#${id}`);
}

// Adds a <form> with the HTML to the page for the length of one subtest.
function form(t, html) {
  const element = document.createElement('form');
  element.innerHTML = html;
  document.body.append(element);
  t.add_cleanup(() => element.remove());
  return element;
}

// What "construct the entry list" makes for the form, as "name=value" strings.
const entries = (f, submitter) => [...new FormData(f, submitter)].map((entry) => entry.join('='));

const values = (...controls) => controls.map((control) => control.value);

// The focused element of the document (or of a shadow root), and its selection: [id, selectionStart, selectionEnd].
// A select has no selection, so its entry is [id, undefined, undefined].
const focus = (root = document) =>
  [root.activeElement?.id, root.activeElement?.selectionStart, root.activeElement?.selectionEnd];

function focusAt(control, start, end = start) {
  control.focus();
  control.setSelectionRange(start, end);
}

// The spec queues tasks to check for automatic advance and to fire the events of a distribution
// (#advancing-focus, #distributing-text). Tasks queued before these two timers have run by the time they fire.
const tasks = () => new Promise((resolve) => { setTimeout(() => setTimeout(resolve)); });

// WebDriver's key codes, for testdriver.js.
const [BACKSPACE, TAB, ENTER, SHIFT, CONTROL, ALT, ESCAPE] = ['\uE003', '\uE004', '\uE007', '\uE008', '\uE009', '\uE00A', '\uE00C'];
const [END, HOME, LEFT, UP, RIGHT, DOWN, DELETE, META] = ['\uE010', '\uE011', '\uE012', '\uE013', '\uE014', '\uE015', '\uE017', '\uE03D'];
const APPLE = /Mac|iPhone|iPad/.test(navigator.platform);
// The key that makes Backspace, Delete, and the arrow keys act on a word: Option on Apple platforms, Control elsewhere.
const WORD = APPLE ? ALT : CONTROL;
// The key for the platform's shortcuts, such as paste and undo: Command on Apple platforms, Control elsewhere.
const SHORTCUT = APPLE ? META : CONTROL;

// Presses one key in whichever control has focus, as the user would, with the modifier held if one is given.
async function press(key, modifier) {
  const actions = new test_driver.Actions();
  if (modifier) actions.keyDown(modifier);
  actions.keyDown(key).keyUp(key);
  if (modifier) actions.keyUp(modifier);
  await actions.send();
  await tasks();
}

// Types into whichever control has focus, one key at a time, as the user would.
async function type(text) {
  const actions = new test_driver.Actions();
  for (const key of text) actions.keyDown(key).keyUp(key);
  await actions.send();
  await tasks();
}

// Pastes into whichever control has focus, with the platform's paste shortcut. The clipboard exists only in a secure
// context, so a test that pastes is in a file whose name has ".https".
async function paste(text) {
  assert_true(isSecureContext,
    'precondition: pasting needs navigator.clipboard, which exists only in a secure context (a file named *.https.html)');
  // Both permissions: Chromium's own test runner lets writeText() run without a user gesture only with clipboard-read.
  await test_driver.set_permission({ name: 'clipboard-read' }, 'granted');
  await test_driver.set_permission({ name: 'clipboard-write' }, 'granted');
  await navigator.clipboard.writeText(text);
  await new test_driver.Actions().keyDown(SHORTCUT).keyDown('v').keyUp('v').keyUp(SHORTCUT).send();
  await tasks();
}

// A precondition for a subtest that checks that something is not joined, not linked, or unchanged: linked controls
// that share a name do submit one joined entry here, so the browser implements the feature and the check that follows
// means something. In a browser without the feature it fails, with a message that says so.
function assert_joining_works(what = 'precondition') {
  const f = document.createElement('form');
  f.innerHTML = '<input name="probe" link="probe" value="1"><input name="probe" link="probe" value="2">';
  assert_array_equals(entries(f), ['probe=12'],
    `${what}: two linked controls that share a name should submit one joined entry, which shows that the browser ` +
    'implements the link attribute (#patch-construct-the-entry-list)');
}

// Opens a select's drop-down box with a click, moves down by `downs` options, and picks with Enter: "the user picks an
// option … from the element's drop-down box" (#advancing-focus). Fails as a precondition when the drop-down box didn't
// open, because an arrow key in a closed select changes the option without picking it from the drop-down box.
async function pick(t, select, downs = 1) {
  let changes = 0;
  const count = () => { changes++; };
  select.addEventListener('change', count);
  t.add_cleanup(() => select.removeEventListener('change', count));
  await test_driver.click(select);
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  await new Promise((resolve) => t.step_timeout(resolve, 200));
  for (let i = 0; i < downs; i++) {
    await new test_driver.Actions().keyDown(DOWN).keyUp(DOWN).send();
  }
  assert_equals(changes, 0,
    'precondition: the click should have opened the drop-down box, where an arrow key highlights an option and ' +
    'fires no change event until the option is picked');
  await new test_driver.Actions().keyDown(ENTER).keyUp(ENTER).send();
  await tasks();
  select.removeEventListener('change', count);
  assert_equals(changes, 1, 'precondition: picking another option from the drop-down box should fire one change event');
}

// Loads the address in a new iframe and resolves with the frame once it has loaded.
function frame(t, name) {
  const iframe = document.createElement('iframe');
  iframe.name = name;
  document.body.append(iframe);
  t.add_cleanup(() => iframe.remove());
  return iframe;
}

// Submits the form into a new iframe with `submit` (a function that starts the submission), and resolves with the
// query string the server would get, without the leading "?".
function submitted(t, f, submit) {
  const name = `frame-${Math.random().toString(36).slice(2)}`;
  const iframe = frame(t, name);
  f.target = name;
  f.method = 'get';
  f.action = new URL('resources/blank.html', location.href).href;
  return new Promise((resolve) => {
    iframe.addEventListener('load', () => {
      const search = iframe.contentWindow.location.search;
      if (search) resolve(search.slice(1));
    });
    submit(f);
  });
}
