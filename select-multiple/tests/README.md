# Select multiple: tests

Conformance tests for the [Select Multiple spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`.

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/select-multiple/tests/idl.html) | `multipleTemplateElement`: which templates it finds, connecting a template with no ID, and what it refuses. |
| [template.html](https://github.com/arronei/HTML-Additions/blob/main/select-multiple/tests/template.html) | Filling the template: the slot, options with only a label, what is left out, when it is filled again, and when the attribute has no effect. |
| [deselect.html](https://github.com/arronei/HTML-Additions/blob/main/select-multiple/tests/deselect.html) | `command="deselect"`: clicks and Enter in the picker, the `command`, `input`, and `change` events, disabled options, the focus, and buttons that aren't in an item. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/select-multiple/tests/rendering.html) | The default style sheet. |
| [reftests/overflow-count.html](https://github.com/arronei/HTML-Additions/blob/main/select-multiple/tests/reftests/overflow-count.html) | `::overflow-count` when some items fit, when all do, and when none does. |
| [reftests/overflow-count-content.html](https://github.com/arronei/HTML-Additions/blob/main/select-multiple/tests/reftests/overflow-count-content.html) | An author's own words and color for the count. |
| [reftests/overflow-count-dynamic.html](https://github.com/arronei/HTML-Additions/blob/main/select-multiple/tests/reftests/overflow-count-dynamic.html) | The count after the select gets narrower and an option is deselected. |

The [Accessibility](https://arronei.github.io/HTML-Additions/select-multiple/spec/#accessibility) section isn't tested. The roles in the picker are an
open issue, and `testdriver.js` can't read a button's description or what is announced.

## What was run against what

No browser implements the spec. In December 2026 the control it builds on, base appearance for `<select multiple size="1">`, isn't in
stock Chrome either, only in Chrome Canary with experimental web platform features on. So there are two sets of results for the 37 subtests:

| Browser | Without the polyfill | With the polyfill |
| --- | --- | --- |
| Chrome 159 | 0 pass | 6 pass |
| Chrome Canary 162 with `--enable-experimental-web-platform-features` | 0 pass | 29 pass |

No subtest passes without the feature, so [baseline-passes.json](baseline-passes.json) is empty.
[The polyfill's page](../polyfill/#where-the-polyfill-differs-from-the-spec) says why the other 8 fail in Canary.
