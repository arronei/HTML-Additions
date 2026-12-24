# The `include` element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 34/36 proposal tests; web_tests: 6 tests ran as expected, 2 didn't: New failures: wpt_internal/include-element/loading.html, wpt_internal/include-element/sanitizing.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/include-element`.

Ran 2026-12-18 05:25 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.6 minutes.

15 tests: 11 passed, 4 failed.

### Didn't pass or didn't run

- `include-element/tests/loading.html`: **failed** (12/13 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a lazy include loads when its fallback is near the viewport
  assert_equals: not loaded far from the viewport expected &quot;placeholder&quot; but got &quot;.included-header { color: rgb(0, 128, 0); }\nIncluded header\n&quot;</pre>

  </details>
- `include-element/tests/sanitizing.html`: **failed** (3/4 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  by default, scripts, frames, event handlers, and javascript: URLs are removed
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;hasAttribute&#39;)&quot;</pre>

  </details>
- `wpt_internal/include-element/loading.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a lazy include loads when its fallback is near the viewport
    assert_equals: not loaded far from the viewport expected &quot;placeholder&quot; but got &quot;.included-header { color: rgb(0, 128, 0); }\\nIncluded header\\n&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/include-element/sanitizing.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] by default, scripts, frames, event handlers, and javascript: URLs are removed
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;hasAttribute&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>

<details markdown="1"><summary>11 passed</summary>

- `include-element/tests/csp.html` (2/2 subtests)
- `include-element/tests/fragments.html` (6/6 subtests)
- `include-element/tests/idl.html` (6/6 subtests)
- `include-element/tests/nesting.html` (4/4 subtests)
- `include-element/tests/rendering.html` (1/1 subtests)
- `wpt_internal/include-element/edge-cases.html`
- `wpt_internal/include-element/fragments.html`
- `wpt_internal/include-element/idl.html`
- `wpt_internal/include-element/nesting.html`
- `wpt_internal/include-element/rendering.html`
- `wpt_internal/include-element/csp.html`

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

**Not passed**

The patch writer's review against Chromium's security guidelines.

- Not obviously unsafe, but it inserts fetched markup into the page, so it needs a careful look.
- Fetches go through ThreadableLoader in CORS mode with same-origin credentials, so cross-origin content needs Access-Control-Allow-Origin and CSP (connect-src) applies; no new IPC.
- Default content is sanitized with the existing Sanitizer (built-in safe default, plus include/style/link and style attributes, then removeUnsafe(), which removes script, iframe, object, embed, frame, base, SVG script and use, event handlers and javascript: URLs); unsafe content runs scripts with the page's origin by design.
- Unverified by reading alone: that the streaming sanitizer applies the same way when parsing with an include context element, that template contents are sanitized, and that removeUnsafe() after AllowElement leaves a valid configuration (Sanitizer::isValid is DCHECKed).
- Script runs only from the fetch completion task (mutation and load/error events) and the error task, never during style or layout.
- Recursion is bounded by the repeated-URL check and the 16-level depth limit.
- The fetcher holds the element strongly until it is cancelled or done; the element drops the fetcher when it is disconnected.
- `<include unsafe>` lets injected markup run fetched scripts, which load under strict-dynamic CSP; needs a design decision (parser-inserted treatment, nonce, or Trusted Types).

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
