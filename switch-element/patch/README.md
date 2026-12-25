# Try Switch element in Chromium

This folder holds a Chromium patch that implements [Switch element](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`switch-element.patch`](switch-element.patch) · <a href="switch-element.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=switch-element), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | **Latest run 2026-12-25 on Chromium 82d80ef58c:** didn't pass works, memory; see the results page. |
| Runtime flag | `SwitchElement` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 200/208 proposal tests; web_tests: 14 tests ran as expected, 5 didn't: New failures: wpt_internal/switch-element/switch-position.html, wpt_internal/switch-element/edge-cases.html, wpt_internal/switch-element/state.html, wpt_internal/switch-element/dragging.html, wpt_internal/switch-element/rendering.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 259 tests ran as expected, 9 didn't: 2 of them also fail without the feature. New failures: wpt_internal/switch-element/state.html, wpt_internal/switch-element/switch-position.html, wpt_internal/switch-element/dragging.html, wpt_internal/switch-element/rendering.html, wpt_internal/switch-element/edge-cases.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 246 tests ran as expected, 3 didn't: 1 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `switch` element and its `on`, `off` and `thumb` parts, behind `SwitchElement`, implied by HTMLAdditions. The interfaces are `HTMLSwitchElement`, `HTMLSwitchSideElement` and `HTMLSwitchThumbElement`.

**As a form control**

- A switch is a listed, labelable, submittable and resettable form control with checkedness and a dirty flag (both cloned).
- It has type `"switch"`, a value that defaults to `"on"`, the validity API, and entries in tree order (not inside a `datalist`).
- `:checked`, `:default`, `:enabled` and `:disabled` match.

**Click and keyboard**

- A click toggles the state before the `click` event, and a canceled click restores state and dirty flag. `input` and `change` fire only while connected.
- Space acts on release, and Enter submits implicitly through the form's default button.

**Dragging**

- A press with the main button becomes a drag once the pointer moves 3px along the inline axis. The pointer is captured only then.
- The travel is measured as drawn: the thumb's place at 0 and at 1, with transforms and zoom. A thumb that doesn't travel can't be dragged. The start is the thumb position at the press.
- The position is a UA `!important` declaration above all others, with transitions suppressed.
- A release on the other side is the press's own click (a dispatched one for touch). Any other release fires no click anywhere, and neither does any drag ended early by a change of state (script, `click()`, Space, reset), disabling or removal.
- A press on a switch never starts drag-and-drop. Vertical switches get `touch-action: pan-x`.

**Styling**

- The inherited, animatable `switch-position` property (clamped to 0..1) and the `switch-position()` math function drive the default style sheet, including the track color through `color-mix()`. The function is invalid at computed-value time inside `switch-position` itself.
- Only the first `on`, `off` and `thumb` children render, through manual slotting and `StyleAdjuster`. `::slider-thumb` is the fallback thumb in a slot.

**Accessibility**

- It maps to the `switch` role, with state from checkedness (`aria-checked` ignored), no name from content, and no children.

### Not implemented yet

- Before the drag starts (the first 3px), the pointer isn't captured, so moves that leave the switch in that time aren't seen; a fast press-and-flick off the edge doesn't start a drag.
- The drag threshold is along the switch's writing-mode inline axis in page coordinates, so on a rotated switch it is measured on the wrong axis (the drag itself follows the drawn travel).
- Measuring the travel lays out the switch at 0 and at 1 when a drag starts; a transition that was running at the press is restarted from the press position if the thumb turns out not to travel.
- Dragging with touch or a pen works only when the page has pointer event listeners, because Blink doesn't dispatch pointer events otherwise; the mouse always works (mouse events are a fallback). The click after a touch drag is a dispatched one (pointerType ""), not a native tap, and a finger that moves 3px to the touch slop and still taps can toggle as well.
- Click suppression after a drag goes through the frame's own EventHandler; a drag that starts in an iframe and is released in another frame is untested.
- switch-position() is rejected where Blink needs the number at parse time: cubic-bezier(), steps() and linear() easing (as for sibling-index(), crbug.com/407420298), so transition-timing-function: cubic-bezier(switch-position(), 0, 1, 1) is invalid.
- switch-position() inside properties applied before it in the cascade (font-size and other high-priority properties, line-height) reads the inherited switch-position, not the element's own.
- There is no FormControlType for a switch: it reports kOutput to autofill and the form serializer.
- The state isn't saved and restored across reloads or history navigation: Blink's FormController needs HTMLFormControlElementWithState, which brings autofill and user-validity behavior along, so state.html's restore subtest fails where checkboxes are restored.
- No CSSSampleId entry in tools/metrics enums.xml MappedCSSProperties for kSwitchPosition = 1150 (the shared list's end would conflict with other patches), and webexposed/ interface listings aren't updated.
- In html_tag_names.json5, switch sits before sup and the v8 files sit before submit_button_behavior in generated_in_core.gni, out of order, so that they stack with the tabs patches.
- Not built: every identifier was checked against the base by reading, not by a compiler.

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
git checkout -b incubator/switch-element 82d80ef58c5649e3c0adce480df0e1e476d55c7e
gclient sync
python3 path/to/apply-patches.py path/to/switch-element.patch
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
- `third_party/blink/public/mojom/use_counter/metrics/css_property_id.mojom`
- `third_party/blink/renderer/bindings/generated_in_core.gni`
- `third_party/blink/renderer/bindings/idl_in_core.gni`
- `third_party/blink/renderer/core/animation/css/css_animations.cc`
- `third_party/blink/renderer/core/animation/interpolation_types_map.cc`
- `third_party/blink/renderer/core/animation/number_property_functions.cc`
- `third_party/blink/renderer/core/css/css_length_resolver.h`
- `third_party/blink/renderer/core/css/css_math_expression_node.cc`
- `third_party/blink/renderer/core/css/css_math_expression_node.h`
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/css_property_equality.cc`
- `third_party/blink/renderer/core/css/css_to_length_conversion_data.h`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/css/parser/css_selector_parser.cc`
- `third_party/blink/renderer/core/css/properties/longhands/longhands_custom.cc`
- `third_party/blink/renderer/core/css/resolver/style_adjuster.cc`
- `third_party/blink/renderer/core/css/resolver/style_cascade.cc`
- `third_party/blink/renderer/core/css/resolver/style_resolver.cc`
- `third_party/blink/renderer/core/css/resolver/style_resolver_state.cc`
- `third_party/blink/renderer/core/css/resolver/style_resolver_state.h`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/forms/html_switch_element.cc`
- `third_party/blink/renderer/core/html/forms/html_switch_element.h`
- `third_party/blink/renderer/core/html/forms/html_switch_element.idl`
- `third_party/blink/renderer/core/html/forms/html_switch_side_element.h`
- `third_party/blink/renderer/core/html/forms/html_switch_side_element.idl`
- `third_party/blink/renderer/core/html/forms/html_switch_thumb_element.h`
- `third_party/blink/renderer/core/html/forms/html_switch_thumb_element.idl`
- `third_party/blink/renderer/core/html/html_tag_names.json5`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/input/event_handler.cc`
- `third_party/blink/renderer/core/input/event_handler.h`
- `third_party/blink/renderer/core/page/drag_controller.cc`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/modules/accessibility/ax_object.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/switch-element/README.md`
- `third_party/blink/web_tests/wpt_internal/switch-element/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/switch-element/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/activation.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/switch-element/drag-position.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/dragging.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/forms.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/idl.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/manual/appearance-manual.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/manual/dragging-manual.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/manual/steps.js`
- `third_party/blink/web_tests/wpt_internal/switch-element/reftests/accent-color-ref.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/reftests/accent-color.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/reftests/ellipsis-ref.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/reftests/ellipsis.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/reftests/empty-thumb-ref.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/reftests/empty-thumb.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/reftests/on-off-by-thumb-ref.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/reftests/on-off-by-thumb.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/reftests/on-off-print-ref.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/reftests/on-off-print.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/reftests/on-off-ref.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/reftests/on-off-without-color-ref.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/reftests/on-off-without-color.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/reftests/on-off.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/reftests/parts-as-boxes-ref.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/reftests/parts-as-boxes.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/reftests/unrendered-content-ref.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/reftests/unrendered-content.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/rendering.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/resources/blank.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/resources/restore-form.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/resources/switch.js`
- `third_party/blink/web_tests/wpt_internal/switch-element/state.html`
- `third_party/blink/web_tests/wpt_internal/switch-element/switch-position.html`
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
out/Default/chrome --enable-blink-features=SwitchElement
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=SwitchElement node tools/run-tests.mjs switch-element
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/switch-element/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=SwitchElement wpt_internal/switch-element
```

## Changes since the last patch

Updated to the merged spec and tests (8a1d68b).

**What changed**

- Any change of state ends a drag, also one changed and changed back, Space and `click()`; setting the same value or a reset that changes nothing doesn't.
- A thumb that doesn't travel can't be dragged: the press stays an ordinary click (the old code started a drag and held the position when the travel was 0).
- The travel is measured as drawn, by laying out the thumb at 0 and at 1 when the drag starts, and the pointer movement is projected on it, so scale, zoom, translate, writing mode and direction all count; the start position is read at the press, also mid-transition.
- Pointer capture now starts with the drag, so a press that moves across the switch and is let go outside it isn't a click on it, and a stale pending press is replaced.
- The click after a mouse drag is now the native click (same event as a press's), and a drag that changes nothing or ended early invalidates the click, so none fires anywhere.
- `DragController::DraggableNode` returns nothing for a press inside a switch, so drag-and-drop never starts and focus-on-click is kept.
- The default style sheet follows the spec: the track mixes `AccentColor` by `switch-position()`, sides are centered with align-content, the thumb has no position: relative, and background-color isn't transitioned.
- `switch-position()` where a number isn't valid was already rejected at parse time by `calc()` type checking (length, angle, time, color slots check the category); no change.

**Tests**

- Re-synced `wpt_internal/switch-element` from the proposal, adding `drag-position.html`, `switch-position.html`, reftests/, manual/ and `REQUIREMENTS.md`; no test was changed.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "switch-element patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Switch element](https://github.com/arronei/HTML-Additions/tree/main/switch-element) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
