# Range inputs with two thumbs patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 61/62 proposal tests; web_tests: 5 tests ran as expected, 1 didn't: New failures: wpt_internal/range-multiple/pointer.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/range-multiple`.

Ran 2026-12-18 01:09 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.4 minutes.

11 tests: 9 passed, 2 failed.

### Didn't pass or didn't run

- `range-multiple/tests/pointer.html`: **failed** (4/5 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  when the thumbs meet, the drag direction picks the thumb
  assert_approx_equals: and moves the high one expected 90 +/- 10 but got 50
  ```
  </details>
- `wpt_internal/range-multiple/pointer.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] when the thumbs meet, the drag direction picks the thumb
    assert_approx_equals: and moves the high one expected 90 +/- 10 but got 50
  Harness: the test ran to completion.
  ```
  </details>

<details><summary>9 passed</summary>

- `range-multiple/tests/form-submission.html` (5/5 subtests)
- `range-multiple/tests/idl.html` (15/15 subtests)
- `range-multiple/tests/keyboard.html` (6/6 subtests)
- `range-multiple/tests/value.html` (31/31 subtests)
- `wpt_internal/range-multiple/edge-cases.html`
- `wpt_internal/range-multiple/value.html`
- `wpt_internal/range-multiple/form-submission.html`
- `wpt_internal/range-multiple/idl.html`
- `wpt_internal/range-multiple/keyboard.html`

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

**Passed**: No new IPC, nothing cross-origin. The value string is split with WTF::String::Split and parsed with the existing ParseToDecimalForNumberType; indexing the split tokens is guarded by size checks, and Left()/substr() take positions from find(), bounds-safe WTF calls. The values setter takes a bindings-converted Vector<double> (non-finite numbers are rejected by the bindings) and only builds a string from at most two numbers. The cached FrozenArray is a traced Member. Keyboard and pointer changes run from event default handlers, as the single range does, not during style or layout; RatioValue (read during layout) only parses the value string.

The patch writer's review against Chromium's security guidelines.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
