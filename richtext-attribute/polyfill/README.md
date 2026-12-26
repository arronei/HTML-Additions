# `richtext` attribute polyfill

A working JavaScript implementation of [The Richtext Attribute](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [richtext-attribute.js](richtext-attribute.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `richText` natively. |
| [demo.html](demo.html) | The polyfill demo: the spec's examples, running live: a Markdown field in a form, an HTML field with a toolbar built on `format()` and `formatOptions()`, and a field limited by `richtext-allow`. |
| [test.html](test.html) | Self-checking tests for the behavior. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="richtext-attribute.js"></script>

<textarea name="body" richtext="markdown" required></textarea>
```

Fields added later, and changes to `richtext` and `richtext-allow`, are picked up by a `MutationObserver`.

## How it works

The `<textarea>` stays the form control. It is hidden, but still focusable, so form validation can point at it. A
`contenteditable` `<div>` follows it and is what the user edits. Its DOM is the content model.

Every change, whether typed, pasted, dropped, set through `value`, or made by `format()`, goes through `clean()`. It
builds a new tree from the allowed formats only, and the polyfill serializes that tree to HTML or Markdown. The
serialization is the textarea's real value, so it submits with the form. The `value` and `textLength` properties are
defined on each rich textarea, and are removed when `richtext` is.

## Run the tests

Open `test.html` in a browser, from a web server or from a file. All 24 tests pass in Chrome.

The [conformance tests](../tests/) run against the polyfill with `node tools/run-tests.mjs --polyfill richtext-attribute`
from the repository root. 1839 of 1915 pass in Chrome. The other 76 are 58 gaps and 18 bugs of the polyfill, and none is a limit of
script: see [the list](../tests/REQUIREMENTS.md#polyfill-expected-failures).

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 The `richtext` attribute | `modeOf`, `create`, `destroy`, `upgrade` |
| 2.2 The `richtext-allow` attribute | `allowedOf`, the `richTextAllow` getter |
| 2.3 The IDL attributes | the `richText`, `richTextAllow`, `format`, `formats`, and `formatOptions` definitions at the end |
| 3 The value | the `value` property in `create`, `setValue`, `sync`, and the child text handling in the observer |
| 3.1 The content model | the elements `clean` builds |
| 3.2 Canonical serialization | `model`, `serialize`, `toMarkdown`, `mdToHtml` |
| 3.3 Visible text, length, and emptiness | `visibleText`, the validity code in `sync`, the `maxlength` check in the `beforeinput` listener |
| 3.4 Sanitizing | `clean`, `cleanBlocks`, `inlineNode`, `tidy`, `safeHref`, `insertData` |
| 3.4.1 Bold and italic from a `style` attribute | `spanFormats`, called first in `clean` |
| 3.6 Changing the state | `upgrade`, `destroy` |
| 4 Editing | the `beforeinput` and `input` listeners in `create`, `apply`, `run` |
| 4.1 Restricting formats | the `beforeinput` listener and `allowedOf` check in `format` |
| 4.3 Deleting, and blocks with no text | `isOpen`, `openBlocks`, `offsetOf`, `findPoint`, and the `beforeinput` and `input` listeners in `create` |
| 4.5 Keyboard | the browser's own `contenteditable` handling |
| 4.6 Links in the field | `openLink`, and the `click`, `auxclick`, `mousedown`, `mousemove`, and `focusin` listeners in `create` |
| 4.7 The `execCommand()` method | `TEXT_COMMANDS`, `exec`, and the `Document.prototype` patches |
| 4.8 Copy, cut, and drag | `putSelection` and the `copy`, `cut`, and `dragstart` listeners in `create` |
| 4.9 The `format()` method | `format`, `apply`, `run`, `startNode`, `blocksOf`, `formats`, and `formatOptions` |
| 4.10 Selection offsets | `offsetOf`, `pointAt`, `offsets`, `setOffsets`, `setRangeText`, the `valueText` getter, and the `activeElement` patch |
| 4.11 Undo | `record`, `history`, `clearHistory`, and the `keydown` listener in `create` |
| 4.12 Other textarea attributes | the attribute copying in `refresh`, the code attributes in `sync`, `onFormData`, and `white-space` on `.richtext-hidden` |
| 5 Rendering | the `.richtext-editor` styles, and the `resize`, `field-sizing`, and font and color copying in `create` |

## Where the polyfill differs from the spec

1. **Sanitizer.** The polyfill walks the DOM itself instead of using the Sanitizer API, which isn't in every browser.
2. **Markdown.** The parser handles the version 1 formats of GFM: headings, emphasis, code, links, lists, quotes, fenced
   code, pipe tables, addresses in angle brackets, and task list items, which keep their text. It has no setext headings, indented code, reference links, or lazy lines in quotes.
   Strikethrough, images, and rules are parsed and become locked pieces. `---` under a line of text stays text. Links and images take only a simple address and no link title. Emphasis uses a regular expression with CommonMark's flanking rules checked on each match, not
   CommonMark's delimiter stack, so some nestings of `*` and `_`, such as bold inside `*…*`, read differently, and some of what the polyfill
   writes for a GFM reader doesn't read back the same in the polyfill. Raw HTML is passed to the sanitizer as inline tags only, not as HTML blocks, except locked blocks.
3. **Commands.** Bold, italic, and links use `document.execCommand`, which is deprecated but is the only built-in
   formatting API. Headings, lists, quotes, code, and tables edit the DOM directly, so the browser's undo history can't
   undo them.
4. **Typing limits.** `maxlength` stops typing, but isn't enforced on paste or drop, where it is only reported as a validity error.
5. **Disallowed formats.** A shortcut for a disallowed format is blocked when the browser fires `beforeinput` for it.
   Menus aren't changed, because the polyfill can't reach them.
6. **Styling.** The editor copies the textarea's `class` and inline `style` once, when it's created, and has a small
   default style of its own. Later changes to the textarea's classes aren't copied.
7. **Empty paragraphs.** Paragraphs, headings, and quotes with no text are in the editor but not in `value`, as the spec says. A space or line
   break at the end of a block isn't in `value` either, but the caret's offset after it still counts it.
8. **Drag and drop.** Dropped content is sanitized, but dragging text inside the editor copies it instead of moving it.
9. **Missing values.** The browser decides `valueMissing` and `:placeholder-shown` from whether the hidden `textarea`'s own string is empty, and the
   polyfill keeps the source there. A table with only empty cells, or an empty list item, has visible text of nothing, so the spec calls it
   empty, but its value isn't an empty string. The polyfill sets a custom validity message, so `checkValidity()` is
   right, but `validity.valueMissing` is `false`. A gap, not a limit: it could keep an empty string there while the value is empty.
   For the same reason `:dir()` goes by the markup. `maxlength` and `minlength` are reported before the user has edited, too, and `maxlength` doesn't stop or cut a paste.
10. **Focus and selection.** `focus()`, `blur()`, `select()`, `selectionStart`, `selectionEnd`, `setSelectionRange()`, and
    `setRangeText()` are replaced on each rich textarea so that they act on the editor, counting visible text. A focus that
    reaches the hidden textarea some other way, such as a label click, is forwarded. `document.activeElement` is patched to
    report the textarea while its editor has focus, as the spec has it. `:focus` still matches the editor, not the
    textarea, and `selectionDirection` isn't covered.
11. **Offsets are slow on long content.** Finding a point by its offset clones the content once per text node, which is
    quadratic in the content's size.
12. **Undo history.** The polyfill keeps its own undo history, because some formats change the content directly, which
    the browser's history doesn't see. It handles Ctrl+Z, Ctrl+Y, Ctrl+Shift+Z, Cmd on macOS, and a menu's undo or redo
    when the browser fires `beforeinput` for it. Each step stores the whole content, and a run of typing is one step.

13. **Locked pieces.** A locked piece is an element with `contenteditable="false"` inside the editor, so the browser
    moves the caret over it and deletes it as one unit. How it looks while selected, and how assistive technology
    reports it, are the browser's own behavior for such an element. The polyfill outlines a piece on hover only. To
    tell a paste from the same field, it compares the pasted HTML with what the field last put on the clipboard.
14. **Typing Markdown.** A list marker typed in a new quote stays as typed. The opening and closing markers have to be in the same text node, so a marker pair around
    text that is already formatted isn't seen. The browser would put the next typed character inside the new span, so
    the polyfill inserts that one character itself. Text from an input method is checked like typed text, on each
    `insertText`, not when the composition ends.
15. **Lost content.** The `contentloss` event fires from a timer, so it comes a task after the loss, as the spec says,
    but not from the spec's task source. A dropped image file isn't seen, since the polyfill only reads HTML and text.
16. **Locked blocks.** A disclosure is shown as the browser draws a `<details>`, closed unless it has `open`. In a field
    that can be edited its summary doesn't toggle it.
    A caret [beside a block](https://arronei.github.io/HTML-Additions/richtext-attribute/spec/#beside-a-block) is in an empty paragraph that the polyfill puts there
    for as long as the caret is, so the content below moves down by a line.

17. **The box.** The `textarea` itself is a hidden box of 1 pixel, and the content is drawn in the element after it. So the `textarea`'s
    own size, scroll position, and `getBoundingClientRect()` say nothing about the field. This is why all of rendering.html fails.
18. **IDL.** There is no `oncontentloss`, and assigning to `richTextAllow` throws. `format()` and `formatOptions()` don't check their arguments as Web IDL does, and
    neither does `setRangeText()` its `selectMode`. A `textarea` outside the document is a plain one.
19. **Links.** The click that the page gets at the `textarea` is an event of the polyfill's own, so its `isTrusted` is `false`. The polyfill opens a link by
    clicking an `a` element that isn't in the document, so a popup blocker or an extension can treat it as script's. In a
    readonly field the polyfill selects text itself when a drag begins on a link, because a browser drags the link instead, so text in a link there can't be dragged out.
20. **`execCommand()`.** The polyfill replaces `document.execCommand()` and `document.queryCommandEnabled()`, and passes on every call that isn't about a rich text field.
    A page that saved the originals first, or uses another document's, gets the browser's own behavior in the editor: `insertHTML` works there, and its result is sanitized.
21. **Known bugs.** Each has a subtest that is expected to fail:
    - Sanitizing: spaces around an `href` are trimmed.
    - Editing: a readonly field can be pasted into. Bold over two kinds of blocks leaves the
      second plain. A code block joined to another block loses its later lines to a block of their own. A video's controls and a summary are tab stops. Pasted
      media starts a new paragraph.
    - Script: `value = null` gives "null", the editor's own `input` event reaches the page next to the `textarea`'s, and `format()` ignores a selection that script set
      before the first focus.

The conformance tests' [list of expected failures](../tests/REQUIREMENTS.md#polyfill-expected-failures) has each one with its label.

## Notes for browser engines

- **Value.** Keep the model as the one source, and serialize on read, so `value`, form submission, and validity can't
  disagree.
- **Length and emptiness.** Compute them from the visible text, not the serialization, so `required` and `maxlength`
  match what the user sees.
- **Sanitizing.** Run the same sanitizer on every route in: typing and input methods, paste, drop, and script.
- **Commands.** Fire a cancelable `beforeinput` before every format change, whether it comes from a shortcut, a menu,
  or `format()`, so one hook restricts them all.
- **Input types.** The `InputEvent` constructor blanks an `inputType` it doesn't know, which today includes this
  spec's `formatHeading`, `formatQuote`, `formatCode`, and `insertTable`. The polyfill sets the type on the event itself.
