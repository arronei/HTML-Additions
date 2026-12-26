# JSON templates patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 262/262 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 19 tests ran as expected, 1 didn't: New failures: wpt_internal/json-templates/edge-cases.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/json-templates`.

Ran 2026-12-26 05:48 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

20 tests: 19 passed, 1 failed.

### Didn't pass or didn't run

- `wpt_internal/json-templates/edge-cases.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] the data object is never shared between realms
    assert_true: the getter of another realm returns an array of that realm expected true got false
  [FAIL] a script in a copy that sets data renders again without breaking the first render
    assert_equals: the script in the first copy sets data, which renders again, and the second copy&#39;s script runs expected 2 but got 0</pre>

  </details>

<details markdown="1"><summary>19 passed</summary>

- `json-templates/tests/accessibility.html` (3/3 subtests)
- `json-templates/tests/binding-values.html` (18/18 subtests)
- `json-templates/tests/binding.html` (12/12 subtests)
- `json-templates/tests/csp-headers.html` (3/3 subtests)
- `json-templates/tests/csp-policies.html` (32/32 subtests)
- `json-templates/tests/csp.html` (6/6 subtests)
- `json-templates/tests/data-and-reload.html` (13/13 subtests)
- `json-templates/tests/idl-details.html` (12/12 subtests)
- `json-templates/tests/idl.html` (8/8 subtests)
- `json-templates/tests/in-flight.https.html` (9/9 subtests)
- `json-templates/tests/interactions.html` (9/9 subtests)
- `json-templates/tests/loading-details.html` (27/27 subtests)
- `json-templates/tests/loading.html` (15/15 subtests)
- `json-templates/tests/rendering.html` (11/11 subtests)
- `json-templates/tests/request.https.html` (12/12 subtests)
- `json-templates/tests/security.html` (41/41 subtests)
- `json-templates/tests/shadow-and-documents.html` (12/12 subtests)
- `json-templates/tests/template-for.html` (3/3 subtests)
- `json-templates/tests/when-to-render.html` (16/16 subtests)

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

- Independent review of the engine code, 2026-12-25: ok.
- Checked whether JSON data can reach script.
- Script elements take no data.
- Event handlers, srcdoc, nonce, is, http-equiv and javascript: URLs are refused.
- SVG animation and base elements take no attributes, and other attributes are set only if the template's author listed them.
- Loading follows connect-src, CORS and the page's nonce policy, and scripts in rendered copies count as parser-inserted for CSP.
- No path from data to script in the page's origin was found.
- One low finding is open: Trusted Types also guards src on embed, and data and codebase on object, which data can set when the author lists them; javascript: URLs are still refused there.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
