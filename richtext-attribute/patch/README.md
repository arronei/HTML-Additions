# Try The `richtext` attribute in Chromium

This folder holds a Chromium patch that implements [The `richtext` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`richtext-attribute.patch`](richtext-attribute.patch) · <a href="richtext-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=richtext-attribute), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | **Builds; not tested yet.** It applied and built with every other patch on the revision above. Test results show here as they come in. |
| Runtime flag | `RichTextAttribute` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 114/339 proposal tests; web_tests: 2 tests ran as expected, 10 didn't: New failures: wpt_internal/richtext-attribute/sanitize.html, wpt_internal/richtext-attribute/form-attributes.html, wpt_internal/richtext-attribute/locked.html, wpt_internal/richtext-attribute/value.html, wpt_internal/richtext-attribute/length.html, wpt_internal/richtext-attribute/selection.html, wpt_internal/richtext-attribute/allow.html, wpt_internal/richtext-attribute/format.html, wpt_internal/richtext-attribute/state.html, wpt_internal/richtext-attribute/editing.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `richtext` attribute on `<textarea>`, behind the `RichTextAttribute` runtime feature (implied by HTMLAdditions). Its content model works, but editing isn't finished yet.

**What is still to come**

- The field shows its content as plain visible text. Formatting, `format()`, keyboard editing, undo and the clipboard are still to come.
- That work is planned as the last task, after the full build.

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
- `setRangeText()` and typing replace ranges of the content as plain text.

**Unchanged from before**

- `richText`, `richTextAllow`, `format()`'s argument checks, `formats` and `formatOptions()` are as before.

### Not implemented yet

- Not built or tested yet: this version was written on Chromium 1e0e8cc03e61 and needs a rebase onto the current revision, a build and a test run.
- A drag from another editable region of the page is copied, not moved; the spec only asks that a drag within the field moves.
- A Shift+click that extends the selection leaves a range, so it doesn't open a link either.
- In a code block, a point after an element's children counts as the end of the block.
- Markdown is a subset of GFM: lazy continuation lines are approximated, tabs are expanded only in a line's leading whitespace, and link destinations aren't percent-encoded.
- Input method text, list markers and table cell borders are checked only by manual tests.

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
git fetch origin 1e0e8cc03e61c0029281d3878fa1d25c2400d044
git checkout -b incubator/richtext-attribute 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/richtext-attribute.patch
```

[`apply-patches.py`](https://github.com/arronei/project-incubator/blob/main/tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
with other HTML Additions patches made on the same day: list them all in one command, or run it again for each. Every patch
carries the same **Enable HTML Additions** switch for `chrome://flags`, and where two patches add entries to the same spot in
one of Chromium's lists, the script keeps both. It stops only on a conflict that needs a person.

The patch may also apply to a newer Chromium. If the script stops on a conflict, run `git am --abort` and use the
revision above.

The patch changes these files:

- `chrome/browser/about_flags.cc`
- `chrome/browser/flag-metadata.json`
- `chrome/browser/flag_descriptions.h`
- `third_party/blink/renderer/bindings/generated_in_core.gni`
- `third_party/blink/renderer/bindings/idl_in_core.gni`
- `third_party/blink/renderer/core/accessibility/blink_ax_event_intent.cc`
- `third_party/blink/renderer/core/dom/opaque_range.cc`
- `third_party/blink/renderer/core/editing/commands/clipboard_commands.cc`
- `third_party/blink/renderer/core/editing/commands/editor_command.cc`
- `third_party/blink/renderer/core/editing/commands/style_commands.cc`
- `third_party/blink/renderer/core/editing/commands/undo_stack.cc`
- `third_party/blink/renderer/core/editing/editor.cc`
- `third_party/blink/renderer/core/editing/ime/cached_text_input_info.cc`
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
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_summary_element.cc`
- `third_party/blink/renderer/core/html/html_summary_element.h`
- `third_party/blink/renderer/core/html/keywords.json5`
- `third_party/blink/renderer/core/page/drag_controller.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/README.md`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/allow.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/clipboard.https.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/csp.html`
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
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/resources/submitted.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/sanitize-attacks.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/sanitize-elements.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/sanitize-urls.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/sanitize.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/selection.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/state.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/structure.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/style-formats.html`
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
