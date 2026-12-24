# The `tree` element

**Stage 0: Proposal.** [What the stages mean](../process/)

The `<tree>`, `<branch>`, and `<leaf>` elements make a tree view, such as a file explorer or nested navigation. A
`<branch>` holds a `<label>`, which is its row, and the branches and leaves nested inside it, and the user can open
and close it, even when it is empty. A `<leaf>` holds only its `<label>`. Together they are the tree's items.
There are no IDs or ARIA attributes to write. A `<label>` that is a row names its item and has no labeled
control, as in the tabs proposal, and nothing changes for a `<label>` anywhere else.

```html
<tree aria-label="Project files">
  <branch open>
    <label>📁 src <span class="badge">3 changes</span></label>
    <branch open>
      <label>📁 components</label>
      <leaf>
        <label>
          📄 <strong>Tree.js</strong> <small>Modified 2 min ago</small>
          <button aria-label="More actions for Tree.js">⋯</button>
        </label>
      </leaf>
      <leaf><label>📄 Tabs.js</label></leaf>
    </branch>
    <leaf><label>📄 index.js</label></leaf>
  </branch>
  <branch><label>📁 drafts</label></branch>      <!-- empty, and still a branch -->
  <leaf disabled><label>🔒 .env</label></leaf>
</tree>
```

- The tree is one stop in the tab order, not a focus trap. Tab moves in, to the first item or the
  one you left, and Tab again moves out. Up and Down move between rows, Right and Left open and close branches and
  move between levels, Home and End go to the ends, `*` opens the sibling branches, and typing jumps to a name.
- The browser works out the `tree` and `treeitem` roles, expanded state, level, set size, and position from the
  nesting.
- `disabled` items can be focused, and a disabled branch can be opened, but they can't be activated.
- A cancelable `beforetoggle` fires at a branch before the user, or script through `branch.open`, opens or closes it, `toggle` fires at a branch that
  opens or closes, and `activate` at an item on Enter, Space, or a click on its row. Unless canceled,
  activating follows the row's link or toggles the branch.
- A row holds text, icons, badges, and any number of links and buttons, such as rename and delete. They are
  reached with Tab from the row, and the buttons in other rows are skipped.
- `branch::tree-toggle` styles the disclosure toggle and `branch::tree-group` the nested items. `:open`
  matches an open branch, and the `tree-level()` CSS function gives each item's depth for
  indenting.
- Find-in-page and fragment links open the branches around their target.
- Without support, two lines of CSS show the rows as an outline with every branch open.

Selecting items and marking the current one are left for later. They are a second document,
[Tree selection](../tree-selection/), which adds `selectable`, `selected`, `current`, the `change` event, and
`expand="click"` on top of this one; the spec's [For later](spec/#later) section says what it holds. A navigation
tree marks its current page with `aria-current="page"` on the link until then.

Loading a branch's items from a URL the first time it opens, with a `src` attribute on the branch, is left for
later too. The same section describes it, the full design is kept under the spec's
[alternate proposals](spec/#alt-lazy), and the polyfill has it behind a switch. Checkable trees are another idea for later.

The spec's [alternate proposals](spec/#alternate-proposals) say why there are two item elements and not one `<entry>`
that works out whether it is a folder, why they are `<branch>` and `<leaf>` and not `<folder>`, `<group>`, `<ti>`,
`<treeitem>`, `<node>`, or `<item>`, and why the proposal doesn't reuse `<details>` or `<option>`.
Its [open issues](spec/#open-issues) list what is still undecided, including what `beforetoggle` should cover.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../#tests). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=tree-element), and the [patch file](patch/tree-element.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 19 automated checks read NOT SUPPORTED, the 1 check of behavior the feature mustn't change reads UNCHANGED, and the 14 checks by eye are disabled. |
| [Polyfill demo](polyfill/demo.html) | See the spec's examples working in any browser, on the polyfill. |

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
