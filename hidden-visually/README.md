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
- `visually-until-focus` also shows while it is the target of a fragment link, and while a popover it opened is
  showing, so a visually hidden menu button stays put while its menu is open.
- The `:revealed` pseudo-class matches a `visually-until-focus` element while it is shown, for any of those three
  reasons, so one rule styles the shown state.
- `element.hidden` returns `"visually"` or `"visually-until-focus"`, as it returns `"until-found"` today.
- Find-in-page skips visually hidden text, but selection and copy include it, in both the plain text and the HTML
  on the clipboard. The HTML keeps the `hidden="visually"` attribute.
- Browsers without support treat the new keywords as plain `hidden`, so the content is hidden from everyone until the
  polyfill loads.
- The user agent rule is the same CSS as the class, so author rules that set `position` or `width` can still undo it.
  The companion CSS proposal, [`visibility: visually-hidden`](https://github.com/arronei/CSS-Additions/tree/main/visibility-visually-hidden),
  does the job in one value that only `visibility` undoes, and the rule could switch to it.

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
