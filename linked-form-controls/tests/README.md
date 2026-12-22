# Linked form controls: tests

Conformance tests for the [Linked form controls spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it.

`keyboard-navigation.html`, `paste.https.html`, and `typing.html` use [testdriver.js](https://web-platform-tests.org/writing-tests/testdriver.html) to send
trusted input or read the accessibility tree.

| Test | What it checks |
| --- | --- |
| [form-submission.html](https://github.com/arronei/HTML-Additions/blob/main/linked-form-controls/tests/form-submission.html) | Linked controls that share a name submit one joined entry, where the first of them is, with at most one `dirname` entry. Covers disabled and datalist members, form owners, empty and case-sensitive group names, unlinkable controls, other trees, and the `formdata` event. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/linked-form-controls/tests/idl.html) | `link` reflects the `link` attribute on `input` and `select`, and there is no `linkElement`. |
| [keyboard-navigation.html](https://github.com/arronei/HTML-Additions/blob/main/linked-form-controls/tests/keyboard-navigation.html) | The arrow keys, Backspace, Delete, and word deletion cross between linked controls, Home and End don't, but not while extending or collapsing a selection, not into or out of a select, and not when `keydown` is canceled. Delete at the end of a control removes the start of the next one without moving focus, does nothing when the next one is empty, and fires a cancelable `beforeinput` and an `input` at the next control. |
| [paste.https.html](https://github.com/arronei/HTML-Additions/blob/main/linked-form-controls/tests/paste.https.html) | Pasting spreads text across the group as the spec's distribution example shows, keeps only the digits when every text control in the group has `inputmode="numeric"` (and every character otherwise, and typed text is never filtered), never splits a surrogate pair, stops at selects and between password and other controls, fires `input` and `change`, and stops when `beforeinput` is canceled. |
| [typing.html](https://github.com/arronei/HTML-Additions/blob/main/linked-form-controls/tests/typing.html) | Typing fills each control and advances focus when the control is full and the caret is at the end, as the spec's distribution example shows, skipping unavailable controls and stopping when `beforeinput` is canceled. |
