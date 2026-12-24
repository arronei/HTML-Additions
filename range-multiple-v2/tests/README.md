# Range inputs with several thumbs, version 2: tests

Conformance tests for the [`<rangegroup>` spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. Every subtest first checks that the browser has the feature,
so none passes without it.

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec and the subtests that check it.
- The [native demo (no polyfill)](../demo/) checks a browser's own implementation on one page.
- The [polyfill demo](../polyfill/demo.html) shows the behavior in any browser.

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how.

| Test | What it checks |
| --- | --- |
| [values.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple-v2/tests/values.html) | Which inputs are thumbs, how the group's and an input's limits combine, the step base, joining and leaving a group, changes to the group's `max`, and that neighbors don't limit markup or script. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple-v2/tests/idl.html) | The interface: reflection, `type`, `willValidate`, the live `inputs` collection, and reading and setting `values`. |
| [forms.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple-v2/tests/forms.html) | Submission, `form.elements`, `form`, reset, disabling the controls in a group and not in its legend, and `:disabled` and `:enabled`. |
| [keyboard.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple-v2/tests/keyboard.html) | Tab stops, the keys, stopping at neighbors, `stepbetween`, disabled neighbors, thumbs that start out of order, and events. |
| [collision.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple-v2/tests/collision.html) | `stop`, `push`, and `overlap`, with the keyboard and a drag: the gap, several thumbs, each thumb's own limits and step, disabled thumbs, and which inputs get events. |
| [examples.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple-v2/tests/examples.html) | The spec's examples. |
| [pointer.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple-v2/tests/pointer.html) | Which thumb a press picks, dragging, thumbs in the same place, disabled thumbs, right to left, and events. |
| [styling.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple-v2/tests/styling.html) | The default box, one shared track, and the pseudo-elements and thumb states. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple-v2/tests/accessibility.html) | The group's role and name, and each slider's. |

## Manual tests

Open these in the browser, and press Pass or Fail for each step. Without the feature, every step fails at once.

| Test | What it checks |
| --- | --- |
| [manual/rendering-manual.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple-v2/tests/manual/rendering-manual.html) | How the track, thumbs, and segments are drawn and styled, right to left and vertical, thumbs that push and cross, tick marks, and two fingers. |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/range-multiple-v2/tests/manual/assistive-technology-manual.html) | The group and sliders that assistive technology gets, their limits for each `collision`, and what is disabled. |

## With the polyfill

`node tools/run-tests.mjs --polyfill range-multiple-v2` runs these tests on the polyfill. The 12 subtests in
[expected-failures.json](../polyfill/expected-failures.json) fail. [The polyfill's README](../polyfill/README.md#run-the-tests)
says why.
