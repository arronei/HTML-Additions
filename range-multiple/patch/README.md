# Try Range inputs with two thumbs in Chromium

This folder holds a Chromium patch that implements [Range inputs with two thumbs](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`range-multiple.patch`](range-multiple.patch) · <a href="range-multiple.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=range-multiple), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | **Builds; not tested yet.** It applied and built with every other patch on the revision above. Test results show here as they come in. |
| Runtime flag | `RangeMultiple` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 67/79 proposal tests; web_tests: All 6 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: No new IPC, nothing cross-origin. The value string is split with WTF::String::Split and parsed with the existing ParseToDecimalForNumberType; indexing the split tokens is guarded by size checks, and Left()/substr() take positions from find(), bounds-safe WTF calls. The values setter takes a bindings-converted Vector<double> (non-finite numbers are rejected by the bindings) and only builds a string from at most two numbers. The cached FrozenArray is a traced Member. Keyboard and pointer changes run from event default handlers, as the single range does, not during style or layout; RatioValue (read during layout) only parses the value string. | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the multiple attribute on <input type=range> behind the RangeMultiple runtime feature (implied by HTMLAdditions). A multiple range's value is "low,high": the value sanitization algorithm strictly splits on the comma, strips whitespace, fills a missing or invalid number with the minimum or maximum, clamps and snaps each number to the step (the step base is the minimum), and sorts them. Changing min, max, or step re-sanitizes; gaining multiple re-sanitizes (an unchanged value comes from the value attribute again), and losing it keeps the low value. A new values IDL attribute (FrozenArray<double>) returns the low and high numbers, or the one number of a single range, as a frozen array that stays the same object while the numbers don't change; setting it sets the value as the value setter would, and it throws InvalidStateError on non-range inputs. valueAsNumber returns NaN and its setter, stepUp() and stepDown() throw InvalidStateError on a multiple range. The keyboard moves one active thumb at a time: focus() and Tab start on the low thumb, Tab from the low thumb moves to the high thumb and Shift+Tab back, Shift+Tab into the control starts on the high thumb; the arrow, Page, Home and End keys move the active thumb and stop at the other thumb (Home on the high thumb goes to the low value, End on the low thumb to the high value), firing input then change. A pointer press picks and moves the nearer thumb, and dragging moves it up to the other thumb. Form submission and reset need no change.

### Not implemented yet

- Only one thumb is drawn: the slider's existing thumb shows the active thumb's number; the second thumb, and the fill between the thumbs, aren't rendered.
- The thumbs aren't separate focusable areas: the active thumb is tracked on the one focusable input, and Tab/Shift+Tab are intercepted to switch thumbs.
- A press on the drawn thumb of a multiple range picks a thumb by moving to the pressed point (as a press on the track does), so a press slightly off the thumb's center can move it by a step.
- Touch input moves the last active thumb; it doesn't pick the nearer one.
- Accessibility is unchanged: the control is still one slider (with no value while multiple); there's no group with two sliders named "minimum" and "maximum".
- `::slider-thumb(low)`, `::slider-thumb(high)` and `::slider-fill` aren't implemented.
- With max less than min, both numbers are pinned to the minimum (StepRange::ClampValue), where the spec only clamps up to the minimum.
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
git fetch origin 1e0e8cc03e61c0029281d3878fa1d25c2400d044
git checkout -b incubator/range-multiple 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/range-multiple.patch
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
- `third_party/blink/renderer/core/html/forms/html_input_element.cc`
- `third_party/blink/renderer/core/html/forms/html_input_element.h`
- `third_party/blink/renderer/core/html/forms/html_input_element.idl`
- `third_party/blink/renderer/core/html/forms/input_type.cc`
- `third_party/blink/renderer/core/html/forms/range_input_type.cc`
- `third_party/blink/renderer/core/html/forms/range_input_type.h`
- `third_party/blink/renderer/core/html/forms/slider_thumb_element.cc`
- `third_party/blink/renderer/core/html/forms/slider_thumb_element.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/range-multiple/README.md`
- `third_party/blink/web_tests/wpt_internal/range-multiple/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple/form-submission.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple/idl.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple/keyboard.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple/pointer.html`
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

A press on two thumbs that meet now waits and picks the thumb by the drag direction, as the spec says, and a press on the drawn thumb itself picks a thumb too (it used to drag the last active one).

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "range-multiple patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
