# Click-to-load iframes patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 213/213 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 26 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/iframe-poster`.

Ran 2026-12-30 19:40 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

54 tests: 51 passed, 3 skipped.

### Didn't pass or didn't run

- `wpt_internal/iframe-poster/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/iframe-poster/manual/facade-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/iframe-poster/manual/network-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>51 passed</summary>

- `iframe-poster/tests/accessibility.html` (11/11 subtests)
- `iframe-poster/tests/activation-expiry.https.html` (2/2 subtests)
- `iframe-poster/tests/activation-features.html` (15/15 subtests)
- `iframe-poster/tests/activation.html` (18/18 subtests)
- `iframe-poster/tests/embed-object-activation.html` (14/14 subtests)
- `iframe-poster/tests/embed-object.html` (40/40 subtests)
- `iframe-poster/tests/focus.html` (8/8 subtests)
- `iframe-poster/tests/idl.html` (12/12 subtests)
- `iframe-poster/tests/origin.html` (12/12 subtests)
- `iframe-poster/tests/rendering.html` (16/16 subtests)
- `iframe-poster/tests/requests.https.html` (9/9 subtests)
- `iframe-poster/tests/script.html` (19/19 subtests)
- `iframe-poster/tests/target-activation.html` (5/5 subtests)
- `iframe-poster/tests/target.html` (9/9 subtests)
- `iframe-poster/tests/waiting.html` (13/13 subtests)
- `iframe-poster/tests/reftests/button-style.html` (1/1 subtests)
- `iframe-poster/tests/reftests/button.html` (1/1 subtests)
- `iframe-poster/tests/reftests/caption-color.html` (1/1 subtests)
- `iframe-poster/tests/reftests/caption-font.html` (1/1 subtests)
- `iframe-poster/tests/reftests/caption.html` (1/1 subtests)
- `iframe-poster/tests/reftests/embed-object.html` (1/1 subtests)
- `iframe-poster/tests/reftests/no-poster.html` (1/1 subtests)
- `iframe-poster/tests/reftests/poster-broken.html` (1/1 subtests)
- `iframe-poster/tests/reftests/poster-contain.html` (1/1 subtests)
- `iframe-poster/tests/reftests/poster-cover.html` (1/1 subtests)
- `wpt_internal/iframe-poster/accessibility.html`
- `wpt_internal/iframe-poster/activation-expiry.https.html`
- `wpt_internal/iframe-poster/activation-features.html`
- `wpt_internal/iframe-poster/activation.html`
- `wpt_internal/iframe-poster/edge-cases.html`
- `wpt_internal/iframe-poster/embed-object-activation.html`
- `wpt_internal/iframe-poster/embed-object.html`
- `wpt_internal/iframe-poster/focus.html`
- `wpt_internal/iframe-poster/idl.html`
- `wpt_internal/iframe-poster/origin.html`
- `wpt_internal/iframe-poster/reftests/button-style.html`
- `wpt_internal/iframe-poster/reftests/button.html`
- `wpt_internal/iframe-poster/reftests/caption-color.html`
- `wpt_internal/iframe-poster/reftests/caption-font.html`
- `wpt_internal/iframe-poster/reftests/caption.html`
- `wpt_internal/iframe-poster/reftests/embed-object.html`
- `wpt_internal/iframe-poster/reftests/no-poster.html`
- `wpt_internal/iframe-poster/reftests/poster-broken.html`
- `wpt_internal/iframe-poster/reftests/poster-contain.html`
- `wpt_internal/iframe-poster/reftests/poster-cover.html`
- `wpt_internal/iframe-poster/rendering.html`
- `wpt_internal/iframe-poster/requests.https.html`
- `wpt_internal/iframe-poster/script.html`
- `wpt_internal/iframe-poster/target-activation.html`
- `wpt_internal/iframe-poster/target.html`
- `wpt_internal/iframe-poster/waiting.html`

</details>

## Memory safety

**Passed**: No crashes, no memory errors, and no leaks under AddressSanitizer, in a one-off build with other patches and all their features on. 209 of 213 proposal subtests and 26 of the patch's own web tests passed; leaks were looked for in the patch's own tests. The 4 others check that a popup is blocked, and Chromium's small test browser let popups open in that run, also without AddressSanitizer. The patch's own copies of those tests turn popup blocking on there, and passed. Chromium's related tests haven't run under AddressSanitizer with this version yet.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2026-12-30 21:14 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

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

- No new parsing of untrusted input in C++ beyond keyword compares, URL completion of the poster/src, and the allow attribute through the existing PermissionsPolicyParser.
- The poster is fetched through the document's ResourceFetcher as an image request (normal CORS-free image semantics, CSP img-src applies), only while the element waits.
- The facade lives in a closed user agent shadow tree with aria-hidden content; author pages reach only ::poster-button styles.
- Activation passing uses a new LocalFrameHost message from the page's renderer.
- The browser process accepts it only for a direct child frame and only for fullscreen, payment and display-capture (anything else is a bad message), never for a time in the future, and gives it once, to the first document created in the child, for 5 seconds from the click.
- A frame can't get more than the page could already delegate with postMessage: no popups, no userActivation, consumable, only for features the allow attribute names.
- A compromised page renderer gains only a longer duration (5 seconds instead of 1) for what it could delegate already, and Permissions Policy is still checked.
- The first document also loses activation that the initial about:blank had.
- Waiting again for another origin (and always for opaque origins) keeps one click from contacting a second site.
- No script runs during style or layout: loads start from the click default handler, attribute changes or LocalFrame::Navigate, and the layout object is swapped by a forced reattach.
- While waiting nothing is fetched for the frame/plugin URL and the iframe stays about:blank.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
