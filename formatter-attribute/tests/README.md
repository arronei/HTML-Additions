# Formatter attribute: tests

Conformance tests for the [Formatter attribute spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and
  what is still manual or untestable.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature.
  They are deliberate no-regression guards. Every other subtest fails without the feature, so a pass means the
  browser does what the spec says. If another subtest passes in a browser without the feature, that subtest is broken:
  `node tools/run-tests.mjs --baseline formatter-attribute`, in a stock Chrome, fails and names it ("passes without
  the feature").
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature, each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the feature mustn't change, and a loud PASSES WITHOUT THE FEATURE if a check is broken), and a check by eye with a reference where it can't (what the field shows, screen readers, autofill). Checks by eye are disabled, reading NOT SUPPORTED, where the feature isn't there. Its forms submit into a frame that shows what the server received. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it. Each assertion message says what the spec expects and which section says so. They share
[resources/helpers.js](https://github.com/arronei/HTML-Additions/blob/main/formatter-attribute/tests/resources/helpers.js).
Every subtest that checks that something isn't formatted, or is unchanged, first shows in the same subtest that a
formatter is applied (`assert_formatted()`, or a template-parsing case's `[{value}]` precondition), so it fails in a
browser without the feature.

| Test | What it checks |
| --- | --- |
| [form-submission.html](https://github.com/arronei/HTML-Additions/blob/main/formatter-attribute/tests/form-submission.html) | Each input type whose value mode is "value" (with no, an invalid, or any-case `type`), a hidden input, a `textarea`, each selected option of a select, and a form-associated custom element whose class has `static formattable = true` (read when it is defined; only a string submission value) is formatted when submitted, using the current, sanitized value and the type at that moment. Other input types (`_charset_` and file inputs too), buttons, custom elements that haven't opted in, empty values (checked per option), and `dirname` entries (whose direction comes from the plain value) aren't. Also covers white-space values, option values, only the select's own formatter, shared names and submitters, the `form` attribute, the `formdata` event and entries it adds, readonly inputs, and real submissions with `requestSubmit()` (also with a submit input or button as the submitter) and `form.submit()` (GET into an iframe, read back from the query), and a POST in `multipart/form-data` (read back through a service worker, resources/echo-worker.js, that stands in for the server). |
| [template-parsing.html](https://github.com/arronei/HTML-Additions/blob/main/formatter-attribute/tests/template-parsing.html) | Templates parse as the spec says: placeholders, doubled braces, unmatched braces, and unknown placeholders (exact identifiers). Transformations: `upper`, `lower`, `trim`, and `pad` with its arguments, applied in the order written, each placeholder with its own; anything else after the colon makes the placeholder unknown; emptiness is decided before they run; they change only the submitted value. Only doubled braces are special (a backslash is literal text). The value is never parsed as a template and has no replacement patterns, an empty `formatter` attribute leaves it unchanged, a white-space one doesn't, the result is a scalar value string, and markup in a template is plain text that runs no script and fetches nothing. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/formatter-attribute/tests/idl.html) | `formattedValue` is read-only on the three interfaces and returns what the control would submit: the formatted value, an empty string for a blank field, the first selected option's for a select, and an empty string on input types the attribute doesn't apply to. `formatter` reflects its content attribute as a DOMString on `HTMLInputElement`, `HTMLSelectElement`, and `HTMLTextAreaElement`, including on input types it doesn't apply to; its setter runs custom element reactions; its getter and setter throw a `TypeError` on an object that isn't an element of their interface (Web IDL brand checks); the spec's feature detection works; and no other interface gains it. |
| [other-features.html](https://github.com/arronei/HTML-Additions/blob/main/formatter-attribute/tests/other-features.html) | Constructing the entry list, or submitting, doesn't change the control, and formatting never accumulates. Every constraint (`pattern`, `min`, `max`, `step`, types, `required`, and, with typing through `testdriver.js`, `minlength` and `maxlength`) checks the plain value, whichever way the formatted value would change the result. The amount example. |

## Not tested

- The console warning for an unknown placeholder. Script can't read the developer console, so nothing here checks
  it. The [polyfill's own tests](../polyfill/test.html) check the polyfill's warning.
- Form history, and restoring a form when the user goes back, keep the plain value. The autofill manual test below
  covers autofill only.

## Manual tests

Some requirements have no web-exposed API. These pages are in WPT's manual test format: open them in the browser and
press Pass or Fail for each step. The test runner doesn't run them. When the page loads, each step checks by script
that its form submits the formatted value; where it doesn't, as in a browser without the feature (where a field that
shows the plain value would look right), the step fails at once and its buttons are disabled.

| Test | What it checks |
| --- | --- |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/formatter-attribute/tests/manual/assistive-technology-manual.html) | With a screen reader or the accessibility inspector: a text field and a select expose and show the plain value, never the formatted one. |
| [manual/autofill-manual.html](https://github.com/arronei/HTML-Additions/blob/main/formatter-attribute/tests/manual/autofill-manual.html) | With a saved address: autofill fills the plain value, and the form submits it formatted once. |

## With the polyfill

`node tools/run-tests.mjs --polyfill formatter-attribute` runs these tests against the polyfill. The one subtest in
[expected-failures.json](../polyfill/expected-failures.json) fails for the reason the
[polyfill README](../polyfill/README.md#where-the-polyfill-differs-from-the-spec) gives: the polyfill can't tell a
submitter from a formatted control with the same name in `new FormData(form, submitter)` (a limitation of this
polyfill: it could wrap the `FormData` constructor).
