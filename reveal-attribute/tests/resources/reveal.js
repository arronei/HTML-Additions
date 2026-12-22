// Shared by the reveal attribute tests. Each assertion says what the spec expects and which section says so, so a
// failure reads as a to-do: "<what>: <expectation> (<section>)", followed by the harness's "expected … but got …".
//
// Sections are anchors in https://arronei.github.io/HTML-Additions/reveal-attribute/spec/.
'use strict';

// A form with a password field and a text field, removed when the test ends. Returns the password field.
function passwordField(t, attributes = 'reveal') {
  const form = document.createElement('form');
  form.innerHTML = `<input type="password" name="password" value="hunter2" ${attributes}><input name="other">`;
  document.body.append(form);
  t.add_cleanup(() => form.remove());
  return form.elements.password;
}

// Adds the HTML to the page for the length of one subtest, and returns a lookup by id. Every subtest uses ids of its
// own, because all the subtests in a file share one document.
function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  return (id) => container.querySelector(`#${id}`) ?? document.getElementById(id);
}

// Sets revealed to true from a real click, so the page has transient activation. Without support, setting revealed
// would only add an expando, and tests that expect nothing to happen would pass.
function revealFromClick(input) {
  assert_true('revealed' in HTMLInputElement.prototype,
    'precondition: HTMLInputElement should have a revealed attribute (#the-idl-attributes)');
  return test_driver.bless('reveal the password', () => { input.revealed = true; });
}

// Sets revealed to true on each input in one click's activation.
function revealAllFromClick(...inputs) {
  assert_true('revealed' in HTMLInputElement.prototype,
    'precondition: HTMLInputElement should have a revealed attribute (#the-idl-attributes)');
  return test_driver.bless('reveal the passwords', () => { for (const input of inputs) input.revealed = true; });
}

// The positive precondition of a subtest that then expects something not to happen: the feature is there and this
// field's password shows.
function assert_revealed(input, what = 'precondition: the password field') {
  assert_true(input.revealed, `${what} should be revealed by setting revealed to true with transient activation ` +
    '(#the-idl-attributes, #reveal-the-password)');
}

// Records beforereveal and reveal events at input as "type oldState>newState", with " cancelable" for a cancelable
// event, and returns the list. Nothing is asserted in the listeners.
function recordReveal(input) {
  const log = [];
  for (const type of ['beforereveal', 'reveal']) {
    input.addEventListener(type, (event) => {
      log.push(`${type} ${event.oldState}>${event.newState}${event.cancelable ? ' cancelable' : ''}`);
    });
  }
  return log;
}

// Waits for queued tasks, such as reveal events and the polyfill's mutation observer.
const nextTask = (t) => new Promise((resolve) => t.step_timeout(resolve, 0));
