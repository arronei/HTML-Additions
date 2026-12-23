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
| Security review | Passed: No untrusted input is parsed in C++ beyond keyword comparison and space-separated token splitting with existing SpaceSplitString. The lazily created DOMTokenList is a traced Member. No script runs during style or layout, no new IPC, nothing cross-origin. Option range checks compare uint32_t values with no arithmetic. Nothing changes when the feature is off: the IDL members are RuntimeEnabled and the only ParseAttribute branch added forwards to the base class as before. | [Details](RESULTS.md#security-review) |

## What the patch implements

A first, deliberately small patch for the richtext attribute on <textarea>. It adds the richtext and richtext-allow content attributes and the whole web-facing IDL behind the RichTextAttribute runtime feature (implied by HTMLAdditions): richText reflects richtext limited to the keywords html and markdown (anything else is no state), richTextAllow is a DOMTokenList kept in step with richtext-allow, and format(), formats, formatOptions() and valueText exist, so "richText" in a textarea detects support. format() follows the spec's first steps: it returns false for a field with no richtext state, a disabled, read-only or fieldset-disabled field, a name that isn't a format token (indent and outdent need list), or a disallowed format, and throws a TypeError for a missing or out of range heading level, table size or list start. A new RichTextFormatOptions dictionary carries the options. The rich text editing itself is not implemented yet.

### Not implemented yet

- The rich text content model: parsing and canonical serialization of HTML and GFM Markdown, sanitizing, and the content-model rules, including locked pieces (the `locked` token, the locked elements and their kept attributes, rules, U+FFFC for void pieces in the visible text, selection offsets snapping around pieces, and removing pasted images and media). `value` is still the plain textarea value in a rich text field.
- Rendering and editing of formatted content in the field (the inner editor stays plain text), the keyboard shortcuts, Tab and list nesting keys, paste, drop, copy and cut.
- `format()` makes no change and fires no `beforeinput` or `input`: after its argument checks it returns false. `formats` is always empty and `formatOptions()` always null.
- `valueText`, `textLength`, `maxlength`, `minlength`, `required` and the selection offsets don't count visible text yet; `valueText` returns the value.
- Changing `richtext` (converting between states) and changing `richtext-allow` (re-sanitizing) do nothing beyond reflection.
- Undo/redo integration, `wrap` and `dirname` handling, and accessibility mapping of the formatted content.
- Most of the proposal's tests (allow, editing, format, length, locked, sanitize, selection, state, value, form-attributes) are expected to fail until the content model lands; idl.html and edge-cases.html cover what this patch implements.
- Not verified by building: the generated dictionary binding `v8_rich_text_format_options` (listed by hand in generated_in_core.gni) and the `FrozenArray<DOMString>` getter returning `Vector<String>`.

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

[`apply-patches.py`](../../tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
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
- `third_party/blink/renderer/core/html/forms/html_text_area_element.cc`
- `third_party/blink/renderer/core/html/forms/html_text_area_element.h`
- `third_party/blink/renderer/core/html/forms/html_text_area_element.idl`
- `third_party/blink/renderer/core/html/forms/rich_text_format_options.idl`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/keywords.json5`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/README.md`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/allow.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/editing.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/form-attributes.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/format.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/idl.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/length.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/locked.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/paste-manual.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/resources/fixture.js`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/sanitize.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/selection.html`
- `third_party/blink/web_tests/wpt_internal/richtext-attribute/state.html`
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

Second patch (2026-12-17): resynced wpt_internal with the proposal's tests (the new locked.html, and sanitize.html, value.html and README.md), and noted in the code that `locked` is a richtext-allow token that format() never accepts. The content model, which every failing test needs (now including locked pieces), is still not implemented.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "richtext-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
