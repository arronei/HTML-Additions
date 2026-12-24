# The `note` element

**Stage 0: Proposal.** [What the stages mean](../process/)

The `<note>` element is a footnote, written where it applies. The browser numbers it, puts a
reference mark where it was written, and links the mark and the note both ways:

```html
<article>
  <p>Rust was first released in 2015.<note>Version 1.0. Earlier builds date from 2012.</note> It is ...</p>
</article>
<!-- shows "2015.¹" in the text, and "¹ Version 1.0. ..." at the end of the article -->
```

- A note is a footnote by default, collected at the end of its section. The spec says what the reader gets in terms
  of boxes, and its section on the default style sheet lists the CSS each part needs, marking what exists and what
  would be a new CSS concept. For now `float: footnote` (the default) and `float: none` (in place) are the switch.
- An optional `<notes>` element says where a section's footnotes go, for example after a heading and before a
  footer. With several in one section, each shows the notes written since the one before it, so a long section
  can have endnotes after each part.
- Numbers restart in each `<article>`, `<section>`, `<aside>`, and `<nav>`. `list-style-type` picks the style,
  such as `lower-alpha` or an `@counter-style` with *, †, and ‡.
- The mark and the note's own number are in the tab order. Enter on the mark goes to the note, and Enter on the
  note's number comes back.
- A note holds phrasing content, like a `<span>`: links, emphasis, `<b>`, `<del>`, `<time>`, `<code>` and so on. The
  parser doesn't change.
- A note can hold another note. The inner note gets the next number and its own footnote after the outer one, and its
  mark sits inside the outer note.
- Copying follows what is displayed: a copied sentence has the mark, and the note's text comes along only when the
  notes themselves are selected.
- Left for later, with a sketch in the spec: citing one note from two places.

Sidenotes, notes that open as popovers, and footnotes at the foot of a printed page need layout no browser has yet.
They are a second document, [Note presentations](https://github.com/arronei/CSS-Additions/tree/main/note-presentations), a CSS proposal in
CSS-Additions, which adds `float: sidenote` and
`float: popover` on top of this one; the spec's [For later](spec/#later) section says what it holds. A browser
with only this document drops `float: sidenote` and shows a footnote.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../tests/). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=note-element), and the [patch file](patch/note-element.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the element isn't supported; 30 automated checks read NOT SUPPORTED, the 2 checks of the parser, which the element mustn't change, read UNCHANGED, 2 can't run without `computedRole`, and the 11 checks by eye are disabled. |
| [Polyfill demo](polyfill/demo.html) | See the examples working in any browser, on the polyfill. |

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
