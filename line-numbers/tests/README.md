# Line numbers and marked lines: tests

Conformance tests for the [Line Numbers and Marked Lines spec](../spec/), for browsers that implement it. They test
the spec, not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own
self-checking tests: see [the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and what is
  still manual or untestable. It also lists what an implementer most needs to know.
- [baseline-passes.json](baseline-passes.json) is empty: no subtest passes in a browser without the feature, so a pass means the browser
  does what the spec says. `node tools/run-tests.mjs --baseline line-numbers`, in a stock Chrome, fails and names any subtest that
  passes without the feature.
- **The syntax of a link to a line, `#greet:L3`, is an open issue in the spec and may change.** Only [links.html](https://github.com/arronei/HTML-Additions/blob/main/line-numbers/tests/links.html), the
  reftests whose name starts with `target`, and manual/links-manual.html use it.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature. Each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the feature mustn't change), and a check by eye with a reference where it can't. |
| [Polyfill demo](../polyfill/demo.html) | The feature running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it. The links, interaction, copy, and accessibility tests use `testdriver.js`.

Script can't read a number or a mark. It can see how much room the numbers take, and the gutter gets wider when the last number gets
another digit, so [resources/helpers.js](https://github.com/arronei/HTML-Additions/blob/main/line-numbers/tests/resources/helpers.js) counts an element's source lines that way. Every subtest that
checks that something is ignored or unchanged first shows, in the same subtest, that the feature is there.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/line-numbers/tests/idl.html) | `lineNumbers`, `lineStart`, and `markLines` are on `HTMLElement` and reflect their content attributes on `pre`, `code`, and other elements. `lineStart` defaults to 1, also for a value that isn't an integer. |
| [dom.html](https://github.com/arronei/HTML-Additions/blob/main/line-numbers/tests/dom.html) | Numbers and marks add no nodes and change no text, `innerText`, or selected text. The attributes do nothing on other elements. A `code` element with one of the attributes is a block of preformatted text. The numbers follow the attributes and the text. |
| [lines.html](https://github.com/arronei/HTML-Additions/blob/main/line-numbers/tests/lines.html) | What a source line is: line feeds, `br` elements, a final line break, empty lines, and child elements. Which number is the first, by the rules for parsing integers. |
| [gutter.html](https://github.com/arronei/HTML-Additions/blob/main/line-numbers/tests/gutter.html) | The gutter takes space from the content box, is as wide as the widest number, and wrapped text never runs under it. It is at the inline-start side, inside the padding. Only `pre` and `code` have one, and of nested elements only the outermost; also in shadow trees. |
| [css.html](https://github.com/arronei/HTML-Additions/blob/main/line-numbers/tests/css.html) | `::line-number`, `::marked-line`, and `::marked-line()` with one identifier are valid selectors, and other forms aren't. Author rules style them, in every kind of style sheet. The plain mark and the kinds `added`, `removed`, and `target` have default colors that differ. |
| [contrast.html](https://github.com/arronei/HTML-Additions/blob/main/line-numbers/tests/contrast.html) | The default numbers and marks leave at least 4.5:1 contrast, in the light and the dark color scheme. |
| [links.html](https://github.com/arronei/HTML-Additions/blob/main/line-numbers/tests/links.html) | Links to lines (**open syntax**): which line `#id:L3` and `#id:L2-L4` scroll to, what isn't a line fragment, whole IDs that win, and `:target`, focus, history, and closed `details`. |
| [interaction.html](https://github.com/arronei/HTML-Additions/blob/main/line-numbers/tests/interaction.html) | Clicking a number does nothing, dragging over the numbers selects text and no numbers, and they follow the text as the user types. |
| [copy.https.html](https://github.com/arronei/HTML-Additions/blob/main/line-numbers/tests/copy.https.html) | The numbers are in neither format on the clipboard. |
| [find-in-page.tentative.html](https://github.com/arronei/HTML-Additions/blob/main/line-numbers/tests/find-in-page.tentative.html) | Find doesn't match the numbers, with the non-standard `window.find()`. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/line-numbers/tests/accessibility.html) | The numbers aren't in an accessible name, and the attributes don't change the element's role. |

## Reftests

Script can't see what is painted, so the numbers and the marks are tested by
[reftests](https://web-platform-tests.org/writing-tests/reftests.html) in
[reftests/](https://github.com/arronei/HTML-Additions/tree/main/line-numbers/tests/reftests/). Each `-ref.html` file
draws the expected result with ordinary elements. This repository's test runner runs them with the other tests.

| Tests | What they check |
| --- | --- |
| numbers.html, numbers-lines.html, numbers-linestart.html, numbers-nested.html | One number for each source line, an empty line included and none after a final line break, right-aligned in a gutter; `linestart`, also negative; `br` and child elements; a numbered `code` in a numbered `pre`. |
| numbers-baseline.html, numbers-rtl.html, numbers-vertical.html, numbers-scroll.html | Where the numbers are: on the baseline of the line, at the inline-start side in every direction and writing mode, and in place while the text scrolls sideways. |
| numbers-style.html, numbers-content.html | An author's `::line-number` rules. |
| marks.html, marks-tokens.html, marks-kinds.html, marks-lines.html, marks-default-kind.html | Which lines are marked: numbers and ranges, tokens that are ignored, kinds and groups, and line numbers that follow `linestart`. |
| marks-once.html, marks-line-boxes.html, marks-content-box.html, marks-inline.html, marks-scroll.html | What a mark covers: the whole content box, once, for every line box of the source line. |
| marks-cascade.html, marks-text-style.html, marks-border.html, marks-outline.html, marks-shadow.html, marks-opacity.html, marks-image.html | An author's `::marked-line` rules, and the cascade when a line has several kinds. |
| numbers-and-marks.html, marks-dynamic.html | A mark spans the gutter. Numbers and marks follow changes to the text and the attributes. |
| target.html, target-follows.html, target-cleared.html, target-history.html, target-kinds.html, target-inline.html | The lines a line fragment points at are marked with the kind `target`, and only for the latest fragment (**open syntax**). |

## Manual tests

Some requirements have no API that a test can use. These pages are in WPT's manual test format: open them in the browser and press Pass
or Fail for each step. The test runner doesn't run them. Where the browser doesn't support the feature, each step fails at once and its
buttons are disabled.

| Test | What it checks |
| --- | --- |
| [manual/numbers-and-marks-manual.html](https://github.com/arronei/HTML-Additions/blob/main/line-numbers/tests/manual/numbers-and-marks-manual.html) | The find bar, dragged text, forced colors, and marks that differ by more than hue. |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/line-numbers/tests/manual/assistive-technology-manual.html) | With a screen reader or the accessibility inspector: the text, the line numbers, and the marks. |
| [manual/links-manual.html](https://github.com/arronei/HTML-Additions/blob/main/line-numbers/tests/manual/links-manual.html) | Following a link to a line, by hand and with a screen reader (**open syntax**). |

## With the polyfill

`node tools/run-tests.mjs --polyfill line-numbers`: 114 of 148 subtests pass, and the 34 in
[expected-failures.json](../polyfill/expected-failures.json) fail for these reasons (only its default colors were changed). None is a **limit of
script**: the reference model in
[REQUIREMENTS.md](REQUIREMENTS.md#mutation-check) is a script and passes them all, though it does so in ways a polyfill for real pages shouldn't.

- **Polyfill gaps** (25: script could, the polyfill doesn't):
  - After a line fragment the element doesn't become the target element, isn't focused, and closed `details` around it don't open (5): links.html "the line
    container is the target element", ":target follows the latest line fragment", "focus moves as for a link to the element", "a link to a line changes neither the element nor its
    display", and "a closed details element around the target opens". The polyfill's README said that script can't do this. It can: go to `#greet`, then put `#greet:L3` back with
    `history.replaceState()`, which leaves `:target` and the focus alone.
  - links.html "following a link element, twice" (1): it listens to `hashchange`, which doesn't fire for the same URL.
  - Only the background color of a mark is drawn, and a rule with a kind always wins (8): reftests/marks-border.html, marks-image.html, marks-opacity.html,
    marks-outline.html, marks-shadow.html, marks-text-style.html, marks-cascade.html, and target-kinds.html.
  - Marks in an inline element aren't drawn (2): reftests/marks-inline.html and target-inline.html.
  - The gutter scrolls away (1, reftests/numbers-scroll.html), marks are misplaced in vertical writing modes (1, reftests/numbers-vertical.html), and `content` on
    `::line-number` is overridden (1, reftests/numbers-content.html).
  - css.html "the pseudo-elements work in every kind of style sheet" (1): only `<style>` elements are rewritten.
  - gutter.html "elements in a shadow tree are numbered" (1).
  - dom.html "drawing the numbers and marks does not change the document" (1): it sets a `data-ln-id` attribute.
  - accessibility.html "the numbers are not part of an accessible name" (1): the numbers are generated content without alternative text (`content: "1" / ""`), so
    a name that comes from the contents has them.
  - css.html "a kind with no default style has the plain default mark" (1): the mark is drawn right, but `getComputedStyle()` says it's transparent.
  - idl.html "the IDL attributes are regular attributes of HTMLElement and of nothing above it" (1): the getters don't check what they are called on.
- **Polyfill bugs** (9, wrong):
  - gutter.html "wrapped text does not run under the numbers, also in the last line" and "an element sized by its contents makes room for the gutter" (2): the float is
    too short when the last line wraps, and isn't counted in the element's width.
  - links.html "a range that only partly exists, and a wrapped line" (a range that starts before the first line scrolls to the element) and "a scroll box around the element
    scrolls to the line" (2).
  - reftests/marks-content-box.html (1): marks cover the padding too, and take the place of the element's own background image.
  - reftests/marks-line-boxes.html and numbers-baseline.html (2): lines with larger text are measured wrong, and the numbers after them are out of step.
  - css.html "::marked-line() takes any CSS identifier, CSS-wide keywords and escapes included" (1): `--x` and comments aren't accepted.
  - idl.html "lineStart is a long: what is written, what is out of range, and what is parsed" (1): `linestart="-0"` gives -0.
