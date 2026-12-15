# The `scrollsync` attribute

**Stage 0: Proposal.** [What the stages mean](../process/)

The `scrollsync` attribute makes scroll containers scroll together. Every element with the same value is in one
group, and scrolling any of them scrolls the rest, in the same frame.

```html
<!-- A side-by-side diff: both panes keep the same offset, down and sideways -->
<pre scrollsync="diff">…old version…</pre>
<pre scrollsync="diff">…new version…</pre>

<!-- An editor and its longer preview: the same proportion of the scroll range, vertically only -->
<textarea scrollsync="doc" scrollsyncmode="proportional" scrollsyncaxis="block"></textarea>
<div scrollsync="doc" scrollsyncmode="proportional" scrollsyncaxis="block">…</div>
```

- **`scrollsync`** names the group. It works like a radio button's `name`: the same value in the same tree.
- **`scrollsyncmode`** is `offset` (the default), for the same distance from the start, or `proportional`, for the
  same proportion of the scroll range. Panes use `proportional` only if both are.
- **`scrollsyncaxis`** is `both` (the default), `block`, or `inline`. An axis is kept in step between two panes only
  if both sync it.
- On the `<html>` element, it applies to the viewport.

## Compared with CSS

The same idea as CSS properties is drafted in
[CSS Scroll Synchronization](https://github.com/arronei/CSS-Additions/tree/main/scroll-sync), in CSS-Additions:
`.diff pre { scroll-sync: --diff; }`. Both specs have the same behavior, and differ only in how a group is written.
[This spec's "CSS properties" section](https://arronei.github.io/HTML-Additions/scrollsync-attribute/spec/#alt-css)
summarizes the differences, and the
[CSS spec's comparison](https://arronei.github.io/CSS-Additions/scroll-sync/spec/#comparison) has the full table. In
short, CSS can turn syncing off in a media query, reuse one name in repeated components with `scroll-sync-scope`, and
put one element in a different group on each axis. The attribute keeps the relationship in the markup, like a radio
button's `name`.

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

To regenerate the spec's images, run `node tools/scrollsync-screenshots.mjs` from the repository root.

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
