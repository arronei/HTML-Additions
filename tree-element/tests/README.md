# Tree element: tests

Conformance tests for the [Tree element spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is
  manual, and what the spec leaves open.
- [baseline-passes.json](baseline-passes.json) is empty: no subtest passes in a browser without the feature. If one does, it is
  broken: `node tools/run-tests.mjs --baseline tree-element/`, in a stock Chrome, fails and names it.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only, with a PASS, FAIL, or NOT SUPPORTED check where script can see the behavior and a check by eye where it can't. Checks by eye are disabled where the feature isn't there. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how. Some use
`testdriver.js` to click, press keys, and read the accessibility tree. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/idl.html) | The four interfaces, their constructors, and which members each has: `open` and `disabled` as booleans, `items` as a live collection, `level` and `parentItem` from the nesting, and `expandAll()` and `collapseAll()`. Custom element reactions, and parsing. |
| [events.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/events.html) | A cancelable `beforetoggle` fires before the user opens or closes a branch, and before the `open` IDL attribute does, but not for `setAttribute()`, `expandAll()`, or `collapseAll()`. `toggle` fires a task later, coalesced. Neither bubbles. `activate` fires on a click, toggles a branch unless canceled, follows a row's first link, and skips disabled items. The attributes and the order of the three, and listeners that change the branch themselves. |
| [keyboard.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/keyboard.html) | The tree is one tab stop, entered at the first item and afterwards at the last focused one. Arrow keys, also in right-to-left trees, Home, End, `*`, and one type-ahead letter. Enter and Space activate. A row's controls, however many, are reached with Tab from that row only, and keep their own keys. |
| [type-ahead.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/type-ahead.html) | Several letters, digits and punctuation, case, the pause that empties the buffer, a buffer for each tree, and what isn't type-ahead: Space, `*`, and keys with Control or Alt. |
| [focus.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/focus.html) | Focus from script, the active item after its branch closes or items are moved or removed, where focus goes then, two trees, Shift+Tab, and controls added later. |
| [pointer.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/pointer.html) | A click on the toggle opens a branch without activating it, a click anywhere else in the row activates it, a disabled branch can be focused and opened but not activated, and a link, field, or other control in a row keeps its click. |
| [rows.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/rows.html) | Which `label` is the row, that a row has no labeled control, a click on it that isn't passed on, the row of an item with no `label`, and a tree inside a `label`. |
| [stray.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/stray.html) | An item that is in no tree is an ordinary block with no toggle, focus, or role, and its `label` works as usual, until it moves into a tree. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/rendering.html) | Only items in open branches show, rows stack in order and indent by 1.25em a level, and `tree-level()` gives the level. The other default styles, the focus indicator around the row, and `:open`. |
| [pseudo-elements.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/pseudo-elements.html) | `::tree-toggle` and `::tree-group`: the selectors, their boxes, clicks on a styled toggle, and `tree-level()` on them. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/accessibility.html) | The tree and treeitem roles, an item named by its row, the row the browser provides when there is no label, the controls in a row, and an author's `role` and `aria-label`. |
| [revealing.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/revealing.html) | A fragment link to an item, or to an element in a closed branch, opens every branch around it, fires `toggle` but no `beforetoggle`, scrolls to it, and leaves stray branches alone. |
| [examples.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/examples.html) | The spec's examples, and its fallback styles, which mustn't apply. |
| [reftests/](https://github.com/arronei/HTML-Additions/tree/main/tree-element/tests/reftests) | How it looks, against a reference: the default styles, a styled `::tree-group`, the spec's styling example, and stray items. |

[resources/tree.js](resources/tree.js) has the helpers they share.

Selecting items, the current item, the `change` event, and `expand="click"` are tested with the second document,
in [tree-selection/tests](../../tree-selection/tests/).

## Manual tests

Some requirements have no web-exposed API. These pages are in WPT's manual test format: open them in the browser and follow
their steps. Each one checks first that the browser has the feature, and fails at once, with its buttons disabled, if not.

| Test | What it checks |
| --- | --- |
| [manual/rendering-manual.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/manual/rendering-manual.html) | The toggle's glyphs, also right to left, the focus indicator, an author's style that takes it away, and the spec's styling example. |
| [manual/find-in-page-manual.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/manual/find-in-page-manual.html) | Find-in-page finds the items of a closed branch and opens the branches around the match. |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/manual/assistive-technology-manual.html) | Level, set size, position, expanded, and disabled states, the group, the expand and collapse actions, and the "Item" row, in a screen reader or the accessibility tree. |

## With the polyfill

40 of the 173 subtests are expected failures: 19 are a **limit of script** (`tree-level()`, the pseudo-elements, trusted events), 16 a **polyfill
gap** (`:open`, the interfaces, a row's labeled control, stray branches), and 5 a **polyfill bug**. [REQUIREMENTS.md](REQUIREMENTS.md#polyfill-results) lists
each one with its label, and the [polyfill README](../polyfill/README.md#where-the-polyfill-differs-from-the-spec) says how the polyfill differs.
