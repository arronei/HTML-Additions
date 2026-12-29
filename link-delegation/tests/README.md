# Link delegation: tests

Conformance tests for the [Link Delegation spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is manual or untestable, and where the
  spec is ambiguous.
- [baseline-passes.json](baseline-passes.json) is empty: no subtest passes in a browser without the feature.
  `node tools/run-tests.mjs --baseline link-delegation`, in a stock Chrome, fails and names any that does.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only, with a result for each behavior and checks by eye for what script can't see. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/link-delegation/tests/idl.html) | `activatesElement`: where it is, which element it returns, also with shadow trees, connecting an element with no ID, what disconnects it, what the setter refuses, and custom element reactions. The default sanitizer removes the attribute. |
| [delegation.html](https://github.com/arronei/HTML-Additions/blob/main/link-delegation/tests/delegation.html) | Which clicks go to the link: every kind of control, widgets, editors, popovers, dialogs, image maps, scroll buttons, slots, and shadow trees in the area. Selecting text, and presses that begin or end somewhere else. Which links are targets, and that the target is found again for every click. |
| [buttons.html](https://github.com/arronei/HTML-Additions/blob/main/link-delegation/tests/buttons.html) | Buttons as the target: disabled ones, forms, commands, circular references, and opening and closing a popover from the area. |
| [nesting.html](https://github.com/arronei/HTML-Additions/blob/main/link-delegation/tests/nesting.html) | Areas inside areas and inside controls, empty and broken attributes, and every kind of circular reference. |
| [events.html](https://github.com/arronei/HTML-Additions/blob/main/link-delegation/tests/events.html) | The click the link gets: when, with which properties, for which events, `preventDefault()`, `stopPropagation()`, `click()`, the middle and right buttons, new tabs, `target`, and focus. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/link-delegation/tests/rendering.html) | The default cursor, `:delegate-hover`, and `:delegate-active`. |
| [delegates.html](https://github.com/arronei/HTML-Additions/blob/main/link-delegation/tests/delegates.html) | `:delegates`: which areas match, by ID and by script, how styles follow the page, and the default cursor of areas with and without a target. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/link-delegation/tests/accessibility.html) | The area keeps its role, gets no name, and isn't a tab stop, and the keyboard uses the target. |

No subtest passes in a browser without the feature. With the polyfill, 129 of the 147 subtests pass.
[REQUIREMENTS.md](REQUIREMENTS.md#expected-failures-with-the-polyfill) says why the other 18 don't.

## Manual tests

Script can't see the context menu, the address that the browser shows for a link, or how an element is exposed beyond its role and name. In a browser without the
feature, each step fails at once with its buttons disabled.

| Test | What to check |
| --- | --- |
| [manual/other-ways-manual.html](https://github.com/arronei/HTML-Additions/blob/main/link-delegation/tests/manual/other-ways-manual.html) | The context menu, the address, that the middle button doesn't scroll, tooltips, and touch. |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/link-delegation/tests/manual/assistive-technology-manual.html) | With a screen reader or the accessibility inspector: that a card is exposed as it would be without the attribute, and that the link still is. |
