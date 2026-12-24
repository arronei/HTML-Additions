# Range inputs with several thumbs, version 2: tests

Conformance tests for the [`<rangegroup>` spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. Every subtest first checks that the browser has the feature,
so none passes without it.

This is a first set. It doesn't yet have the requirements list, manual tests, and native demo that reviewed proposals have.

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how.

| Test | What it checks |
| --- | --- |
| [values.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple-v2/tests/values.html) | Which inputs are thumbs, how the group's and an input's limits combine, the step base, joining and leaving a group, changes to the group's `max`, and that neighbors don't limit markup or script. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple-v2/tests/idl.html) | The interface: reflection, `type`, `willValidate`, the live `inputs` collection, and reading and setting `values`. |
| [forms.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple-v2/tests/forms.html) | Submission, `form.elements`, `form`, reset, disabling the controls in a group and not in its legend, and `:disabled` and `:enabled`. |
| [keyboard.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple-v2/tests/keyboard.html) | Tab stops, the keys, stopping at neighbors, `stepbetween`, disabled neighbors, thumbs that start out of order, and events. |
| [pointer.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple-v2/tests/pointer.html) | Which thumb a press picks, dragging, thumbs in the same place, disabled thumbs, right to left, and events. |
| [styling.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple-v2/tests/styling.html) | The default box, one shared track, and the pseudo-elements and thumb states. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple-v2/tests/accessibility.html) | The group's role and name, and each slider's. |

## Not covered

- The minimum and maximum that assistive technology hears, which testdriver can't read.
- How the track, thumbs, and segments look, vertical writing modes, and tick marks.
- Touch, and gestures with two fingers.
