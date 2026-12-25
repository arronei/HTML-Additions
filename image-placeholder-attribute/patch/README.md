# Try Image placeholders in Chromium

This folder holds a Chromium patch that implements [Image placeholders](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`image-placeholder-attribute.patch`](image-placeholder-attribute.patch) · <a href="image-placeholder-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=image-placeholder-attribute), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | **Latest run 2026-12-25 on Chromium 82d80ef58c:** didn't pass works, memory; see the results page. Last verified 2026-12-18. |
| Runtime flag | `ImagePlaceholderAttribute` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 139/166 proposal tests; web_tests: 14 tests ran as expected, 9 didn't: New failures: wpt_internal/image-placeholder-attribute/loading-state.html, wpt_internal/image-placeholder-attribute/reftests/spinner-pseudo-color.https.html, wpt_internal/image-placeholder-attribute/reftests/shimmer-painted.https.html, wpt_internal/image-placeholder-attribute/reftests/spinner-painted.https.html, wpt_internal/image-placeholder-attribute/pseudo-element.html, wpt_internal/image-placeholder-attribute/presentational-hint.html, wpt_internal/image-placeholder-attribute/loading-held.https.html, wpt_internal/image-placeholder-attribute/showing-held.https.html, wpt_internal/image-placeholder-attribute/edge-cases.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 374 tests ran as expected (366 passed, 8 didn't), 13 didn't: 4 of them also fail without the feature. New failures: wpt_internal/image-placeholder-attribute/presentational-hint.html, wpt_internal/image-placeholder-attribute/reftests/shimmer-painted.https.html, wpt_internal/image-placeholder-attribute/reftests/spinner-painted.https.html, wpt_internal/image-placeholder-attribute/reftests/spinner-pseudo-color.https.html, wpt_internal/image-placeholder-attribute/edge-cases.html, wpt_internal/image-placeholder-attribute/loading-state.html, wpt_internal/image-placeholder-attribute/pseudo-element.html, wpt_internal/image-placeholder-attribute/showing-held.https.html, wpt_internal/image-placeholder-attribute/loading-held.https.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 359 tests ran as expected (353 passed, 6 didn't), 5 didn't: 4 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `placeholder` attribute to `img` and `video`, which shows something while the image or video loads. It is gated on the `ImagePlaceholderAttribute` runtime feature, implied by HTMLAdditions.

**Attribute and property**

- `placeholder` is a content and IDL attribute (a reflected `DOMString`), mapped as a presentational hint to a new `image-placeholder` CSS property.
- Its value is tried as the keywords `none`, `spinner` and `shimmer` (ASCII case-insensitive), then a CSS color, then a URL resolved against the document.
- `image-placeholder` parses `none | spinner | shimmer | <color> | <image>` and is not inherited.
- It computes colors to `rgb()`, `url()` to an absolute URL, and gradients with computed colors.
- A `url()` is fetched as a CSS image when the element is rendered, with the same request, CSP and lazy-loading rules as `background-image`.

**Loading states**

- `:loading` and `:failed` are new pseudo-classes for `img` and `video`.
- `:stalled` is extended to an `img` that is fetching and has received no data for 3 seconds.
- An `img` that had loaded keeps its image while a new `src` loads, so it doesn't wait again.

**`::image-placeholder`**

- It is a real pseudo-element with no box, generated for every element whose `image-placeholder` isn't `none`.
- Only `color`, `opacity`, `filter`, `mix-blend-mode`, `border-radius` and the transition and animation properties apply to it.
- Its user agent styles load only when the pseudo-element is styled. They are `color: GrayText`, an `opacity 0.2s` transition (none under `prefers-reduced-motion`), and `opacity: 0` for every element that is not showing its placeholder, through an internal UA-only pseudo-class.

**Where it is painted**

- The placeholder is painted while the element is showing it and while it fades out.
- For an `img` or `video` it goes over the content box, above the content and below the outline.
- For any other element with a loading background image it goes over the padding box, directly above the backgrounds.
- A video with `spinner` or `shimmer`, no poster and no fetch in progress doesn't show its placeholder.

**What each kind looks like**

- A color fills the box.
- An image is placed by `object-fit` and `object-position` (or covers the padding box, centered) once it has loaded.
- A spinner is a ring with a gap about 2em across, centered and never larger than the box.
- A shimmer is the color at low opacity with a lighter band moving in the inline direction.
- The spinner and shimmer are drawn still under `prefers-reduced-motion`.

### Not implemented yet

- First pass: an img doesn't stop showing its placeholder at the first pass of a progressive JPEG or interlaced PNG; the placeholder shows until the whole image has loaded (the decoders don't report a first pass). showing-held.https.html's first-pass test fails.
- The spinner and shimmer move by repainting the element about every 16 ms from a timer while they show, not from the animation clock or the compositor.
- url() filters on ::image-placeholder are skipped (the SVG filter isn't observed); the other filter functions apply.
- Background placeholders are painted for block-level boxes only: not for inline boxes, nor for a scroller whose background is painted in its scrolling contents. In a box split across fragments (columns, pages) each fragment uses the whole box's padding box.
- An img that had loaded and gets a new src doesn't match :loading until the new image completes, even once the new image has partly arrived (see the open question in the report on loading-held.https.html).
- :stalled on img checks for new data every 500 ms, so it can match up to half a second after the 3-second timeout.
- The DevTools protocol has a DOM.PseudoType value, image-placeholder, that the DevTools front end doesn't know, and DevTools can't force :loading or :failed.
- A relative URL in the attribute is resolved when the hint is built, so a later change of the document base URL doesn't update it.
- Not verified by a build: the new valid_for_image_placeholder property flag (code generation), moving kPseudoIdImagePlaceholder into the public pseudo-element range, the new DisplayItem type, the universal-rule count of the new pseudo-element UA sheet in VerifyUniversalRuleCount (DCHECK builds), and the painter's FilterEffectBuilder and PathBuilder calls.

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
git fetch origin 82d80ef58c5649e3c0adce480df0e1e476d55c7e
git checkout -b incubator/image-placeholder-attribute 82d80ef58c5649e3c0adce480df0e1e476d55c7e
gclient sync
python3 path/to/apply-patches.py path/to/image-placeholder-attribute.patch
```

[`apply-patches.py`](https://github.com/arronei/project-incubator/blob/main/tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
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
- `third_party/blink/renderer/build/scripts/core/css/properties/templates/css_properties.h.tmpl`
- `third_party/blink/renderer/core/css/css_default_style_sheets.cc`
- `third_party/blink/renderer/core/css/css_default_style_sheets.h`
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/css_property_equality.cc`
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/css_test_helpers.cc`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/properties/css_property.h`
- `third_party/blink/renderer/core/css/properties/longhands/longhands_custom.cc`
- `third_party/blink/renderer/core/css/resolver/element_style_resources.cc`
- `third_party/blink/renderer/core/css/resolver/style_builder_converter.cc`
- `third_party/blink/renderer/core/css/resolver/style_builder_converter.h`
- `third_party/blink/renderer/core/css/resolver/style_resolver.cc`
- `third_party/blink/renderer/core/css/resolver/style_resolver_state.cc`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/dom/presentation_attribute_style.cc`
- `third_party/blink/renderer/core/dom/pseudo_element.cc`
- `third_party/blink/renderer/core/dom/pseudo_element_data.h`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/html_element.cc`
- `third_party/blink/renderer/core/html/html_element.h`
- `third_party/blink/renderer/core/html/html_image_element.cc`
- `third_party/blink/renderer/core/html/html_image_element.h`
- `third_party/blink/renderer/core/html/html_image_element.idl`
- `third_party/blink/renderer/core/html/image_placeholder_pseudo_element.cc`
- `third_party/blink/renderer/core/html/image_placeholder_pseudo_element.h`
- `third_party/blink/renderer/core/html/media/html_media_element.cc`
- `third_party/blink/renderer/core/html/media/html_media_element.h`
- `third_party/blink/renderer/core/html/media/html_video_element.cc`
- `third_party/blink/renderer/core/html/media/html_video_element.h`
- `third_party/blink/renderer/core/html/media/html_video_element.idl`
- `third_party/blink/renderer/core/inspector/inspector_dom_agent.cc`
- `third_party/blink/renderer/core/layout/layout_object.cc`
- `third_party/blink/renderer/core/layout/layout_object_hot.cc`
- `third_party/blink/renderer/core/layout/layout_replaced.h`
- `third_party/blink/renderer/core/loader/image_loader.cc`
- `third_party/blink/renderer/core/loader/image_loader.h`
- `third_party/blink/renderer/core/paint/box_fragment_painter.cc`
- `third_party/blink/renderer/core/paint/build.gni`
- `third_party/blink/renderer/core/paint/image_placeholder_painter.cc`
- `third_party/blink/renderer/core/paint/image_placeholder_painter.h`
- `third_party/blink/renderer/core/paint/replaced_painter.cc`
- `third_party/blink/renderer/core/style/build.gni`
- `third_party/blink/renderer/core/style/computed_style.cc`
- `third_party/blink/renderer/core/style/computed_style.h`
- `third_party/blink/renderer/core/style/computed_style_constants.h`
- `third_party/blink/renderer/core/style/style_image_placeholder.h`
- `third_party/blink/renderer/platform/graphics/paint/display_item.cc`
- `third_party/blink/renderer/platform/graphics/paint/display_item.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/README.md`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/csp.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/fetching-held.https.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/fetching.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/held-worker.js`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/idl.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/loading-held.https.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/loading-state.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/manual/assistive-technology-manual.https.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/manual/fade-manual.https.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/manual/forced-colors-manual.https.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/manual/indicators-manual.https.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/manual/manual.css`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/manual/manual.js`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/manual/reduced-motion-manual.https.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/presentational-hint.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/property.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/pseudo-element.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/reftests/above-content-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/reftests/above-content.https.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/reftests/background-placeholder-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/reftests/background-placeholder.https.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/reftests/color-fills-content-box-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/reftests/color-fills-content-box.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/reftests/gone-when-loaded-or-failed-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/reftests/gone-when-loaded-or-failed.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/reftests/held.js`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/reftests/image-not-loaded-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/reftests/image-not-loaded.https.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/reftests/image-object-fit-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/reftests/image-object-fit.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/reftests/indicator-blank-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/reftests/shimmer-painted.https.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/reftests/spinner-centered-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/reftests/spinner-centered.https.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/reftests/spinner-painted.https.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/reftests/spinner-pseudo-color-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/reftests/spinner-pseudo-color.https.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/resources/baseline.jpg`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/resources/fixture.js`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/resources/frame.webm`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/resources/preview.png`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/resources/progressive.jpg`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/resources/windows-1252.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/security.html`
- `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/showing-held.https.html`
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
out/Default/chrome --enable-blink-features=ImagePlaceholderAttribute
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=ImagePlaceholderAttribute node tools/run-tests.mjs image-placeholder-attribute
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/image-placeholder-attribute/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=ImagePlaceholderAttribute wpt_internal/image-placeholder-attribute
```

## Changes since the last patch

Brings the patch up to the reviewed spec and tests (45 to 166 subtests).

**What changed**

- `::image-placeholder` is now a real `PseudoElement` (`ImagePlaceholderPseudoElement`, no box) instead of a style-only selector, with a cascade filter for the properties that apply.
- The user agent rules moved out of `html.css` (they were keyed on `:loading`) into a pseudo-element UA sheet keyed on 'showing its placeholder' through a new UA-only `:-internal-image-placeholder-hidden` pseudo-class, so they cover every element, video's no-fetch rule and backgrounds.
- New `ImagePlaceholderPainter` paints color, image, spinner and shimmer placeholders over the content box of img and video and over the padding box of elements whose background images are loading.
- image-placeholder `url()` and gradients are now `StyleImages`: `url()` is fetched when the element is rendered, and gradients compute their colors.
- `ImageLoader` gains `:stalled` for img and keeps a loaded img from waiting again while a new src loads.

**Tests**

- The `wpt_internal` copy is resynced from the proposal's tests (reftests, manual tests, `held-worker.js` and resources added), and `edge-cases.html` now expects opacity 0 on a div's placeholder (the spec's second UA rule) and covers the internal pseudo-class, the cascade filter, removing and re-adding image-placeholder, a failed new src on a loaded img, and backgrounds.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "image-placeholder-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Image placeholders](https://github.com/arronei/HTML-Additions/tree/main/image-placeholder-attribute) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
