// A service worker that stands in for a server, for forms to submit to:
//
// resources/echo answers with a page that posts the request to its parent: {method, type, body, query, bytes, origin}.
//   type is the Content-Type header, body the request's body decoded as UTF-8 (a byte order mark is kept), and bytes the body's bytes as an array
//   of numbers when there are at most 64 of them (the decoded text can't show a byte order mark or an encoding error).
// resources/redirect?status=307&to=<URL>&token=<any text> answers with a redirect to that URL, with that status. First
//   it tells every page what it saw, {redirect: true, token, method, type, body}, on the BroadcastChannel named
//   "json-enctype-redirect", so a test can tell that the request reached this origin even when the redirect then
//   fails.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (url.pathname.endsWith('/resources/redirect')) {
    event.respondWith((async () => {
      const seen = {
        redirect: true,
        token: url.searchParams.get('token'),
        method: event.request.method,
        type: event.request.headers.get('content-type'),
        body: await event.request.text(),
      };
      const channel = new BroadcastChannel('json-enctype-redirect');
      channel.postMessage(seen);
      channel.close();
      return Response.redirect(url.searchParams.get('to'), Number(url.searchParams.get('status')));
    })());
    return;
  }
  if (!url.pathname.endsWith('/resources/echo')) return;
  event.respondWith((async () => {
    const bytes = new Uint8Array(await event.request.arrayBuffer());
    const report = {
      method: event.request.method,
      type: event.request.headers.get('content-type'),
      body: new TextDecoder('utf-8', { ignoreBOM: true }).decode(bytes),
      query: url.search,
      bytes: bytes.length <= 64 ? [...bytes] : null,
      origin: self.location.origin,
    };
    const json = JSON.stringify(report).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
    return new Response(`<!doctype html><meta charset="utf-8"><script>parent.postMessage(${json}, '*');</script>`,
      { headers: { 'content-type': 'text/html; charset=utf-8' } });
  })());
});
