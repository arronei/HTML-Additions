# Try Click-to-load iframes in Chromium

This folder holds a Chromium patch that implements [Click-to-load iframes](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`iframe-poster.patch`](iframe-poster.patch) · <a href="iframe-poster.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=iframe-poster), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | **Builds; not tested yet.** It applied and built with every other patch on the revision above. Test results show here as they come in. |
| Runtime flag | `IframePoster` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Pending: Couldn't run: no test results | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: No new parsing of untrusted input in C++ beyond case-insensitive keyword compares and one fixed pseudo-element name. The held-back request is a copied ResourceRequestHead in a unique_ptr owned by the element, cleared when the frame is cleared or disconnected and when the element is removed; GC objects are reached only through existing Members. No new IPC: the activation hand-off reuses LocalFrame::NotifyUserActivation, which is only called for the first regular commit in a same-process child, within kActivationLifespan of a trusted click while the parent had transient activation, matching the spec's limits and what the parent could already do with capability delegation. No script runs during style or layout: loading happens from the click default handler or an attribute change, and the frame view is detached or reattached outside layout. While waiting the frame stays about:blank and same-origin with nothing loaded, so no cross-origin data is exposed; the accessible name only uses the src the page set. | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `interaction` keyword to the iframe `loading` attribute. While an iframe with `loading="interaction"` waits, `HTMLFrameOwnerElement` holds back the frame's navigation (the frame keeps its initial about:blank document, sends no request and fires no load event) and keeps the frame's view detached, so the frame isn't painted or hit tested and events go to the iframe element. A click on the iframe, Enter or Space while it's focused, or `iframe.click()` loads the frame unless a listener cancels the click; a trusted click within the transient activation duration passes its activation into the first document the frame commits, only for features the `allow` attribute names with a non-empty allowlist: fullscreen, through the fullscreen capability token of Capability Delegation, so the document can't open a popup and `navigator.userActivation.isActive` stays false (same-process frames only). Setting `loading` to anything else, or removing it, loads the frame at once, or lazily for `lazy`; later `src` changes load at once, and an iframe that's removed and inserted again waits again. `iframe.loading` returns `interaction`, `iframe.poster` reflects the `poster` attribute as a URL, `:waiting-for-interaction` matches a waiting iframe, `::poster-button` parses (as a UA shadow part), and the UA style sheet sets `object-fit: cover`, `cursor: pointer` and a focus ring while it waits. The waiting iframe is focused itself (sequentially and from script) instead of its frame, and is exposed to accessibility as a button named by its title, or by the host it will load from. Gated on the IframePoster runtime feature.

### Not implemented yet

- The facade isn't drawn: a waiting iframe shows only its own background and border. The poster image isn't fetched or painted, there's no title caption, and `::poster-button` parses but matches nothing, because the iframe has no user agent shadow tree for it yet. `object-fit` and `object-position` therefore have no visible effect.
- Of the named features, only fullscreen gets the click's activation: `autoplay` and every other policy-controlled feature are not passed (the spec's "has poster activation" check isn't wired into those APIs). The container policy used to find the named features also includes what `allowfullscreen` and similar attributes add, though only when an `allow` attribute is present.
- The activation is passed only to a frame in the same renderer process: a cross-site frame loads out of process, where the owner element isn't local. The new document is activated when it commits, not at the time of the click, so its activation can last up to the commit delay longer than the spec says. The browser process hears of it after the commit.
- The accessible name without a title (`Load content from <host>` / `Load embedded content`) is hard-coded English, not localized.
- A navigation by name (a link with `target` set to the iframe's name) or through `contentWindow.location` while the iframe waits loads into the hidden frame (spec open issue); the facade stays, and activating it loads `src` again.
- The fallback resource timing entry for a frame that loads after waiting starts at the time the iframe was inserted, not when it was activated.
- Not verified by a build: that the generated bindings pass an `AtomicString` to `HTMLIFrameElement::setLoading()` (the `loading` IDL attribute moved from `[Reflect, ReflectOnly]` to a hand-written getter and setter, modeled on `HTMLInputElement::setType()`), and that detaching and reattaching the frame's view from attribute changes and the click handler raises no lifecycle DCHECK.
- No server-side check that nothing is requested while waiting (the tests only observe that no document runs and no resource timing entry appears).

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
git checkout -b incubator/iframe-poster 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/iframe-poster.patch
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
- `third_party/blink/renderer/core/css/parser/css_selector_parser.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/html/html_frame_element_base.cc`
- `third_party/blink/renderer/core/html/html_frame_owner_element.cc`
- `third_party/blink/renderer/core/html/html_frame_owner_element.h`
- `third_party/blink/renderer/core/html/html_iframe_element.cc`
- `third_party/blink/renderer/core/html/html_iframe_element.h`
- `third_party/blink/renderer/core/html/html_iframe_element.idl`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/loader/document_loader.cc`
- `third_party/blink/renderer/core/page/focus_controller.cc`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/modules/accessibility/ax_object.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/README.md`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/activation.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/idl.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/rendering.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/resources/frame.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/resources/helpers.js`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/script.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/waiting.html`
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
out/Default/chrome --enable-blink-features=IframePoster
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=IframePoster node tools/run-tests.mjs iframe-poster
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/iframe-poster/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=IframePoster wpt_internal/iframe-poster
```

## Changes since the last patch

Second patch (2026-12-17): the proposal test run hung, which the runner reports when a page never fires its load event or its renderer stops answering. The patch passed the click's whole user activation into the frame (LocalFrame::NotifyUserActivation), and the updated tests' frame.html now tries window.open() and requestFullscreen() with it: the frame opened real popup windows in the headless runner, the most likely cause of the hang (not verified, since the browser wasn't run). Following the updated spec, the activation is now passed only for features the allow attribute names, and only fullscreen is passed, as a Capability Delegation fullscreen token, which can't open a popup. Resynced wpt_internal with the proposal's tests (activation.html, resources/frame.html, README.md) and added edge cases for allow without fullscreen, allowfullscreen alone, and popups.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "iframe-poster patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
