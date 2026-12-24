# The `<collector>` element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 52/52 proposal tests; web_tests: All 8 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/collector-element`.

Ran 2026-12-18 05:17 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.2 minutes.

15 tests: 15 passed.

<details markdown="1"><summary>15 passed</summary>

- `collector-element/tests/disabled.html` (2/2 subtests)
- `collector-element/tests/form-submission.html` (5/5 subtests)
- `collector-element/tests/interface.html` (7/7 subtests)
- `collector-element/tests/labels.html` (3/3 subtests)
- `collector-element/tests/pseudo-classes.html` (3/3 subtests)
- `collector-element/tests/validation.html` (12/12 subtests)
- `collector-element/tests/value.html` (20/20 subtests)
- `wpt_internal/collector-element/interface.html`
- `wpt_internal/collector-element/value.html`
- `wpt_internal/collector-element/labels.html`
- `wpt_internal/collector-element/pseudo-classes.html`
- `wpt_internal/collector-element/validation.html`
- `wpt_internal/collector-element/form-submission.html`
- `wpt_internal/collector-element/edge-cases.html`
- `wpt_internal/collector-element/disabled.html`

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

- The pattern attribute is parsed with bounds-checked indexes into a WTF String (no raw buffers), and placeholders only select controls by exact name; nothing is evaluated or fetched.
- Collected controls are only looked up in the collector's own tree and form, never across shadow roots or documents.
- The collector holds no new pointers (lists are recomputed on the stack as HeapVectors), so no dangling references.
- The new invalidation hooks run during DOM insertion/removal but only update cached will-validate/validity state and pseudo-class invalidation, as fieldsets already do; focus (with a layout update) only moves from reportValidity, interactive validation and label activation, where focusing is already allowed.
- No IPC and no cross-origin access.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/collector-element/edge-cases.html`: 'removing and inserting controls updates value and validity' keeps a reference to the removed input and appends that, instead of appending `$('a')` (which is null once the input is out of the fixture, so it appended the text "null"). Its partly-filled check now expects `badInput`.
  - Why: Harness bug in the patch's own test: the lookup helper only finds elements inside the fixture. The flag follows the spec change.
  - Spec: A `<collector>` element that is neither empty nor complete is suffering from bad input.
- `wpt_internal/collector-element/edge-cases.html`: 'changing the form attribute changes the collected controls' gives the two inputs name attributes.
  - Why: Harness bug in the patch's own test: an input without a name submits no entry, so `a=1` could never appear in f1's entries whatever the collector did.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
