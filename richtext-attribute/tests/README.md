# Richtext attribute: tests

Conformance tests for the [Richtext attribute spec](../spec/), for browsers that implement it. They test the spec, not
the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it.

`resources/fixture.js` has helpers that the tests share. A polyfill reacts to a changed attribute on a mutation
observer, at the end of the task, so tests wait one task after changing an attribute. A browser that implements the
spec isn't affected.

| Test | What it checks |
| --- | --- |
| [allow.html](https://github.com/arronei/HTML-Additions/blob/main/richtext-attribute/tests/allow.html) | `richtext-allow`: absent allows every format, empty allows none, and each token allows its format and no other. A format that isn't allowed is removed and its visible text kept, in HTML and Markdown. Unknown tokens are ignored, and `format()` refuses a disallowed format without firing `beforeinput`. |
| [editing.html](https://github.com/arronei/HTML-Additions/blob/main/richtext-attribute/tests/editing.html) | The user's own input, sent by `testdriver.js`: typing fires a cancelable `beforeinput` then `input` on the textarea, canceling stops the edit, the bold shortcut fires `formatBold`, the shortcut for a disallowed format does nothing, `maxlength` stops typing at the limit in visible text, `change` fires when focus leaves after an edit, Tab leaves the field from a paragraph, a list item, or a table cell, Ctrl+] and Ctrl+[ nest and un-nest list items, Ctrl+Z undoes typing and each `format()` call with `historyUndo`, Ctrl+Y redoes with `historyRedo`, and setting `value` clears the undo history. |
| [form-attributes.html](https://github.com/arronei/HTML-Additions/blob/main/richtext-attribute/tests/form-attributes.html) | `wrap="hard"` adds no newlines to the submitted value in either state, and `dirname` sends the field's direction, taken from the visible text when `dir` is `auto`, so markup before right-to-left text doesn't count. |
| [format.html](https://github.com/arronei/HTML-Additions/blob/main/richtext-attribute/tests/format.html) | `format()` applies every format to the selection in HTML and Markdown, toggles it off again or switches a list's kind or a heading's level, returns `false` for a disabled, read-only, or fieldset-disabled field, fires a cancelable `beforeinput` before the change and `input` after, with the matching Input Events `inputType` (`list` picks ordered or unordered from `ordered`) and the `href` as `data` for a link, removes the links the selection touches when `link` has no `href`, sets or changes an ordered list's `start`, nests and un-nests the selected list items with `indent` and `outdent` (which need `list` allowed and aren't states), is stopped by canceling, throws a `TypeError` for a missing or out of range option, returns `false` for a name that isn't a format token, input type names included, `formats` names the allowed formats that apply at the selection, in the spec's order, and `formatOptions()` gives a link's `href`, a heading's level, the innermost list's kind, and whether code is a block, or `null` when the format doesn't apply or isn't allowed. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/richtext-attribute/tests/idl.html) | `richText` reflects `richtext`, limited to known values, so `"richText" in textarea` detects support. `richTextAllow` is a `DOMTokenList` that stays in step with `richtext-allow`. A textarea with no state formats nothing. |
| [length.html](https://github.com/arronei/HTML-Additions/blob/main/richtext-attribute/tests/length.html) | `textLength` counts visible text, with one character between each two runs, blocks, rows, and cells, and one for each line break, and not tags, markers, or a link's URL. `required` treats a value with no visible text as empty, and a value with some as not. |
| [sanitize.html](https://github.com/arronei/HTML-Additions/blob/main/richtext-attribute/tests/sanitize.html) | Setting `value`, and the default value, removes event handlers, other attributes, scripts, styles, images, frames, form controls, and link URLs that aren't `https:`, `http:`, `mailto:`, `tel:`, or relative, and nothing runs. Allowed and relative links are kept as written. Raw HTML in Markdown is sanitized like any other HTML, and the tags GFM filters, such as `<script>`, stay text. |
| [selection.html](https://github.com/arronei/HTML-Additions/blob/main/richtext-attribute/tests/selection.html) | `selectionStart`, `selectionEnd`, `setSelectionRange()`, and `select()` count visible text in both states, setting `value` puts the caret at the end, `focus()` keeps the selection, with blocks and line breaks one apart, and clamp to the text length. `valueText` is the visible text in both states, as long as `textLength`, and slicing it by the offsets gives the selected text. `setRangeText()` replaces visible text as plain text, joins blocks it crosses, turns newlines into line breaks, sets the selection by `selectMode`, fires no events, and throws `IndexSizeError` when the start is after the end. |
| [state.html](https://github.com/arronei/HTML-Additions/blob/main/richtext-attribute/tests/state.html) | Changing `richtext` between `html` and `markdown` converts the content. Removing it leaves a plain textarea holding the serialized source. Adding it parses the text. An invalid value is no state. Changing `richtext-allow` sanitizes the content again. |
| [value.html](https://github.com/arronei/HTML-Additions/blob/main/richtext-attribute/tests/value.html) | `value` reads back in the canonical form for every version 1 format, in HTML and Markdown, and is stable. Spaces move out of the edges of bold, italic, and links, and adjacent bold or italic spans merge. Markdown is written so a GFM reader reads it back: `*` for italic inside a word, inline HTML for emphasis that delimiters can't express, and `\\&` before text that looks like a character reference; and Markdown is read as GFM reads it. The content model is enforced: whitespace collapses, empty blocks go, paragraphs in a list item and blocks in a table cell become line-separated inline content, inline code is text only, and table rows are padded or cut to the header's width. An ordered list keeps a valid start number, from `start` in HTML or its first number in Markdown, and its items are numbered on from it; any other `start` is dropped. The child text is the default value, is parsed in the field's format, is submitted with the form, and comes back on reset. |

## Manual tests

[paste-manual.html](https://github.com/arronei/HTML-Additions/blob/main/richtext-attribute/tests/paste-manual.html) needs
a person, because a script can't put formatted content on the clipboard. Copy formatted content from another page, and
paste it into three fields. The page says what each should keep, and that canceling `beforeinput` stops a paste.

## With the polyfill

`node tools/run-tests.mjs --polyfill richtext-attribute` runs these tests against the polyfill. Two tests fail, both
because a script can't change what the browser counts as a missing value: `required` for a table with only empty
cells, and for an empty list item. See [the polyfill's notes](../polyfill/#where-the-polyfill-differs-from-the-spec).
