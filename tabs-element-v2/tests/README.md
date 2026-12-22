# Tabs element, version 2: tests

Conformance tests for the [Tabs element, version 2, spec](../spec/), for browsers that implement it. They test the
spec, not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking
tests: see [the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Some use
`testdriver.js` to click, press keys, and read the accessibility tree. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element-v2/tests/idl.html) | The four interfaces: `activation`, `orientation`, `htmlFor`, and `disabled` reflect, `tabs` and `panels` are live collections, `selectedIndex`, `selectedTab`, `activePanel`, `select()`, and `tab.selected` read and set the selection, and `tabpanel.active` is read-only. |
| [selection.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element-v2/tests/selection.html) | Which tab is selected: the one marked `selected`, else the first that isn't disabled, else the first. `selected` and `active` are always on exactly that tab and its panel, a default follows changes while an explicit choice stays, and `active` can't be used to select. |
| [pairing.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element-v2/tests/pairing.html) | `for` finds a panel by ID among the tab's own tabs element's panels only. Duplicates, tabs without panels, panels without tabs, panels that arrive later, nested tabs elements, and elements outside the structure. |
| [events.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element-v2/tests/events.html) | A cancelable `beforetoggle` fires at the active panel and the chosen tab's panel before the user's choice takes effect. `toggle` fires at the panels a task later, coalesced. `change` fires at the tabs element for the user's choices only. |
| [keyboard.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element-v2/tests/keyboard.html) | The strip is one tab stop and Tab goes on into the active panel, which is a stop itself when it holds nothing to focus. Arrow keys move and select, wrap, and stop on disabled tabs, by orientation and direction. Home and End. Manual activation. Leaving the strip from any tab, and focus after a canceled switch. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element-v2/tests/rendering.html) | Tabs lay out in a row, or a column for a vertical strip, only the active panel shows, inactive panels take no room, `tab[selected]` and `tabpanel[active]` match, the strip can follow the panels, and loose elements have no special rendering. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element-v2/tests/accessibility.html) | The strip is a tablist, tabs are tabs named by their text, and the active panel is a tabpanel named by its tab. |
| [revealing.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element-v2/tests/revealing.html) | A fragment link to a panel, or to an element in an inactive panel, selects its tab, including nested and disabled ones, without `change` or `beforetoggle`. |
| [parsing.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element-v2/tests/parsing.html) | The parser makes omitted wrappers, sorts misplaced tabs and panels, merges a second strip or group into the first, treats nested tabs elements separately, and does the same for `innerHTML`. DOM methods move nothing. |

[resources/tabs.js](resources/tabs.js) has the helpers they share.

## Not covered

These need a browser's own features, so they aren't automated yet:

- Find-in-page selecting the tab whose panel holds a match. A test would need to drive the browser's find bar.
- `aria-selected`, `aria-controls`, `aria-disabled`, and `aria-orientation`, which testdriver can't read.
- The suggested rendering's details, such as the strip's border and the selected tab's underline.
- The parser's tree for content other than tabs and panels written directly in a tabs element.
