# The `richtext` attribute

**Stage 0: Proposal.** [What the stages mean](../process/)

The `richtext` attribute turns a `<textarea>` into a rich text field that is still a form control. The user formats
what they type, and the element's `value` is the whole content, serialized as HTML or Markdown.

```html
<!-- Submits body=Hello **world** -->
<textarea name="body" richtext="markdown" required></textarea>

<!-- Submits <p>Hello <strong>world</strong></p>, and only bold, italic, and links are allowed -->
<textarea name="body" richtext="html" richtext-allow="bold italic link"></textarea>
```

- **`richtext`** is `html` or `markdown`. It names the serialization of `value`. Markdown is GitHub Flavored Markdown.
- **`value`** is the only value. It is canonical, so every browser returns the same string, and it is always
  sanitized, whether the content was typed, pasted, dropped, or set by script. Form submission, reset, and
  `defaultValue` follow it.
- **`maxlength`, `minlength`, and `required`** count the visible text, not tags or Markdown markers.
- **`textarea.format("bold")`** applies a format from a page's own toolbar, and **`textarea.formats`** says which
  formats apply at the caret. **`textarea.formatOptions("heading")`** gives the details, such as `{ level: 2 }`, since
  the page can't read the content itself. **`textarea.valueText`** is the visible text, which `selectionStart` and
  `selectionEnd` count. There is no built-in toolbar.
- **`richtext-allow`** limits the formats: `bold`, `italic`, `link`, `heading`, `list`, `quote`, `code`, `table`.
  It also applies to pasted content and to `value`, which `beforeinput` alone can't restrict.
- **Locked pieces** keep what the field has no format for, such as an image, a rule, or struck, underlined, or
  superscript text. The field shows a locked piece and keeps it in `value`, and the user can move or delete it as one
  unit but can't edit it, so opening a stored document and saving it loses nothing. Each piece is held to a short list
  of elements and attributes, so it carries no script, style, `id`, or `class`. `richtext-allow` has a ninth token,
  `locked`, and a field that leaves it out drops this content instead. A paste keeps text pieces and rules but drops
  images, video, and audio, so pasting never makes a field fetch anything.
- **Locked blocks** keep a figure with its caption, a `<details>` disclosure, and a description list whole, the same
  way: shown, movable, and deletable as one unit, but not editable.
- **`textarea.lossy`** is true when the last value the field was given lost content it can't keep, such as an SVG
  drawing, and a **`contentloss`** event fires whenever a value, a paste, or a drop loses something, so a page can
  warn before a save removes it from the stored document.
- **Typing Markdown** formats the text in both states: `**word**` becomes bold, `# ` at the start of a line makes a
  heading, `- ` a list, and so on, for the allowed formats. Each is its own undo step, so one undo brings the typed
  characters back.
- **Bold and italic that are styles**, as in a paste from Google Docs, stay bold and italic. Every other style is dropped.
- **Links** are text to edit: a click places the caret, and Ctrl+click, or Command+click on macOS, opens the link in a new tab.
  In a readonly field a click opens it.
- **`document.execCommand()`** inserts plain text in the field, and never markup or a format: `insertHTML` does nothing.
- A browser without support shows a plain `<textarea>` holding the same source. `"richText" in
  document.createElement("textarea")` detects support.
- Version 1 keeps an image that is already in the value, as a locked piece, but can't insert or change one.

## Why not `appearance: richtext`

`appearance` changes how a control looks. This attribute changes what the control stores, so it belongs in HTML. The
spec's [Alternate proposals](spec/#alternate-proposals) section also covers a `type` attribute (`HTMLTextAreaElement.type`
is a read-only `"textarea"`), a separate `richValue`, and a new element.

[RESEARCH.md](RESEARCH.md) has the prior art and the decisions behind this design.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which lists every requirement and the tests that check it. See [Tests](../tests/). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=richtext-attribute), and the [patch file](patch/richtext-attribute.patch). |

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
