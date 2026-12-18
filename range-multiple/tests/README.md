# Range inputs with two thumbs: tests

Conformance tests for the [Range inputs with two thumbs spec](../spec/), for browsers that implement it. They test the
spec, not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking
tests: see [the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it.

| Test | What it checks |
| --- | --- |
| [form-submission.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple/tests/form-submission.html) | A multiple range submits its value as one entry, in tree order, and form reset restores the sanitized `value` attribute. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple/tests/idl.html) | `values` reads and sets the numbers, is frozen and cached, has one number on a single range, and throws on other inputs. `valueAsNumber` doesn't apply, and `stepUp()` and `stepDown()` move the thumb named in their second argument and throw without one. |
| [keyboard.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple/tests/keyboard.html) | Uses `testdriver.js`. The thumbs are two tab stops, low then high; the arrow keys, `Home`, and `End` move only the focused thumb and stop at the other; `input` and `change` fire at the input, and not when nothing changes. |
| [pointer.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple/tests/pointer.html) | Uses `testdriver.js`. Pressing moves and focuses the nearer thumb, a drag stops at the other thumb, the drag direction picks a thumb when they meet, and dragging fires `input` then `change`. |
| [value.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple/tests/value.html) | The value sanitization algorithm: sorting, clamping, steps, missing and extra numbers, whitespace, invalid numbers, and two equal numbers, with a `mingap` attribute changing nothing. Changes to `min`, `max`, `step`, the `value` attribute, and `multiple`. |
| [mingap.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple/tests/mingap.html) | For later, not part of the spec yet: the `mingap` design kept under Alternate proposals. Sanitization with a gap, `minGap`, the number that changed giving way, and the keys and `stepUp()` stopping a gap apart. It sets `window.rangeGapPolyfill` so the polyfill runs it. Uses `testdriver.js`. |

## Not covered

- **Accessibility.** testdriver.js reads the computed role and label of elements, but each thumb is a part of the
  input, not an element, so the thumbs' names and values can't be checked.
- **Styling.** `::slider-thumb()` and the states on it, such as `::slider-thumb(high):focus-visible`, belong to
  CSS Form Control Styling, which no browser ships yet.
- **Focus.** `document.activeElement` should be the input while either thumb is focused. The tests don't check it,
  because the polyfill's high thumb is a separate element.
