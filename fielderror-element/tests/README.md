# Fielderror element: tests

Conformance tests for the [Fielderror Element spec](../spec/), for browsers that implement it. They test the spec, not
the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a test
to read it.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/fielderror-element/tests/idl.html) | `HTMLFieldErrorElement` with `htmlFor`, `match`, and `control`. `control` is the first element with the ID in the element's own tree, if it is submittable. |
| [when.html](https://github.com/arronei/HTML-Additions/blob/main/fielderror-element/tests/when.html) | Nothing shows on load or after leaving an untouched field. A message shows after the user leaves a field with a bad value, for every field after a submission, and after `reportValidity()`, but not after `checkValidity()`. It goes when the value is valid, the control is disabled or read-only, or the form is reset. A message waits for a click to finish. Radio groups and custom elements work. |
| [which.html](https://github.com/arronei/HTML-Additions/blob/main/fielderror-element/tests/which.html) | The first element whose `match` names a problem shows, and only that one. `match` tokens are `ValidityState` names in any case. |
| [what.html](https://github.com/arronei/HTML-Additions/blob/main/fielderror-element/tests/what.html) | An empty element shows `validationMessage` and gains no nodes. An element with contents shows those. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/fielderror-element/tests/rendering.html) | `:reported`, the default style sheet, and author rules over it. |
| [focus.html](https://github.com/arronei/HTML-Additions/blob/main/fielderror-element/tests/focus.html) | A submission focuses the first control with a problem, with or without a message. An element in a hidden section reports but has no box. |
| [manual/bubble-manual.html](manual/bubble-manual.html) | For a person to check: which controls get the browser's bubble, and what a screen reader says. Script can see neither. |

No automated test passes in a browser without the feature.
