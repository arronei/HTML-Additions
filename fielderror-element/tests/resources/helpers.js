// Shared by the fielderror-element tests.
'use strict';

// Adds the HTML to the page for the length of one subtest, waits a task, because a script implementation sees inserted
// markup late, and returns a lookup by ID.
async function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  await frames();
  return (id) => container.querySelector(`#${CSS.escape(id)}`);
}

const frames = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

// In a browser without the feature, matches(':reported') throws, so both of these fail there.
function assert_reported(element, what) {
  assert_true(element.matches(':reported'), `${what}: should match :reported`);
  assert_greater_than(element.getClientRects().length, 0, `${what}: should have a box`);
}
function assert_not_reported(element, what) {
  assert_false(element.matches(':reported'), `${what}: should not match :reported`);
  assert_equals(element.getClientRects().length, 0, `${what}: should have no box`);
}

// Types into a field and leaves it.
async function type(field, text) {
  await test_driver.click(field);
  await test_driver.send_keys(field, text);
  field.blur();
  await frames();
}
