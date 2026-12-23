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
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature, each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the feature mustn't change, and a loud PASSES WITHOUT THE FEATURE if a check is broken), and a check by eye with a reference where it can't (what the field shows with and without a transformation, screen readers, form history, autofill, the console warning). Checks by eye are disabled, reading NOT SUPPORTED, where the feature isn't there. Its forms submit into a frame that shows what the server received. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it. Each assertion message says what the spec expects and which section says so. They share
[resources/helpers.js](https://github.com/arronei/HTML-Additions/blob/main/formatter-attribute/tests/resources/helpers.js).
Every subtest that checks that something isn't formatted, or is unchanged, first shows in the same subtest that a
formatter is applied (`assert_formatted()`, a template-parsing case's `[{value}]` precondition, or a custom element
that opted in and is formatted), so it fails in a browser without the feature.

| Test | What it checks |
| --- | --- |
| [form-submission.html](https://github.com/arronei/HTML-Additions/blob/main/formatter-attribute/tests/form-submission.html) | Each input type whose value mode is "value" (with no, an invalid, or any-case `type`), a hidden input, a `textarea`, each selected option of a select, and a form-associated custom element whose class has `static formattable` (read once, by `customElements.define()`, only for a form-associated class, and converted to a boolean; only a string submission value, never a file or a list of entries) is formatted when submitted, using the current, sanitized value and the type at that moment. A `textarea` is formatted once, with the line breaks of `wrap=hard`, and transformations apply on every kind of control. Other input types (file inputs, and the encoding name of a `_charset_` input), buttons, custom elements that haven't opted in, empty values (checked per option), and `dirname` entries (whose direction comes from the plain value) aren't. Also covers white-space values, option values, only the select's own formatter, shared names and submitters, the `form` attribute, the `formdata` event and entries it adds, readonly inputs, and real submissions with `requestSubmit()` (also with a submit input or button as the submitter) and `form.submit()` (GET into an iframe, read back from the query), and a POST in `multipart/form-data` (read back through a service worker, resources/echo-worker.js, that stands in for the server). The spec's custom element, coupon, and hidden input and textarea examples are submitted for real. |
| [form-submission.https.html](https://github.com/arronei/HTML-Additions/blob/main/formatter-attribute/tests/form-submission.https.html) | A real POST with `multipart/form-data` sends the formatted values. In an `.https` file because it reads the request through a service worker. |
| [template-parsing.html](https://github.com/arronei/HTML-Additions/blob/main/formatter-attribute/tests/template-parsing.html) | Templates parse as the spec says: placeholders, doubled braces, unmatched braces, and unknown placeholders (exact identifiers). Transformations: `upper` and `lower` (whatever the control's language), `trim` (ASCII white space only), and `pad` with its arguments (code points, added at the start, never shortening), applied in the order written, each placeholder with its own; anything else after a colon, or a malformed `pad`, makes the whole placeholder unknown; emptiness is decided before they run; they change only the submitted value. Only doubled braces are special (a backslash is literal text). The value is never parsed as a template and has no replacement patterns, an empty `formatter` attribute leaves it unchanged, a white-space one doesn't, the result is a scalar value string, and markup in a template is plain text that runs no script and fetches nothing. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/formatter-attribute/tests/idl.html) | `formattedValue` is read-only on the three interfaces and returns what the control would submit: the formatted value, an empty string for a blank field, the first selected option's for a select (also when that option is disabled), and an empty string on input types the attribute doesn't apply to. It is the same string as the control's `FormData` entry for every kind of control (for a `textarea` with `wrap=hard` too), also for a control that is disabled or has no name, and reading it fires no `formdata` event and changes nothing. A custom element that opted in has neither property. `formatter` reflects its content attribute as a DOMString on `HTMLInputElement`, `HTMLSelectElement`, and `HTMLTextAreaElement`, including on input types it doesn't apply to; its setter runs custom element reactions; its getter and setter, and the `formattedValue` getter, throw a `TypeError` on an object that isn't an element of their interface, including the other two kinds of element (Web IDL brand checks); the spec's feature detection works; and no other interface gains it. |
| [other-features.html](https://github.com/arronei/HTML-Additions/blob/main/formatter-attribute/tests/other-features.html) | Constructing the entry list, or submitting, doesn't change the control, and formatting never accumulates. Every constraint (`pattern`, `min`, `max`, `step`, types, `required`, and, with typing through `testdriver.js`, `minlength` and `maxlength`) checks the plain value, whichever way the formatted value would change the result. The amount example; the preview and coupon examples, typed through `testdriver.js`. Going back to a submitted form puts back the plain values, in a frame that loads [resources/restore-form.html](https://github.com/arronei/HTML-Additions/blob/main/formatter-attribute/tests/resources/restore-form.html). The attribute has no rendering: computed style and size are the same with and without it. |

## Not tested by script

- The console warning for an unknown placeholder. Script can't read the developer console, so a manual page below
  checks it. The [polyfill's own tests](../polyfill/test.html) check the polyfill's warning.
- Form history and autofill. Script can't read what the browser remembers, so a manual page below checks them.
  Putting a form back when the user returns to the page is checked by script, in other-features.html.
- Password managers. Nothing here checks what they remember.
- A `pad` length that a browser can't support. The spec lets a browser treat it as an unknown placeholder and gives no
  number, so no test uses a length above 12.

## Manual tests

Some requirements have no web-exposed API. These pages are in WPT's manual test format: open them in the browser and
press Pass or Fail for each step. The test runner doesn't run them. When the page loads, each step checks by script
that its form submits the formatted value; where it doesn't, as in a browser without the feature (where a field that
shows the plain value would look right), the step fails at once and its buttons are disabled.

| Test | What it checks |
| --- | --- |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/formatter-attribute/tests/manual/assistive-technology-manual.html) | With a screen reader or the accessibility inspector: a text field and a select expose and show the plain value, never the formatted one, and a field with `{value:trim:upper}` exposes and shows the letters the user typed. |
| [manual/autofill-manual.html](https://github.com/arronei/HTML-Additions/blob/main/formatter-attribute/tests/manual/autofill-manual.html) | With a saved address: autofill fills the plain value, and the form submits it formatted once. After a submission and a reload: form history offers what was typed, not what was sent. |
| [manual/console-warning-manual.html](https://github.com/arronei/HTML-Additions/blob/main/formatter-attribute/tests/manual/console-warning-manual.html) | With the developer tools' console open: an unknown placeholder is reported once, with the element and the placeholder's text, however often the value is formatted, and again after the attribute's value changes. |

## With the polyfill

`node tools/run-tests.mjs --polyfill formatter-attribute` runs these tests against the polyfill: 237 of the 240
subtests pass. The three in [expected-failures.json](../polyfill/expected-failures.json) fail for the reasons the
[polyfill README](../polyfill/README.md#where-the-polyfill-differs-from-the-spec) gives. No subtest is left out
because the polyfill fails it.

| Expected failure | Kind | Why |
| --- | --- | --- |
| idl.html: "textarea.formattedValue has the line breaks that wrap=hard adds, as the submitted value does" | Limit of script | Script can't read a `textarea`'s value with the line breaks that `wrap="hard"` adds without constructing the form's entry list, which fires a `formdata` event. The submitted value is right. |
| form-submission.html: "a submitter that shares its name with a formatted control is not formatted" | Polyfill gap | The polyfill can't tell a submitter from a formatted control with the same name in `new FormData(form, submitter)`. It could wrap the `FormData` constructor. Real submissions are right. |
| form-submission.html: "a hidden input named _charset_ with a value attribute never submits a formatted encoding name" | Polyfill bug | For a hidden input named `_charset_` that has a `value` attribute, the browser still submits the encoding's name, and the polyfill formats it: `_charset_=(UTF-8)`. |
