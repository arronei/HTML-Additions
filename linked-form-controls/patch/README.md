# Try Linked form controls: the `link` attribute in Chromium

This folder holds a Chromium patch that implements [Linked form controls: the `link` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`linked-form-controls.patch`](linked-form-controls.patch) · <a href="linked-form-controls.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=linked-form-controls), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`dc3b9634bb4664b52211370ae928274251ffc280`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280) |
| Status | **Built; passed 211 of 211 tests on 2026-12-26.** See the Checks table and the results page. |
| Runtime flag | `LinkedFormControls` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 211/211 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: All 9 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: No memory errors and no leaks under AddressSanitizer, in a one-off build with other patches and all their features on. 126 of 128 tests ran as expected; 2 didn't, and all of those also fail with every proposal feature off. 4 crashes in Chromium's debug checks are in Chromium's own list of expected crashes. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 118 tests ran as expected, 2 didn't: 2 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `link` attribute and its reflecting `link` IDL attribute on `<input>` and `<select>`, which joins controls so that typing moves from one to the next. It is behind the `LinkedFormControls` runtime feature (implied by the Enable HTML Additions switch).

**Link groups**

- A group is the linkable controls in the same tree with the same `link` value and form owner, in tree order.
- Linkable controls are text, search, tel and password inputs, and selects without `multiple`.

**Submission**

- Linked controls that share a name submit one joined entry at the first member, with at most one `dirname` entry. `FormData` and the `formdata` event also see it.

**Automatic advance**

- A linked text control that the user fills, with the caret at the end, moves focus to the next available control and selects its contents.
- So does picking an option of a linked select from its drop-down box, in a task after its `input` and `change` events.

**Text that doesn't fit**

- Text the user inserts (typing, pasting, dropping, a replacement suggestion, but not `execCommand()`) that doesn't fit is spread across the following controls at once. It stops at a select and at a password/non-password boundary.
- The editing command then inserts and deletes nothing, and fires no input event of its own.
- The changed values count as user edits (dirty flag, `minlength`). Each changed control gets a queued `input` event followed by the check for automatic advance.
- The controls in between get `change` with their user validity set. The starting control and the last target get `change` when they lose focus.
- Pasted or dropped text into a numeric link group (every linked text control has `inputmode=numeric`) keeps only its decimal digits (Unicode Nd) first.

**Keys**

- Backspace or word Backspace at the start of a control deletes from the end of the previous available control.
- Delete or word Delete at the end removes the start of the next one as an undoable edit there, firing `beforeinput` and `input` at it, without moving focus.
- ArrowLeft and ArrowRight cross between text controls, reversed in right-to-left controls.
- The keys are read with the editor's own key bindings, and `keydown` events that script dispatches do nothing.

**Where the code is**

- The core lives in `core/html/forms/linked_form_controls.{h,cc}`.
- It is hooked from `HTMLFormElement::ConstructEntryList`, `HTMLInputElement::DefaultEventHandler` and `CompositeEditCommand::AppliedEditing`, and from the select pickers (`InternalPopupMenu`, `ExternalPopupMenu`, `HTMLOptionElement::ChooseOption`).
- It is also hooked from `TextFieldInputType::FilterBeforeTextInserted`, through a `ScopedTextInsertion` set up by `TypingCommand::InsertText` and `ReplaceSelectionCommand::DoApply`.

### Not implemented yet

- Step 1 of the link group (the collected controls of a linked `collector` element) isn't in this patch: the collector-element patch, which applies on top of this one, adds it.
- Autofill doesn't distribute a long value across the group (the spec's `move focus` = false path), and isn't filtered to digits in a numeric link group.
- No user setting to turn off automatic focus advancement, and link groups aren't exposed to accessibility APIs.
- Values set by distribution use `SetValue()`, so they aren't on the undo stack. A paste or drop whose text is handed to distribution (or that a numeric group filters to nothing) still registers an undo step that changes nothing.
- Delete into the next control runs a small editing command with the frame selection moved into the next control without focusing it, and leaves the selection there so that `AppliedEditing()` doesn't move focus; the selection then goes back to the starting control. This relies on the selection canonicalizing to itself, and it fires `selectionchange` at the next control; not verified by a build.
- The Backspace path relies on the editor carrying out the deletion at the frame selection after focus moves during the keydown default handler; not verified by a build.
- Deleting to the start or end of the line (for example Command+Backspace on macOS) stays inside the control. On macOS, keys are recognized from Blink's key table, so custom Cocoa key bindings (such as Control+H) don't cross between controls.
- Picking the option that is already selected advances focus too (the spec doesn't say; REQUIREMENTS.md, Ambiguities 7).
- Every control a distribution fires `input` at is followed by the check for automatic advance, so a paste that ends exactly at the end of a control that isn't the group's last moves focus on (REQUIREMENTS.md, Ambiguities 1; the tests don't assert either reading).
- Distribution for a committed input method composition, dropped text (now also into a control that isn't focused) and spelling replacements is untested here (manual tests only).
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
git fetch origin dc3b9634bb4664b52211370ae928274251ffc280
git checkout -b incubator/linked-form-controls dc3b9634bb4664b52211370ae928274251ffc280
gclient sync
python3 path/to/apply-patches.py path/to/linked-form-controls.patch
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
- `third_party/blink/renderer/core/editing/commands/composite_edit_command.cc`
- `third_party/blink/renderer/core/editing/commands/replace_selection_command.cc`
- `third_party/blink/renderer/core/editing/commands/typing_command.cc`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/forms/external_popup_menu.cc`
- `third_party/blink/renderer/core/html/forms/html_form_element.cc`
- `third_party/blink/renderer/core/html/forms/html_input_element.cc`
- `third_party/blink/renderer/core/html/forms/html_input_element.idl`
- `third_party/blink/renderer/core/html/forms/html_option_element.cc`
- `third_party/blink/renderer/core/html/forms/html_select_element.idl`
- `third_party/blink/renderer/core/html/forms/internal_popup_menu.cc`
- `third_party/blink/renderer/core/html/forms/linked_form_controls.cc`
- `third_party/blink/renderer/core/html/forms/linked_form_controls.h`
- `third_party/blink/renderer/core/html/forms/text_control_element.h`
- `third_party/blink/renderer/core/html/forms/text_field_input_type.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/linked-form-controls/README.md`
- `third_party/blink/web_tests/wpt_internal/linked-form-controls/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/linked-form-controls/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/linked-form-controls/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/linked-form-controls/examples.https.html`
- `third_party/blink/web_tests/wpt_internal/linked-form-controls/form-submission.html`
- `third_party/blink/web_tests/wpt_internal/linked-form-controls/idl.html`
- `third_party/blink/web_tests/wpt_internal/linked-form-controls/keyboard-navigation.html`
- `third_party/blink/web_tests/wpt_internal/linked-form-controls/link-groups.html`
- `third_party/blink/web_tests/wpt_internal/linked-form-controls/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/linked-form-controls/manual/autofill-manual.html`
- `third_party/blink/web_tests/wpt_internal/linked-form-controls/manual/input-methods-and-drop-manual.html`
- `third_party/blink/web_tests/wpt_internal/linked-form-controls/manual/manual.css`
- `third_party/blink/web_tests/wpt_internal/linked-form-controls/manual/manual.js`
- `third_party/blink/web_tests/wpt_internal/linked-form-controls/manual/user-setting-manual.html`
- `third_party/blink/web_tests/wpt_internal/linked-form-controls/paste.https.html`
- `third_party/blink/web_tests/wpt_internal/linked-form-controls/resources/blank.html`
- `third_party/blink/web_tests/wpt_internal/linked-form-controls/resources/helpers.js`
- `third_party/blink/web_tests/wpt_internal/linked-form-controls/select.html`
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

Brought up to the reviewed tests (211 subtests).

**What changed**

- Delete and word Delete at the end of a control now remove the start of the next available control, as an undoable edit with its own beforeinput and input events, without moving focus.
- Backspace and the arrow keys are recognized from the editor's key bindings, so word Backspace (and Shift+Backspace) crosses too; untrusted keydown events do nothing.
- Picking an option from a linked select's drop-down box (or its base-appearance picker) advances focus in a task after its input and change events.
- Distribution now happens at once inside the insertion (through `ScopedTextInsertion`), not in a later task, so keys pressed before any task runs go where the previous one left the caret; the typing or paste command then inserts and deletes nothing (a selection is no longer deleted first) and fires no input event of its own, and text inserted by `execCommand()` isn't distributed.
- Distributed values count as user edits (minlength, dirty flag), the starting control and the last target get change when they lose focus, the controls in between get `:user-invalid` with their change event, and each changed control's input event is followed by the check for automatic advance.

**Tests**

- Resynced `wpt_internal` from the proposal's tests (README, REQUIREMENTS, baseline, manual pages, resources), and `edge-cases.html` now uses the shared helpers and covers Delete without focus events, beforeinput listeners, Shift+Backspace, `execCommand`, typing over an over-long control, fast typing, and select picks.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "linked-form-controls patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Linked form controls: the `link` attribute](https://github.com/arronei/HTML-Additions/tree/main/linked-form-controls) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
