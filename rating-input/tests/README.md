# Rating input: tests

Conformance tests for the [Rating input spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it. The keyboard, pointer, and accessibility tests use `testdriver.js`.

| Test | What it checks |
| --- | --- |
| [value.html](https://github.com/arronei/HTML-Additions/blob/main/rating-input/tests/value.html) | `type` returns `"rating"`; the value starts empty, and is snapped to `min`, `max`, and `step`, also when they change; `valueAsNumber`, `stepUp()`, and `stepDown()`. |
| [submission.html](https://github.com/arronei/HTML-Additions/blob/main/rating-input/tests/submission.html) | A rating submits its value, or nothing when there is no rating; `required`, `readonly`, `disabled`, validity, and form reset. |
| [keyboard.html](https://github.com/arronei/HTML-Additions/blob/main/rating-input/tests/keyboard.html) | One tab stop; the arrow keys, Home, End, Delete, and Backspace, by step, without wrapping, right to left, and read-only; typing changes nothing; `input` then `change`. |
| [pointer.html](https://github.com/arronei/HTML-Additions/blob/main/rating-input/tests/pointer.html) | Clicking a symbol, or half of one, picks its rating, and clicking it again clears it; moving the pointer over the symbols changes nothing, matches `:preview`, and draws the symbols lighter; `rating-preview: none` turns the preview off; `max`, right to left, and read-only; label clicks and `click()` don't rate. |
| [clearable.html](https://github.com/arronei/HTML-Additions/blob/main/rating-input/tests/clearable.html) | `clearable` reflects, and gives the clear button a slot the size of one symbol. Clicking the button fires a cancelable `beforeinput`, then clears the rating and fires `input` and `change`. It isn't shown on a read-only or disabled rating, a required rating keeps it, the other ways to clear still work, and it is on the left in a right-to-left rating. Uses `testdriver.js`. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/rating-input/tests/accessibility.html) | A rating is a `radiogroup`, named by its label and never by its `placeholder`. |

The radios inside the group, and their names, are in the user agent's shadow tree, which `testdriver.js` can't reach.
The polyfill's [test.html](../polyfill/test.html) checks its own version of them.
