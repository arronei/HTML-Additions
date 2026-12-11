# `appearance: richtext` on `<textarea>`: prior art

Working notes, not a spec. Items marked (checked) were read or searched this session. Items marked (memory) are from
general knowledge and need a source before they go in a spec.

## What already exists

| Piece | Status | Relevance |
| --- | --- | --- |
| `contenteditable` (`true`, `plaintext-only`) | `plaintext-only` is in the HTML spec and Baseline since 2025-03 (checked) | The current way to get a rich field. Not form-associated, no `name`/`value`, no validation, no `required`, no `maxlength`. |
| `document.execCommand` | Deprecated but still the only built-in formatting API (memory) | The Editing WG's [contentEditable spec](https://www.w3.org/TR/content-editable/) is the intended replacement (checked, still a Working Draft). |
| [Input Events Level 2](https://www.w3.org/TR/input-events-2/) | Working Draft (checked) | `beforeinput` with `inputType` (`formatBold`, `insertOrderedList`, ...) and `getTargetRanges()`. This is the vocabulary a rich textarea should reuse for commands and for authors to veto them. |
| [EditContext](https://w3c.github.io/edit-context/) | Explainer now at w3c/edit-context (checked); shipped in Chromium (memory) | Text input decoupled from the DOM. For editors that draw their own view, not for a native control. |
| Form-associated custom elements / `ElementInternals` | Shipped (checked) | How libraries make a rich field submit with a form today. Shows what a native one must match: `setFormValue`, validity, `formResetCallback`. |
| [Open UI Richer Text Fields](https://open-ui.org/components/richer-text-fields.explainer) | Active, by Keith Cirkel (checked) | Not a rich editor. It adds `OpaqueRange` for `<input>`/`<textarea>` values, CSS Highlights on them, ghost-text suggestions, and a `mask` attribute. Complements this idea: a rich textarea should expose the same range primitive. |
| Sanitizer API (`setHTML`) | Shipping in browsers (memory) | The natural answer to "what does `.value` hold and is it safe". |
| Custom Highlight API, `field-sizing: content` | Shipped (memory) | Cover syntax highlighting and auto-grow, so `richtext` need not. |

## Earlier proposals for a rich text control

- W3C Bugzilla [11797](https://www.w3.org/Bugs/Public/show_bug.cgi?id=11797) and [19058](https://www.w3.org/Bugs/Public/show_bug.cgi?id=19058): a scriptable `<richtext>` widget, a text area with formatting controls above it Not rejected but deferred, to let implementations catch up on basic rich text editing: 11797 was moved to the HTML Editing APIs spec, and 19058 was resolved LATER. The discussion also suggested a `controls` attribute on `contenteditable`.
- WHATWG list, 2005 to 2006: `<htmlarea>` versus `<textarea type="text/html">` versus `contenteditable` (checked via search summary). A `textarea` with a type attribute is the closest ancestor of this idea.
- HTML WG wiki [RichTextInput03](https://www.w3.org/html/wg/wiki/RichTextInput03.html) (checked): a 2010 stub with no design. "Not clear that this merits attention without further evidence."
- W3C bugs [14554](https://www.w3.org/Bugs/Public/show_bug.cgi?id=14554) and [24169](https://www.w3.org/Bugs/Public/show_bug.cgi?id=24169): plaintext-only editable regions, which became `plaintext-only` (checked via search summary).
- Not found: any current WHATWG, WICG, or Open UI issue for a native rich text field. Worth one more search of whatwg/html issues before claiming it is unclaimed.

## Library and native-platform prior art (memory, unchecked)

- Libraries: Trix (Basecamp), Quill, ProseMirror, Lexical (Meta), TipTap, CKEditor, TinyMCE, Slate. Common lessons: each keeps its own document model because `contenteditable` DOM output differs per browser; most expose a hidden `<input>` or a custom element for form submission; Trix is closest in spirit, a custom element that mirrors into a hidden input.
- GitHub `markdown-toolbar-element`: a toolbar over a plain `<textarea>` whose value stays Markdown.
- Native toolkits: SwiftUI `TextEditor` with `AttributedString` (2025), Android `EditText` with spans. Both keep the field's value typed and separate from its serialization.

## Design questions this idea has to answer

1. **Value model.** What is `textarea.value`? Candidates: plain text (unchanged), Markdown, sanitized HTML. Keeping `.value` plain and adding a second accessor (`.html`, or `.richValue` as a sanitized fragment) keeps existing scripts working.
2. **Fallback.** `appearance` is a presentation property, so a browser that ignores `richtext` shows a normal textarea. That fits well only if the value is still meaningful as plain text.
3. **Where do the controls come from?** Built-in toolbar, keyboard shortcuts and `beforeinput` only, or author-supplied UI driving commands. A toolbar is hard to style, localize, and make accessible. A command API plus `beforeinput` is smaller.
4. **Which formats are allowed.** An author-controlled allowlist (bold, italic, lists, links) is needed. Attribute versus CSS property is open.
5. **Form behavior.** Submission (plain or the rich serialization), `required`, `maxlength` (counted over text or markup), `defaultValue`, form reset, `autocomplete`, spellcheck.
6. **Paste and drop.** Sanitize through the Sanitizer API by default. This is the main security surface.
7. **Accessibility.** Role and name exposure for a rich textbox (`aria-multiline`), announcements for format changes, and keyboard access to controls.
8. **Is `appearance` the right home?** `appearance` today changes how a control looks, not what it stores. Changing the data model through it is a stretch and CSSWG may push back. An attribute (`<textarea richtext>`, or `type`) would carry behavior with `appearance: richtext` as the styling hook. Worth deciding early.

## Decisions so far

- **Attribute, not `appearance`.** Behavior and data model belong in HTML, so this proposal lives in HTML-Additions. `appearance` stays available as an optional styling hook.
- **`<textarea richtext="html|markdown">`.** The attribute turns on rich editing and names the serialization. It is not `type`, because `HTMLTextAreaElement.type` is read-only and always `"textarea"`, and libraries test for that.
- **The name is `richtext`.** Considered and turned down: `format` (it would clash with the `format()` method, since both need `ta.format`, and it is vague next to date and number formats), `editor` (it describes the UI, not the data, and a plain textarea is an editor too), and `markup` (it suggests typing tags by hand).
- **No `richValue`.** `value` returns the whole rich content, serialized as HTML or Markdown, and setting `value` takes the same format. There is no separate plain-text value. Form submission, `defaultValue`, reset, and `required` all follow `value`, so existing scripts and forms keep working.
- **`maxlength` / `minlength`:** count visible text, not markup or markers. A server can receive a longer string than the limit, so it must not reuse `maxlength` as a length check.
- **Empty:** a value with no visible text is empty. This applies to `required` and `:placeholder-shown`.
- **Markdown dialect:** GFM by default (CommonMark plus tables, strikethrough, task lists, autolinks). GFM only in v1, and the dialect issue is closed: only tables differ, and a page that needs strict CommonMark leaves `table` out of `richtext-allow`. A `dialect` attribute or a `richtext="commonmark"` state stays a possible later addition.
- **Removing `richtext`:** the content becomes its serialized source as plain text, tags or markers included, which is what a non-supporting browser shows.
- **Switching `html` and `markdown`:** the content converts, so formatting survives. Anything Markdown cannot express is dropped to its visible text.
- **v1 formats:** bold, italic, links, headings, lists, quotes, code, and tables. No images in v1. In Markdown: emphasis, links, ATX headings, lists, block quotes, code spans and blocks, and GFM pipe tables. GFM strikethrough and task lists are parsed but v1 has no way to author them.
- **Link schemes:** `<a href>` allows `https:`, `http:`, `mailto:` and `tel:` only. Anything else, `javascript:` included, is removed on sanitize. Relative URLs (`/docs/page`, `#section`) are kept exactly as written, not resolved or dropped.
- **Restricting formats:** `beforeinput` cancellation, plus the `richtext-allow` attribute below, which is in v1. Any format change the user makes (shortcut, context menu, paste) fires a cancelable `beforeinput` with its `inputType`, and the spec defines four input types that Input Events Level 2 lacks: `formatHeading`, `formatQuote`, `formatCode`, and `insertTable`.
- **Editing commands:** a method on the textarea, e.g. `textarea.format("bold")`, using the same short names as `richtext-allow` (first drafted with `inputType` names, changed so a page uses one set of names). Only `beforeinput` and `input` events still carry the `inputType`, as Input Events requires. It fires the same cancelable `beforeinput` as a user action, so one mechanism restricts both.
- **Sanitization:** everything that enters the field is sanitized: typing, paste, drop, and setting `value` or `defaultValue`. The spec defines its own sanitizing steps for the v1 elements and attributes (a browser may use the Sanitizer API for part of the work), so `value` always returns clean, normalized HTML. Markdown input is parsed to the same model, so it is covered too. This protects the client only. Servers must still sanitize, because a client can be bypassed.
- **Normalization:** the spec defines one canonical serialization per format, so every browser returns the same `value`. For HTML: `<strong>` and `<em>` (not `<b>` and `<i>`), a fixed attribute order, and no extra whitespace. For Markdown: fixed markers, such as `**` and `_`. The spec spells out the rules.
- **Fallback and detection:** a browser without support shows raw source in a plain textarea (fine for Markdown, ugly but lossless for HTML). `HTMLTextAreaElement.richText` reflects the attribute (enumerated: `"html"`, `"markdown"`, or `""`), so `"richText" in document.createElement("textarea")` detects support.

- **Method shape:**

  ```js
  ta.format("bold");                          // toggle
  ta.format("link", { href: "https://x" });   // with arguments
  ta.format("table", { rows: 3, columns: 2 });
  ta.format("heading", { level: 2 });
  ta.format("list", { ordered: true });       // without ordered, a bulleted list
  ta.formats;   // the allowed formats that apply at the selection, e.g. ["bold", "list"]
  ta.formatOptions("list");   // their details, in the shape format() takes: { ordered: true }, or null
  ```

  Names are the `richtext-allow` tokens. `formatOptions()` was added because the content isn't in the page's DOM, so a toolbar has no other way to find a heading's level, a list's kind, a link's `href`, or whether code is a block. `format()` fires the cancelable `beforeinput` and returns `false` if cancelled. Toolbars refresh `formats` on `selectionchange`.

- **Selection offsets count visible text.** `selectionStart`, `selectionEnd`, `setSelectionRange()`, and `setRangeText()` use positions in the visible text, so every offset is a caret position, matches `textLength` and `maxlength`, and is the same in both states. Rejected: counting the serialized `value` (positions inside tags and markers aren't caret positions, and differ between states) and making the APIs not apply (no way to save or restore the caret). Cost: `value.slice(selectionStart, selectionEnd)` no longer gives the selected text, which is a new spec issue.

- **Undo matches the textarea.** Each user change and each `format()` call is an undo step, firing `historyUndo` and `historyRedo`. Setting `value` or `defaultValue`, a form reset, and changing `richtext` or `richtext-allow` clear the history, so a draft loaded through `value` can't be undone into an empty field. Rejected: making a script's `value` an undo step, and leaving it to the browser.

- **Removing a link:** `format("link")` with no `href` removes every link the selection touches, or the link at the caret, keeping the text. Its events are `insertLink` with `data` null, so no new input type is needed. Rejected: a new `deleteLink` input type, and leaving it open.

- **List start numbers are kept.** An ordered list has a start number from 0 to 999,999,999 (the Markdown limit): `<ol start="3">` in HTML, the first item's number in Markdown, and later items are numbered on from it. `format("list", { ordered: true, start: 3 })` sets or changes it, and `formatOptions("list")` reports it. This keeps steps split by a code block numbered. Rejected: always starting at 1, and keeping it only through `value` and paste.

- **Nesting list items:** `format("indent")` nests the selected items under the item before them, and `format("outdent")` moves them out one level, taking the items after them along as their own nested list. They fire the existing `formatIndent` and `formatOutdent` input types, need `list` to be allowed, and aren't in `formats`. The keys are the platform's indent shortcuts, such as Ctrl+] and Ctrl+[. Tab still always leaves the field. Rejected: Tab indenting inside lists (a keyboard trap), and no nesting by keyboard.

- **`valueText`:** a read-only attribute holding the visible text, the string the selection offsets, `textLength`, and `maxlength` count, so `valueText.slice(selectionStart, selectionEnd)` is the selected text. For a plain textarea it is the value. The name was chosen over `visibleText` and `selectedText`.

- **Copying from a Markdown field:** the clipboard's `text/plain` is the selection's Markdown, so pasting into a plain field keeps the markers. `text/html` is the sanitized HTML in both states, and an HTML field's `text/plain` is the visible text. Rejected: visible text in both states, and a separate `text/markdown` type that almost nothing reads.

- **Other textarea attributes:** `wrap` has no effect (`wrap="hard"` would break markup on submission). `spellcheck`, `autocorrect`, and `autocapitalize` apply as for a textarea, except to code. `dirname` works as for a textarea, with `dir="auto"` taking its direction from the visible text.

- **Escaping edge cases:** spaces at the edges of bold, italic, and links move outside them; adjacent bold or italic spans merge; italic is `*` when a letter or digit touches it outside; emphasis that GFM can't read back is written as inline `<strong>` or `<em>`; and `&` is escaped before text that looks like a character reference. Raw HTML in Markdown is therefore sanitized rather than kept as text, except the tags GFM's tagfilter keeps as text, such as `<script>`.

- **Styling the content:** deferred. Version 1 content inherits `font`, `color`, and `line-height` from the textarea, and the default styles use `em` lengths and `currentColor` so they follow it. Styling parts of the content, such as `textarea::richtext(h2)`, is for a later version, worked out with the CSSWG.

## Deferred: images

Left out of v1 because they bring the most complexity (size, privacy, sanitization, upload). Decisions already made, for when they return:

- A pasted or dropped image becomes a `data:` URL in `value`. There is no upload API. An author who wants uploads cancels `beforeinput` for the paste or drop and inserts their own image with a hosted URL.
- An image counts as content, so an image-only value is not empty for `required` or `:placeholder-shown`.
- Allowed image `src` schemes are `https:` and `data:` only. Other schemes are removed on sanitize. Remote images still load and reveal the user's IP, which authors can stop by cancelling `beforeinput`.
- In Markdown they are `![alt](src)`.
- Still undecided: a size cap for `data:` URLs (the options were no cap, a browser-defined cap, or an author-set attribute, with no cap preferred).

## `richtext-allow` (in v1)

Space-separated tokens, like `class`: `<textarea richtext="html" richtext-allow="bold italic link">`.

- **Tokens:** `bold`, `italic`, `link`, `heading`, `list`, `quote`, `code`, `table`. Friendly names, not `inputType` values. Each maps to the `inputType`s and elements it covers (`bold` is `formatBold` and `<strong>`). `heading` covers all levels, `list` covers ordered and unordered, `code` covers inline and block.
- **Absent attribute:** all v1 formats are allowed. **Empty value (`richtext-allow=""`):** none, so the field is plain text in a rich wrapper. Unknown tokens are ignored.
- **Not an editing action:** a disallowed format is not offered by shortcuts or context menus, `format()` returns `false` for it, and no `beforeinput` fires. `beforeinput` still fires for allowed formats, so authors can refine further.
- **Sanitization uses the same list.** Typing, paste, drop, and setting `value` all drop disallowed formats to their visible text. The canonical `value` therefore never holds a disallowed format.
- **Changing the attribute:** content already in the field is re-sanitized against the new list, the same way a switch from `html` to `markdown` converts.
- **Script access:** `textarea.richTextAllow` is a `DOMTokenList`, like `classList`.
- **Kept in v1** (it was first flagged as likely to be pulled). `beforeinput` alone doesn't cover paste, which would need every page to write its own sanitizer; setting `value`, which fires no event; or browser menus, which can't know what a page will refuse.

## Next

The spec, polyfill, demo, and tests are written. What is still open is in the spec's **Open issues** section and its inline issues. Not yet done:

- Run the tests and the polyfill in Firefox and Safari. Everything so far ran in Chrome only.
- Search the whatwg/html issues for earlier proposals.
- Propose the four input types this spec defines (`formatHeading`, `formatQuote`, `formatCode`, `insertTable`) to Input Events.
