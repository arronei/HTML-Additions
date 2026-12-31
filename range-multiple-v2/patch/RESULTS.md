# Range inputs with several thumbs, version 2 patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 161/161 proposal tests on Chromium 82d80ef58c, in a one-off build with other patches, with only this feature on. web_tests: All 11 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/range-multiple-v2`.

Ran 2026-12-31 13:00 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

20 tests: 20 passed.

<details markdown="1"><summary>20 passed</summary>

- `range-multiple-v2/tests/accessibility.html` (3/3 subtests)
- `range-multiple-v2/tests/collision.html` (23/23 subtests)
- `range-multiple-v2/tests/examples.html` (5/5 subtests)
- `range-multiple-v2/tests/forms.html` (12/12 subtests)
- `range-multiple-v2/tests/idl.html` (14/14 subtests)
- `range-multiple-v2/tests/keyboard.html` (21/21 subtests)
- `range-multiple-v2/tests/pointer.html` (31/31 subtests)
- `range-multiple-v2/tests/styling.html` (19/19 subtests)
- `range-multiple-v2/tests/values.html` (33/33 subtests)
- `wpt_internal/range-multiple-v2/accessibility.html`
- `wpt_internal/range-multiple-v2/collision.html`
- `wpt_internal/range-multiple-v2/edge-cases.html`
- `wpt_internal/range-multiple-v2/examples.html`
- `wpt_internal/range-multiple-v2/forms.html`
- `wpt_internal/range-multiple-v2/idl.html`
- `wpt_internal/range-multiple-v2/keyboard.html`
- `wpt_internal/range-multiple-v2/pointer.html`
- `wpt_internal/range-multiple-v2/review-fixes.html`
- `wpt_internal/range-multiple-v2/styling.html`
- `wpt_internal/range-multiple-v2/values.html`

</details>

## Memory safety

**Passed**: 100 tests ran as expected, 2 didn't: they list every interface and property, and show only the added names of other patches that were in the same build. No memory error and no leak.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2026-12-31 18:26 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

4 tests: 2 skipped, 2 known failures.

### Didn't pass or didn't run

- `webexposed/element-instance-property-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Lists only added names, those of other patches that were in the same build.
- `webexposed/global-interface-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Lists only added names, those of other patches that were in the same build.
- `wpt_internal/range-multiple-v2/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/range-multiple-v2/manual/rendering-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

## Regressions

**Passed**: 90 of 91 existing Chromium tests ran as expected. The other one lists every interface, and misses those of another patch that was in the same build. It also fails with every proposal feature off.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-31 13:00 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

1 test: 1 known failure.

### Didn't pass or didn't run

- `webexposed/global-interface-listing.html`: **known failure** (FAIL). Misses the interfaces of the external-queries patch, which was in the same build with its feature off. Also fails with every proposal feature off.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

Independent review of this change: ready.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `external/wpt/html/semantics/forms/the-rangegroup-element/rangegroup-disabled-state.tentative.html`: The drag goes to 100px from the start of the input's box, not to 10px before its end.
  - Why: The input's box is now the thumb that is drawn (#rendering), so 10px from its right edge is where the drag starts, and nothing moved. The new place is inside the track with and without this patch. The checks are unchanged.
  - Spec: #rendering: the box of an input is that of its thumb
- `external/wpt/html/semantics/forms/the-rangegroup-element/rangegroup-lifecycle.tentative.html`: The drag goes to 100px from the start of the input's box, and after the move the pointer goes back to 10px from that start.
  - Why: The input's box is now the thumb that is drawn (#rendering), so 10px from its right edge is where the drag starts, and nothing moved. A drag that wrongly went on after the move would now set the value to 0, so the check still fails for it. The checks are unchanged.
  - Spec: #rendering: the box of an input is that of its thumb

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
