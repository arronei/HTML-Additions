// A service worker for the tests that need an image, a poster, or a video that is still arriving. It answers every
// URL that has ?hold=<id> itself, with the bytes of the file the URL names, and sends nothing until the page tells it
// to (see holdRequests() in resources/fixture.js). The page posts { hold: id, … } with one of:
//   send: n       respond if that hasn't happened, and send the file's bytes up to offset n
//   finish: true  send the rest and end the response
//   fail: true    a network error: before the response has started, or in the middle of it
//   status: 404   respond with that status and no body
//   describe: true  nothing is sent: once the request has been made, the message's port gets what the request was like,
//                   { destination, mode, credentials, referrer, referrerPolicy }
// and gets "done" back on the message's port (or, for describe, the description). A browser may ask for one URL more than once; every request with the
// same id gets the same bytes at the same time, and one that comes late gets what was sent so far.
// It lives in tests/, not tests/resources/, so that its scope covers the test pages. On a web-platform-tests server
// it needs a secure context, hence the tests' .https.html names.
'use strict';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

const held = new Map(); // id -> the state of the requests with that id

function entry(id) {
  if (!held.has(id)) {
    const state = { body: null, sent: 0, streams: [], end: null, request: null };
    state.fetched = new Promise((resolve) => { state.onFetched = resolve; });
    state.respond = new Promise((resolve) => { state.onRespond = resolve; });
    held.set(id, state);
  }
  return held.get(id);
}

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  const id = url.searchParams.get('hold');
  if (id === null) return;
  const state = entry(id);
  const { destination, mode, credentials, referrer, referrerPolicy } = event.request;
  state.request ??= { destination, mode, credentials, referrer, referrerPolicy };
  event.respondWith((async () => {
    state.body ??= new Uint8Array(await (await fetch(url.pathname, { cache: 'no-store' })).arrayBuffer());
    state.onFetched();
    const how = await state.respond;
    if (how.fail) return Response.error();
    if (how.status) return new Response(null, { status: how.status });
    const stream = new ReadableStream({
      start(controller) {
        if (state.sent) controller.enqueue(state.body.slice(0, state.sent));
        if (state.end === 'finish') controller.close();
        else if (state.end === 'fail') controller.error(new TypeError('The test failed this response.'));
        else state.streams.push(controller);
      },
    });
    return new Response(stream, {
      headers: { 'content-type': url.searchParams.get('type') ?? 'application/octet-stream', 'cache-control': 'no-store' },
    });
  })());
});

self.addEventListener('message', (event) => {
  const { hold, send, finish, fail, status, describe } = event.data ?? {};
  if (hold === undefined) return;
  const state = entry(String(hold));
  event.waitUntil((async () => {
    if (describe) {
      await state.fetched;
      event.ports[0]?.postMessage(state.request);
      return;
    }
    if (fail && !state.body) {
      // A request that is failed before it was made, as when a test ends early, fails when it comes.
      state.onRespond({ fail: true });
      state.end = 'fail';
    }
    if (!state.end) await state.fetched;
    if (!state.end) {
      if (fail && !state.streams.length && !state.sent) {
        state.onRespond({ fail: true });
        state.end = 'fail';
      } else if (status) {
        state.onRespond({ status });
        state.end = 'status';
      } else {
        state.onRespond({});
        // The response's stream starts once respondWith() has its response, a few tasks from now.
        for (let i = 0; i < 100 && !state.streams.length; i++) await new Promise((resolve) => setTimeout(resolve, 0));
        if (fail) {
          for (const controller of state.streams) controller.error(new TypeError('The test failed this response.'));
          state.end = 'fail';
        } else {
          const end = finish ? state.body.length : Math.min(send, state.body.length);
          if (end > state.sent) {
            for (const controller of state.streams) controller.enqueue(state.body.slice(state.sent, end));
            state.sent = end;
          }
          if (finish) {
            for (const controller of state.streams) controller.close();
            state.end = 'finish';
          }
        }
        if (state.end) state.streams = [];
      }
    }
    event.ports[0]?.postMessage('done');
  })());
});
