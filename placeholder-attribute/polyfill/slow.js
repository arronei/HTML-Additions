// A service worker for demo.html. It holds back the response to any URL with ?delay=<ms>, to stand in for a slow
// network. Opened from a file: URL, the demo runs without it and the images arrive at once.
//
// Copyright (c) 2026 Arron Eicholz. CC BY 4.0: https://creativecommons.org/licenses/by/4.0/
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (event) => {
  const delay = Number(new URL(event.request.url).searchParams.get('delay'));
  if (delay > 0) event.respondWith(new Promise((resolve) => setTimeout(resolve, delay)).then(() => fetch(event.request)));
});
