# Toolbar element

**Stage 0: Proposal.** [What the stages mean](../process/)

A `<toolbar>` element: a row of controls that is one stop for the Tab key, with the arrow keys moving inside it.

```html
<toolbar for="editor" overflow="menu">
  <legend>Formatting</legend>
  <fieldset aria-label="Style">
    <button type="button">Bold</button>
    <button type="button">Italic</button>
  </fieldset>
  <select aria-label="Font">…</select>
  <button type="button">Clear formatting</button>
</toolbar>
<div id="editor" contenteditable>…</div>
```

![A toolbar titled Formatting, with Bold and Italic, a line, a font select, another line, and Clear formatting.](spec/images/intro.png)

- **The keyboard** needs no script. Tab goes to the control that was used last. The arrow keys, Home, and End move, also in right-to-left
  text. A text field keeps its arrow keys, and Tab goes from it to the next control.
- **`<legend>`** names the toolbar, and **`disabled`** turns off everything in it, both as in a `<fieldset>`.
- **`orientation="vertical"`** makes a column. It only sets `flex-direction`, and the arrow keys and screen readers follow that. So a media
  query that sets `flex-direction` is enough too.
- **Groups** are `<fieldset>` elements in the toolbar. The default style draws a line in the gap between them, with `column-rule`.
- **`overflow="menu"`** puts the controls that don't fit behind a ⋮ button. They stay real controls, so a select is still a select. Without it,
  they wrap. `::overflow-button` and `::overflow-menu` style the two parts.
- **`for`** names the editor that the toolbar works on. A click on Bold then leaves the focus and the selection in the editor, and Esc goes back to it.
- A browser without the element shows the controls, and all of them work.

It starts from [Open UI's explainer](https://open-ui.org/components/toolbar.explainer/), which leaves vertical toolbars and separators open. The
[`focusgroup` attribute](https://open-ui.org/components/scoped-focusgroup.explainer/), in Chrome since version 150, has most of the keyboard behavior, and
[the spec](spec/) says how the two fit together.

## Files

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. Build it with `bikeshed spec spec/index.bs spec/index.html`. |
| [polyfill/](polyfill/) | A polyfill and the [polyfill demo](polyfill/demo.html). |
| [demo/](demo/) | The [native demo](demo/index.html), with no polyfill: checks a browser's own implementation. |
| [tests/](tests/) | Conformance tests for browsers, and [what they cover](tests/REQUIREMENTS.md). |

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
