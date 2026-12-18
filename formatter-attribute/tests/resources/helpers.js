// Shared by the formatter-attribute tests. Each assertion says what the spec expects and which section says so, so a
// failure reads as a to-do: "<what>: <expectation> (<section>)", followed by the harness's "expected … but got …".
//
// Sections are anchors in https://arronei.github.io/HTML-Additions/formatter-attribute/spec/.
'use strict';

// Adds a <form> with the HTML in it to the page for the length of one subtest, and returns the form.
function form(t, html) {
  const element = document.createElement('form');
  element.innerHTML = html;
  document.body.append(element);
  t.add_cleanup(() => { element.remove(); });
  return element;
}

// The form's entry list, as "construct the entry list" makes it: [[name, value], …], in order.
const entries = (formElement, submitter) => [...new FormData(formElement, submitter)];
const entry_values = (formElement, name, submitter) => new FormData(formElement, submitter).getAll(name);

// The positive precondition of a subtest that then checks that something isn't formatted: the entries under name are
// exactly the expected formatted values. In a browser without the feature, the plain values are submitted, so this
// fails there.
function assert_formatted(formElement, name, expected, what) {
  assert_array_equals(entry_values(formElement, name), expected,
    `${what}: the entries named "${name}" should be ${JSON.stringify(expected)}, the result of formatting the value ` +
    '(#patch-construct-the-entry-list, #format-a-value)');
}

// The value that one text input with this formatter attribute and value submits, through new FormData(form).
function submitted(t, formatter, value = '206') {
  const element = form(t, '<input name="x">');
  element.elements.x.value = value;
  element.elements.x.setAttribute('formatter', formatter);
  return new FormData(element).get('x');
}

// Submits the form for real: a GET navigation into a new iframe, to resources/blank.html. Resolves to the query the
// "server" received, as URLSearchParams. submit is how to submit it, form.requestSubmit() by default. Rejects, with a
// readable message, if the submission hasn't loaded in 5 seconds.
let frame_count = 0;
async function navigation_entries(t, formElement, submit = () => formElement.requestSubmit()) {
  const iframe = document.createElement('iframe');
  iframe.name = `formatter-target-${++frame_count}`;
  document.body.append(iframe);
  t.add_cleanup(() => { iframe.remove(); });
  formElement.method = 'get';
  formElement.action = new URL('resources/blank.html', document.baseURI).href;
  formElement.target = iframe.name;
  await submission_loaded(t, iframe, submit);
  assert_equals(iframe.contentWindow.location.pathname, new URL(formElement.action).pathname,
    'precondition: the form should have been submitted into the iframe');
  return new URLSearchParams(iframe.contentWindow.location.search);
}

// Calls submit(), and resolves when the iframe has loaded something other than about:blank (the initial document's
// load event, whenever it fires, is ignored); rejects if that hasn't happened in 5 seconds.
function submission_loaded(t, iframe, submit) {
  const loaded = new Promise((resolve) => {
    iframe.addEventListener('load', function listener() {
      if (iframe.contentWindow.location.href === 'about:blank') return;
      iframe.removeEventListener('load', listener);
      resolve();
    });
  });
  const timeout = new Promise((resolve, reject) => {
    t.step_timeout(() => reject(new Error(
      'precondition: the form submission should have loaded in the iframe within 5 seconds, but it didn\'t')), 5000);
  });
  submit();
  return Promise.race([loaded, timeout]);
}

// Submits the form for real with method=post and enctype=multipart/form-data, into a new iframe. A service worker,
// resources/echo-worker.js, answers the POST with the request's body and Content-Type, as the server would receive
// them. Resolves to { body, entries }: the raw body text, and the entries parsed from it ([[name, value], …]).
async function multipart_submission(t, formElement, submit = () => formElement.requestSubmit()) {
  const scope = new URL('resources/echo/', document.baseURI).href;
  const registration = await navigator.serviceWorker.register('resources/echo-worker.js', { scope });
  t.add_cleanup(() => registration.unregister());
  const worker = registration.installing ?? registration.waiting ?? registration.active;
  await new Promise((resolve) => {
    const check = () => { if (worker.state === 'activated') resolve(); };
    worker.addEventListener('statechange', check);
    check();
  });
  const iframe = document.createElement('iframe');
  iframe.name = `formatter-target-${++frame_count}`;
  document.body.append(iframe);
  t.add_cleanup(() => { iframe.remove(); });
  formElement.method = 'post';
  formElement.enctype = 'multipart/form-data';
  formElement.action = `${scope}post`;
  formElement.target = iframe.name;
  await submission_loaded(t, iframe, submit);
  const echo = JSON.parse(iframe.contentDocument.body.textContent);
  assert_equals(echo.method, 'POST', 'precondition: the form should have been submitted into the iframe, with POST');
  assert_true(echo.contentType.startsWith('multipart/form-data; boundary='),
    `precondition: the body should be multipart/form-data, but its Content-Type is ${JSON.stringify(echo.contentType)}`);
  const parsed = await new Response(echo.body, { headers: { 'content-type': echo.contentType } }).formData();
  return { body: echo.body, entries: [...parsed] };
}

// The input types whose state's value mode is "value", with a valid value for each (#formattable-elements).
const VALUE_MODE_VALUE = {
  text: 'a', search: 'a', tel: '206', url: 'https://example.com/', email: 'a@example.com', password: 'p',
  date: '2026-12-10', month: '2026-12', week: '2026-W50', time: '13:45', 'datetime-local': '2026-12-10T13:45',
  number: '42', range: '7', color: '#00ff00',
};
