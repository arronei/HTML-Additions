// Shared by the relation-attribute tests. Each assertion says what the spec expects and which section says so, so a
// failure reads as a to-do: "<what>: <expectation> (<section>)", followed by the harness's "expected … but got …".
//
// Sections are anchors in https://arronei.github.io/HTML-Additions/relation-attribute/spec/.
'use strict';

// Adds the HTML to the page, inside a new element (a <div>, or a <form> when tag is 'form'), for the length of one
// subtest, and returns a lookup by id inside it. $.root is the container. Nothing is awaited: the spec updates the
// parent as each change happens (#updating-the-parent), so the state is checked at once.
function fixture(t, html, tag = 'div') {
  const container = document.createElement(tag);
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => { container.remove(); });
  const $ = (id) => container.querySelector(`#${CSS.escape(id)}`);
  $.root = container;
  return $;
}

// Each checkbox as one character: "x" checked, "o" unchecked, "-" unchecked and indeterminate, and "+" checked and
// indeterminate. "Update the parent" never leaves a parent in the last state, so "+" in a parent's place means the
// parent wasn't updated (#updating-the-parent). Read through the checked and indeterminate IDL attributes.
const state = (...boxes) => boxes.map((b) => (b.indeterminate ? (b.checked ? '+' : '-') : b.checked ? 'x' : 'o')).join('');

// Checks the state of a list of checkboxes, named by id in the fixture.
function assert_state($, ids, expected, what) {
  assert_equals(state(...ids.map($)), expected, `${what} [${ids.join(', ')}]`);
}

// Records the input and change events at the given checkboxes, as "<type> <id>", in the order they fire.
function record($, ids) {
  const fired = [];
  for (const id of ids) {
    for (const type of ['input', 'change']) $(id).addEventListener(type, () => fired.push(`${type} ${id}`));
  }
  return fired;
}

// A form's entry list, as "name=value&…", from FormData (which constructs the entry list).
const entries = (form) => [...new FormData(form)].map(([name, value]) => `${name}=${value}`).join('&');
