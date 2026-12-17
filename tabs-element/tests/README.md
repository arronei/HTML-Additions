# Tabs element: tests

Conformance tests for the [Tabs element spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Some use
`testdriver.js` to click, press keys, and read the accessibility tree. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element/tests/idl.html) | `HTMLTabsElement` and `HTMLTabElement`: `orientation` and `disabled` reflect, `tabs` is a live collection of the tab children, `selectedIndex` and `selectedTab` read and set the open tab, and `open` reads the open state. |
| [selection.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element/tests/selection.html) | Which tab is open: the one marked `open`, else the first that isn't disabled, else the first. Only one tab keeps `open`, and the choice updates when tabs change. |
| [events.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element/tests/events.html) | A cancelable `beforetoggle` fires at the open tab and the chosen tab before the user's choice takes effect, and canceling either keeps the open tab. `toggle` fires at the tab that closes and the one that opens, a task later and coalesced. `change` fires when the user clicks a label, not when script switches tabs. |
| [keyboard.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element/tests/keyboard.html) | The strip is one tab stop. Arrow keys move and open, wrap, and stop on disabled tabs without opening them, by orientation and direction. Home and End. With `activation="manual"`, the keys only move focus and Enter or Space opens. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element/tests/rendering.html) | Labels lay out in a row, or a column for vertical tabs, and only the open panel shows. `::tab-list`, `::tab-panel`, and `:open`. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element/tests/accessibility.html) | Labels are tabs and the open tab is a tabpanel, with names. A tab without a label gets one. |
| [revealing.html](https://github.com/arronei/HTML-Additions/blob/main/tabs-element/tests/revealing.html) | A fragment link to a tab, or to an element in a closed tab, opens it, including nested and disabled tabs. |

[resources/tabs.js](resources/tabs.js) has the helpers they share.

## Not covered

These need a browser's own features, so they aren't automated yet:

- Find-in-page opening the tab that holds a match. A test would need to drive the browser's find bar.
- The tablist role, `aria-selected`, `aria-controls`, and `aria-orientation`, which testdriver can't read.
- The suggested rendering's details, such as the strip's border and the open tab's underline.
