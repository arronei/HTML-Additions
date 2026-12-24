# Select multiple: tests

Conformance tests for the [Select Multiple spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`.

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/select-multiple/tests/idl.html) | `multipleTemplateElement`: which templates it finds, connecting a template with no ID or from a tree around the select, and what it refuses. |
| [template.html](https://github.com/arronei/HTML-Additions/blob/main/select-multiple/tests/template.html) | Filling the template: the slot, options with a label, what is left out, when it is filled again, and when the attribute has no effect. |
| [parsing.html](https://github.com/arronei/HTML-Additions/blob/main/select-multiple/tests/parsing.html) | A template that comes after the select, and one that is still being parsed. |
| [deselect.html](https://github.com/arronei/HTML-Additions/blob/main/select-multiple/tests/deselect.html) | `command="deselect"`: clicks, Enter, and Space in the picker, the `command`, `input`, and `change` events, the focus, and buttons that aren't in an item. |
| [disabled.html](https://github.com/arronei/HTML-Additions/blob/main/select-multiple/tests/disabled.html) | The buttons of disabled options and in disabled selects. |
| [picker.html](https://github.com/arronei/HTML-Additions/blob/main/select-multiple/tests/picker.html) | Where the focus goes when the picker opens, Tab, and the arrow keys. |
| [forms.html](https://github.com/arronei/HTML-Additions/blob/main/select-multiple/tests/forms.html) | Form data, a reset, a button with no `type`, and a required select. |
| [overflow.html](https://github.com/arronei/HTML-Additions/blob/main/select-multiple/tests/overflow.html) | `::overflow-count`: its computed style, a click on it, and the items it stands for. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/select-multiple/tests/rendering.html) | The default style sheet. |
| [reftests/overflow-count.html](https://github.com/arronei/HTML-Additions/blob/main/select-multiple/tests/reftests/overflow-count.html) | `::overflow-count` when some items fit, when all do, and when none does. |
| [reftests/overflow-count-content.html](https://github.com/arronei/HTML-Additions/blob/main/select-multiple/tests/reftests/overflow-count-content.html) | An author's own words and color for the count. |
| [reftests/overflow-count-dynamic.html](https://github.com/arronei/HTML-Additions/blob/main/select-multiple/tests/reftests/overflow-count-dynamic.html) | The count after the select gets narrower and an option is deselected. |
| [reftests/overflow-count-direction.html](https://github.com/arronei/HTML-Additions/blob/main/select-multiple/tests/reftests/overflow-count-direction.html) | The count from right to left, and in a vertical select. |
| [reftests/overflow-count-items.html](https://github.com/arronei/HTML-Additions/blob/main/select-multiple/tests/reftests/overflow-count-items.html) | An item that is wider than the select, one that the page hides, and items that wrap. |
| [reftests/overflow-count-lines.html](https://github.com/arronei/HTML-Additions/blob/main/select-multiple/tests/reftests/overflow-count-lines.html) | Items that wrap onto a line that doesn't fit. |
| [reftests/overflow-count-margins.html](https://github.com/arronei/HTML-Additions/blob/main/select-multiple/tests/reftests/overflow-count-margins.html) | Items with margins, and items that are packed at the end. |
| [reftests/overflow-count-none.html](https://github.com/arronei/HTML-Additions/blob/main/select-multiple/tests/reftests/overflow-count-none.html) | `content: none` and `normal`. |
| [reftests/overflow-count-where.html](https://github.com/arronei/HTML-Additions/blob/main/select-multiple/tests/reftests/overflow-count-where.html) | An item that is taller than the select, and a selectedcontent outside a select. |

[REQUIREMENTS.md](REQUIREMENTS.md) lists every requirement of the spec, with the subtests that check it.

Two pages in [manual/](manual/) are for a person: [assistive technology](manual/assistive-technology-manual.html), as `testdriver.js` can't read a button's description or what is
announced, and [the look](manual/appearance-manual.html) of the count and the list. The [native demo](../demo/) (no polyfill) and the [polyfill demo](../polyfill/demo.html) show
the same behavior live.

## What was run against what

No browser implements the spec. In December 2026 the control it builds on, base appearance for `<select multiple size="1">`, isn't in
stock Chrome either, only in Chrome Canary with experimental web platform features on. So there are two sets of results for the 95 subtests:

| Browser | Without the polyfill | With the polyfill |
| --- | --- | --- |
| Chrome 159 | 0 pass | 10 pass |
| Chrome Canary 162 with `--enable-experimental-web-platform-features` | 0 pass | 82 pass |

No subtest passes without the feature, so [baseline-passes.json](baseline-passes.json) is empty.
[The polyfill's page](../polyfill/#where-the-polyfill-differs-from-the-spec) says why the other 13 fail in Canary.
