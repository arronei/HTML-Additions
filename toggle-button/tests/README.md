# Toggle buttons: tests

Conformance tests for the [Toggle Buttons spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is still
  manual or untestable, and where the spec is ambiguous.
- [baseline-passes.json](baseline-passes.json) lists the only subtest that passes in a browser without the feature, a deliberate
  no-regression guard. `node tools/run-tests.mjs --baseline toggle-button`, in a stock Chrome, fails and names any other subtest that
  passes without the feature.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature. Each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the feature mustn't change), and a check by eye where it can't (the look, the keyboard, forced colors, assistive technology). |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how. Select a test
to read it. Each assertion message says what the spec expects and which section says so.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/toggle-button/tests/idl.html) | `isToggle`, `pressed`, and `toggleGroupName` are accessors on `HTMLButtonElement` only, which has no `toggle` or `toggleGroup` member; how each reads and converts values; `pressed` on any button; custom element reactions. |
| [toggle.html](https://github.com/arronei/HTML-Additions/blob/main/toggle-button/tests/toggle.html) | A click, Space, Enter, a label, and a click from script toggle the button after the `click` event, then fire `input` and `change`, trusted and bubbling. A mixed button becomes pressed. A button that isn't connected toggles without events, and one in a document that isn't fully active doesn't toggle. Canceling the click keeps the state, and stopping its propagation doesn't. Nothing happens on a disabled, submit, or reset button, and no events fire for changes the page makes. Custom commands run after the toggle, also without a `type` in a form, and a button with a built-in command or a popover leaves `pressed` alone, whether or not the target exists. A mouse click on a button without a `type` closes the popover it opened. |
| [groups.html](https://github.com/arronei/HTML-Additions/blob/main/toggle-button/tests/groups.html) | Pressing one button releases the others, without events at them, and the pressed one can be released. Setting the attribute in any way does the same, at once. The first of two pressed buttons in markup wins, and one that joins a group gives way, however it joins: by an attribute, by insertion, by a move, or because its form changes. Of several that join at the same time, the first in the tree stays pressed. Several can be mixed. Groups are per tree, form owner, and exact name. Tab reaches every button, and the arrow keys do nothing. |
| [forms.html](https://github.com/arronei/HTML-Additions/blob/main/toggle-button/tests/forms.html) | A pressed button with a name is in the form data and in a real submission, in tree order. A button with no type isn't a submit button in any way. `toggle` on a submit or reset button does nothing. A reset restores the state from before the first activation, for a whole group with mixed buttons in any order, and what counts as an activation. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/toggle-button/tests/accessibility.html) | The role and name are a button's in every state; the three states have different styles, which follow the state, don't reach other buttons, and give way to the page's own. The first of these is [stricter than the spec](REQUIREMENTS.md#changes-to-existing-subtests-needs-owner-approval), which asks only for a different look. |
| [reftests/pressed.html](https://github.com/arronei/HTML-Additions/blob/main/toggle-button/tests/reftests/pressed.html), [mixed.html](https://github.com/arronei/HTML-Additions/blob/main/toggle-button/tests/reftests/mixed.html), [mixed-pressed.html](https://github.com/arronei/HTML-Additions/blob/main/toggle-button/tests/reftests/mixed-pressed.html), and [disabled-pressed.html](https://github.com/arronei/HTML-Additions/blob/main/toggle-button/tests/reftests/disabled-pressed.html), [disabled-mixed.html](https://github.com/arronei/HTML-Additions/blob/main/toggle-button/tests/reftests/disabled-mixed.html), [disabled-mixed-pressed.html](https://github.com/arronei/HTML-Additions/blob/main/toggle-button/tests/reftests/disabled-mixed-pressed.html) | The three states are drawn differently, also on disabled buttons, however the browser does it. Each page must not look like its reference. |

## Expected failures with the polyfill

88 of the 110 subtests pass with the polyfill. The other 22 are in
[expected-failures.json](../polyfill/expected-failures.json), and [REQUIREMENTS.md](REQUIREMENTS.md#expected-failures-with-the-polyfill)
gives the reason for each.

| Kind | Subtests | What fails |
| --- | --- | --- |
| Limit of script (impossible in JavaScript) | 1 | The events can't be trusted (toggle.html). |
| Polyfill gap (possible, not done) | 18 | A button without a `type` is still a submit button to the browser (8, in forms.html and toggle.html); clicks that never reach the polyfill's listener on `window`, or are canceled after it (4, toggle.html); groups that change late, unseen, or outside the document (5, groups.html); the order of the form data (1, forms.html). |
| Polyfill bug (wrong) | 3 | A `click` event that is not a `MouseEvent` toggles the button, and a button that a `click` listener removed fires events (toggle.html); a reset goes in tree order, which can lose a mixed state (forms.html). |

## Manual tests

`testdriver.js` can read an element's role and name but not its pressed state, and can't turn on forced colors. In a browser
without the feature, each step fails at once with its buttons disabled.

| Test | What to check |
| --- | --- |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/toggle-button/tests/manual/assistive-technology-manual.html) | With a screen reader or the accessibility inspector: each state, a change of state, an author's `aria-pressed`, a group, and a submit button with `toggle`. |
| [manual/appearance-manual.html](https://github.com/arronei/HTML-Additions/blob/main/toggle-button/tests/manual/appearance-manual.html) | The states can be told apart, also in forced colors mode, and the look follows the state. |
