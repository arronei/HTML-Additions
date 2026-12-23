// Shared by the note element's requirement-by-requirement subtests (the ones added after fixture.js was written).
// Load fixture.js first. Each assertion says what the spec expects and which section says so; sections are anchors in
// https://arronei.github.io/HTML-Additions/note-element/spec/.
//
// The call and the marker are pseudo-elements, which have no geometry API. So a test that needs to know where one is,
// or how wide it is, puts an element straight before and straight after the place and measures between them. That
// reads the rendering the spec describes, whatever the implementation is.
'use strict';

// WebDriver's code points for the keys the tests press.
const Keys = { TAB: '\uE004', ENTER: '\uE007', SHIFT: '\uE008', SPACE: ' ' };

// Positive precondition, used before every assertion that something is absent, unchanged or ignored: the browser
// shows `note` as a footnote, which means its box is in a notes area below the block it was written in. A browser
// without the note element shows the note's text in place, so this fails there.
function assert_shown_as_footnote(note, writtenIn, what = 'precondition') {
  assert_true(note.getClientRects().length > 0, `${what}: a note in the footnote presentation generates a box (#footnote-presentation)`);
  assert_greater_than_equal(box(note).top, box(writtenIn).bottom - 1,
    `${what}: by default a note is shown as a footnote, so its box is in its notes area, below the block it was written in, not in it (#presentations, #user-agent-styles)`);
}

// The same precondition for a subtest whose own markup has no footnote to check it on (for example, because another
// note would add stops to the tab order being tested): a probe article with one default note is added, checked, and
// removed again.
async function assert_notes_supported(what = 'precondition') {
  const probe = document.createElement('article');
  probe.innerHTML = '<p>Probe.<note>A footnote.</note> More text.</p><footer>End of the probe.</footer>';
  document.body.append(probe);
  try {
    await rendered();
    assert_shown_as_footnote(probe.querySelector('note'), probe.querySelector('footer'), what);
  } finally {
    probe.remove();
    await rendered();
  }
}

// The inline-axis distance, in a left-to-right line, between the end of `before` and the start of `after`: the width
// of whatever boxes are between them.
const gap = (before, after) => box(after).left - box(before).right;

// Both elements are on one line (so that gap() measures one line's boxes).
function assert_same_line(a, b, what) {
  assert_less_than(Math.abs(box(a).bottom - box(b).bottom), 4, `${what}: both are on the same line`);
}

// The role of an element that has none: what the browser reports for a <span>.
async function role_of_span(t) {
  const span = document.createElement('span');
  span.textContent = 'x';
  document.body.append(span);
  t.add_cleanup(() => span.remove());
  return test_driver.get_computed_role(span);
}

// "Footnote" followed by the mark, in English: the accessible name a moved note has by default (#a11y). Returns the
// mark; fails when the name doesn't start with "Footnote".
async function mark_from_name(note, what) {
  const name = await test_driver.get_computed_label(note);
  assert_true(/^Footnote( |$)/.test(name),
    `${what}: a note in a moved presentation is named "Footnote" followed by its note mark (#a11y), so its mark can be read from its name; the name was ${JSON.stringify(name)}`);
  return name.replace(/^Footnote ?/, '');
}

// Presses the keys together: press_keys(Keys.TAB), or press_keys(Keys.SHIFT, Keys.TAB).
const press_keys = (...keys) => {
  const actions = new test_driver.Actions();
  for (const key of keys) actions.keyDown(key);
  for (const key of [...keys].reverse()) actions.keyUp(key);
  return actions.send();
};

// A real click at a point of the viewport.
const click_at = (x, y) => new test_driver.Actions().pointerMove(Math.round(x), Math.round(y)).pointerDown().pointerUp().send();

// The computed style of one of the note's pseudo-elements, after checking that the browser knows the pseudo-element:
// for a pseudo-element it doesn't know, getComputedStyle() returns a declaration with no properties.
function pseudo_style(note, pseudo) {
  const style = getComputedStyle(note, pseudo);
  assert_greater_than(style.length, 0,
    `${pseudo} is a pseudo-element of the note (#calls-and-markers), so getComputedStyle(note, "${pseudo}") has its computed style`);
  return style;
}
