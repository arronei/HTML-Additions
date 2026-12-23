# Toasts: tests

Conformance tests for the [Toasts spec](../spec/), for browsers that implement it. They test the spec, not the polyfill,
and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a test
to read it.

| Test | What it checks |
| --- | --- |
| [showing.html](https://github.com/arronei/HTML-Additions/blob/main/toasts/tests/showing.html) | The keyword; toasts and other popovers leave each other open; no light dismiss; showing never moves focus, even with `autofocus`; the events; changing the attribute hides the toast; the default role. |
| [stack.html](https://github.com/arronei/HTML-Additions/blob/main/toasts/tests/stack.html) | One stack at the block-end, inline-end corner, newest nearest the edge, that closes its gaps; toasts that don't fit wait, in order; toasts with controls leave one place free for a message without any; a toast alone never waits. |
| [time.html](https://github.com/arronei/HTML-Additions/blob/main/toasts/tests/time.html) | A longer text stays longer; focus or the pointer in one toast holds them all. Takes about 30 seconds, because the time is the browser's. |
| [controls.html](https://github.com/arronei/HTML-Additions/blob/main/toasts/tests/controls.html) | A toast with only text goes by itself, and one with a button or a link goes too, at least 20 seconds later. Takes about 30 seconds. |
| [modal.html](https://github.com/arronei/HTML-Additions/blob/main/toasts/tests/modal.html) | Toasts are above a modal dialog and usable, don't light dismiss it, and don't move in the document; the `inert` attribute still applies. |
| [keyboard.html](https://github.com/arronei/HTML-Additions/blob/main/toasts/tests/keyboard.html) | <kbd>Escape</kbd> hides only the toast that has the focus, and not the dialog under it; focus goes to the next toast with a control, and then back to where the user was. |

[baseline-passes.json](baseline-passes.json) is empty: no subtest passes in a browser without the feature.

## Not tested

These have no API that a test can use: what a screen reader says and when, the key that moves focus to the toasts, the
user's setting for the time, the list of past toasts, and holding the clock while another window has the focus.
