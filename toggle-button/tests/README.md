# Toggle buttons: tests

Conformance tests for the [Toggle Buttons spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a test
to read it.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/toggle-button/tests/idl.html) | `isToggle`, `pressed`, and `toggleGroupName` on `HTMLButtonElement`, which has no `toggle` or `toggleGroup` member. |
| [toggle.html](https://github.com/arronei/HTML-Additions/blob/main/toggle-button/tests/toggle.html) | A click, Space, and Enter toggle the button, then fire `input` and `change`, which bubble. A mixed button becomes pressed. Canceling the click keeps the state. Nothing happens on a disabled, submit, or reset button, and no events fire for changes the page makes. Custom commands run after the toggle, and a button with a built-in command or a popover leaves `pressed` alone. |
| [groups.html](https://github.com/arronei/HTML-Additions/blob/main/toggle-button/tests/groups.html) | Pressing one button releases the others, without events at them, and the pressed one can be released. Setting either attribute does the same. The first of two pressed buttons in markup wins, and one that joins a group gives way. Several can be mixed. Groups are per form owner and exact name. |
| [forms.html](https://github.com/arronei/HTML-Additions/blob/main/toggle-button/tests/forms.html) | A pressed button with a name is in the form data, in tree order. A button with no type neither submits the form nor is its default button. A reset restores the state from before the first activation, also in a group. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/toggle-button/tests/accessibility.html) | The role and name are a button's, and the three states look different. |

## Not covered

`testdriver.js` can read an element's role and name but not its pressed state, so no automated test covers the mapping to
`aria-pressed`. Check it with a screen reader: each state should be announced, such as "Mute, toggle button, pressed".
