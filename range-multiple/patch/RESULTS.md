# Range inputs with two thumbs patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 154/154 proposal tests on Chromium 82d80ef58c, in a one-off build with only this patch. web_tests: All 12 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/range-multiple`.

Ran 2026-12-30 22:53 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

23 tests: 21 passed, 2 skipped.

### Didn't pass or didn't run

- `wpt_internal/range-multiple/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/range-multiple/manual/rendering-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>21 passed</summary>

- `range-multiple/tests/accessibility.html` (2/2 subtests)
- `range-multiple/tests/examples.html` (8/8 subtests)
- `range-multiple/tests/form-submission.html` (7/7 subtests)
- `range-multiple/tests/idl.html` (32/32 subtests)
- `range-multiple/tests/keyboard.html` (16/16 subtests)
- `range-multiple/tests/mingap.html` (17/17 subtests)
- `range-multiple/tests/pointer.html` (11/11 subtests)
- `range-multiple/tests/styling.html` (5/5 subtests)
- `range-multiple/tests/value.html` (56/56 subtests)
- `wpt_internal/range-multiple/accessibility.html`
- `wpt_internal/range-multiple/edge-cases.html`
- `wpt_internal/range-multiple/examples.html`
- `wpt_internal/range-multiple/form-submission.html`
- `wpt_internal/range-multiple/idl.html`
- `wpt_internal/range-multiple/keyboard.html`
- `wpt_internal/range-multiple/mingap.html`
- `wpt_internal/range-multiple/native-track.html`
- `wpt_internal/range-multiple/pointer.html`
- `wpt_internal/range-multiple/styling.html`
- `wpt_internal/range-multiple/thumbs-and-fill.html`
- `wpt_internal/range-multiple/value.html`

</details>

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Pending**

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

This check is still running, or hasn't run yet for this version of the patch.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No new IPC, nothing cross-origin.
- The value string is split with WTF::String::Split and parsed with the existing ParseToDecimalForNumberType; indexing the split tokens is guarded by size checks, and Left()/substr() take positions from find(), bounds-safe WTF calls.
- The values setter takes a bindings-converted `Vector<double>` (non-finite numbers are rejected by the bindings) and only builds a string from at most two numbers.
- The cached FrozenArray is a traced Member.
- Keyboard and pointer changes run from event default handlers, as the single range does, not during style or layout; RatioValue (read during layout) only parses the value string.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
