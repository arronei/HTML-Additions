# Linked form controls: the `link` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 44/48 proposal tests; web_tests: 3 tests ran as expected, 3 didn't: New failures: wpt_internal/linked-form-controls/edge-cases.html, wpt_internal/linked-form-controls/paste.html, wpt_internal/linked-form-controls/typing.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/linked-form-controls`.

Ran 2026-12-18 01:08 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.6 minutes.

11 tests: 7 passed, 4 failed.

### Didn't pass or didn't run

- `linked-form-controls/tests/paste.html`: **failed** (11/15 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  a paste into a numeric group keeps only the digits
  assert_array_equals: values expected property 0 to be "555" but got "(55" (expected array ["555", "123", "4567"] got ["(55", "5) ", "123-"])
  FAIL  a paste into a numeric group is filtered even when it fits, and can leave nothing
  assert_array_equals: digits that fit stay in the control expected property 0 to be "55" but got "5-5" (expected array ["55", "", "area", 2, 2] got ["5-5", "", "office", 0, 0])
  FAIL  digits of other scripts are kept
  assert_array_equals: expected property 1 to be "123" but got "-12" (expected array ["┘Ñ┘Ñ┘Ñ", "123"] got ["┘Ñ┘Ñ┘Ñ", "-12"])
  FAIL  input fires at each changed control in link order; change fires at controls focus skipped over
  assert_array_equals: lengths differ, expected array ["input a", "input b", "change b", "input c"] length 4, got ["input a", "input a", "input b", "change b", "input c"] length 5
  ```
  </details>
- `wpt_internal/linked-form-controls/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] a control that leaves the group stops moving to its old neighbors
    assert_array_equals: expected property 1 to be "54" but got "34" (expected array ["12", "54", "b"] got ["12", "34", "b"])
  Harness: the test ran to completion.
  ```
  </details>
- `wpt_internal/linked-form-controls/paste.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] the pasting rows of the spec's distribution example
    promise_test: Unhandled rejection with value: object "TypeError: Cannot read properties of undefined (reading 'writeText')"
  [FAIL] text that fits is pasted normally
    promise_test: Unhandled rejection with value: object "TypeError: Cannot read properties of undefined (reading 'writeText')"
  [FAIL] spilled text replaces only as many characters as it has to
    promise_test: Unhandled rejection with value: object "TypeError: Cannot read properties of undefined (reading 'writeText')"
  [FAIL] surrogate pairs are never split
    promise_test: Unhandled rejection with value: object "TypeError: Cannot read properties of undefined (reading 'writeText')"
  [FAIL] distribution stops between a password control and a control of another type
    promise_test: Unhandled rejection with value: object "TypeError: Cannot read properties of undefined (reading 'writeText')"
  [FAIL] distribution stops at a select
    promise_test: Unhandled rejection with value: object "TypeError: Cannot read properties of undefined (reading 'writeText')"
  [FAIL] input fires at each changed control in link order; change fires at controls focus skipped over
    promise_test: Unhandled rejection with value: object "TypeError: Cannot read properties of undefined (reading 'writeText')"
  ```
  </details>
- `wpt_internal/linked-form-controls/typing.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] the typing rows of the spec's distribution example
    assert_array_equals: type 555: focus expected property 0 to be "office" but got "area" (expected array ["office", 0, 0] got ["area", 3, 3])
  [FAIL] advancing focus selects the next control's contents
    assert_array_equals: expected property 0 to be "office" but got "area" (expected array ["office", 0, 2] got ["area", 3, 3])
  [FAIL] typing a whole value fills each control in turn
    assert_array_equals: values expected property 1 to be "123" but got "" (expected array ["555", "123", "4567"] got ["555", "", ""])
  [FAIL] disabled, read-only, and hidden controls are skipped
    assert_array_equals: values expected property 5 to be "2" but got "" (expected array ["1", "", "", "", "", "2"] got ["1", "", "", "", "", ""])
  Harness: the test ran to completion.
  ```
  </details>

<details><summary>7 passed</summary>

- `linked-form-controls/tests/form-submission.html` (12/12 subtests)
- `linked-form-controls/tests/idl.html` (5/5 subtests)
- `linked-form-controls/tests/keyboard-navigation.html` (6/6 subtests)
- `linked-form-controls/tests/typing.html` (10/10 subtests)
- `wpt_internal/linked-form-controls/keyboard-navigation.html`
- `wpt_internal/linked-form-controls/form-submission.html`
- `wpt_internal/linked-form-controls/idl.html`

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

**Passed**: No new parsing of untrusted input beyond comparing the link attribute string. Distribution uses WTF String substr with lengths clamped to the string sizes and maxlength checked for negative values; no raw buffers or integer overflow (lengths are bounded by maxlength and string lengths). Posted tasks hold controls with WrapPersistent and re-check isConnected and linkage before changing anything, so removal mid-operation can't leave dangling pointers. Focus only moves within one tree and form owner, in response to the user's own editing, and never across documents or shadow roots. No IPC, no cross-origin access. Script can run during the posted tasks (focus, input and change events), not during style or layout.

The patch writer's review against Chromium's security guidelines.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/linked-form-controls/paste.https.html`: Renamed from paste.html. The contents are identical to the proposal's tests/paste.html. paste uses navigator.clipboard.writeText, which exists only in a secure context. run_web_tests serves wpt_internal on http://web-platform.test:8001, where navigator.clipboard is undefined (every subtest failed with "Cannot read properties of undefined (reading 'writeText')"); the .https. name serves it on https://web-platform.test:8444. A harness fix; no assertion changed.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
