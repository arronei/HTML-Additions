// A service worker for the include element tests. It stands in for the server, which the tests can't otherwise
// control: it records every request that reaches it from the pages it controls (resources/sw/host*.html), with the
// request's mode, credentials mode, cache mode and destination, and it answers requests for resources/sw/fragment with whatever
// the URL's parameters ask for.
//
//   fragment?html=…          the body, as text (UTF-8). Default: empty.
//           &type=…          the Content-Type. Default: text/html. An empty type sends no Content-Type at all.
//           &status=…        the status. Default: 200.
//           &hold=<name>     the response is not sent until the test releases <name>.
//           &via-data        answers with the response of a fetch of a data: URL of the same body and type, so the
//                            response's URL is a data: URL, as after a redirect to another origin.
//           &nobody          answers with a null body.
//           &break           sends the body, then fails the response before it is complete, as a dropped connection does.
//   On another origin, a path that ends with /include-sw-cross-origin is answered the same way: the request never
//   leaves the browser, and the page sees a response from that origin that CORS allows.
//
// Messages, each with a MessagePort for the answer:
//   { type: 'log' }                  answers with the requests so far: { url, mode, credentials, destination, method, cache }.
//   { type: 'release', name }        sends the responses held under that name (every held response without a name).
//   { type: 'reset' }                forgets the log.
'use strict';
let log = [];
let held = [];
self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', (event) => { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  log.push({ url: url.href, mode: request.mode, credentials: request.credentials, destination: request.destination, method: request.method, cache: request.cache });
  const own = url.origin === self.location.origin && url.pathname.endsWith('/resources/sw/fragment');
  const other = url.origin !== self.location.origin && url.pathname.endsWith('/include-sw-cross-origin');
  if (!own && !other) return;
  event.respondWith((async () => {
    const params = url.searchParams;
    if (params.has('hold')) await new Promise((resolve) => held.push([params.get('hold'), resolve]));
    const type = params.get('type') ?? 'text/html';
    const body = params.get('html') ?? '';
    if (params.has('via-data')) return fetch(`data:${type},${encodeURIComponent(body)}`);
    const init = { status: Number(params.get('status') ?? 200), headers: type ? { 'Content-Type': type } : {} };
    if (params.has('break')) {
      let sent = false;
      return new Response(new ReadableStream({
        pull(controller) {
          if (sent) controller.error(new Error('The response broke off.'));
          else controller.enqueue(new TextEncoder().encode(body));
          sent = true;
        },
      }), init);
    }
    // An ArrayBuffer body gets no Content-Type of its own, so an empty type really sends none.
    const bytes = params.has('nobody') ? null : new TextEncoder().encode(body).buffer;
    return new Response(bytes, init);
  })());
});
self.addEventListener('message', (event) => {
  const port = event.ports[0];
  if (event.data.type === 'log') port.postMessage(log);
  else if (event.data.type === 'release') {
    const name = event.data.name;
    const release = held.filter(([held_name]) => name === undefined || held_name === name);
    held = held.filter((entry) => !release.includes(entry));
    for (const [, resolve] of release) resolve();
    port.postMessage(release.length);
  } else if (event.data.type === 'reset') { log = []; port.postMessage(true); }
});
