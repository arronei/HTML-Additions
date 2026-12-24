# Fielderror element: tests

Conformance tests for the [Fielderror Element spec](../spec/), for browsers that implement it. They test the spec, not
the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is
  still manual or untestable, and where the spec is ambiguous.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature: the four
  in parsing.html, because the spec leaves the parser as it is. Every other subtest fails without the feature. If another one
  passes, it is broken: `node tools/run-tests.mjs --baseline fielderror-element`, in a stock Chrome, fails and names it.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature. Each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it, and a check by eye where it can't (the bubble, a click or a tap straight from a field, screen readers). Checks by eye are disabled where the feature isn't there. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a test
to read it. Each assertion message says what the spec expects and which section says so. They share
[resources/helpers.js](https://github.com/arronei/HTML-Additions/blob/main/fielderror-element/tests/resources/helpers.js). The tests never compare the browser's own message with fixed words, because those
depend on the browser and its language: they compare it with `validationMessage`.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/fielderror-element/tests/idl.html) | `HTMLFieldErrorElement` with `htmlFor`, `match`, and a read-only `control`, however the element is made. `control` is the first element with the ID in the element's own tree, if it is submittable, in or out of the document. The interface can be extended, and its setters run custom element reactions. |
| [parsing.html](https://github.com/arronei/HTML-Additions/blob/main/fielderror-element/tests/parsing.html) | The parser is unchanged. These four are guards: they pass without the feature too. |
| [when.html](https://github.com/arronei/HTML-Additions/blob/main/fielderror-element/tests/when.html) | Nothing shows on load or after leaving an untouched field. A message shows after the user leaves a field with a bad value, for every field after a submission, and after `reportValidity()`, but not after `checkValidity()`. It goes when the value is valid, the control is disabled or read-only, or the form is reset, and it comes and goes with `:user-invalid`. Radio groups and custom elements work. Uses `testdriver.js`. |
| [pointer.html](https://github.com/arronei/HTML-Additions/blob/main/fielderror-element/tests/pointer.html) | A message waits while the pointer that took the focus is pressed, and for the click that follows and what the click does; the click isn't lost. The same after a tap with a finger. The wait ends when a drag cancels the pointer. There is no wait after the Tab key or `reportValidity()`, and a message that shows already stays. Uses `testdriver.js`, with a mouse and with touch. |
| [submission.html](https://github.com/arronei/HTML-Additions/blob/main/fielderror-element/tests/submission.html) | Submitting with a click, with Enter, and with `requestSubmit()` shows the message of every kind of control, before the `invalid` events. `submit()` shows nothing. `novalidate`, controls outside the form, controls that can't be focused, canceled `invalid` events, also of buttons and custom elements, and radio groups. Uses `testdriver.js`. |
| [report-validity.html](https://github.com/arronei/HTML-Additions/blob/main/fielderror-element/tests/report-validity.html) | `reportValidity()` on each kind of control, a form, and a fieldset; canceled `invalid` events; no message before the last `invalid` event; what doesn't undo a report; clones, and controls that move. |
| [reset.html](https://github.com/arronei/HTML-Additions/blob/main/fielderror-element/tests/reset.html) | Resetting a form hides the messages of its own controls, a button included, until the user makes the mistake again. A canceled reset doesn't. Uses `testdriver.js`. |
| [which.html](https://github.com/arronei/HTML-Additions/blob/main/fielderror-element/tests/which.html) | The first element in tree order that matches shows, and only that one, even if the author hides it. `match` for each `ValidityState` name, in any case. |
| [what.html](https://github.com/arronei/HTML-Additions/blob/main/fielderror-element/tests/what.html) | An empty element shows `validationMessage` and gains no nodes. An element with contents shows those. What counts as contents, `::before` and `::after`, and changes to the contents or the message. |
| [live-updates.html](https://github.com/arronei/HTML-Additions/blob/main/fielderror-element/tests/live-updates.html) | 26 ways to change the control, the element, or the tree, each checked twice: at once, with style and geometry read in the same task, and by the next frame without reading anything first. |
| [trees.html](https://github.com/arronei/HTML-Additions/blob/main/fielderror-element/tests/trees.html) | Shadow trees, the same ID in two trees, slotted controls, and trees that aren't in the document. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/fielderror-element/tests/rendering.html) | `:reported` in style sheets and the selector APIs, the default style sheet, its contrast in light and dark, and author rules over it. |
| [focus.html](https://github.com/arronei/HTML-Additions/blob/main/fielderror-element/tests/focus.html) | A submission focuses a control with a problem, with or without a message, and scrolls its message into view. An element in a hidden section reports but has no box. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/fielderror-element/tests/accessibility.html) | The message isn't part of the control's name, the control's ARIA attributes don't change, and the element has no role of its own. The rest is manual. |
| [reftests/browser-message.html](https://github.com/arronei/HTML-Additions/blob/main/fielderror-element/tests/reftests/browser-message.html) | Reftest: the browser's message looks like the same text in the element. |
| [reftests/browser-message-direction.html](https://github.com/arronei/HTML-Additions/blob/main/fielderror-element/tests/reftests/browser-message-direction.html) | Reftest: a browser message in a page of the other direction is ordered as with `dir=auto`, and an element's own contents are not. |

## Manual tests

Some requirements have no web-exposed API. These pages are in WPT's manual test format: open them in the browser and
press Pass or Fail for each step. The test runner doesn't run them. Each step first checks by script that its message
shows. Where it doesn't, as in a browser without the feature, the step fails at once and its buttons are disabled.

| Test | What it checks |
| --- | --- |
| [manual/bubble-manual.html](https://github.com/arronei/HTML-Additions/blob/main/fielderror-element/tests/manual/bubble-manual.html) | Which controls get the browser's bubble: not one whose message shows, for itself or for its group of radio buttons, but one with no message, a message that isn't displayed or isn't visible, or a message for another kind of problem. |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/fielderror-element/tests/manual/assistive-technology-manual.html) | With a screen reader or the accessibility inspector: the message is at the end of the control's description, once, and only if it is visible; the control is invalid; an author's `aria-invalid` wins; what is announced after leaving a field and after a submission; and the language the message is read in. |

## With the polyfill

`node tools/run-tests.mjs --polyfill fielderror-element` runs these tests against the polyfill: 166 of the 213 subtests pass, 45
are in [expected-failures.json](../polyfill/expected-failures.json), and 2, about taps, are in
[varying-results.json](../polyfill/varying-results.json), because they fail in most runs and pass in some. None is a limit of script.

- **Polyfill gaps (40),** which it could close by wrapping more of the platform: changes made by script show a microtask late (22);
  shadow trees and trees outside the document (6); attributes that the page can see (2); how the browser's message is
  drawn (3); the user validity of buttons and custom elements (3); taps (2); extending the interface; and `display: revert`.
- **Polyfill bugs (7):** a message waits for any pressed pointer, after the Tab key too; a submission doesn't move the focus past
  a control that can't be focused; `:REPORTED` in capitals; elements in another namespace; elements made with
  `createElementNS()`; messages that show between the `invalid` events of one report; and an author's `aria-describedby` that names the
  message already.

[REQUIREMENTS.md](REQUIREMENTS.md#polyfill-differences-found-by-the-subtests) has the subtests for each.
