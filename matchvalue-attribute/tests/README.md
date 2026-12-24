# Matchvalue attribute: tests

Conformance tests for the [Matchvalue attribute spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and
  what is still manual or untestable.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature.
  They are deliberate no-regression guards. Every other subtest fails without the feature, so a pass means the
  browser does what the spec says. If another subtest passes in a browser without the feature, that subtest is broken:
  `node tools/run-tests.mjs --baseline matchvalue-attribute`, in a stock Chrome, fails and names it ("passes without
  the feature").
- A file named `.optional.html` tests behavior the spec allows but doesn't require. A browser can fail it and conform.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature, each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the feature mustn't change, and a loud PASSES WITHOUT THE FEATURE if a check is broken), and a check by eye with a reference where it can't (the browser's message and whether it names the first field, `:user-invalid` styling, typing a name to confirm, screen readers, password managers). Checks by eye are disabled, reading NOT SUPPORTED, where the feature isn't there. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how. Select a
test to read it. Each assertion message says what the spec expects and which section says so. They share
[resources/helpers.js](https://github.com/arronei/HTML-Additions/blob/main/matchvalue-attribute/tests/resources/helpers.js).
Its `assert_mismatch()` requires `valueMismatch` to be exactly true, and its `assert_no_mismatch()` exactly false, so
a browser without the flag fails both; every subtest that checks that something has no effect first shows that the
feature is active.

| Test | What it checks |
| --- | --- |
| [validity.html](https://github.com/arronei/HTML-Additions/blob/main/matchvalue-attribute/tests/validity.html) | `valueMismatch`, `valid`, and `validationMessage` for equal and different values, empty ones included; the exact, code-unit comparison after each control's own sanitization, of the current values, with no comparison by type (email, URL, tel); the six types it applies to (with no, invalid, or any-case `type`) and every type it doesn't; no matched control for a missing ID, the element itself, or an element that isn't matchable; only the matching control suffers; custom errors and the default message; other constraints; `checkValidity()`, `reportValidity()`, and barred controls; disabled and read-only matched controls, compared with their current value at every moment; the message is never empty and, when the matched control has no accessible name, has no name in it (not its ID or `name` attribute, and not a label that was removed); chains and shared matched controls; controls in different forms; `valueMismatch` on other elements; a live `ValidityState`. |
| [live-updates.html](https://github.com/arronei/HTML-Additions/blob/main/matchvalue-attribute/tests/live-updates.html) | `:valid`, `:invalid`, `:user-invalid`, and the form's and fieldset's style follow, at once, both as `matches()` and as the style the page's rules apply (`getComputedStyle()`, so stale style is caught), typing in either field, `value` and `setRangeText()` from script, `value` attributes, IDs, `matchvalue` and `matchValueElement`, `type`, inserted and removed controls, shadow trees, the parser, and form reset; and, for each of those causes, by the next frame (two for a reset) without anything reading validity. Uses `testdriver.js` to type. |
| [trees.html](https://github.com/arronei/HTML-Additions/blob/main/matchvalue-attribute/tests/trees.html) | The matched control is found by exact ID (never by name), the first in tree order (even before one in the matching control's form), only if that first one is matchable, only in the matching control's own tree (shadow roots, disconnected trees); `matchValueElement` can name a control in a shadow-including ancestor's tree, but not elsewhere, and counts again when it is put back. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/matchvalue-attribute/tests/idl.html) | `matchValue` reflects its content attribute as a DOMString. `matchValueElement` returns the first element with the ID, even one that can't be the matched control, can be set to an element or null (anything else throws), is forgotten when the content attribute is set or removed, and returns null for an element in another tree. Both setters run custom element reactions. `ValidityState` has a read-only boolean `valueMismatch`, and no other interface gains the members. |
| [form-submission.html](https://github.com/arronei/HTML-Additions/blob/main/matchvalue-attribute/tests/form-submission.html) | A mismatch blocks `requestSubmit()` and a submit button, even when the matching control is empty or the matched control is outside the form, and fires `invalid` at the matching control. Two empty controls submit, `required` on the first of two email fields makes both required in effect, `novalidate` and `formnovalidate` skip the check, and a matching control submits its own value only if it has a name. The type-to-confirm example: with a read-only or disabled first field, the button submits only once its value is typed exactly. |
| [validation-message.optional.html](https://github.com/arronei/HTML-Additions/blob/main/matchvalue-attribute/tests/validation-message.optional.html) | Optional behavior: the mismatch message names the matched control from its label, names the current one after `matchvalue` changes, and follows a change of the label. The spec allows this and doesn't require it, so a browser that fails this file still conforms. |
| [no-filling.html](https://github.com/arronei/HTML-Additions/blob/main/matchvalue-attribute/tests/no-filling.html) | Typing in, setting, or resetting the matched control never fills the matching control. Uses `testdriver.js` to type. |

## Manual tests

Some requirements have no web-exposed API. These pages are in WPT's manual test format: open them in the browser and
press Pass or Fail for each step. The test runner doesn't run them. Each step first checks by script that its
confirmation field is suffering from a value mismatch; where it isn't, as in a browser without the feature (where
"nothing is reported" or "the field stays empty" would look right), the step fails at once and its buttons are
disabled.

| Test | What it checks |
| --- | --- |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/matchvalue-attribute/tests/manual/assistive-technology-manual.html) | With a screen reader or the accessibility inspector: the matching control is exposed as invalid, and only it, and submitting shows and announces the browser's message, which may name the first field. |
| [manual/autofill-manual.html](https://github.com/arronei/HTML-Additions/blob/main/matchvalue-attribute/tests/manual/autofill-manual.html) | With the browser's password manager: a generated password fills the confirmation field with the same password or not at all, and what the user types is never filled into it. |

## With the polyfill

`node tools/run-tests.mjs --polyfill matchvalue-attribute` runs these tests against the polyfill. The subtests in
[expected-failures.json](../polyfill/expected-failures.json) fail for two reasons. Some are real limits of a script: it
sees attribute and tree changes only through a `MutationObserver`, a microtask later, so `:invalid` isn't right at once
after an ID, `type`, `matchvalue`, or `value` attribute change, or an inserted or removed control. The others are gaps
in this polyfill that a script could close: forgetting the element set through `matchValueElement` when the attribute
is set to `""` (a `MutationObserver` does see that), updating before `reset()` returns and after `setRangeText()` (both
can be wrapped), and, in part, watching shadow roots. The three subtests of validation-message.optional.html fail too:
the polyfill's message never names the matched control, which the spec allows (a polyfill gap in optional behavior). [REQUIREMENTS.md](REQUIREMENTS.md#polyfill-limits-and-gaps-found-by-the-new-subtests)
lists which is which.
