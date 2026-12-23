# Try The `clearable` attribute in Chromium

This folder holds a Chromium patch that implements [The `clearable` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`clearable-attribute.patch`](clearable-attribute.patch) · <a href="clearable-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=clearable-attribute), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | **Not built or tested yet.** Written 2026-12-23 for the revision above. Build and test results show here as they come in. |
| Runtime flag | `ClearableAttribute` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Pending: not run yet | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Pending: not run yet | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the clearable boolean attribute (reflected as clearable on HTMLInputElement, HTMLTextAreaElement and HTMLSelectElement) and its clear button. Text, search, tel, url, email, password and number inputs get the button as the last item of the text field's inner row, after the spin button; date, month, week, time and datetime-local inputs after the calendar button; a file input floats it at the inline-end edge; a textarea floats it at the top of a strip along the inline-end edge, which the inner editor keeps free with padding. The button is a user agent shadow element matched by ::clear-icon (GrayText, FieldText on hover, ButtonText in forced colors); C++ hides it where the attribute doesn't apply and keeps its slot, hidden, while the control is empty, disabled or read-only, so nothing moves. A trusted left click on it, or Delete or Backspace on a focused file control or select, runs the spec's clear: a cancelable beforeinput with inputType deleteContent (with the files in its dataTransfer for a file control), a second check, then the value is emptied (partial entries discarded, dirty flag set; a select goes back to its empty option, or a list box to nothing, marking changed options dirty), the control is focused, and input (deleteContent) and change fire. A search field's own cancel button is hidden while it has the attribute, and required doesn't hide the button. Gated on ClearableAttribute, implied by HTMLAdditions. The IDL member on HTMLInputElement, the ::clear-icon plumbing and deleteContent are byte-identical hunks shared with the rating-input patch, which leaves type=rating to that patch.

### Not implemented yet

- The drop-down and list box select have no visible button: they are cleared with Delete and Backspace only, so the select reftest and the click subtests of select.html (base-select and list box) fail.
- No file list: a file control with multiple and clearable shows a count, as today. There is no ::file-list or ::file-item, no remove buttons, no active file or arrow keys, and picking files replaces the list instead of adding to it. file-list.html, most of files.html, and examples.html's cover photo example fail.
- The cross is a text node, so `content` on ::clear-icon doesn't replace it. ::clear-icon always exists while the attribute applies, hidden while the button isn't shown.
- A textarea's slot is a fixed 1em of padding, not the used inline size of ::clear-icon, and a vertical textarea has no slot. A text field's slot does follow ::clear-icon's inline size.
- A clear isn't one step in the undo history: it sets the value. keyboard.html's two undo subtests are a "should" and give PRECONDITION_FAILED.
- Assistive technology doesn't see the button: it's aria-hidden, not a "Clear" button child of the control.
- No enlarged tap target for coarse pointers.
- The button is never left out on an autofilled control or beside a password manager's icon (the spec's "may").
- Not verified by a build: the textarea's floated, sticky button before the inner editor; that a default-handled mousedown on the button keeps the caret and the focus where they are; and that preventDefault on the click keeps a file control's picker closed.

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
git checkout -b incubator/clearable-attribute 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/clearable-attribute.patch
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
- `third_party/blink/public/devtools_protocol/domains/DOM.pdl`
- `third_party/blink/renderer/core/accessibility/blink_ax_event_intent.cc`
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/css_test_helpers.cc`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/parser/css_selector_parser.cc`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/events/input_event.cc`
- `third_party/blink/renderer/core/events/input_event.h`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/forms/clear_button_element.cc`
- `third_party/blink/renderer/core/html/forms/clear_button_element.h`
- `third_party/blink/renderer/core/html/forms/file_input_type.cc`
- `third_party/blink/renderer/core/html/forms/file_input_type.h`
- `third_party/blink/renderer/core/html/forms/html_input_element.cc`
- `third_party/blink/renderer/core/html/forms/html_input_element.idl`
- `third_party/blink/renderer/core/html/forms/html_select_element.cc`
- `third_party/blink/renderer/core/html/forms/html_select_element.h`
- `third_party/blink/renderer/core/html/forms/html_select_element.idl`
- `third_party/blink/renderer/core/html/forms/html_text_area_element.cc`
- `third_party/blink/renderer/core/html/forms/html_text_area_element.idl`
- `third_party/blink/renderer/core/html/forms/listed_element.cc`
- `third_party/blink/renderer/core/html/forms/multiple_fields_temporal_input_type_view.cc`
- `third_party/blink/renderer/core/html/forms/text_control_inner_elements.cc`
- `third_party/blink/renderer/core/html/forms/text_field_input_type.cc`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/html/shadow/shadow_element_names.json5`
- `third_party/blink/renderer/core/html/shadow/shadow_element_utils.cc`
- `third_party/blink/renderer/core/inspector/inspector_dom_agent.cc`
- `third_party/blink/renderer/core/style/computed_style_constants.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/README.md`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/clear.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/events.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/examples.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/file-list.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/file.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/files.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/idl.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/keyboard.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/manual/add-files-manual.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/manual/interaction-manual.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/manual/rendering-manual.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/pointer.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/reftests/clear-icon-color-ref.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/reftests/clear-icon-color.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/reftests/clear-icon-ref.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/reftests/clear-icon-select-ref.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/reftests/clear-icon-select.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/reftests/clear-icon.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/reftests/slot-ref.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/reftests/slot.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/resources/clear.js`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/resources/manual.js`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/select.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/slot.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/styling.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/textarea.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/types.html`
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
out/Default/chrome --enable-blink-features=ClearableAttribute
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=ClearableAttribute node tools/run-tests.mjs clearable-attribute
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/clearable-attribute/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=ClearableAttribute wpt_internal/clearable-attribute
```

## Changes since the last patch

First patch.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "clearable-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
