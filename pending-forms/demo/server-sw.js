// The native demo's stand-in for a server that is slow, or that answers without a page. It loads no polyfill and
// changes no other request.
//
// demo/server?delay=<ms>&then=<answer> waits, then answers with "page" (an HTML page that says what it got),
//   "nothing" (status 204), or "file" (a download).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (!url.pathname.endsWith('/demo/server')) return;
  event.respondWith((async () => {
    await new Promise((resolve) => setTimeout(resolve, Number(url.searchParams.get('delay')) || 0));
    const then = url.searchParams.get('then');
    if (then === 'nothing') return new Response(null, { status: 204 });
    if (then === 'file') {
      return new Response('This file is the response to the form.\n', {
        headers: { 'content-type': 'application/octet-stream', 'content-disposition': 'attachment; filename="export.txt"', 'x-content-type-options': 'nosniff' },
      });
    }
    return new Response(`<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>The next page</title>
<style>:root { color-scheme: light dark; font-family: system-ui, sans-serif; } body { margin: 1rem; }</style>
<h1>The next page</h1>
<p>The server has your form. Go back with the Back button.</p>`, { headers: { 'content-type': 'text/html; charset=utf-8' } });
  })());
});
