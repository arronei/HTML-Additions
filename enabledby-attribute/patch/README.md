# Try The `enabledby` attribute in Chromium

This folder holds a Chromium patch that implements [The `enabledby` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`enabledby-attribute.patch`](enabledby-attribute.patch) · <a href="enabledby-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=enabledby-attribute), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`9db35b6677e3782f366bd848bf5de8bfd7819d28`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28) |
| Status | Verified 2027-01-01: it applied, built, and passed 126 of 126 tests |
| Runtime flag | `EnabledbyAttribute` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 126/126 proposal tests; web_tests: All 11 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: 357 tests ran as expected (355 passed, 2 didn't), 5 didn't: 5 of them also fail without the feature. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 346 tests ran as expected (344 passed, 2 didn't), 5 didn't: 5 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Passed: blink_perf.dom 0.3% overall (slowest story custom_element_default_style_with_shadow_html_1 1.4%); blink_perf.css -1.6% overall (slowest story ImplicitAtScopeMatching_html_1 21%). Medians of 3 rounds on a shared PC; fails above 10%. | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `enabledby` global attribute on HTML elements, which keeps an element dormant until the control it names is on.

**The controlling element**

- The value is the ID of a controlling element, found with the attr-associated element rules, so `enabledByElement` can also set it. IDs are looked up in the element's own tree, connected or not.
- A checkbox or radio button is on when checked, an `<option>` when selected, and any other `<input>`, `<select>` or `<textarea>` when its value isn't empty. Nothing else is on.
- A control is off when it is disabled or in a dormant subtree. Disabled means by its own attribute, by a disabled fieldset outside its first legend, or for an option by its select.
- A missing ID makes the element dormant, and cycles are dormant. Dormancy is worked out live from the spec's algorithm, with a path to stop cycles.

**Styling**

- `:dormant`, a new pseudo-class parsed only with the feature on, matches dormant elements.
- `html.css` hides them with `[enabledby]:dormant { display: none }`, which author rules can override.

**Form controls**

- Form controls and fieldsets in a dormant subtree are disabled, including the dependent element itself and controls in a fieldset's first legend.
- They match `:disabled`, aren't submitted, are barred from constraint validation, can't be focused and get `formDisabledCallback`. Their `disabled` IDL attribute stays false and values are kept.
- This uses the ancestor-disabled state Blink already keeps for disabled fieldsets.

**Keeping it up to date**

- A per-document registry of connected elements with the attribute tracks each one's dormancy.
- It restyles the elements whose dormancy changed and resets their controls' disabled state, as a fieldset's `disabled` does.
- That happens synchronously when a control's value, checkedness, selectedness or disabled state changes, when the attribute changes, or when the ID it names moves (an `IdTargetObserver`, also in the middle of an insertion or removal).
- In a tree that isn't connected, a control's change resets the disabled state under every element with the attribute in that tree.

**The `dormantchange` event**

- In update the rendering, right after animation frame callbacks, it fires at each connected element with the attribute whose state differs from the one last reported, in shadow-including tree order.
- It is a non-bubbling, non-cancelable `ToggleEvent` with `oldState` and `newState` of `dormant` or `enabled`.
- The first state is recorded without an event, and forgotten when the attribute is removed.

**Focus**

- After those events, if the focused element has a dormant shadow-including inclusive ancestor, focus moves to the nearest such ancestor's controlling element that is focusable. Otherwise the focus fixup rule applies.
- The focus-clearing timer leaves such focus to this step.

**API**

- `enabledBy`, `enabledByElement` and `ondormantchange` (IDL and content attribute) are exposed.

### Not implemented yet

- The conditions are checked again when `SetNeedsValidityCheck()` or `HTMLOptionElement::SetSelectedState()` runs. All tests pass with that, but if some way of changing a control calls neither, `:dormant` styling and the disabled state stay out of date until the next change. `matches(':dormant')` is always current.
- Changes found during a lifecycle update (style or layout) are applied at the next microtask checkpoint, not synchronously.
- The dormantchange and focus steps run in `PageAnimator::ServiceScriptedAnimations` after animation frame callbacks, so before the style and layout of that frame (the spec puts them just before the focus fixup rule, after them). They don't run for a document whose rendering is throttled or paused; while it isn't rendered, focus can stay on a disabled control in a dormant subtree, because the focus-clearing timer leaves that case to the rendering step.
- In a tree that isn't connected, the ID an element names isn't watched: dormancy (`:dormant`) is right when read, but the controls' disabled state follows only control and attribute changes in that tree, not ID changes. Once the document has seen the attribute outside a connected tree, each control change in a disconnected tree walks that tree.
- A form-associated custom element's own disabled state, and `<rangegroup>`, aren't counted when deciding whether a controlling element is disabled.
- Dormancy isn't memoized, so long chains of nested `enabledby` are worked out again for each element that depends on them, and the registry rechecks every element with the attribute on each control change: fine for forms, untested at scale.
- An `enabledByElement` set to an element (no ID) isn't watched for that element leaving the tree; dormancy is still right when read, but styling updates only on the next control change.
- SVG and MathML elements get the `ondormantchange` content attribute too, as with every event handler attribute in Chromium. The spec names HTML elements only.
- DevTools and the accessibility tree get no dormant-specific information beyond the disabled state and display; the controls relation from a controlling element to its dependents (spec #a11y, a should) isn't exposed.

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
git fetch origin 9db35b6677e3782f366bd848bf5de8bfd7819d28
git checkout -b incubator/enabledby-attribute 9db35b6677e3782f366bd848bf5de8bfd7819d28
gclient sync
python3 path/to/apply-patches.py path/to/enabledby-attribute.patch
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
- `third_party/blink/web_tests/webexposed/element-instance-property-listing-expected.txt`
- `third_party/blink/web_tests/webexposed/global-interface-listing-expected.txt`
- `third_party/blink/web_tests/wpt_internal/enabledby-attribute/README.md`
- `third_party/blink/web_tests/wpt_internal/enabledby-attribute/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/enabledby-attribute/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/enabledby-attribute/baseline-passes.json`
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

Event handler attributes.

**What changed**

- The `ondormantchange` attribute no longer works while the feature is off (`HTMLElement::TriggersForAttributeName()`). It failed Chromium's `webexposed/event-handler-content-attributes.html` in every build with this patch.

**Tests**

- `edge-cases.html` adds a subtest for the event handler attribute.
- Chromium's own lists of exposed interfaces and element properties (`web_tests/webexposed/`) have the patch's new names.

**Before that**

Resynced the proposal's tests to 8a53317 (22 new dormantchange subtests in `events.html`, plus new subtests in `conditions.html`, `forms.html` and `user-input.html`, and the tests' README, REQUIREMENTS and baseline files).

- No code change: the patch already does what they check.
- In particular, removing the `enabledby` attribute (also through `enabledByElement = null`) forgets the element's reported dormancy at once, so removing it and adding it again before the next frame records the new state without an event, while changing the value without removing it keeps the reported state.

**Earlier today**

- Brought up to 8568f40 (the dormantchange event, the ondormantchange handler, the focus step in update the rendering, live updates during insertion and removal, disconnected trees).

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "enabledby-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [The `enabledby` attribute](https://github.com/arronei/HTML-Additions/tree/main/enabledby-attribute) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
