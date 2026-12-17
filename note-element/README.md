# The `note` element

**Stage 0: Proposal.** [What the stages mean](../process/)

The `<note>` element is a footnote or sidenote, written where it applies. The browser numbers it, puts a
reference mark where it was written, and links the mark and the note both ways:

```html
<article>
  <p>Rust was first released in 2015.<note>Version 1.0. Earlier builds date from 2012.</note> It is ...</p>
</article>
<!-- shows "2015.¹" in the text, and "¹ Version 1.0. ..." at the end of the article -->
```

- CSS chooses how notes are shown, with `float` from CSS GCPM plus two new values: `float: footnote` (the
  default) collects them at the end of their section, `float: sidenote` puts them in the margin, `float: popover`
  opens them from the mark, and `float: none` leaves them in place.
- An optional `<notes>` element says where a section's footnotes go, for example after a heading and before a
  footer. With several in one section, each shows the notes written since the one before it, so a long section
  can have endnotes after each part.
- Numbers restart in each `<article>`, `<section>`, `<aside>`, and `<nav>`. `list-style-type` picks the style,
  such as `lower-alpha` or an `@counter-style` with *, †, and ‡.
- The mark and the note's own number are in the tab order. Enter on the mark goes to the note, and Enter on the
  note's number comes back.
- A note holds phrasing content, like a `<span>`. The parser doesn't change.
- The spec has two levels. Level 1 is the elements, numbering, and footnotes at the end of a section. Level 2 adds
  sidenotes, popovers, and the page footnote area in print, which need layout no browser has yet. A browser with
  only level 1 drops `float: sidenote` and shows a footnote.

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
