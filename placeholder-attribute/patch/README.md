# Try Image placeholders in Chromium

This folder holds a Chromium patch that implements [Image placeholders](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`placeholder-attribute.patch`](placeholder-attribute.patch) · <a href="placeholder-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=placeholder-attribute), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | Verified 2026-12-18: it applied, built, and passed 44 of 44 tests |
| Runtime flag | `PlaceholderAttribute` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 44/44 proposal tests; web_tests: All 6 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: The attribute value is parsed with the existing CSS color parser (strict context) and KURL in the renderer; no new parsing code, buffers or arithmetic. Placeholder URLs are only resolved and stored, never fetched. No new IPC, nothing cross-origin: :placeholder-shown exposes an image's load state, which complete and load events already expose. New Oilpan class StyleImagePlaceholder traces both members. Pseudo-state invalidation is skipped during style recalc by Element::PseudoStateChanged, so no script or DOM mutation runs during style or layout. | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the placeholder content and IDL attribute to img and video (a reflected DOMString), mapped as a presentational hint to a new image-placeholder CSS property: keywords none, spinner and shimmer (ASCII case-insensitive), then a CSS color, then a URL resolved against the document, with whitespace stripped and empty or unparsable values ignored. The image-placeholder property parses none | spinner | shimmer | <color> | <image>, is not inherited, and computes colors to rgb() and url() to an absolute URL (getComputedStyle, CSS.supports, author rules win over the hint). New :loading and :failed pseudo-classes: :loading matches an img that selected a source whose image is not yet loaded or broken (lazy images included), and a video whose poster is loading or, without a poster, whose media is loading with no error and readyState below HAVE_CURRENT_DATA; :failed matches an img whose request is broken (a failed image, or a source with no URL to fetch such as src="") and a video with an error or networkState NETWORK_NO_SOURCE; image and media state changes invalidate both. :placeholder-shown is unchanged. ::image-placeholder is a new style-only pseudo-element (selector, getComputedStyle and author rules), with the user agent styles color: GrayText, an opacity 0.2s transition (none under prefers-reduced-motion) and opacity 0 on img and video that no longer match :loading. Everything is gated on the PlaceholderAttribute runtime feature, implied by HTMLAdditions.

### Not implemented yet

- Nothing is painted: the spinner, shimmer, color and image placeholders, and the ::image-placeholder box above the content, are not drawn. ::image-placeholder generates no pseudo-element or layout box, so its transitions never run and it only exists for getComputedStyle and the cascade.
- Placeholder images given as url() are not fetched.
- Backgrounds: no element is ever waiting for its background images, and image-placeholder has no effect on backgrounds.
- ::image-placeholder accepts every property in the cascade, not only the spec's list (color, opacity, filter, mix-blend-mode, border-radius, transition, animation).
- Gradients and image-set() in image-placeholder keep their specified value: colors and lengths inside them are not computed.
- An img that already loaded and gets a new src drops its old image (Blink replaces the current request), so it waits again, while the spec keeps it complete until the new image arrives.
- A relative URL in the attribute is resolved when the hint is built, so a later change of the document base URL doesn't update it (as with the background attribute).
- The DevTools protocol gains a DOM.PseudoType value, image-placeholder, which the DevTools front end doesn't know.
- Not verified by a build: the image-placeholder computed style field (pointer template with the new StyleImagePlaceholder class), the converter's handling of every color value form, and that no test in webexposed/ needs a baseline for the new property, pseudo-element or IDL attribute.
- :stalled isn't extended to images: it never matches an img, even one that has received no data for the stall timeout.
- DevTools can't force :loading or :failed.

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
git checkout -b incubator/placeholder-attribute 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/placeholder-attribute.patch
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
- `third_party/blink/public/devtools_protocol/domains/DOM.pdl`
- `third_party/blink/public/mojom/use_counter/metrics/css_property_id.mojom`
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/css_property_equality.cc`
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/css_test_helpers.cc`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/properties/longhands/longhands_custom.cc`
- `third_party/blink/renderer/core/css/resolver/style_builder_converter.cc`
- `third_party/blink/renderer/core/css/resolver/style_builder_converter.h`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/dom/presentation_attribute_style.cc`
- `third_party/blink/renderer/core/html/html_element.cc`
- `third_party/blink/renderer/core/html/html_element.h`
- `third_party/blink/renderer/core/html/html_image_element.cc`
- `third_party/blink/renderer/core/html/html_image_element.h`
- `third_party/blink/renderer/core/html/html_image_element.idl`
- `third_party/blink/renderer/core/html/media/html_media_element.cc`
- `third_party/blink/renderer/core/html/media/html_media_element.h`
- `third_party/blink/renderer/core/html/media/html_video_element.cc`
- `third_party/blink/renderer/core/html/media/html_video_element.h`
- `third_party/blink/renderer/core/html/media/html_video_element.idl`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/inspector/inspector_dom_agent.cc`
- `third_party/blink/renderer/core/loader/image_loader.cc`
- `third_party/blink/renderer/core/loader/image_loader.h`
- `third_party/blink/renderer/core/style/build.gni`
- `third_party/blink/renderer/core/style/computed_style_constants.h`
- `third_party/blink/renderer/core/style/style_image_placeholder.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/placeholder-attribute/README.md`
- `third_party/blink/web_tests/wpt_internal/placeholder-attribute/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/placeholder-attribute/idl.html`
- `third_party/blink/web_tests/wpt_internal/placeholder-attribute/loading-state.html`
- `third_party/blink/web_tests/wpt_internal/placeholder-attribute/presentational-hint.html`
- `third_party/blink/web_tests/wpt_internal/placeholder-attribute/property.html`
- `third_party/blink/web_tests/wpt_internal/placeholder-attribute/pseudo-element.html`
- `third_party/blink/web_tests/wpt_internal/placeholder-attribute/resources/fixture.js`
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
out/Default/chrome --enable-blink-features=PlaceholderAttribute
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=PlaceholderAttribute node tools/run-tests.mjs placeholder-attribute
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/placeholder-attribute/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=PlaceholderAttribute wpt_internal/placeholder-attribute
```

## Changes since the last patch

Follows the spec's switch from :placeholder-shown to new :loading and :failed pseudo-classes: :placeholder-shown no longer matches images or video, the UA fade rule uses :not(:loading), and the wpt_internal copy replaces placeholder-shown.html with loading-state.html, with new :failed edge cases.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "placeholder-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
