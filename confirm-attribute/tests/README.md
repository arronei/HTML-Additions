# Confirm attribute: tests

Conformance tests for the [Confirm attribute spec](../spec/), for browsers that implement it. They test the spec, not
the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it.

The prompt isn't in the DOM, so the tests that use `testdriver.js` answer it with real key presses: focus starts on
Cancel, so <kbd>Enter</kbd> declines, <kbd>Tab</kbd> then <kbd>Enter</kbd> confirms, and <kbd>Esc</kbd> declines.
[resources/helpers.js](https://github.com/arronei/HTML-Additions/blob/main/confirm-attribute/tests/resources/helpers.js)
has the helpers they share.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/confirm-attribute/tests/idl.html) | `confirmMessage` reflects `confirm` on buttons, inputs, and links; there's no `confirm` property, so inline handlers still reach `window.confirm()`; `onconfirm` and `ondecline` is on `GlobalEventHandlers`. |
| [submit.html](https://github.com/arronei/HTML-Additions/blob/main/confirm-attribute/tests/submit.html) | A submit button asks after constraint validation and before `submit`, through clicks, implicit submission, and `requestSubmit(button)`, for `<button>`, `type=submit`, and `type=image`. An empty attribute or a canceled click doesn't ask. Uses `testdriver.js`. |
| [actions.html](https://github.com/arronei/HTML-Additions/blob/main/confirm-attribute/tests/actions.html) | Reset buttons, custom and built-in commands, popover targets, and links act only after the user confirms; buttons with no action of their own fire `confirm` and `decline`; checkboxes and disabled buttons don't ask. Uses `testdriver.js`. |
| [prompt.html](https://github.com/arronei/HTML-Additions/blob/main/confirm-attribute/tests/prompt.html) | Focus starts on Cancel and returns to the element; <kbd>Esc</kbd> declines; the page is inert while the prompt is open; a second activation doesn't open another prompt; removing the element closes it without an answer. Uses `testdriver.js`. |
| [changes.html](https://github.com/arronei/HTML-Additions/blob/main/confirm-attribute/tests/changes.html) | Removing or emptying the attribute, disabling the button or a `fieldset` around it, or removing a link's `href` while the prompt is open closes it as declined, and the action doesn't run; changing the question keeps it open. Uses `testdriver.js`. |
| [new-tab.html](https://github.com/arronei/HTML-Additions/blob/main/confirm-attribute/tests/new-tab.html) | A link opened with <kbd>Control</kbd> and a click, or with a middle click, asks in the current page first; it opens elsewhere only after the user confirms, and nothing opens if they decline. [resources/opened.html](https://github.com/arronei/HTML-Additions/blob/main/confirm-attribute/tests/resources/opened.html) reports that it opened. Uses `testdriver.js`. |
