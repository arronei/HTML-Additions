'use strict';

// The tests that load this file are in .https files: they read each request through a service worker
// (resources/echo-sw.js), which needs a secure context. A web-platform-tests server serves only *.https.* files from
// a secure origin.
function assert_secure_context() {
  assert_true(isSecureContext, 'precondition: this test reads the form\'s request through a service worker ' +
    '(resources/echo-sw.js), which needs a secure context, so it is in an .https file');
}

// Registers echo-sw.js and resolves once it is active, so pages in its scope are controlled by it. Without a secure
// context there is no service worker: it then registers nothing, and every subtest fails its own precondition.
async function registerEcho(script = 'resources/echo-sw.js', scope = 'resources/') {
  if (!isSecureContext) return;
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
  assert_secure_context();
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

// Loads resources/frame.html (or another page in resources/) in an iframe, with the polyfill if this page has it, and
// puts html in its body. Resolves with the iframe's window.
async function frame(t, html, page = 'frame.html') {
  assert_secure_context();
  const iframe = document.createElement('iframe');
  iframe.src = `resources/${page}${location.search}`;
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

// The helpers below were added with the requirement-by-requirement tests (see ../REQUIREMENTS.md).

const JSON_FORM = '<form method="post" action="echo" enctype="application/json">';

// Checks that a report from the echo is a JSON submission, and returns its body, as text.
function assert_json_request(report, what = 'the form') {
  assert_not_equals(report, 'nothing', `${what} should be submitted: the echo should get a request (#patch-form-submission)`);
  assert_equals(report.method, 'POST', `${what} should be sent with POST (#the-enctype-keyword)`);
  assert_equals(report.type, 'application/json',
    `${what} should be sent with the header Content-Type: application/json, with no parameters (#patch-form-submission: ` +
    'mimeType is `application/json`)');
  return report.body;
}

// The JSON body, as text, that a form with enctype="application/json" and method="post" and these controls submits.
async function jsonBody(t, html, what) {
  return assert_json_request(await submitted(t, `${JSON_FORM}${html}</form>`), what);
}

// The same for a list of [name, value] pairs, each a hidden input made with the DOM, so a name can hold any character.
async function entriesBody(t, pairs, what) {
  const win = await frame(t, `${JSON_FORM}</form>`);
  const form = win.document.querySelector('form');
  for (const [name, value] of pairs) {
    const input = win.document.createElement('input');
    input.type = 'hidden';
    input.name = name;
    input.value = value;
    form.append(input);
  }
  const report = echoed(win);
  form.requestSubmit();
  return assert_json_request(await report, what);
}

// The positive precondition for a subtest that checks that something is NOT sent, or is the same as without this
// specification: the browser submits JSON at all, with a number and with false for an unchecked checkbox. In a browser
// without the feature this fails, so such a subtest can't pass there by accident.
async function assert_json_supported(t) {
  const report = await submitted(t, `${JSON_FORM}<input type="number" name="n" value="1"><input type="checkbox" name="c"></form>`);
  assert_not_equals(report, 'nothing', 'precondition: a same-origin POST form with enctype="application/json" should be submitted');
  assert_equals(report.type, 'application/json',
    'precondition: a same-origin POST form with enctype="application/json" should send Content-Type: application/json ' +
    '(#the-enctype-keyword); without that, this subtest says nothing');
  assert_equals(report.body, '{"n":1,"c":false}',
    'precondition: the JSON body should hold a number and false for an unchecked checkbox with no value attribute (#json-values)');
}

// Waits long enough for a submission that should not happen to have happened: until a form submitted now, from
// another frame, has reached the echo (the echo on this origin, or the one in the window "through" on another origin)
// and its answer has loaded, and then a little longer. A submission made before the call has had the same time, so a
// subtest doesn't depend on a fixed delay alone.
async function settled(t, through = null, extra = 150) {
  const action = through ? crossOrigin('resources/echo') : 'echo';
  const win = await frame(t, `<form method="post" action="${action}?sentinel"${through ? ' target="other"' : ''}><input name="sentinel" value="1"></form>`);
  const arrived = echoed(through ?? win, 5000);
  win.document.querySelector('form').requestSubmit();
  const report = await arrived;
  await new Promise((resolve) => t.step_timeout(resolve, extra));
  return report;
}

// A URL that the service worker answers with a redirect to the URL "to", with this status. token names the request.
function redirectURL(status, to, token) {
  const url = new URL('resources/redirect', location.href);
  url.search = new URLSearchParams({ status, to, token });
  return url.href;
}

// Resolves with what the redirect endpoint saw for the request with this token, {method, type, body}, or 'nothing'.
// Call it before submitting.
function redirectSeen(token, timeout = 3000) {
  return new Promise((resolve) => {
    const channel = new BroadcastChannel('json-enctype-redirect');
    const timer = step_timeout(() => done('nothing'), timeout);
    function done(value) {
      clearTimeout(timer);
      channel.close();
      resolve(value);
    }
    channel.onmessage = (event) => { if (event.data.token === token) done(event.data); };
  });
}
