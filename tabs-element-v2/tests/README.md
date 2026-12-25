# Tabs element, version 2: tests

Conformance tests for the [Tabs element, version 2, spec](../spec/), for browsers that implement it. They test the
spec, not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking
tests: see [the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is still manual or
  untestable, and how the questions that were open are settled.
- [baseline-passes.json](baseline-passes.json) is empty: no subtest passes in a browser without the feature, so a pass means the browser
  does what the spec says. `node tools/run-tests.mjs --baseline tabs-element-v2/`, in a stock Chrome, fails and names any subtest that
  passes without the feature.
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
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element-v2/tests/idl.html) | The four interfaces: their inheritance, members, and constructors; `activation`, `orientation`, `htmlFor`, and `disabled` reflect; `tabs` and `panels` are live collections; `selectedIndex`, `selectedTab`, `activePanel`, `select()`, and `tab.selected` read and set the selection; and `tabpanel.active` is read-only. |
| [selection.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element-v2/tests/selection.html) | Which tab is selected: the one marked `selected`, else the first that isn't disabled, else the first. `selected` and `active` are always on exactly that tab and its panel, at once and in any tree. A default follows changes while an explicit choice stays, and `active` can't be used to select. A default stays a default when it is moved or copied, and setting `selected` on it makes it a choice. Nested, cloned, moved, and shadow tree tabs. |
| [pairing.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element-v2/tests/pairing.html) | `for` finds a panel by ID among the panels of the tab's own tabs element only. Duplicates, tabs without panels, panels without tabs, panels that arrive later, changed IDs, nested tabs elements, the same markup twice, and elements outside the structure. |
| [events.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element-v2/tests/events.html) | A cancelable `beforetoggle` fires at the active panel and the chosen tab's panel before the user's choice takes effect. `toggle` fires at the panels a task later, coalesced, for every kind of change. `change` fires at the tabs element for the user's choices only. What happens when a listener moves, disables, removes, or selects a tab. |
| [keyboard.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element-v2/tests/keyboard.html) | The strip is one tab stop and Tab goes on into the active panel. Arrow keys move and select, wrap, and stop on disabled tabs, by the layout of the strip: `flex-direction`, writing mode, and direction. Home and End. Enter and Space, which fire `click`. A canceled `keydown`, and keys with Ctrl, Alt, Meta, or Shift. Hidden and inert tabs, `reading-flow`, and scrolling only as far as needed. Manual activation. Focus after a canceled switch. |
| [focus.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element-v2/tests/focus.html) | Every tab can have focus, and one is a Tab stop: the selected one, or the first that isn't disabled. Tab and Shift+Tab start from the selected tab, with no focus events there. When a panel is a Tab stop, for 15 kinds of content, that a click doesn't focus it, and that an inactive one never has focus. Nested tabs and tabs along the bottom. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element-v2/tests/rendering.html) | Tabs lay out in a row, or a column for a vertical strip, also right to left and in a vertical writing mode. Only the active panel shows, inactive panels take no room, `tab[selected]` and `tabpanel[active]` match, the strip can follow the panels, the page can override every style, `hidden` hides every part, and loose elements and a second strip have no special rendering. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element-v2/tests/accessibility.html) | The strip is a tablist, tabs are tabs named by their text, and only the active panel is a tabpanel, named by its tab. The page's `role` and `aria-label` override these. |
| [revealing.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element-v2/tests/revealing.html) | A fragment link to a panel, or to an element in an inactive panel, selects its tab, including nested and disabled ones, without `change` or `beforetoggle`, and scrolls to the target. So does loading a page with a fragment, also when the strip comes after the panels. A link to a tab selects nothing. |
| [parsing.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element-v2/tests/parsing.html) | The parser makes omitted wrappers, sorts misplaced tabs and panels, merges a second strip or group into the first, and leaves other content where it is. End tags close what is open in their element and nothing outside it. In nested tabs, tables, templates, and for `innerHTML` and the other ways into the parser. DOM methods move nothing. The selection while a page loads. |
| [examples.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element-v2/tests/examples.html) | The spec's examples, run as they are written there. |
| [reftests/styled-strip.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element-v2/tests/reftests/styled-strip.html), [styled-vertical.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element-v2/tests/reftests/styled-vertical.html), [styled-bottom.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element-v2/tests/reftests/styled-bottom.html) | Tabs with every part styled by the page look the same as plain boxes: a strip above, beside, and below the panel. |

[resources/tabs.js](resources/tabs.js) and [resources/input.js](resources/input.js) have the helpers they share.

## Manual tests

Some requirements have no API that a test can use. These pages are in WPT's manual test format: open them in the browser and press Pass
or Fail for each step. The test runner doesn't run them. Each step first checks by script that its tabs work; where they don't, as in a
browser without the feature, the step fails at once and its buttons are disabled.

| Test | What it checks |
| --- | --- |
| [manual/find-in-page-manual.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element-v2/tests/manual/find-in-page-manual.html) | Find-in-page selects the tab of the panel that holds the match: a disabled one, nested ones, and one that the page would refuse. Pass is enabled in the first four steps once script has seen the panel become active. |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element-v2/tests/manual/assistive-technology-manual.html) | With a screen reader or the accessibility inspector: the tablist and its orientation, the tabs in it with their state and position, and the panel. |
| [manual/drawing-manual.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element-v2/tests/manual/drawing-manual.html) | The default look, side tabs, and right to left; the focus rings; and the selected and disabled tabs without color and in forced colors. |

## With the polyfill

`node tools/run-tests.mjs --polyfill tabs-element-v2/`: 218 of 297 subtests pass, and the 79 in
[expected-failures.json](../polyfill/expected-failures.json) fail for these reasons. Each one is listed in
[REQUIREMENTS.md](REQUIREMENTS.md#polyfill-results).

- **Limit of script** (1): events.html "the events are trusted". Only the browser can fire a trusted `ToggleEvent` at a `tabpanel`.
- **Polyfill gaps** (65: script could, the polyfill doesn't): sorting markup that is set with `innerHTML` (31), a selection that changes at once and in every
  tree (20), `toggle` queued at once (8), real interfaces and collections (3), no focus events on leaving the strip (1), the markup left
  alone (1), and a second strip without styles (1).
- **Polyfill bugs** (13, wrong): inactive panels are exposed as tab panels (2); it writes over the page's `role`, and over the `tabindex` on a tab (3); an inactive panel
  with a `tabindex` can have focus; links that aren't rendered count as
  something to focus (2), and an editable element doesn't; a click focuses a panel; a panel stays a Tab stop after a link was added while it had
  focus; and `selectedIndex` isn't converted to a long.
