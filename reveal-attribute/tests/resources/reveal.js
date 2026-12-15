// Shared by the reveal attribute tests.
'use strict';

// A form with a password field and a text field, removed when the test ends. Returns the password field.
function passwordField(t, attributes = 'reveal') {
  const form = document.createElement('form');
  form.innerHTML = `<input type="password" name="password" value="hunter2" ${attributes}><input name="other">`;
  document.body.append(form);
  t.add_cleanup(() => form.remove());
  return form.elements.password;
}

// Sets revealed to true from a real click, so the page has transient activation. Without support, setting revealed
// would only add an expando, and tests that expect nothing to happen would pass.
function revealFromClick(input) {
  assert_true('revealed' in HTMLInputElement.prototype, 'revealed is supported');
  return test_driver.bless('reveal the password', () => { input.revealed = true; });
}

// Waits for queued tasks, such as toggle events and the polyfill's mutation observer.
const nextTask = (t) => new Promise((resolve) => t.step_timeout(resolve, 0));
