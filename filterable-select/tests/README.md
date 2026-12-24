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

[REQUIREMENTS.md](REQUIREMENTS.md) lists the requirements of the spec, with the tests that check them.

[manual/assistive-technology-manual.html](manual/assistive-technology-manual.html) is for a person: screen readers, and input methods. The
[native demo](../demo/) (no polyfill) and the [polyfill demo](../polyfill/demo.html) show the behavior live.

## What was run against what

No browser implements the spec. In Chrome 159, none of the 50 subtests passes without the polyfill, so
[baseline-passes.json](baseline-passes.json) is empty, and 43 pass with it. [The polyfill's page](../polyfill/#where-the-polyfill-differs-from-the-spec) says why
the other seven fail. No one has run the manual test yet.
