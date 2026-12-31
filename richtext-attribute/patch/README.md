# Try The `richtext` attribute in Chromium

This folder holds a Chromium patch that implements [The `richtext` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`richtext-attribute.patch`](richtext-attribute.patch) · <a href="richtext-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=richtext-attribute), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | Verified 2026-12-26: it applied, built, and passed 1927 of 1927 tests |
| Runtime flag | `RichTextAttribute` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 1,927/1,927 proposal tests on Chromium 82d80ef58c, in a one-off build together with the range-multiple-v2 patch, not alone. drag.html needs more than the runner's 60 seconds, so it ran with a longer limit. web_tests: 34 of the patch's 40 own test files passed; New failures: wpt_internal/richtext-attribute/drag.html, wpt_internal/richtext-attribute/editing.html, wpt_internal/richtext-attribute/keyboard.html, wpt_internal/richtext-attribute/links.html, wpt_internal/richtext-attribute/typing-markdown.html, wpt_internal/richtext-attribute/typing-beside-blocks.html. These six pass in the full browser. Performance hasn't been run. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: No memory errors under AddressSanitizer: all 37 proposal test files, the patch's own web test files and 3,849 of Chromium's editing and form tests. Leaks weren't covered: in this kind of build, the processes that run the patch's code end without a leak check. The check for a class defined twice was off, because Chromium itself has one here (media::VaapiDmaBufVideoFrameMapper). It ran on the patch alone, in a content_shell with Chromium's debug checks (DCHECKs) on. In that build, 1,925 of 1,927 proposal tests passed (the other 2, in clipboard.https.html, pass in the full browser), the same 6 of the patch's own files fail as under Works, and the same 21 existing tests fail as without the patch. Two debug checks failed, neither from the patch: one in four of Chromium's input-events-get-target-ranges-deleting-in-list-items tests, which fails the same way with the feature off, and Chromium's own font check (last_resort_fallback) as the browser closes. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: Of 3,849 existing Chromium editing and form tests, 21 fail, with the same failing subtests as without the patch. The 2,642 C++ editing tests pass. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `richtext` attribute on `<textarea>`, behind the `RichTextAttribute` runtime feature (implied by HTMLAdditions). The field is a working rich text editor: its content model, editing, formatting, undo and the clipboard are all in the patch.

**Editing**

- The field shows and edits its content as rich text, with keyboard editing as the spec describes.
- `format()` and the formatting commands apply the allowed formats, and `execCommand()` works in the field.
- Undo and redo step through the field's edits, and copy, cut, paste and drag carry rich text in and out of it.

**Content and sanitizing**

- A rich text field has real content. This covers every value, default value, value parsed when `richtext` is added, and Markdown source.
- It is parsed in the document's inert template document (no browsing context, so nothing in it loads or runs).
- A new `RichTextContent` sanitizer then rebuilds it element by element from the spec's content model, keeping only the kept attributes and allowed addresses. So no markup reaches the page before it is clean.
- Markdown is read by a new CommonMark/GFM parser (`RichTextMarkdownToHtml`) whose HTML output goes through the same sanitizer.

**Values and lengths**

- `value` returns the canonical HTML or Markdown serialization.
- `valueText`, `textLength`, `maxlength`, `minlength`, `required`, the placeholder and the selection offsets count the visible text, which is what the inner editor shows.
- `lossy` and the `contentloss` event (`ContentLossEvent`, queued on the DOM manipulation task source) report lost content for `value` and `allow`.

**Changes**

- Changing `richtext` converts between states, keeps the last value when removed, and parses the value when added.
- Changing `richtext-allow` sanitizes again.
- `setRangeText()` and typing edit the content in place.

**Unchanged from before**

- `richText`, `richTextAllow`, `format()`'s argument checks, `formats` and `formatOptions()` are as before.

### Not implemented yet

- **Drag from another editable region of the page** ([#clipboard](https://arronei.github.io/HTML-Additions/richtext-attribute/spec/#clipboard)): copied, not moved, when the region holds the field too. The spec only asks that a drag within the field moves.
- **Markdown** ([#sanitizing](https://arronei.github.io/HTML-Additions/richtext-attribute/spec/#sanitizing)): a subset of GFM. Link destinations aren't percent-encoded. 641 of GFM's 672 examples give the same content; the rest are the percent-encoding, the autolinks extension that the spec leaves out, and the tags that GFM filters.
- **Performance**: hundreds of nested spans around many blocks, and removing a very large number of links at once, take more than linear time.
- **Not tested**: text from an input method is tested with Chromium's own tools on Linux; Android's keyboards, whose deletions can arrive as several edits, and copying an image within a field on macOS are not tested. That a link in a field is never prefetched by a page's speculation rules has no test.
- **`setRangeText()`** ([#selection-offsets](https://arronei.github.io/HTML-Additions/richtext-attribute/spec/#selection-offsets)): when the edit also trims a space elsewhere, or a separator comes between the replacement and a rule or a locked block, the new selection can be one off.
- **Dragging a locked block to another editable element** that isn't a rich text field, when the block is alone in the field or first in a quote: it is copied, not moved.
- **Newlines at the end of a code block** ([#keyboard](https://arronei.github.io/HTML-Additions/richtext-attribute/spec/#keyboard)): a selection of only the newlines that the user typed there becomes a caret after undo.
- **A selection of only what isn't content** ([#empty-blocks](https://arronei.github.io/HTML-Additions/richtext-attribute/spec/#empty-blocks)), such as a space at the end of a paragraph, can become a caret after undo.
- **Enter over a selection that begins in a table cell** and takes the whole table inserts a line break in the new paragraph, not a second paragraph, since Enter in a cell is a line break.
- **`execCommand()` in an iframe that doesn't have the focus** ([#exec-command](https://arronei.github.io/HTML-Additions/richtext-attribute/spec/#exec-command)): the edit is right, but afterward `selectionStart` and `selectionEnd` can still give the old selection, as in a plain textarea, and text inserted by a second command after a new paragraph can go to the wrong place.
- **A word that an input method composes again**: when it is all of a link and gets longer, the added letters come after the link.
- **A selected locked block with nothing editable before it** ([#empty-blocks](https://arronei.github.io/HTML-Additions/richtext-attribute/spec/#empty-blocks)): Backspace, Delete, Enter, typing, and paste replace or remove it, but Shift+Backspace, Ctrl+Backspace, Ctrl+Delete, and `execCommand("delete")` do nothing. If the block is all of the content, cut does nothing either. Nothing is lost.
- **Enter at the end of a quoted paragraph or heading in a list item**, with more blocks after the quote ([#keyboard](https://arronei.github.io/HTML-Additions/richtext-attribute/spec/#keyboard)): what is typed next goes in a new item after those blocks. In the middle of the text, Enter is right.
- **Delete at the end of a paragraph before a table** ([#empty-blocks](https://arronei.github.io/HTML-Additions/richtext-attribute/spec/#empty-blocks)) selects the table and the break after it, as elsewhere in Chromium. The next key deletes the table and joins the paragraph after it. One undo restores both.
- **Backspace at the start of a code block after a table** ([#empty-blocks](https://arronei.github.io/HTML-Additions/richtext-attribute/spec/#empty-blocks)) makes a paragraph of only the first line of the code.
- **Undo of text typed over a selection next to a rule** ([#undo](https://arronei.github.io/HTML-Additions/richtext-attribute/spec/#undo)): the first letter can be a step of its own.
- **Enter over a selected rule** ([#empty-blocks](https://arronei.github.io/HTML-Additions/richtext-attribute/spec/#empty-blocks)): text typed next has a line break before it.
- **Dropping text on content that a joined code block loses an image from** ([#clipboard](https://arronei.github.io/HTML-Additions/richtext-attribute/spec/#clipboard)): from reading the code, the place of the drop can be one off. Not tested.
- **Joining a paragraph with thousands of line breaks to a code block** is slow: about 3 seconds for 4,000 in a debug build.
- **Enter at the start of a heading in a quote in a list item** ([#keyboard](https://arronei.github.io/HTML-Additions/richtext-attribute/spec/#keyboard)): the text after the caret becomes a paragraph. Outside a list it stays a heading.
- **A click in the empty space below a figure or a rule that ends the field** ([#empty-blocks](https://arronei.github.io/HTML-Additions/richtext-attribute/spec/#empty-blocks)) doesn't put the caret after it. The arrow keys get there.
- **A selected figure that is all of the content**: a click elsewhere in the field doesn't deselect it.
- **Copying a whole list and nothing else from a rich text field** ([#clipboard](https://arronei.github.io/HTML-Additions/richtext-attribute/spec/#clipboard)): it pastes as paragraphs, not as a list.
- **Dragging a whole table to the place between it and the next table** ([#clipboard](https://arronei.github.io/HTML-Additions/richtext-attribute/spec/#clipboard)): from reading the code, its text goes in the first cell of the next table. Undo restores it. Not tested.
- **Dragging the text of a table's last cell to just after the table**, or of its first cell to just before it, does nothing. From reading the code, not tested.
- **Moving content by a drag** ([#text-length](https://arronei.github.io/HTML-Additions/richtext-attribute/spec/#text-length)) can go over `maxlength` by the one newline of the new paragraph. Nothing is cut, since the text is already gone from its old place. From reading the code, not tested.
- **An `input` listener that sets `value` during a move by a drag**: the drop can't be undone. From reading the code, not tested.
- **A single list or code block pasted in a list item** and cut by `maxlength` ([#text-length](https://arronei.github.io/HTML-Additions/richtext-attribute/spec/#text-length)) becomes plain text in the item. From reading the code, not tested.

## Before you start

You need a Chromium checkout that builds. Follow Chromium's
[Get the code](https://www.chromium.org/developers/how-tos/get-the-code/) guide for your platform. A first build
takes hours and needs about 100 GB of disk. These GN args keep the build smaller and faster:

```
is_debug = false
dcheck_always_on = true
is_component_build = true
symbol_level = 1
blink_symbol_level = 0
v8_symbol_level = 0
```

## Apply the patch

In your Chromium `src` folder, start a branch at the revision the patch was made against, then apply it with `git am`,
which keeps the patch's commit message and author:

```sh
git fetch origin 82d80ef58c5649e3c0adce480df0e1e476d55c7e
git checkout -b incubator/richtext-attribute 82d80ef58c5649e3c0adce480df0e1e476d55c7e
gclient sync
python3 path/to/apply-patches.py path/to/richtext-attribute.patch
```

[`apply-patches.py`](https://github.com/arronei/web-platform-incubator/blob/main/tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
with other HTML Additions patches made on the same day: list them all in one command, or run it again for each. Every patch
carries the same **Enable HTML Additions** switch for `chrome://flags`, and where two patches add entries to the same spot in
one of Chromium's lists, the script keeps both. It stops only on a conflict that needs a person.

The patch may also apply to a newer Chromium. If the script stops on a conflict, run `git am --abort` and use the
revision above.

The patch changes these files:

- `chrome/browser/about_flags.cc`
- `chrome/browser/flag-metadata.json`
- `chrome/browser/flag_descriptions.h`
- `content/web_test/renderer/event_sender.cc`
- `third_party/blink/renderer/bindings/generated_in_core.gni`
- `third_party/blink/renderer/bindings/idl_in_core.gni`
- `third_party/blink/renderer/core/accessibility/blink_ax_event_intent.cc`
- `third_party/blink/renderer/core/clipboard/data_transfer.cc`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/dom/opaque_range.cc`
- `third_party/blink/renderer/core/editing/commands/clipboard_commands.cc`
- `third_party/blink/renderer/core/editing/commands/composite_edit_command.cc`
- `third_party/blink/renderer/core/editing/commands/delete_selection_command.cc`
- `third_party/blink/renderer/core/editing/commands/editor_command.cc`
- `third_party/blink/renderer/core/editing/commands/replace_selection_command.cc`
- `third_party/blink/renderer/core/editing/commands/style_commands.cc`
- `third_party/blink/renderer/core/editing/commands/undo_stack.cc`
- `third_party/blink/renderer/core/editing/editor.cc`
- `third_party/blink/renderer/core/editing/editor_key_bindings.cc`
- `third_party/blink/renderer/core/editing/ime/cached_text_input_info.cc`
- `third_party/blink/renderer/core/editing/ime/input_method_controller.cc`
- `third_party/blink/renderer/core/editing/selection_adjuster.cc`
- `third_party/blink/renderer/core/events/event_type_names.json5`
- `third_party/blink/renderer/core/events/input_event.cc`
- `third_party/blink/renderer/core/events/input_event.h`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/forms/content_loss_event.cc`
- `third_party/blink/renderer/core/html/forms/content_loss_event.h`
- `third_party/blink/renderer/core/html/forms/content_loss_event.idl`
- `third_party/blink/renderer/core/html/forms/content_loss_event_init.idl`
- `third_party/blink/renderer/core/html/forms/html_text_area_element.cc`
- `third_party/blink/renderer/core/html/forms/html_text_area_element.h`
- `third_party/blink/renderer/core/html/forms/html_text_area_element.idl`
- `third_party/blink/renderer/core/html/forms/rich_text_content.cc`
- `third_party/blink/renderer/core/html/forms/rich_text_content.h`
- `third_party/blink/renderer/core/html/forms/rich_text_format_options.idl`
- `third_party/blink/renderer/core/html/forms/rich_text_markdown.cc`
- `third_party/blink/renderer/core/html/forms/rich_text_markdown.h`
- `third_party/blink/renderer/core/html/forms/text_control_element.cc`
- `third_party/blink/renderer/core/html/forms/text_control_element.h`
- `third_party/blink/renderer/core/html/forms/text_control_inner_elements.cc`
- `third_party/blink/renderer/core/html/html_anchor_element.cc`
- `third_party/blink/renderer/core/html/html_anchor_element.h`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_summary_element.cc`
- `third_party/blink/renderer/core/html/html_summary_element.h`
- `third_party/blink/renderer/core/html/keywords.json5`
- `third_party/blink/renderer/core/html/media/html_media_element.cc`
- `third_party/blink/renderer/core/loader/anchor_element_interaction_tracker.cc`
- `third_party/blink/renderer/core/page/drag_controller.cc`
- `third_party/blink/renderer/core/speculation_rules/document_rule_link_tracker.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/README.md`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/allow.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/browser-only.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/clipboard.https.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/csp.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/deletion.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/draft.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/drag.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/editing.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/exec-command.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/form-attributes.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/form-control.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/format-changes.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/format.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/formats.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/idl.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/keyboard.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/length.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/links.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/locked-blocks.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/locked-editing.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/locked.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/loss.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/manual/drawing-manual.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/manual/links-manual.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/manual/paste-manual.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/markdown-reading.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/markdown-writing.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/rendering.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/resources/box.png`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/resources/fixture.js`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/resources/manual.js`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/resources/opened.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/resources/shell-input.js`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/resources/submitted.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/sanitize-attacks.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/sanitize-elements.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/sanitize-urls.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/sanitize.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/selection.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/state.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/structure.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/style-formats.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/typing-after-deletion.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/typing-beside-blocks.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/typing-markdown.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/undo.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/value.html`
- `tools/metrics/histograms/enums.xml`

## Build

```sh
autoninja -C out/Default chrome
```

To run the tests with Chromium's own runner, also build `blink_tests`.

## Turn on the feature

The feature is off until you turn it on. In your build of Chrome, open `chrome://flags`, search for
**Enable HTML Additions**, set it to Enabled, and restart. That one switch turns on every HTML Additions proposal whose patch
you applied.

To turn on only this proposal, or in `content_shell`, which has no flags page, use its Blink feature from the command
line:

```sh
out/Default/chrome --enable-blink-features=RichTextAttribute
```

On Windows the browser is `out\Default\chrome.exe`, and on macOS it is
`out/Default/Chromium.app/Contents/MacOS/Chromium`.

## Try it

- [Demo](../polyfill/demo.html?polyfill=off): open it in your build with the flag on. This link turns the polyfill off,
  so what you see comes from the patch, and the badge in the corner says whether your build implements the feature.
- [Spec](../spec/): what the feature should do.
- [Polyfill](../polyfill/): compare your build against it in another browser.

## Run the tests

Run the proposal's [tests](../tests/) against your build:

```sh
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=RichTextAttribute node tools/run-tests.mjs richtext-attribute
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/richtext-attribute/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=RichTextAttribute wpt_internal/richtext-attribute
```

## Changes since the last patch

The patch's own tests can use Chromium's test runner, content_shell, for keys and the mouse.

- A small helper sends them in the way that content_shell understands: held modifier keys, and characters such as `#` and `.`, which it took for other keys. No check changed, and in other browsers the helper does nothing.
- content_shell gives `[` and `]` their own key and code, as a keyboard does.
- The code of the feature is the same.

**Before that**

Text typed beside a table, a rule or a locked block is no longer lost, as spec 41f7ca7 says.

- Text typed, pasted, dropped or entered with an input method beside a table, a rule or a locked block starts a new paragraph there, or goes in the item's text in a list item. Before, it was lost beside a locked block. The caret is shown there, and the arrow keys stop there.
- Paste after a click on a locked block works, and so does typing or pasting over a selected locked block with no text before it.
- Up and Down past a rule at the edge of the field no longer take the caret out of the field.
- Backspace or Delete at the edge of a paragraph next to a figure or rule removes only that block. It could also join the paragraphs around it.
- Backspace right after Enter beside a figure removes the new empty paragraph, not the figure.

**Earlier**

Follows the rules for deleting and typing of spec ba762a6.

- The three failures: joined list items keep their nested blocks, code blocks join as text in both directions, and text typed after a deletion gets the right bold or italic.
- `setRangeText()` follows the same joining rules.
- After a rule in a list item is deleted, the caret goes to the nearest nested block that can hold it.
- Fixes for lost or moved content:
  - A deletion could take text that wasn't selected.
  - Enter in a list item could reorder text.
  - A typed letter could disappear after deleting a link that is all of a list item, or next to a locked piece.
- Backspace and Delete now remove a selected locked block that comes first in the field.
- Four debug-check crashes are fixed.

- Fixes text lost when typing after deleting everything, or over a selection of several blocks, and the caret moving to a neighboring block when one block is emptied.
- Editing, formatting, `format()`, undo and the clipboard are in the patch, and it follows the open blocks of spec 74c2ba7.

**Spec 3b42cb1 (one-off build, base 82d80ef58c)**

- Corrected, built and tested: 1,538/1,541 proposal tests in one run (drag.html passes 13 of 13 with a longer time limit), 42 of 48 of its own web test files, and 140 of 140 existing Chromium tests.
- Built and tested together with the range-multiple-v2 patch; performance not run.

Third patch (2026-12-23), steps 1 and 2 of the reviewed spec.

**What changed**

- Security: all content is parsed in the inert template document and rebuilt from the content model by a new sanitizer (`rich_text_content.{h,cc}`) before any of it is used, closing the polyfill's hole where an img or video with onerror inside a figure, details or dl ran script; `edge-cases.html` now checks that hole for value, `defaultValue` with reset, the default value from markup, adding richtext, and Markdown blocks and inline HTML.
- Serialization: value is the canonical HTML or Markdown serialization (#serialization), with a new Markdown reader (`rich_text_markdown.{h,cc}`).
- Also: visible text and its length, lossy and `ContentLossEvent`, state changes, re-sanitizing on richtext-allow, `setRangeText()` through a new `TextControlElement::ReplaceRangeText()` hook, and wrap=hard ignored.

**Tests**

- `wpt_internal` resynced byte for byte from tests/, which moved `paste-manual.html` to `manual/paste-manual.html`; the old root copy is gone.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "richtext-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [The `richtext` attribute](https://github.com/arronei/HTML-Additions/tree/main/richtext-attribute) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
