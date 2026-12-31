# Try Toggle buttons in Chromium

This folder holds a Chromium patch that implements [Toggle buttons](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`toggle-button.patch`](toggle-button.patch) · <a href="toggle-button.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=toggle-button), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259) |
| Status | Verified 2026-12-31: it applied, built, and passed 110 of 110 tests |
| Runtime flag | `ToggleButton` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 110/110 proposal tests; web_tests: All 12 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: 117 tests ran as expected, 2 didn't: 2 of them also fail without the feature. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 105 tests ran as expected, 2 didn't: 2 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Passed: blink_perf.dom -0.6% overall (slowest story select_multiple_add_html_1 0.9%). Medians of 3 rounds on a shared PC; fails above 10%. | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds toggle buttons to `<button>`, gated on `ToggleButton`, implied by HTMLAdditions.

**API**

- The content attributes are `toggle`, `pressed` and `togglegroup`. The IDL attributes are `isToggle`, `pressed` (custom getter and setter) and `toggleGroupName`.
- A button with `toggle` and no submit or reset type is a toggle button. Its type is recomputed so it isn't a submit or default button and is barred from validation.

**Activation**

- Activation toggles `pressed` after the `click` event and before the command runs.
- It fires trusted `input` (bubbles, composed) and `change` (bubbles) only when connected.
- It skips the form owner steps, so commands and popovers work without a type in a form.
- It leaves buttons that control a built-in target alone.

**Toggle groups**

- A group has one tree, one form owner and an exact non-empty name, also in disconnected trees.
- Every other button is released, mixed ones too, whenever `pressed` is set to a Pressed value.
- A pressed button that joins a group by insertion, attribute change or form owner change gives way, in tree order.

**Forms**

- Pressed toggle buttons with a name are submitted (value or `"on"`).
- Each activation remembers a reset state for the whole group. A form reset restores the buttons whose reset state is Pressed first.

**Default styles**

- UA styles for the pressed and mixed states (`appearance` off; filled with the accent color, or a dashed border) are behind `@supports blink-feature(ToggleButton) or blink-feature(HTMLAdditions)`.

**Accessibility**

- A toggle button is exposed as a toggle button with its pressed state, ignoring `aria-pressed`.
- With `toggle-muted`, `play-pause` or `toggle-fullscreen` commands, it exposes the target's real state.

### Not implemented yet

- **More Built-in Commands state.** A toggle button with a built-in `commandfor` command exposes the target's state for the base commands `toggle-muted` (muted), `play-pause` (playing) and `toggle-fullscreen` (fullscreen element), which are behind `HTMLCommandActionsV2`. The proposal's shorter names `mute` and `fullscreen` work only if the More Built-in Commands patch maps them to the same `CommandEventType` values.
- **Rendering.** The pressed and mixed states turn the native appearance off (`appearance: none`). There is no painter change, so a pressed toggle button looks like a CSS-drawn button, not a native one. If a page sets the background of all its buttons but not their text color, a pressed one still gets `AccentColorText`.
- **Forced colors.** A pressed button has `forced-color-adjust: none` with `Highlight` and `HighlightText`, as a selected option has, so a page's own colors for its border and for elements inside it aren't forced.
- **Form owner changes without an insertion or an attribute change** (a form removed or its ID changed, `form` attribute retargeted, `moveBefore()`) are checked in a microtask, in tree order, so that buttons that join at the same time see each other in tree order. Attribute changes and insertions are checked at once.
- **Legacy activation path.** Toggling runs in `RunActivationBehavior()`, the path used while `CleanUpActivationBehavior` (stable) is on. With that killswitch off, buttons don't toggle.
- **Not in the spec yet, so not done:** restoring the state on reload or history navigation (open issue), copying the reset state to a clone or clearing it when a button stops being a toggle button (ambiguity 10), and excluding a button that is the first child of a `select` (ambiguity 13). An author `role` other than `button` still gets the native toggle button's state only if the ARIA role allows it (ambiguity 9).
- **Nested activation.** Chromium runs the activation behavior of an ancestor with activation behavior after a `type=button` button's, which is unchanged here: a toggle button inside another button or a link also activates that ancestor.
- **No use counters.**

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
git checkout -b incubator/toggle-button 37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259
gclient sync
python3 path/to/apply-patches.py path/to/toggle-button.patch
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
- `third_party/blink/renderer/core/fullscreen/fullscreen.cc`
- `third_party/blink/renderer/core/html/forms/html_button_element.cc`
- `third_party/blink/renderer/core/html/forms/html_button_element.h`
- `third_party/blink/renderer/core/html/forms/html_button_element.idl`
- `third_party/blink/renderer/core/html/forms/html_form_control_element.cc`
- `third_party/blink/renderer/core/html/forms/html_form_element.cc`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/keywords.json5`
- `third_party/blink/renderer/core/html/media/html_media_element.cc`
- `third_party/blink/renderer/core/html/parser/html_document_parser_fastpath.cc`
- `third_party/blink/renderer/core/html/resources/forced_colors.css`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/modules/accessibility/ax_object.cc`
- `third_party/blink/renderer/modules/accessibility/ax_object_cache_impl.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/toggle-button/README.md`
- `third_party/blink/web_tests/wpt_internal/toggle-button/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/toggle-button/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/toggle-button/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/toggle-button/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/toggle-button/forms.html`
- `third_party/blink/web_tests/wpt_internal/toggle-button/groups.html`
- `third_party/blink/web_tests/wpt_internal/toggle-button/idl.html`
- `third_party/blink/web_tests/wpt_internal/toggle-button/manual/appearance-manual.html`
- `third_party/blink/web_tests/wpt_internal/toggle-button/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/toggle-button/manual/steps.js`
- `third_party/blink/web_tests/wpt_internal/toggle-button/reftests/disabled-mixed-pressed-ref.html`
- `third_party/blink/web_tests/wpt_internal/toggle-button/reftests/disabled-mixed-pressed.html`
- `third_party/blink/web_tests/wpt_internal/toggle-button/reftests/disabled-mixed-ref.html`
- `third_party/blink/web_tests/wpt_internal/toggle-button/reftests/disabled-mixed.html`
- `third_party/blink/web_tests/wpt_internal/toggle-button/reftests/disabled-pressed-ref.html`
- `third_party/blink/web_tests/wpt_internal/toggle-button/reftests/disabled-pressed.html`
- `third_party/blink/web_tests/wpt_internal/toggle-button/reftests/mixed-pressed-ref.html`
- `third_party/blink/web_tests/wpt_internal/toggle-button/reftests/mixed-pressed.html`
- `third_party/blink/web_tests/wpt_internal/toggle-button/reftests/mixed-ref.html`
- `third_party/blink/web_tests/wpt_internal/toggle-button/reftests/mixed.html`
- `third_party/blink/web_tests/wpt_internal/toggle-button/reftests/pressed-ref.html`
- `third_party/blink/web_tests/wpt_internal/toggle-button/reftests/pressed.html`
- `third_party/blink/web_tests/wpt_internal/toggle-button/resources/blank.html`
- `third_party/blink/web_tests/wpt_internal/toggle-button/resources/toggle.js`
- `third_party/blink/web_tests/wpt_internal/toggle-button/toggle.html`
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
out/Default/chrome --enable-blink-features=ToggleButton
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=ToggleButton node tools/run-tests.mjs toggle-button
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/toggle-button/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=ToggleButton wpt_internal/toggle-button
```

## Changes since the last patch

**Since the last version**

- New default look: a pressed button is filled with the system's accent color, and a mixed one has a dashed border in that color. Disabled ones are gray.
- In forced colors mode a pressed button is filled with `Highlight`.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "toggle-button patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Toggle buttons](https://github.com/arronei/HTML-Additions/tree/main/toggle-button) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
