# Relation attribute: tests

Conformance tests for the [Relation attribute spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and
  what is still manual or untestable.
- [baseline-passes.json](baseline-passes.json) lists the only subtest that passes in a browser without the feature. It
  is a deliberate no-regression guard. Every other subtest fails without the feature, so a pass means the browser does
  what the spec says. If another subtest passes in a browser without the feature, that subtest is broken:
  `node tools/run-tests.mjs --baseline relation-attribute`, in a stock Chrome, fails and names it ("passes without the
  feature").
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature, each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the feature mustn't change, and a loud PASSES WITHOUT THE FEATURE if a check is broken), and a check by eye where it can't (the indeterminate look, the keyboard, screen readers). Checks by eye are disabled, reading NOT SUPPORTED, where the feature isn't there. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it. Each assertion message says what the spec expects and which section says so. The newer tests share
[resources/helpers.js](https://github.com/arronei/HTML-Additions/blob/main/relation-attribute/tests/resources/helpers.js),
whose `state()` reads a checkbox that is both checked and indeterminate as `+`, so a parent left in a state that "update
the parent" never gives is caught. Every subtest that checks that something doesn't change first shows that the feature
is active, so it fails in a browser without it.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/relation-attribute/tests/idl.html) | `relation` reflects its content attribute, limited to only known values, ASCII case-insensitively, converting values to strings, on an input of any type. It is an enumerable, configurable Web IDL attribute of `HTMLInputElement` only, whose getter and setter throw for other objects, and its setter runs custom element reactions. |
| [groups.html](https://github.com/arronei/HTML-Additions/blob/main/relation-attribute/tests/groups.html) | The attribute's states in behavior: keywords in any ASCII case (not non-ASCII lookalikes such as `mırror` with U+0131), and missing, empty, or invalid values in the None state; no effect on inputs that aren't checkboxes, by click or by `checked`, whether they are mirrored or the parent. Groups: exact names, `type` in any case, trees that aren't connected, other documents. The parent is the first in tree order, also when one is inserted before it, and later elements in the Parent state are children. |
| [parent.html](https://github.com/arronei/HTML-Additions/blob/main/relation-attribute/tests/parent.html) | A parent checkbox shows and sets its children's state at once, through clicks, `checked`, form reset, and controls joining or leaving its group. A click fires `input` and `change` at the clicked checkbox and then at every other checkbox whose checkedness it changed. A parent skips disabled children, whether disabled themselves or by a fieldset: it doesn't change or count them, it is updated when one becomes disabled or enabled, and a group with only disabled children still shows its state. Also covers how groups are formed, a disabled parent, and submission. |
| [updates.html](https://github.com/arronei/HTML-Additions/blob/main/relation-attribute/tests/updates.html) | When the parent is updated: a child's `checked` attribute; a fieldset becoming disabled or enabled, and a child moving in or out of a disabled fieldset's first legend; an element moving between groups (both parents); the parent leaving its role; all children leaving (the parent keeps its state and its dirty checkedness flag); script setting `indeterminate`. `:checked`, `:indeterminate`, and style are current at once. |
| [propagation.html](https://github.com/arronei/HTML-Additions/blob/main/relation-attribute/tests/propagation.html) | Every target, also one already in the new state, has `indeterminate` cleared and its dirty checkedness flag set; setting `checked` on a disabled parent, or on a parent whose children are all disabled; only a checkbox propagates. |
| [mirror.html](https://github.com/arronei/HTML-Additions/blob/main/relation-attribute/tests/mirror.html) | Mirrored checkboxes change together within their group, disabled ones included; the clicked one fires `input` and `change` and then the others it changed do (not one already in the new state), and setting `checked` fires nothing; a canceled click changes nothing; a reset, `checked` attributes, and inserted checkboxes don't bring them into step. |
| [activation.html](https://github.com/arronei/HTML-Additions/blob/main/relation-attribute/tests/activation.html) | Timing: a click on a child updates the parent before `click` listeners, and again when canceled; a click on the parent changes the children only after them. Events: at a parent whose checkedness a child's click changes, disabled or not, after the child; none for a parent that only becomes or stops being indeterminate; at a clicked parent whose children are all disabled; trusted `Event`s at the others, in tree order, before `click()` returns. A click on a checkbox that isn't connected doesn't propagate. |
| [forms.html](https://github.com/arronei/HTML-Additions/blob/main/relation-attribute/tests/forms.html) | A reset leaves each parent's `checked` and `indeterminate` as its children's defaults say; the disabled-child, mirror, and select-all-messages examples, with what they submit; `required` checks each checkbox alone. |
| [user-input.html](https://github.com/arronei/HTML-Additions/blob/main/relation-attribute/tests/user-input.html) | Real mouse clicks, on checkboxes and their labels, and the Space key, on parent, child, and mirrored checkboxes. Uses `testdriver.js`. |
| [reftests/parent-states.html](https://github.com/arronei/HTML-Additions/blob/main/relation-attribute/tests/reftests/parent-states.html) | A reftest: parents look unchecked (despite a `checked` attribute), indeterminate, and checked as their children say, the same as checkboxes set that way by script ([reference](https://github.com/arronei/HTML-Additions/blob/main/relation-attribute/tests/reftests/parent-states-ref.html)). |

## Manual tests

Some requirements have no web-exposed API. These pages are in WPT's manual test format: open them in the browser and
press Pass or Fail for each step. The test runner doesn't run them. Each step first checks by script that its
checkboxes are related as the spec says; where they aren't, as in a browser without the feature, the step fails at
once and its buttons are disabled.

| Test | What it checks |
| --- | --- |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/relation-attribute/tests/manual/assistive-technology-manual.html) | With a screen reader or the accessibility inspector: a parent made indeterminate by its children is exposed as mixed, a parent ignores its own `checked` attribute, and mirrored checkboxes are separate controls that change together. |

## With the polyfill

`node tools/run-tests.mjs --polyfill relation-attribute` runs these tests against the polyfill. The 7 subtests in
[expected-failures.json](../polyfill/expected-failures.json) fail for three reasons, each explained in the polyfill's
[differences](../polyfill/README.md#where-the-polyfill-differs-from-the-spec):

- **Limit of script** (1): activation.html "the events at the other checkboxes are trusted events": events dispatched
  by script have `isTrusted` false.
- **Polyfill gaps** (5): activation.html "a click on a child updates the parent before click listeners run, and again
  when the click is canceled" and updates.html "the parent is updated at once: selectors and style see it without
  reading checked or indeterminate first" (the parent is updated after `click` listeners, and a microtask late for
  DOM changes, as `matches()` and `getComputedStyle()` don't catch up); activation.html "the events at the other
  checkboxes fire before click() returns" (they fire a task late when a listener stops propagation); activation.html
  "a click on a checkbox that isn't connected doesn't propagate, but still updates the parent" (parents outside the
  document aren't updated after a `click()`); idl.html "relation is a Web IDL attribute of HTMLInputElement:
  enumerable, configurable, and only for inputs" (no brand check).
- **Polyfill bug** (1): activation.html "a click on the parent changes the children after click listeners run, and
  only if the click isn't canceled": a `click` listener that changes the page and then reads `checked` or
  `indeterminate` (or only reads them while an insertion's update is still waiting) undoes the parent's toggle, so the
  click unchecks the children of an indeterminate parent instead of checking them, and does nothing for an unchecked or
  checked one.