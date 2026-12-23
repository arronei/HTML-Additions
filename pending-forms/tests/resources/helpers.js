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
  t.add_cleanup(() => container.remove());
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
