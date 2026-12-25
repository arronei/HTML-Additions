# Tabs element: tests

Conformance tests for the [Tabs element spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and what is
  still manual or untestable.
- [baseline-passes.json](baseline-passes.json) is empty: no subtest passes in a browser without the feature, so a pass means the browser
  does what the spec says. `node tools/run-tests.mjs --baseline tabs-element/`, in a stock Chrome, fails and names any subtest that
  passes without the feature. (Without the slash at the end, the run includes tabs-element-v2.)
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature. Each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the feature mustn't change), and a check by eye where it can't (keys, focus rings, find-in-page, drawing, assistive technology). |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how. Some use
`testdriver.js` to click, press keys, and read the accessibility tree. Select a test to read it.
In the new subtests, each assertion message says what the spec expects and which section says so. A subtest that checks that nothing
happens first shows that the feature is there.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element/tests/idl.html) | `HTMLTabsElement` and `HTMLTabElement`: their inheritance, attributes, and constructors; `orientation`, `activation`, and `disabled` reflect; `tabs` is a live collection of the tab children; `selectedIndex` and `selectedTab` read and set the open tab; and `open` reads the open state. |
| [selection.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element/tests/selection.html) | Which tab is open: the one marked `open`, else the first that isn't disabled, else the first. Only one tab keeps `open`, at once and in any tree, and the choice follows every change. Nested, cloned, moved, and shadow tree tabs. |
| [events.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element/tests/events.html) | A cancelable `beforetoggle` fires at the open tab and the chosen tab before the user's choice takes effect, canceling either keeps the open tab, and what a listener changes is checked again. `toggle` fires at the tab that closes and the one that opens, a task later and coalesced. `change` fires when the user chooses a tab, not when script switches tabs. |
| [keyboard.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element/tests/keyboard.html) | The strip is one tab stop. Arrow keys move and open, wrap, and stop on disabled tabs without opening them, by orientation and direction. Home and End. With `activation="manual"`, the keys only move focus and Enter or Space opens. Leaving the strip from any label. Ctrl, and a canceled `keydown`. |
| [focus.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element/tests/focus.html) | Which labels and panels can have focus, by script, a click, or the Tab key: panel stops, what in a panel stops it being one, `tabindex` on a label, and nested tabs. The keys pass over hidden and inert labels, and scroll only as far as needed. |
| [label.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element/tests/label.html) | The tab label labels no control, even with `for`, and its activation behavior selects the tab. Other labels, tabs without a label, and labels of tabs outside a `tabs` element. |
| [revealing.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element/tests/revealing.html) | A fragment link to a tab, or to an element in a closed tab, opens it, including nested and disabled tabs, on page load, and when the page moves the target meanwhile, with `toggle` only, and scrolls to its target. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element/tests/rendering.html) | Labels lay out in a row, or a column for vertical tabs, also right to left and in a vertical writing mode, and only the open panel shows. `hidden` hides each part. The mark on the open tab is on the panel's side and isn't only a box shadow. The DOM doesn't change. `:open`. |
| [pseudo-elements.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element/tests/pseudo-elements.html) | `::tab-list` and `::tab-panel`: how they parse, where their boxes are, what is in them, what they inherit, and strips that wrap or scroll. |
| [parsing.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element/tests/parsing.html) | The `tabs` and `tab` start tags parse like any unknown element's, their end tags close what is open inside, and tabs from the parser have one open tab. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element/tests/accessibility.html) | Labels are tabs and the open tab is a tabpanel, with names. A tab without a label gets one with its position. The page's ARIA attributes win. |
| [examples.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element/tests/examples.html) | The spec's examples of behavior. |
| [reftests/](https://github.com/arronei/HTML-Additions/tree/main/tabs-element/tests/reftests) | 2 reftests of a styled strip and panel, horizontal and vertical. |

[resources/tabs.js](resources/tabs.js) and [resources/input.js](resources/input.js) have the helpers they share.

## Manual tests

Some requirements have no API that a test can use. These pages are in WPT's manual test format: open them in the browser and press Pass
or Fail for each step. The test runner doesn't run them. Each step first checks by script that its tabs work; where they don't, as in a
browser without the feature, the step fails at once and its buttons are disabled.

| Test | What it checks |
| --- | --- |
| [manual/find-in-page-manual.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element/tests/manual/find-in-page-manual.html) | Find-in-page opens the tab that holds the match: a disabled one, nested ones, and one that the page would refuse to open. Pass is enabled in the first four steps once script has seen the tab open. |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element/tests/manual/assistive-technology-manual.html) | With a screen reader or the accessibility inspector: the tablist and its orientation, the tabs in it with their state and position, the panel, and the name of a tab without a label. |
| [manual/drawing-manual.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element/tests/manual/drawing-manual.html) | The default look, vertical and right to left; the focus rings; and the open and disabled tabs without color and in forced colors. |

## With the polyfill

`node tools/run-tests.mjs --polyfill tabs-element/`: 164 of 221 subtests pass, and the 57 in
[expected-failures.json](../polyfill/expected-failures.json) fail for these reasons. Each one is listed in
[REQUIREMENTS.md](REQUIREMENTS.md#polyfill-results).

- **Limit of script** (1): events.html "the events are trusted". Only the browser can fire a trusted `ToggleEvent` at a `tab`.
- **Polyfill gaps** (49: script could, the polyfill doesn't): `::tab-list` and `::tab-panel` (15), `:open` (2), a panel that is one box and a strip
  that doesn't wrap (3), the markup left alone (1), a `tab` that takes focus itself (5), no focus events on leaving the strip (1), `label.control`
  (3), a provided label that isn't in the DOM (3), real interfaces (3), the start and end tags (4), and exclusivity that is synchronous and works in every tree, with `toggle` queued at once (9).
- **Polyfill bugs** (7, wrong): it writes over the page's `role`; a table directly in a closed tab still shows; an inert link counts as
  something to focus, and an editable element doesn't; `selectedIndex` isn't converted to a long; a canceled click still opens the tab; and an `open` attribute in a namespace counts.
