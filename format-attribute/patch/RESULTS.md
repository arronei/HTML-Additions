# The `displayformat` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 50/50 proposal tests; web_tests: All 8 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/format-attribute`.

Ran 2026-12-18 05:18 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.2 minutes.

15 tests: 15 passed.

<details markdown="1"><summary>15 passed</summary>

- `format-attribute/tests/dates.html` (8/8 subtests)
- `format-attribute/tests/durations.html` (4/4 subtests)
- `format-attribute/tests/idl.html` (8/8 subtests)
- `format-attribute/tests/locale.html` (5/5 subtests)
- `format-attribute/tests/numbers.html` (12/12 subtests)
- `format-attribute/tests/relative.html` (6/6 subtests)
- `format-attribute/tests/rendering.html` (7/7 subtests)
- `wpt_internal/format-attribute/edge-cases.html`
- `wpt_internal/format-attribute/relative.html`
- `wpt_internal/format-attribute/idl.html`
- `wpt_internal/format-attribute/numbers.html`
- `wpt_internal/format-attribute/durations.html`
- `wpt_internal/format-attribute/locale.html`
- `wpt_internal/format-attribute/dates.html`
- `wpt_internal/format-attribute/rendering.html`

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

- No new IPC, no script during style or layout, nothing cross-origin.
- The format attribute and datetime/value strings are parsed in C++ over std::string_view with explicit bounds checks (no raw pointer arithmetic); digit runs are capped so int64 arithmetic can't overflow, exponents are limited to +/-1000 and fraction digits clamped to 0-100 so a short attribute can't request a huge formatted string, and dates outside the ECMAScript range are rejected before ICU sees them.
- ICU objects are owned by std::unique_ptr; the renderer object is Oilpan-managed (Member/WeakPersistent), its timer is a HeapTaskRunnerTimer, and the shadow tree is only changed from attribute/children/insertion callbacks or a posted task, never during style recalc.
- The formatted value exposes only navigator.languages, the default time zone and the current time, which script can already read.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
