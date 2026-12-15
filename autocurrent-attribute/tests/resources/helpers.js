// Helpers shared by the autocurrent attribute tests.
'use strict';

// The user agent updates the links in a microtask, queued when the change happens, so one await is enough.
const updated = () => Promise.resolve();

// Puts html in the body for the length of the test.
function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  return container;
}

// Changes the document's URL, for the length of the test, with history.replaceState(), then waits for the update.
async function visit(t, url) {
  const original = location.href;
  t.add_cleanup(() => history.replaceState(null, '', original));
  history.replaceState(null, '', url);
  await updated();
}

// Checks every link that has a data-expect attribute: the value is the aria-current it should have, and an empty
// data-expect means none.
function assert_marked(container, when = '') {
  const links = container.querySelectorAll('[data-expect]');
  assert_greater_than(links.length, 0, 'the fixture has links to check');
  for (const link of links) {
    assert_equals(link.getAttribute('aria-current'), link.dataset.expect || null,
      `${link.outerHTML.replace(/ data-expect="[^"]*"/, '')}${when && ` ${when}`}`);
  }
}
