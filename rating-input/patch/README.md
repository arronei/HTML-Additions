# Try The `rating` input type in Chromium

This folder holds a Chromium patch that implements [The `rating` input type](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`rating-input.patch`](rating-input.patch) · <a href="rating-input.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=rating-input), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259) |
| Status | Verified 2026-12-26: it applied, built, and passed 234 of 234 tests |
| Runtime flag | `RatingInput,ClearableAttribute` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 234/234 proposal tests; web_tests: All 31 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: 334 tests ran as expected, 6 didn't: 6 of them also fail without the feature. The patch's own tests ran again on 2026-12-26, in this build and in the Default one, after a fix in the test files. Chromium's tests ran on the version before; the engine code is the same. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 303 tests ran as expected, 6 didn't: 6 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds `<input type=rating>`, a row of stars or other symbols the user picks a rating from, behind the `RatingInput` runtime feature (implied by HTMLAdditions).

**Value**

- A new `RatingInputType` (and a `kInputRating` FormControlType) gives the Rating state. The value is a number, or the empty string for no rating.
- It is sanitized by snapping to `min`, `max` and `step`, with defaults 1, 5 and 1. The step base is the minimum, halves round up, and `step=any` only clamps. Changing any of them re-snaps the value.
- `valueAsNumber`, `stepUp()` and `stepDown()` apply. `stepDown()` from no rating leaves no rating (HTML's step 10, which `InputType::ApplyStep` now runs for a rating).
- `required` fails while there is no rating, read-only bars validation, and a rating with no rating adds no form entry.

**Clicking**

- The user's own click or tap in the content box picks the least rating value at or past the point along the inline axis, right to left and vertical writing modes included.
- Clicking the current rating clears it.
- Clicks in the padding or border, label clicks, `click()` and dispatched clicks don't rate. The click focuses the rating as for any input.

**Preview**

- A mouse or pen hovering over the symbols gives a preview rating, drawn in place of the value and matched by the new `:preview` pseudo-class.
- There is none over the clear slot or the padding, while disabled or read-only, for touch, or after a click until the pointer picks another rating or leaves the row.
- The new `rating-preview: none` property (`auto | none`, not inherited) turns it off.

**Keyboard**

- ArrowRight/ArrowUp and ArrowLeft/ArrowDown (mirrored only by `direction: rtl`), Home, End, Delete and Backspace set the rating without wrapping, firing `input` then `change`.
- A read-only rating is focusable but unchangeable.

**Rendering and styling**

- It renders in a user-agent shadow tree as a row of symbols that share the content box equally at about 1.25em each, with no limit on the symbol count.
- Each symbol is drawn twice, side by side: the empty part in `color`, and the filled part (value or preview minus i, clamped to 0..1, never rounded) in `accent-color`. That is a UA gold for `auto`, and `Highlight` and `GrayText` in forced colors.
- The new `::rating-symbol` pseudo-element styles every symbol. `content` takes a string or an image (anything else is the star), and `color`, `accent-color`, the font and `opacity` apply.
- `html.css` lightens it to 0.6 opacity during a preview.

**The clear button**

- The `clearable` attribute adds a clear button in a slot after the last symbol, drawn as the new `::clear-icon` pseudo-element (U+2715 at 0.6em).
- It is shown while the rating is mutable and has a value. `required` no longer hides it.
- Clicking it fires a trusted, cancelable `beforeinput` with `inputType` `deleteContent` (a new InputEvent type) and, if not canceled and still shown, clears the rating.

**Accessibility**

- The control is a `radiogroup` named by its labels, with one radio per rating value and `aria-checked` from the value.
- Radios are named by the `list` attribute's datalist option labels, or "3 of 5".
- A "Clear rating" button is there while the button is shown.

### Not implemented yet

- Assistive technologies don't get the checked radio (or the first) as the focused item while the rating has focus (the spec's implicit aria-activedescendant), and a read-only rating has no accessible description of its value ("3.7 of 5", "No rating"). Activating a radio sets its rating.
- The radio and clear-button names ("3 of 5", "Clear rating") are new English strings with no translations, and aren't rebuilt when the element's language changes.
- `::clear-icon` always exists in the shadow tree and is hidden while the button isn't shown; the spec has it exist only while shown, so getComputedStyle(el, '::clear-icon') returns a style then too.
- Inherited properties other than color, accent-color, the font and opacity (for example visibility or text-shadow) also reach the symbols and the clear icon from `::rating-symbol` and `::clear-icon`.
- With accent-color: auto the fill is a fixed gold (#e8a317), not a color chosen to contrast with the empty color.
- A translucent fill doesn't show the empty symbol under it: the two parts are clipped side by side (REQUIREMENTS ambiguity 13, not tested).
- No dragging (optional in the spec); a press released on another symbol is a click where it's released, and there's no touch-action.
- A rating with a huge max (say 1e9) builds that many symbols and radios, as the spec sets no limit; the counts are only clamped to an int.
- Not verified by building: the new FormControlType value also needed cases in components/autofill (form_autofill_util.cc), components/optimization_guide (page_content_proto_util.cc) and chrome/browser/ui/autofill (autofill_context_menu_utils.cc); any other exhaustive switch over blink::mojom::FormControlType, CSSSelector::PseudoType or PseudoId outside the files searched would break the build. The CSSSampleId 1030 for rating-preview was picked above the other patches' ids (up to 1020) and must stay unique across stacked patches.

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
git fetch origin 37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259
git checkout -b incubator/rating-input 37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259
gclient sync
python3 path/to/apply-patches.py path/to/rating-input.patch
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
- `chrome/browser/ui/autofill/autofill_context_menu_utils.cc`
- `components/autofill/content/renderer/form_autofill_util.cc`
- `components/optimization_guide/content/browser/page_content_proto_util.cc`
- `third_party/blink/public/devtools_protocol/domains/DOM.pdl`
- `third_party/blink/public/mojom/forms/form_control_type.mojom`
- `third_party/blink/public/mojom/use_counter/metrics/css_property_id.mojom`
- `third_party/blink/public/strings/blink_strings.grd`
- `third_party/blink/renderer/core/accessibility/blink_ax_event_intent.cc`
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/css_property_equality.cc`
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/css_test_helpers.cc`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/parser/css_selector_parser.cc`
- `third_party/blink/renderer/core/css/properties/longhands/longhands_custom.cc`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/events/input_event.cc`
- `third_party/blink/renderer/core/events/input_event.h`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/forms/html_input_element.cc`
- `third_party/blink/renderer/core/html/forms/html_input_element.h`
- `third_party/blink/renderer/core/html/forms/html_input_element.idl`
- `third_party/blink/renderer/core/html/forms/input_type.cc`
- `third_party/blink/renderer/core/html/forms/input_type.h`
- `third_party/blink/renderer/core/html/forms/input_type_names.json5`
- `third_party/blink/renderer/core/html/forms/rating_input_type.cc`
- `third_party/blink/renderer/core/html/forms/rating_input_type.h`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/html/shadow/shadow_element_names.json5`
- `third_party/blink/renderer/core/html/shadow/shadow_element_utils.cc`
- `third_party/blink/renderer/core/input/mouse_event_manager.cc`
- `third_party/blink/renderer/core/inspector/inspector_dom_agent.cc`
- `third_party/blink/renderer/core/style/computed_style_constants.h`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/rating-input/README.md`
- `third_party/blink/web_tests/wpt_internal/rating-input/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/rating-input/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/autofill.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/rating-input/clearable.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/dragging.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/examples.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/idl.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/keyboard.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/manual/drawing-and-dragging-manual.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/manual/steps.js`
- `third_party/blink/web_tests/wpt_internal/rating-input/pointer.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/preview.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/accent-color-ref.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/accent-color.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/clear-icon-default-ref.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/clear-icon-default.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/clear-icon-ref.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/clear-icon.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/clear-slot-ref.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/clear-slot.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/empty-color-ref.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/empty-color.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/fill-default-symbol-ref.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/fill-default-symbol.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/fill-fraction-ref.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/fill-fraction.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/fill-rtl-ref.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/fill-rtl.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/fill-vertical-ref.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/fill-vertical.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/placeholder-ref.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/placeholder.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/preview-after-click-ref.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/preview-after-click.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/preview-fill-half-rtl-ref.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/preview-fill-half-rtl.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/preview-fill-ref.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/preview-fill.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/preview-lighter-ref.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/preview-lighter.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/preview-none-ref.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/preview-none.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/symbol-content-fallback-ref.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/symbol-content-fallback.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/symbol-image-ref.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/symbol-image.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/symbol-properties-ref.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/reftests/symbol-properties.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/resources/autofill-form.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/resources/blank.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/resources/fixture.js`
- `third_party/blink/web_tests/wpt_internal/rating-input/resources/pointer.js`
- `third_party/blink/web_tests/wpt_internal/rating-input/styling.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/submission.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/value.html`
- `tools/metrics/histograms/enums.xml`
- `tools/metrics/histograms/metadata/blink/enums.xml`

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
out/Default/chrome --enable-blink-features=RatingInput,ClearableAttribute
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=RatingInput,ClearableAttribute node tools/run-tests.mjs rating-input
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/rating-input/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=RatingInput,ClearableAttribute wpt_internal/rating-input
```

## Changes since the last patch

Brought up to the proposal's new tests, with fixes for stacking with other patches.

**Third patch (2026-12-23)**

- For the proposal's new tests (71 to 234 subtests) after review merge a2d05d3 and the focus rule (d3d7438):
  - Picking moved from mousedown to the click (the user's own, in the content box; the slot fires the clear button's beforeinput `deleteContent`, a new `InputEvent` type).
  - A hover preview with `:preview` and the rating-preview property, which ends on readonly, disabled and `rating-preview: none`.
  - `::rating-symbol` and `::clear-icon` (new pseudo-element and `PseudoId` plumbing, element-backed in the shadow tree, drawn by a `::before` from a shadow-tree style sheet, content normalized in `AdjustStyle`).
  - The fill color from accent-color.
  - No 100-symbol cap.
  - required no longer hides the clear button.
  - Arrow keys depend only on direction, not the writing mode.
  - Radios and a clear button for assistive technologies (list attribute now respected).
  - `stepDown()` from no rating leaves no rating.
- The spec's focus rule (a click on the symbols or the label focuses the rating unless it is disabled, on every platform) needs no code: Blink focuses a mouse-focusable input on mousedown on every platform, read-only included, never a disabled one, and a label click focuses its control.
- Resynced `wpt_internal` byte for byte with the proposal's tests (now with reftests/, resources/, manual/) and extended `edge-cases.html` (no cap, the beforeinput, required with the clear button, content fallback).

**Stacking fix (2026-12-23)**

- The clearable IDL attribute, the `::clear-icon` plumbing (`kPseudoClearIcon`, `kPseudoIdClearIcon`, -internal-clear-icon, `DOM.pdl`, the selector parser and its gate), `deleteContent` and its AX intent are now byte-identical hunks shared with the clearable-attribute patch, gated on the shared `ClearableAttribute` feature, which the flag lists too; rating-only behavior stays on `RatingInput`.
- Blink ignored `content: inherit`, so the symbols and `::clear-icon` drew nothing; a hunk shared byte for byte with clearable-attribute (gated on `ClearableAttribute`) now lets content inherit.

**Since the last test run**

- The symbols are made when the element is in a document, so a rating made by script with a huge maximum no longer hangs the page before it's inserted.

**Since then, in the tests only**

- `dragging.html` waits until the pointer is at the last point instead of counting its moves, which a slow browser can merge.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "rating-input patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [The `rating` input type](https://github.com/arronei/HTML-Additions/tree/main/rating-input) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
