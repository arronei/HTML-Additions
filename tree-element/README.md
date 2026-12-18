# The `tree` element

**Stage 0: Proposal.** [What the stages mean](../process/)

The `<tree>`, `<branch>`, and `<leaf>` elements make a tree view, such as a file explorer or nested navigation. A
`<branch>` holds a `<label>`, which is its row, and the branches and leaves nested inside it, and the user can open
and close it, even when it is empty. A `<leaf>` holds only its `<label>`. Together they are the tree's items.
There are no IDs or ARIA attributes to write. A `<label>` that is a row names its item and has no labeled
control, as in the tabs proposal, and nothing changes for a `<label>` anywhere else.

```html
<tree selectable="multiple" aria-label="Project files">
  <branch open>
    <label>📁 src <span class="badge">3 changes</span></label>
    <branch open>
      <label>📁 components</label>
      <leaf current selected>
        <label>
          📄 <strong>Tree.js</strong> <small>Modified 2 min ago</small>
          <button aria-label="More actions for Tree.js">⋯</button>
        </label>
      </leaf>
      <leaf><label>📄 Tabs.js</label></leaf>
    </branch>
    <leaf><label>📄 index.js</label></leaf>
  </branch>
  <branch src="/fragments/node_modules.html"><label>📁 node_modules</label></branch>
  <branch><label>📁 drafts</label></branch>      <!-- empty, and still a branch -->
  <leaf disabled><label>🔒 .env</label></leaf>
</tree>
```

- The tree is one stop in the tab order, not a focus trap. Tab moves in, to the current or selected item or the
  one you left, and Tab again moves out. Up and Down move between rows, Right and Left open and close branches and
  move between levels, Home and End go to the ends, `*` opens the sibling branches, and typing jumps to a name.
- The browser works out the `tree` and `treeitem` roles, expanded state, level, set size, and position from the
  nesting.
- `selectable="none|single|multiple"` on the tree says whether the user can select items. `selected` is what the
  user picked, and `current` is the one item the page is showing, such as the open file. `disabled` items can be
  focused but not selected or activated. `expand="click"` makes a plain click on a branch's row open or close it as
  well as select it.
- A cancelable `beforetoggle` fires at a branch before the user opens or closes it, `toggle` fires at a branch that
  opens or closes, `change` at the tree when the user changes the selection, and
  `activate` at an item on Enter, double-click, or a click in a tree that isn't selectable. Unless canceled,
  activating follows the row's link or toggles the branch.
- A row holds text, icons, badges, and at most one link or button for now, reached with Tab from the row.
- `branch::tree-toggle` styles the disclosure toggle and `branch::tree-group` the nested items. `:open`,
  `:selected`, and `:current-item` match the states, and the `tree-level()` CSS function gives each item's depth for
  indenting.
- Find-in-page and fragment links open the branches around their target.
- Without support, two lines of CSS show the rows as an outline with every branch open.

The proposal has levels. Level 1 is all of the above except `src`. Level 1.1 adds `src`, which loads a branch's
items from a URL the first time it opens; it is in the spec, marked as later, and the polyfill has it. Level 2
would add checkable trees and more than one control in a row.

The spec's [alternate proposals](spec/#alternate-proposals) say why there are two item elements and not one `<entry>`
that works out whether it is a folder, why they are `<branch>` and `<leaf>` and not `<folder>`, `<group>`, `<ti>`,
`<treeitem>`, `<node>`, or `<item>`, and why the proposal doesn't reuse `<details>` or `<option>`.
Its [open issues](spec/#open-issues) list what is still undecided, including whether to keep both `selected` and
`current`, and what `beforetoggle` should cover.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [polyfill/](polyfill/) | A working JavaScript implementation, a live demo, tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format. See [Tests](../#tests). |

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
