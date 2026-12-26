// Starts the service worker in worker.js for a test, and talks to it. Load fixture.js first.
'use strict';

const SW_SCOPE = new URL('./', document.currentScript.src).href;
const SW_SCRIPT = new URL('worker.js', document.currentScript.src).href;

// A URL that the worker answers with this HTML; options become the parameters that worker.js documents, for example
// { hold: 'a' }, { type: 'text/plain' }, { status: 500 }, { 'via-data': '' }. label keeps URLs apart in the log.
let fragmentCount = 0;
function swFragment(html, options = {}, label = 'fragment') {
  const url = new URL('fragment', SW_SCOPE);
  url.searchParams.set('n', `${label}-${++fragmentCount}`);
  url.searchParams.set('html', html);
  for (const [name, value] of Object.entries(options)) url.searchParams.set(name, value);
  return url.href;
}

// The same, on another origin. The worker answers it without the request leaving the browser.
function swCrossOriginFragment(html, options = {}) {
  const url = new URL(swFragment(html, options, 'cross-origin'));
  // Locally, localhost and 127.0.0.1 are different origins; on a WPT server, www1 is another subdomain.
  url.hostname = { localhost: '127.0.0.1', '127.0.0.1': 'localhost' }[url.hostname] ?? `www1.${url.hostname}`;
  url.pathname = '/include-sw-cross-origin';
  return url.href;
}

// Registers the worker, waits until it is active, and unregisters it when the subtest ends. Resolves with
//   requests(): the requests the worker has seen, as a promise for [{ url, mode, credentials, destination, method, cache }];
//   requestsFor(url): those for exactly that URL (compared without a #fragment);
//   release(name): sends the responses held with hold=name (all held responses when name is omitted).
async function serviceWorker(t) {
  // A page has a service worker only in a secure context. The web-platform-tests server serves a test over https,
  // and so in a secure context, only when the file's name has .https.
  assert_true(window.isSecureContext, 'precondition: this test needs a service worker, so it must run in a secure context (isSecureContext is false; the file name needs .https)');
  assert_true('serviceWorker' in navigator, 'precondition: this test needs a service worker, so it must run in a secure context');
  const registration = await navigator.serviceWorker.register(SW_SCRIPT, { scope: SW_SCOPE });
  const worker = registration.installing ?? registration.waiting ?? registration.active;
  await new Promise((resolve) => {
    const check = () => { if (worker.state === 'activated') resolve(); };
    worker.addEventListener('statechange', check);
    check();
  });
  const ask = (message) => new Promise((resolve) => {
    const channel = new MessageChannel();
    channel.port1.onmessage = (event) => resolve(event.data);
    worker.postMessage(message, [channel.port2]);
  });
  await ask({ type: 'reset' });
  // Answer anything still held, then unregister. A worker that has stopped doesn't answer, so don't wait for it long.
  t.add_cleanup(async () => {
    await Promise.race([ask({ type: 'release' }), new Promise((resolve) => setTimeout(resolve, 500))]);
    await registration.unregister();
  });
  const requests = () => ask({ type: 'log' });
  const bare = (url) => url.split('#')[0];
  return {
    requests,
    requestsFor: async (url) => (await requests()).filter((request) => bare(request.url) === bare(new URL(url, SW_SCOPE).href)),
    release: (name) => ask({ type: 'release', name }),
  };
}

// Loads resources/sw/host.html, a page the worker controls, in an iframe of this page, with html as its body, which
// the parser inserts. With the polyfill on this page, the host page loads it too. Resolves, as soon as the page's
// own markup has been parsed (DOMContentLoaded), with
//   frame: the iframe; doc: its document; win: its window; $(selector): an element of it;
//   log(): what the page recorded so far, in order: 'first frame', 'DOMContentLoaded', 'window load',
//          'load <id>' and 'error <id>' for the load and error events of its includes;
//   logged(entry, ms): resolves true once the log has the entry, false after ms (default 3000).
async function hostPage(t, html, { page = 'host.html', width = 400, height = 300, hash = '' } = {}) {
  const frame = document.createElement('iframe');
  frame.width = width;
  frame.height = height;
  const polyfill = new URLSearchParams(location.search).has('polyfill') ? 'polyfill&' : '';
  frame.src = `${SW_SCOPE}${page}?${polyfill}body=${encodeURIComponent(html)}${hash}`;
  document.body.append(frame);
  t.add_cleanup(() => frame.remove());
  const host = {
    frame,
    get doc() { return frame.contentDocument; },
    get win() { return frame.contentWindow; },
    $: (selector) => frame.contentDocument.querySelector(selector),
    log: () => [...(frame.contentWindow.hostLog ?? [])],
    async logged(entry, ms = 3000) {
      for (const start = performance.now(); performance.now() - start < ms;) {
        if (host.log().includes(entry)) return true;
        await new Promise((resolve) => t.step_timeout(resolve, 20));
      }
      return host.log().includes(entry);
    },
  };
  assert_true(await host.logged('DOMContentLoaded', 5000), 'precondition: the host page was parsed');
  return host;
}

// The precondition for subtests in a host page that assert that something does not happen: the host page has the
// feature, and its include for a fragment the worker answers at once has loaded.
function assert_host_supports_include(host) {
  assert_true('HTMLIncludeElement' in host.win, 'precondition: the browser implements the include element (HTMLIncludeElement is exposed on Window, #the-idl)');
}
