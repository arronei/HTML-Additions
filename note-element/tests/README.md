# Note element: tests

Conformance tests for the [Note element spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and
  what is still manual or untestable.
- [baseline-passes.json](baseline-passes.json) lists the subtests that pass in a browser without the feature on
  purpose, as no-regression guards: the seven parsing subtests, because the spec leaves the HTML parser as it is.
  Every other subtest fails without the feature, so a pass means the browser does what the spec says. If another
  subtest passes in a browser without the feature, that subtest is broken:
  `node tools/run-tests.mjs --baseline note-element`, in a stock Chrome, fails and names it ("passes without the
  feature").
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the elements, each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the feature mustn't change, and a loud PASSES WITHOUT THE FEATURE if a check is broken), and a check by eye with a reference where it can't: the look of the call and the marker, the keyboard, the focus ring, copying, a screen reader, and printing. The checks by eye are disabled when the example's note isn't shown as a footnote. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it. Each assertion message says what the spec expects and which section says so.

`accessibility.html`, `copying.https.html`, `dynamic.html`, `focus.html`, `keyboard.html`, and `numbering.html` use
[testdriver.js](https://web-platform-tests.org/writing-tests/testdriver.html) to send trusted keys, clicks and drags,
to grant the clipboard permission, or to read the accessibility tree. `copying.https.html` reads the clipboard with
`navigator.clipboard`, which needs a secure context, so its name has `.https.`

The call and the marker are pseudo-elements, which have no geometry API. A subtest that needs to know where one is, or
what it shows, puts an element straight before and straight after the place and measures between them, and compares
with the same text in an ordinary element that has the user agent style sheet's styles. That reads the rendering the
spec describes, whatever the implementation. Other subtests read the pseudo-elements' computed style directly.

Every subtest that checks that something is *not* there, not moved, or unchanged (a note in place has no call, no
role, no stop in the tab order; the document is unchanged) first shows, in the same subtest, that a note is shown as
a footnote here (`assert_shown_as_footnote()` or `assert_notes_supported()` in `resources/helpers.js`), so it fails
in a browser without the elements.

`resources/` has helpers that the tests share:
[fixture.js](https://github.com/arronei/HTML-Additions/blob/main/note-element/tests/resources/fixture.js) and
[helpers.js](https://github.com/arronei/HTML-Additions/blob/main/note-element/tests/resources/helpers.js).

Sidenotes and popover notes are tested with the second document, Note presentations, in
[CSS-Additions](https://github.com/arronei/CSS-Additions/tree/main/note-presentations/tests). Nothing here tests
them.

| Test | What it checks |
| --- | --- |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/note-element/tests/accessibility.html) | Footnotes are `doc-footnote`s named "Footnote" and their mark. Numbers count within each section, `list-style-type` and `@counter-style` pick the mark, `aria-label` and `aria-labelledby` override the name, notes in notes are named by their own numbers, a note in place has the role and name a `span` has, the role follows the presentation, and `notes` has no role. |
| [calls.html](https://github.com/arronei/HTML-Additions/blob/main/note-element/tests/calls.html) | The call is a box where the note was written and the marker a box at the start of the note, each showing the note mark in a smaller, raised font, with 0.25em after the marker (on the inline-end side, also right to left). Marks for decimal, roman, letters, the spec's daggers, a string, `none`, and a counter style with a prefix and suffix. A note in place has neither box. An inner note's call is in the outer note. `content: normal` computes to the mark, the user agent style sheet's rules for both pseudo-elements, and the `footnote` counter in author styles. |
| [copying.https.html](https://github.com/arronei/HTML-Additions/blob/main/note-element/tests/copying.https.html) | A selection dragged with the pointer and copied: a sentence has its call's mark and not the note's text, an article has the footnote with the notes area, starting with its marker's text, and a note in place is copied where it was written. |
| [dom.html](https://github.com/arronei/HTML-Additions/blob/main/note-element/tests/dom.html) | Showing a footnote changes boxes, not the document: the note stays a child of its paragraph, nothing is added to the paragraph, the note, the section, or the `notes` element, no attributes are set, a mutation observer sees only the page's own changes, a footnote inherits from its paragraph and not from the `notes` element, and DOM ranges and `Selection.toString()` have no mark. |
| [dynamic.html](https://github.com/arronei/HTML-Additions/blob/main/note-element/tests/dynamic.html) | Inserting and removing notes renumbers the others, in the call and the marker too, and keeps the boxes in tree order, the generated notes area stays last when content is added, numbers count through a section with several `<notes>` elements, moving a note to another section renumbers both, removing a `<notes>` element moves its footnotes to the end of the section, and changing content, classes, the `style` object, style rules, style elements, or a counter style changes what is shown. |
| [focus.html](https://github.com/arronei/HTML-Additions/blob/main/note-element/tests/focus.html) | Enter, and a click, on the call scroll to the note and move focus to its marker; on the marker they go back. Clicks beside the call, the space bar, and events that script dispatches do nothing. `document.activeElement` is the note, and `focus` and `blur` fire at it. The focus ring's `outline: auto`. Activation doesn't navigate. The tab order with the notes above the text, backward, with a note in place, and with a note in a note. Focus is lost when the focused call or marker goes away. |
| [interface.html](https://github.com/arronei/HTML-Additions/blob/main/note-element/tests/interface.html) | `note` and `notes` use `HTMLElement`, not `HTMLUnknownElement`, with no new IDL, in the HTML namespace only. The spec's feature detection. `float: footnote` parses, in `@supports` too. `::footnote-call` and `::footnote-marker` are selectors that author rules can use. |
| [keyboard.html](https://github.com/arronei/HTML-Additions/blob/main/note-element/tests/keyboard.html) | Enter on the call scrolls to the footnote, and Enter on its marker scrolls back. The call and the marker are in the tab order where each is shown. A note in place has no call. A note in a note has its own call, inside the outer note, and its own marker. |
| [nested.html](https://github.com/arronei/HTML-Additions/blob/main/note-element/tests/nested.html) | A note in a note is a footnote of its own, placed after its outer note, as wide and not indented, in the same notes area, to any depth, and it goes when the outer note is removed. A note in place inside a footnote, and a footnote inside a note in place. A note can hold any phrasing content, such as `time`, `del`, and `b`, which moves with it and keeps its styles. |
| [numbering.html](https://github.com/arronei/HTML-Additions/blob/main/note-element/tests/numbering.html) | Footnote scopes: `article`, `aside`, `nav`, `section`, and `body` (any `body` element), a shadow root, and not `div`, `main`, `blockquote`, `figure`, `fieldset`, `details`, table cells, or list items. Numbers follow tree order and count notes in place and notes that aren't rendered, but not elements named `note` in other namespaces. Marks for thirteen `list-style-type` values, the user agent style sheet's `decimal` against inheritance, and `revert`. |
| [parsing.html](https://github.com/arronei/HTML-Additions/blob/main/note-element/tests/parsing.html) | `<note>` and `<notes>` parse as ordinary elements: a `<p>`, `<ul>`, or `<div>` start tag inside a note in a paragraph still closes the paragraph, a `<notes>` start tag doesn't, `notes` isn't void, and tables and `innerHTML` treat both as any other element. All seven are no-regression guards. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/note-element/tests/rendering.html) | Footnotes collect at the end of their section, inside it, or in the first `<notes>` element after them, or else the section's last one, so each `<notes>` element shows the notes written since the one before it; a `<notes>` element of another section is never used. Footnotes are block boxes stacked in tree order, whatever `display` says. `<notes>` is a block, empty when unused. `float: none`, `left`, `right`, `initial`, `unset`, `inherit`, `all` leave a note in place; `revert` and `float: footnote` make a footnote. A note in a table cell is shown below the table. A note in content that isn't rendered generates nothing. |

## Manual tests

The pages in [manual/](manual/) are for what no script or test-runner command can see. Each step checks by script,
before it unlocks its Pass and Fail buttons, that its note really is shown as a footnote (or in place) in this
browser; in a browser without the elements every step fails at once, with the reason.

| Test | What a person checks |
| --- | --- |
| [assistive-technology-manual.html](manual/assistive-technology-manual.html) | The call is a `doc-noteref` named "Footnote 1", the marker a link named "Back to reference 1", the footnote is under its notes area in the accessibility tree and not read in the paragraph, `notes` has no role, a note in place is read straight through, Enter goes to the note and back with a screen reader, and the names are in the user's language. |
| [copying-manual.html](manual/copying-manual.html) | The same as `copying.https.html`, by hand, plus that the call is highlighted when a selection is extended across it. The page reads what is pasted and says whether it is what the spec gives. |
| [focus-ring-manual.html](manual/focus-ring-manual.html) | A focus ring is drawn around the call and the marker, and only around them, and, as a recommendation, the call is a larger target to click or tap than its digit. |
| [print-manual.html](manual/print-manual.html) | In the print preview a footnote is in its notes area with its call and marker, and an author's print style sheet can put a note in place. |

## With the polyfill

`node tools/run-tests.mjs --polyfill note-element` passes 137 of the 181 subtests. The other 44 are expected
failures, listed in [the polyfill's expected-failures.json](../polyfill/expected-failures.json). None is a **limit of
script**: scratch scripts have passed every one, though some only by wrapping platform APIs such as
`getComputedStyle()` or by a different design. 31 are **polyfill gaps** (possible, not done) and 13 are **polyfill
bugs** (the polyfill does the wrong thing). [The polyfill's README](../polyfill/#where-the-polyfill-differs-from-the-spec)
names each one with the difference that causes it, and [REQUIREMENTS.md](REQUIREMENTS.md#polyfill-differences-found-by-the-subtests)
has the same list by subtest. No subtest was dropped or changed because the polyfill fails it.

## Not tested by script

- What assistive technology is told about the call and the marker, and where the footnote is in the accessibility
  tree: testdriver can ask only for an element's role and name. See the manual test.
- Printing, and whether a focus ring is really drawn: see the manual tests.
- Reader modes ("should keep notes and calls") have no API.
