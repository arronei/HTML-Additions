# Image placeholders patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 171/171 proposal tests on Chromium 82d80ef58c, in a one-off build with other patches. web_tests: 24 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/image-placeholder-attribute`.

Ran 2026-12-29 19:14 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

52 tests: 47 passed, 5 skipped.

### Didn't pass or didn't run

- `wpt_internal/image-placeholder-attribute/manual/assistive-technology-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/image-placeholder-attribute/manual/fade-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/image-placeholder-attribute/manual/forced-colors-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/image-placeholder-attribute/manual/indicators-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/image-placeholder-attribute/manual/reduced-motion-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>47 passed</summary>

- `image-placeholder-attribute/tests/accessibility.html` (2/2 subtests)
- `image-placeholder-attribute/tests/csp.html` (3/3 subtests)
- `image-placeholder-attribute/tests/fetching-held.https.html` (2/2 subtests)
- `image-placeholder-attribute/tests/fetching.html` (3/3 subtests)
- `image-placeholder-attribute/tests/idl.html` (12/12 subtests)
- `image-placeholder-attribute/tests/loading-held.https.html` (7/7 subtests)
- `image-placeholder-attribute/tests/loading-state.html` (28/28 subtests)
- `image-placeholder-attribute/tests/placeholder-shown.https.html` (5/5 subtests)
- `image-placeholder-attribute/tests/presentational-hint.html` (62/62 subtests)
- `image-placeholder-attribute/tests/property.html` (12/12 subtests)
- `image-placeholder-attribute/tests/pseudo-element.html` (15/15 subtests)
- `image-placeholder-attribute/tests/security.html` (2/2 subtests)
- `image-placeholder-attribute/tests/showing-held.https.html` (8/8 subtests)
- `image-placeholder-attribute/tests/reftests/above-content.https.html` (1/1 subtests)
- `image-placeholder-attribute/tests/reftests/background-placeholder.https.html` (1/1 subtests)
- `image-placeholder-attribute/tests/reftests/color-fills-content-box.html` (1/1 subtests)
- `image-placeholder-attribute/tests/reftests/gone-when-loaded-or-failed.html` (1/1 subtests)
- `image-placeholder-attribute/tests/reftests/image-not-loaded.https.html` (1/1 subtests)
- `image-placeholder-attribute/tests/reftests/image-object-fit.html` (1/1 subtests)
- `image-placeholder-attribute/tests/reftests/shimmer-painted.https.html` (1/1 subtests)
- `image-placeholder-attribute/tests/reftests/spinner-centered.https.html` (1/1 subtests)
- `image-placeholder-attribute/tests/reftests/spinner-painted.https.html` (1/1 subtests)
- `image-placeholder-attribute/tests/reftests/spinner-pseudo-color.https.html` (1/1 subtests)
- `wpt_internal/image-placeholder-attribute/accessibility.html`
- `wpt_internal/image-placeholder-attribute/csp.html`
- `wpt_internal/image-placeholder-attribute/edge-cases.html`
- `wpt_internal/image-placeholder-attribute/fetching-held.https.html`
- `wpt_internal/image-placeholder-attribute/fetching.html`
- `wpt_internal/image-placeholder-attribute/idl.html`
- `wpt_internal/image-placeholder-attribute/loading-held.https.html`
- `wpt_internal/image-placeholder-attribute/loading-state.html`
- `wpt_internal/image-placeholder-attribute/placeholder-shown.https.html`
- `wpt_internal/image-placeholder-attribute/presentational-hint.html`
- `wpt_internal/image-placeholder-attribute/property.html`
- `wpt_internal/image-placeholder-attribute/pseudo-element.html`
- `wpt_internal/image-placeholder-attribute/reftests/above-content.https.html`
- `wpt_internal/image-placeholder-attribute/reftests/background-placeholder.https.html`
- `wpt_internal/image-placeholder-attribute/reftests/color-fills-content-box.html`
- `wpt_internal/image-placeholder-attribute/reftests/gone-when-loaded-or-failed.html`
- `wpt_internal/image-placeholder-attribute/reftests/image-not-loaded.https.html`
- `wpt_internal/image-placeholder-attribute/reftests/image-object-fit.html`
- `wpt_internal/image-placeholder-attribute/reftests/shimmer-painted.https.html`
- `wpt_internal/image-placeholder-attribute/reftests/spinner-centered.https.html`
- `wpt_internal/image-placeholder-attribute/reftests/spinner-painted.https.html`
- `wpt_internal/image-placeholder-attribute/reftests/spinner-pseudo-color.https.html`
- `wpt_internal/image-placeholder-attribute/security.html`
- `wpt_internal/image-placeholder-attribute/showing-held.https.html`

</details>

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Pending**

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

This check is still running, or hasn't run yet for this version of the patch.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

The attribute value is parsed with the existing CSS color parser and KURL; no new parsing code, buffers or arithmetic on untrusted input. A placeholder url() is fetched through the standard CSS image path (StylePendingImage, ElementStyleResources), so CSP img-src, CORS mode, referrer policy and the memory cache apply as for background-image, and the image is only painted, never exposed to drawImage(), createImageBitmap() or naturalWidth. The painter draws only into the element's own display items with fixed geometry clamped to its box. :stalled exposes nothing that load and progress timing don't already. New Oilpan members (StyleImagePlaceholder::image_, PseudoElementData::image_placeholder_) are traced; the repaint and stall timers are TaskHandles bound with WrapWeakPersistent and cancelled on Dispose and state changes. Restyles requested from image callbacks are skipped during style recalc, so no script or DOM mutation runs during style, layout or paint.

The last change adds `:image-placeholder-shown`. It matches while an image's placeholder is shown, which a page can already tell from the image's load and error events. It had an independent review, and what that found is fixed.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
