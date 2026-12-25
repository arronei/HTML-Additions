# Filterable select: tests

Conformance tests for the [Filterable Select spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`.

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how.

| Test | What it checks |
| --- | --- |
| [element.html](https://github.com/arronei/HTML-Additions/blob/main/filterable-select/tests/element.html) | The element, its properties, its text and selection, labels, and that it isn't part of a form. |
| [filtering.html](https://github.com/arronei/HTML-Additions/blob/main/filterable-select/tests/filtering.html) | Which options match: `matchtype`, `minlength`, labels, groups, and changes while the user filters. |
| [classic.html](https://github.com/arronei/HTML-Additions/blob/main/filterable-select/tests/classic.html) | Selects without base appearance, which have no filter. |
| [events.html](https://github.com/arronei/HTML-Additions/blob/main/filterable-select/tests/events.html) | `beforefilter`, `beforeinput`, and `input` at the filter, and `input` and `change` at the select. |
| [keyboard.html](https://github.com/arronei/HTML-Additions/blob/main/filterable-select/tests/keyboard.html) | The focus, the arrow keys, Enter, Esc, and typing on the closed select or on an option. |
| [message-and-clear.html](https://github.com/arronei/HTML-Additions/blob/main/filterable-select/tests/message-and-clear.html) | `::no-matches` and the clear button. |
| [multiple.html](https://github.com/arronei/HTML-Additions/blob/main/filterable-select/tests/multiple.html) | A select with several choices. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/filterable-select/tests/rendering.html) | What scrolls, the selectors, and the default style sheet. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/filterable-select/tests/accessibility.html) | The role and the name of the filter. |

[REQUIREMENTS.md](REQUIREMENTS.md) lists the requirements of the spec, with the tests that check them.

[manual/assistive-technology-manual.html](manual/assistive-technology-manual.html) is for a person: screen readers, input methods, and the browser's own message. The
[native demo (no polyfill)](../demo/) and the [polyfill demo](../polyfill/demo.html) show the behavior live.

## What was run against what

No browser implements the spec. In December 2026, stock Chrome has base appearance for list boxes only with experimental web platform features on, so there are two sets
of results for the 117 subtests:

| Browser | Without the polyfill | With the polyfill |
| --- | --- | --- |
| Chrome 159 | 1 passes | 93 pass |
| Chrome 159 with `--enable-experimental-web-platform-features` | 1 passes | 94 pass |

The one that passes without the feature is a guard: a select with no filter works as before. [baseline-passes.json](baseline-passes.json) lists it. [The polyfill's page](../polyfill/#where-the-polyfill-differs-from-the-spec) says why
the others fail. With the flag, Chrome's own experiment with filtering changes four more. No one has run the manual test yet.
