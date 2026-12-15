# Visually hidden content

**Stage 0: Proposal.** [What the stages mean](../process/)

Two new keywords of the `hidden` attribute hide content from sight but leave it in the accessibility tree, so screen
readers still read it:

```html
<a href="/report.pdf" target="_blank">
  Annual report <span hidden="visually">(opens in a new tab)</span>
</a>

<a href="#main" hidden="visually-until-focus">Skip to content</a>
```

- They replace the `.sr-only` / `.visually-hidden` CSS class that sites copy today. The user agent style sheet does
  the same thing: the element takes up no space and is clipped to nothing, but it is still rendered.
- `visually-until-focus` shows the element while it, or something inside it, has focus. That suits skip links.
  `visually` stays hidden, which suits a native checkbox whose label draws the box.
- `element.hidden` returns `"visually"` or `"visually-until-focus"`, as it returns `"until-found"` today.
- Find-in-page skips visually hidden text, but selection and copy include it.
- Browsers without support treat the new keywords as plain `hidden`, so the content is hidden from everyone until the
  polyfill loads.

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
