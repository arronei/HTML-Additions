// A service worker that stands in for a server whose answers the test decides, so no test depends on how long a
// response takes. It answers only for resources/server; every other request goes to the network as usual.
//
// For each request to resources/server?channel=<name> it posts { request, method, url, body } on the BroadcastChannel
// with that name, and holds the response until the test answers on that channel with
// { answer: <request>, status, headers, body, open }. With "open", the body is sent but never finished, until
// { finish: <request> } arrives. See server() in helpers.js.
//
// The manual tests have no channel: resources/server?delay=<ms> waits that long, and answers with a page.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (!url.pathname.endsWith('/resources/server')) return;
  if (!url.searchParams.has('channel')) {
    event.respondWith((async () => {
      await new Promise((resolve) => setTimeout(resolve, Number(url.searchParams.get('delay'))));
      return new Response(`<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>The next page</title>
<h1>The next page</h1>
<p>The server has your form. Go back with the Back button.</p>`, { headers: { 'content-type': 'text/html; charset=utf-8' } });
    })());
    return;
  }
  event.respondWith((async () => {
    const channel = new BroadcastChannel(url.searchParams.get('channel'));
    const request = crypto.randomUUID();
    const heard = (key) => new Promise((resolve) => {
      channel.addEventListener('message', ({ data }) => { if (data[key] === request) resolve(data); });
    });
    const answered = heard('answer');
    const finished = heard('finish');
    channel.postMessage({ request, method: event.request.method, url: event.request.url, body: await event.request.text() });
    const { status = 200, headers = {}, body = null, open = false } = await answered;
    if (!open) {
      channel.close();
      return new Response(body, { status, headers });
    }
    event.waitUntil(finished);
    const stream = new ReadableStream({
      async start(controller) {
        controller.enqueue(new TextEncoder().encode(body));
        await finished;
        channel.close();
        try { controller.close(); } catch {} // The browser may have canceled it.
      },
    });
    return new Response(stream, { status, headers });
  })());
});
