// The native demo's stand-in for a server. There's no server behind this site to receive a form's POST, so this
// service worker answers for one. It loads no polyfill and changes no request.
//
// demo/echo answers with a page that shows the request it received (method, Content-Type, and body) and posts the
//   same to its parent, {method, type, body, query}, for the demo's automated checks.
// demo/redirect?status=307&to=<URL> answers with a redirect to that URL, with that status.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

const escape = (text) => text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (url.pathname.endsWith('/demo/redirect')) {
    event.respondWith(Response.redirect(url.searchParams.get('to'), Number(url.searchParams.get('status'))));
    return;
  }
  if (!url.pathname.endsWith('/demo/echo')) return;
  event.respondWith((async () => {
    const report = {
      method: event.request.method,
      type: event.request.headers.get('content-type'),
      body: new TextDecoder('utf-8', { ignoreBOM: true }).decode(await event.request.arrayBuffer()),
      query: url.search,
    };
    const json = JSON.stringify(report).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
    const what = report.method === 'GET' ? `GET ${escape(url.pathname.split('/').pop() + url.search)}`
      : `${escape(report.method)} · Content-Type: ${escape(report.type ?? '(none)')}`;
    return new Response(`<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>What the server received</title>
<style>
  :root { color-scheme: light dark; }
  body { margin: 0.5rem; font: 0.9rem/1.4 ui-monospace, monospace; }
  p { margin: 0 0 0.25rem; }
  pre { margin: 0; white-space: pre-wrap; overflow-wrap: anywhere; }
</style>
<p>The server received: <strong id="request">${what}</strong></p>
<pre id="body">${escape(report.body) || '(no body)'}</pre>
<script>parent.postMessage(${json}, '*');</script>`, { headers: { 'content-type': 'text/html; charset=utf-8' } });
  })());
});
