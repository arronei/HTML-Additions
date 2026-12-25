# Try Range inputs with several thumbs, version 2 in Chromium

This folder holds a Chromium patch that implements [Range inputs with several thumbs, version 2](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`range-multiple-v2.patch`](range-multiple-v2.patch) · <a href="range-multiple-v2.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=range-multiple-v2), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`df21b948ef51927b0d777eb5c22d786389c0022d`](https://chromium.googlesource.com/chromium/src/+/df21b948ef51927b0d777eb5c22d786389c0022d) |
| Status | **Latest run 2026-12-24 on Chromium 1e0e8cc03e:** didn't pass works, memory; see the results page. |
| Runtime flag | `RangeGroupV2` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 135/141 proposal tests; web_tests: 6 tests ran as expected, 4 didn't: New failures: wpt_internal/range-multiple-v2/idl.html, wpt_internal/range-multiple-v2/pointer.html, wpt_internal/range-multiple-v2/styling.html, wpt_internal/range-multiple-v2/edge-cases.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 92 tests ran as expected, 7 didn't: 2 of them also fail without the feature. New failures: wpt_internal/range-multiple-v2/idl.html, wpt_internal/range-multiple-v2/pointer.html, wpt_internal/range-multiple-v2/styling.html, wpt_internal/range-multiple-v2/edge-cases.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 87 tests ran as expected, 2 didn't: 2 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Passed: blink_perf.dom 0.2% overall (slowest story modify_element_classname_html_1 4.9%); blink_perf.events -0.3% overall (slowest story is_input_pending_default_events_html_1 0.4%). Medians of 3 rounds on a shared PC; fails above 10%. | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Builds on Chromium's existing, experimental `<rangegroup>` and gives it the behavior of the spec, behind a new `RangeGroupV2` feature that HTMLAdditions implies and that turns `RangeGroup` on.

**Inputs in a group**

- A range input takes the group's `min` and `max` as its own defaults and is clamped inside them, with the group's minimum as its step base.
- Its value is updated when it joins or leaves a group, or the group's `min` or `max` changes.
- Script and markup values are never limited by neighbors.

**The shared track**

- The group draws one shared track in a user agent shadow tree: its first legend, then the slider, then the rest of its content.
- The inputs take up no room of their own but stay focusable tab stops.

**Moving a thumb**

- Keyboard moves, and pointer presses and drags on the track, go through the spec's move-a-thumb algorithm.
- Its lower and upper limits come from the neighbors, `stepbetween`, and the new `collision` attribute (`stop` by default, `push`, `overlap`).
- A press picks the nearest enabled, rendered thumb, with the spec's tie-breaking.
- `input` and `change` fire at every moved input in the spec's order, trusted and bubbling.

**API**

- `collision` is limited to known values.
- `inputs` is a live `HTMLCollection` of the group's own thumbs.
- `values` is a cached frozen array that can be set.

**Styling**

- The parts are `::slider-track`, `::slider-thumb(* or n)`, `::slider-segment(* or n)` and `::slider-fill`, matched as parts of the shadow tree, also from `getComputedStyle()`.
- `:focus`, `:focus-visible`, `:hover`, `:active`, `:disabled` and `:enabled` can follow `::slider-thumb`.
- The default focus ring follows `:focus-visible`.

**Accessibility**

- The group is exposed as a group named by its legend, and each slider's minimum and maximum follow its neighbors.

### Not implemented yet

- **Suggestions** ([#list-ticks](https://arronei.github.io/HTML-Additions/range-multiple-v2/spec/#list-ticks)): the group's `list` attribute does nothing; no tick marks and no snapping.
- **Touch**: only mouse presses and drags on the track move thumbs. A touch drag on the track isn't handled (a tap still works through the compatibility mouse events).
- **Vertical writing modes** are laid out with logical properties and the pointer maps along the inline axis, but nothing was checked in a build.
- **Pseudo-elements** ([#pseudo-elements](https://arronei.github.io/HTML-Additions/range-multiple-v2/spec/#pseudo-elements), [#thumb-states](https://arronei.github.io/HTML-Additions/range-multiple-v2/spec/#thumb-states)): `::slider-track`, `::slider-thumb()`, `::slider-segment()` and `::slider-fill` match elements of the group's user agent shadow tree, the way `::-webkit-slider-thumb` does, so they are internally a UA shadow pseudo-element with an argument rather than a new pseudo-element type.
  - `:hover` and `:active` after `::slider-thumb` are the drawn thumb's own states: a press on the track that moves a thumb doesn't make it match `:active`.
  - `getComputedStyle()` with `::slider-thumb` or `::slider-thumb(*)` (and `::slider-segment(*)`) gives the first one's style.
  - Author rules for the parts win over the shadow tree's inline positions, so a rule that sets an inset on a thumb moves where it is drawn but not where a press finds it.
- **Redraws are a task late**: the shared track is updated in a posted task, so a thumb's drawing lags its value by one task, and a thumb whose input becomes `display: none` (or stops being so) is redrawn only at the next value, attribute, focus or membership change. The states that follow the input (`:focus`, `:focus-visible`, `:disabled`, `:enabled` after `::slider-thumb`) restyle with that redraw too, though `getComputedStyle()` brings the parts up to date first.
- **Upstream test change of behavior**: `external/wpt/html/semantics/forms/the-rangegroup-element/rangegroup-disabled-state.tentative.html` subtest "Disabling a dragged range updates aggregate disabledness before dispatching change" drags a range input that is inside a rangegroup.
  - With this patch the input is drawn as a thumb on the group's track and takes up no room, so that drag no longer reaches it.
  - RangeGroupV2 is implied by HTMLAdditions, which is experimental, so it is on in web tests.
- Not checked by a build: the pseudo-element parsing and matching hooks (css_selector_parser.cc, css_selector.cc, selector_checker.cc, css_computed_style_declaration.cc); the mouse `pointermove` coalesced-event handling; and whether the bindings generator accepts a settable non-nullable `FrozenArray<double>` attribute with the C++ signatures `const FrozenArray<IDLDouble>& values()` and `setValues(const Vector<double>&)`, and whether Chrome names a slider inside `<label>From <input type=range></label>` "From" (accessibility.html expects that).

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
git fetch origin df21b948ef51927b0d777eb5c22d786389c0022d
git checkout -b incubator/range-multiple-v2 df21b948ef51927b0d777eb5c22d786389c0022d
gclient sync
python3 path/to/apply-patches.py path/to/range-multiple-v2.patch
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
- `third_party/blink/renderer/core/css/css_computed_style_declaration.cc`
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/parser/css_selector_parser.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/html/collection_type.h`
- `third_party/blink/renderer/core/html/forms/form_control_disabled_state.cc`
- `third_party/blink/renderer/core/html/forms/html_range_group_element.cc`
- `third_party/blink/renderer/core/html/forms/html_range_group_element.h`
- `third_party/blink/renderer/core/html/forms/html_range_group_element.idl`
- `third_party/blink/renderer/core/html/forms/range_input_type.cc`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_collection.cc`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/webexposed/element-instance-property-listing-expected.txt`
- `third_party/blink/web_tests/webexposed/global-interface-listing-expected.txt`
- `third_party/blink/web_tests/wpt_internal/range-multiple-v2/README.md`
- `third_party/blink/web_tests/wpt_internal/range-multiple-v2/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/range-multiple-v2/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple-v2/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/range-multiple-v2/collision.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple-v2/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple-v2/examples.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple-v2/forms.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple-v2/idl.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple-v2/keyboard.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple-v2/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple-v2/manual/rendering-manual.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple-v2/pointer.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple-v2/resources/manual.js`
- `third_party/blink/web_tests/wpt_internal/range-multiple-v2/resources/rangegroup.js`
- `third_party/blink/web_tests/wpt_internal/range-multiple-v2/styling.html`
- `third_party/blink/web_tests/wpt_internal/range-multiple-v2/values.html`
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
out/Default/chrome --enable-blink-features=RangeGroupV2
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=RangeGroupV2 node tools/run-tests.mjs range-multiple-v2
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/range-multiple-v2/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=RangeGroupV2 wpt_internal/range-multiple-v2
```

## Changes since the last patch

First patch.

**Spec a94a319**

- Removing or moving the group or the picked thumb's input during a drag, alone or with an ancestor and also with `moveBefore()` (which keeps the focus), now ends the drag as if the user had let go.
- Values stay, pointer capture is released at once, and change fires a task later at every input whose value differs from the drag's start (it used to be lost).
- Moving the picked input inside its own group ends the drag too, at once rather than at the next pointer move.

**First build (base 1e0e8cc03e61c, ASan clean)**

- Fixes for its failures: the pseudo-elements are implemented (`styling.html`): `::slider-track`, `::slider-thumb()`, `::slider-segment()` and `::slider-fill` parse behind `RangeGroupV2` (with * or a positive integer, serialized with their argument, and known to `CSS.supports()`), match the track, thumbs, n + 1 segments and (with one thumb) fill of the shadow tree, apply to the drawn parts and to `getComputedStyle()`, and `:disabled`/`:enabled`/`:focus`/`:focus-visible` after `::slider-thumb` follow the thumb's input; the UA focus ring now uses `:focus-visible`.
- A drag ended by moving or removing the group or the picked input fired no change (`pointer.html`, `edge-cases.html`), because a focused input that is removed loses the focus and with it its record of the value before the edit: the values are now noted at the drag's start and change fires at each input whose value differs.
- A quick drag there and back could miss the push (`collision.html`, flaky): mouse moves are coalesced into one event a frame, and the drag now follows every coalesced point of pointermove.
- Not changed: `idl.html` "the interface has a constructor" calls new `HTMLRangeGroupElement()` directly, which [HTMLConstructor] (in the spec's IDL too) defines to throw, as for every HTML element; the test contradicts the spec.

**Review**

- If the posted change-after-move task was dropped (the group adopted into another document whose old frame goes away), `change_after_move_` stayed non-empty and later drags ended by a move never posted change.
- `DidMoveToNewDocument` now reposts it, as it does the redraw; a late run of the old task finds the list empty.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "range-multiple-v2 patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Range inputs with several thumbs, version 2](https://github.com/arronei/HTML-Additions/tree/main/range-multiple-v2) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
