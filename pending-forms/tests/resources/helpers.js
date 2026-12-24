// Shared by the pending-forms tests.
'use strict';

// Tests change the page's address, so keep the query that asks for the polyfill.
const page_query = location.search;

// A navigation that starts while the page is still loading can keep its load event from firing, so the tests wait.
const page_loaded = new Promise((resolve) => addEventListener('load', () => step_timeout(resolve, 0)));

// Without the feature, a form would navigate this page away in the middle of a test, so stop before that.
const assert_supported = () => assert_true('singleSubmit' in HTMLFormElement.prototype, 'singlesubmit is supported');

// Adds the HTML to the page for the length of one subtest, and returns a lookup by ID.
function fixture(t, html) {
  assert_supported();
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(async () => {
    container.remove();
    // If the subtest failed, a form's navigation may still be about to start. Keep the page for the next subtests.
    const cancel = (event) => event.preventDefault();
    window.navigation?.addEventListener('navigate', cancel);
    await wait(20);
    window.navigation?.removeEventListener('navigate', cancel);
  });
  return (id) => container.querySelector(`#${CSS.escape(id)}`);
}

// Takes over the navigations of this page's forms for the length of one subtest, so the page stays. Each navigation
// lasts until its entry's finish() or fail() is called. Returns the list of navigations, which grows as they start.
function hold_navigations(t) {
  const navigations = [];
  const listener = (event) => {
    let settle;
    const done = new Promise((resolve, reject) => { settle = { finish: resolve, fail: reject }; });
    event.intercept({ handler: () => done });
    navigations.push({ url: event.destination.url, source: event.sourceElement, ...settle });
  };
  navigation.addEventListener('navigate', listener);
  t.add_cleanup(async () => {
    navigations.forEach(({ finish }) => finish());
    await wait(20);
    navigation.removeEventListener('navigate', listener);
    navigations.forEach(({ finish }) => finish());
    await wait(20);
  });
  return navigations;
}

const wait = (ms) => new Promise((resolve) => step_timeout(resolve, ms));

// Waits until the condition holds. The test times out if it never does.
async function until(condition) {
  while (!condition()) await wait(10);
}

// Counts the submit events at a form.
function count_submits(form) {
  const events = [];
  form.addEventListener('submit', (event) => events.push(event));
  return events;
}

// A page in a frame, where a form can really navigate. Its form is #f and its button is #b. The response is
// controlled by web-platform-tests' pipes, sent as a field, because a GET form replaces the query of its action.
async function framed_form(t, pipe, attributes = 'singlesubmit') {
  assert_supported();
  const frame = document.createElement('iframe');
  frame.src = `resources/form.html${page_query}`;
  const loaded = new Promise((resolve) => { frame.onload = resolve; });
  document.body.append(frame);
  t.add_cleanup(() => frame.remove());
  await loaded;
  const doc = frame.contentDocument;
  doc.body.innerHTML = `<form id="f" action="next.html" ${attributes}>
    <input type="hidden" name="pipe" value="${pipe}"><button id="b">Go</button></form>`;
  return { frame, window: frame.contentWindow, form: doc.getElementById('f'), button: doc.getElementById('b') };
}

// The helpers below were added with the requirement-by-requirement tests (see ../REQUIREMENTS.md).

// Waits until the condition holds, and fails the subtest if it doesn't within ten seconds, so that one state that
// never ends doesn't stop the rest of the file. The time is only a limit for browsers that fail. Once one wait has
// failed, the next ones give up sooner, so that a file with many failures still ends before its own time limit.
let patience = 10000;
async function eventually(condition, description) {
  let late = false;
  step_timeout(() => { late = true; }, patience);
  while (!condition()) {
    if (late) {
      patience = 3000;
      throw new Error(`Still waiting after several seconds: ${description}`);
    }
    await wait(10);
  }
}

const no_longer_submitting = (form, description) => eventually(() => !form.submitting, description);

// Gives a browser that ends the state too early, or acts when it shouldn't, the time to do so. A correct browser
// passes however long this takes.
const settle = () => wait(150);

// Checks that the form is submitting for at least this long. A correct browser passes however slow the machine is.
async function keeps_submitting(form, ms, description) {
  const start = performance.now();
  while (performance.now() - start < ms) {
    assert_true(form.submitting, `${description}, after ${Math.round(performance.now() - start)} ms`);
    await wait(50);
  }
  assert_true(form.submitting, `${description}, after ${ms} ms`);
}

// Checks that exactly these elements of the root match :submitting, in tree order, and that form.submitting agrees.
function assert_submitting(root, expected, description) {
  const ids = (elements) => [...elements].map((el) => el.id || el.localName).join(' ');
  assert_equals(ids(root.querySelectorAll(':submitting')), ids(expected),
    `${description}: the elements that match :submitting (#the-submitting-pseudo-class)`);
  for (const form of root.querySelectorAll('form')) {
    assert_equals(form.submitting, expected.includes(form), `${description}: ${form.id}.submitting (#script)`);
  }
}

// Cancels every submission of the form and lets it last until its entry's end() is called. Returns the list of
// submissions, { submitter, end }, which grows as they start.
function hold_submissions(form) {
  const submissions = [];
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    event.waitUntil(new Promise((resolve) => submissions.push({ submitter: event.submitter, end: resolve })));
  });
  return submissions;
}

// A page of this origin in a frame, with this HTML in its body. Resolves with { frame, window, document, $ }.
async function page_in_frame(t, html, { sandbox = null, name = '' } = {}) {
  assert_supported();
  const frame = document.createElement('iframe');
  if (sandbox !== null) frame.sandbox = sandbox;
  frame.name = name;
  frame.src = `resources/form.html${page_query}`;
  const loaded = new Promise((resolve) => { frame.onload = resolve; });
  document.body.append(frame);
  t.add_cleanup(() => frame.remove());
  await loaded;
  frame.onload = null;
  // A navigation in the same task as the load event replaces the entry instead of adding one.
  await wait(0);
  const { contentWindow, contentDocument } = frame;
  contentDocument.body.innerHTML = html;
  return { frame, window: contentWindow, document: contentDocument, $: (id) => contentDocument.getElementById(id) };
}

// Starts resources/server-sw.js, and removes it when the file is done. Its tests are in .https files, because a service
// worker needs a secure context.
async function start_server() {
  if (!isSecureContext || !('singleSubmit' in HTMLFormElement.prototype)) return;
  const registration = await navigator.serviceWorker.register('resources/server-sw.js', { scope: 'resources/' });
  add_completion_callback(() => registration.unregister());
  const worker = registration.installing ?? registration.waiting ?? registration.active;
  if (worker.state === 'activated') return;
  await new Promise((resolve) => worker.addEventListener('statechange', () => worker.state === 'activated' && resolve()));
}

// A place to submit to whose answers the test decides. In a page in resources/, a form submits there with
// action="server" and the hidden field that server().field has. Each request waits for its answer.
// A request that has no answer when the test ends, such as when an assertion failed first, gets the "unanswered" one.
let servers = 0;
function server(t, unanswered = NO_CONTENT) {
  assert_true(isSecureContext, 'precondition: the test answers requests with a service worker, which needs a secure context');
  assert_supported();
  const id = `pending-forms-${++servers}-${performance.now()}`;
  const channel = new BroadcastChannel(id);
  const requests = [];
  channel.onmessage = ({ data }) => {
    if (!data.request) return;
    const send = (message) => channel.postMessage(message);
    requests.push({
      method: data.method,
      url: new URL(data.url),
      body: data.body,
      answered: false,
      // { status, headers, body, open }: see resources/server-sw.js.
      answer(response) {
        this.answered = true;
        send({ answer: data.request, ...response });
      },
      finish() { send({ finish: data.request }); },
    });
  };
  t.add_cleanup(async () => {
    for (const request of requests) {
      if (!request.answered) request.answer(unanswered);
      request.finish();
    }
    await wait(20);
    channel.close();
  });
  return {
    requests,
    field: `<input type="hidden" name="channel" value="${id}">`,
    url: new URL(`resources/server?channel=${encodeURIComponent(id)}`, location.href).href,
    // Resolves with the request with this number, from 1, once the server has it.
    async request(number = 1) {
      await eventually(() => requests.length >= number, `the server should get request ${number}`);
      return requests[number - 1];
    },
  };
}

// Loads the URL in the frame and waits for its load event.
async function load_in_frame(frame, url) {
  let loaded = false;
  frame.addEventListener('load', () => step_timeout(() => { loaded = true; }, 0), { once: true });
  frame.contentWindow.location.href = new URL(url, location.href).href;
  await eventually(() => loaded, `the frame should load ${url}`);
}

// A URL for this path on another origin, also of another site where the test server has one.
function cross_origin(path) {
  const url = new URL(path, location.href);
  // Locally, localhost and 127.0.0.1 are different sites; on a web-platform-tests server, www1 is another subdomain.
  url.hostname = { localhost: '127.0.0.1', '127.0.0.1': 'localhost' }[url.hostname] ?? `www1.${url.hostname}`;
  return url.href;
}

const HTML_PAGE = { headers: { 'content-type': 'text/html' }, body: '<!doctype html><title>Next page</title><p id="next">Next page' };
const NO_CONTENT = { status: 204 };
// For a form that opens a new tab, which the test can't close itself.
const CLOSES_ITS_TAB = { ...HTML_PAGE, body: '<!doctype html><title>New tab</title><script>window.close()</script>' };
const DOWNLOAD = {
  // Without nosniff, a browser may wait for more of the body before it decides that this is a download.
  headers: {
    'content-type': 'application/octet-stream',
    'content-disposition': 'attachment; filename="export.txt"',
    'x-content-type-options': 'nosniff',
  },
  body: 'data',
};

// A form in a frame that submits to the server, and what has to be true while it waits.
async function waiting_form(t, attributes = 'singlesubmit', html = '') {
  const to = server(t);
  const page = await page_in_frame(t, `<form id="f" action="server" ${attributes}>${to.field}<button id="b">Go</button></form>${html}`);
  const form = page.$('f');
  const button = page.$('b');
  button.click();
  const request = await to.request();
  assert_submitting(page.document, [form, button], 'while the browser waits for the response');
  return { ...page, to, form, button, request };
}
const assert_page_stayed = (page) => {
  assert_equals(page.frame.contentDocument, page.document, 'the form\'s page is still there');
  assert_submitting(page.document, [], 'once the navigation is over');
};
