# Try Click-to-load iframes in Chromium

This folder holds a Chromium patch that implements [Click-to-load iframes](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`iframe-poster.patch`](iframe-poster.patch) · <a href="iframe-poster.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=iframe-poster), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259) |
| Status | Verified 2026-12-30: it applied, built, and passed 213 of 213 tests |
| Runtime flag | `IframePoster` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 213/213 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 26 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: No crashes, no memory errors, and no leaks under AddressSanitizer, in a one-off build with other patches and all their features on. 209 of 213 proposal subtests and 26 of the patch's own web tests passed; leaks were looked for in the patch's own tests. The 4 others check that a popup is blocked, and Chromium's small test browser let popups open in that run, also without AddressSanitizer. The patch's own copies of those tests turn popup blocking on there, and passed. Chromium's related tests haven't run under AddressSanitizer with this version yet. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds click-to-load embeds: an `iframe`, `embed` or `object` can show a poster and load nothing until the user interacts with it. It is gated on the `IframePoster` runtime feature, implied by HTMLAdditions.

**Attributes and API**

- `iframe` gets the `interaction` keyword on its `loading` attribute. `embed` and `object` get a `loading` attribute (`eager` or `interaction`) and a `poster` attribute.
- `embed.loading` and `object.loading` reflect `eager` and `interaction`, and `poster` reflects as a URL on all three.
- `:waiting-for-interaction` matches waiting iframes, embeds and objects.

**While it waits**

- The element loads nothing.
- An iframe's navigation is held back in `HTMLFrameOwnerElement`. The frame keeps its initial `about:blank` document and its view stays detached.
- An embed or object stops in `HTMLPlugInElement::UpdatePlugin()` before any fetch, plugin or content frame, with an object's fallback content not rendered.

**What is drawn**

- A new `LayoutInteractionFacade` (a `LayoutImage` with children, like `LayoutImageReplacement`) draws the element. It keeps the iframe's size, 300 by 150 by default.
- The poster is drawn in the content box with `object-fit` and `object-position`, or nothing if it isn't available. It is fetched like a lazy image, only near the viewport, without delaying the load event, and only while the element waits.
- A user agent shadow tree holds the caption (the `title`, in the element's font and color) and the play button.
- The button is an element-backed `::poster-button` pseudo-element (new `kPseudoIdPosterButton`), so author rules and `getComputedStyle(el, '::poster-button')` work.
- The UA style sheet, behind `@supports blink-feature(IframePoster) or blink-feature(HTMLAdditions)`, sets `object-fit: cover`, `cursor: pointer`, a focus ring and the button's default look.

**Loading it**

- A click, Enter or Space, or `click()` loads the element, unless a listener cancels the click.
- Changing `loading` away from `interaction` loads at once (lazily for `lazy`) without passing activation.
- A navigation by name, `window.open()` or `location` that targets a waiting iframe ends the wait and sets the activated origin to the navigation's origin. It passes the activation only for a trusted click on a link or form.

**Passing on the user's activation**

- A trusted click with transient activation passes an activation for the iframe's named features: those `allow` names with a non-empty allowlist.
- The renderer tells the browser process that the wait ended (`LocalFrameHost::DidEndWaitForInteraction`), and the browser process sends the activation with the commit of the first document. So it also reaches a frame in another process.
- That document gets it through Capability Delegation tokens for fullscreen, payment and display-capture, which end when the transient activation duration of the click ends.
- It gets no other activation: what the frame's initial `about:blank` document had from the click on the page is dropped. So it can't open a popup, and `navigator.userActivation` stays false.
- Autoplay needs no token: with `allow="autoplay"` the frame may play because the page has sticky activation.

**Waiting again**

- The element remembers the origin the user agreed to (the activated origin). A later `src` or `data` of that origin loads at once, and another origin waits again.
- A `data:` URL loads when the user activates the element, and the next one waits again. Removal forgets everything.

**Accessibility**

- A waiting element is focused itself, and is exposed as a button named by its title, or by the host it will load from.

### Not implemented yet

- Only fullscreen, payment and display-capture have Capability Delegation tokens; other named features that need activation get nothing. The activation's time is the time of the click handler, not the window's last activation timestamp.
- A navigation by name that targets a waiting iframe ends the wait only when it starts in the process that holds the iframe element. The lookup of a waiting `object` by name finds only objects in same-process documents of the page (not in shadow trees or other pages), and only after no frame of that name is found, not in tree order; it walks each local document's DOM on such a miss.
- An `object` whose `data` is an image is loaded by its image loader and doesn't wait.
- An iframe whose `src` is set to `about:blank` after insertion stops waiting instead of waiting for it (REQUIREMENTS.md ambiguity 6).
- The poster is fetched within a fixed 1250px of the viewport, not the connection-dependent lazy image distance from Settings.
- The caption's legibility over the poster is a text shadow in the page's Canvas color; the play button and caption look are the UA's own (the spec leaves them open).
- The accessible name without a title (`Load content from <host>` / `Load embedded content`) is hard-coded English, not localized.
- The fallback resource timing entry for a frame that loads after waiting starts when the iframe was inserted, not when it was activated.
- No server-side check that a waiting embed or object requests nothing (the tests see only that no document runs and no resource timing entry appears).
- When the navigation that ends the wait creates no document in the browser process (a `javascript:` URL, a download or a 204 response), the next document that the frame loads gets the activation if the click was less than 5 seconds ago.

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
git checkout -b incubator/iframe-poster 37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259
gclient sync
python3 path/to/apply-patches.py path/to/iframe-poster.patch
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
- `content/browser/renderer_host/frame_tree_node.cc`
- `content/browser/renderer_host/frame_tree_node.h`
- `content/browser/renderer_host/navigation_controller_impl.cc`
- `content/browser/renderer_host/navigation_entry_impl.cc`
- `content/browser/renderer_host/navigation_request.cc`
- `content/browser/renderer_host/navigator.cc`
- `content/browser/renderer_host/render_frame_host_impl.cc`
- `content/browser/renderer_host/render_frame_host_impl.h`
- `content/renderer/render_frame_impl.cc`
- `third_party/blink/common/frame/delegated_capability_request_token.cc`
- `third_party/blink/public/common/frame/delegated_capability_request_token.h`
- `third_party/blink/public/devtools_protocol/domains/DOM.pdl`
- `third_party/blink/public/mojom/frame/frame.mojom`
- `third_party/blink/public/mojom/navigation/navigation_params.mojom`
- `third_party/blink/public/web/web_navigation_params.h`
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/css_test_helpers.cc`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/parser/css_selector_parser.cc`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/frame/local_dom_window.cc`
- `third_party/blink/renderer/core/frame/local_dom_window.h`
- `third_party/blink/renderer/core/frame/local_frame.cc`
- `third_party/blink/renderer/core/frame/remote_frame.cc`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/html_embed_element.cc`
- `third_party/blink/renderer/core/html/html_embed_element.idl`
- `third_party/blink/renderer/core/html/html_frame_element_base.cc`
- `third_party/blink/renderer/core/html/html_frame_owner_element.cc`
- `third_party/blink/renderer/core/html/html_frame_owner_element.h`
- `third_party/blink/renderer/core/html/html_iframe_element.cc`
- `third_party/blink/renderer/core/html/html_iframe_element.h`
- `third_party/blink/renderer/core/html/html_iframe_element.idl`
- `third_party/blink/renderer/core/html/html_object_element.cc`
- `third_party/blink/renderer/core/html/html_object_element.h`
- `third_party/blink/renderer/core/html/html_object_element.idl`
- `third_party/blink/renderer/core/html/html_plugin_element.cc`
- `third_party/blink/renderer/core/html/html_plugin_element.h`
- `third_party/blink/renderer/core/html/interaction_facade.cc`
- `third_party/blink/renderer/core/html/interaction_facade.h`
- `third_party/blink/renderer/core/html/keywords.json5`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/html/shadow/shadow_element_names.json5`
- `third_party/blink/renderer/core/html/shadow/shadow_element_utils.cc`
- `third_party/blink/renderer/core/inspector/inspector_dom_agent.cc`
- `third_party/blink/renderer/core/layout/build.gni`
- `third_party/blink/renderer/core/layout/layout_input_node.h`
- `third_party/blink/renderer/core/layout/layout_interaction_facade.cc`
- `third_party/blink/renderer/core/layout/layout_interaction_facade.h`
- `third_party/blink/renderer/core/layout/layout_object.h`
- `third_party/blink/renderer/core/layout/replaced_layout_algorithm.cc`
- `third_party/blink/renderer/core/layout/replaced_layout_algorithm.h`
- `third_party/blink/renderer/core/loader/document_loader.cc`
- `third_party/blink/renderer/core/loader/document_loader.h`
- `third_party/blink/renderer/core/page/focus_controller.cc`
- `third_party/blink/renderer/core/page/frame_tree.cc`
- `third_party/blink/renderer/core/style/computed_style_constants.h`
- `third_party/blink/renderer/core/testing/fake_local_frame_host.cc`
- `third_party/blink/renderer/core/testing/fake_local_frame_host.h`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/modules/accessibility/ax_object.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/README.md`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/activation-expiry.https.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/activation-features.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/activation.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/embed-object-activation.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/embed-object.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/focus.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/idl.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/manual/facade-manual.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/manual/manual.js`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/manual/network-manual.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/manual/tone.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/origin.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/reftests/button-ref.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/reftests/button-style-ref.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/reftests/button-style.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/reftests/button.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/reftests/caption-color-ref.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/reftests/caption-color.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/reftests/caption-font-ref.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/reftests/caption-font.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/reftests/caption-ref.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/reftests/caption.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/reftests/embed-object-ref.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/reftests/embed-object.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/reftests/no-poster-ref.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/reftests/no-poster.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/reftests/poster-broken.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/reftests/poster-contain-ref.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/reftests/poster-contain.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/reftests/poster-cover-ref.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/reftests/poster-cover.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/rendering.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/requests.https.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/resources/frame.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/resources/helpers.js`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/resources/poster.png`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/resources/sw/control.js`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/resources/sw/host.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/resources/sw/worker.js`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/script.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/target-activation.html`
- `third_party/blink/web_tests/wpt_internal/iframe-poster/target.html`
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

Fourth patch (2026-12-30): fixes what failed in the proposal's tests.

- The new document no longer keeps the activation that a click on the page gave the frame's initial `about:blank` document, so `navigator.userActivation` is false and popups stay blocked.
- The activation for the named features goes through the browser process with the commit, so a frame on another origin gets it too. It ends with the click's transient activation duration.
- A navigation by name also ends the wait of an iframe whose frame is in another process.
- Tab moves on from a waiting embed or object.
- An embed or object with a `data:` URL loads when it's activated, instead of waiting forever.
- The tests turn on popup blocking in Chromium's test runner, which leaves it off. No check changed.

Third patch (2026-12-22): the proposal's tests grew from 66 to 213 subtests (a6adf95) and cover embed and object, waiting again by origin, navigation by name, the drawn facade and the activation rules.

- Added `loading`/`poster` on embed and object (waiting before any fetch, plugin or content frame, fallback content hidden).
- The activated origin, so a later src of another origin (or any data: URL) waits again.
- Removal forgetting the pending activation.
- Navigation by name, `window.open()` and location ending an iframe's wait, with activation passed only for a trusted link click or form submission.
- The facade drawing (new `LayoutInteractionFacade` with poster, caption and an element-backed, author-stylable `::poster-button`), with a lazy, non-blocking poster fetch.
- Pending activation for every named feature with a non-empty allowlist parsed from the allow attribute alone (fullscreen, payment and display-capture through Capability Delegation tokens), consumable and only for the first document within the transient activation duration.
- UA rules now sit behind `@supports blink-feature(IframePoster) or blink-feature(HTMLAdditions)` and cover embed and object.
- Resynced `wpt_internal/iframe-poster` with the proposal's tests (now with reftests, manual tests and the service worker resources) and extended `edge-cases.html` with embed/object waiting, fallback content, `::poster-button` styling, poster and title changes, and an empty allowlist.

**Follow-up (2026-12-22, spec d12ba6d)**

- `FrameTree::FindFrameForNavigationInternal` now also considers a waiting `object` with the target name, creates its content frame (about:blank only, its data isn't loaded) through `HTMLObjectElement::CreateContentFrameForNavigationByName()`, and returns it; the navigation then ends the wait in `LocalFrame::Navigate`.
- `REQUIREMENTS.md` resynced.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "iframe-poster patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Click-to-load iframes](https://github.com/arronei/HTML-Additions/tree/main/iframe-poster) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
