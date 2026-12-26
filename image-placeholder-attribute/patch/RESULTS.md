# Image placeholders patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 165/166 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 22 tests ran as expected, 1 didn't: New failures: wpt_internal/image-placeholder-attribute/showing-held.https.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/image-placeholder-attribute`.

Ran 2026-12-26 05:48 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

23 tests: 21 passed, 2 failed.

### Didn't pass or didn't run

- `image-placeholder-attribute/tests/showing-held.https.html`: **failed** (7/8 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the placeholder leaves at the first pass of a progressive image, while the img still matches :loading
  assert_equals: after the first pass of a progressive JPEG the user agent can paint a version of the whole image, so the img is not showing its placeholder: &quot;the placeholder leaves and the image sharpens in view&quot; (#showing, #ua-styles) expected &quot;0&quot; but got &quot;1&quot;</pre>

  </details>
- `wpt_internal/image-placeholder-attribute/showing-held.https.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] the placeholder leaves at the first pass of a progressive image, while the img still matches :loading
    assert_equals: after the first pass of a progressive JPEG the user agent can paint a version of the whole image, so the img is not showing its placeholder: &quot;the placeholder leaves and the image sharpens in view&quot; (#showing, #ua-styles) expected &quot;0&quot; but got &quot;1&quot;</pre>

  </details>

<details markdown="1"><summary>21 passed</summary>

- `image-placeholder-attribute/tests/accessibility.html` (2/2 subtests)
- `image-placeholder-attribute/tests/csp.html` (3/3 subtests)
- `image-placeholder-attribute/tests/fetching-held.https.html` (2/2 subtests)
- `image-placeholder-attribute/tests/fetching.html` (3/3 subtests)
- `image-placeholder-attribute/tests/idl.html` (12/12 subtests)
- `image-placeholder-attribute/tests/loading-held.https.html` (7/7 subtests)
- `image-placeholder-attribute/tests/loading-state.html` (28/28 subtests)
- `image-placeholder-attribute/tests/presentational-hint.html` (62/62 subtests)
- `image-placeholder-attribute/tests/property.html` (12/12 subtests)
- `image-placeholder-attribute/tests/pseudo-element.html` (15/15 subtests)
- `image-placeholder-attribute/tests/security.html` (2/2 subtests)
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

</details>

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Pending**

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

This check is still running, or hasn't run yet for this version of the patch.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- The attribute value is parsed with the existing CSS color parser and KURL; no new parsing code, buffers or arithmetic on untrusted input.
- A placeholder url() is fetched through the standard CSS image path (StylePendingImage, ElementStyleResources), so CSP img-src, CORS mode, referrer policy and the memory cache apply as for background-image, and the image is only painted, never exposed to drawImage(), createImageBitmap() or naturalWidth.
- The painter draws only into the element's own display items with fixed geometry clamped to its box.
- :stalled exposes nothing that load and progress timing don't already.
- New Oilpan members (StyleImagePlaceholder::image_, PseudoElementData::image_placeholder_) are traced; the repaint and stall timers are TaskHandles bound with WrapWeakPersistent and cancelled on Dispose and state changes.
- Restyles requested from image callbacks are skipped during style recalc, so no script or DOM mutation runs during style, layout or paint.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
