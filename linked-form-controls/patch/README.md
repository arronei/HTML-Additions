# Try Linked form controls: the `link` attribute in Chromium

This folder holds a Chromium patch that implements [Linked form controls: the `link` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`linked-form-controls.patch`](linked-form-controls.patch) · <a href="linked-form-controls.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=linked-form-controls), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | **Builds; not tested yet.** It applied and built with every other patch on the revision above. Test results show here as they come in. |
| Runtime flag | `LinkedFormControls` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 49/51 proposal tests; web_tests: 4 tests ran as expected, 2 didn't: New failures: wpt_internal/linked-form-controls/typing.html, wpt_internal/linked-form-controls/paste.https.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: No new parsing of untrusted input beyond comparing the link attribute string. Distribution uses WTF String substr with lengths clamped to the string sizes and maxlength checked for negative values; no raw buffers or integer overflow (lengths are bounded by maxlength and string lengths). Posted tasks hold controls with WrapPersistent and re-check isConnected and linkage before changing anything, so removal mid-operation can't leave dangling pointers. Focus only moves within one tree and form owner, in response to the user's own editing, and never across documents or shadow roots. No IPC, no cross-origin access. Script can run during the posted tasks (focus, input and change events), not during style or layout. | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `link` content attribute and its reflecting `link` IDL attribute on `<input>` and `<select>`, behind the LinkedFormControls runtime feature (implied by the Enable HTML Additions switch). Link groups are computed as the spec defines them: the linkable controls (text, search, tel and password inputs, and selects without `multiple`) in the same tree with the same `link` value and form owner, in tree order. Linked controls that share a name submit one joined entry at the first member (with at most one `dirname` entry), which `FormData` and the `formdata` event also see. While the user types, a linked text control that becomes full with the caret at the end moves focus to the next available control and selects its contents; text the user inserts (typing, pasting, dropping) that doesn't fit is spread across the following controls, stopping at a select and at a password/non-password boundary, with `input` events at each changed control and `change` at the controls focus skipped over. Backspace at the start of a control deletes from the end of the previous available control, and ArrowLeft/ArrowRight cross between text controls (reversed in right-to-left controls). The core lives in `core/html/forms/linked_form_controls.{h,cc}`, hooked from `HTMLFormElement::ConstructEntryList`, `HTMLInputElement::DefaultEventHandler` and `TextFieldInputType::FilterBeforeTextInserted`. Pasted or dropped text into a numeric link group (every linked text control has inputmode=numeric) keeps only its decimal digits (Unicode Nd) before it is inserted or distributed.

### Not implemented yet

- Picking an option from a linked `<select>`'s drop-down box doesn't advance focus yet.
- Autofill doesn't distribute a long value across the group (the spec's `move focus` = false path is not implemented), and isn't filtered to digits in a numeric link group.
- No user setting to turn off automatic focus advancement, and link groups aren't exposed to accessibility APIs.
- Distribution runs in a task posted from the editing command's text filter, which then inserts nothing. When the selection isn't collapsed, the editing command still deletes it first. A paste or drop command that hands its text to distribution (or whose text a numeric group filters to nothing) doesn't fire its own `input` event (a flag that CompositeEditCommand::AppliedEditing reads); a typing command still does.
- Values set by distribution use `SetValue()`, so they don't count as user edits for undo, and the change event the spec expects on blur for the starting control may not fire (or may fire early when focus moves during distribution).
- Drag-and-drop into a control that isn't focused is truncated as usual instead of distributed.
- The Backspace path relies on the editor carrying out the deletion at the frame selection after focus moves during the keydown default handler; not verified by a build.
- Link groups are found by walking the whole tree on each use (no group registry), which is slow for very large documents.
- Nothing here was compiled or run: everything was checked by reading.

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
git checkout -b incubator/linked-form-controls 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/linked-form-controls.patch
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
- `third_party/blink/renderer/core/editing/commands/composite_edit_command.cc`
- `third_party/blink/renderer/core/editing/commands/replace_selection_command.cc`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/forms/html_form_element.cc`
- `third_party/blink/renderer/core/html/forms/html_input_element.cc`
- `third_party/blink/renderer/core/html/forms/html_input_element.idl`
- `third_party/blink/renderer/core/html/forms/html_select_element.idl`
- `third_party/blink/renderer/core/html/forms/linked_form_controls.cc`
- `third_party/blink/renderer/core/html/forms/linked_form_controls.h`
- `third_party/blink/renderer/core/html/forms/text_field_input_type.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/linked-form-controls/README.md`
- `third_party/blink/web_tests/wpt_internal/linked-form-controls/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/linked-form-controls/form-submission.html`
- `third_party/blink/web_tests/wpt_internal/linked-form-controls/idl.html`
- `third_party/blink/web_tests/wpt_internal/linked-form-controls/keyboard-navigation.html`
- `third_party/blink/web_tests/wpt_internal/linked-form-controls/paste.https.html`
- `third_party/blink/web_tests/wpt_internal/linked-form-controls/typing.html`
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
out/Default/chrome --enable-blink-features=LinkedFormControls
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=LinkedFormControls node tools/run-tests.mjs linked-form-controls
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/linked-form-controls/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=LinkedFormControls wpt_internal/linked-form-controls
```

## Changes since the last patch

Numeric link groups: pasted or dropped text keeps only its Unicode Nd digits, and a paste filtered to nothing inserts nothing and fires no input event. A paste or drop whose text is distributed no longer fires an extra input event at the starting control. Added README.md to the wpt_internal copy, renamed paste.html to paste.https.html, and made edge-cases.html wait for the distribution task.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "linked-form-controls patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
