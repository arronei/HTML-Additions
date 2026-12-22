# Try The `confirm` attribute in Chromium

This folder holds a Chromium patch that implements [The `confirm` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`confirm-attribute.patch`](confirm-attribute.patch) · <a href="confirm-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=confirm-attribute), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | **Builds; not tested yet.** It applied and built with every other patch on the revision above. Test results show here as they come in. |
| Runtime flag | `ConfirmAttribute` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 34/34 proposal tests; web_tests: 4 tests ran as expected, 1 didn't: New failures: wpt_internal/confirm-attribute/prompt.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 139 tests ran as expected (137 passed, 2 didn't), 6 didn't: New failures: external/wpt/html/semantics/links/hyperlink-auditing/headers.optional.html, wpt_internal/confirm-attribute/submit.html, wpt_internal/confirm-attribute/edge-cases.html, wpt_internal/confirm-attribute/actions.html, wpt_internal/confirm-attribute/prompt.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 139 tests ran as expected (136 passed, 3 didn't), 1 didn't: 1 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Passed: blink_perf.events -0.2% overall (slowest story EventsDispatchingInDeeplyNestedV1ShadowTrees_html_1 0.4%); blink_perf.dom 0% overall (slowest story deep_tree_clonenode_html_1 4.7%). Medians of 3 rounds on a shared PC; fails above 10%. | [Details](RESULTS.md#performance) |
| Security review | Passed: No new parsing or IPC. The message is set as text content and as an aria-label of user-agent elements in a closed user-agent shadow root, never parsed as markup. The prompt is an ordinary modal <dialog> in the page's own document (top layer, inert, close watcher), so it can't show anything a page couldn't show with showModal(), it doesn't look like browser UI, and it doesn't block other pages. Script runs at the same points as before (activation behavior, form submission) plus when the user answers, never during style or layout. Removal from the DOM only updates a map and posts a task to close the dialog, since script and events are forbidden there. All references are Oilpan Members, the posted task holds a Persistent only until it runs, and the controller re-checks state after script: a prompt whose dialog went away is discarded, the confirmed-action pass-through is consumed once, and PrepareForSubmission re-checks the frame and connection as it always does. Nothing is cross-origin. | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `confirm` attribute to `<button>`, `<input type=submit|image|reset|button>`, and `<a href>` and `<area href>`. When the attribute isn't empty, activating the element opens an in-page modal prompt instead of running its action: a user-agent `<dialog>` (role `alertdialog`, named by the message) in the top layer with a `::backdrop`, holding the message (line breaks kept), a Cancel button and a confirm button labeled with the element's name. It doesn't block script. The rest of the document is inert, focus starts on Cancel and returns to the previously focused element when the prompt closes, and Esc or another close request declines. The answer fires a bubbling, non-cancelable `confirm` or `decline` event at the element; only after `confirm` does the action run (submitting or resetting the form, running a `commandfor` command, toggling a `popovertarget` popover, following or downloading the link), with the transient activation of the click on the confirm button. Activating the element again while its prompt is open doesn't open another, and removing the element closes its prompt without an answer. A submit button or input with a form owner asks after constraint validation and before the `submit` event, so it covers clicks, implicit submission and `requestSubmit(button)`; `requestSubmit()` and `form.submit()` don't ask. `confirmMessage` reflects the attribute on all four interfaces, and `onconfirm` and `ondecline` are on `GlobalEventHandlers` and work as content attributes on HTML elements.

### Not implemented yet

- No `::confirm` (or `::confirm::backdrop`) pseudo-element: the prompt is a `<dialog>` in a user-agent shadow root of the `<html>` element, not a pseudo-element of the element that asked. Authors can't style it, and it inherits font and color from `<html>`, not from the element. It looks like a modal `<dialog>` (the spec's UA style sheet rules), with a small UA style for the message and buttons.
- That shadow root is created the first time a prompt opens in a document and stays: it puts `<html>`'s children in a slot, which rebuilds the layout tree once, and a child of `<html>` with a `slot` attribute stops rendering.
- Opening the prompt is `showModal()` on that dialog, so like any modal dialog it closes open `popover=auto` popovers (a confirm button inside a menu popover closes the menu), and the dialog counts in the `<dialog>` use counter.
- Clicks on the prompt's buttons don't bubble into the page, but capturing listeners on the window, the document or `<html>` still see them, targeted at `<html>` (as for any user-agent shadow tree).
- `document.activeElement` is the `<html>` element while focus is in the prompt (the proposal's `prompt.html` only checks that it isn't the element; the spec doesn't say what it is).
- The confirm button's label approximates the accessible name (`aria-label`, then an input's value or alt text, then the element's text), without `aria-labelledby` or `title`. "Cancel" and "OK" aren't localized.
- In a document whose root isn't `<html>`, or that isn't fully active, there's nowhere to show the prompt: the action doesn't run and no event fires.
- If the attribute is removed or the element becomes disabled while its prompt is open, the prompt stays (the spec leaves this open). If the user confirms after the element changed (for example it lost its form owner), the action uses the element's state at that time.
- The `onconfirm` and `ondecline` content attributes work on HTML elements only, not on SVG or MathML elements (their event handler attributes come from a different table).
- Only the `CleanUpActivationBehavior` path (shipped) asks for buttons and inputs; the legacy `DOMActivate` path doesn't.
- Not built or run while writing: compiles and behavior are verified by reading only.
- `webexposed` global interface listings will need new baselines for `confirmMessage`, `onconfirm` and `ondecline`.
- In content_shell, wpt_internal `prompt.html` 'the rest of the page is inert while the prompt is open' fails before reaching its assertions: content_shell's testdriver rejects a pointer action whose origin element is covered by the prompt ("element event-dispatch intercepted"). Chrome runs it.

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
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/confirm_prompt.cc`
- `third_party/blink/renderer/core/html/confirm_prompt.h`
- `third_party/blink/renderer/core/html/forms/html_button_element.cc`
- `third_party/blink/renderer/core/html/forms/html_button_element.h`
- `third_party/blink/renderer/core/html/forms/html_button_element.idl`
- `third_party/blink/renderer/core/html/forms/html_form_control_element.cc`
- `third_party/blink/renderer/core/html/forms/html_form_control_element.h`
- `third_party/blink/renderer/core/html/forms/html_form_element.cc`
- `third_party/blink/renderer/core/html/forms/html_input_element.cc`
- `third_party/blink/renderer/core/html/forms/html_input_element.h`
- `third_party/blink/renderer/core/html/forms/html_input_element.idl`
- `third_party/blink/renderer/core/html/html_anchor_element.cc`
- `third_party/blink/renderer/core/html/html_anchor_element.h`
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

Follows the spec's new `decline` event: declining the prompt (Cancel, Esc or another close request) now fires a bubbling, non-cancelable `decline` event at the element instead of `cancel`, so a `cancel` listener on an enclosing `<dialog>` no longer hears it. Adds `ondecline` to `GlobalEventHandlers` (with `decline` in event_type_names.json5 and an `ondecline` content attribute on HTML elements). Resynced the wpt_internal copies with the proposal's tests, and updated edge-cases.html for the new event name with tests for the `ondecline` content attribute and a prompt inside a dialog.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "confirm-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
