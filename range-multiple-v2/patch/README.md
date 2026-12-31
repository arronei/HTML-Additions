# Try Range inputs with several thumbs, version 2 in Chromium

This folder holds a Chromium patch that implements [Range inputs with several thumbs, version 2](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`range-multiple-v2.patch`](range-multiple-v2.patch) · <a href="range-multiple-v2.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=range-multiple-v2), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | Verified 2026-12-25: it applied, built, and passed 160 of 161 tests |
| Runtime flag | `RangeGroupV2` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 160/161 proposal tests on Chromium 82d80ef58c (one-off build, 2026-12-25, built together with the richtext-attribute patch). The one failure is the known gap: an input's box isn't updated after an input is added or shown. The patch's own web tests pass except styling.html, for the same gap. Memory (ASan) and performance not run on this build. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Not passed: Existing Chromium tests: 87 ran as expected, 4 didn't. Two are webexposed listing tests that also fail with the features off. Two are rangegroup tests that drag across an input's box: "Disabling a dragged range updates aggregate disabledness before dispatching change" (rangegroup-disabled-state.tentative.html) and "Same-owner atomic moves cancel range dragging without firing a change event" (rangegroup-lifecycle.tentative.html). They take the input's box for the whole track; the spec now makes it the thumb only, so they fail with this patch. The tests are left unchanged. One-off build, 2026-12-25. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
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
- **Touch and pen**: only mouse presses and drags on the track move thumbs.
  - A touch drag on the track isn't handled (a tap still works through the compatibility mouse events), and a pen drag has no capture outside the group, so a pen lifted outside it can leave the drag on.
  - When a page takes the mouse capture away mid-drag, the drag ends at the next `pointermove`; a page that also cancels `pointermove` can keep it going.
- **Vertical writing modes** are laid out with logical properties and the pointer maps along the inline axis, but nothing was checked in a build.
- **Pseudo-elements** ([#pseudo-elements](https://arronei.github.io/HTML-Additions/range-multiple-v2/spec/#pseudo-elements)): `::slider-track`, `::slider-thumb()`, `::slider-segment()` and `::slider-fill` match elements of the group's user agent shadow tree, the way `::-webkit-slider-thumb` does, so they are internally a UA shadow pseudo-element with an argument rather than a new pseudo-element type.
  - `getComputedStyle()` with `::slider-thumb` or `::slider-thumb(*)` (and `::slider-segment(*)`) gives the first one's style.
  - Author rules for the parts win over the shadow tree's inline positions, so a rule that sets an inset on a thumb moves where it is drawn but not where a press finds it.
- **The thumbs after an input is added, moved or shown** ([#rendering](https://arronei.github.io/HTML-Additions/range-multiple-v2/spec/#rendering)): they are drawn a task later, or as soon as script reads a box or a part's style. `elementFromPoint()` before that can still find the old thumbs.
- **An input inside a positioned box in the group**: `getBoundingClientRect()` gives the drawn thumb, but `clientWidth`, `clientHeight`, `getBoxQuads()`, `ResizeObserver` and `IntersectionObserver` see an empty box, and its accessibility bounds can be out of date after the group is resized. An `anchor-scope` that changes on an element between the group and the input isn't noticed until the next layout.
- **`lostpointercapture`**: the check that ignores the end of another pointer's capture has no automated test. A made-up event never reaches the group's own handling, and a real one needs a second pointer.
- **`min` and `max` of an input** are parsed as for any range input, which is stricter than the spec's text for the group's own.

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
git checkout -b incubator/range-multiple-v2 82d80ef58c5649e3c0adce480df0e1e476d55c7e
gclient sync
python3 path/to/apply-patches.py path/to/range-multiple-v2.patch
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
- `third_party/blink/renderer/core/css/css_computed_style_declaration.cc`
- `third_party/blink/renderer/core/css/css_computed_style_declaration.h`
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/parser/css_selector_parser.cc`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/dom/document.cc`
- `third_party/blink/renderer/core/dom/document.h`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/html/collection_type.h`
- `third_party/blink/renderer/core/html/forms/form_control_disabled_state.cc`
- `third_party/blink/renderer/core/html/forms/html_range_group_element.cc`
- `third_party/blink/renderer/core/html/forms/html_range_group_element.h`
- `third_party/blink/renderer/core/html/forms/html_range_group_element.idl`
- `third_party/blink/renderer/core/html/forms/range_input_type.cc`
- `third_party/blink/renderer/core/html/forms/range_input_type.h`
- `third_party/blink/renderer/core/html/forms/text_control_element.cc`
- `third_party/blink/renderer/core/html/forms/text_control_element.h`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_collection.cc`
- `third_party/blink/renderer/core/html/html_element.cc`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/layout/fragment_builder.cc`
- `third_party/blink/renderer/core/layout/layout_box.cc`
- `third_party/blink/renderer/core/layout/layout_object.cc`
- `third_party/blink/renderer/core/scroll/scroll_into_view_util.cc`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/modules/accessibility/ax_object.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/external/wpt/html/semantics/forms/the-rangegroup-element/rangegroup-disabled-state.tentative.html`
- `third_party/blink/web_tests/external/wpt/html/semantics/forms/the-rangegroup-element/rangegroup-lifecycle.tentative.html`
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
- `third_party/blink/web_tests/wpt_internal/range-multiple-v2/review-fixes.html`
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

The box of an input is right as soon as the input is added or shown.

- When script reads a box, a group that waits to be redrawn is redrawn first. Before, the thumb was drawn a task later, and script got an empty box.
- Two of Chromium's own `<rangegroup>` tests drag by a fixed distance now, because an input's box is its thumb and no longer the whole track.
- It can be in one build with tabs-element: both add a type of `HTMLCollection`.

**Before that**

**Spec bc90c48 (one-off build, base 82d80ef58c)**

- After a move, change now waits for blur instead of firing when the drag ends; a move that disables the dragged thumb leaves change for later, and the group is positioned.
- 160/161 proposal tests; the one failure is the known gap that an input's box isn't updated after an input is added or shown.

**Spec 2765aa3 (one-off build, base 82d80ef58c)**

- Updated to the current spec: scrolling, when an input's box is up to date, and what can be anchored to an input's box (the thumb's box, not the track's).
- 156/157 proposal tests; the one failure is the known gap that an input's box isn't updated after an input is added or shown.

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
