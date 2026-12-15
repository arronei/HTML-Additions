# JSON templates: tests

Conformance tests for the [JSON templates spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it.

`resources/` has helpers and data that the tests share.

| Test | What it checks |
| --- | --- |
| [binding.html](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/binding.html) | Values become text content, objects set attributes and content, and every element with a matching `key` receives its value. Event handler attributes, `srcdoc`, `javascript:` URLs, and scripts never do. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/idl.html) | `json` reflects its content attribute as a URL, on `HTMLTemplateElement` only. `template` and `key` reflect on HTML elements, and `templateElement` returns or sets the referenced element. |
| [loading.html](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/loading.html) | When `load` and `error` fire, that a template loads its data once however many hosts render it, loading again when it's connected or `json` changes, and how the data becomes a list. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/rendering.html) | The introduction's example, where hosts can be, rendering again when `template` or an `id` changes, a template that contains its own host, nested hosts, shadow trees, and custom elements in the copies. |
