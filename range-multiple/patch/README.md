# Try Range inputs with two thumbs in Chromium

This folder holds a Chromium patch that implements [Range inputs with two thumbs](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`range-multiple.patch`](range-multiple.patch) · <a href="range-multiple.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=range-multiple), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | **Builds; not tested yet.** It applied and built with every other patch on the revision above. Test results show here as they come in. |
| Runtime flag | `RangeMultiple` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 134/150 proposal tests on Chromium 82d80ef58c (one-off build on Cloud, 85 minutes, 5:11 PM Pacific 2026-12-24). Fails: value.html 55/56 (with min="50" max="10" the value is "50,100" instead of "50,50"); mingap.html 3/13 (mingap isn't implemented, a known gap); styling.html 0/5 (::slider-thumb and related selectors aren't implemented, a known gap). The other six files pass. Memory and regressions not run on Cloud. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `multiple` attribute on `<input type=range>`, for a slider with a low and a high thumb, behind the `RangeMultiple` runtime feature (implied by HTMLAdditions).

**Value**

- A multiple range's value is `"low,high"`.
- Sanitization strictly splits on the comma, strips ASCII whitespace, and fills a missing or invalid number with the minimum or maximum. It clamps each number, sorts them, and writes each as ToString(n), so -0 is `"0"`.
- Clamping follows the spec's "clamp a range number": up to the minimum, down to the maximum only when the maximum isn't below the minimum, and to the nearest step from the minimum, ties to the greater.
- Changing `min`, `max` or `step` re-sanitizes. Gaining `multiple` re-sanitizes too, and an unchanged value comes from the `value` attribute again. Losing it keeps the low value.

**`values` and `valueAsNumber`**

- The new `values` IDL attribute (`FrozenArray<double>`) returns the low and high numbers, or the one number of a single range. The array stays the same object while the numbers don't change.
- Setting it sets the value as the `value` setter would. It throws `InvalidStateError` on non-range inputs.
- On a multiple range, `valueAsNumber` returns NaN and its setter throws `InvalidStateError`.

**`stepUp()` and `stepDown()`**

- `stepUp(n, thumb)` and `stepDown(n, thumb)` take a thumb, `"low"` or `"high"`. Any other string is a `TypeError` on every input while the feature is on.
- On a multiple range they move that thumb by n steps, clamped and stopped at the other thumb. They set the dirty value flag and fire no events.
- They throw `InvalidStateError` there with no thumb or no allowed step. On other inputs the thumb is ignored.

**Keyboard**

- The keyboard moves one active thumb at a time.
- `focus()`, a label and Tab start on the low thumb. Tab from the low thumb moves to the high thumb and Shift+Tab back, and Shift+Tab into the control starts on the high thumb.
- The arrow, Page, Home and End keys move the active thumb as on a single range, firing `input` then `change`.
- A key that would carry it past the other thumb leaves it where it is. Home on the high thumb goes to the low value, and End on the low thumb to the high value.

**Pointer**

- A press picks and moves the nearer thumb. Before or after two thumbs that meet it picks the low or high one, and on them the drag direction picks.
- Dragging moves the thumb up to the other thumb.

**Accessibility**

- A multiple range is a group named by its label, and a slider again without `multiple`. It has two slider children, low then high.
- They are `AXSliderThumb` objects: nodeless, added by the input's `AXSlider` as its only children, and destroyed when detached from it, as inline text boxes are.
- Each is named the group's name followed by a localized "low" or "high" (new `IDS_AX_RANGE_THUMB_LOW` and `IDS_AX_RANGE_THUMB_HIGH` strings).
- Each has the thumb's number as its value, the minimum or the low value as its min, the high value or the maximum as its max, the input's step, and the range's orientation.
- Each supports set value, increment, decrement (stopped at the other thumb, firing `input` and `change`) and focus (which focuses the input and makes that thumb active).
- The input keeps DOM focus, and the tree's focus is on the active thumb. Switching thumbs marks the input dirty so the focus moves.
- Value changes post value-changed events on both thumbs.

**What doesn't change**

- Form submission and reset need no change.

### Not implemented yet

- Only one thumb is drawn: the slider's existing thumb shows the active thumb's number; the second thumb, and the fill between the thumbs, aren't rendered.
- The thumbs aren't separate focusable areas: the active thumb is tracked on the one focusable input, and Tab/Shift+Tab are intercepted to switch thumbs. The UA focus ring is drawn around the whole control, not on the active thumb.
- A press on the drawn thumb of a multiple range picks a thumb by moving to the pressed point (as a press on the track does), so a press slightly off the thumb's center can move it by a step.
- Touch input moves the active thumb (the low one when the touch focuses the control); it doesn't pick the nearer one.
- Accessibility: each thumb slider reports the bounds of the whole control (only one thumb is drawn, so there is no per-thumb box yet).
  - The thumb objects are recreated, with new ids, whenever the group's children are rebuilt.
  - When a pointer press switches the active thumb, the tree's focus moves with the value change that follows, not on the press.
  - The new "low"/"high" strings have no translations, so every locale reads the English words.
  - The thumbs are checked only by edge-cases.html through Chromium's accessibilityController (testdriver.js can't reach them, since they aren't elements); no platform (UIA/IA2/AX API/ATK) mapping was checked.
- Not verified by building: the accessibility thumbs are new nodeless AXObjects (modelled on AXInlineTextBox and AXValidationMessage); Blink's accessibility consistency CHECKs (parents, included children, serialization) are reasoned about from reading, not run.
- `::slider-thumb`, `::slider-thumb(low)`, `::slider-thumb(high)`, `::slider-fill` and the thumb states after them aren't implemented: Chromium has no CSS Form Control Styling pseudo-elements yet, so styling.html fails.
- The `thumb` argument of stepUp()/stepDown() is a DOMString in the IDL, converted to the spec's RangeThumb enum in C++, so that the argument changes nothing while the feature is off; the TypeError's message is Blink's enum message, written by hand.
- The "For later" and alternate designs (`mingap`, `maxgap`, more than two thumbs, words for each thumb's value) aren't implemented; mingap.html isn't copied into wpt_internal.
- Not verified by building: the bindings for a settable `FrozenArray<double>` attribute (getter returns `const FrozenArray<IDLDouble>&`, setter takes `const Vector<double>&`) follow the existing generator code but no other settable FrozenArray of a primitive type exists in Blink.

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
git checkout -b incubator/range-multiple 82d80ef58c5649e3c0adce480df0e1e476d55c7e
gclient sync
python3 path/to/apply-patches.py path/to/range-multiple.patch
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
- `third_party/blink/public/strings/blink_strings.grd`
- `third_party/blink/renderer/core/html/forms/html_input_element.cc`
- `third_party/blink/renderer/core/html/forms/html_input_element.h`
- `third_party/blink/renderer/core/html/forms/html_input_element.idl`
- `third_party/blink/renderer/core/html/forms/input_type.cc`
- `third_party/blink/renderer/core/html/forms/range_input_type.cc`
- `third_party/blink/renderer/core/html/forms/range_input_type.h`
- `third_party/blink/renderer/core/html/forms/slider_thumb_element.cc`
- `third_party/blink/renderer/core/html/forms/slider_thumb_element.h`
- `third_party/blink/renderer/modules/accessibility/BUILD.gn`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.h`
- `third_party/blink/renderer/modules/accessibility/ax_object.cc`
- `third_party/blink/renderer/modules/accessibility/ax_object.h`
- `third_party/blink/renderer/modules/accessibility/ax_object_cache_impl.cc`
- `third_party/blink/renderer/modules/accessibility/ax_object_cache_impl.h`
- `third_party/blink/renderer/modules/accessibility/ax_slider_thumb.cc`
- `third_party/blink/renderer/modules/accessibility/ax_slider_thumb.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/range-multiple/README.md`
- `third_party/blink/web_tests/wpt_internal/range-multiple/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/range-multiple/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/range-multiple/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple/examples.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple/form-submission.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple/idl.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple/keyboard.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple/manual/rendering-manual.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple/mingap.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple/pointer.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple/resources/blank.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple/styling.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple/value.html`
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
out/Default/chrome --enable-blink-features=RangeMultiple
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=RangeMultiple node tools/run-tests.mjs range-multiple
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/range-multiple/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=RangeMultiple wpt_internal/range-multiple
```

## Changes since the last patch

**Test refresh (2026-12-24)**

- `wpt_internal` resynced from the proposal: `value.html` now expects "50,50" from markup and "50,100" when script sets min and then max (f30e0be), and `mingap.html` is added. No code change.

Brought up to the spec and tests at 9104e99.

**What changed**

- Brought up to the spec and tests at 9104e99 (the patch was written against an older spec where `stepUp()`/`stepDown()` threw on a multiple range): `stepUp(n, thumb)` and `stepDown(n, thumb)` now step the named thumb.
- Sanitization and stepping clamp as "clamp a range number" says, so a maximum below the minimum no longer pins both numbers to the minimum.
- -0 is written "0".
- Focusing through a label (a mouse focus with no drag) now focuses the low thumb.
- The accessibility role is group for a multiple range, updated when multiple changes.
- Then the two thumbs were exposed as slider children of the group, as the spec's #a11y requires: a new `AXSliderThumb` (`modules/accessibility/ax_slider_thumb.{h,cc}`), AXSlider adding the two thumbs for a multiple range, `AXObjectCacheImpl` creating them, focusing the active one and marking them dirty with the input, `HTMLInputElement` helpers to read the numbers and set or switch the active thumb, two new strings in `blink_strings.grd`, and an `edge-cases.html` subtest using `accessibilityController`.

**Tests**

- The `wpt_internal` tests are resynced from the proposal (`mingap.html` left out), and `edge-cases.html` covers reversed ranges, large and negative step counts, the thumb argument on other inputs, `focus()` after Shift+Tab, and the role across type changes.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "range-multiple patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Range inputs with two thumbs](https://github.com/arronei/HTML-Additions/tree/main/range-multiple) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
