// Helpers shared by the built-in commands tests.
'use strict';

// Adds markup to the page for one test, and removes it afterward.
function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  return (id) => document.getElementById(id);
}

// A one-second tone as a WAV file, so the media tests need no media file.
function toneURL() {
  const rate = 8000;
  const view = new DataView(new ArrayBuffer(44 + rate));
  const text = (offset, s) => [...s].forEach((c, i) => view.setUint8(offset + i, c.charCodeAt(0)));
  text(0, 'RIFF'); view.setUint32(4, 36 + rate, true); text(8, 'WAVEfmt ');
  view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
  view.setUint32(24, rate, true); view.setUint32(28, rate, true); view.setUint16(32, 1, true); view.setUint16(34, 8, true);
  text(36, 'data'); view.setUint32(40, rate, true);
  for (let i = 0; i < rate; i++) view.setUint8(44 + i, 128 + Math.round(20 * Math.sin(2 * Math.PI * 440 * i / rate)));
  return URL.createObjectURL(new Blob([view], { type: 'audio/wav' }));
}

// Resolves after an event, or after a short time without one, with whether the event fired.
const eventFired = (target, type, ms = 1000) => new Promise((resolve) => {
  const timer = setTimeout(() => resolve(false), ms);
  target.addEventListener(type, () => { clearTimeout(timer); resolve(true); }, { once: true });
});

const tick = () => new Promise((resolve) => setTimeout(resolve, 50));

// Assertion messages say what the spec expects and which section says so: "<what>: <expectation> (#section)". Sections
// are anchors in https://arronei.github.io/HTML-Additions/builtin-commands/spec/.

// Records the command events that a target receives. With cancel, each one is canceled, so the command doesn't run.
// A subtest that checks that a command did nothing first checks here that the command event fired: in a browser
// without the feature no event fires for the new keywords, so "nothing happened" alone would pass there too.
function recordCommands(target, { cancel = false } = {}) {
  const events = [];
  target.addEventListener('command', (event) => {
    events.push(event);
    if (cancel) event.preventDefault();
  });
  return events;
}

function assert_command_fired(events, keyword, what) {
  assert_equals(events.length, 1,
    `${what}: precondition, one command event should fire at the target, so the command reached its own steps ` +
    '(keywords and valid targets, #keywords, #valid-commands; the event fires before the steps, #patch-activation)');
  assert_equals(events[0].command, keyword, `${what}: the command event's command should be "${keyword}" (#keywords)`);
}

// Reads and writes the system clipboard from this document. A real click in a frame leaves focus there, and
// the async clipboard API needs the calling document to have focus, so focus comes back here first.
async function clipboardWrite(text) {
  assert_true(isSecureContext, 'precondition: the async clipboard API needs a secure context, so this test is in an .https file');
  window.focus();
  await navigator.clipboard.writeText(text);
}
async function clipboardRead() {
  window.focus();
  return (await navigator.clipboard.readText()).replace(/\r\n/g, '\n'); // The system clipboard may use CRLF.
}

// Loads resources/frame.html, a same-origin page, in a new iframe for one subtest, and puts the HTML in its body.
// allow and sandbox set the iframe's attributes, and hash is added to the frame's URL. The frame's URL keeps this
// test's query, so with ?polyfill the frame loads the polyfill too, as the test does.
async function frameFixture(t, html, { allow, sandbox, hash = '', style = 'width: 480px; height: 240px' } = {}) {
  const frame = document.createElement('iframe');
  if (allow !== undefined) frame.allow = allow;
  if (sandbox !== undefined) frame.sandbox = sandbox;
  frame.style.cssText = style;
  const loaded = new Promise((resolve) => frame.addEventListener('load', resolve, { once: true }));
  frame.src = new URL(`resources/frame.html${location.search}${hash}`, location.href).href;
  document.body.append(frame);
  t.add_cleanup(() => {
    window.focus();
    frame.remove();
  });
  await loaded;
  const doc = frame.contentDocument;
  doc.body.innerHTML = html;
  return { frame, win: frame.contentWindow, doc, $: (id) => doc.getElementById(id) };
}

// Waits for an iframe's document to load, and returns the iframe.
function frameLoaded(frame) {
  return new Promise((resolve) => frame.addEventListener('load', () => resolve(frame), { once: true }));
}

// Clicks an element in an iframe of this page with real input, as test_driver.click() does for this page's elements.
async function clickInFrame(frame, element) {
  frame.scrollIntoView({ block: 'center' });
  element.scrollIntoView({ block: 'center' });
  const outer = frame.getBoundingClientRect();
  const inner = element.getBoundingClientRect();
  const x = Math.round(outer.left + frame.clientLeft + inner.left + inner.width / 2);
  const y = Math.round(outer.top + frame.clientTop + inner.top + inner.height / 2);
  await new test_driver.Actions().pointerMove(x, y, { origin: 'viewport' }).pointerDown().pointerUp().send();
}

// Leaves fullscreen completely, and lets the fullscreenchange events that causes fire before the next subtest.
async function leaveFullscreen(doc = document) {
  while (doc.fullscreenElement) await doc.exitFullscreen().catch(() => {});
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}

// Another origin for this test server, for a cross-origin frame. The runner serves the repository at 127.0.0.1, which
// localhost reaches too; on a web-platform-tests server, the www subdomain is another origin.
function crossOriginURL(path) {
  const url = new URL(path, location.href);
  if (url.hostname === '127.0.0.1') url.hostname = 'localhost';
  else if (url.hostname === 'localhost') url.hostname = '127.0.0.1';
  else url.hostname = `www.${url.hostname}`;
  return url.href;
}

// For the manual tests and the native demo: whether a button with the keyword fires a command event at the target,
// which is how a page can tell that the command is valid there and runs (#valid-commands, #patch-activation). The
// event is canceled, so the command itself doesn't run. Throws, with what the spec expects, when it doesn't fire.
function assert_command_runs(target, keyword) {
  const doc = target.ownerDocument;
  const button = doc.createElement('button');
  button.setAttribute('command', keyword);
  button.hidden = true;
  doc.body.append(button);
  button.commandForElement = target;
  const events = [];
  const listener = (event) => { events.push(event); event.preventDefault(); };
  target.addEventListener('command', listener, { capture: true });
  try {
    button.click();
  } finally {
    target.removeEventListener('command', listener, { capture: true });
    button.remove();
  }
  assert_command_fired(events, keyword, `precondition: a ${keyword} button aimed at ${target.id ? `#${target.id}` : `a <${target.localName}>`}`);
}

// The same for a print or share button with no commandfor attribute, whose target is the document element
// (#no-target). The event is canceled, so nothing is printed or shared. Throws when no event fires there.
function assert_no_target_command_runs(doc, keyword) {
  const button = doc.createElement('button');
  button.setAttribute('command', keyword);
  button.hidden = true;
  doc.body.append(button);
  const events = [];
  const listener = (event) => {
    if (event.target !== doc.documentElement) return;
    events.push(event);
    event.preventDefault();
  };
  doc.documentElement.addEventListener('command', listener, { capture: true });
  try {
    button.click();
  } finally {
    doc.documentElement.removeEventListener('command', listener, { capture: true });
    button.remove();
  }
  assert_command_fired(events, keyword, `precondition: a ${keyword} button with no commandfor attribute, aimed at the <html> element`);
}
