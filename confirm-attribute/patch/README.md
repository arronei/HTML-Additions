# Try The `confirm` attribute in Chromium

This folder holds a Chromium patch that implements [The `confirm` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`confirm-attribute.patch`](confirm-attribute.patch) · <a href="confirm-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=confirm-attribute), with the changed files listed on the left |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | **Not built or tested yet.** Written 2026-12-17 for the revision above. Build and test results show here as they come in. |
| Runtime flag | `ConfirmAttribute` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Pending: not run yet | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Pending: not run yet | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `confirm` attribute to `<button>`, `<input type=submit|image|reset|button>`, and `<a href>` and `<area href>`. When the attribute isn't empty, activating the element asks the user with the browser's `window.confirm()` dialog before its action runs, and fires a bubbling, non-cancelable `confirm` or `cancel` event at the element. The action (submitting or resetting the form, running a `commandfor` command, toggling a `popovertarget` popover, following or downloading the link) runs only after `confirm`. A submit button or input with a form owner asks after constraint validation and before the `submit` event, so it covers clicks, implicit submission and `requestSubmit(button)`, while `requestSubmit()` and `form.submit()` don't ask. A canceled `click` doesn't ask. If a `confirm` listener removes the element or detaches its frame, the action doesn't run. `confirmMessage` reflects the attribute on all four interfaces, and `onconfirm` is on `GlobalEventHandlers`.

### Not implemented yet

- The prompt is the `window.confirm()` dialog, not the spec's in-page, non-blocking box in the top layer: it blocks script while open, says OK and Cancel instead of repeating the element's name, isn't styleable, and there's no `::confirm` or `::confirm::backdrop` pseudo-element.
- So the proposal's tests that answer the prompt with key presses (focus on Cancel, Enter declines, Tab then Enter confirms, Esc declines, focus moves into the prompt and back, the page is inert, a second activation doesn't open another prompt, removing the element closes the prompt) can't pass. content_shell answers `window.confirm()` with OK at once and prints a `CONFIRM:` line, so the decline cases fail and the tests need baselines; `edge-cases.html` is written for this auto-confirm behavior.
- Where `window.confirm()` can't show (a sandbox without `allow-modals`, page dismissal, the user muted the page's dialogs) the prompt counts as declined and fires `cancel`.
- No `onconfirm` content attribute: only the IDL event handler attribute, so the feature-off behavior of `onconfirm="..."` markup doesn't change.
- Only the `CleanUpActivationBehavior` path (shipped) asks for buttons and inputs; the legacy `DOMActivate` path doesn't.
- The `cancel` event from a declined prompt bubbles to an enclosing `<dialog>`, as the spec notes; nothing special is done for it.
- Not built or run while writing: compiles and behavior are verified by reading only.
- `webexposed` global interface listings will need new baselines for `confirmMessage` and `onconfirm`.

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
git checkout -b incubator/confirm-attribute 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/confirm-attribute.patch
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
- `third_party/blink/renderer/core/dom/events/event_target.h`
- `third_party/blink/renderer/core/dom/global_event_handlers.idl`
- `third_party/blink/renderer/core/events/event_type_names.json5`
- `third_party/blink/renderer/core/html/forms/html_button_element.cc`
- `third_party/blink/renderer/core/html/forms/html_button_element.idl`
- `third_party/blink/renderer/core/html/forms/html_form_element.cc`
- `third_party/blink/renderer/core/html/forms/html_input_element.cc`
- `third_party/blink/renderer/core/html/forms/html_input_element.idl`
- `third_party/blink/renderer/core/html/html_anchor_element.cc`
- `third_party/blink/renderer/core/html/html_anchor_element.idl`
- `third_party/blink/renderer/core/html/html_area_element.idl`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_element.cc`
- `third_party/blink/renderer/core/html/html_element.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/confirm-attribute/actions.html`
- `third_party/blink/web_tests/wpt_internal/confirm-attribute/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/confirm-attribute/idl.html`
- `third_party/blink/web_tests/wpt_internal/confirm-attribute/prompt.html`
- `third_party/blink/web_tests/wpt_internal/confirm-attribute/resources/helpers.js`
- `third_party/blink/web_tests/wpt_internal/confirm-attribute/submit.html`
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
out/Default/chrome --enable-blink-features=ConfirmAttribute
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=ConfirmAttribute node tools/run-tests.mjs confirm-attribute
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/confirm-attribute/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=ConfirmAttribute wpt_internal/confirm-attribute
```

## Changes since the last patch

First patch.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "confirm-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
