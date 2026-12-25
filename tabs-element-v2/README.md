# The `tabs` element, version 2

**Stage 0: Proposal.** [What the stages mean](../process/)

A second take on tabs, from the other direction to [the first proposal](../tabs-element/). There, each `<tab>` nests its
label and its content, like `<details>`. Here the tabs sit in a `<tabstrip>`, the panels in a `<tabpanels>` group, and
each `<tab for>` names its `<tabpanel id>`, the way a `<label>` names its control. The two proposals reuse some element
names for different things, so only one of them could ship. They are kept side by side to compare.

```html
<tabs>
  <tabstrip>
    <tab for="overview" selected>Overview</tab>
    <tab for="specs">Specs</tab>
    <tab for="reviews" disabled>Reviews</tab>
  </tabstrip>
  <tabpanels>
    <tabpanel id="overview">A lightweight tent for two.</tabpanel>
    <tabpanel id="specs">Weight: 1.2 kg.</tabpanel>
    <tabpanel id="reviews">No reviews yet.</tabpanel>
  </tabpanels>
</tabs>
```

- **One selection, shown twice.** The browser keeps one selected tab per `<tabs>` and writes it as two plain attributes,
  `selected` on the tab and `active` on its panel, in one step. Authors set only `selected`. One tab is always
  selected: the one marked `selected`, or else the first that isn't disabled.
- **No new CSS.** Every part is a real element in the place it is drawn, so the default style sheet is ordinary CSS:
  a flex strip, `tab[selected]`, `tabpanel[active]`, and `content-visibility: hidden` for the other panels. Authors
  move or restyle the strip and the panel area like any other box, and writing the strip after the panels gives tabs
  along the bottom.
- **IDs scoped to the widget.** `for` is looked up only among the panels of the same `<tabs>`, so the same markup can
  appear twice on a page. A tab whose panel hasn't arrived yet can still be selected, which keeps the selection steady
  while a page loads and allows panels fetched on demand.
- The tablist, tab, and tabpanel roles, `aria-selected`, `aria-controls`, and the keyboard come built in. The strip is
  one tab stop, at the selected tab or, when that is disabled, hidden, or inert, at the first tab that isn't. The arrow keys move between
  tabs and stop on disabled ones without selecting them, Home and End go to the ends, and Tab goes on into the active
  panel. `orientation="vertical"` on the strip stacks the tabs, with `flex-direction: column` in the default style sheet.
  The arrow keys and `aria-orientation` follow the layout, so a media query that sets `flex-direction` changes them too.
  `activation="manual"` on `<tabs>` makes the arrow keys only move focus.
- `tabs.selectedIndex`, `tabs.selectedTab`, `tabs.activePanel`, `tabs.select(tab)`, `tab.selected`, `tab.panel`, and
  `panel.tab` read and change the selection. `toggle` and a cancelable `beforetoggle` fire at the panels, and
  `change` fires at `<tabs>` when the user picks a tab.
- Find-in-page and fragment links select the tab whose panel holds their target. A panel's `id` is already a link
  target.
- The HTML parser adds `<tabstrip>` and `<tabpanels>` when they are left out, sorts a misplaced `<tab>` or
  `<tabpanel>` into the right one, and merges doubles, so `<tabs><tab for="a">A</tab><tabpanel id="a">…</tabpanel></tabs>`
  works. This is the one part that changes the parser, and the rest works without it.

The spec's [alternates](spec/index.bs) compare this shape with the nested one, and its open issues list what is not
settled: the parser change, the fallback without support, and the one behavior CSS can't fully explain yet.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../tests/). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=tabs-element-v2), and the [patch file](patch/tabs-element-v2.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 25 automated checks read NOT SUPPORTED, the 2 checks of behavior the feature mustn't change read UNCHANGED, and the 17 checks by eye are disabled. |
| [Polyfill demo](polyfill/demo.html) | Try the feature in any browser. It runs the polyfill, so it doesn't say whether the browser implements the spec. |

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
