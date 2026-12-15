'use strict';

// Registers echo-sw.js and resolves once it is active, so pages in its scope are controlled by it.
async function registerEcho(script = 'resources/echo-sw.js', scope = 'resources/') {
  const registration = await navigator.serviceWorker.register(script, { scope });
  const worker = registration.installing ?? registration.waiting ?? registration.active;
  if (worker.state !== 'activated') {
    await new Promise((resolve) => worker.addEventListener('statechange', () => worker.state === 'activated' && resolve()));
  }
}

// A URL for this path on another origin.
function crossOrigin(path) {
  const url = new URL(path, location.href);
  // Locally, localhost and 127.0.0.1 are different origins; on a WPT server, www1 is another subdomain.
  url.hostname = { localhost: '127.0.0.1', '127.0.0.1': 'localhost' }[url.hostname] ?? `www1.${url.hostname}`;
  return url.href;
}

// Registers the echo service worker on another origin, from a frame on that origin, and resolves with that frame.
// Forms can target it by its name, "other": it is already on the other origin, so navigating it to the echo doesn't
// move it to another process, which can upset the test runner.
async function registerCrossOriginEcho(t) {
  const frame = document.createElement('iframe');
  const registered = new Promise((resolve) => {
    window.addEventListener('message', function listener(event) {
      if (event.data !== 'registered') return;
      window.removeEventListener('message', listener);
      resolve();
    });
  });
  frame.name = 'other';
  frame.src = crossOrigin('resources/register.html');
  document.body.append(frame);
  t.add_cleanup(() => frame.remove());
  await registered;
  return frame.contentWindow;
}

// Loads resources/frame.html in an iframe, with the polyfill if this page has it, and puts html in its body.
// Resolves with the iframe's window.
async function frame(t, html) {
  const iframe = document.createElement('iframe');
  iframe.src = `resources/frame.html${location.search}`;
  const loaded = new Promise((resolve) => { iframe.onload = resolve; });
  document.body.append(iframe);
  t.add_cleanup(() => iframe.remove());
  await loaded;
  iframe.onload = null;
  iframe.contentDocument.body.innerHTML = html;
  return iframe.contentWindow;
}

// Resolves with the next report that the echo page in win posts, or 'nothing' after a few seconds.
function echoed(win, timeout = 3000) {
  return new Promise((resolve) => {
    const timer = step_timeout(() => done('nothing'), timeout);
    function done(value) {
      clearTimeout(timer);
      window.removeEventListener('message', listener);
      resolve(value);
    }
    function listener(event) {
      if (event.source === win) done(event.data);
    }
    window.addEventListener('message', listener);
  });
}

// Puts html, which holds one form, in a frame, submits the form with requestSubmit(submitter), and resolves with the
// echo's report. The form's action should be "echo".
async function submitted(t, html, submitter = null) {
  const win = await frame(t, html);
  const report = echoed(win);
  const form = win.document.querySelector('form');
  form.requestSubmit(submitter && win.document.querySelector(submitter));
  return report;
}

// The parsed JSON body of the form in html.
async function json(t, html) {
  const report = await submitted(t, `<form method="post" action="echo" enctype="application/json">${html}</form>`);
  assert_equals(report.type, 'application/json', 'content type');
  return JSON.parse(report.body);
}
