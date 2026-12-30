# The `rating` input type patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 242/242 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 34 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/rating-input`.

Ran 2026-12-29 19:52 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

69 tests: 67 passed, 2 skipped.

### Didn't pass or didn't run

- `wpt_internal/rating-input/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/rating-input/manual/drawing-and-dragging-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>67 passed</summary>

- `rating-input/tests/accessibility.html` (6/6 subtests)
- `rating-input/tests/autofill.html` (2/2 subtests)
- `rating-input/tests/clearable.html` (24/24 subtests)
- `rating-input/tests/dragging.html` (9/9 subtests)
- `rating-input/tests/examples.html` (8/8 subtests)
- `rating-input/tests/idl.html` (10/10 subtests)
- `rating-input/tests/keyboard.html` (24/24 subtests)
- `rating-input/tests/pointer.html` (29/29 subtests)
- `rating-input/tests/preview.html` (13/13 subtests)
- `rating-input/tests/rating-fill.html` (5/5 subtests)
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
- `rating-input/tests/reftests/rating-fill-content.html` (1/1 subtests)
- `rating-input/tests/reftests/rating-fill.html` (1/1 subtests)
- `rating-input/tests/reftests/symbol-content-fallback.html` (1/1 subtests)
- `rating-input/tests/reftests/symbol-image.html` (1/1 subtests)
- `rating-input/tests/reftests/symbol-properties.html` (1/1 subtests)
- `wpt_internal/rating-input/accessibility.html`
- `wpt_internal/rating-input/autofill.html`
- `wpt_internal/rating-input/clearable.html`
- `wpt_internal/rating-input/dragging.html`
- `wpt_internal/rating-input/edge-cases.html`
- `wpt_internal/rating-input/examples.html`
- `wpt_internal/rating-input/idl.html`
- `wpt_internal/rating-input/keyboard.html`
- `wpt_internal/rating-input/pointer.html`
- `wpt_internal/rating-input/preview.html`
- `wpt_internal/rating-input/rating-fill.html`
- `wpt_internal/rating-input/reftests/accent-color.html`
- `wpt_internal/rating-input/reftests/clear-icon-default.html`
- `wpt_internal/rating-input/reftests/clear-icon.html`
- `wpt_internal/rating-input/reftests/clear-slot.html`
- `wpt_internal/rating-input/reftests/empty-color.html`
- `wpt_internal/rating-input/reftests/fill-default-symbol.html`
- `wpt_internal/rating-input/reftests/fill-fraction.html`
- `wpt_internal/rating-input/reftests/fill-rtl.html`
- `wpt_internal/rating-input/reftests/fill-vertical.html`
- `wpt_internal/rating-input/reftests/placeholder.html`
- `wpt_internal/rating-input/reftests/preview-after-click.html`
- `wpt_internal/rating-input/reftests/preview-fill-half-rtl.html`
- `wpt_internal/rating-input/reftests/preview-fill.html`
- `wpt_internal/rating-input/reftests/preview-lighter.html`
- `wpt_internal/rating-input/reftests/preview-none.html`
- `wpt_internal/rating-input/reftests/rating-fill-content.html`
- `wpt_internal/rating-input/reftests/rating-fill.html`
- `wpt_internal/rating-input/reftests/symbol-content-fallback.html`
- `wpt_internal/rating-input/reftests/symbol-image.html`
- `wpt_internal/rating-input/reftests/symbol-properties.html`
- `wpt_internal/rating-input/styling.html`
- `wpt_internal/rating-input/submission.html`
- `wpt_internal/rating-input/value.html`

</details>

## Memory safety

**Passed**: No crashes, no memory errors, and no leaks under AddressSanitizer, in a one-off build with other patches and all their features on. 242 of 242 proposal subtests and 34 of the patch's own web tests passed; leaks were looked for in the patch's own tests. Chromium's related tests haven't run under AddressSanitizer with this version yet.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2026-12-30 00:50 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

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

No new IPC beyond a new value in the existing FormControlType mojom enum (handled in every switch found; autofill treats it as non-fillable). Values are parsed with the existing ParseToDecimalForNumberType and Decimal arithmetic. The symbol count is no longer capped (the spec sets no limit), so a page can build a large shadow tree with a huge max, as it could with script; the double-to-size conversions are clamped to an int before the cast. Shadow DOM is only mutated from value, attribute, pointer-event and task paths, not during style or layout: rating-preview: none ends a preview from a posted task (weak persistent) after style recalc. AdjustStyle on the symbol elements only rewrites content and color in the builder. Events (input, change, and the clear button's trusted beforeinput) fire from user input only; picking ignores untrusted and label-forwarded clicks. GC members (shadow parts, radios, the owner back-pointer of the accessible items) are `Member<>` / HeapVector and traced. Nothing cross-origin.

The last change adds `::rating-fill`, an element in the user agent shadow tree that pages can style, and `:clearable`. Neither parses input, runs script, or tells a page something it couldn't know. It had an independent review, and what that found is fixed.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
