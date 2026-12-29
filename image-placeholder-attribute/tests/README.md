# Image placeholders: tests

Conformance tests for the [Image Placeholders spec](../spec/), for browsers that implement it. They test the spec, not
the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and
  what is still manual or untestable.
- [baseline-passes.json](baseline-passes.json) lists the only subtest that passes in a browser without the feature, a
  deliberate no-regression guard. Every other subtest fails without the feature, so a pass means the browser does
  what the spec says. If another subtest passes in a browser without the feature, that subtest is broken:
  `node tools/run-tests.mjs --baseline image-placeholder-attribute`, in a stock Chrome, fails and names it ("passes without
  the feature").
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature, each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the feature mustn't change, and a loud PASSES WITHOUT THE FEATURE if a check is broken), and a check by eye with a reference where it can't (what the spinner and the shimmer look like, the fade, reduced motion, a screen reader). Checks by eye are disabled, reading NOT SUPPORTED, where the feature isn't there. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how. Select a
test to read it. Each assertion message says what the spec expects and which section says so. They share
[resources/fixture.js](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/resources/fixture.js).

An image has to be kept from arriving for its placeholder to be tested, in one of three ways:

- A lazily loaded `img` far below the viewport is never requested until a test sets `loading="eager"`, and a `video`
  with `preload="none"` never fetches. Each image is a new `data:` URL, so none is already available.
- The `.https.html` tests register a service worker, [held-worker.js](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/held-worker.js), that holds a response back and sends it
  when the test says: nothing, a 404, a network error, the first bytes, the first scan of a progressive JPEG, or all
  of it. That is how they test an image that is half loaded, a first pass, a stalled image, a poster, and a background
  image. Service workers need a secure context, hence `.https`.
- Negative assertions come after a positive one: "doesn't match", "no placeholder", and "not fetched" are asserted
  beside a control that does match, show, or fetch, so they fail in a browser without the feature.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/idl.html) | `placeholder` reflects its content attribute as a string, unparsed, on `HTMLImageElement` and `HTMLVideoElement`, with custom element reactions. Each prototype has its own attribute; `HTMLMediaElement`, `audio`, and other elements don't; the `placeholder` of `input` and `textarea` is unchanged. |
| [presentational-hint.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/presentational-hint.html) | The attribute parses as a keyword, then a CSS color, then a URL, and sets `image-placeholder`, on `img` and `video` only. Covers ASCII whitespace and case only (U+00A0, U+017F), CSS colors but not legacy ones or CSS-wide keywords, URLs resolved against the base URL and encoded in the document's encoding, and invalid URLs. `url()`, gradients, `blur data:…`, `thumbhash(…)`, `dominant`, and `pulse` are plain URLs. An `img` in a `picture` uses its own attribute. The hint follows the attribute, loses to every author rule (also `:where()`), is removed by `revert`, and isn't written to `style`. |
| [property.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/property.html) | `image-placeholder` takes exactly one of `none`, `spinner`, `shimmer`, a color, or an image; its initial and computed values (absolute URLs, computed colors); it isn't inherited, animates discretely, and is the only property the spec adds. Author rules win over the attribute. |
| [loading-state.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/loading-state.html) | `:loading` matches an `img` from the start (lazy or not, `src`, `srcset`, or `picture`) until its image loads, and a `video` as its poster, `error`, `networkState`, and `readyState` say. `:failed` matches an `img` that could not load (a decoding error, a 404, `src=""`, an empty `srcset`), whatever its `alt`, and a `video` whose source failed. An `img` with no `src` matches neither. Only `img` and `video` match: not `audio`, image buttons, `object`, `embed`, `iframe`, SVG images, or backgrounds. No element matches both. Style sheets, `:has()`, and `querySelectorAll()` follow the state. `:placeholder-shown` is unaffected, and `:stalled` doesn't match images that aren't stuck. |
| [loading-held.https.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/loading-held.https.html) | With responses held back: an `img` matches `:loading` until its last byte, also once its size is known; it becomes `:failed` on a 404 or a network error, before or after the first bytes; a loaded `img` with a new `src` doesn't match `:loading` again; `:stalled` matches an `img` that has received nothing for the stall timeout and stops when data arrives; a `video` waits for its poster; an `img` that isn't rendered, or isn't in a document, matches as its request says. |
| [placeholder-shown.https.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/placeholder-shown.https.html) | `:image-placeholder-shown` matches an `img` or `video` that is waiting for its image, with or without a placeholder, and no other element. An `img` stops matching at the first pass of a progressive image, while it still matches `:loading`. A `video` matches also while nothing is fetched. Style sheets, `:has()`, and `querySelectorAll()` follow the state. |
| [pseudo-element.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/pseudo-element.html) | `::image-placeholder` is a pseudo-element selector with the user agent styles (`GrayText`, `transition: opacity 0.2s`, `transition: none` under reduced motion) on `img`, `video`, and other elements. Its opacity is 1 while the placeholder shows and 0 once the image has loaded, failed, or has nothing to load, and for a spinner or shimmer on a video that isn't fetching. Only `color`, `opacity`, `filter`, `mix-blend-mode`, `border-radius`, transitions, and animations apply; author rules win, and `::placeholder` rules don't reach it. The placeholder fades out over 0.2 seconds when the image arrives, authors can change or remove the fade, an image that is already available never shows it, and it never changes the element's size. |
| [showing-held.https.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/showing-held.https.html) | With responses held back: an `img` with only the top rows of its image keeps its placeholder, and one with the first pass of a progressive image loses it while still matching `:loading`. A video's spinner shows only from the moment it fetches until its first frame, or while its poster is arriving. An element shows its placeholder while any of its background images is arriving. The placeholder goes away when the fetch fails, takes no part in hit testing or layout, and never shows on image buttons, SVG images, `object`, `embed`, `iframe`, `canvas`, or `audio`. |
| [fetching.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/fetching.html) | A placeholder URL, from the attribute or the property, is fetched when the element is rendered, isn't delayed by `loading="lazy"`, and isn't fetched while the element isn't rendered. |
| [fetching-held.https.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/fetching-held.https.html) | The placeholder's request is the request of a CSS background image (destination, mode, credentials, referrer), whatever the element's `crossorigin` and `referrerpolicy`. |
| [csp.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/csp.html) | `img-src` blocks and reports a placeholder URL, from the attribute or the property, and allows a `data:` URL where it allows `data:`. |
| [security.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/security.html) | `drawImage()` and `createImageBitmap()` never see the placeholder, and a `data:` URL placeholder is only decoded as an image: its markup and scripts never run. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/accessibility.html) | A waiting element with a placeholder has the role and name it has without one: the placeholder adds no name to images, links, buttons, or videos. Uses testdriver.js to read the computed role and label. |

Reftests compare a screenshot with a reference page. Each has at least one box that only looks right when a
placeholder is painted, so none passes in a browser without the feature.

| Reftest | What it checks |
| --- | --- |
| [reftests/color-fills-content-box.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/reftests/color-fills-content-box.html) | A color fills the content box of a replaced element, not its padding or border, above its background and under its outline; `transparent` and `none` paint nothing. |
| [reftests/image-object-fit.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/reftests/image-object-fit.html) | An image placeholder is sized and positioned by the element's `object-fit` and `object-position`. |
| [reftests/image-not-loaded.https.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/reftests/image-not-loaded.https.html) | Nothing is painted until the placeholder image itself has loaded, or if it can't be. |
| [reftests/above-content.https.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/reftests/above-content.https.html) | The placeholder is painted above the rows of the image that have arrived, and under the outline. |
| [reftests/background-placeholder.https.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/reftests/background-placeholder.https.html) | While a background image is arriving, a color fills the padding box and an image covers it, centered, above the backgrounds and under the content. |
| [reftests/gone-when-loaded-or-failed.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/reftests/gone-when-loaded-or-failed.html) | No placeholder over an image that has loaded or failed: the failed one shows its alt text as it does without a placeholder. |
| [reftests/spinner-painted.https.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/reftests/spinner-painted.https.html), [reftests/shimmer-painted.https.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/reftests/shimmer-painted.https.html) | A spinner, and a shimmer, paint something in the box, in the pseudo-element's color and not the element's. These are mismatch tests against an empty box, because what the indicator looks like is up to the browser. |
| [reftests/spinner-centered.https.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/reftests/spinner-centered.https.html) | A spinner is centered in the content box, about 2em across, and never larger than the box. |
| [reftests/spinner-pseudo-color.https.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/reftests/spinner-pseudo-color.https.html) | Author `color` and `opacity` on `::image-placeholder` are used when the spinner, shimmer, or color is painted. |

## Manual tests

Some requirements have no web-exposed API: that the indicators move, what they look like, and what a screen reader
says. These pages are in WPT's manual test format: open them in the browser and press Pass or Fail for each step. The
test runner doesn't run them. Each step first checks by script that its sample is waiting and showing its placeholder;
where it isn't, as in a browser without the feature (where "no spinner" or "nothing announced" would look right), the
step fails at once and its buttons are disabled. They hold their images back with the service worker, hence `.https`.

| Test | What it checks |
| --- | --- |
| [manual/indicators-manual.https.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/manual/indicators-manual.https.html) | The spinner turns, in the middle of the box, about 2em across; the shimmer is a pale box with a band that sweeps across it; both use the color of `::image-placeholder`; the placeholder covers the content box, under the outline, with the pseudo-element's `border-radius`. |
| [manual/reduced-motion-manual.https.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/manual/reduced-motion-manual.https.html) | With the reduce-motion setting on: the spinner and the shimmer are drawn still, and the placeholder goes away with no fade. This is the only check of the spec's "must not animate". |
| [manual/fade-manual.https.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/manual/fade-manual.https.html) | The placeholder fades out above the image in about 0.2 seconds; an author `transition` changes the fade and `transition: none` removes it; a progressive image's placeholder leaves at its first rough pass; a video's spinner shows only while it is fetching. |
| [manual/forced-colors-manual.https.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/manual/forced-colors-manual.https.html) | In forced colors mode, the spinner and the shimmer use the theme's disabled-text color (`GrayText`). |
| [manual/assistive-technology-manual.https.html](https://github.com/arronei/HTML-Additions/blob/main/image-placeholder-attribute/tests/manual/assistive-technology-manual.https.html) | With a screen reader: a waiting image is announced by its text alternative only, nothing is announced when it arrives, and a failed image is announced as it is today. |

## With the polyfill

`node tools/run-tests.mjs --polyfill image-placeholder-attribute` runs these tests against the polyfill. The subtests in
[expected-failures.json](../polyfill/expected-failures.json) are expected to fail, 55 of 166. Each is labelled in
[REQUIREMENTS.md](REQUIREMENTS.md#with-the-polyfill-expected-failures) and the
[polyfill README](../polyfill/#where-the-polyfill-differs-from-the-spec):

- **Limit of script** (impossible in JavaScript), 47: everything that needs the `image-placeholder` property in a
  style sheet, the `::image-placeholder` pseudo-element, or `:loading`, `:failed`, and `:stalled` as selectors
  (property.html, 11 of 12; pseudo-element.html, 14 of 15; showing-held.https.html, all 8, which read the
  pseudo-element's opacity; three subtests of loading-state.html; one each in csp.html, fetching.html, and
  fetching-held.https.html, for a URL in the property; two in presentational-hint.html about author rules; the two
  `:stalled` subtests; and four reftests).
- **Polyfill gap** (possible, not done), 4: `getComputedStyle()` answers for `img` and `video` only (two subtests of
  presentational-hint.html), URLs are parsed as UTF-8 whatever the document's encoding, and the placeholder is painted
  under the image (reftests/above-content.https.html).
- **Polyfill bug** (wrong), 4: `:loading` stops once the image's size is known (two subtests of
  loading-held.https.html), a loaded `img` with a new `src` matches `:loading` again, and an empty `poster=""` counts
  as a poster.
