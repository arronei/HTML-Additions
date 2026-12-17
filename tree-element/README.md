# The `tree` element

**Stage 0: Proposal.** [What the stages mean](../process/)

The `<tree>` and `<entry>` elements make a tree view, such as a file explorer or nested navigation. An entry holds a
`<label>`, which is its row, and the entries nested inside it. An entry with child entries is a folder, and any
other entry is a leaf. There are no IDs or ARIA attributes to write. A `<label>` that is a row names its entry and has no labeled
control, as in the tabs proposal, and nothing changes for a `<label>` anywhere else.

```html
<tree selectable="multiple" aria-label="Project files">
  <entry open>
    <label>📁 src <span class="badge">3 changes</span></label>
    <entry open>
      <label>📁 components</label>
      <entry current selected>
        <label>
          📄 <strong>Tree.js</strong> <small>Modified 2 min ago</small>
          <button aria-label="More actions for Tree.js">⋯</button>
        </label>
      </entry>
      <entry><label>📄 Tabs.js</label></entry>
    </entry>
    <entry><label>📄 index.js</label></entry>
  </entry>
  <entry src="/fragments/node_modules.html"><label>📁 node_modules</label></entry>
  <entry disabled><label>🔒 .env</label></entry>
</tree>
```

- The tree is one stop in the tab order, not a focus trap. Tab moves in, to the current or selected entry or the
  one you left, and Tab again moves out. Up and Down move between rows, Right and Left open and close folders and
  move between levels, Home and End go to the ends, `*` opens the sibling folders, and typing jumps to a name.
- The browser works out the `tree` and `treeitem` roles, expanded state, level, set size, and position from the
  nesting.
- `selectable="none|single|multiple"` on the tree says whether the user can select entries. `selected` is what the
  user picked, and `current` is the one entry the page is showing, such as the open file. `disabled` entries can be
  focused but not selected or activated.
- A cancelable `beforetoggle` fires at a folder before the user opens or closes it, `toggle` fires at a folder that
  opens or closes, `change` at the tree when the user changes the selection, and
  `activate` at an entry on Enter, double-click, or a click in a tree that isn't selectable. Unless canceled,
  activating follows the row's link or toggles the folder.
- A row holds text, icons, badges, and at most one link or button for now, reached with Tab from the row.
- `entry::tree-toggle` styles the disclosure toggle and `entry::tree-group` the nested entries. `:open`,
  `:selected`, and `:current` match the states, and `--tree-level` holds each entry's depth for indenting.
- Find-in-page and fragment links open the folders around their target.
- Without support, two lines of CSS show the rows as an outline with every folder open.

The proposal has levels. Level 1 is all of the above except `src`. Level 1.1 adds `src`, which loads a folder's
entries from a URL the first time it opens; it is in the spec, marked as later, and the polyfill has it. Level 2
would add checkable trees and more than one control in a row.

The spec's [alternate proposals](spec/#alternate-proposals) say why the item is `<entry>` and not `<ti>` (the close
second choice), `<treeitem>`, `<node>`, or `<item>`, and why it doesn't reuse `<details>`, `<option>`, or `<label>`.
Its [open issues](spec/#open-issues) list what is still undecided, including what Enter does on a folder, whether
to keep both `selected` and `current`, and that `:current` already has another meaning in CSS.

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
