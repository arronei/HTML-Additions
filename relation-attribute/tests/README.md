# Relation attribute: tests

Conformance tests for the [Relation attribute spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/relation-attribute/tests/idl.html) | `relation` reflects its content attribute, limited to only known values. |
| [mirror.html](https://github.com/arronei/HTML-Additions/blob/main/relation-attribute/tests/mirror.html) | Mirrored checkboxes change together within their group, the clicked one fires `input` and `change` and then the others do, and a canceled click changes nothing. |
| [parent.html](https://github.com/arronei/HTML-Additions/blob/main/relation-attribute/tests/parent.html) | A parent checkbox shows and sets its children's state at once, through clicks, `checked`, form reset, and controls joining or leaving its group. A click fires `input` and `change` at the clicked checkbox and then at every other checkbox whose checkedness it changed. A parent skips disabled children, whether disabled themselves or by a fieldset: it doesn't change or count them, it is updated when one becomes disabled or enabled, and a group with only disabled children still shows its state. Also covers how groups are formed, a disabled parent, and submission. |
