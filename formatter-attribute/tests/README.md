# Formatter attribute: tests

Conformance tests for the [Formatter attribute spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it.

| Test | What it checks |
| --- | --- |
| [form-submission.html](https://github.com/arronei/HTML-Additions/blob/main/formatter-attribute/tests/form-submission.html) | Each input type whose value mode is "value", and each selected option of a select, is formatted when submitted. Other types, empty values, and `dirname` entries aren't. Also covers shared names, the `form` attribute, and the `formdata` event. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/formatter-attribute/tests/idl.html) | `formatter` reflects its content attribute on `HTMLInputElement` and `HTMLSelectElement`, including on input types it doesn't apply to. |
| [template-parsing.html](https://github.com/arronei/HTML-Additions/blob/main/formatter-attribute/tests/template-parsing.html) | Templates parse as the spec says: placeholders, doubled braces, unmatched braces, and unknown placeholders. The value is never parsed as a template, and an empty `formatter` attribute leaves it unchanged. |
