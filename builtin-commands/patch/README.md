# Try More built-in commands in Chromium

This folder holds a Chromium patch that implements [More built-in commands](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`builtin-commands.patch`](builtin-commands.patch) · <a href="builtin-commands.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=builtin-commands), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | Verified 2026-12-17: it applied, built, and passed 48 of 48 tests |
| Runtime flag | `BuiltinCommands` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 48/48 proposal tests; web_tests: All 7 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 60 tests ran as expected (59 passed, 1 didn't), 2 didn't: New failures: external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html, external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: All 55 tests ran as expected (53 passed, 2 didn't). | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Passed: blink_perf.dom 0.1% overall (slowest story custom_element_default_style_html_1 1.2%). Medians of 3 rounds on a shared PC; fails above 10%. | [Details](RESULTS.md#performance) |
| Security review | Passed: No new parsing beyond ASCII case-insensitive matching of fixed keywords. No new IPC: copy-text and share use the existing SystemClipboard (the path document.execCommand('copy') uses) and only write, never read, and only with transient activation and the clipboard-write permissions policy; password inputs are never copied. print calls LocalDOMWindow::print(), which keeps the sandbox allow-modals and prerendering checks, and targets an iframe only when it is a local frame whose origin the button's document can access, so a page can't print a cross-origin frame. Fullscreen and media reuse Blink's existing commands with their user-activation and permissions-policy checks. Everything runs from the button's activation behavior after the cancelable command event, not during style or layout, and holds no new pointers. The new enum values only add branches; the one switch over CommandEventType (HTMLElement::command()) has a default. | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds `copy-text`, `share` and `print` to the `command` attribute of `<button>`, valid for any HTML element, and makes the fullscreen (`toggle-fullscreen`, `request-fullscreen`, `exit-fullscreen`), media (`play-pause`, `play`, `pause`, `toggle-muted`) and details (`toggle`, `open`, `close`) commands available on their own, reusing the steps Blink already has behind HTMLCommandActionsV2 without turning on that feature's other commands (`show-picker`, `step-up`, `step-down` stay unknown). `button.command` returns the new keywords lowercased. All of them run through the existing `command` event and HandleCommandInternal path, so a canceled event, a disabled button or a submit button in a form runs nothing. `copy-text` needs transient activation and the `clipboard-write` permissions policy, and writes text/plain through the system clipboard: a self-targeting button's `value`, a text-like input's or textarea's value (never a password), a select's selected option labels joined with newlines, an output's value, or otherwise the target's `innerText`. `share` needs transient activation and copies the link to the target (an `a` or `area` href, or the page URL with the target's id as the fragment). `print` runs `window.print()` for the page, or for a same-origin iframe's document when the target is that iframe.

### Not implemented yet

- `share` never opens the platform share sheet: navigator.share() lives in modules/webshare, which core can't call, so every share takes the spec's fallback and copies the link. The share data's title and text are not built.
- `print` on a cross-origin or cross-process iframe does nothing (console warning); the spec prints it like the browser's "print frame" command.
- No assistive technology announcement after a copy or a copied link.
- The accessibility mappings (expanded state for details commands, pressed state for play-pause, toggle-muted and toggle-fullscreen, controls relationship) are not implemented.
- The fullscreen, media and details steps are Blink's existing HTMLCommandActionsV2 code, unchanged: for example `play-pause` and `play` log a console warning and do nothing without user activation.
- Not built or run yet: checked by reading only.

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
git checkout -b incubator/builtin-commands 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/builtin-commands.patch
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
- `third_party/blink/renderer/core/dom/element.h`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/builtin_commands.cc`
- `third_party/blink/renderer/core/html/builtin_commands.h`
- `third_party/blink/renderer/core/html/html_details_element.cc`
- `third_party/blink/renderer/core/html/html_element.cc`
- `third_party/blink/renderer/core/html/keywords.json5`
- `third_party/blink/renderer/core/html/media/html_media_element.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/builtin-commands/copy-text.https.html`
- `third_party/blink/web_tests/wpt_internal/builtin-commands/details.html`
- `third_party/blink/web_tests/wpt_internal/builtin-commands/edge-cases.https.html`
- `third_party/blink/web_tests/wpt_internal/builtin-commands/events.html`
- `third_party/blink/web_tests/wpt_internal/builtin-commands/fullscreen.html`
- `third_party/blink/web_tests/wpt_internal/builtin-commands/idl.html`
- `third_party/blink/web_tests/wpt_internal/builtin-commands/media.html`
- `third_party/blink/web_tests/wpt_internal/builtin-commands/resources/commands.js`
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
out/Default/chrome --enable-blink-features=BuiltinCommands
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=BuiltinCommands node tools/run-tests.mjs builtin-commands
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/builtin-commands/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=BuiltinCommands wpt_internal/builtin-commands
```

## Changes since the last patch

First patch.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "builtin-commands patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
