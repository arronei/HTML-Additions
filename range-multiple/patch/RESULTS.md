# Range inputs with two thumbs patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 67/79 proposal tests; web_tests: All 6 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/range-multiple`.

Ran 2026-12-18 05:33 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.3 minutes.

12 tests: 10 passed, 2 failed.

### Didn't pass or didn't run

- `range-multiple/tests/idl.html`: **failed** (15/17 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  stepUp() and stepDown() move the named thumb by steps
  Failed to execute 'stepUp' on 'HTMLInputElement': stepUp() and stepDown() don't apply to a range with two thumbs.
  FAIL  stepping a thumb fires no events
  Failed to execute 'stepUp' on 'HTMLInputElement': stepUp() and stepDown() don't apply to a range with two thumbs.
  ```
  </details>
- `range-multiple/tests/mingap.html`: **failed** (3/13 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  {"mingap":"10","value":"50,50"} is sanitized to 50,60
  assert_equals: expected "50,60" but got "50,50"
  FAIL  {"mingap":"10","value":"95,100"} is sanitized to 90,100
  assert_equals: expected "90,100" but got "95,100"
  FAIL  {"mingap":"10","value":"100,100"} is sanitized to 90,100
  assert_equals: expected "90,100" but got "100,100"
  FAIL  {"mingap":"12","step":"5","value":"20,25"} is sanitized to 20,35
  assert_equals: expected "20,35" but got "20,25"
  FAIL  {"mingap":"500","value":"40,60"} is sanitized to 0,100
  assert_equals: expected "0,100" but got "40,60"
  FAIL  minGap reflects mingap, and changing it sanitizes the value
  assert_equals: no attribute expected (string) "" but got (undefined) undefined
  FAIL  with mingap, the number that was changed is the one that gives way
  assert_equals: only the low number changed, so it stops a gap below the high one expected "70,80" but got "75,80"
  FAIL  a changed value attribute follows the same rule
  assert_equals: the value attribute, while the value is not dirty expected "70,80" but got "75,80"
  FAIL  stepUp and stepDown on a thumb stop at the gap
  assert_equals: mingap moved them apart expected "80,100" but got "90,100"
  FAIL  with mingap the thumbs stop that far apart
  assert_equals: End on the low thumb stops a gap below the high value, on a step expected "65,80" but got "80,80"
  ```
  </details>

<details><summary>10 passed</summary>

- `range-multiple/tests/form-submission.html` (5/5 subtests)
- `range-multiple/tests/keyboard.html` (6/6 subtests)
- `range-multiple/tests/pointer.html` (5/5 subtests)
- `range-multiple/tests/value.html` (33/33 subtests)
- `wpt_internal/range-multiple/value.html`
- `wpt_internal/range-multiple/keyboard.html`
- `wpt_internal/range-multiple/idl.html`
- `wpt_internal/range-multiple/edge-cases.html`
- `wpt_internal/range-multiple/pointer.html`
- `wpt_internal/range-multiple/form-submission.html`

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

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `mingap.html`: Not copied into wpt_internal/range-multiple. It tests the mingap design, which the spec keeps under Alternate proposals and For later; REQUIREMENTS.md says it is not counted. The patch implements level 1 only. Spec: The mingap design: "#alt-gap" under Alternate proposals, and "For later: a minimum and a maximum gap" (#later-gap).

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
