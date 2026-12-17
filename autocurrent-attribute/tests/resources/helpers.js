// Helpers shared by the autocurrent attribute tests.
'use strict';

// Puts html in the body for the length of the test.
function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  return container;
}

// Changes the document's URL, for the length of the test, with history.replaceState().
function visit(t, url) {
  const original = location.href;
  t.add_cleanup(() => history.replaceState(null, '', original));
  history.replaceState(null, '', url);
}

// A link's automatic current state, read through the pseudo-classes: "page", "true" (a section), or "".
function stateOf(link) {
  const page = link.matches(':current-page');
  const section = link.matches(':current-section');
  assert_false(page && section, 'a link never matches both pseudo-classes');
  return page ? 'page' : section ? 'true' : '';
}

// Checks every link that has a data-expect attribute: the value is the state it should have, and an empty
// data-expect means none.
function assert_marked(container, when = '') {
  const links = container.querySelectorAll('[data-expect]');
  assert_greater_than(links.length, 0, 'the fixture has links to check');
  for (const link of links) {
    assert_equals(stateOf(link), link.dataset.expect,
      `${link.outerHTML.replace(/ data-expect="[^"]*"/, '')}${when && ` ${when}`}`);
  }
}
