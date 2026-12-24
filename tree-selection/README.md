# Tree selection

**Stage 0: Proposal.** [What the stages mean](../process/)

The second level of the [tree element](../tree-element/). The tree element gives HTML a tree the user can move
through and open and close. This document adds the two things a file explorer or a picker needs on top of that:
items the user can select to act on, and one item marked as the one the page is showing. It is a separate document
so that the tree element stays small, and nothing in the tree element changes.

```html
<tree selectable="multiple" aria-label="Project files">
  <branch open>
    <label>📁 src</label>
    <leaf current selected><label>📄 Tree.js</label></leaf>
    <leaf><label>📄 Tabs.js</label></leaf>
  </branch>
  <leaf disabled><label>🔒 .env</label></leaf>
</tree>
```

- `selectable="none|single|multiple"` on the tree says whether the user can select items. With it, a click or
  Space selects, Control and Shift clicks and Shift with the arrow keys select several, and Control+A selects
  every item. Enter or a double-click activates.
- `selected` on an item is what the user picked. `current` is the one item the page is showing, such as the open
  file. They are separate, as in a file explorer, and Tab enters the tree at the current or selected item.
- `change` fires at the tree when the user changes the selection. `selectedItems` and `currentItem` on the tree
  read the two states.
- `expand="click"` on a selectable tree makes a plain click on a branch's row open or close it as well as select
  it. Without it, only the toggle, a double-click, and the keyboard open a branch.
- `:selected` and `:current-item` match the states. The browser sets the selected and current states for
  assistive technology, and says when a tree takes several selections.

The spec's [alternate proposals](spec/#alternate-proposals) cover keeping all of this in the tree element document,
other selectors for the current item, and other ways to decide what a click on a branch does. Its
[open issues](spec/#open-issues) ask whether both `selected` and `current` are needed, and what a double-click
does when a click already expands.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [polyfill/](polyfill/) | A working JavaScript implementation, a live demo, and tests. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format. See [Tests](../tests/). |

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
