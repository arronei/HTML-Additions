# Tree element: tests

Conformance tests for the [Tree element spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Some use
`testdriver.js` to click, press keys, and read the accessibility tree. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/idl.html) | `HTMLTreeElement`, `HTMLBranchElement`, and `HTMLLeafElement`: `selectable`, `open`, `selected`, `current`, and `disabled` reflect, `items` is a live collection, `level`, `parentItem`, and `branch` come from the nesting, and `expandAll()` and `collapseAll()`. |
| [selection.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/selection.html) | `selected` only counts in a selectable tree, a single tree keeps the latest selected item, a tree has one current item, and the two are independent. |
| [events.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/events.html) | A cancelable `beforetoggle` fires before the user opens or closes a branch. `toggle` fires a task later, coalesced. Neither bubbles. `change` fires for the user's selection, not for script. `activate` fires on a click, toggles a branch unless canceled, follows a row's link, and skips disabled items. |
| [keyboard.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/keyboard.html) | The tree is one tab stop, entered at the current, selected, or last focused item. Arrow keys, Home, End, Enter, Space, `*`, and type-ahead. Selecting with Space, Shift+arrows, and Control+A. A row's control is reached with Tab from that row only. |
| [pointer.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/pointer.html) | `expand="click"` makes a plain click on a branch's row open it. Clicking selects without opening, Control and Shift clicks extend the selection, double-click activates, the toggle opens without selecting, and a control in a row keeps its click. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/rendering.html) | Only items in open branches show, rows stack in order and indent by level, and `tree-level()` gives the level. `:open`, `:selected`, `:current-item`, `::tree-toggle`, and `::tree-group`. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/accessibility.html) | The tree and treeitem roles, an item named by its row, and the row the browser provides when there is no label. |
| [revealing.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/revealing.html) | A fragment link to an item, or to an element in a closed branch, opens every branch around it. |
| [lazy.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/lazy.html) | Level 1.1: a branch with `src` loads its items when it first opens, keeps only items, runs no scripts, and fires `load` or `error`. `load()` and `loadState`. |

[resources/tree.js](resources/tree.js) has the helpers they share, and
[resources/items.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/resources/items.html)
is the fragment that `lazy.html` loads.

## Not covered

These need a browser's own features, so they aren't automated yet:

- Find-in-page opening the branches around a match. A test would need to drive the browser's find bar.
- `aria-level`, `aria-setsize`, `aria-posinset`, `aria-expanded`, `aria-selected`, and `aria-current`, which
  testdriver can't read.
- The suggested rendering's details, such as the toggle's glyph and the selected row's colors.
- Shift+click ranges across branches that open or close between the two clicks, and Control+Shift+Home and End.
