// A service worker for the formatter-attribute tests: it stands in for a server that receives a POST. It answers
// every request under resources/echo/ with JSON holding the request's method, Content-Type, and body as text, so a
// test can read back exactly what a form submission sent (see multipart_submission() in helpers.js).
'use strict';
self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', (event) => { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (event) => {
  if (!new URL(event.request.url).pathname.includes('/resources/echo/')) return;
  event.respondWith((async () => {
    const echo = { method: event.request.method, contentType: event.request.headers.get('content-type') ?? '',
      body: await event.request.text() };
    return new Response(JSON.stringify(echo), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
  })());
});
