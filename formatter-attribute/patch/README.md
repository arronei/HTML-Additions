# Try The `formatter` attribute in Chromium

This folder holds a Chromium patch that implements [The `formatter` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`formatter-attribute.patch`](formatter-attribute.patch) · <a href="formatter-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=formatter-attribute), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | Verified 2026-12-17: it applied, built, and passed 49 of 49 tests |
| Runtime flag | `FormatterAttribute` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 49/49 proposal tests; web_tests: All 4 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 289 tests ran as expected (286 passed, 3 didn't), 23 didn't: New failures: fast/forms/select/option-strip-whitespace.html, fast/forms/select/menulist-deselect-update.html, fast/forms/select/select-item-background-clip.html, fast/forms/select/select-writing-direction-natural.html, fast/forms/select/basic-selects.html, fast/forms/select/select-style.html, fast/forms/select/select-change-listbox-size.html, fast/forms/select/select-visual-hebrew.html, fast/forms/select/menulist-popup-type-ahead-style-change.html, fast/forms/select/select-autofilled.html, fast/forms/select/menulist-clip.html, fast/forms/select/select-display-none-style-resolve.html, fast/forms/select/option-index.html, fast/forms/select/option-text-clip.html, fast/forms/select/disabled-select-change-index.html, fast/forms/select/select-multiple-rtl.html, fast/forms/select/listbox-scrollbar-incremental-load.html, fast/forms/select/select-text-autospace.html, fast/forms/select/listbox-bidi-align.html, fast/forms/select/select-block-background.html, fast/forms/select/select-disabled-appearance.html, fast/forms/select/menulist-appearance-none.html, fast/forms/select/menulist-option-wrap.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 285 tests ran as expected (282 passed, 3 didn't), 23 didn't: 23 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Passed: blink_perf.dom 0.1% overall (slowest story deep_tree_clonenode_html_1 6.8%). Medians of 3 rounds on a shared PC; fails above 10%. | [Details](RESULTS.md#performance) |
| Security review | Passed: The template is parsed in C++ from an author-controlled attribute. The parser is a bounded index loop over WTF::String code units (every read is checked against length; String::operator[] is bounds-checked), builds the output with StringBuilder, and never evaluates anything. The output length is about the template length plus the value length times the number of placeholders, so it is limited by attribute size: no integer overflow in practice, and StringBuilder checks its own capacity. No script runs while the entry list is built (the formdata event fires afterwards, as before), no new IPC, nothing cross-origin. Only the submitted string changes, and the page could already set that string with script. | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `formatter` attribute behind the FormatterAttribute runtime feature (implied by the Enable HTML Additions switch). When the form's entry list is built (form submission, `new FormData(form)` and the `formdata` event), the value of every formattable element is passed through the template: an `<input>` whose type's value mode is "value", a hidden `<input>` (a hidden `_charset_` input still submits the plain encoding name), each selected, enabled option of a `<select>`, the whole value of a `<textarea>` (with the line breaks `wrap=hard` adds), and the string submission value of a form-associated custom element whose class has a truthy static `formattable` property. `customElements.define()` reads `formattable` once, right after `formAssociated` and only for a form-associated class, and keeps it on the definition. `{value}` stands for the value, and a placeholder can carry the transformations `upper`, `lower` (Unicode default case conversion with no language tailoring), `trim` (ASCII whitespace) and `pad(n[,fill])` (code points, at the start, fill `0` by default), applied in order: `{value:trim:pad(6)}`. `{{` and `}}` are literal braces, an unmatched brace is literal text, and any other placeholder, including a malformed transformation, is an unknown placeholder replaced with nothing; each one is reported once per attribute value as a console warning that names the element and the placeholder. An empty value, or an empty or missing attribute, leaves the value unchanged. `formatter` reflects the content attribute, and the read-only `formattedValue` returns the formatted value (empty for input types the attribute doesn't apply to), on HTMLInputElement, HTMLSelectElement and HTMLTextAreaElement. The displayed value, `.value`, constraint validation, form state restore and the `dirname` entry are unchanged. The parser and transformations live in the new `core/html/forms/formatter_template.{h,cc}`.

### Not implemented yet

- The IDL attributes are declared directly on HTMLInputElement, HTMLSelectElement and HTMLTextAreaElement, not through a `FormatterAttribute` interface mixin as the spec writes it. Script can't tell the difference.
- A `pad` length above 1024 is treated as an unknown placeholder, which the spec allows; the number is ours (`TODO: arronei:` in formatter_template.cc).
- The console warning is deduplicated by remembering, per element, the last template that was formatted. A template set to A, then B, then A again with no formatting in between is not reported again for the second A. The warning is only checked by the manual test.
- The browser-side form data that autofill and the password manager see (`WebFormControlElement` and form extraction) still carries the plain value, as the spec's form history section requires. Nothing there was changed or checked; the manual autofill test covers it.
- Known test problem (confirmed): `form-submission.html`'s multipart subtest registers a service worker, which needs a secure context, from a plain `.html` file that wpt_internal serves over HTTP, so it fails for that reason, not the patch. The fix is renaming the test to `.https.html`, waiting on approval; the test isn't changed until then.
- No use counter.
- Not compiled or run while writing: the code was checked by reading only.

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
git checkout -b incubator/formatter-attribute 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/formatter-attribute.patch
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
- `third_party/blink/renderer/bindings/core/v8/script_custom_element_definition.cc`
- `third_party/blink/renderer/bindings/core/v8/script_custom_element_definition_builder.cc`
- `third_party/blink/renderer/bindings/core/v8/script_custom_element_definition_data.h`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/custom/custom_element_definition.h`
- `third_party/blink/renderer/core/html/custom/element_internals.cc`
- `third_party/blink/renderer/core/html/custom/element_internals.h`
- `third_party/blink/renderer/core/html/forms/formatter_template.cc`
- `third_party/blink/renderer/core/html/forms/formatter_template.h`
- `third_party/blink/renderer/core/html/forms/html_form_control_element.cc`
- `third_party/blink/renderer/core/html/forms/html_form_control_element.h`
- `third_party/blink/renderer/core/html/forms/html_input_element.cc`
- `third_party/blink/renderer/core/html/forms/html_input_element.h`
- `third_party/blink/renderer/core/html/forms/html_input_element.idl`
- `third_party/blink/renderer/core/html/forms/html_select_element.cc`
- `third_party/blink/renderer/core/html/forms/html_select_element.h`
- `third_party/blink/renderer/core/html/forms/html_select_element.idl`
- `third_party/blink/renderer/core/html/forms/html_text_area_element.cc`
- `third_party/blink/renderer/core/html/forms/html_text_area_element.h`
- `third_party/blink/renderer/core/html/forms/html_text_area_element.idl`
- `third_party/blink/renderer/core/html/forms/input_type.cc`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/formatter-attribute/README.md`
- `third_party/blink/web_tests/wpt_internal/formatter-attribute/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/formatter-attribute/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/formatter-attribute/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/formatter-attribute/form-submission.html`
- `third_party/blink/web_tests/wpt_internal/formatter-attribute/idl.html`
- `third_party/blink/web_tests/wpt_internal/formatter-attribute/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/formatter-attribute/manual/autofill-manual.html`
- `third_party/blink/web_tests/wpt_internal/formatter-attribute/manual/console-warning-manual.html`
- `third_party/blink/web_tests/wpt_internal/formatter-attribute/other-features.html`
- `third_party/blink/web_tests/wpt_internal/formatter-attribute/resources/blank.html`
- `third_party/blink/web_tests/wpt_internal/formatter-attribute/resources/echo-worker.js`
- `third_party/blink/web_tests/wpt_internal/formatter-attribute/resources/helpers.js`
- `third_party/blink/web_tests/wpt_internal/formatter-attribute/resources/restore-form.html`
- `third_party/blink/web_tests/wpt_internal/formatter-attribute/template-parsing.html`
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
out/Default/chrome --enable-blink-features=FormatterAttribute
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=FormatterAttribute node tools/run-tests.mjs formatter-attribute
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/formatter-attribute/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=FormatterAttribute wpt_internal/formatter-attribute
```

## Changes since the last patch

Brought up to the reviewed spec and tests (240 subtests): hidden inputs, `<textarea>` and form-associated custom elements that opt in with static `formattable` are now formattable; the `upper`, `lower`, `trim` and `pad(n[,fill])` transformations; `formattedValue` on input, select and textarea; `formatter` on HTMLTextAreaElement; a console warning for each unknown placeholder, once per attribute value. The template code moved from HTMLFormControlElement into the new formatter_template.{h,cc} so custom elements share it. The wpt_internal copies were resynced from the proposal's tests (now with other-features.html, resources/, manual/ and the README, REQUIREMENTS and baseline files), and edge-cases.html was updated (hidden is now formatted, the textarea test removed) and extended for pad limits, repeated unknown placeholders, define() exceptions, upgrades, non-form-associated classes and textarea.formattedValue.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "formatter-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
