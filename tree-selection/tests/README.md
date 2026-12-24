# Tree selection: tests

Conformance tests for the [Tree selection spec](../spec/), for browsers that implement it and the
[tree element](../../tree-element/). They test the spec, not the polyfill, and load no polyfill unless the URL has
`?polyfill`. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how. Some use
`testdriver.js` to click and press keys. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/tree-selection/tests/idl.html) | `selectable` and `expand` on the tree and `selected` and `current` on items reflect, and `selectedItems` and `currentItem`. |
| [selection.html](https://github.com/arronei/HTML-Additions/blob/main/tree-selection/tests/selection.html) | `selected` only counts in a selectable tree, a single tree keeps the latest selected item, a tree has one current item, and the two are independent. |
| [events.html](https://github.com/arronei/HTML-Additions/blob/main/tree-selection/tests/events.html) | `change` fires for the user's selection, not for script. |
| [keyboard.html](https://github.com/arronei/HTML-Additions/blob/main/tree-selection/tests/keyboard.html) | Tab enters at the current or selected item. Selecting with Space, Shift+arrows, and Control+A. |
| [pointer.html](https://github.com/arronei/HTML-Additions/blob/main/tree-selection/tests/pointer.html) | Clicking selects without opening, Control and Shift clicks extend the selection, double-click activates, the toggle opens without selecting, and `expand="click"` makes a plain click on a branch's row open it. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/tree-selection/tests/rendering.html) | `:selected` and `:current-item` match the items. |

[resources/tree.js](resources/tree.js) has the helpers they share. It is this folder's own copy.

## Not covered

- `aria-selected`, `aria-current`, and `aria-multiselectable`, which testdriver can't read.
- The suggested colors of a selected row.
- Shift+click ranges across branches that open or close between the two clicks, and Control+Shift+Home and End.
