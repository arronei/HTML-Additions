'use strict';

// Each test loads its form in an iframe, and "comes back later" by removing the frame and loading the same markup in
// a new one, as closing a tab and opening the page again does. The frames' srcdoc documents share the test's origin,
// so they share its drafts, and their URL, about:srcdoc, is the same each time.
//
// Each frame records the restore, input, and change events it sees, in `events`, and the form's values when
// DOMContentLoaded fires, in `valuesAtLoad`.
//
// With ?polyfill in the test's URL, each frame loads the polyfill first, as /resources/testharnessreport.js does for
// the test itself. In a web-platform-tests checkout, that line does nothing.
const POLYFILL = location.search.includes('polyfill') ? '<script src="../polyfill/autosave-attribute.js"><\/script>' : '';
const RECORDER = `<script>
  window.events = [];
  for (const type of ['restore', 'input', 'change']) {
    document.addEventListener(type, (event) => events.push(type + ' ' + (event.target.getAttribute('name') || event.target.localName)));
  }
  document.addEventListener('DOMContentLoaded', () => {
    window.valuesAtLoad = [...document.querySelectorAll('input, textarea, select')]
      .map((control) => (control.type === 'checkbox' ? control.checked : control.value));
  });
<\/script>`;

async function openFrame(t, html) {
  const frame = document.createElement('iframe');
  frame.srcdoc = POLYFILL + RECORDER + html;
  const loaded = new Promise((resolve) => frame.addEventListener('load', resolve, { once: true }));
  document.body.append(frame);
  t.add_cleanup(() => frame.remove());
  await loaded;
  return frame;
}

// A key no other test or earlier run uses, so drafts never leak between tests.
const uniqueKey = () => `wpt-${Math.random().toString(36).slice(2)}`;

// Focuses a control in a frame and types into it, as a user would.
//
// WebDriver puts the caret at the end of a control it focuses, and types a period as a period. Chromium's own test
// runner leaves the caret at the start, and presses another key for the characters from ! to . (Page Up for !, Delete
// for a period), so there the caret is moved first and those characters are entered as an input method enters text.
async function typeInto(control, text) {
  const win = control.ownerDocument.defaultView;
  win.focus();
  if (!window.eventSender || !win.textInputController) {
    await test_driver.send_keys(control, text);
    return;
  }
  if (control.ownerDocument.activeElement !== control) {
    control.focus();
    if (typeof control.selectionStart === 'number') control.setSelectionRange(control.value.length, control.value.length);
  }
  for (const part of text.split(/([!-.]+)/)) {
    if (/^[!-.]/.test(part)) win.textInputController.insertText(part);
    else if (part) await test_driver.send_keys(control, part);
  }
}

// The values of the form's controls in tree order; checkboxes give their checkedness.
const values = (doc) => [...doc.querySelectorAll('input, textarea, select')]
  .map((control) => (control.type === 'checkbox' ? control.checked : control.value));

// The rest of this file is for tests that need a page at a real URL, another origin, or the frame's own messages.

// A URL in this folder's resources/, with ?polyfill passed on, so the page loads the polyfill when the test does.
// The query never changes a draft's key (#autosave-keys), and each page reads only the parameters it knows.
function resource(path, origin = '') {
  const url = new URL(`resources/${path}`, location.href);
  if (POLYFILL) url.searchParams.set('polyfill', '');
  return origin ? origin + url.pathname + url.search + url.hash : url.href;
}

// An origin other than the test's, on the same server: 127.0.0.1 and localhost are different sites. (A test imported
// into web-platform-tests would use get_host_info().HTTP_REMOTE_ORIGIN instead.)
const OTHER_ORIGIN = `${location.protocol}//${location.hostname === 'localhost' ? '127.0.0.1' : 'localhost'}${location.port ? `:${location.port}` : ''}`;

// Opens a page at a URL in a new frame, with any attributes (such as sandbox), and returns the frame. Messages the
// page posts to this window are queued from the start, so none is missed; `nextMessage(frame)` takes the next one.
const queues = new Map();
async function openFrameAt(t, url, attributes = {}) {
  const frame = document.createElement('iframe');
  for (const [name, value] of Object.entries(attributes)) frame.setAttribute(name, value);
  frame.src = url;
  const loaded = new Promise((resolve) => frame.addEventListener('load', resolve, { once: true }));
  document.body.append(frame);
  const queue = { messages: [], waiting: [] };
  queues.set(frame.contentWindow, queue);
  t.add_cleanup(() => frame.remove());
  await loaded;
  return frame;
}
window.addEventListener('message', (event) => {
  const queue = queues.get(event.source);
  if (!queue) return;
  if (queue.waiting.length) queue.waiting.shift()(event.data);
  else queue.messages.push(event.data);
});
function nextMessage(frame) {
  const queue = queues.get(frame.contentWindow);
  return queue.messages.length ? Promise.resolve(queue.messages.shift()) : new Promise((resolve) => queue.waiting.push(resolve));
}

// Waits for a frame to load its next document.
const nextLoad = (frame) => new Promise((resolve) => frame.addEventListener('load', resolve, { once: true }));

// Lets the frame run its tasks, so that anything queued (such as a MutationObserver callback) has run.
const settle = (frame) => new Promise((resolve) => frame.contentWindow.setTimeout(resolve));
