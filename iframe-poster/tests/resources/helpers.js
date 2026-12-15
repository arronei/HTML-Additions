// Shared helpers for the click-to-load iframe tests.
'use strict';

const FRAME = new URL('frame.html', document.currentScript.src).href;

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

// Resolves with the message from the next document that runs in the frame.
function frameRan(frame) {
  return new Promise((resolve) => window.addEventListener('message', function listener(event) {
    if (event.source !== frame.contentWindow || event.data?.type !== 'frame-ran') return;
    window.removeEventListener('message', listener);
    resolve(event.data);
  }));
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

function assert_unloaded(frame, record, url) {
  assert_equals(record.ran.length, 0, 'no document ran in the frame');
  assert_equals(record.loads, 0, 'no load event');
  assert_equals(frame.contentDocument?.URL, 'about:blank', 'the frame keeps its initial about:blank document');
  if (url) assert_equals(performance.getEntriesByName(url).length, 0, 'no resource timing entry for the URL');
}
