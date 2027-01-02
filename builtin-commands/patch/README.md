# Try More built-in commands in Chromium

This folder holds a Chromium patch that implements [More built-in commands](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`builtin-commands.patch`](builtin-commands.patch) · <a href="builtin-commands.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=builtin-commands), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`9db35b6677e3782f366bd848bf5de8bfd7819d28`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28) |
| Status | Verified 2027-01-01: it applied, built, and passed 207 of 207 tests |
| Runtime flag | `BuiltinCommands` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 207/207 proposal tests; web_tests: All 11 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: 216 tests ran as expected (212 passed, 4 didn't), 2 didn't: 2 of them also fail without the feature. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 205 tests ran as expected (201 passed, 4 didn't), 2 didn't: 2 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Passed: blink_perf.dom -0% overall (slowest story long_sibling_list_html_1 0.9%). Medians of 3 rounds on a shared PC; fails above 10%. | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds `copy`, `share`, `print`, `fullscreen` and `mute` to the `command` attribute of `<button>`, gated on `BuiltinCommands`, implied by HTMLAdditions.

**Commands**

- `request-fullscreen`, `exit-fullscreen`, `play-pause`, `play`, `pause`, `toggle`, and `open` and `close` (on `<details>`) are also available on their own. They reuse the steps Blink already has behind `HTMLCommandActionsV2`, without turning on that feature's other commands.
- Copy, share, print and the fullscreen commands are valid for any HTML element, the media commands for media elements, and `toggle`, `open` and `close` for `details`.
- The old names `copy-text`, `toggle-fullscreen` and `toggle-muted` read as `""`.

**Targets**

- A print or share button with no `commandfor` attribute targets its node document's document element. A `commandfor` that names nothing still gives no target.
- The activation behavior returns when a `command` event listener disconnected the target.

**Copy and share**

- A successful copy, or a share that falls back to copying the link, queues a trusted, bubbling, non-cancelable `copied` event at the button on the DOM manipulation task source.

**Fullscreen**

- `exit-fullscreen` and `fullscreen` exit when the target is shown fullscreen: the fullscreen element is it or a shadow-including descendant.
- A fullscreen request without user activation is still made, and fails with `fullscreenerror`.

**Print**

- `print` on an iframe prints the frame's document whatever its origin. When the document is in another process, the page asks the browser, which asks the frame to run its own print steps.

### Not implemented yet

- `share` never opens the platform share sheet: navigator.share() lives in modules/webshare, which core can't call, so every share takes the spec's fallback, copies the link and fires `copied`. The share data's title and text are not built.
- `print` on an iframe in another process goes through the browser, so Chrome doesn't count it as started by the user: with print preview turned off, repeated prints of the same frame can be held back for a few seconds.
- No assistive technology announcement after a copy or a copied link.
- The accessibility mappings (expanded state for details commands, pressed state for play-pause, mute and fullscreen, controls relationship, and no relation for a print or share button with no commandfor) are not implemented.
- The media and details steps are Blink's existing HTMLCommandActionsV2 code, unchanged: for example `play-pause` and `play` log a console warning and do nothing without user activation.
- The disconnected-target check after the command event applies only to this proposal's commands; the existing popover and dialog commands keep Blink's current behavior.
- The openable commands are a separate proposal (openable-attribute): openable.html and the openable keywords in the IDL and event tests are not copied into wpt_internal.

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
git checkout -b incubator/builtin-commands 9db35b6677e3782f366bd848bf5de8bfd7819d28
gclient sync
python3 path/to/apply-patches.py path/to/builtin-commands.patch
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
- `content/browser/renderer_host/render_frame_proxy_host.cc`
- `content/browser/renderer_host/render_frame_proxy_host.h`
- `content/public/test/fake_local_frame.cc`
- `content/public/test/fake_local_frame.h`
- `content/web_test/renderer/web_frame_test_proxy.cc`
- `third_party/blink/public/mojom/frame/frame.mojom`
- `third_party/blink/public/mojom/frame/remote_frame.mojom`
- `third_party/blink/renderer/core/dom/element.h`
- `third_party/blink/renderer/core/events/event_type_names.json5`
- `third_party/blink/renderer/core/frame/local_frame_mojo_handler.cc`
- `third_party/blink/renderer/core/frame/local_frame_mojo_handler.h`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/builtin_commands.cc`
- `third_party/blink/renderer/core/html/builtin_commands.h`
- `third_party/blink/renderer/core/html/forms/html_input_element.cc`
- `third_party/blink/renderer/core/html/forms/html_select_element.cc`
- `third_party/blink/renderer/core/html/html_details_element.cc`
- `third_party/blink/renderer/core/html/html_element.cc`
- `third_party/blink/renderer/core/html/keywords.json5`
- `third_party/blink/renderer/core/html/media/html_media_element.cc`
- `third_party/blink/renderer/core/testing/fake_remote_frame_host.cc`
- `third_party/blink/renderer/core/testing/fake_remote_frame_host.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/printing/resources/remove-iframe-beforeprint-crash-child.html`
- `third_party/blink/web_tests/wpt_internal/builtin-commands/README.md`
- `third_party/blink/web_tests/wpt_internal/builtin-commands/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/builtin-commands/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/builtin-commands/copy.https.html`
- `third_party/blink/web_tests/wpt_internal/builtin-commands/details.html`
- `third_party/blink/web_tests/wpt_internal/builtin-commands/edge-cases.https.html`
- `third_party/blink/web_tests/wpt_internal/builtin-commands/events.html`
- `third_party/blink/web_tests/wpt_internal/builtin-commands/fullscreen.html`
- `third_party/blink/web_tests/wpt_internal/builtin-commands/idl.html`
- `third_party/blink/web_tests/wpt_internal/builtin-commands/manual/accessibility-manual.html`
- `third_party/blink/web_tests/wpt_internal/builtin-commands/manual/share-print-manual.html`
- `third_party/blink/web_tests/wpt_internal/builtin-commands/media.html`
- `third_party/blink/web_tests/wpt_internal/builtin-commands/pickers.html`
- `third_party/blink/web_tests/wpt_internal/builtin-commands/print.html`
- `third_party/blink/web_tests/wpt_internal/builtin-commands/resources/commands.js`
- `third_party/blink/web_tests/wpt_internal/builtin-commands/resources/frame.html`
- `third_party/blink/web_tests/wpt_internal/builtin-commands/share.optional.https.html`
- `third_party/blink/web_tests/wpt_internal/builtin-commands/steps.html`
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

The patch's own tests all pass in Chromium's own test runner now.

- `window.print()` in content_shell fires `beforeprint` and `afterprint`, as in Chrome. Before, it fired neither, so no web test could see the print command.
- Chromium's `printing/remove-iframe-beforeprint-crash.html` now reaches the case it was written for, so its frame keeps a reference to the top window while it's removed.
- `pickers.html` waits until pointer input reaches a frame of another origin before it clicks there.

**Before that**

The print command now prints an iframe whose document is in another process.

- A new message, `PrintForCommand()`, goes from the page to the browser (`RemoteFrameHost`) and from there to the frame (`LocalFrame`), which runs the same steps as its own `window.print()`, with its own sandbox checks.
- The browser ignores the message unless the process that sent it has the document with the iframe, and the frame is active.

**Third patch**

- Tests resynced from the proposal, which now names `copy.https.html` and `share.optional.https.html` itself, so the patch no longer renames them.

**Second patch**

- For proposal commit 1935b86:
  - Keywords renamed to `copy`, `fullscreen` and `mute` (old names unknown).
  - Print and share with no commandfor target the document element.
  - A `copied` event queued at the button after a successful clipboard write (copy, and share's fallback).
  - exit-fullscreen and fullscreen use "shown fullscreen" (shadow-including descendants), and fullscreen requests are made without activation so they fail with fullscreenerror.
  - Activation returns when the listener disconnected the target.
  - Print on a same-process cross-origin iframe now prints it.
- Tests resynced from the proposal; edge-cases extended for old names, the no-target path, and copied ordering.

**Previously**

- First patch.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "builtin-commands patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [More built-in commands](https://github.com/arronei/HTML-Additions/tree/main/builtin-commands) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
