# The `rating` input type patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 234/234 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: All 31 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/rating-input`.

Ran 2026-12-26 08:45 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

30 tests: 30 passed.

<details markdown="1"><summary>30 passed</summary>

- `rating-input/tests/accessibility.html` (6/6 subtests)
- `rating-input/tests/autofill.html` (2/2 subtests)
- `rating-input/tests/clearable.html` (23/23 subtests)
- `rating-input/tests/dragging.html` (9/9 subtests)
- `rating-input/tests/examples.html` (8/8 subtests)
- `rating-input/tests/idl.html` (10/10 subtests)
- `rating-input/tests/keyboard.html` (24/24 subtests)
- `rating-input/tests/pointer.html` (29/29 subtests)
- `rating-input/tests/preview.html` (13/13 subtests)
- `rating-input/tests/styling.html` (14/14 subtests)
- `rating-input/tests/submission.html` (12/12 subtests)
- `rating-input/tests/value.html` (66/66 subtests)
- `rating-input/tests/reftests/accent-color.html` (1/1 subtests)
- `rating-input/tests/reftests/clear-icon-default.html` (1/1 subtests)
- `rating-input/tests/reftests/clear-icon.html` (1/1 subtests)
- `rating-input/tests/reftests/clear-slot.html` (1/1 subtests)
- `rating-input/tests/reftests/empty-color.html` (1/1 subtests)
- `rating-input/tests/reftests/fill-default-symbol.html` (1/1 subtests)
- `rating-input/tests/reftests/fill-fraction.html` (1/1 subtests)
- `rating-input/tests/reftests/fill-rtl.html` (1/1 subtests)
- `rating-input/tests/reftests/fill-vertical.html` (1/1 subtests)
- `rating-input/tests/reftests/placeholder.html` (1/1 subtests)
- `rating-input/tests/reftests/preview-after-click.html` (1/1 subtests)
- `rating-input/tests/reftests/preview-fill-half-rtl.html` (1/1 subtests)
- `rating-input/tests/reftests/preview-fill.html` (1/1 subtests)
- `rating-input/tests/reftests/preview-lighter.html` (1/1 subtests)
- `rating-input/tests/reftests/preview-none.html` (1/1 subtests)
- `rating-input/tests/reftests/symbol-content-fallback.html` (1/1 subtests)
- `rating-input/tests/reftests/symbol-image.html` (1/1 subtests)
- `rating-input/tests/reftests/symbol-properties.html` (1/1 subtests)

</details>

## Memory safety

**Passed**: No memory errors and no leaks under AddressSanitizer, in a one-off build with other patches and all their features on. 334 of 341 tests ran as expected; 7 didn't: 6 also fail with every proposal feature off and 1 is caused by other patches in the build.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

Ran 2026-12-26 14:00 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

7 tests: 7 known failures.

### Didn't pass or didn't run

- `external/wpt/html-aam/accname-computation-by-element/other-form-elements.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html-aam/roles.tentative.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur-with-click.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/semantics/forms/the-input-element/click-user-gesture.html`: **known failure** (TIMEOUT). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-drag.optional.window.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/semantics/forms/the-input-element/selection-pointer.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `fast/forms/range/range-stepup-stepdown.html`: **known failure** (FAIL). Caused by the range-multiple patch, which was in the same build, not by this one.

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

- No new IPC beyond a new value in the existing FormControlType mojom enum (handled in every switch found; autofill treats it as non-fillable).
- Values are parsed with the existing ParseToDecimalForNumberType and Decimal arithmetic.
- The symbol count is no longer capped (the spec sets no limit), so a page can build a large shadow tree with a huge max, as it could with script; the double-to-size conversions are clamped to an int before the cast.
- Shadow DOM is only mutated from value, attribute, pointer-event and task paths, not during style or layout: rating-preview: none ends a preview from a posted task (weak persistent) after style recalc.
- AdjustStyle on the symbol elements only rewrites content and color in the builder.
- Events (input, change, and the clear button's trusted beforeinput) fire from user input only; picking ignores untrusted and label-forwarded clicks.
- GC members (shadow parts, radios, the owner back-pointer of the accessible items) are `Member<>` / HeapVector and traced.
- Nothing cross-origin.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
