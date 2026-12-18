# The `rating` input type patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 58/64 proposal tests; web_tests: All 6 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/rating-input`.

Ran 2026-12-18 01:10 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.3 minutes.

12 tests: 11 passed, 1 failed.

### Didn't pass or didn't run

- `rating-input/tests/clearable.html`: **failed** (2/8 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  clearable reflects the clearable content attribute
  assert_false: missing expected false got undefined
  FAIL  the clear button has a slot the size of one symbol, whether or not it is shown
  assert_approx_equals: one more slot than five symbols expected 1.2 +/- 0.02 but got 1
  FAIL  with clearable, the symbols share the box with the slot
  assert_equals: the fifth symbol expected "5" but got "4"
  FAIL  clicking the clear button clears the rating and fires input, then change
  assert_equals: cleared expected "" but got "5"
  FAIL  the clear button is not shown on a required, read-only, or disabled rating
  assert_equals: #required expected "4" but got "5"
  FAIL  in a right-to-left rating the clear button is on the left
  assert_equals: the leftmost slot is the clear button expected "" but got "5"
  ```
  </details>

<details><summary>11 passed</summary>

- `rating-input/tests/accessibility.html` (2/2 subtests)
- `rating-input/tests/keyboard.html` (10/10 subtests)
- `rating-input/tests/pointer.html` (9/9 subtests)
- `rating-input/tests/submission.html` (7/7 subtests)
- `rating-input/tests/value.html` (28/28 subtests)
- `wpt_internal/rating-input/value.html`
- `wpt_internal/rating-input/submission.html`
- `wpt_internal/rating-input/edge-cases.html`
- `wpt_internal/rating-input/accessibility.html`
- `wpt_internal/rating-input/keyboard.html`
- `wpt_internal/rating-input/pointer.html`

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

**Passed**: No new IPC beyond a new value in the existing FormControlType mojom enum (handled in every switch found; autofill treats it as non-fillable). Values are parsed with the existing ParseToDecimalForNumberType and Decimal arithmetic. The shadow tree size is capped at 100 symbols so a huge max can't build a huge DOM; the double-to-size conversion is clamped before the cast. Shadow DOM is only mutated from value/attribute change paths (UpdateView), not during style or layout; no script runs during style or layout. Events (input, change) fire from user input only, inside an EventQueueScope, as for type=range. GC members (row and fill elements) are Member<> / HeapVector and traced. Nothing cross-origin.

The patch writer's review against Chromium's security guidelines.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
