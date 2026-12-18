// Shared by the matchvalue-attribute tests. Each assertion says what the spec expects and which section says so, so a
// failure reads as a to-do: "<what>: <expectation> (<section>)", followed by the harness's "expected … but got …".
//
// Sections are anchors in https://arronei.github.io/HTML-Additions/matchvalue-attribute/spec/.
'use strict';

// Adds the HTML to the page, inside a new element (a <div>, or a <form> when tag is 'form'), for the length of one
// subtest, and returns a lookup by id: the first element in tree order inside the container with that id. A subtest
// that makes several fixtures with the same IDs in a loop calls $.remove() at the end of each pass, because an ID
// finds the first element with it in the whole document.
function fixture(t, html, tag = 'div') {
  const container = document.createElement(tag);
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => { container.remove(); });
  const $ = (id) => container.querySelector(`#${CSS.escape(id)}`);
  $.remove = () => { container.remove(); };
  return $;
}

// A password field and a confirmation field that names it.
const PAIR = '<input type="password" id="pw"><input type="password" id="confirm" matchvalue="pw">';

// The element is suffering from a value mismatch: the flag is true and the element isn't valid. In a browser without
// the feature, valueMismatch is undefined, so this fails there. Use it as the positive precondition of a subtest that
// then checks that something has no effect.
function assert_mismatch(el, what) {
  assert_equals(el.validity.valueMismatch, true,
    `${what}: validity.valueMismatch should be true (its matched control's value differs, so it is suffering from a ` +
    'value mismatch, #value-mismatch)');
  assert_false(el.validity.valid,
    `${what}: validity.valid should be false (an element suffering from a value mismatch doesn't satisfy its ` +
    'constraints, #the-validitystate-flag)');
}

// The element isn't suffering from a value mismatch. The flag must be false, not just falsy: valueMismatch is a
// boolean attribute (#the-validitystate-flag), so a browser without it (undefined) fails here too.
function assert_no_mismatch(el, what, why) {
  assert_equals(el.validity.valueMismatch, false, `${what}: validity.valueMismatch should be false (${why})`);
}

// Style. Read these BEFORE validity in a subtest about keeping validity current: reading validity computes the state
// afresh, which can hide a :valid or :invalid style that wasn't updated (#keeping-validity-current).
// when says by when the style should be right: at once by default, as "the state is defined at every moment".
//
// Each checks the style the element actually gets, through getComputedStyle(), as well as matches(): matches() runs
// the selector afresh, so it can be right while the element keeps a stale style because the engine didn't invalidate
// it. The page must apply these rules to the element's tree (a <style> in the document, and in a shadow root for an
// element inside one), as live-updates.html's <style id="validity-style"> does:
//   input:invalid { outline-style: dashed; }   input:user-invalid { outline-color: rgb(204, 0, 0); }
//   form:invalid, fieldset:invalid { outline-style: dotted; }
// An element that isn't connected has no computed style, and is checked with matches() only.
function assert_invalid_style(el, what, why = 'it is suffering from a value mismatch', when = 'at once, without waiting') {
  if (el.isConnected) {
    assert_equals(getComputedStyle(el).outlineStyle, 'dashed',
      `${what}: the applied style should be input:invalid's outline-style: dashed ${when}, not a stale style (${why}; #keeping-validity-current)`);
  }
  assert_true(el.matches(':invalid'),
    `${what}: should match :invalid ${when} (${why}; #keeping-validity-current)`);
  assert_false(el.matches(':valid'), `${what}: should not match :valid (${why}; #keeping-validity-current)`);
}
function assert_valid_style(el, what, why = 'it is not suffering from a value mismatch', when = 'at once, without waiting') {
  if (el.isConnected) {
    assert_not_equals(getComputedStyle(el).outlineStyle, 'dashed',
      `${what}: the applied style should no longer be input:invalid's outline-style: dashed ${when}, not a stale style (${why}; #keeping-validity-current)`);
  }
  assert_true(el.matches(':valid'),
    `${what}: should match :valid ${when} (${why}; #keeping-validity-current)`);
  assert_false(el.matches(':invalid'), `${what}: should not match :invalid (${why}; #keeping-validity-current)`);
}
// The same for :user-invalid, whose rule sets outline-color.
function assert_user_invalid_style(el, what, why) {
  assert_equals(getComputedStyle(el).outlineColor, 'rgb(204, 0, 0)',
    `${what}: the applied style should be input:user-invalid's outline-color at once (${why}; #keeping-validity-current, #example-live)`);
  assert_true(el.matches(':user-invalid'), `${what}: should match :user-invalid at once (${why}; #example-live)`);
}
function assert_not_user_invalid_style(el, what, why) {
  assert_not_equals(getComputedStyle(el).outlineColor, 'rgb(204, 0, 0)',
    `${what}: the applied style should no longer be input:user-invalid's outline-color (${why}; #keeping-validity-current)`);
  assert_false(el.matches(':user-invalid'), `${what}: should not match :user-invalid (${why}; #keeping-validity-current)`);
}
// A form or fieldset: the rules give :invalid ones outline-style: dotted.
function assert_group_style(el, invalid, what, why) {
  const pseudo = invalid ? ':invalid' : ':valid';
  if (invalid) {
    assert_equals(getComputedStyle(el).outlineStyle, 'dotted',
      `${what}: the applied style should be ${el.localName}:invalid's outline-style: dotted at once (${why}; #keeping-validity-current)`);
  } else {
    assert_not_equals(getComputedStyle(el).outlineStyle, 'dotted',
      `${what}: the applied style should no longer be ${el.localName}:invalid's outline-style: dotted (${why}; #keeping-validity-current)`);
  }
  assert_true(el.matches(pseudo), `${what}: the ${el.localName} should match ${pseudo} at once (${why}; #keeping-validity-current)`);
}

// Counts the invalid events fired at an element for the length of one subtest.
function count_invalid(t, el) {
  let count = 0;
  const listener = () => { count++; };
  el.addEventListener('invalid', listener);
  t.add_cleanup(() => { el.removeEventListener('invalid', listener); });
  return () => count;
}

// The input types whose states make an input a matchable element (#the-content-attribute), and the rest, with the
// value mode each starts in for the tests that change types.
const MATCHABLE_TYPES = ['text', 'search', 'tel', 'url', 'email', 'password'];
const NOT_MATCHABLE_TYPES = ['hidden', 'date', 'month', 'week', 'time', 'datetime-local', 'number', 'range', 'color',
  'checkbox', 'radio', 'file', 'submit', 'image', 'reset', 'button'];
