// A service worker for the JSON templates tests. It stands in for the server, which the tests can't otherwise
// control: it records every request that reaches it from the pages it controls (resources/sw/host*.html), with the
// request's method, mode, credentials mode, destination and Accept header, and it answers requests for
// resources/sw/data with whatever the URL's parameters ask for.
//
//   data?body=…           the body, as text (UTF-8). Default: empty.
//       &status=…         the status. Default: 200.
//       &hold=<name>      the response is not sent until the test releases <name>.
//       &break            sends the body, then fails the response before it is complete, as a dropped connection does.
//   On another origin, a path that ends with /json-templates-sw-cross-origin is answered the same way, or, with
//   &nocors, as a server without Access-Control-Allow-Origin answers. The request never leaves the browser.
//
// Messages, each with a MessagePort for the answer:
//   { type: 'log' }             answers with the requests so far.
//   { type: 'release', name }   sends the responses held under that name (every held response without a name).
//   { type: 'reset' }           forgets the log.
'use strict';
let log = [];
let held = [];
self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', (event) => { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  log.push({ url: url.href, method: request.method, mode: request.mode, credentials: request.credentials,
    destination: request.destination, accept: request.headers.get('accept') });
  const own = url.origin === self.location.origin && url.pathname.endsWith('/resources/sw/data');
  const other = url.origin !== self.location.origin && url.pathname.endsWith('/json-templates-sw-cross-origin');
  if (!own && !other) return;
  event.respondWith((async () => {
    const params = url.searchParams;
    if (params.has('hold')) await new Promise((resolve) => held.push([params.get('hold'), resolve]));
    if (params.has('nocors')) return Response.error();
    const status = Number(params.get('status') ?? 200);
    const init = { status, headers: { 'Content-Type': 'application/json' } };
    const body = params.get('body') ?? '';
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
    return new Response(status === 204 ? null : body, init);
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
