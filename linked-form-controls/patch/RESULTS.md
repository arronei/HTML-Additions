# Linked form controls: the `link` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 49/51 proposal tests; web_tests: 4 tests ran as expected, 2 didn't: New failures: wpt_internal/linked-form-controls/typing.html, wpt_internal/linked-form-controls/paste.https.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/linked-form-controls`.

Ran 2026-12-18 05:31 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.6 minutes.

11 tests: 8 passed, 3 failed.

### Didn't pass or didn't run

- `linked-form-controls/tests/keyboard-navigation.html`: **failed** (7/9 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  Delete at the end of a control deletes from the next one
  assert_array_equals: Delete at the end expected property 1 to be &quot;23&quot; but got &quot;123&quot; (expected array [&quot;555&quot;, &quot;23&quot;, &quot;office&quot;, 0, 0] got [&quot;555&quot;, &quot;123&quot;, &quot;area&quot;, 3, 3])
  FAIL  word deletion crosses from one control to the next
  assert_array_equals: word Backspace at the start expected property 0 to be &quot;&quot; but got &quot;555&quot; (expected array [&quot;&quot;, &quot;123&quot;, &quot;area&quot;, 0, 0] got [&quot;555&quot;, &quot;123&quot;, &quot;office&quot;, 0, 0])</pre>

  </details>
- `wpt_internal/linked-form-controls/typing.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the typing rows of the spec&#39;s distribution example
    assert_array_equals: type 555: focus expected property 0 to be &quot;office&quot; but got &quot;area&quot; (expected array [&quot;office&quot;, 0, 0] got [&quot;area&quot;, 3, 3])
  [FAIL] advancing focus selects the next control&#39;s contents
    assert_array_equals: expected property 0 to be &quot;office&quot; but got &quot;area&quot; (expected array [&quot;office&quot;, 0, 2] got [&quot;area&quot;, 3, 3])
  [FAIL] typing a whole value fills each control in turn
    assert_array_equals: values expected property 1 to be &quot;123&quot; but got &quot;&quot; (expected array [&quot;555&quot;, &quot;123&quot;, &quot;4567&quot;] got [&quot;555&quot;, &quot;&quot;, &quot;&quot;])
  [FAIL] disabled, read-only, and hidden controls are skipped
    assert_array_equals: values expected property 5 to be &quot;2&quot; but got &quot;&quot; (expected array [&quot;1&quot;, &quot;&quot;, &quot;&quot;, &quot;&quot;, &quot;&quot;, &quot;2&quot;] got [&quot;1&quot;, &quot;&quot;, &quot;&quot;, &quot;&quot;, &quot;&quot;, &quot;&quot;])
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/linked-form-controls/paste.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the pasting rows of the spec&#39;s distribution example
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] a paste into a numeric group keeps only the digits
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] a paste into a numeric group is filtered even when it fits, and can leave nothing
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] beforeinput carries the text as it was pasted
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] digits of other scripts are kept
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] a group is numeric only when every text control in it has inputmode=&quot;numeric&quot;
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] a paste into a group that is not numeric keeps every character
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;</pre>

  </details>

<details markdown="1"><summary>8 passed</summary>

- `linked-form-controls/tests/form-submission.html` (12/12 subtests)
- `linked-form-controls/tests/idl.html` (5/5 subtests)
- `linked-form-controls/tests/paste.https.html` (15/15 subtests)
- `linked-form-controls/tests/typing.html` (10/10 subtests)
- `wpt_internal/linked-form-controls/form-submission.html`
- `wpt_internal/linked-form-controls/idl.html`
- `wpt_internal/linked-form-controls/edge-cases.html`
- `wpt_internal/linked-form-controls/keyboard-navigation.html`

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

- No new parsing of untrusted input beyond comparing the link attribute string.
- Distribution uses WTF String substr with lengths clamped to the string sizes and maxlength checked for negative values; no raw buffers or integer overflow (lengths are bounded by maxlength and string lengths).
- Posted tasks hold controls with WrapPersistent and re-check isConnected and linkage before changing anything, so removal mid-operation can't leave dangling pointers.
- Focus only moves within one tree and form owner, in response to the user's own editing, and never across documents or shadow roots.
- No IPC, no cross-origin access.
- Script can run during the posted tasks (focus, input and change events), not during style or layout.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
