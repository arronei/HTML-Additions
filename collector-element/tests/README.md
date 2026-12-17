# Collector element: tests

Conformance tests for the [Collector element spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it.

`labels.html` and `pseudo-classes.html` use [testdriver.js](https://web-platform-tests.org/writing-tests/testdriver.html) to send
trusted input or read the accessibility tree.

`resources/` has helpers and data that the tests share.

| Test | What it checks |
| --- | --- |
| [disabled.html](https://github.com/arronei/HTML-Additions/blob/main/collector-element/tests/disabled.html) | A disabled collector, or one in a disabled fieldset and not in its first legend, disables the controls inside it. |
| [form-submission.html](https://github.com/arronei/HTML-Additions/blob/main/collector-element/tests/form-submission.html) | A collector submits its value where it is in tree order, and its collected controls submit nothing, not even a `dirname` entry. Covers empty, partial, disabled, unnamed, datalist, and `form`-associated collectors, and the `formdata` event. |
| [interface.html](https://github.com/arronei/HTML-Additions/blob/main/collector-element/tests/interface.html) | `<collector>` elements are `HTMLCollectorElement`s as soon as they're parsed, can't be constructed directly, reflect their attributes, and are listed, labelable form-associated elements with the constraint validation API. |
| [labels.html](https://github.com/arronei/HTML-Additions/blob/main/collector-element/tests/labels.html) | Clicking a collector's label focuses its first enabled, focusable collected control, and the collector is a group named by its label. |
| [pseudo-classes.html](https://github.com/arronei/HTML-Additions/blob/main/collector-element/tests/pseudo-classes.html) | `:required`, `:optional`, `:valid`, `:invalid`, `:enabled`, `:disabled`, and `:user-invalid` match collectors. |
| [validation.html](https://github.com/arronei/HTML-Additions/blob/main/collector-element/tests/validation.html) | Missing and partly filled collectors, the rollup of their controls' validity, custom errors, `validationMessage`, which collectors are barred from validation, form validation, and the problem control that `reportValidity()` focuses. |
| [value.html](https://github.com/arronei/HTML-Additions/blob/main/collector-element/tests/value.html) | Each row of the spec's formatter tables, a formatter that names no control, values without a formatter, which controls are collectable and collected, selects, disabled controls, nested collectors, form owners, and shadow trees. |
