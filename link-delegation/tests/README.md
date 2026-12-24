# Link delegation: tests

Conformance tests for the [Link Delegation spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/link-delegation/tests/idl.html) | `clickAreaForElement`: where it is, which element it returns, connecting an element with no ID, and what it refuses. |
| [delegation.html](https://github.com/arronei/HTML-Additions/blob/main/link-delegation/tests/delegation.html) | Which clicks go to the link: controls, popovers, and shadow trees in the area, selecting text, a press that starts on a button, a link outside the area, and links that can't be reached. |
| [buttons.html](https://github.com/arronei/HTML-Additions/blob/main/link-delegation/tests/buttons.html) | Buttons as the target: disabled ones, forms, commands, circular references, and opening and closing a popover from the area. |
| [nesting.html](https://github.com/arronei/HTML-Additions/blob/main/link-delegation/tests/nesting.html) | Areas inside areas, empty and broken attributes, and every kind of circular reference. |
| [events.html](https://github.com/arronei/HTML-Additions/blob/main/link-delegation/tests/events.html) | The click the link gets: when, with which properties, `preventDefault()`, `stopPropagation()`, `click()`, the middle button, and focus. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/link-delegation/tests/rendering.html) | The default cursor, `:delegate-hover`, and `:delegate-active`. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/link-delegation/tests/accessibility.html) | The area keeps its role, gets no name, and isn't a tab stop. |

Script can't see the context menu or the address that the browser shows for a link, so those aren't tested.

No subtest passes in a browser without the feature, so [baseline-passes.json](baseline-passes.json) is empty. With the polyfill, 44 of the 48
subtests pass. [The polyfill's page](../polyfill/#where-the-polyfill-differs-from-the-spec) says why the other 4 don't.
