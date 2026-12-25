# Image placeholders patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

139/166 proposal tests; web_tests: 14 tests ran as expected, 9 didn't: New failures: wpt_internal/image-placeholder-attribute/loading-state.html, wpt_internal/image-placeholder-attribute/reftests/spinner-pseudo-color.https.html, wpt_internal/image-placeholder-attribute/reftests/shimmer-painted.https.html, wpt_internal/image-placeholder-attribute/reftests/spinner-painted.https.html, wpt_internal/image-placeholder-attribute/pseudo-element.html, wpt_internal/image-placeholder-attribute/presentational-hint.html, wpt_internal/image-placeholder-attribute/loading-held.https.html, wpt_internal/image-placeholder-attribute/showing-held.https.html, wpt_internal/image-placeholder-attribute/edge-cases.html

Ran 2026-12-25 02:51 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), in 2.5 minutes.

50 tests: 28 passed, 5 skipped, 17 failed.

#### Didn't pass or didn't run

- `image-placeholder-attribute/tests/loading-held.https.html`: **failed** (4/7 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  an img that has loaded does not match :loading again while a new src loads
  assert_equals: so the img is not showing its placeholder while the new src loads: &quot;the placeholder doesn&#39;t come back&quot; (#waiting, #ua-styles) expected &quot;0&quot; but got &quot;1&quot;
  FAIL  :stalled matches an img that has received no data for the stall timeout, until data arrives or it stops loading
  assert_unreached: :stalled should match an img that &quot;matches :loading, has started fetching its image, and has received no data&quot; for the media element stall timeout (#loading-state) (waited 15000ms) Reached unreachable code
  FAIL  style sheets follow :stalled on an img, as in the spec&#39;s example
  assert_equals: before the stall timeout, the img:stalled::image-placeholder rule does not apply: the color is the user agent&#39;s GrayText expected &quot;rgb(109, 109, 109)&quot; but got &quot;rgb(0, 0, 0)&quot;</pre>

  </details>
- `wpt_internal/image-placeholder-attribute/loading-held.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] an img that has loaded does not match :loading again while a new src loads
    assert_equals: so the img is not showing its placeholder while the new src loads: &quot;the placeholder doesn&#39;t come back&quot; (#waiting, #ua-styles) expected &quot;0&quot; but got &quot;1&quot;
  [FAIL] :stalled matches an img that has received no data for the stall timeout, until data arrives or it stops loading
    assert_unreached: :stalled should match an img that &quot;matches :loading, has started fetching its image, and has received no data&quot; for the media element stall timeout (#loading-state) (waited 15000ms) Reached unreachable code
  [FAIL] style sheets follow :stalled on an img, as in the spec&#39;s example
    assert_equals: before the stall timeout, the img:stalled::image-placeholder rule does not apply: the color is the user agent&#39;s GrayText expected &quot;rgb(128, 128, 128)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/image-placeholder-attribute/presentational-hint.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 1 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] parsing &quot;#12&quot;
    assert_equals: placeholder=&quot;#12&quot; on an img: &quot;#12&quot; is not a valid hex color, so it is a URL: a fragment of the document&#39;s own address (steps 4 and 5) expected &quot;url(\\&quot;http://web-platform.test:8001/wpt_internal/image-placeholder-attribute/presentational-hint.html#12\\&quot;)&quot; but got &quot;url(\\&quot;#12\\&quot;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/image-placeholder-attribute/pseudo-element.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the user agent styles while waiting
    assert_equals: color expected &quot;rgb(128, 128, 128)&quot; but got &quot;rgb(0, 0, 0)&quot;
  [FAIL] the placeholder has opacity 0 once the image has loaded
    assert_equals: expected &quot;0&quot; but got &quot;1&quot;
  [FAIL] authors can style ::image-placeholder
    assert_equals: color expected &quot;rgb(70, 130, 180)&quot; but got &quot;rgb(0, 0, 0)&quot;
  [FAIL] a loading indicator waits until a video with preload=&quot;none&quot; starts fetching
    assert_equals: no spinner while nothing loads expected &quot;0&quot; but got &quot;1&quot;
  [FAIL] the user agent styles apply to the placeholder of img, video, and any other element
    assert_equals: #img: the user agent rule &quot;::image-placeholder { color: GrayText }&quot; applies to the placeholder of every element, so its color should be GrayText, not the element&#39;s color (#ua-styles, #alt-transition-property) expected &quot;rgb(128, 128, 128)&quot; but got &quot;rgb(200, 0, 0)&quot;
  [FAIL] the placeholder has opacity 0 on an img that failed or has nothing to load
    assert_equals: an img whose request is broken is not waiting, so it is not showing its placeholder: &quot;A spinner never spins forever over an image that has failed&quot; (#waiting, #ua-styles) expected &quot;0&quot; but got &quot;1&quot;
  [FAIL] on a video that is not fetching, spinner and shimmer wait, from the attribute or a style sheet, and colors and images show
    assert_equals: a video with no poster whose networkState is not NETWORK_LOADING does not show shimmer: &quot;Nothing is being fetched for a loading indicator to report&quot; (#showing) expected &quot;0&quot; but got &quot;1&quot;</pre>

  </details>
- `wpt_internal/image-placeholder-attribute/reftests/spinner-painted.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [11716:42788:1224/183908.013:WARNING:content\browser\cache_storage\cache_storage_manager.cc:348] Multiple CacheStorage instances using the same directory detected
  There are 1 documents currently alive:
  - Document 00005D5C021038C8 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-placeholder-attribute/reftests/shimmer-painted.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [11716:42788:1224/183903.153:WARNING:content\browser\cache_storage\cache_storage_manager.cc:348] Multiple CacheStorage instances using the same directory detected
  There are 1 documents currently alive:
  - Document 00002B0C021038C8 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-placeholder-attribute/reftests/spinner-pseudo-color.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [11716:46792:1224/183900.569:WARNING:content\browser\cache_storage\cache_storage_manager.cc:348] Multiple CacheStorage instances using the same directory detected
  There are 1 documents currently alive:
  - Document 000059AC021077E8 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-placeholder-attribute/loading-state.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] :failed matches an img whose srcset selects no source
    assert_equals: an img whose srcset selects no source is broken, as HTML says, the same way an empty src is: it should match :failed and not :loading (#loading-state) expected &quot;:failed&quot; but got &quot;neither&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/image-placeholder-attribute/showing-held.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] an img with only the top rows of its image keeps showing its placeholder
    assert_equals: and its placeholder has faded to opacity 0 (#ua-styles) expected &quot;0&quot; but got &quot;1&quot;
  [FAIL] the placeholder leaves at the first pass of a progressive image, while the img still matches :loading
    assert_equals: after the first pass of a progressive JPEG the user agent can paint a version of the whole image, so the img is not showing its placeholder: &quot;the placeholder leaves and the image sharpens in view&quot; (#showing, #ua-styles) expected &quot;0&quot; but got &quot;1&quot;
  [FAIL] on a video with preload=&quot;none&quot;, spinner and shimmer show only from the moment it fetches until its first frame, and a color from the start
    assert_equals: the video with a spinner &quot;shows no spinner until&quot; it is played (#example-video-preload) expected &quot;0&quot; but got &quot;1&quot;
  [FAIL] a video with a poster shows its spinner while the poster is still arriving
    assert_equals: precondition: without a poster, the idle video shows no spinner (#showing) expected &quot;0&quot; but got &quot;1&quot;
  [FAIL] an element with image-placeholder shows it while any of its background images is still arriving
    assert_equals: an element whose background image has loaded is not showing its placeholder: opacity 0 (#ua-styles) expected &quot;0&quot; but got &quot;1&quot;
  [FAIL] the placeholder goes away when the fetch fails, at the start or in the middle
    assert_equals: an element &quot;that isn&#39;t waiting for its image because loading failed … shows what it would show without a placeholder&quot;: the placeholder has opacity 0 after the 404 (#waiting, #a11y) expected &quot;0&quot; but got &quot;1&quot;
  [FAIL] an image button, an SVG image, object, embed, iframe, canvas, and audio never show a placeholder
    assert_equals: when inserted, #image-button: other replaced elements are waiting for their image &quot;Never, for now&quot;, so they never show a placeholder: the user agent rule gives it opacity 0 (#waiting, #ua-styles, #later-elements) expected &quot;0&quot; but got &quot;1&quot;</pre>

  </details>
- `wpt_internal/image-placeholder-attribute/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] author styles apply to ::image-placeholder of any element
    assert_equals: author rule expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(0, 0, 0)&quot;
  [FAIL] the user agent styles apply to video
    assert_equals: a video with nothing to wait for expected &quot;0&quot; but got &quot;1&quot;
  [FAIL] the cascade of ::image-placeholder drops properties that do not apply
    assert_equals: color applies expected &quot;rgb(4, 5, 6)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `image-placeholder-attribute/tests/reftests/spinner-pseudo-color.https.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like spinner-pseudo-color-ref.html
  The screenshots differ in 19890 places.</pre>

  </details>
- `image-placeholder-attribute/tests/reftests/spinner-painted.https.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  doesn&#39;t look like indicator-blank-ref.html
  The screenshots look the same.</pre>

  </details>
- `image-placeholder-attribute/tests/reftests/shimmer-painted.https.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  doesn&#39;t look like indicator-blank-ref.html
  The screenshots look the same.</pre>

  </details>
- `image-placeholder-attribute/tests/showing-held.https.html`: **failed** (1/8 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  an img with only the top rows of its image keeps showing its placeholder
  assert_equals: and its placeholder has faded to opacity 0 (#ua-styles) expected &quot;0&quot; but got &quot;1&quot;
  FAIL  the placeholder leaves at the first pass of a progressive image, while the img still matches :loading
  assert_equals: after the first pass of a progressive JPEG the user agent can paint a version of the whole image, so the img is not showing its placeholder: &quot;the placeholder leaves and the image sharpens in view&quot; (#showing, #ua-styles) expected &quot;0&quot; but got &quot;1&quot;
  FAIL  on a video with preload=&quot;none&quot;, spinner and shimmer show only from the moment it fetches until its first frame, and a color from the start
  assert_equals: the video with a spinner &quot;shows no spinner until&quot; it is played (#example-video-preload) expected &quot;0&quot; but got &quot;1&quot;
  FAIL  a video with a poster shows its spinner while the poster is still arriving
  assert_equals: precondition: without a poster, the idle video shows no spinner (#showing) expected &quot;0&quot; but got &quot;1&quot;
  FAIL  an element with image-placeholder shows it while any of its background images is still arriving
  assert_equals: an element whose background image has loaded is not showing its placeholder: opacity 0 (#ua-styles) expected &quot;0&quot; but got &quot;1&quot;
  FAIL  the placeholder goes away when the fetch fails, at the start or in the middle
  assert_equals: an element &quot;that isn&#39;t waiting for its image because loading failed … shows what it would show without a placeholder&quot;: the placeholder has opacity 0 after the 404 (#waiting, #a11y) expected &quot;0&quot; but got &quot;1&quot;
  FAIL  an image button, an SVG image, object, embed, iframe, canvas, and audio never show a placeholder
  assert_equals: when inserted, #image-button: other replaced elements are waiting for their image &quot;Never, for now&quot;, so they never show a placeholder: the user agent rule gives it opacity 0 (#waiting, #ua-styles, #later-elements) expected &quot;0&quot; but got &quot;1&quot;</pre>

  </details>
- `image-placeholder-attribute/tests/pseudo-element.html`: **failed** (3/15 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the user agent styles while waiting
  assert_equals: color expected &quot;rgb(109, 109, 109)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  the placeholder has opacity 0 once the image has loaded
  assert_equals: expected &quot;0&quot; but got &quot;1&quot;
  FAIL  authors can style ::image-placeholder
  assert_equals: color expected &quot;rgb(70, 130, 180)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  a loading indicator waits until a video with preload=&quot;none&quot; starts fetching
  assert_equals: no spinner while nothing loads expected &quot;0&quot; but got &quot;1&quot;
  FAIL  the user agent styles apply to the placeholder of img, video, and any other element
  assert_equals: #img: the user agent rule &quot;::image-placeholder { color: GrayText }&quot; applies to the placeholder of every element, so its color should be GrayText, not the element&#39;s color (#ua-styles, #alt-transition-property) expected &quot;rgb(109, 109, 109)&quot; but got &quot;rgb(200, 0, 0)&quot;
  FAIL  the placeholder has opacity 0 on an img that failed or has nothing to load
  assert_equals: an img whose request is broken is not waiting, so it is not showing its placeholder: &quot;A spinner never spins forever over an image that has failed&quot; (#waiting, #ua-styles) expected &quot;0&quot; but got &quot;1&quot;
  FAIL  on a video that is not fetching, spinner and shimmer wait, from the attribute or a style sheet, and colors and images show
  assert_equals: a video with no poster whose networkState is not NETWORK_LOADING does not show shimmer: &quot;Nothing is being fetched for a loading indicator to report&quot; (#showing) expected &quot;0&quot; but got &quot;1&quot;
  FAIL  only color, opacity, filter, mix-blend-mode, border-radius, transitions, and animations apply to ::image-placeholder
  assert_equals: color applies to ::image-placeholder (#the-pseudo-element) expected &quot;rgb(70, 130, 180)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  author rules win over the user agent rules, and ::placeholder rules don&#39;t reach ::image-placeholder
  assert_equals: a ::placeholder rule, written for text fields, should not style an image&#39;s placeholder: ::image-placeholder is a different pseudo-element (#alt-placeholder-pseudo) expected &quot;rgb(109, 109, 109)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  when the image arrives, the placeholder fades out over 0.2 seconds, and with image-placeholder: none nothing fades
  assert_equals: when the image arrives, &quot;the placeholder fades out over 0.2 seconds&quot;: an opacity transition should run on the img&#39;s ::image-placeholder, which &quot;is generated whether or not the element is showing its placeholder, so that it can fade out&quot; (#ua-styles, #the-pseudo-element) expected 1 but got 0
  FAIL  authors change the fade with transition, or remove it with transition: none
  assert_equals: and the placeholder has opacity 0 at once expected &quot;0&quot; but got &quot;1&quot;
  FAIL  an image that is already available never shows its placeholder
  assert_equals: &quot;An image that is already available, for example from the cache, never shows its placeholder&quot; (#ua-styles) expected &quot;0&quot; but got &quot;1&quot;</pre>

  </details>
- `image-placeholder-attribute/tests/presentational-hint.html`: **failed** (61/62 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  parsing &quot;#12&quot;
  assert_equals: placeholder=&quot;#12&quot; on an img: &quot;#12&quot; is not a valid hex color, so it is a URL: a fragment of the document&#39;s own address (steps 4 and 5) expected &quot;url(\&quot;http://127.0.0.1:53154/image-placeholder-attribute/tests/presentational-hint.html#12\&quot;)&quot; but got &quot;url(\&quot;#12\&quot;)&quot;</pre>

  </details>
- `image-placeholder-attribute/tests/loading-state.html`: **failed** (27/28 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  :failed matches an img whose srcset selects no source
  assert_equals: an img whose srcset selects no source is broken, as HTML says, the same way an empty src is: it should match :failed and not :loading (#loading-state) expected &quot;:failed&quot; but got &quot;neither&quot;</pre>

  </details>
- `wpt_internal/image-placeholder-attribute/manual/assistive-technology-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/image-placeholder-attribute/manual/fade-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/image-placeholder-attribute/manual/indicators-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/image-placeholder-attribute/manual/forced-colors-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/image-placeholder-attribute/manual/reduced-motion-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>28 passed</summary>

- `image-placeholder-attribute/tests/accessibility.html` (2/2 subtests)
- `image-placeholder-attribute/tests/csp.html` (3/3 subtests)
- `image-placeholder-attribute/tests/fetching-held.https.html` (2/2 subtests)
- `image-placeholder-attribute/tests/fetching.html` (3/3 subtests)
- `image-placeholder-attribute/tests/idl.html` (12/12 subtests)
- `image-placeholder-attribute/tests/property.html` (12/12 subtests)
- `image-placeholder-attribute/tests/security.html` (2/2 subtests)
- `image-placeholder-attribute/tests/reftests/above-content.https.html` (1/1 subtests)
- `image-placeholder-attribute/tests/reftests/background-placeholder.https.html` (1/1 subtests)
- `image-placeholder-attribute/tests/reftests/color-fills-content-box.html` (1/1 subtests)
- `image-placeholder-attribute/tests/reftests/gone-when-loaded-or-failed.html` (1/1 subtests)
- `image-placeholder-attribute/tests/reftests/image-not-loaded.https.html` (1/1 subtests)
- `image-placeholder-attribute/tests/reftests/image-object-fit.html` (1/1 subtests)
- `image-placeholder-attribute/tests/reftests/spinner-centered.https.html` (1/1 subtests)
- `wpt_internal/image-placeholder-attribute/accessibility.html`
- `wpt_internal/image-placeholder-attribute/fetching.html`
- `wpt_internal/image-placeholder-attribute/reftests/color-fills-content-box.html`
- `wpt_internal/image-placeholder-attribute/reftests/image-not-loaded.https.html`
- `wpt_internal/image-placeholder-attribute/reftests/image-object-fit.html`
- `wpt_internal/image-placeholder-attribute/reftests/background-placeholder.https.html`
- `wpt_internal/image-placeholder-attribute/reftests/gone-when-loaded-or-failed.html`
- `wpt_internal/image-placeholder-attribute/reftests/spinner-centered.https.html`
- `wpt_internal/image-placeholder-attribute/reftests/above-content.https.html`
- `wpt_internal/image-placeholder-attribute/idl.html`
- `wpt_internal/image-placeholder-attribute/fetching-held.https.html`
- `wpt_internal/image-placeholder-attribute/security.html`
- `wpt_internal/image-placeholder-attribute/property.html`
- `wpt_internal/image-placeholder-attribute/csp.html`

</details>

### Memory safety: Not passed

374 tests ran as expected (366 passed, 8 didn't), 13 didn't: 4 of them also fail without the feature. New failures: wpt_internal/image-placeholder-attribute/presentational-hint.html, wpt_internal/image-placeholder-attribute/reftests/shimmer-painted.https.html, wpt_internal/image-placeholder-attribute/reftests/spinner-painted.https.html, wpt_internal/image-placeholder-attribute/reftests/spinner-pseudo-color.https.html, wpt_internal/image-placeholder-attribute/edge-cases.html, wpt_internal/image-placeholder-attribute/loading-state.html, wpt_internal/image-placeholder-attribute/pseudo-element.html, wpt_internal/image-placeholder-attribute/showing-held.https.html, wpt_internal/image-placeholder-attribute/loading-held.https.html

Ran 2026-12-25 02:51 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), in 6.2 minutes.

394 tests: 366 passed, 7 skipped, 8 expected failures, 4 known failures, 9 failed.

#### Didn't pass or didn't run

- `wpt_internal/image-placeholder-attribute/loading-held.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] an img that has loaded does not match :loading again while a new src loads
    assert_equals: so the img is not showing its placeholder while the new src loads: &quot;the placeholder doesn&#39;t come back&quot; (#waiting, #ua-styles) expected &quot;0&quot; but got &quot;1&quot;
  [FAIL] :stalled matches an img that has received no data for the stall timeout, until data arrives or it stops loading
    assert_unreached: :stalled should match an img that &quot;matches :loading, has started fetching its image, and has received no data&quot; for the media element stall timeout (#loading-state) (waited 15000ms) Reached unreachable code
  [FAIL] style sheets follow :stalled on an img, as in the spec&#39;s example
    assert_equals: before the stall timeout, the img:stalled::image-placeholder rule does not apply: the color is the user agent&#39;s GrayText expected &quot;rgb(128, 128, 128)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/image-placeholder-attribute/showing-held.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] an img with only the top rows of its image keeps showing its placeholder
    assert_equals: and its placeholder has faded to opacity 0 (#ua-styles) expected &quot;0&quot; but got &quot;1&quot;
  [FAIL] the placeholder leaves at the first pass of a progressive image, while the img still matches :loading
    assert_equals: after the first pass of a progressive JPEG the user agent can paint a version of the whole image, so the img is not showing its placeholder: &quot;the placeholder leaves and the image sharpens in view&quot; (#showing, #ua-styles) expected &quot;0&quot; but got &quot;1&quot;
  [FAIL] on a video with preload=&quot;none&quot;, spinner and shimmer show only from the moment it fetches until its first frame, and a color from the start
    assert_equals: the video with a spinner &quot;shows no spinner until&quot; it is played (#example-video-preload) expected &quot;0&quot; but got &quot;1&quot;
  [FAIL] a video with a poster shows its spinner while the poster is still arriving
    assert_equals: precondition: without a poster, the idle video shows no spinner (#showing) expected &quot;0&quot; but got &quot;1&quot;
  [FAIL] an element with image-placeholder shows it while any of its background images is still arriving
    assert_equals: an element whose background image has loaded is not showing its placeholder: opacity 0 (#ua-styles) expected &quot;0&quot; but got &quot;1&quot;
  [FAIL] the placeholder goes away when the fetch fails, at the start or in the middle
    assert_equals: an element &quot;that isn&#39;t waiting for its image because loading failed … shows what it would show without a placeholder&quot;: the placeholder has opacity 0 after the 404 (#waiting, #a11y) expected &quot;0&quot; but got &quot;1&quot;
  [FAIL] an image button, an SVG image, object, embed, iframe, canvas, and audio never show a placeholder
    assert_equals: when inserted, #image-button: other replaced elements are waiting for their image &quot;Never, for now&quot;, so they never show a placeholder: the user agent rule gives it opacity 0 (#waiting, #ua-styles, #later-elements) expected &quot;0&quot; but got &quot;1&quot;</pre>

  </details>
- `wpt_internal/image-placeholder-attribute/pseudo-element.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the user agent styles while waiting
    assert_equals: color expected &quot;rgb(128, 128, 128)&quot; but got &quot;rgb(0, 0, 0)&quot;
  [FAIL] the placeholder has opacity 0 once the image has loaded
    assert_equals: expected &quot;0&quot; but got &quot;1&quot;
  [FAIL] authors can style ::image-placeholder
    assert_equals: color expected &quot;rgb(70, 130, 180)&quot; but got &quot;rgb(0, 0, 0)&quot;
  [FAIL] a loading indicator waits until a video with preload=&quot;none&quot; starts fetching
    assert_equals: no spinner while nothing loads expected &quot;0&quot; but got &quot;1&quot;
  [FAIL] the user agent styles apply to the placeholder of img, video, and any other element
    assert_equals: #img: the user agent rule &quot;::image-placeholder { color: GrayText }&quot; applies to the placeholder of every element, so its color should be GrayText, not the element&#39;s color (#ua-styles, #alt-transition-property) expected &quot;rgb(128, 128, 128)&quot; but got &quot;rgb(200, 0, 0)&quot;
  [FAIL] the placeholder has opacity 0 on an img that failed or has nothing to load
    assert_equals: an img whose request is broken is not waiting, so it is not showing its placeholder: &quot;A spinner never spins forever over an image that has failed&quot; (#waiting, #ua-styles) expected &quot;0&quot; but got &quot;1&quot;
  [FAIL] on a video that is not fetching, spinner and shimmer wait, from the attribute or a style sheet, and colors and images show
    assert_equals: a video with no poster whose networkState is not NETWORK_LOADING does not show shimmer: &quot;Nothing is being fetched for a loading indicator to report&quot; (#showing) expected &quot;0&quot; but got &quot;1&quot;</pre>

  </details>
- `wpt_internal/image-placeholder-attribute/loading-state.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] :failed matches an img whose srcset selects no source
    assert_equals: an img whose srcset selects no source is broken, as HTML says, the same way an empty src is: it should match :failed and not :loading (#loading-state) expected &quot;:failed&quot; but got &quot;neither&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/image-placeholder-attribute/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] author styles apply to ::image-placeholder of any element
    assert_equals: author rule expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(0, 0, 0)&quot;
  [FAIL] the user agent styles apply to video
    assert_equals: a video with nothing to wait for expected &quot;0&quot; but got &quot;1&quot;
  [FAIL] the cascade of ::image-placeholder drops properties that do not apply
    assert_equals: color applies expected &quot;rgb(4, 5, 6)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/image-placeholder-attribute/reftests/spinner-painted.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [42156:18280:1224/184128.899:WARNING:content\browser\cache_storage\cache_storage_manager.cc:348] Multiple CacheStorage instances using the same directory detected
  There are 1 documents currently alive:
  - Document 00007EA402103910 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-placeholder-attribute/reftests/spinner-pseudo-color.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [42156:18280:1224/184135.401:WARNING:content\browser\cache_storage\cache_storage_manager.cc:348] Multiple CacheStorage instances using the same directory detected
  There are 1 documents currently alive:
  - Document 00007EE402105BC0 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-placeholder-attribute/presentational-hint.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 1 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] parsing &quot;#12&quot;
    assert_equals: placeholder=&quot;#12&quot; on an img: &quot;#12&quot; is not a valid hex color, so it is a URL: a fragment of the document&#39;s own address (steps 4 and 5) expected &quot;url(\\&quot;http://web-platform.test:8001/wpt_internal/image-placeholder-attribute/presentational-hint.html#12\\&quot;)&quot; but got &quot;url(\\&quot;#12\\&quot;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/image-placeholder-attribute/reftests/shimmer-painted.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [42156:18280:1224/184127.257:WARNING:content\browser\cache_storage\cache_storage_manager.cc:348] Multiple CacheStorage instances using the same directory detected
  There are 1 documents currently alive:
  - Document 00007EE402103910 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-video-element/video-solid-color-frames.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [36288:18248:1224/184124.305:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:139] Failed to enum adapter by LUID
  [36288:18248:1224/184124.305:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:161] Failed to get an adapter by LUID
  [37048:18336:1224/184124.308:ERROR:media\filters\ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [37048:18336:1224/184124.309:ERROR:media\filters\ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [37048:18336:1224/184124.311:ERROR:media\filters\ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [37048:11592:1224/184124.317:WARNING:media\filters\ffmpeg_demuxer.cc:1704] PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS
  [37048:11592:1224/184124.317:ERROR:third_party\blink\renderer\core\html\media\html_media_element.cc:5860] SetError: {code=4, message=&quot;PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS: FFmpegDemuxer: no supported streams&quot;}
  [37048:18336:1224/184124.318:ERROR:media\filters\ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [37048:11592:1224/184124.318:WARNING:media\filters\ffmpeg_demuxer.cc:1704] PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS
  [37048:11592:1224/184124.319:ERROR:third_party\blink\renderer\core\html\media\html_media_element.cc:5860] SetError: {code=4, message=&quot;PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS: FFmpegDemuxer: no supported streams&quot;}
  [37048:18336:1224/184124.321:ERROR:media\filters\ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [37048:11592:1224/184124.321:WARNING:media\filters\ffmpeg_demuxer.cc:1704] PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS
  [37048:11592:1224/184124.321:ERROR:third_party\blink\renderer\core\html\media\html_media_element.cc:5860] SetError: {code=4, message=&quot;PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS: FFmpegDemuxer: no supported streams&quot;}
  [37048:18336:1224/184124.324:ERROR:media\filters\ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [37048:11592:1224/184124.345:WARNING:media\filters\ffmpeg_demuxer.cc:1704] PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-video-element/video-poster-shown-after-play-before-first-frame.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) NotSupportedError: Failed to execute &#39;addSourceBuffer&#39; on &#39;MediaSource&#39;: The type provided (&#39;video/mp4; codecs=&quot;avc1.4d001e&quot;&#39;) is unsupported.</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-video-element/resize-during-playback.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] mp4 video
    assert_equals: Expected resize event, but got error event instead expected &quot;resize&quot; but got &quot;error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-img-element/current-pixel-density/error.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] &lt;img id=&quot;ref&quot; src=&quot;404&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0
  [FAIL] &lt;img srcset=&quot;404&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0
  [FAIL] &lt;img srcset=&quot;404 0.5x&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0
  [FAIL] &lt;img srcset=&quot;404 2x&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0
  [FAIL] &lt;img srcset=&quot;404 100w&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0
  [FAIL] &lt;img srcset=&quot;404 100w&quot; sizes=&quot;500px&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0
  [FAIL] &lt;img src=&quot;404 100w&quot; sizes=&quot;500px&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-iframe.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: PASS CRASH TIMEOUT FAIL.
- `external/wpt/html/semantics/embedded-content/the-video-element/video_timeupdate_on_seek.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [37716:49676:1224/184157.832:ERROR:media\filters\ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [37716:30144:1224/184157.914:WARNING:media\filters\ffmpeg_demuxer.cc:1704] PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS
  [37716:30144:1224/184157.914:ERROR:third_party\blink\renderer\core\html\media\html_media_element.cc:5860] SetError: {code=4, message=&quot;PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS: FFmpegDemuxer: no supported streams&quot;}</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-img-element/animated-webp-update.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402113198 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-img-element/relevant-mutations-lazy.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-not-fully-active.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/css/selectors/invalidation/has-complexity.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: PASS CRASH TIMEOUT FAIL.
- `external/wpt/html/semantics/embedded-content/the-video-element/video_initially_paused.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210B550 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/current-request-microtask-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Current request microtask handling with multiple tasks.
    assert_equals: currentSrc should be http://web-platform.test:8001/images/green.png?0.200382172852126 expected &quot;http://web-platform.test:8001/images/green.png?0.200382172852126&quot; but got &quot;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/src-then-lazy-load.html`: **skipped**. Chromium's TestExpectations skips it (`crbug.com/375209498 crbug.com/568811068 external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/src-then-lazy-load.html [ Skip Timeout ]`)
- `external/wpt/html/semantics/embedded-content/the-img-element/ismap/img-ismap-coordinates-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/image-placeholder-attribute/manual/indicators-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/image-placeholder-attribute/manual/reduced-motion-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/image-placeholder-attribute/manual/assistive-technology-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/image-placeholder-attribute/manual/forced-colors-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/image-placeholder-attribute/manual/fade-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>366 passed</summary>

- `wpt_internal/image-placeholder-attribute/fetching-held.https.html`
- `wpt_internal/image-placeholder-attribute/reftests/background-placeholder.https.html`
- `wpt_internal/image-placeholder-attribute/reftests/above-content.https.html`
- `wpt_internal/image-placeholder-attribute/reftests/image-object-fit.html`
- `wpt_internal/image-placeholder-attribute/reftests/spinner-centered.https.html`
- `wpt_internal/image-placeholder-attribute/reftests/image-not-loaded.https.html`
- `wpt_internal/image-placeholder-attribute/reftests/color-fills-content-box.html`
- `wpt_internal/image-placeholder-attribute/reftests/gone-when-loaded-or-failed.html`
- `wpt_internal/image-placeholder-attribute/csp.html`
- `wpt_internal/image-placeholder-attribute/fetching.html`
- `wpt_internal/image-placeholder-attribute/property.html`
- `wpt_internal/image-placeholder-attribute/accessibility.html`
- `wpt_internal/image-placeholder-attribute/idl.html`
- `wpt_internal/image-placeholder-attribute/security.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/current-request-microtask.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/lazy-out-of-band-load.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/not-broken-while-load-task-scheduled.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/fail-to-resolve.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/current-pixel-density/basic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/current-pixel-density/pixel-density-lifecycle.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-parsing.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-2d.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-2d.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/parse-a-sizes-attribute-standards-mode.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-rendering-3.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-dynamic-attributes.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-dynamic-001.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-rendering-2.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/parse-a-sizes-attribute-display-none.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/implicit-sizes-ignores-width.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-rendering.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-resize-observer-removes-auto.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-dynamic-002.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-unrendered.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-rendering-dynamic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/parse-a-sizes-attribute-quirks-mode.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-many-commas-crash.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/parse-a-sizes-attribute-width-1000px.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/environment-changes/viewport-change.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/environment-changes/picture-resize-complete.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/picture-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-zoom.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-2d.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-cached.optional.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-zoom-change.optional.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-2d-cached.tentative.optional.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/parse-a-srcset-attribute.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/srcset-media-dynamic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/avoid-reload-on-resize.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/srcset-w-reselect-on-resize.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/dimension-getter-transform.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-crossorigin-change.sub.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-srcset.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/Image-constructor.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/not-rendered-dimension-getter.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-srcdoc-relative-uri-print.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/disconnected-image-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-with-quick-attach-svg.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-with-quick-attach.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-settlement-timing.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-svg.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-path-changes-svg.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-picture.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-path-changes.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-image-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-multiple-times.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/natural-size-orientation.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/invalid-src.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/relevant-mutations.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-viewport-dynamic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/delay-load-event-detached.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/document-adopt-base-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/data-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/svg-image-subpixel-size-loads.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/historical-progress-event.window.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-with-containment-and-size.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/not-rendered-below-viewport-image-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/list-of-available-images-does-not-coalesce-in-flight-requests.sub.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/not-rendered-image-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-relevant-mutations.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-subframe-detached-crash.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-data-url-to-https.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested-4.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-to-eager.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested-3.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/animated-image-update.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-available.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/svg-img-with-external-stylesheet.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/scrolling-below-viewport-image-lazy-loading-in-iframe.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/remove-element-and-scroll.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/move-element-and-scroll.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-src-encoding-parse.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-base-url-2.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/null-image-source.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/non-active-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-created-in-active-document-crash.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img.complete.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-negative-margin.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-use-list-of-available-images.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/source-relevant-mutations.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-slow-aspect-ratio.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-source-set.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/available-images-onload.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-compositing-large-scale-change.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-alternate-no-store.window.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/invisible-image.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/available-images.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/list-of-available-images-copied-between-controlled-documents.https.optional.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/document-base-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset-natural-size-in-dynamic-iframe.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-cross-origin-iframe-002.sub.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-far.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/404-response-with-actual-image-data.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-move-into-script-disabled-iframe.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/below-viewport-image-loading-lazy-load-event.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-complete-after-error.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-src-complete.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-different-crossorigin.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-media.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-below-viewport-dynamic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/svg-img-zero-height-with-viewbox.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-cross-origin-iframe-001.sub.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/reuse-img.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-picture-ancestor.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-script-disabled-iframe.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-multicol.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/currentSrc-blob-cache.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/attr-img-fetchpriority.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested-5.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/remove-attribute-src.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-src-in-synthetic-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/empty-src-no-current-request.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-compositing-change.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-base-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/nonexistent-image.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-slow.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/many-same-src.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/width-height-attribute-parsing.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/usemap-casing.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-subpixel-clip.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/content-type-with-parameters.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/adopt-from-image-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-horizontal.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/list-of-available-images-matching.https.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/adoption.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-base-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/naturalWidth-naturalHeight-width-height.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-move-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-eager.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-empty-src.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-horizontal-far.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/responsive-image-select-print.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/svg-img-density-vs-zoom.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/delay-load-event.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-clip-path.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/source-media-outside-doc.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/document-destroyed-crash.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/already-loaded-image-sync-width.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img.complete-2.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-zero-intersection-area.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/delay-load-event-until-move-to-empty-source.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-complete-invalid-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-referrerpolicy-change.sub.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested-2.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-eager.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-load-when-visible.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-load-preload-metadata-deferred.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-window-onload.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-transparent-controls.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-source-inserted-load-event.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-autoplay-deferred.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-load-preload-auto-deferred.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-in-scroller.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-disconnected.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video_dynamic_poster_relative.htm`
- `external/wpt/html/semantics/embedded-content/the-video-element/video_dynamic_poster_absolute.htm`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-resume-on-loading-attribute-change.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/intrinsic_sizes.htm`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-load-deferred.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-not-rendered.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-poster-shown-preload-auto.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-below-viewport-load-event.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-poster-when-visible.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-poster-deferred.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-to-eager.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-import-to-inactive-document-crash.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video_content_text.htm`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-source-poster-deferred.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video_crash_empty_src.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-in-viewport.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-autoplay-when-visible.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video_size_preserved_after_ended.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video_content_image.htm`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-tabindex.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-poster-clone-template.html`
- `external/wpt/css/css-pseudo/parsing/tree-abiding-pseudo-elements.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos-search-text.tentative.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties-in-animation.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo-and-never-matching.html`
- `external/wpt/css/selectors/invalidation/crashtests/has-pseudoclass-only-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/nth-child-of-attribute-crash.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-003.html`
- `external/wpt/css/selectors/invalidation/modal-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-shared-argument-multiple-rules.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/nth-of-namespace-class-invalidation-crash.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-is-child-combinator.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr-largedom.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/part-dir.html`
- `external/wpt/css/selectors/invalidation/defined-in-has.html`
- `external/wpt/css/selectors/invalidation/hover-active-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child.html`
- `external/wpt/css/selectors/invalidation/input-children-changed.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-slot-reassignment.html`
- `external/wpt/css/selectors/invalidation/media-loading-pseudo-classes-in-has.sub.html`
- `external/wpt/css/selectors/invalidation/class-id-attr.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element-subject-child-mutation.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/host-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-first-of-type-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/has-side-effect.html`
- `external/wpt/css/selectors/invalidation/option-disabled-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-is.html`
- `external/wpt/css/selectors/invalidation/input-in-range-in-has-with-readonly.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-not.html`
- `external/wpt/css/selectors/invalidation/has-pseudoclass-only.html`
- `external/wpt/css/selectors/invalidation/user-action-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/part-pseudo.html`
- `external/wpt/css/selectors/invalidation/fullscreen-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-003-crash.html`
- `external/wpt/css/selectors/invalidation/enabled-disabled.html`
- `external/wpt/css/selectors/invalidation/subject-has-invalidation-with-display-none-anchor-element.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/media-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/state-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-complex.html`
- `external/wpt/css/selectors/invalidation/selectorText-dynamic-001.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-001-crash.html`
- `external/wpt/css/selectors/invalidation/has-sibling.html`
- `external/wpt/css/selectors/invalidation/dir-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-in-sibling-position.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute.html`
- `external/wpt/css/selectors/invalidation/has-in-adjacent-position.html`
- `external/wpt/css/selectors/invalidation/input-in-range-disabled-crash.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-with-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-004.html`
- `external/wpt/css/selectors/invalidation/quirks-mode-stylesheet-dynamic-add-001.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-is.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-002.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-first-in-sibling-chain.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-document-element.html`
- `external/wpt/css/selectors/invalidation/sheet-attribute-selector.html`
- `external/wpt/css/selectors/invalidation/negated-has-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/has-unstyled.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-001.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/negated-last-of-type-invalidation.html`
- `external/wpt/css/selectors/invalidation/placeholder-shown.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element.html`
- `external/wpt/css/selectors/invalidation/defined.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/has-append-first-node.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/id-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/nth-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/input-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/target-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/has-in-is-non-subject-compound.html`
- `external/wpt/css/selectors/invalidation/first-child-last-child.html`
- `external/wpt/css/selectors/invalidation/nth-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/user-valid-user-invalid.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-hover.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-subject-position.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree-002.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has-display-none.html`
- `external/wpt/css/selectors/invalidation/attribute-or-elemental-selectors-in-has.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-for-wiping-an-element.html`
- `external/wpt/css/selectors/invalidation/attribute-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/open-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/where.html`
- `external/wpt/css/selectors/invalidation/has-css-nesting-shared.html`
- `external/wpt/css/selectors/invalidation/any-link-attribute-removal.html`
- `external/wpt/css/selectors/invalidation/has-sibling-propagation.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-after-removing-non-first-element.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-child-changes.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child-sibling-remove.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-checked.html`
- `external/wpt/css/selectors/invalidation/negated-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-xhtml.xhtml`
- `external/wpt/css/selectors/invalidation/sibling.html`
- `external/wpt/css/selectors/invalidation/any-link-pseudo.html`
- `external/wpt/css/selectors/invalidation/has-in-ancestor-position.html`
- `external/wpt/css/selectors/invalidation/has-non-identifying-compound-insertion.html`
- `external/wpt/css/selectors/invalidation/negated-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/focus-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/is.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute-xml.xhtml`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/input-in-range-with-disabled.html`
- `external/wpt/css/selectors/invalidation/attribute.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/part-lang.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-multiple-document-elements.html`
- `external/wpt/css/selectors/invalidation/negated-nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/has-sibling-insertion-removal.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-001.html`
- `external/wpt/css/selectors/invalidation/has-custom-state-crash.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-002.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/not-001.html`
- `external/wpt/css/selectors/invalidation/typed-child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/host-context-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/not-002.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-002-crash.html`
- `external/wpt/css/selectors/invalidation/has-in-parent-position.html`
- `external/wpt/css/selectors/invalidation/location-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-headingoffset.html`

</details>

### Regressions: Passed

359 tests ran as expected (353 passed, 6 didn't), 5 didn't: 4 of them also fail without the feature.

Ran 2026-12-25 02:51 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), in 4.2 minutes.

366 tests: 353 passed, 2 skipped, 1 unexpected pass, 6 expected failures, 4 known failures.

#### Didn't pass or didn't run

- `external/wpt/html/semantics/embedded-content/the-img-element/current-pixel-density/error.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] &lt;img id=&quot;ref&quot; src=&quot;404&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0
  [FAIL] &lt;img srcset=&quot;404&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0
  [FAIL] &lt;img srcset=&quot;404 0.5x&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0
  [FAIL] &lt;img srcset=&quot;404 2x&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0
  [FAIL] &lt;img srcset=&quot;404 100w&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0
  [FAIL] &lt;img srcset=&quot;404 100w&quot; sizes=&quot;500px&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0
  [FAIL] &lt;img src=&quot;404 100w&quot; sizes=&quot;500px&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-video-element/video-solid-color-frames.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [20064:40664:1224/184729.433:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:139] Failed to enum adapter by LUID
  [20064:40664:1224/184729.433:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:161] Failed to get an adapter by LUID
  [28840:9796:1224/184729.436:ERROR:media\filters\ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [28840:9796:1224/184729.436:ERROR:media\filters\ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [28840:9796:1224/184729.436:ERROR:media\filters\ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [28840:9796:1224/184729.436:ERROR:media\filters\ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [28840:9796:1224/184729.436:ERROR:media\filters\ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [28840:9796:1224/184729.436:ERROR:media\filters\ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [28840:25812:1224/184729.437:WARNING:media\filters\ffmpeg_demuxer.cc:1704] PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS
  [28840:25812:1224/184729.437:ERROR:third_party\blink\renderer\core\html\media\html_media_element.cc:5860] SetError: {code=4, message=&quot;PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS: FFmpegDemuxer: no supported streams&quot;}
  [28840:25812:1224/184729.437:WARNING:media\filters\ffmpeg_demuxer.cc:1704] PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS
  [28840:25812:1224/184729.437:ERROR:third_party\blink\renderer\core\html\media\html_media_element.cc:5860] SetError: {code=4, message=&quot;PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS: FFmpegDemuxer: no supported streams&quot;}
  [28840:25812:1224/184729.438:WARNING:media\filters\ffmpeg_demuxer.cc:1704] PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS
  [28840:25812:1224/184729.438:ERROR:third_party\blink\renderer\core\html\media\html_media_element.cc:5860] SetError: {code=4, message=&quot;PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS: FFmpegDemuxer: no supported streams&quot;}
  [28840:25812:1224/184729.438:WARNING:media\filters\ffmpeg_demuxer.cc:1704] PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-video-element/resize-during-playback.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] mp4 video
    assert_equals: Expected resize event, but got error event instead expected &quot;resize&quot; but got &quot;error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-video-element/video-poster-shown-after-play-before-first-frame.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) NotSupportedError: Failed to execute &#39;addSourceBuffer&#39; on &#39;MediaSource&#39;: The type provided (&#39;video/mp4; codecs=&quot;avc1.4d001e&quot;&#39;) is unsupported.</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/current-request-microtask-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Current request microtask handling with multiple tasks.
    assert_equals: currentSrc should be http://web-platform.test:8001/images/green.png?0.4846583108621322 expected &quot;http://web-platform.test:8001/images/green.png?0.4846583108621322&quot; but got &quot;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-iframe.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: FAIL PASS CRASH TIMEOUT.
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-not-fully-active.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/html/semantics/embedded-content/the-img-element/animated-webp-update.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000545C02112E88 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-video-element/video_timeupdate_on_seek.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [35996:15572:1224/184815.138:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:139] Failed to enum adapter by LUID
  [35996:15572:1224/184815.138:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:161] Failed to get an adapter by LUID
  [50964:44552:1224/184815.141:ERROR:media\filters\ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [50964:34912:1224/184815.149:WARNING:media\filters\ffmpeg_demuxer.cc:1704] PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS
  [50964:34912:1224/184815.150:ERROR:third_party\blink\renderer\core\html\media\html_media_element.cc:5860] SetError: {code=4, message=&quot;PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS: FFmpegDemuxer: no supported streams&quot;}</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-video-element/video_initially_paused.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000037940210EDB8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-img-element/relevant-mutations-lazy.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL TIMEOUT).
- `external/wpt/html/semantics/embedded-content/the-img-element/ismap/img-ismap-coordinates-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/src-then-lazy-load.html`: **skipped**. Chromium's TestExpectations skips it (`crbug.com/375209498 crbug.com/568811068 external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/src-then-lazy-load.html [ Skip Timeout ]`)

<details markdown="1"><summary>353 passed</summary>

- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/current-request-microtask.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/fail-to-resolve.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/lazy-out-of-band-load.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/not-broken-while-load-task-scheduled.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested-3.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/reuse-img.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-svg.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-settlement-timing.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-with-quick-attach.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-with-quick-attach-svg.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-picture.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-image-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-path-changes-svg.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-path-changes.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/current-pixel-density/basic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/current-pixel-density/pixel-density-lifecycle.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/empty-src-no-current-request.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/svg-img-zero-height-with-viewbox.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-zoom-change.optional.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-2d.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/srcset-media-dynamic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/srcset-w-reselect-on-resize.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-cached.optional.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/avoid-reload-on-resize.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/parse-a-srcset-attribute.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-zoom.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-2d-cached.tentative.optional.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/parse-a-sizes-attribute-width-1000px.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-rendering-2.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-dynamic-002.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/parse-a-sizes-attribute-quirks-mode.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-many-commas-crash.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-2d.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/parse-a-sizes-attribute-standards-mode.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-2d.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-dynamic-attributes.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/parse-a-sizes-attribute-display-none.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-unrendered.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-resize-observer-removes-auto.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-parsing.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-dynamic-001.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-rendering-dynamic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/implicit-sizes-ignores-width.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-rendering.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-rendering-3.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/environment-changes/viewport-change.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/environment-changes/picture-resize-complete.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/list-of-available-images-does-not-coalesce-in-flight-requests.sub.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-picture-ancestor.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-move-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/null-image-source.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-compositing-change.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/picture-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/invalid-src.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/historical-progress-event.window.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-srcset.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-subframe-detached-crash.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/naturalWidth-naturalHeight-width-height.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-far.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-with-containment-and-size.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/data-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset-natural-size-in-dynamic-iframe.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-base-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-src-in-synthetic-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-below-viewport-dynamic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/already-loaded-image-sync-width.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-compositing-large-scale-change.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-slow-aspect-ratio.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/document-base-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-different-crossorigin.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-horizontal.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-base-url-2.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/not-rendered-below-viewport-image-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-data-url-to-https.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-use-list-of-available-images.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/delay-load-event-until-move-to-empty-source.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-empty-src.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-srcdoc-relative-uri-print.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/source-media-outside-doc.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/document-adopt-base-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/list-of-available-images-matching.https.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-complete-after-error.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-horizontal-far.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/svg-image-subpixel-size-loads.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/adoption.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-complete-invalid-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/remove-attribute-src.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/attr-img-fetchpriority.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/nonexistent-image.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/relevant-mutations.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-relevant-mutations.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-zero-intersection-area.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-alternate-no-store.window.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/document-destroyed-crash.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/scrolling-below-viewport-image-lazy-loading-in-iframe.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-source-set.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/remove-element-and-scroll.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-slow.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-base-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-negative-margin.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/404-response-with-actual-image-data.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/not-rendered-dimension-getter.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-multiple-times.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/disconnected-image-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/adopt-from-image-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-script-disabled-iframe.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/content-type-with-parameters.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/not-rendered-image-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-media.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-clip-path.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-cross-origin-iframe-002.sub.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img.complete-2.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/below-viewport-image-loading-lazy-load-event.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-cross-origin-iframe-001.sub.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested-4.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/currentSrc-blob-cache.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-to-eager.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-eager.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-crossorigin-change.sub.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-available.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-src-complete.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/animated-image-update.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-move-into-script-disabled-iframe.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/svg-img-with-external-stylesheet.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/move-element-and-scroll.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/invisible-image.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/available-images-onload.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/Image-constructor.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-referrerpolicy-change.sub.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img.complete.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-src-encoding-parse.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/dimension-getter-transform.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/responsive-image-select-print.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-viewport-dynamic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/delay-load-event-detached.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/available-images.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/width-height-attribute-parsing.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/usemap-casing.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-created-in-active-document-crash.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/list-of-available-images-copied-between-controlled-documents.https.optional.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/delay-load-event.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested-2.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-subpixel-clip.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/non-active-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested-5.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-multicol.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/natural-size-orientation.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/many-same-src.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/source-relevant-mutations.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/svg-img-density-vs-zoom.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-below-viewport-load-event.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-window-onload.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-load-preload-metadata-deferred.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-load-deferred.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-transparent-controls.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video_dynamic_poster_absolute.htm`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-tabindex.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video_dynamic_poster_relative.htm`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-source-poster-deferred.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-autoplay-when-visible.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-in-scroller.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-load-preload-auto-deferred.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-not-rendered.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-autoplay-deferred.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video_content_text.htm`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-import-to-inactive-document-crash.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video_crash_empty_src.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-in-viewport.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-eager.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/intrinsic_sizes.htm`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-to-eager.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-poster-deferred.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-poster-when-visible.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-load-when-visible.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video_size_preserved_after_ended.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-resume-on-loading-attribute-change.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video_content_image.htm`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-poster-clone-template.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-poster-shown-preload-auto.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-source-inserted-load-event.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-disconnected.html`
- `external/wpt/css/selectors/invalidation/has-side-effect.html`
- `external/wpt/css/selectors/invalidation/crashtests/has-pseudoclass-only-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/nth-child-of-attribute-crash.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute.html`
- `external/wpt/css/selectors/invalidation/id-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-slot-reassignment.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute-xml.xhtml`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree-002.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/sibling.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/negated-nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/is.html`
- `external/wpt/css/selectors/invalidation/not-001.html`
- `external/wpt/css/selectors/invalidation/host-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-document-element.html`
- `external/wpt/css/selectors/invalidation/has-in-sibling-position.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/attribute-or-elemental-selectors-in-has.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/part-lang.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-xhtml.xhtml`
- `external/wpt/css/selectors/invalidation/has-with-nth-child.html`
- `external/wpt/css/selectors/invalidation/typed-child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/has-in-is-non-subject-compound.html`
- `external/wpt/css/selectors/invalidation/defined.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-004.html`
- `external/wpt/css/selectors/invalidation/user-action-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/input-in-range-in-has-with-readonly.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/defined-in-has.html`
- `external/wpt/css/selectors/invalidation/quirks-mode-stylesheet-dynamic-add-001.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/part-pseudo.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-is.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-003.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element.html`
- `external/wpt/css/selectors/invalidation/first-child-last-child.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-complex.html`
- `external/wpt/css/selectors/invalidation/negated-first-of-type-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-hover.html`
- `external/wpt/css/selectors/invalidation/has-append-first-node.html`
- `external/wpt/css/selectors/invalidation/target-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-002.html`
- `external/wpt/css/selectors/invalidation/has-custom-state-crash.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-multiple-document-elements.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-for-wiping-an-element.html`
- `external/wpt/css/selectors/invalidation/selectorText-dynamic-001.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-checked.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/has-sibling.html`
- `external/wpt/css/selectors/invalidation/any-link-attribute-removal.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-001-crash.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has-display-none.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/modal-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/media-loading-pseudo-classes-in-has.sub.html`
- `external/wpt/css/selectors/invalidation/state-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/part-dir.html`
- `external/wpt/css/selectors/invalidation/negated-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/has-in-parent-position.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-first-in-sibling-chain.html`
- `external/wpt/css/selectors/invalidation/sheet-attribute-selector.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-003-crash.html`
- `external/wpt/css/selectors/invalidation/fullscreen-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/input-children-changed.html`
- `external/wpt/css/selectors/invalidation/has-css-nesting-shared.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class.html`
- `external/wpt/css/selectors/invalidation/attribute-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/user-valid-user-invalid.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr-largedom.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-shared-argument-multiple-rules.html`
- `external/wpt/css/selectors/invalidation/input-in-range-with-disabled.html`
- `external/wpt/css/selectors/invalidation/input-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/dir-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-of-namespace-class-invalidation-crash.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/where.html`
- `external/wpt/css/selectors/invalidation/option-disabled-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree.html`
- `external/wpt/css/selectors/invalidation/host-context-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/input-in-range-disabled-crash.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/enabled-disabled.html`
- `external/wpt/css/selectors/invalidation/attribute.html`
- `external/wpt/css/selectors/invalidation/has-with-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-002-crash.html`
- `external/wpt/css/selectors/invalidation/negated-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-001.html`
- `external/wpt/css/selectors/invalidation/location-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/has-sibling-insertion-removal.html`
- `external/wpt/css/selectors/invalidation/negated-has-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-has.html`
- `external/wpt/css/selectors/invalidation/class-id-attr.html`
- `external/wpt/css/selectors/invalidation/negated-nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/placeholder-shown.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element-subject-child-mutation.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-headingoffset.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo.html`
- `external/wpt/css/selectors/invalidation/media-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/subject-has-invalidation-with-display-none-anchor-element.html`
- `external/wpt/css/selectors/invalidation/hover-active-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-sibling-propagation.html`
- `external/wpt/css/selectors/invalidation/has-with-not.html`
- `external/wpt/css/selectors/invalidation/open-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/has-with-is-child-combinator.html`
- `external/wpt/css/selectors/invalidation/has-non-identifying-compound-insertion.html`
- `external/wpt/css/selectors/invalidation/has-unstyled.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-child-changes.html`
- `external/wpt/css/selectors/invalidation/has-in-ancestor-position.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-001.html`
- `external/wpt/css/selectors/invalidation/has-complexity.html`
- `external/wpt/css/selectors/invalidation/not-002.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-after-removing-non-first-element.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/focus-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-last-of-type-invalidation.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-002.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child-sibling-remove.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-subject-position.html`
- `external/wpt/css/selectors/invalidation/has-in-adjacent-position.html`
- `external/wpt/css/selectors/invalidation/child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo-and-never-matching.html`
- `external/wpt/css/selectors/invalidation/has-pseudoclass-only.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/any-link-pseudo.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-is.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-ancestor-changes.html`
- `external/wpt/css/css-pseudo/parsing/tree-abiding-pseudo-elements.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos-search-text.tentative.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties-in-animation.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties.html`

</details>

### Security review: Passed

- The attribute value is parsed with the existing CSS color parser and KURL; no new parsing code, buffers or arithmetic on untrusted input.
- A placeholder url() is fetched through the standard CSS image path (StylePendingImage, ElementStyleResources), so CSP img-src, CORS mode, referrer policy and the memory cache apply as for background-image, and the image is only painted, never exposed to drawImage(), createImageBitmap() or naturalWidth.
- The painter draws only into the element's own display items with fixed geometry clamped to its box.
- :stalled exposes nothing that load and progress timing don't already.
- New Oilpan members (StyleImagePlaceholder::image_, PseudoElementData::image_placeholder_) are traced; the repaint and stall timers are TaskHandles bound with WrapWeakPersistent and cancelled on Dispose and state changes.
- Restyles requested from image callbacks are skipped during style recalc, so no script or DOM mutation runs during style, layout or paint.

Ran 2026-12-25 02:51 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Passed**: 44/44 proposal tests; web_tests: All 6 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/image-placeholder-attribute`.

Ran 2026-12-18 05:32 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.2 minutes.

11 tests: 11 passed.

<details markdown="1"><summary>11 passed</summary>

- `image-placeholder-attribute/tests/idl.html` (5/5 subtests)
- `image-placeholder-attribute/tests/loading-state.html` (12/12 subtests)
- `image-placeholder-attribute/tests/presentational-hint.html` (18/18 subtests)
- `image-placeholder-attribute/tests/property.html` (5/5 subtests)
- `image-placeholder-attribute/tests/pseudo-element.html` (4/4 subtests)
- `wpt_internal/image-placeholder-attribute/property.html`
- `wpt_internal/image-placeholder-attribute/edge-cases.html`
- `wpt_internal/image-placeholder-attribute/pseudo-element.html`
- `wpt_internal/image-placeholder-attribute/loading-state.html`
- `wpt_internal/image-placeholder-attribute/idl.html`
- `wpt_internal/image-placeholder-attribute/presentational-hint.html`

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

- The attribute value is parsed with the existing CSS color parser (strict context) and KURL in the renderer; no new parsing code, buffers or arithmetic.
- Placeholder URLs are only resolved and stored, never fetched.
- No new IPC, nothing cross-origin: :placeholder-shown exposes an image's load state, which complete and load events already expose.
- New Oilpan class StyleImagePlaceholder traces both members.
- Pseudo-state invalidation is skipped during style recalc by Element::PseudoStateChanged, so no script or DOM mutation runs during style or layout.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
