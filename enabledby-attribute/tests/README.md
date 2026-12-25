# Enabledby attribute: tests

Conformance tests for the [Enabledby attribute spec](../spec/), for browsers that implement it. They test the spec, not
the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and
  what is still manual or untestable.
- [baseline-passes.json](baseline-passes.json) lists the only subtest that passes in a browser without the feature, a
  deliberate no-regression guard. Every other subtest fails without the feature, so a pass means the browser does
  what the spec says. If another subtest passes in a browser without the feature, that subtest is broken:
  `node tools/run-tests.mjs --baseline enabledby-attribute`, in a stock Chrome, fails and names it ("passes without
  the feature").
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature, each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the feature mustn't change, and a loud PASSES WITHOUT THE FEATURE if a check is broken), and a check by eye where it can't (showing and hiding, focus, the log of `dormantchange` events, screen readers, autofill). Checks by eye are disabled, reading NOT SUPPORTED, where the feature isn't there. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how. Select a
test to read it. Each assertion message says what the spec expects and which section says so. They share
[resources/helpers.js](https://github.com/arronei/HTML-Additions/blob/main/enabledby-attribute/tests/resources/helpers.js).
Dormancy is read through `:dormant`, which throws in a browser without the feature, so its `assert_dormant()` and
`assert_not_dormant()` both fail there; every subtest that checks that something is hidden, unchanged, or has no effect
first shows that the feature is active.

| Test | What it checks |
| --- | --- |
| [conditions.html](https://github.com/arronei/HTML-Additions/blob/main/enabledby-attribute/tests/conditions.html) | When an element is dormant (and that a fieldset whose checkbox is in its own legend never turns on): checkboxes and radio buttons by checkedness (not value, the `checked` attribute, or indeterminate), options by selectedness (by default, in a select multiple, outside a select, and when the option itself is disabled), selects and other inputs by their sanitized `value` (whitespace, email, number, range, color, button inputs), elements that are always off, missing IDs, disabled controlling elements and the first-legend exception, controlling elements that are dormant themselves or in any dormant element, cycles among checked checkboxes, a shared ancestor that isn't a cycle, any dormant ancestor of the controlling element (not only the nearest with the attribute), an option in an optgroup of a disabled select, a select whose selected option isn't the first, the parser, and changes to attributes, IDs, the tree, and form reset. |
| [trees.html](https://github.com/arronei/HTML-Additions/blob/main/enabledby-attribute/tests/trees.html) | The controlling element is the first element in tree order with the exact ID, in the element's own tree (shadow roots, disconnected trees); `enabledByElement` reaches a shadow-including ancestor's tree but nothing else, and counts again when inserted; disabling follows the DOM tree, not the flat tree, so a controlling element in a dormant host's shadow tree stays on. |
| [live-updates.html](https://github.com/arronei/HTML-Additions/blob/main/enabledby-attribute/tests/live-updates.html) | Dormancy, the controls' disabled state, and the hiding are current at once after the attribute, an ID, the tree, the controlling element's `type`, `checked` or `selected` attribute, or disabled state changes, after `reset()`, and after script sets `checked`, `value`, or `selectedIndex`. |
| [forms.html](https://github.com/arronei/HTML-Additions/blob/main/enabledby-attribute/tests/forms.html) | Dormant form controls are disabled without the `disabled` attribute (fieldsets and form-associated custom elements included, with `formDisabledCallback`, other elements not), aren't submitted or validated (`:valid`, `:invalid`, `requestSubmit()`, `invalid` events), can't be focused, clicked, or submitted from, and keep their values (text, checkedness, and selection, submitted only while the section is on); `hidden` and `disabled` still apply; the user agent style sheet hides dormant elements, and author rules can show them. |
| [events.html](https://github.com/arronei/HTML-Additions/blob/main/enabledby-attribute/tests/events.html) | `dormantchange` fires at an element with the attribute when it turns on or off, as a trusted `ToggleEvent` that doesn't bubble and isn't cancelable, in the rendering update: not at once, after animation frame callbacks, before focus moves, and in frames too. Nothing fires for the state an element starts in (parsed, inserted, or given the attribute), for a change before the first rendering update, for a change undone before the frame, or after the attribute is removed, even when it is added again in the same task. Only elements whose own state changed get it, in tree order; a moved element keeps its reported state; a listener's change to a later element is reported in the same update. `ondormantchange` works as a property, on every `GlobalEventHandlers` interface, and as a content attribute. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/enabledby-attribute/tests/rendering.html) | The user agent rule hides a dormant element of any kind, open popovers and dialogs included; any author `display` rule wins; `display: revert` shows the rule is in the user agent origin; `:dormant` works in style sheets as in the spec's examples, and in `querySelectorAll()` and `closest()`. |
| [focus.html](https://github.com/arronei/HTML-Additions/blob/main/enabledby-attribute/tests/focus.html) | Focus moves from any focused element (a field, a link, a `tabindex` element) that becomes dormant, or is in a dormant subtree, to the nearest controlling element that can take it (also when two sections become dormant together, and skipping disabled, missing, `display: none`, and `inert` ones, and options), out of a shadow tree, within a shadow tree, and in a same-origin frame; it moves in the rendering update, with a focus event, or follows the focus fixup rule; it stays when nothing focused becomes dormant. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/enabledby-attribute/tests/idl.html) | `enabledBy` reflects its content attribute as a DOMString, and `enabledByElement` reflects it as an element (first in tree order, forgotten when the attribute is set, even to `""`); both are on `HTMLElement` only and run custom element reactions. |
| [user-input.html](https://github.com/arronei/HTML-Additions/blob/main/enabledby-attribute/tests/user-input.html) | With real clicks and keys from `testdriver.js`: checking the box shows the section, typing turns a value condition on at the first character, a number field holding input it can't parse is off, the user can't click, focus, or type into a dormant control even when it is shown, what the user typed comes back, and `input` and `change` listeners on the checkbox already see the section on, with `dormantchange` after them. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/enabledby-attribute/tests/accessibility.html) | A dormant element's text is left out of the accessible name of the button it is in (`testdriver.js`). |

## Manual tests

Some requirements have no web-exposed API. These pages are in WPT's manual test format: open them in the browser and
press Pass or Fail for each step. The test runner doesn't run them. Each step first checks by script that its section
is dormant (and, where it matters, that its field is disabled); where it isn't, as in a browser without the feature
(where "the section isn't announced" could look right), the step fails at once and its buttons are disabled.

| Test | What it checks |
| --- | --- |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/enabledby-attribute/tests/manual/assistive-technology-manual.html) | With a screen reader or the accessibility inspector: a dormant section isn't in the accessibility tree, a dormant section shown by an author rule exposes its fields as disabled, and the controlling element exposes the section it controls. |
| [manual/autofill-manual.html](https://github.com/arronei/HTML-Additions/blob/main/enabledby-attribute/tests/manual/autofill-manual.html) | With a saved address: filling the form doesn't fill the dormant shipping fields. |

## With the polyfill

`node tools/run-tests.mjs --polyfill enabledby-attribute` runs these tests against the polyfill: 97 of 126 pass. The
29 subtests in [expected-failures.json](../polyfill/expected-failures.json) fail for three reasons. Five are **limits
of script**: `:dormant` can't be a real pseudo-class or in the user agent origin, disabling needs the `disabled`
attribute, and an event that script dispatches isn't trusted. Twenty-two are **polyfill gaps** that a script could
close: attribute and tree changes are seen a microtask late (the patched selector functions and `getComputedStyle()`
could update first), `reset()` isn't wrapped, focus doesn't move in the rendering update (so it moves before
`dormantchange`, which itself fires before later animation frame callbacks), shadow roots, form-associated custom
elements, trees that aren't connected, and frames aren't handled, the `ondormantchange` content attribute isn't
compiled, and `ondormantchange` is on `HTMLElement` only. Two are **polyfill bugs**: setting the attribute to `""`
doesn't forget the element set through `enabledByElement`, and removing the attribute and adding it again in one task
doesn't forget the reported state, so a `dormantchange` event fires that shouldn't.
[REQUIREMENTS.md](REQUIREMENTS.md#polyfill-results) and the polyfill README's
[differences](../polyfill/README.md#where-the-polyfill-differs-from-the-spec) list which is which.
