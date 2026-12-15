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
async function typeInto(control, text) {
  control.ownerDocument.defaultView.focus();
  await test_driver.send_keys(control, text);
}

// The values of the form's controls in tree order; checkboxes give their checkedness.
const values = (doc) => [...doc.querySelectorAll('input, textarea, select')]
  .map((control) => (control.type === 'checkbox' ? control.checked : control.value));
