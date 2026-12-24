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

// The Tab and Enter keys, as WebDriver code points.
const TAB = '\uE004';
const ENTER = '\uE007';
const press = (key) => new test_driver.Actions().keyDown(key).keyUp(key).send();

// Whether an element matches :reported, for use in an event listener: "unsupported" in a browser that doesn't know the
// selector, where matches() would throw outside the test.
function reported_now(element) {
  try {
    return element.matches(':reported');
  } catch {
    return 'unsupported';
  }
}

// The style is read first, before anything asks which element is reporting, so this also fails when the browser gives the
// right answer to matches() but forgets to restyle the element.
function assert_reported_at_once(element, what) {
  assert_equals(getComputedStyle(element).display, 'block', `${what}: the message should be displayed at once (#default-style-sheet)`);
  assert_true(element.matches(':reported'), `${what}: should match :reported at once (#the-reported-pseudo-class)`);
}
function assert_not_reported_at_once(element, what) {
  assert_equals(getComputedStyle(element).display, 'none', `${what}: the message should stop being displayed at once (#default-style-sheet)`);
  assert_false(element.matches(':reported'), `${what}: should not match :reported (#the-reported-pseudo-class)`);
}

// The width that some text has in an ordinary element beside the fielderror element, for comparing with the message.
function text_width(beside, text, style = '') {
  const probe = document.createElement('div');
  probe.style.cssText = `width: max-content; ${style}`;
  probe.textContent = text;
  beside.after(probe);
  const { width } = probe.getBoundingClientRect();
  probe.remove();
  return width;
}

// A form-associated custom element, for the controls that aren't built in. It is invalid until its value is set.
function define_field() {
  if (customElements.get('test-control')) return;
  customElements.define('test-control', class extends HTMLElement {
    static formAssociated = true;
    internals = this.attachInternals();
    constructor() {
      super();
      this.internals.setValidity({ valueMissing: true }, 'Not good.');
    }
  });
}
