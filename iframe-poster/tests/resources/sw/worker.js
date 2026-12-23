// A service worker for the click-to-load iframe tests. It stands in for the server: it records every request that
// reaches it from the pages it controls (resources/sw/host.html and the frames inside it) and every navigation to a
// URL under resources/sw/, so a test can ask whether a request was sent at all. A request whose URL has ?hold is not
// answered until the test says so, which is how a test makes a slow response.
//
//   frame.html?…   is answered with ../frame.html, the page the other tests load in their frames.
//   poster.png?…   is answered with ../poster.png.
//
// Messages, each with a MessagePort for the answer: { type: 'log' } answers with the URLs requested so far;
// { type: 'release' } answers every held request, or with match: '…' only those whose URL contains that text;
// { type: 'reset' } forgets the log.
'use strict';
let log = [];
let held = [];
self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', (event) => { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  log.push(url.href);
  const file = url.pathname.split('/').pop();
  const target = { 'frame.html': '../frame.html', 'poster.png': '../poster.png' }[file];
  if (!target && !url.searchParams.has('hold')) return;
  event.respondWith((async () => {
    if (url.searchParams.has('hold')) await new Promise((resolve) => held.push([url.href, resolve]));
    return fetch(target ? new URL(target, self.location.href) : event.request);
  })());
});
self.addEventListener('message', (event) => {
  const port = event.ports[0];
  if (event.data.type === 'log') port.postMessage(log);
  else if (event.data.type === 'release') {
    const match = event.data.match ?? '';
    const release = held.filter(([url]) => url.includes(match));
    held = held.filter((entry) => !release.includes(entry));
    for (const [, resolve] of release) resolve();
    port.postMessage(true);
  }
  else if (event.data.type === 'reset') { log = []; port.postMessage(true); }
});
