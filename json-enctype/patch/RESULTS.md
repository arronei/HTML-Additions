# JSON form submission patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 48/49 proposal tests; web_tests: 3 tests ran as expected, 1 didn't: New failures: wpt_internal/json-enctype/encoding.https.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/json-enctype`.

Ran 2026-12-18 05:25 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.4 minutes.

7 tests: 5 passed, 2 failed.

### Didn't pass or didn't run

- `json-enctype/tests/encoding.html`: **failed** (36/37 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  entries that a formdata listener adds or replaces submit strings
  assert_array_equals: the formdata event sees strings lengths differ, expected array [&quot;age=7&quot;, &quot;n=1&quot;, &quot;c=&quot;] length 3, got [&quot;age=7&quot;, &quot;n=1&quot;, &quot;c=&quot;, &quot;age=7&quot;, &quot;n=1&quot;] length 5</pre>

  </details>
- `wpt_internal/json-enctype/encoding.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] entries that a formdata listener adds or replaces submit strings
    assert_array_equals: the formdata event sees strings lengths differ, expected array [&quot;age=7&quot;, &quot;n=1&quot;, &quot;c=&quot;] length 3, got [&quot;age=7&quot;, &quot;n=1&quot;, &quot;c=&quot;, &quot;age=7&quot;, &quot;n=1&quot;] length 5
  Harness: the test ran to completion.</pre>

  </details>

<details markdown="1"><summary>5 passed</summary>

- `json-enctype/tests/idl.html` (5/5 subtests)
- `json-enctype/tests/submission.html` (7/7 subtests)
- `wpt_internal/json-enctype/edge-cases.https.html`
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

**Not passed**

The patch writer's review against Chromium's security guidelines.

- The spec's redirect rule is not implemented: a same-origin JSON form POST that the server answers with a 307/308 redirect to another origin is re-sent there with Content-Type: application/json and the user's cookies, without a CORS preflight.
- That breaks the assumption the spec's security section protects (servers treating application/json as a request another site can't make), so the patch should not ship until a browser-side navigation throttle rejects such redirects.
- Otherwise: JSON is only chosen for POST to an HTTP(S) URL that SecurityOrigin says is same origin with the form's document, and every other case falls back to urlencoded, which any page can already send.
- No new IPC; file bytes are read through the existing SyncedFileReaderAccumulator (as drag and drop does).
- Name parsing indexes WTF::String with bounds checks, array indexes stay decimal strings (no integer conversion, so no overflow) and lists store only their set items, so memory is in proportion to the entries whatever the indexes, the encoder uses an index-based arena (no dangling pointers when containers are replaced) and serializes iteratively, and lone surrogates are escaped so the UTF-8 body is well formed.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/json-enctype/edge-cases.https.html`: The patch's own test, updated from the earlier draft to the current spec. Expected bodies changed: an array with a gap is an array with null (a[1]=x gives [null,"x"]; a[10], a[9], a[00] give an array of 11 items); a value after an object goes under its empty key ({"a":{"x":["1"],"":"2"}}); the index-past-64-bits case now ends with a[k] so the list becomes an object, since an array that size is refused; a submitter whose formaction is on another origin now sends nothing (no formdata event), with a same-origin control that must send JSON. The submitunchecked subtests became checks that the attribute and an expando of that name change nothing, and that an unchecked checkbox follows its value attribute, type, name and disabled state when the form is submitted. New subtests: a key that holds [, refused bodies (a[4294967295], a[99999999999999999999], a[0][4294967295]) with no request and no navigation, one formdata event per JSON submission and the navigate event's formData, a 303 then a 307 to another origin, and &lt;, U+2028 and U+2029 sent unescaped. No check was dropped.
  - Why: The old expected values were the earlier draft's rules (gaps made an object, a value after an object made an array, other origins fell back to urlencoded, submitunchecked).
  - Spec: #encoding: "A JSON array can't have a gap. An index that no entry set is submitted as null." #set-a-json-value step 5: "If existing is a map and isFile is false, then set container to existing, key to the empty string". #patch-form-submission: "If url is failure, its scheme is not an HTTP(S) scheme, or its origin is not same origin with form's node document's origin, then fail the JSON submission of form and return." #unchecked-checkboxes: "Authors don't ask for this and can't turn it off".

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
