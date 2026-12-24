# Collector element: tests

Conformance tests for the [Collector element spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and
  what is still manual or untestable.
- [baseline-passes.json](baseline-passes.json) lists the subtests that pass in a browser without the feature on
  purpose, as no-regression guards. It is empty: every subtest fails without the feature, so a pass means the browser
  does what the spec says. If a subtest passes in a browser without the feature, that subtest is broken:
  `node tools/run-tests.mjs --baseline collector-element`, in a stock Chrome, fails and names it ("passes without
  the feature").
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the element, each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the feature mustn't change, and a loud PASSES WITHOUT THE FEATURE if a check is broken), and a check by eye with a reference where it can't (the validation message, the console warning, the error style as you type, a screen reader, and linked editing). |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how. Select a
test to read it. Each assertion message says what the spec expects and which section says so. The tests that say so
use [testdriver.js](https://web-platform-tests.org/writing-tests/testdriver.html) to type, click, and press keys as a
user does, or to read the accessibility tree.

Every subtest that checks that something is *not* collected, not submitted, or unchanged first shows, in the same
subtest, that a collector is working (`assert_collector_supported()`, `assert_is_collector()`, or an assertion on the
collector's value or validity), so it fails in a browser without the element.

`resources/` has helpers and data that the tests share:
[fixture.js](https://github.com/arronei/HTML-Additions/blob/main/collector-element/tests/resources/fixture.js).

| Test | What it checks |
| --- | --- |
| [collected-controls.html](https://github.com/arronei/HTML-Additions/blob/main/collector-element/tests/collected-controls.html) | Which controls are collectable (every input type, `select` with and without `multiple`, and what is never collectable: textareas, buttons, outputs, custom elements), which candidate controls are collected with and without a formatter (names matched exactly, by the `name` attribute only; the first control with a name; form owners; nested collectors; shadow trees), each control's collected value, and that all of it follows the DOM as controls are added, moved, renamed, and change type. |
| [disabled.html](https://github.com/arronei/HTML-Additions/blob/main/collector-element/tests/disabled.html) | A disabled collector, or one in a disabled fieldset and not in its first legend, disables every kind of form control inside it, with no legend exception of its own; the controls can't be focused or clicked; and the collector's value is the empty string until it is enabled again. Uses `testdriver.js`. |
| [events.html](https://github.com/arronei/HTML-Additions/blob/main/collector-element/tests/events.html) | The collector fires no `input` or `change` event of its own; the events of its pieces bubble through it, and its value is current in a listener. Uses `testdriver.js`. |
| [examples.html](https://github.com/arronei/HTML-Additions/blob/main/collector-element/tests/examples.html) | Each example in the spec, as written: the introduction's phone number with a real submission, the unmatched placeholder, the country code, the one-time code, the IDL example, the custom message, and the date of birth. |
| [form-submission.html](https://github.com/arronei/HTML-Additions/blob/main/collector-element/tests/form-submission.html) | A collector submits its value where it is in tree order, and its collected controls submit nothing, not even a `dirname` entry. Covers empty, partial, disabled, unnamed, datalist, and `form`-associated collectors, the `formdata` event, `new FormData(form, submitter)`, real submissions (with and without `novalidate`, and `submit()`), and form reset. |
| [interface.html](https://github.com/arronei/HTML-Additions/blob/main/collector-element/tests/interface.html) | `<collector>` elements are `HTMLCollectorElement`s as soon as they're parsed or created, can't be constructed directly, have every member of the IDL, reflect their attributes, have a read-only `type` and `value`, and are listed, labelable form-associated elements with the constraint validation API, reachable from `form.elements`. |
| [labels.html](https://github.com/arronei/HTML-Additions/blob/main/collector-element/tests/labels.html) | Clicking a collector's label, with the mouse or from script, focuses its first enabled, focusable collected control; a label that wraps a collector; and the collector is a group named by its label, `aria-label`, or `aria-labelledby`. Uses `testdriver.js`. |
| [linked.html](https://github.com/arronei/HTML-Additions/blob/main/collector-element/tests/linked.html) | `linked` reflects as a boolean. With it, typing moves through the collected controls, Backspace, Delete, and the arrow keys cross between them, and the group is the collected controls only, whatever `link` attributes they have; a control that isn't linkable is still collected. Without it, focus stays. Also the spec's linked example. Uses `testdriver.js`. Its four oldest `linked` subtests are also the test of requirement LF-14 of [Linked Form Controls](../../linked-form-controls/tests/REQUIREMENTS.md). |
| [linked-paste.https.html](https://github.com/arronei/HTML-Additions/blob/main/collector-element/tests/linked-paste.https.html) | A number pasted into a linked collector is spread across its pieces, digits only when every piece is numeric; without `linked` it stays where it was pasted. In an `.https` file because it writes to the clipboard, which needs a secure context. Uses `testdriver.js`. |
| [pseudo-classes.html](https://github.com/arronei/HTML-Additions/blob/main/collector-element/tests/pseudo-classes.html) | `:required`, `:optional`, `:valid`, `:invalid`, `:enabled`, `:disabled`, `:user-valid`, and `:user-invalid` match collectors; the user-validity rule as the user types, moves between the pieces, leaves, and comes back; forms and fieldsets follow their collector; and the spec's styling example. Uses `testdriver.js`. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/collector-element/tests/rendering.html) | A collector has no default styles in any state, and the parser treats it as an ordinary element. |
| [validation.html](https://github.com/arronei/HTML-Additions/blob/main/collector-element/tests/validation.html) | Missing and partly filled collectors (the introduction's table, typed), the rollup of each validity flag from the pieces, custom errors, `validationMessage` and which message comes first, which collectors are barred from validation, form validation and the `invalid` event, real submission attempts, and the problem control that gets focus. Uses `testdriver.js`. |
| [value.html](https://github.com/arronei/HTML-Additions/blob/main/collector-element/tests/value.html) | Each row of the spec's formatter tables, lenient parsing of every malformed template, a formatter that names no control, a placeholder that matches no control, a piece with its own `formatter`, values without a formatter, the order of the value, and that a formatter and a piece's value are plain text. |

## Not tested by script

- The console warning for an unmatched placeholder. Script can't read the developer console, so a manual page below
  checks it. The [polyfill's own tests](../polyfill/test.html) check the polyfill's warning.
- The validation message as the user sees it. Script can read `validationMessage` and where focus goes, and the tests
  do; the bubble, and where it is shown, is the browser's own UI. A manual page checks it.
- What assistive technology announces. `labels.html` reads the computed role and name; the required and invalid
  states, and the announcement, need a person. A manual page checks them.
- Dropped and autofilled text in a linked collector, and the user's setting that turns automatic focus advancement
  off. No test-runner command can drag, autofill, or change the setting. A manual page checks them; pasting is
  automated in `linked-paste.https.html`.
- The authoring requirements (no collector inside a collector, a formatter with at least one placeholder, a name on
  each piece) are for a conformance checker. What a browser does when they are broken is tested.

## Manual tests

Some requirements have no web-exposed API. These pages are in WPT's manual test format: open them in the browser and
press Pass or Fail for each step. The test runner doesn't run them. When the page loads, each step checks by script
that its collector is an `HTMLCollectorElement` that combines its pieces, and that it is in the state the step is
about (for example, that it has bad input); where it isn't, as in a browser without the element (where a quiet
console, or the browser's usual message on one field, would look right), the step fails at once and its buttons are
disabled. They share [manual/manual.js](https://github.com/arronei/HTML-Additions/blob/main/collector-element/tests/manual/manual.js).

| Test | What it checks |
| --- | --- |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/collector-element/tests/manual/assistive-technology-manual.html) | With a screen reader: the collector is announced as a group with its label's name, as required, and as invalid once it matches `:user-invalid`; submitting gives one error for the whole value. |
| [manual/console-warning-manual.html](https://github.com/arronei/HTML-Additions/blob/main/collector-element/tests/manual/console-warning-manual.html) | With the developer tools' console open: an unmatched placeholder is reported with its identifier, at most once while nothing changes, once more after the formatter or the candidate controls change, and not at all once it matches. |
| [manual/linked-manual.html](https://github.com/arronei/HTML-Additions/blob/main/collector-element/tests/manual/linked-manual.html) | In a linked collector: dropped and autofilled text is spread across the pieces, and the user's setting that turns automatic focus advancement off applies. |
| [manual/validation-message-manual.html](https://github.com/arronei/HTML-Additions/blob/main/collector-element/tests/manual/validation-message-manual.html) | The message the browser shows: one, for the whole value, at the collector or its problem control, which gets focus; a custom message first; a piece's message when only a piece is invalid. |

## With the polyfill

`node tools/run-tests.mjs --polyfill collector-element` runs these tests against the polyfill: 156 of the 183
subtests pass. The 27 in [expected-failures.json](../polyfill/expected-failures.json) fail for the reasons the
[polyfill README](../polyfill/README.md#where-the-polyfill-differs-from-the-spec) gives. No subtest is left out
because the polyfill fails it. A **limit of script** is something script can't do; a **polyfill gap** is something
script could do and the polyfill doesn't yet; a **polyfill bug** is the polyfill doing the wrong thing. The labels
were checked by trying: a scratch copy of the polyfill with wrappers for the gaps below passes those subtests and
breaks no other.

| Expected failure | Kind | Why |
| --- | --- | --- |
| pseudo-classes.html: "the styling example: collector:user-invalid outlines the collector and shows the message after it", "styles that use :user-invalid and :user-valid follow focus moving into and out of the collector" | Limit of script | A selector in a style sheet can't be made to match an unknown element. The polyfill sets `data-invalid`, `data-user-invalid`, and `data-user-valid` for style sheets to use instead (difference 3). |
| validation.html: "each collected control keeps its own validity while the collector is invalid"; pseudo-classes.html: "a form and a fieldset are :invalid while their collector is" | Limit of script | The browser's form validation knows nothing of an unknown element, so the polyfill puts the collector's message on its problem control with `setCustomValidity()`, and that piece has a custom error of its own (difference 1). The second subtest stops earlier, at `matches(':invalid')` on the collector. |
| disabled.html: "a disabled collector disables the controls inside it" | Limit of script | Script can disable a control only with its `disabled` attribute, which the subtest checks is unchanged (difference 10). It stops earlier, at `matches(':disabled')` on the collector. |
| pseudo-classes.html: the other 9 subtests; disabled.html: "a collector in a disabled fieldset is disabled, unless it is in the fieldset's first legend", "only the first legend child of a disabled fieldset exempts a collector" | Polyfill gap | Each asks `matches()` whether a pseudo-class matches the collector. The polyfill could wrap `matches()`, `closest()`, and `querySelector()` to answer for collectors from the state it already keeps (difference 3). |
| validation.html: "a collector with no focusable piece has no problem control: nothing is focused, and it still blocks submission" | Polyfill gap | With no control to carry the message, the form's own validation passes. The polyfill already wraps the form's `checkValidity()`, `reportValidity()`, and `requestSubmit()`, and could answer false and cancel `submit` there (difference 2). |
| interface.html: "collector elements are HTMLCollectorElements" | Polyfill gap | A collector parsed from `innerHTML` is upgraded a microtask after it is inserted, not at once; the `innerHTML` setter could be wrapped. (A collector made by the page's own parser can't be upgraded before a script sees it; no subtest meets that limit.) (difference 6) |
| interface.html: "a collector is labelable"; labels.html: "a label that wraps a collector labels the collector, not its first piece" | Polyfill gap | `labels` is an array, not a `NodeList`, and a label's `control` is never the collector. The `control` and `labels` getters could be wrapped, and `querySelectorAll()` gives a real `NodeList` (difference 9). |
| interface.html: "a collector is a listed form-associated element", "a collector is reachable by name from its form, and is in fieldset.elements" | Polyfill gap | `form.elements` and `fieldset.elements` are the browser's lists, without the collector. Their getters could return a `Proxy` that adds the collectors (difference 13). |
| interface.html: "a collector element made by createElementNS() or cloneNode() is an HTMLCollectorElement; one in another namespace is not"; collected-controls.html: "a collector in a shadow tree collects the controls of its own tree, and not the slotted ones" | Polyfill gap | The polyfill wraps only `createElement()` and watches only the document. It could wrap `createElementNS()`, `cloneNode()`, and `attachShadow()` (difference 7). |
| disabled.html: "a disabled collector disables a form-associated custom element inside it" | Polyfill gap | The polyfill sets `disabled` on `input`, `select`, `textarea`, and `button` descendants only (difference 11). |
| collected-controls.html: "a form-associated custom element inside a collector is not collectable, and is submitted on its own" | Polyfill gap | A form that contains a form-associated custom element is left alone, so its collector submits nothing (difference 14). |
| disabled.html: "a disabled collector has no legend exception, and disables controls in a collector inside it" | Polyfill bug | A collector inside a disabled collector turns its own controls back on (difference 12). |
