# The `format` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 46/50 proposal tests; web_tests: 6 tests ran as expected, 2 didn't: New failures: wpt_internal/format-attribute/edge-cases.html, wpt_internal/format-attribute/dates.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/format-attribute`.

Ran 2026-12-18 00:06 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.4 minutes.

15 tests: 12 passed, 3 failed.

### Didn't pass or didn't run

- `format-attribute/tests/dates.html`: **failed** (4/8 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  time shows seconds only when the value has them
  assert_equals: hours and minutes expected "5:30 PM" but got "5:30ΓÇ»PM"
  FAIL  A local date and time is shown as written
  assert_equals: datetime expected "Dec 14, 2026, 5:30 PM" but got "Dec 14, 2026, 5:30ΓÇ»PM"
  FAIL  A global date and time is shown in the reader's time zone
  assert_equals: Z expected "December 14, 2026 at 9:00 AM" but got "December 14, 2026 at 9:00ΓÇ»AM"
  FAIL  A time zone option
  assert_equals: named zone expected "December 14, 2026 at 12:00 PM EST" but got "December 14, 2026 at 12:00ΓÇ»PM EST"
  ```
  </details>
- `wpt_internal/format-attribute/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] Date and time edge cases
    assert_equals: an offset without a colon expected "10:30 PM GMT+5:30" but got "10:30 PM GMT+5:30"
  Harness: the test ran to completion.
  ```
  </details>
- `wpt_internal/format-attribute/dates.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] time shows seconds only when the value has them
    assert_equals: hours and minutes expected "5:30 PM" but got "5:30 PM"
  [FAIL] A local date and time is shown as written
    assert_equals: datetime expected "Dec 14, 2026, 5:30 PM" but got "Dec 14, 2026, 5:30 PM"
  [FAIL] A global date and time is shown in the reader's time zone
    assert_equals: Z expected "December 14, 2026 at 9:00 AM" but got "December 14, 2026 at 9:00 AM"
  [FAIL] A time zone option
    assert_equals: named zone expected "December 14, 2026 at 12:00 PM EST" but got "December 14, 2026 at 12:00 PM EST"
  Harness: the test ran to completion.
  ```
  </details>

<details><summary>12 passed</summary>

- `format-attribute/tests/durations.html` (4/4 subtests)
- `format-attribute/tests/idl.html` (8/8 subtests)
- `format-attribute/tests/locale.html` (5/5 subtests)
- `format-attribute/tests/numbers.html` (12/12 subtests)
- `format-attribute/tests/relative.html` (6/6 subtests)
- `format-attribute/tests/rendering.html` (7/7 subtests)
- `wpt_internal/format-attribute/numbers.html`
- `wpt_internal/format-attribute/idl.html`
- `wpt_internal/format-attribute/relative.html`
- `wpt_internal/format-attribute/locale.html`
- `wpt_internal/format-attribute/rendering.html`
- `wpt_internal/format-attribute/durations.html`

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

**Passed**: No new IPC, no script during style or layout, nothing cross-origin. The format attribute and datetime/value strings are parsed in C++ over std::string_view with explicit bounds checks (no raw pointer arithmetic); digit runs are capped so int64 arithmetic can't overflow, exponents are limited to +/-1000 and fraction digits clamped to 0-100 so a short attribute can't request a huge formatted string, and dates outside the ECMAScript range are rejected before ICU sees them. ICU objects are owned by std::unique_ptr; the renderer object is Oilpan-managed (Member/WeakPersistent), its timer is a HeapTaskRunnerTimer, and the shadow tree is only changed from attribute/children/insertion callbacks or a posted task, never during style recalc. The formatted value exposes only navigator.languages, the default time zone and the current time, which script can already read.

The patch writer's review against Chromium's security guidelines.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
