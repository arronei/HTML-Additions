# Linked form controls: tests

Conformance tests for the [Linked form controls spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it.

`keyboard-navigation.html`, `paste.html`, and `typing.html` use [testdriver.js](https://web-platform-tests.org/writing-tests/testdriver.html) to send
trusted input or read the accessibility tree.

| Test | What it checks |
| --- | --- |
| [form-submission.html](https://github.com/arronei/HTML-Additions/blob/main/linked-form-controls/tests/form-submission.html) | Linked controls that share a name submit one joined entry, where the first of them is, with at most one `dirname` entry. Covers disabled and datalist members, form owners, cycles, unlinkable controls, other trees, and the `formdata` event. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/linked-form-controls/tests/idl.html) | `linkElement` reflects the `link` attribute, can be set to an element directly, and returns that element only if it is in this element's tree or one that contains it. |
| [keyboard-navigation.html](https://github.com/arronei/HTML-Additions/blob/main/linked-form-controls/tests/keyboard-navigation.html) | The arrow keys and Backspace cross between linked controls, but not while extending or collapsing a selection, not into or out of a select, and not when `keydown` is canceled. |
| [paste.html](https://github.com/arronei/HTML-Additions/blob/main/linked-form-controls/tests/paste.html) | Pasting spreads text across the chain as the spec's distribution example shows, never splits a surrogate pair, stops at selects and between password and other controls, fires `input` and `change`, and stops when `beforeinput` is canceled. |
| [typing.html](https://github.com/arronei/HTML-Additions/blob/main/linked-form-controls/tests/typing.html) | Typing fills each control and advances focus when the control is full and the caret is at the end, as the spec's distribution example shows, skipping unavailable controls and stopping when `beforeinput` is canceled. |
