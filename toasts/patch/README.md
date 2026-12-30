# Try Toasts in Chromium

This folder holds a Chromium patch that implements [Toasts](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`toasts.patch`](toasts.patch) · <a href="toasts.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=toasts), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`dc3b9634bb4664b52211370ae928274251ffc280`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280) |
| Status | Verified 2026-12-29: it applied, built, and passed 147 of 147 tests |
| Runtime flag | `Toasts` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 147/147 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 14 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: No crashes, no memory errors, and no leaks under AddressSanitizer, in a one-off build with other patches and all their features on. 147 of 147 proposal subtests and 14 of the patch's own web tests passed; leaks were looked for in the patch's own tests. Chromium's related tests haven't run under AddressSanitizer with this version yet. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds `popover="toast"`, for short messages that stack in a corner of the page and close by themselves.

**Display and timing**

- Shown toasts join a per-document list. The rendering update times them out (before animation frame callbacks) and displays them (after them).
- They show in one stack, a new `::toasts` pseudo-element of the document element, at the block-end, inline-end corner. Pages can move and style it.
- Hover, touch, focus, a hidden page or an inactive window holds the stack.

**Layering and closing**

- Toasts are kept on top of the top layer and out of modal inertness.
- Escape closes one only from inside, and dialog light dismiss ignores them.

**Accessibility**

- Toasts are exposed with the default role `status`, and announced once.

### Not implemented yet

- The focus key that moves focus to the toasts (F6 and the like), the list of past toasts, and the platform setting for how long messages stay are browser UI: not in this patch.
- The user can't make toasts stay longer; display time is 4 s + 60 ms a character, rounded up to a second, at most 60 s, plus 20 s with controls.
- An assistive technology reading a toast doesn't hold it: the renderer can't tell.
- The announcement doesn't say that the toast has controls (needs a localized string), and announcements aren't rate-limited.
- Holding by touch and hover uses capture listeners on the document, so a toast in a shadow tree is found through the retargeted target, focus through the focused element.
- Light dismiss of dialogs is only changed on the LightDismissFromClick path.
- A toast's inertness under a modal dialog or fullscreen element is updated at the next rendering update, not at showModal() itself.
- The free line kept for toasts without controls is estimated from the root's line height and font size plus the popover padding and border.
  - Keeping displayed toasts last in the top layer reorders it, so a modal dialog or fullscreen element inside a toast can become the active one over a newer one outside the toasts, and inertness isn't recomputed; a real fix paints toasts last without reordering.
  - The first announcement may be lost when a waiting toast has no accessibility object yet at the moment it is displayed.
- What fits is counted as if the toasts were one after another, however a page lays out `::toasts`.
- `::toasts` isn't made in a document whose root is an SVG element that can't have CSS boxes.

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
git checkout -b incubator/toasts dc3b9634bb4664b52211370ae928274251ffc280
gclient sync
python3 path/to/apply-patches.py path/to/toasts.patch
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
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/css_test_helpers.cc`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/resolver/style_adjuster.cc`
- `third_party/blink/renderer/core/css/resolver/style_resolver.cc`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/css/style_recalc_change.cc`
- `third_party/blink/renderer/core/dom/build.gni`
- `third_party/blink/renderer/core/dom/document.cc`
- `third_party/blink/renderer/core/dom/document.h`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/dom/element.h`
- `third_party/blink/renderer/core/dom/layout_tree_builder_traversal.cc`
- `third_party/blink/renderer/core/dom/node.cc`
- `third_party/blink/renderer/core/dom/node.h`
- `third_party/blink/renderer/core/dom/popover_data.h`
- `third_party/blink/renderer/core/dom/pseudo_element.cc`
- `third_party/blink/renderer/core/dom/pseudo_element_data.h`
- `third_party/blink/renderer/core/dom/toast_controller.cc`
- `third_party/blink/renderer/core/dom/toast_controller.h`
- `third_party/blink/renderer/core/html/html_dialog_element.cc`
- `third_party/blink/renderer/core/html/html_element.cc`
- `third_party/blink/renderer/core/html/html_element.h`
- `third_party/blink/renderer/core/html/html_element.idl`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/input/keyboard_event_manager.cc`
- `third_party/blink/renderer/core/inspector/inspector_dom_agent.cc`
- `third_party/blink/renderer/core/page/page_animator.cc`
- `third_party/blink/renderer/core/style/computed_style.cc`
- `third_party/blink/renderer/core/style/computed_style_constants.h`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/modules/accessibility/ax_object.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/toasts/README.md`
- `third_party/blink/web_tests/wpt_internal/toasts/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/toasts/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/toasts/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/toasts/clock.html`
- `third_party/blink/web_tests/wpt_internal/toasts/controls.html`
- `third_party/blink/web_tests/wpt_internal/toasts/controls.optional.html`
- `third_party/blink/web_tests/wpt_internal/toasts/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/toasts/keyboard.html`
- `third_party/blink/web_tests/wpt_internal/toasts/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/toasts/manual/browser-interface-manual.html`
- `third_party/blink/web_tests/wpt_internal/toasts/manual/steps.js`
- `third_party/blink/web_tests/wpt_internal/toasts/modal.html`
- `third_party/blink/web_tests/wpt_internal/toasts/popovers.html`
- `third_party/blink/web_tests/wpt_internal/toasts/reftests/above-dialog-ref.html`
- `third_party/blink/web_tests/wpt_internal/toasts/reftests/above-dialog.html`
- `third_party/blink/web_tests/wpt_internal/toasts/reftests/waiting-backdrop.html`
- `third_party/blink/web_tests/wpt_internal/toasts/resources/frame.html`
- `third_party/blink/web_tests/wpt_internal/toasts/resources/toasts.js`
- `third_party/blink/web_tests/wpt_internal/toasts/showing.html`
- `third_party/blink/web_tests/wpt_internal/toasts/stack.html`
- `third_party/blink/web_tests/wpt_internal/toasts/time.html`
- `third_party/blink/web_tests/wpt_internal/toasts/toasts-box.html`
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
out/Default/chrome --enable-blink-features=Toasts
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=Toasts node tools/run-tests.mjs toasts
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/toasts/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=Toasts wpt_internal/toasts
```

## Changes since the last patch

**Since the last version**

- New: `::toasts`, a box in the top layer that the displayed toasts are laid out in. The default style sheet places it, and no longer engine code.
- A toast that fades out keeps its place in the stack until its transition ends.
- Displayed toasts are in flow: their own `position` and insets have no effect.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "toasts patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Toasts](https://github.com/arronei/HTML-Additions/tree/main/toasts) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
