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
- **`<legend>`** names the toolbar, and **`disabled`** turns off the form controls in it, both as in a `<fieldset>`.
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
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=toolbar-element), and the [patch file](patch/toolbar-element.patch). |

## License and credit

You can use, change and share anything here under the [BSD 3-Clause License](../LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Toolbar element](https://github.com/arronei/HTML-Additions/tree/main/toolbar-element) by Arron Eicholz
