# Matchvalue attribute: tests

Conformance tests for the [Matchvalue attribute spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it.

| Test | What it checks |
| --- | --- |
| [form-submission.html](https://github.com/arronei/HTML-Additions/blob/main/matchvalue-attribute/tests/form-submission.html) | A mismatch blocks `requestSubmit()`, even when the matching control is empty. Two empty controls submit, `novalidate` skips the check, and a matching control without a name isn't submitted. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/matchvalue-attribute/tests/idl.html) | `matchValue` reflects its content attribute. `matchValueElement` returns the first element with the ID, can be set to an element, and returns null for an element in another tree. `ValidityState` has `valueMismatch`. |
| [live-updates.html](https://github.com/arronei/HTML-Additions/blob/main/matchvalue-attribute/tests/live-updates.html) | Validity and `:valid`, `:invalid`, and `:user-invalid` follow typing in either field, `value` from script, changed IDs and `matchvalue` attributes, inserted, removed, and retyped controls, and form reset. Uses `testdriver.js` to type. |
| [validity.html](https://github.com/arronei/HTML-Additions/blob/main/matchvalue-attribute/tests/validity.html) | `valueMismatch`, `valid`, and `validationMessage` for equal and different values, empty ones included; exact, sanitized comparison; the six types it applies to and some it doesn't; no matched control; custom errors and other constraints; `checkValidity()` and barred controls; mutual matching; `matchValueElement` outside the form. |
