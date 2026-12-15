// A service worker that answers requests for resources/echo with a page that posts the request to its parent:
// {method, type, body, query}. It stands in for a server that echoes what a form sent.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (!url.pathname.endsWith('/resources/echo')) return;
  event.respondWith((async () => {
    const report = {
      method: event.request.method,
      type: event.request.headers.get('content-type'),
      body: await event.request.text(),
      query: url.search,
    };
    const json = JSON.stringify(report).replace(/</g, '\\u003c');
    return new Response(`<!doctype html><script>parent.postMessage(${json}, '*');</script>`,
      { headers: { 'content-type': 'text/html' } });
  })());
});
