# Note presentations

**Stage 0: Proposal.** [What the stages mean](../process/)

The second level of the [note element](../note-element/). The note element gives HTML footnotes, written where
they apply and collected at the end of their section. This document adds three more ways to show the same notes,
chosen in CSS without changing the markup. It is a separate document so that footnotes, which a browser could
build today, don't wait for layout that no browser has, and nothing in the note element changes.

```html
<style>
  @media (min-width: 60em) { note { float: sidenote; } }
  @media (max-width: 30em) { note { float: popover; } }
</style>
<article>
  <p>Rust was first released in 2015.<note>Version 1.0. Earlier builds date from 2012.</note> It is ...</p>
</article>
```

- `float: sidenote` puts a note in the inline-end margin, level with the line that has its mark. It is 12em wide
  unless styled, takes no room from the text, and moves down when it would overlap the sidenote before it.
- `float: popover` hides a note until the reader activates its mark, then opens it beside the mark. Escape, a
  click outside, or the mark again closes it.
- In print, footnotes go to the foot of the page that has their mark, and popover notes become footnotes.
- A browser with only the note element drops both values, so the note stays a footnote.
  `@supports (float: sidenote)` tests for this document.

The spec's [alternate proposals](spec/#alternate-proposals) cover keeping all of this in the note element
document, making it a CSS proposal, a `note-display` property, and popover notes written with the `popover`
attribute. Its [open issues](spec/#open-issues) ask about a sidenote's width and side, find-in-page in hidden
popover notes, and where this should be reviewed.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [polyfill/](polyfill/) | A working JavaScript implementation, a live demo, and tests. |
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
