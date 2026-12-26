# JSON templates: tests

Conformance tests for the [JSON templates spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is
  still manual or untestable, and the ways data can still run script.
- [baseline-passes.json](baseline-passes.json) is empty: no subtest passes in a browser without the feature. If one does,
  that subtest is broken: `node tools/run-tests.mjs --baseline json-templates`, in a stock Chrome, fails and names it
  ("passes without the feature").
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature, each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the feature mustn't change), and a check by eye where it can't. It never loads the polyfill. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how. Select a
test to read it.

[resources/](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/resources/) has the data and helpers that the tests share. In [fixture.js](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/resources/fixture.js),
`assert_json_templates_supported()` is the precondition of every subtest, and `control_template_loads()` shows that
templates still load before a subtest says that something did not.

The files named `.https` use a service worker ([resources/sw/](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/resources/sw/)), which needs a secure context. The worker
stands in for the server: it logs every request, answers with the status and body a test asks for, and holds a response
back until the test releases it.

| Test | What it checks |
| --- | --- |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/accessibility.html) | With testdriver: rendered list items and cells have their usual roles, bound `alt`, `aria-label` and text name elements, and a `load` listener can clear `aria-busy`. |
| [binding-values.html](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/binding-values.html) | Every kind of value as text and as an attribute, numbers as JavaScript writes them, which names are valid, lowercasing, `xlink:href`, the order of properties, exact keys, names such as `constructor` and `__proto__`, nested templates, and the spec's two tables. |
| [binding.html](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/binding.html) | Values become text content, objects set content and the attributes that `bindattrs` lists, and every element with a matching `key` receives its value. Attributes that aren't listed are neither set nor removed. Event handler attributes, `srcdoc`, `javascript:` URLs, `bindattrs` itself, and scripts are never bound, even when listed. |
| [csp-headers.html](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/csp-headers.html) | Policies from a header: the nonce is needed, stays hidden and still counts, and a report-only policy blocks nothing. |
| [csp-policies.html](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/csp-policies.html) | Which policies ask a template for a nonce, over 15 combinations of directives, nonces and policies. A template that lacks it, or that may have taken it from another tag, makes no request. Scripts in the copies need it too, also under `'strict-dynamic'`, and so do those of an injected template that takes the author's ID. `default-src` governs the request without `connect-src`, and bound image and frame URLs answer to `img-src` and `frame-src`. |
| [csp.html](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/csp.html) | Under a policy with a nonce, only a template with that nonce loads data. `connect-src` governs the request, and a bound `style` attribute is blocked as an inline style. |
| [data-and-reload.html](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/data-and-reload.html) | `data` with lists and objects, copied through JSON, and what throws; `reload()`; when the data becomes null, and when it stays; hosts in a tree that isn't connected; an empty list. |
| [idl-details.html](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/idl-details.html) | Where the attributes are, custom element reactions, also when `data` is set, `json` as a `USVString` in the element's own document, `bindAttrs` as a `DOMTokenList`, and `templateElement`'s rules. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/idl.html) | `json` reflects its content attribute as a URL, on `HTMLTemplateElement` only. `template`, `templateKey`, and `bindAttrs` reflect on HTML elements, and `templateElement` returns or sets the referenced element. |
| [in-flight.https.html](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/in-flight.https.html) | With responses held back by a service worker: the fallback stays and the window's `load` event doesn't wait; changing or removing `json`, removing the template, `reload()`, and setting `data` each abort the fetch, and a value that throws doesn't. |
| [interactions.html](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/interactions.html) | The spec's examples, templates in tables and selects, form controls, custom elements in the copies, hosts in copies, and copied IDs. |
| [loading-details.html](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/loading-details.html) | The events, response types, UTF-8, what isn't JSON, JSON that is neither a list nor an object, a list with no objects in it, an empty `json`, setting `json` again, nested templates, and templates in a page's markup. |
| [loading.html](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/loading.html) | When `load` and `error` fire, that a template loads its data once however many hosts render it, loading again when it's connected or `json` changes, and how the data becomes a list. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/rendering.html) | The introduction's example, where hosts can be, rendering again when `template` or an `id` changes, a template that contains its own host, nested hosts, shadow trees, and custom elements in the copies. |
| [request.https.html](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/request.https.html) | What the service worker sees: one CORS GET with same-origin credentials and the destination `json`, and when another is sent. Statuses, a body that breaks off, other origins, the page's encoding and base URL. |
| [security.html](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/security.html) | Data can't add behavior, whether loaded or set by script: `javascript:` URLs in 14 places and 12 spellings, every event handler the browser knows, `srcdoc`, `nonce`, `is`, `base`, `http-equiv`, SVG animation, scripts, markup in strings, and `bindattrs` itself. A `data:` URL in a frame can't reach the page. |
| [shadow-and-documents.html](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/shadow-and-documents.html) | Hosts and templates in shadow trees, the order in which they render, a template that would contain itself through a shadow tree, copies in another document, documents that load nothing, and names in an XML document. |
| [template-for.html](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/template-for.html) | A template with both `for` and `json`: one that the parser puts at a marker loads nothing; otherwise `json` works and `for` does nothing. The first subtest is optional: it needs a browser with `<template for>`. |
| [when-to-render.html](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/when-to-render.html) | Rendering from a task when a host connects or its `template` or the template's `id` changes, that a host which shows the data already doesn't render again, one mutation for each rendering, tree order, exact copies, and templates that contain each other. |

## Manual test

| Test | What it checks |
| --- | --- |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/json-templates/tests/manual/assistive-technology-manual.html) | With a screen reader: rendered rows are read as rows of the table, the fallback is read when the data can't be loaded, rendering is not announced on its own, and inside an `aria-live` region it is. Script checks each step's host first, and the Pass and Fail buttons stay disabled in a browser without the feature. |

## With the polyfill

`node tools/run-tests.mjs --polyfill json-templates` runs these tests against the polyfill: 252 of 262 pass. The 10
subtests in [expected-failures.json](../polyfill/expected-failures.json) are expected to fail. Each is labelled in
[REQUIREMENTS.md](REQUIREMENTS.md#polyfill-expected-failures) and the
[polyfill README](../polyfill/#where-the-polyfill-differs-from-the-spec):

- **Limit of script** (impossible in JavaScript), 3: trusted events, a tag that had an attribute twice, and which nonce
  the browser accepts on a script.
- **Polyfill gap** (possible, not done), 7: policies that differ from the nonce on the polyfill's script tag (2),
  templates and hosts that are inside shadow trees from the start, the request's destination, indexes in `bindAttrs`, an
  emptied `template` attribute, and data that becomes null at once.
