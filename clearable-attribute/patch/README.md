# Try The `clearable` attribute in Chromium

This folder holds a Chromium patch that implements [The `clearable` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`clearable-attribute.patch`](clearable-attribute.patch) · <a href="clearable-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=clearable-attribute), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`dc3b9634bb4664b52211370ae928274251ffc280`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280) |
| Status | Verified 2026-12-29: it applied, built, and passed 259 of 259 tests |
| Runtime flag | `ClearableAttribute` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 259/259 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 23 tests ran as expected. 1 couldn't be fully checked, because of a precondition: keyboard.html. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: No crashes, no memory errors, and no leaks under AddressSanitizer, in a one-off build with other patches and all their features on. 259 of 261 proposal subtests and 23 of the patch's own web tests passed; leaks were looked for in the patch's own tests. The 2 others, and 1 of the patch's own tests, have a precondition that also fails without AddressSanitizer. Chromium's related tests haven't run under AddressSanitizer with this version yet. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `clearable` boolean attribute, which gives inputs, textareas and selects a clear button, gated on `ClearableAttribute`, implied by HTMLAdditions. It is reflected as `clearable` on `HTMLInputElement`, `HTMLTextAreaElement` and `HTMLSelectElement`.

**The clear button**

- It is a user agent shadow element matched by `::clear-icon`. Its cross is its content ("✕" by default, drawn by its `::before`), so `content` replaces it.
- It is drawn in `GrayText`, `FieldText` on hover, and `ButtonText` in forced colors.
- Its slot stays while the control is empty, disabled or read-only, so nothing moves: `::clear-icon` always exists, and is hidden with an `!important` rule while the button isn't shown.
- `:clearable` matches the control while the button is shown, with or without focus. It is not limited to one kind of control: each says for itself whether it has something to clear.
- `required` doesn't hide the button. A search field's own cancel button is hidden while it has the attribute.

**Where it goes**

- Text, search, tel, url, email, password and number inputs: last in the text field's inner row, after the spin button.
- Date and time inputs: after the calendar button.
- A textarea and a list box select: floated at the top of a strip along the inline-end edge. The textarea's inner editor keeps that strip free with padding as wide as `::clear-icon`.
- A drop-down select: between the selected option and the arrow, only while the button is shown. With `appearance: auto` that is in front of the arrow's space, and with `base-select` before `::picker-icon`.
- A file control: its button and status are laid out beside a slot as tall as the control.

**Clearing**

- A trusted left click on the button runs the spec's clear. So does Delete or Backspace on a focused select, or on a focused file control with no active file.
- It fires a cancelable `beforeinput` with `inputType` `deleteContent` (with the files in its `dataTransfer` for a file control), then checks a second time.
- The value is then emptied, with partial entries discarded and the dirty flag set. A select goes back to its empty option, or a list box to nothing, marking changed options dirty.
- The control is focused, and `input` (`deleteContent`) and `change` fire.
- A press on the button doesn't move the caret, select an option or open a picker.

**File list**

- A file control with `multiple` has a file list. `::file-list` holds one `::file-item` per file, each with the file's name and a remove button, `::file-item::clear-icon`, in a shadow tree of the row's own.
- A click on a remove button, or Delete or Backspace on the active file, removes that one file. It fires the same events, with only that file in the `dataTransfer`.
- The active file is moved with the arrow keys along the block axis and drawn with a focus ring. It is reset on focus, blur and any change to the files.
- A pick adds the new files to the list, skipping ones it already has, and fires nothing if it adds none.

**Stacking with other patches**

- The IDL member on `HTMLInputElement`, the `::clear-icon` plumbing, `:clearable` and `deleteContent` are byte-identical hunks shared with the rating-input patch. This patch leaves `type=rating` to that one.
- `::file-list` and `::file-item` are in hunks of their own.

### Not implemented yet

- A textarea's slot follows ::clear-icon's inline size when the textarea or the button's :hover changes, but not when only a rule for ::clear-icon changes (for example a style sheet that sets it on a textarea that is already laid out).
- An appearance: auto drop-down select doesn't count the cross in its intrinsic width, so while the cross is shown a select of auto width cuts the option text 1em earlier.
- Picked files that are "the same file" are found by path (File::HasSameSource); the name, size and last-modified fallback isn't needed for picks, which always have a path. Adding by drag and drop goes the same way. Neither can be tested without a person (manual/add-files-manual.html).
- A clear isn't one step in the undo history: it sets the value. keyboard.html's two undo subtests are a "should" and give PRECONDITION_FAILED.
- Assistive technology doesn't see the button or the file list: both are aria-hidden, not a "Clear" button child of the control, a list of named items with "Remove" buttons, and an active descendant.
- No enlarged tap target for coarse pointers, for the clear button or the remove buttons.
- The button is never left out on an autofilled control or beside a password manager's icon (the spec's "may").
- A pointerdown or mousedown listener that empties a file control as its clear button is pressed can still let the click open the file picker.
- With the attribute, a file control's button and status are in a box of their own in its shadow tree, so `inherit` on `::file-selector-button` takes a property that isn't inherited by default, such as `background-color`, from that box instead of the control. The box stays if the attribute is removed.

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
git checkout -b incubator/clearable-attribute dc3b9634bb4664b52211370ae928274251ffc280
gclient sync
python3 path/to/apply-patches.py path/to/clearable-attribute.patch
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
- `third_party/blink/public/devtools_protocol/domains/DOM.pdl`
- `third_party/blink/renderer/core/accessibility/blink_ax_event_intent.cc`
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/css_test_helpers.cc`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/parser/css_selector_parser.cc`
- `third_party/blink/renderer/core/css/properties/longhands/longhands_custom.cc`
- `third_party/blink/renderer/core/css/resolver/style_resolver.cc`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/events/input_event.cc`
- `third_party/blink/renderer/core/events/input_event.h`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/forms/clear_button_element.cc`
- `third_party/blink/renderer/core/html/forms/clear_button_element.h`
- `third_party/blink/renderer/core/html/forms/file_input_type.cc`
- `third_party/blink/renderer/core/html/forms/file_input_type.h`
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
- `third_party/blink/renderer/core/html/forms/input_type_view.cc`
- `third_party/blink/renderer/core/html/forms/input_type_view.h`
- `third_party/blink/renderer/core/html/forms/listed_element.cc`
- `third_party/blink/renderer/core/html/forms/multiple_fields_temporal_input_type_view.cc`
- `third_party/blink/renderer/core/html/forms/multiple_fields_temporal_input_type_view.h`
- `third_party/blink/renderer/core/html/forms/text_control_inner_elements.cc`
- `third_party/blink/renderer/core/html/forms/text_field_input_type.cc`
- `third_party/blink/renderer/core/html/forms/text_field_input_type.h`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/html/shadow/shadow_element_names.json5`
- `third_party/blink/renderer/core/html/shadow/shadow_element_utils.cc`
- `third_party/blink/renderer/core/inspector/inspector_dom_agent.cc`
- `third_party/blink/renderer/core/layout/forms/layout_text_control_inner_editor.cc`
- `third_party/blink/renderer/core/style/computed_style_constants.h`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/README.md`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/clear.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/clearable-pseudo.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/click-hides-button.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/events.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/examples.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/file-list.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/file-selector-button.html`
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
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/reftests/clear-icon-hidden-ref.html`
- `third_party/blink/web_tests/wpt_internal/clearable-attribute/reftests/clear-icon-hidden.html`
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

Adds the `:clearable` pseudo-class, and copies the changed tests from the proposal (238 to 261 subtests).

- Shared byte for byte with rating-input: the selector, its invalidation, and a virtual `MatchesClearablePseudo()` on form controls and input type views.
- A control's style is updated for `:clearable` when its button comes or goes, and when `disabled`, `readonly` or `clearable` changes.
- `::clear-icon` already existed while the button isn't shown. The spec now says so too.
- `content: inherit` now works only in the parts of the browser's own controls. Before, it changed for every page, and hid the "⋮" of toolbar-element's More button.

**Earlier**

A file control without the attribute keeps its ordinary shadow tree.

- Before, `::file-selector-button { background-color: inherit }` got `transparent` instead of the control's color on every file control, which made one of Chromium's own tests fail (`file-selector-button-inherit.html`).
- New web test: `file-selector-button.html`.

The clear button is made only for controls that have the attribute.

- Before, every text field, date and time field and textarea had a hidden clear button in its shadow tree, and a plain text field got a container for it. That changed the result of eight of Chromium's own editing tests on pages that don't use `clearable`.
- Setting the attribute later adds the button (and the container) and keeps the focus and selection. Removing it leaves the button with no box.
- A select still has its button in its shadow tree without the attribute, with no box.

Closed the gaps of the first patch.

**What changed**

- A select now has a visible clear button:
  - Last in a drop-down's shadow tree, before the arrow (a margin pair for appearance: auto) or `::picker-icon` (base-select), only while shown.
  - First in a list box's, floated at the top of the inline-end strip.
  - A press on it opens no picker and selects no option.
- A file control with multiple and clearable has a file list (`::file-list`, `::file-item`, and a remove button per file, `::file-item::clear-icon`, in each row's own shadow tree), an active file with the arrow keys, Delete and Backspace on it, and picks that add; the spec's remove-a-file algorithm fires beforeinput, input and change.
- The button, status and list are in a column beside the clear button's slot, which is as tall as the control.
- Also fixed: the first patch appended the clear button after the status span, which `FileStatusElement()` found as the last child, so the status text went into the button; it now finds the span.
- The cross is now the content of `::clear-icon`, drawn by its `::before`, not a text node, so `content` replaces it.
- A textarea's slot is `::clear-icon`'s inline size, in any writing mode, not a fixed 1em.
- Blink ignored `content: inherit` (`Content::ApplyInherit` was empty), so the `::before` would have drawn nothing; with the flag on it now inherits the parent's content.
- New:
  - `::file-list` and `::file-item` in `css_selector`, the parser, `rule_set` (bucketed by shadow pseudo ID, with no `PseudoId`), invalidation and `selector_checker`, in hunks apart from the shared `::clear-icon` ones.
  - Four names in `shadow_element_names`.
  - One gated branch in `StyleResolver`'s outer-scope loop.
- `content: inherit` now works when the feature is on (Blink ignored it), in a hunk shared byte for byte with rating-input, whose symbols need it too.

**Tests**

- `edge-cases.html` covers replaced content, a select that becomes a list box, the file list following multiple and clearable, an arrow with a modifier, and a control removed during a file's beforeinput.
- `wpt_internal` was already in sync with tests/ at 00a40bf.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "clearable-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [The `clearable` attribute](https://github.com/arronei/HTML-Additions/tree/main/clearable-attribute) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
