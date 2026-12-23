# Note element: tests

Conformance tests for the [Note element spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it.

`accessibility.html`, `dynamic.html`, and `keyboard.html` use [testdriver.js](https://web-platform-tests.org/writing-tests/testdriver.html) to send
trusted input or read the accessibility tree.

`resources/` has helpers that the tests share.

Sidenotes and popover notes are tested with the second document, Note presentations, in
[CSS-Additions](https://github.com/arronei/CSS-Additions/tree/main/note-presentations/tests).

| Test | What it checks |
| --- | --- |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/note-element/tests/accessibility.html) | Footnotes are `doc-footnote`s named "Footnote" and their mark. Numbers count within each section, `list-style-type` and `@counter-style` pick the mark, `aria-label` overrides the name, and a note in place has no role. |
| [dynamic.html](https://github.com/arronei/HTML-Additions/blob/main/note-element/tests/dynamic.html) | Inserting and removing notes renumbers the others, numbers count through a section with several `<notes>` elements, changing styles changes a note's presentation and mark, and removing a note's paragraph removes the note. |
| [keyboard.html](https://github.com/arronei/HTML-Additions/blob/main/note-element/tests/keyboard.html) | Enter on the call scrolls to the footnote, and Enter on its marker scrolls back. The call and the marker are in the tab order where each is shown. A note in place has no call. A note in a note has its own call, inside the outer note, and its own marker. |
| [nested.html](https://github.com/arronei/HTML-Additions/blob/main/note-element/tests/nested.html) | A note in a note is a footnote of its own, placed after its outer note and in the same notes area, and it goes when the outer note is removed. A note can hold any phrasing content, such as `time`, `del`, and `b`, which moves with it and keeps its styles. |
| [parsing.html](https://github.com/arronei/HTML-Additions/blob/main/note-element/tests/parsing.html) | `<note>` and `<notes>` parse as ordinary elements, and a `<p>` start tag inside a note still closes the paragraph. A note inside a note parses as an ordinary element. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/note-element/tests/rendering.html) | Footnotes collect at the end of their section, or in the first `<notes>` element after them, or else the section's last one, so each `<notes>` element shows the notes written since the one before it. `float: none` leaves a note in place. |

## Not tested

Selecting and copying (the spec's "Selecting and copying" section) has no automated test: the clipboard's text for a
user's selection across a pseudo-element can't be read from a test page, and the polyfill doesn't do it. It needs a
manual test when an engine implements it.
