# Try The `enabledby` attribute in Chromium

This folder holds a Chromium patch that implements [The `enabledby` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`enabledby-attribute.patch`](enabledby-attribute.patch) · <a href="enabledby-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=enabledby-attribute), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | Verified 2026-12-17: it applied, built, and passed 29 of 29 tests |
| Runtime flag | `EnabledbyAttribute` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 29/29 proposal tests; web_tests: All 5 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: 329 tests ran as expected (326 passed, 3 didn't), 1 didn't: 1 of them also fail without the feature. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 324 tests ran as expected (321 passed, 3 didn't), 1 didn't: 1 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: No new IPC, parsing of untrusted bytes, or cross-origin data. The attribute value is only used as an ID lookup in the element's own tree scope (Element::GetElementAttribute). The registry is a Document supplement holding Member<> references to connected elements, removed in RemovedFrom; the IdTargetObserver holds a Member<Document> and is unregistered when the entry goes; the scheduled microtask binds a WeakPersistent. Recursion in the dormancy algorithm is bounded by the cycle path (each element appears at most once on it), so depth is bounded by the number of elements with the attribute. Recompute is reentrancy-guarded, runs no script (restyle and disabled-state invalidation only, inside an EventDispatchForbiddenScope), and is deferred to a microtask when script is forbidden or the lifecycle doesn't allow tree mutations. Focus moves only from the existing focus-clearing timer task, where script may run. | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `enabledby` global attribute on HTML elements. Its value is the ID of a controlling element (found with the attr-associated element rules, so `enabledByElement` can also set it, and IDs are looked up in the element's own tree, connected or not); until that control is on, the element is dormant. A checkbox or radio button is on when checked, an `<option>` when selected, any other `<input>`, `<select>` or `<textarea>` when its value isn't empty, and nothing else is on; a control that is disabled (by its own attribute, a disabled fieldset outside its first legend, or for an option its select) or that is in a dormant subtree is off, a missing ID makes the element dormant, and cycles are dormant. Dormancy is worked out live from the spec's algorithm with a path to stop cycles. `:dormant` (a new pseudo-class, parsed only with the feature on) matches dormant elements, and html.css hides them with `[enabledby]:dormant { display: none }`, which author rules can override. Form controls and fieldsets in a dormant subtree, including the dependent element itself and controls in a fieldset's first legend, are disabled through the ancestor-disabled state Blink already keeps for disabled fieldsets, so they match `:disabled`, aren't submitted, are barred from constraint validation, can't be focused and get `formDisabledCallback`, while their `disabled` IDL attribute stays false and values are kept. A per-document registry of connected elements with the attribute tracks each one's dormancy and, synchronously when a control's value, checkedness, selectedness or disabled state changes, when the attribute changes, or when the ID it names moves (an IdTargetObserver, also in the middle of an insertion or removal), restyles the elements whose dormancy changed and resets their controls' disabled state, as a fieldset's `disabled` does; in a tree that isn't connected, a control's change resets the disabled state under every element with the attribute in that tree. In update the rendering, right after animation frame callbacks, each document fires `dormantchange` (a non-bubbling, non-cancelable `ToggleEvent` with `oldState`/`newState` of `dormant`/`enabled`) at each connected element with the attribute whose state differs from the one last reported, in shadow-including tree order, recording the first state without an event and forgetting it when the attribute is removed; then, if the focused element has a dormant shadow-including inclusive ancestor, focus moves to the nearest such ancestor's controlling element that is focusable, or the focus fixup rule applies (the focus-clearing timer leaves such focus to this step). `enabledBy`, `enabledByElement` and `ondormantchange` (IDL and content attribute) are exposed.

### Not implemented yet

- Not verified by a build or a run: written by reading the code. In particular unverified: that every way a control's value, checkedness or selectedness changes reaches `SetNeedsValidityCheck()` or `HTMLOptionElement::SetSelectedState()` (the two places that tell the registry); a path that doesn't would leave `:dormant` styling and the disabled state stale until the next change, though `matches(':dormant')` is always current.
- Changes found during a lifecycle update (style or layout) are applied at the next microtask checkpoint, not synchronously.
- The dormantchange and focus steps run in `PageAnimator::ServiceScriptedAnimations` after animation frame callbacks, so before the style and layout of that frame (the spec puts them just before the focus fixup rule, after them). They don't run for a document whose rendering is throttled or paused; while it isn't rendered, focus can stay on a disabled control in a dormant subtree, because the focus-clearing timer leaves that case to the rendering step.
- In a tree that isn't connected, the ID an element names isn't watched: dormancy (`:dormant`) is right when read, but the controls' disabled state follows only control and attribute changes in that tree, not ID changes. Once the document has seen the attribute outside a connected tree, each control change in a disconnected tree walks that tree.
- A form-associated custom element's own disabled state, and `<rangegroup>`, aren't counted when deciding whether a controlling element is disabled.
- Dormancy isn't memoized, so long chains of nested `enabledby` are worked out again for each element that depends on them, and the registry rechecks every element with the attribute on each control change: fine for forms, untested at scale.
- An `enabledByElement` set to an element (no ID) isn't watched for that element leaving the tree; dormancy is still right when read, but styling updates only on the next control change.
- The `ondormantchange` content attribute is in HTMLElement's event handler table without a feature check (it only adds a listener for an event that doesn't fire with the feature off); SVG and MathML elements don't get the content attribute.
- DevTools and the accessibility tree get no dormant-specific information beyond the disabled state and display; the controls relation from a controlling element to its dependents (spec #a11y, a should) isn't exposed.
- The `webexposed` global interface listing baselines aren't updated for `enabledBy`/`enabledByElement`/`ondormantchange` (they appear when experimental features are on).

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
git checkout -b incubator/enabledby-attribute 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/enabledby-attribute.patch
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
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/dom/document.cc`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/dom/events/event_target.h`
- `third_party/blink/renderer/core/dom/global_event_handlers.idl`
- `third_party/blink/renderer/core/events/event_type_names.json5`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/forms/enabledby.cc`
- `third_party/blink/renderer/core/html/forms/enabledby.h`
- `third_party/blink/renderer/core/html/forms/html_option_element.cc`
- `third_party/blink/renderer/core/html/forms/listed_element.cc`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_element.cc`
- `third_party/blink/renderer/core/html/html_element.idl`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/page/page_animator.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/enabledby-attribute/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/enabledby-attribute/conditions.html`
- `third_party/blink/web_tests/wpt_internal/enabledby-attribute/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/enabledby-attribute/events.html`
- `third_party/blink/web_tests/wpt_internal/enabledby-attribute/focus.html`
- `third_party/blink/web_tests/wpt_internal/enabledby-attribute/forms.html`
- `third_party/blink/web_tests/wpt_internal/enabledby-attribute/idl.html`
- `third_party/blink/web_tests/wpt_internal/enabledby-attribute/live-updates.html`
- `third_party/blink/web_tests/wpt_internal/enabledby-attribute/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/enabledby-attribute/manual/autofill-manual.html`
- `third_party/blink/web_tests/wpt_internal/enabledby-attribute/rendering.html`
- `third_party/blink/web_tests/wpt_internal/enabledby-attribute/resources/helpers.js`
- `third_party/blink/web_tests/wpt_internal/enabledby-attribute/trees.html`
- `third_party/blink/web_tests/wpt_internal/enabledby-attribute/user-input.html`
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
out/Default/chrome --enable-blink-features=EnabledbyAttribute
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=EnabledbyAttribute node tools/run-tests.mjs enabledby-attribute
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/enabledby-attribute/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=EnabledbyAttribute wpt_internal/enabledby-attribute
```

## Changes since the last patch

Brought up to the proposal's current spec and tests (8568f40). Added the `dormantchange` event (a ToggleEvent built from its init dictionary, so ToggleEvent's open/closed DCHECK isn't hit), the `ondormantchange` handler (GlobalEventHandlers IDL, gated, and the content attribute), and the reported dormancy it needs. Moved the focus step from the focus-clearing timer into update the rendering after animation frame callbacks, for every rendered document (frames included), with the focus fixup rule when no controlling element can take focus; the timer now leaves focus in a dormant subtree to that step. Dormancy changes found in the middle of an insertion or removal (ID observer) or while script is forbidden are now applied at once instead of at the next microtask, so `:disabled` and computed style are current when script next runs (live-updates.html); only changes during a lifecycle update still wait. Controls in a tree that isn't connected are disabled in a dormant subtree too (trees.html). Resynced the proposal's tests (new: accessibility, events, live-updates, rendering, trees, user-input, resources/helpers.js, manual/) and added edge cases for dormantchange (reinsertion, a listener removing a later element, the content attribute, attribute removal before the frame), disconnected trees, and ID changes and removals taking effect at once.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "enabledby-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
