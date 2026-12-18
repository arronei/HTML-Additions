# JSON form submission patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 37/49 proposal tests; web_tests: 2 tests ran as expected, 2 didn't: New failures: wpt_internal/json-enctype/encoding.https.html, wpt_internal/json-enctype/edge-cases.https.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/json-enctype`.

Ran 2026-12-18 00:52 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.5 minutes.

7 tests: 4 passed, 3 failed.

### Didn't pass or didn't run

- `json-enctype/tests/encoding.html`: **failed** (25/37 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  paths: beat[0]=a, beat[2]=b
  assert_equals: expected "{\"beat\":{\"0\":\"a\",\"2\":\"b\"}}" but got "{\"beat\":[\"a\"],\"beat[2]\":\"b\"}"
  FAIL  paths: beat[0]=a, beat[2]=b, tempo=fast
  assert_equals: expected "{\"beat\":{\"0\":\"a\",\"2\":\"b\"},\"tempo\":\"fast\"}" but got "{\"beat\":[\"a\",null,\"b\"],\"tempo\":\"fast\"}"
  FAIL  paths: beat[2]=b
  assert_equals: expected "{\"beat\":{\"2\":\"b\"}}" but got "{\"beat[2]\":\"b\"}"
  FAIL  paths: beat[2]=b, beat[0]=a
  assert_equals: expected "{\"beat\":{\"0\":\"a\",\"2\":\"b\"}}" but got "{\"beat[2]\":\"b\",\"beat\":[\"a\"]}"
  FAIL  paths: a[4294967295]=x
  assert_equals: expected "{\"a\":{\"4294967295\":\"x\"}}" but got "{\"a[4294967295]\":\"x\"}"
  FAIL  paths: a[99999999999999999999]=x, a[0]=y
  assert_equals: expected "{\"a\":{\"0\":\"y\",\"99999999999999999999\":\"x\"}}" but got "{\"a[99999999999999999999]\":\"x\",\"a\":[\"y\"]}"
  FAIL  paths: a[1]=x, a[]=y
  assert_equals: expected "{\"a\":{\"1\":\"x\",\"2\":\"y\"}}" but got "{\"a\":[null,\"x\",\"y\"]}"
  FAIL  paths: a[1][b]=x
  assert_equals: expected "{\"a\":{\"1\":{\"b\":\"x\"}}}" but got "{\"a[1][b]\":\"x\"}"
  FAIL  paths: a[0][1]=x
  assert_equals: expected "{\"a\":[{\"1\":\"x\"}]}" but got "{\"a[0][1]\":\"x\"}"
  FAIL  paths: n[007]=x, n[1]=y
  assert_equals: expected "{\"n\":{\"1\":\"y\",\"7\":\"x\"}}" but got "{\"n[007]\":\"x\",\"n\":[null,\"y\"]}"
  FAIL  an index means the same whatever else the form submits, and a gap is never filled in
  assert_equals: alone expected "{\"n\":{\"1\":\"x\"}}" but got "{\"n[1]\":\"x\"}"
  FAIL  entries that a formdata listener adds or replaces submit strings
  assert_array_equals: the formdata event sees strings lengths differ, expected array ["age=7", "n=1", "c="] length 3, got ["age=7", "n=1", "c=", "age=7", "n=1"] length 5
  ```
  </details>
- `wpt_internal/json-enctype/encoding.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] entries that a formdata listener adds or replaces submit strings
    assert_array_equals: the formdata event sees strings lengths differ, expected array ["age=7", "n=1", "c="] length 3, got ["age=7", "n=1", "c=", "age=7", "n=1"] length 5
  Harness: the test ran to completion.
  ```
  </details>
- `wpt_internal/json-enctype/edge-cases.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = `test` invoked after `promise_setup`
  Harness: the test ran to completion.
  ```
  </details>

<details><summary>4 passed</summary>

- `json-enctype/tests/idl.html` (5/5 subtests)
- `json-enctype/tests/submission.html` (7/7 subtests)
- `wpt_internal/json-enctype/idl.html`
- `wpt_internal/json-enctype/submission.https.html`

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

**Not passed**: The spec's redirect rule is not implemented: a same-origin JSON form POST that the server answers with a 307/308 redirect to another origin is re-sent there with Content-Type: application/json and the user's cookies, without a CORS preflight. That breaks the assumption the spec's security section protects (servers treating application/json as a request another site can't make), so the patch should not ship until a browser-side navigation throttle rejects such redirects. Otherwise: JSON is only chosen for POST to an HTTP(S) URL that SecurityOrigin says is same origin with the form's document, and every other case falls back to urlencoded, which any page can already send. No new IPC; file bytes are read through the existing SyncedFileReaderAccumulator (as drag and drop does). Name parsing indexes WTF::String with bounds checks, array indexes are capped below the entry count before any arithmetic can overflow, the encoder uses an index-based arena (no dangling pointers when containers are replaced) and serializes iteratively, and lone surrogates are escaped so the UTF-8 body is well formed.

The patch writer's review against Chromium's security guidelines.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/json-enctype/encoding.https.html, submission.https.html, edge-cases.https.html`: Renamed from encoding.html, submission.html and edge-cases.html to .https.html in wpt_internal. The contents are unchanged and identical to the proposal's tests. The tests register a service worker (resources/echo-sw.js) to see the request, and serviceWorker.register needs a secure context. run_web_tests serves wpt_internal on http://web-platform.test:8001, which isn't one; the .https. name makes it serve them on https://web-platform.test:8444, as every other wpt_internal service worker test is named. The proposal's runner serves them on localhost, which is secure, so the proposal keeps the .html names. A harness fix; no assertion changed.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
