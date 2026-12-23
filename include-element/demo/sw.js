// The native demo's stand-in for a slow server. A request under demo/ whose URL has ?delay=<milliseconds> is answered
// with the same file, that much later. The page and its frames need it for the checks of the window's load event and
// of blocking="render", which need a fragment that takes a while to arrive. It caches nothing.
'use strict';
self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', (event) => { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  const delay = Math.min(Number(url.searchParams.get('delay')) || 0, 5000);
  if (url.origin !== self.location.origin || !delay) return;
  event.respondWith(new Promise((resolve) => setTimeout(resolve, delay)).then(() => fetch(event.request)));
});
