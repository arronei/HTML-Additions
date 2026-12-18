// Helpers shared by the autocurrent attribute tests. Each assertion says what the spec expects and which section says
// so; sections are anchors in https://arronei.github.io/HTML-Additions/autocurrent-attribute/spec/.
'use strict';

// Puts html in the body for the length of the test.
function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  return container;
}

// Changes the document's URL, for the length of the test, with history.replaceState(). The URL the test started on is
// put back when it ends: the cleanup is registered on the first call only, because cleanups run in the order they
// were added, so a later call's cleanup would leave the URL of the call before it.
const visited = new WeakSet();
function visit(t, url) {
  if (!visited.has(t)) {
    visited.add(t);
    const original = location.href;
    t.add_cleanup(() => history.replaceState(null, '', original));
  }
  history.replaceState(null, '', url);
}

// A link's automatic current state, read through the pseudo-classes: "page", "true" (a section), or "".
function stateOf(link) {
  const page = link.matches(':current-page');
  const section = link.matches(':current-section');
  assert_false(page && section,
    'a link never matches both pseudo-classes: its automatic current state has one value (#the-pseudo-classes)');
  return page ? 'page' : section ? 'true' : '';
}

const EXPECTED = {
  page: 'should match :current-page (automatic current state "page")',
  true: 'should match :current-section (automatic current state "true")',
  '': 'should match neither pseudo-class (automatic current state null)',
};

// Checks one link's state, with a message that says what the spec expects (#current-values,
// #the-automatic-current-state, #the-pseudo-classes).
function assert_state(link, expected, what) {
  assert_equals(stateOf(link), expected, `${what} ${EXPECTED[expected]} (#current-values, #the-pseudo-classes)`);
}

// Checks every link that has a data-expect attribute: the value is the state it should have, and an empty
// data-expect means none.
function assert_marked(container, when = '') {
  const links = container.querySelectorAll('[data-expect]');
  assert_greater_than(links.length, 0, 'the fixture has links to check');
  for (const link of links) {
    assert_state(link, link.dataset.expect, `${link.outerHTML.replace(/ data-expect="[^"]*"/, '')}${when && ` ${when}`}`);
  }
}
