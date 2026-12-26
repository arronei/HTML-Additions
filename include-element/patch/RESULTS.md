# The `include` element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 197/198 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: New failures: wpt_internal/include-element/fragment-navigation.tentative.https.html. 21 of the patch's 22 own web test files pass.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/include-element`.

Ran 2026-12-26 08:45 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

22 tests: 20 passed, 2 failed.

### Didn't pass or didn't run

- `include-element/tests/fragment-navigation.tentative.https.html`: **failed** (0/1 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a page whose URL names an ID inside an include scrolls there when the include loads
  assert_true: the included element whose ID the URL&#39;s fragment names should become the target element when it appears (#other-features, &quot;Fragment navigation&quot;: &quot;If the element is in an include that hasn&#39;t loaded yet, the user agent scrolls when it appears&quot;) expected true got false</pre>

  </details>
- `wpt_internal/include-element/fragment-navigation.tentative.https.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] a page whose URL names an ID inside an include scrolls there when the include loads
    assert_true: the included element whose ID the URL&#39;s fragment names should become the target element when it appears (#other-features, &quot;Fragment navigation&quot;: &quot;If the element is in an include that hasn&#39;t loaded yet, the user agent scrolls when it appears&quot;) expected true got false</pre>

  </details>

<details markdown="1"><summary>20 passed</summary>

- `include-element/tests/accessibility.html` (3/3 subtests)
- `include-element/tests/csp-allowlist.html` (1/1 subtests)
- `include-element/tests/csp-connect-src.tentative.html` (1/1 subtests)
- `include-element/tests/csp.html` (3/3 subtests)
- `include-element/tests/fragments.html` (6/6 subtests)
- `include-element/tests/idl.html` (19/19 subtests)
- `include-element/tests/in-flight.https.html` (7/7 subtests)
- `include-element/tests/inserting.html` (12/12 subtests)
- `include-element/tests/interactions.html` (9/9 subtests)
- `include-element/tests/lazy.html` (8/8 subtests)
- `include-element/tests/load-event.https.html` (7/7 subtests)
- `include-element/tests/loading.html` (24/24 subtests)
- `include-element/tests/nesting.html` (12/12 subtests)
- `include-element/tests/parsing.html` (4/4 subtests)
- `include-element/tests/render-blocking.https.html` (8/8 subtests)
- `include-element/tests/rendering.html` (5/5 subtests)
- `include-element/tests/request.https.html` (18/18 subtests)
- `include-element/tests/response.html` (18/18 subtests)
- `include-element/tests/sanitizing.html` (23/23 subtests)
- `include-element/tests/scoped-styles.html` (9/9 subtests)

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

- Independent review of the engine code, 2026-12-25: ok, after one fix.
- Checked the sanitizer configuration, script and nonce handling under CSP, style scoping, and the lifetime of the fetch and lazy-load objects.
- Sanitized fragments can't run script, unsafe can't be set from inside one, and no memory-safety problem was found.
- The review found that a fragment from another origin could include a page of the host's own origin with the user's cookies and read parts of it with its CSS.
- Includes that came in such a fragment now load without cookies, client certificates or the HTTP cache, also when they are cloned or moved; two more reviews checked that fix.
- Still open in the spec: Trusted Types doesn't guard src on an unsafe include.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
