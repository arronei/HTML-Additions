# Rating input: tests

Conformance tests for the [Rating input spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and what is
  still manual or untestable.
- [baseline-passes.json](baseline-passes.json) is empty: no subtest passes in a browser without the feature, so a pass means the browser
  does what the spec says. `node tools/run-tests.mjs --baseline rating-input`, in a stock Chrome, fails and names any subtest that
  passes without the feature.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature. Each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the feature mustn't change), and a check by eye with a reference where it can't (clicks, keys, the preview, drawing, assistive technology). |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how. Select a
test to read it. The keyboard, pointer, clearable, preview, dragging, examples, and
accessibility tests, and some of the reftests, use `testdriver.js`.
Each assertion message says what the spec expects and which section says so. Every subtest that checks that something is ignored or
unchanged first shows, in the same subtest, that the feature is there.

| Test | What it checks |
| --- | --- |
| [value.html](https://github.com/arronei/HTML-Additions/blob/main/rating-input/tests/value.html) | `type` returns `"rating"`; the value starts empty, and is snapped to `min`, `max`, and `step`, also when they change, with ties, odd steps, and invalid attributes; the dirty value flag; `valueAsNumber`, `stepUp()`, and `stepDown()`, also from no rating. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/rating-input/tests/idl.html) | What applies to a rating and what doesn't: `list`, `readonly`, `disabled`, `pattern`, `minlength`, `maxlength`, `size`, `dirname`, `placeholder`, and the text selection members; `clearable` as an IDL attribute. |
| [submission.html](https://github.com/arronei/HTML-Additions/blob/main/rating-input/tests/submission.html) | A rating submits its value, or nothing when there is no rating, also in a real submission and beside fields of the same name; `required`, `readonly`, `disabled`, validity, and form reset. |
| [keyboard.html](https://github.com/arronei/HTML-Additions/blob/main/rating-input/tests/keyboard.html) | One tab stop; the arrow keys, Home, End, Delete, and Backspace, by step, without wrapping, right to left, in a vertical writing mode, and read-only; typing changes nothing; `input` then `change`, trusted and bubbling, and no `beforeinput`. |
| [pointer.html](https://github.com/arronei/HTML-Additions/blob/main/rating-input/tests/pointer.html) | Clicking a symbol, or half of one, picks its rating, and clicking it again clears it; where the symbols are, for any `max`, size, padding, direction, and writing mode; moving the pointer over them changes nothing, matches `:preview`, and draws them lighter; `rating-preview: none`; label clicks and `click()` don't rate. |
| [clearable.html](https://github.com/arronei/HTML-Additions/blob/main/rating-input/tests/clearable.html) | `clearable` reflects, and gives the clear button a slot the size of one symbol. Clicking the button fires a cancelable `beforeinput`, then, if the button is still shown, clears the rating and fires `input` and `change`. It isn't shown on a read-only or disabled rating, a required rating keeps it, the other ways to clear still work, and it is on the left in a right-to-left rating. |
| [preview.html](https://github.com/arronei/HTML-Additions/blob/main/rating-input/tests/preview.html) | When a rating has a preview: only while a mouse or pen is over the symbols of a mutable rating, not over the slot or padding, and not after a click until the pointer moves to another rating or comes back. A preview changes nothing but the drawing. `rating-preview` and the styling example. |
| [dragging.html](https://github.com/arronei/HTML-Additions/blob/main/rating-input/tests/dragging.html) | A press picks nothing until it is released, and nothing when it is released elsewhere. A press released on another symbol picks it once, or does nothing, as the spec allows. A finger dragged to the current rating never clears it, where `touch-action` says the browser supports that. `touch-action` is `pan-y` or `auto`. |
| [styling.html](https://github.com/arronei/HTML-Additions/blob/main/rating-input/tests/styling.html) | `:preview`, `::rating-symbol`, and `::clear-icon` parse; `rating-preview`'s grammar, initial value, inheritance, and animation; the user agent style sheet; the default size. |
| [rating-fill.html](https://github.com/arronei/HTML-Additions/blob/main/rating-input/tests/rating-fill.html) | `::rating-fill` parses, inherits from `::rating-symbol`, has the `accent-color` as its color, and takes author styles; the spec's example. |
| [autofill.html](https://github.com/arronei/HTML-Additions/blob/main/rating-input/tests/autofill.html) | `autocomplete`, and `autocomplete="off"` when the user goes back to the page. |
| [examples.html](https://github.com/arronei/HTML-Additions/blob/main/rating-input/tests/examples.html) | The spec's examples, and its table of symbols and rating values. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/rating-input/tests/accessibility.html) | A rating is a `radiogroup`, whatever its attributes, named by its label and never by its `placeholder`. |
| [reftests/](https://github.com/arronei/HTML-Additions/tree/main/rating-input/tests/reftests) | 20 reftests of the drawing: the fill, whole and fractional, right to left and vertical; the colors; the filled part with its own color, opacity, and symbol; the preview, at 60% and with an author's style, none after a click, and none with `rating-preview: none`; symbols from a string, an image, and an invalid value; the clear button and its empty slot; no placeholder. |

## Manual tests

Some requirements have no API that a test can use. These pages are in WPT's manual test format: open them in the browser and press Pass
or Fail for each step. The test runner doesn't run them. Each step first checks by script that its inputs are ratings; where they aren't, as in a
browser without the feature, the step fails at once and its buttons are disabled.

| Test | What it checks |
| --- | --- |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/rating-input/tests/manual/assistive-technology-manual.html) | With a screen reader or the accessibility inspector: the radios in the group, their names and `list` labels, the checked and the focused one, the group's states, the "Clear rating" button, a read-only rating's description, localization, and that neither a preview nor a placeholder is exposed. |
| [manual/drawing-and-dragging-manual.html](https://github.com/arronei/HTML-Additions/blob/main/rating-input/tests/manual/drawing-and-dragging-manual.html) | The stars and their colors, the preview, dragging with the mouse and a finger, taps, scrolling from the control, forced colors, and that a `list` shows no suggestions. |

## With the polyfill

`node tools/run-tests.mjs --polyfill rating-input`: 175 of 242 subtests pass, and the 67 in
[expected-failures.json](../polyfill/expected-failures.json) fail for these reasons (the polyfill was not changed):

- **Limit of script** (1): clearable.html "the clear button's events are trusted". Only the browser can fire a trusted `beforeinput`, and no
  script call makes it do so for a click.
- **Polyfill gaps** (60: script could, the polyfill doesn't):
  - `:preview`, `rating-preview`, `::rating-symbol`, `::rating-fill`, `::clear-icon`, and `:clearable` don't exist (46: 11 in styling.html, 1 in clearable.html, all 13 in preview.html,
    all 5 in rating-fill.html, 2 in dragging.html, 2 in pointer.html, and 12 reftests). A script would have to parse the page's style sheets itself, replace
    `matches()`, `CSS.supports()`, `getComputedStyle()`, and `cssRules`, and draw from the result. The reference model in
    [REQUIREMENTS.md](REQUIREMENTS.md#mutation-check) does all of that but
    `cssRules`, so it isn't impossible, but it isn't worth doing in a polyfill. The variables `--rating-symbol`, `--rating-clear-icon`, and
    `--rating-preview` stand in.
  - Attributes and members of a text input that don't apply to a rating still work (5): idl.html "the text selection members don't apply",
    "pattern, minlength, and maxlength are ignored", "a placeholder is reflected, but not shown", and "dirname doesn't apply";
    accessibility.html "a placeholder is a hint for other user agents, and does not name a rating".
  - No vertical writing modes (4): the 3 pointer.html "in writing-mode: …" subtests and reftests/fill-vertical.html.
  - The dirty value flag, timing, and parsing (4): value.html "snapping the value after min, max, or step changes doesn't make it dirty", "the
    value follows the value attribute, also after the attribute was sanitized, until it is changed", and "min, max, and step are parsed with the
    rules for parsing floating-point number values"; submission.html "a form reset sanitizes the value attribute" (it does, a task late).
  - keyboard.html "input and change are trusted" (1): in Chromium, `document.execCommand("insertText")` and then `blur()` fire a trusted
    `input` and `change`, at the cost of extra focus events.
- **Polyfill bugs** (6, wrong):
  - value.html "stepUp() from no rating picks a minimum other than 1" (with `min="0.5"` it picks 1.5) and "stepDown() from no rating leaves no
    rating" (it picks the minimum).
  - submission.html "only unrated ratings are skipped, also when other fields have the same name": it drops the first empty
    entry of that name, which can be another field's, so the order changes.
  - pointer.html "the symbols share the content box equally, whatever its size": in a box of another shape the symbols are letterboxed.
  - pointer.html "a click in the padding, outside the row of symbols, changes nothing": it counts the padding twice, so the row is misplaced.
  - reftests/preview-lighter.html: only the filled part of a preview is lighter. (The test also needs `::rating-symbol`.)
