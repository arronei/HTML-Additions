# Range inputs with two thumbs: tests

Conformance tests for the [Range inputs with two thumbs spec](../spec/), for browsers that implement it. They test the
spec, not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking
tests: see [the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and
  what is still manual or untestable.
- [baseline-passes.json](baseline-passes.json) lists the only subtest that passes in a browser without the feature, a
  deliberate no-regression guard. Every other subtest fails without the feature, so a pass means the browser does what
  the spec says. If another subtest passes in a browser without the feature, that subtest is broken:
  `node tools/run-tests.mjs --baseline range-multiple`, in a stock Chrome, fails and names it ("passes without the
  feature").
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature, each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the feature mustn't change, and a loud PASSES WITHOUT THE FEATURE if a check is broken), and a check by eye with a reference where it can't (the keyboard, the pointer, how the thumbs are drawn and styled, assistive technology). Checks by eye are disabled, reading NOT SUPPORTED, where the feature isn't there. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how. Select a
test to read it. Each assertion message says what the spec expects and which section says so. Every subtest that
checks that something is ignored or unchanged first shows, in the same subtest, that the feature is there.

| Test | What it checks |
| --- | --- |
| [value.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple/tests/value.html) | The value sanitization algorithm: sorting, clamping (also with a maximum below the minimum), steps whose base is the minimum, ties rounding up, missing, empty, extra, and invalid numbers, only ASCII whitespace stripped, the best representation, and two equal numbers, with a `mingap` attribute changing nothing. A `multiple` attribute of any value, in any case of `type`. Changes to `min`, `max`, `step`, the `value` attribute, `multiple` (also through `setAttribute()`, `toggleAttribute()`, and `removeAttribute()`), and `type`, both ways. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple/tests/idl.html) | `values` is a Web IDL attribute (the spec's feature detection, brand checks), reads and sets the numbers, is frozen and cached (also on a single range, and when the same numbers are set), has one number on a single range, is empty on other inputs (also with `multiple`), converts its argument as a sequence of doubles before it checks the state, writes the best representation, and sets the dirty value flag. `valueAsNumber` doesn't apply. `stepUp()` and `stepDown()` move the thumb named in their second argument, throw without one (also for `undefined`), take only `"low"` and `"high"` on every input, take a negative or fractional count, stop at the last step and at the other thumb without an error, set the dirty value flag, fire no events, and ignore the thumb elsewhere. Setting `values` or `value` from script fires no events. |
| [form-submission.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple/tests/form-submission.html) | A multiple range submits its value as one entry, in tree order, as `price=20%2C120` in a real submission; only with a name, and not when disabled; form reset restores the sanitized `value` attribute. |
| [keyboard.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple/tests/keyboard.html) | Uses `testdriver.js`. The thumbs are two tab stops, low then high, and the input is the focused element (and matches `:focus` and `:focus-visible`) while either has focus; `focus()` and its label focus the low thumb, also after the high thumb had focus. The arrow keys, `Page Up`, `Page Down`, `Home`, and `End` move only the focused thumb, as on a single range (also right to left); `Home` and `End` stop at the other thumb, and any other key that would carry a thumb past the other leaves it where it is; `input` and `change` fire at the input, and nowhere else, trusted and bubbling, and not when nothing changes. |
| [pointer.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple/tests/pointer.html) | Uses `testdriver.js`. Pressing moves and focuses the nearer thumb (also between the thumbs; the input is then the focused element), a drag of either thumb stops at the other thumb, when the thumbs meet the side of the press or the drag direction picks a thumb, the low thumb is on the right in a right-to-left context, and dragging fires `input` then `change`. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple/tests/accessibility.html) | Uses `testdriver.js`. A multiple range is a `group` named by its label, and a slider again without `multiple`. The thumbs aren't elements, so their names and values are in the manual test. |
| [styling.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple/tests/styling.html) | `::slider-thumb(low)` and `::slider-thumb(high)` parse, in any ASCII case, and nothing else does, `:focus`, `:focus-visible`, `:hover`, and `:active` can follow the thumb pseudo-elements, and the spec's styling examples are kept. What the rules style is in the manual test. |
| [examples.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple/tests/examples.html) | The spec's examples: the price filter, `values`, stepping, the page that tells the server it sent two numbers, ages with a list, the output (with the keyboard), two fields from a `formdata` listener, and the "For later" values that change nothing. |
| [mingap.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple/tests/mingap.html) | For later, not part of the spec yet: the `mingap` design kept under Alternate proposals. Sanitization with a gap, `minGap`, the number that changed giving way, and the keys and `stepUp()` stopping a gap apart. It sets `window.rangeGapPolyfill` so the polyfill runs it. Uses `testdriver.js`. |

## Manual tests

Some requirements have no web-exposed API. These pages are in WPT's manual test format: open them in the browser and
press Pass or Fail for each step. The test runner doesn't run them. Each step first checks by script that its range is
a multiple range (and, for styling, that the selectors parse); where it isn't, as in a browser without the feature, the
step fails at once and its buttons are disabled.

| Test | What it checks |
| --- | --- |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple/tests/manual/assistive-technology-manual.html) | With a screen reader or the accessibility inspector: a group named by the label with two sliders, low then high, named after the label plus "low" and "high", their values, minimums, and maximums as the thumbs move, and their orientation. |
| [manual/rendering-manual.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple/tests/manual/rendering-manual.html) | Two thumbs with the part between them selected, right to left, a vertical writing mode, `::slider-thumb`, `::slider-thumb(high)`, and `::slider-fill`, the focus indicator on the active thumb, and `:hover` and `:active` on a thumb. |

## With the polyfill

`node tools/run-tests.mjs --polyfill range-multiple` runs these tests against the polyfill. The 17 subtests in
[expected-failures.json](../polyfill/expected-failures.json) fail for three reasons, each explained in the polyfill's
[expected failures](../polyfill/README.md#expected-failures-in-the-conformance-tests):

- **Limit of script** (6): the events for the high thumb aren't trusted, and the thumb pseudo-elements can't be added
  to the selector parser (all 5 styling.html subtests).
- **Polyfill gaps** (9): the input isn't exposed as a group; the high thumb is a separate element, so it is the
  focused element and its events are seen at it by a capturing listener on `window`; no Web IDL brand check on
  `values`, and the thumb argument isn't checked on other inputs; and type changes are seen only after the browser
  has sanitized the value.
- **Polyfill bugs** (2): with a maximum below the minimum, the `value` attribute is ignored; and a key whose step
  would carry a thumb past the other stops it at the other thumb, where the spec leaves it where it is.
