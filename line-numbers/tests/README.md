# Line numbers and marked lines: tests

Conformance tests for the [Line Numbers and Marked Lines spec](../spec/), for browsers that implement it. They test
the spec, not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own
self-checking tests: see [the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/line-numbers/tests/idl.html) | `lineNumbers`, `lineStart`, and `markLines` are on `HTMLElement` and reflect their content attributes on `pre`, `code`, and other elements. `lineStart` defaults to 1, also for a value that isn't an integer. |
| [dom.html](https://github.com/arronei/HTML-Additions/blob/main/line-numbers/tests/dom.html) | Numbers and marks add no nodes and change no text, `innerText`, or selected text. The gutter takes space from the content box and is as wide as the widest number. The attributes do nothing on other elements. A `code` element with one of the attributes is a block of preformatted text. An inner numbered element isn't numbered again. The numbers follow the attributes and the text. |
| [css.html](https://github.com/arronei/HTML-Additions/blob/main/line-numbers/tests/css.html) | `::line-number`, `::marked-line`, and `::marked-line()` with one identifier are valid selectors, and other forms aren't. Author rules style them. The plain mark and the kinds `added`, `removed`, and `target` have default colors that differ. |
| [links.html](https://github.com/arronei/HTML-Additions/blob/main/line-numbers/tests/links.html) | `#id:L3` scrolls to line 3 and `#id:L2-L4` to line 2, the element is the target element, the numbers follow `linestart`, a number no line has scrolls to the element, an element whose ID is the whole fragment wins, a `code` element works, fragments of other shapes do nothing, and the element's own scroll box scrolls to the line. |

## Reftests

Script can't see what is painted, so the numbers and the marks are tested by
[reftests](https://web-platform-tests.org/writing-tests/reftests.html) in
[reftests/](https://github.com/arronei/HTML-Additions/blob/main/line-numbers/tests/reftests/). Each `-ref.html` file
draws the expected result with ordinary elements. This repository's test runner runs them with the other tests.

| Test | What it checks |
| --- | --- |
| [numbers.html](https://github.com/arronei/HTML-Additions/blob/main/line-numbers/tests/reftests/numbers.html) | One number for each source line, an empty line included and none after a final line break, right-aligned in a gutter. `linestart`, a negative one, and one that isn't a number. `br` elements and child elements. A numbered `code` in a numbered `pre`, a bare `code`, and no numbers without `linenumbers`. |
| [marks.html](https://github.com/arronei/HTML-Additions/blob/main/line-numbers/tests/reftests/marks.html) | Numbers and ranges in `marklines`, tokens that are ignored, line numbers that follow `linestart`, kinds and groups with a bad kind, a negative number, a wrapped line, a bare `code`, and an empty line. |
| [numbers-and-marks.html](https://github.com/arronei/HTML-Additions/blob/main/line-numbers/tests/reftests/numbers-and-marks.html) | A mark spans the gutter. A wrapped line has one number and one mark. Numbers and marks follow changes to the text and the three IDL attributes. |
| [target.html](https://github.com/arronei/HTML-Additions/blob/main/line-numbers/tests/reftests/target.html) | The lines a line fragment points at are marked with the kind `target`, and only for the latest fragment. |

## With the polyfill

`node tools/run-tests.mjs --polyfill line-numbers` runs the tests against the polyfill. 37 of 38 pass. The other one
is listed in [expected-failures.json](../polyfill/expected-failures.json): script can't make an element the
document's target element. [baseline-passes.json](baseline-passes.json) lists the tests that pass in a browser
without the feature, and why each is still worth having.
