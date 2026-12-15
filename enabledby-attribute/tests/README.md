# Enabledby attribute: tests

Conformance tests for the [Enabledby attribute spec](../spec/), for browsers that implement it. They test the spec, not
the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/enabledby-attribute/tests/idl.html) | `enabledBy` reflects its content attribute, and `enabledByElement` reflects it as an element. |
| [conditions.html](https://github.com/arronei/HTML-Additions/blob/main/enabledby-attribute/tests/conditions.html) | When an element is dormant: checkboxes, radio buttons, options, and values; missing IDs and other elements; disabled controlling elements; nesting and cycles; and changes to attributes, IDs, the tree, and form reset. |
| [forms.html](https://github.com/arronei/HTML-Additions/blob/main/enabledby-attribute/tests/forms.html) | Dormant form controls are disabled without the `disabled` attribute, aren't submitted or validated, and keep their values; `hidden` and `disabled` still apply; the user agent style sheet hides dormant elements, and author rules can show them. |
| [focus.html](https://github.com/arronei/HTML-Additions/blob/main/enabledby-attribute/tests/focus.html) | Focus moves from a field that becomes dormant to the nearest controlling element that can take it, or follows the focus fixup rule. |
