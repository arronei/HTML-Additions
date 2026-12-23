// Starts the service worker in worker.js for a test, and talks to it. Load helpers.js first.
'use strict';

const SW_SCOPE = new URL('./', document.currentScript.src).href;
const SW_SCRIPT = new URL('worker.js', document.currentScript.src).href;

// Registers the worker, waits until it is active, and unregisters it when the subtest ends. Resolves with
//   requests(): the URLs of the requests the worker has seen, as a promise;
//   requested(part): whether one of them contains part, as a promise;
//   release(match): answers the requests held back with ?hold; with match, only those whose URL contains it.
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
  const ask = (type, match) => new Promise((resolve) => {
    const channel = new MessageChannel();
    channel.port1.onmessage = (event) => resolve(event.data);
    worker.postMessage({ type, match }, [channel.port2]);
  });
  await ask('reset');
  // Answer anything still held, then unregister. A worker that has stopped doesn't answer, so don't wait for it long.
  t.add_cleanup(async () => {
    await Promise.race([ask('release'), new Promise((resolve) => setTimeout(resolve, 500))]);
    await registration.unregister();
  });
  const requests = () => ask('log');
  return { requests, requested: async (part) => (await requests()).some((url) => url.includes(part)), release: (match) => ask('release', match) };
}

// Loads resources/sw/host.html, a page the worker controls, in an iframe of this page, with html as its body. The
// parser inserts the html, as it would in a real page. With the polyfill on this page, the host page loads it too.
// Resolves with the host iframe once its load event has fired; rejects if that takes more than 5 seconds (or ms).
function hostPage(t, html, { width = 400, height = 300, ms = 5000 } = {}) {
  const host = document.createElement('iframe');
  host.width = width;
  host.height = height;
  const polyfill = new URLSearchParams(location.search).has('polyfill') ? 'polyfill&' : '';
  const loaded = new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`the page's load event did not fire within ${ms / 1000} seconds`)), ms);
    window.addEventListener('message', function listener(event) {
      if (event.source !== host.contentWindow || event.data?.type !== 'host-loaded') return;
      window.removeEventListener('message', listener);
      clearTimeout(timer);
      resolve(host);
    });
  });
  loaded.catch(() => {});
  host.src = `${SW_SCOPE}host.html?${polyfill}body=${encodeURIComponent(html)}`;
  document.body.append(host);
  t.add_cleanup(() => host.remove());
  return loaded;
}
