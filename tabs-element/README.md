# The `tabs` element

**Stage 0: Proposal.** [What the stages mean](../process/)

The `<tabs>` and `<tab>` elements make tabs, nested like `<details>` and `<summary>`: each `<tab>` holds its own
`<label>` and its own content, so there are no IDs, `for` attributes, or ARIA roles to wire up.

```html
<tabs>
  <tab open>
    <label>Overview</label>
    <p>A lightweight tent for two.</p>
  </tab>
  <tab>
    <label>Specs</label>
    <table>…</table>
  </tab>
  <tab disabled>
    <label>Reviews</label>
    <p>No reviews yet.</p>
  </tab>
</tabs>
```

- The browser lays out the labels in a tab strip and shows only the open tab's content. One tab is always open: the
  one marked `open`, or else the first that isn't disabled. Opening a tab closes the others.
- The tablist, tab, and tabpanel roles, `aria-selected`, and the keyboard come built in. The strip is one tab stop,
  the arrow keys move between tabs and stop on disabled ones without opening them, and Home and End go to the ends.
  `orientation="vertical"` puts the strip at the side and uses the up and down arrows.
  `activation="manual"` makes the arrow keys only move focus, and Enter or Space opens the focused tab, for
  tabs whose content is slow or costly to show.
- `tabs.selectedIndex`, `tabs.selectedTab`, and `tab.open` read and change the open tab. `toggle` fires at the tabs
  that open and close, and `change` fires at `<tabs>` when the user picks a tab.
- Find-in-page and fragment links open the tab that holds their target.
- `tabs::tab-list` styles the strip, `tab::tab-panel` the panel, `tab:open` the open tab, and `tab > label` the tabs.
- Without support, every label and its content show in order, and a few lines of CSS make them read as sections.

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
