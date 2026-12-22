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
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/idl.html) | `HTMLTreeElement`, `HTMLBranchElement`, and `HTMLLeafElement`: `open` and `disabled` reflect, only a branch has `open`, `items` is a live collection, `level`, `parentItem`, and `branch` come from the nesting, and `expandAll()` and `collapseAll()`. |
| [events.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/events.html) | A cancelable `beforetoggle` fires before the user opens or closes a branch, and before the `open` IDL attribute does, but not for `setAttribute()`, `expandAll()`, or `collapseAll()`. `toggle` fires a task later, coalesced. Neither bubbles. `activate` fires on a click, toggles a branch unless canceled, follows a row's link, and skips disabled items. |
| [keyboard.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/keyboard.html) | The tree is one tab stop, entered at the first item and afterwards at the last focused one. Arrow keys, Home, End, `*`, and type-ahead. Enter and Space activate. A row's controls, however many, are reached with Tab from that row only. |
| [pointer.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/pointer.html) | A click on the toggle opens a branch without activating it, a disabled branch can be focused and opened but not activated, and a control in a row keeps its click. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/rendering.html) | Only items in open branches show, rows stack in order and indent by level, and `tree-level()` gives the level. An item written inside a leaf shows as plain content and is not part of the tree. `:open`, `::tree-toggle`, and `::tree-group`. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/accessibility.html) | The tree and treeitem roles, an item named by its row, and the row the browser provides when there is no label. |
| [revealing.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/revealing.html) | A fragment link to an item, or to an element in a closed branch, opens every branch around it. |
| [lazy.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/lazy.html) | For later, not part of the spec yet: a branch with `src` loads its items when it first opens, keeps only items, runs no scripts, and fires `load` or `error`. `load()` and `loadState`. |

[resources/tree.js](resources/tree.js) has the helpers they share, and
[resources/items.html](https://github.com/arronei/HTML-Additions/blob/main/tree-element/tests/resources/items.html)
is the fragment that `lazy.html` loads.

Selecting items, the current item, the `change` event, and `expand="click"` are tested with the second document,
in [tree-selection/tests](../../tree-selection/tests/).

## Not covered

These need a browser's own features, so they aren't automated yet:

- Find-in-page opening the branches around a match. A test would need to drive the browser's find bar.
- `aria-level`, `aria-setsize`, `aria-posinset`, and `aria-expanded`, which
  testdriver can't read.
- The suggested rendering's details, such as the toggle's glyph.
