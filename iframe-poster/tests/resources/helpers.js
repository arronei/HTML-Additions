// Shared helpers for the click-to-load iframe tests.
'use strict';

// Chromium's own test runner lets a page open popups without user activation. Block them, as browsers do, so the tests
// can see whether a frame got the activation for one.
if (window.testRunner) testRunner.setPopupBlockingEnabled(true);

const FRAME = new URL('frame.html', document.currentScript.src).href;
const POSTER = new URL('poster.png', document.currentScript.src).href;

// frame.html (or another path) on another origin of this test server. The runner serves the repository at 127.0.0.1,
// and Chrome resolves every name under localhost to the same address, so www1.site.localhost and www2.site.localhost
// are two origins of one site, and both are another site than the test's. On a web-platform-tests server, www1 and
// www2 are subdomains of the test's host.
// TODO: arronei: in WPT, take these from /common/get-host-info.sub.js instead.
function onHost(label, path = FRAME) {
  const url = new URL(path, location.href);
  const local = ['127.0.0.1', 'localhost'].includes(location.hostname);
  url.hostname = local ? `${label}.site.localhost` : `${label}.${location.hostname}`;
  return url.href;
}

// Inserts html into the document and removes it when the test ends. Returns a lookup by ID.
function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  return (id) => container.querySelector(`#${id}`);
}

// Records the messages that documents in the frame send when they run, and the frame's load events.
function watch(frame) {
  const record = { ran: [], loads: 0 };
  window.addEventListener('message', (event) => {
    if (event.source === frame.contentWindow && event.data?.type === 'frame-ran') record.ran.push(event.data);
  });
  frame.addEventListener('load', () => record.loads++);
  return record;
}

// Resolves with the message from the next document that runs in the frame. Rejects when none runs in time, so a
// browser that never loads the frame fails the subtest with a message instead of hanging the whole file.
function frameRan(frame, ms = 5000) {
  const promise = new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      window.removeEventListener('message', listener);
      reject(new Error(`no document ran in the frame within ${ms / 1000} seconds, but the frame should have loaded`));
    }, ms);
    function listener(event) {
      if (event.source !== frame.contentWindow || event.data?.type !== 'frame-ran') return;
      window.removeEventListener('message', listener);
      clearTimeout(timer);
      resolve(event.data);
    }
    window.addEventListener('message', listener);
  });
  promise.catch(() => {}); // A subtest that fails before it awaits this must not leave an unhandled rejection.
  return promise;
}

// Loads an ordinary iframe and waits for its document to run, then a little longer. A frame that was going to
// load by now has had every chance to.
async function settle(t) {
  const control = document.createElement('iframe');
  control.src = `${FRAME}?control=${Math.random()}`;
  const ran = frameRan(control);
  document.body.append(control);
  t.add_cleanup(() => control.remove());
  await ran;
  await new Promise((resolve) => t.step_timeout(resolve, 100));
}

// Resolves once condition() is true. Rejects with what the spec expects when it isn't within the time.
function eventually(t, condition, expectation, ms = 5000) {
  return new Promise((resolve, reject) => {
    const start = performance.now();
    (function poll() {
      let value;
      try { value = condition(); } catch { value = false; }
      if (value) resolve(value);
      else if (performance.now() - start > ms) reject(new Error(`${expectation}, but it didn't within ${ms / 1000} seconds`));
      else t.step_timeout(poll, 20);
    })();
  });
}

const pause = (t, ms) => new Promise((resolve) => t.step_timeout(resolve, ms));

function assert_unloaded(frame, record, url) {
  assert_equals(record.ran.length, 0,
    'while an iframe waits for interaction no document should run in it (#patch-process-iframe-attributes: "the element\'s content navigable keeps its initial about:blank document")');
  assert_equals(record.loads, 0,
    'a waiting iframe should fire no load event (#patch-process-iframe-attributes: "the iframe load event steps don\'t run")');
  assert_equals(frame.contentDocument?.URL, 'about:blank',
    'a waiting iframe should keep its initial about:blank document (#patch-process-iframe-attributes)');
  if (url) {
    assert_equals(performance.getEntriesByName(url).length, 0,
      'there should be no resource timing entry for a waiting iframe\'s URL (#patch-process-iframe-attributes: "No request is made to the frame\'s URL")');
  }
}

// A precondition for subtests that go on to activate the frame, or to say that something did not happen: the frame
// is waiting now. In a browser without the feature the frame has loaded, so the subtest fails here.
function assert_waiting(frame, record, what = 'the iframe') {
  assert_equals(record.ran.length, 0,
    `precondition: ${what} should be waiting for interaction, so no document should have run in it (#waiting-for-interaction)`);
  assert_equals(frame.contentDocument?.URL, 'about:blank',
    `precondition: ${what} should be waiting for interaction, with its initial about:blank document (#patch-process-iframe-attributes)`);
}
