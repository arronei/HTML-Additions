# The `scrollsync` attribute

**Stage 0: Proposal.** [What the stages mean](../process/)

The `scrollsync` attribute makes scroll containers scroll together. It goes on a wrapper and names a group. Each
scroll container inside the wrapper with that `name` is a pane, and scrolling any pane scrolls the rest, in the same
frame.

```html
<!-- A side-by-side diff: both panes keep the same offset, down and sideways -->
<div scrollsync="diff">
  <pre name="diff">…old version…</pre>
  <pre name="diff">…new version…</pre>
</div>

<!-- An editor and its longer preview: the same proportion of the scroll range, vertically only -->
<div scrollsync="doc" scrollsyncmode="proportional" scrollsyncaxis="block">
  <textarea name="doc"></textarea>
  <div name="doc">…</div>
</div>
```

- **`scrollsync`** on the wrapper names the group. A pane joins with **`name`**, at any depth inside the wrapper. The
  nearest wrapper with the name wins, so repeated components can reuse one name.
- **`scrollsyncmode`**, on the wrapper, is `offset` (the default), for the same distance from the start, or
  `proportional`, for the same proportion of the scroll range.
- **`scrollsyncaxis`**, on the wrapper, is `both` (the default), `block`, or `inline`.
- The settings are written once, so the panes of a group can't disagree.
- A pane that joins a group that is already scrolled lines up with the pane that was scrolled last.
- A same-origin `<iframe>` can be a pane: its page scrolls with the group.
- The `<html>` element can be the wrapper and, with a matching `name`, a pane: its pane is the viewport.
- `name` keeps its other meanings, so a `<textarea>` pane is also submitted under the group's name. This and the
  earlier design, with the attributes on every pane, are discussed in the spec.

## Compared with CSS

The same idea as CSS properties is drafted in
[CSS Scroll Synchronization](https://github.com/arronei/CSS-Additions/tree/main/scroll-sync), in CSS-Additions:
`.diff pre { scroll-sync: --diff; }`. Both specs have the same behavior, and differ only in how a group is written.
[This spec's "CSS properties" section](https://arronei.github.io/HTML-Additions/scrollsync-attribute/spec/#alt-css)
summarizes the differences, and the
[CSS spec's comparison](https://arronei.github.io/CSS-Additions/scroll-sync/spec/#comparison) has the full table. In
short, CSS can turn syncing off in a media query and put one element in a different group on each axis. The attribute keeps the relationship in the markup, like a radio
button's `name`.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../tests/). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=scrollsync-attribute), and the [patch file](patch/scrollsync-attribute.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 22 automated checks read NOT SUPPORTED, the 1 check of behavior the feature mustn't change reads UNCHANGED, and the 4 checks by eye are disabled. |
| [Polyfill demo](polyfill/demo.html) | See the examples working in any browser, on the polyfill. |

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

To regenerate the spec's images, run `node tools/scrollsync-screenshots.mjs` from the repository root.

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
