# The `rating` input type patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 242/242 proposal tests; web_tests: All 34 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/rating-input`.

Ran 2027-01-01 23:43 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 1 minutes.

69 tests: 67 passed, 2 skipped.

### Didn't pass or didn't run

- `wpt_internal/rating-input/manual/drawing-and-dragging-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/rating-input/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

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
- `wpt_internal/rating-input/reftests/symbol-properties.html`
- `wpt_internal/rating-input/reftests/preview-fill-half-rtl.html`
- `wpt_internal/rating-input/reftests/empty-color.html`
- `wpt_internal/rating-input/reftests/clear-slot.html`
- `wpt_internal/rating-input/reftests/accent-color.html`
- `wpt_internal/rating-input/reftests/fill-rtl.html`
- `wpt_internal/rating-input/reftests/symbol-content-fallback.html`
- `wpt_internal/rating-input/reftests/preview-lighter.html`
- `wpt_internal/rating-input/reftests/preview-none.html`
- `wpt_internal/rating-input/reftests/placeholder.html`
- `wpt_internal/rating-input/reftests/fill-vertical.html`
- `wpt_internal/rating-input/reftests/clear-icon.html`
- `wpt_internal/rating-input/reftests/symbol-image.html`
- `wpt_internal/rating-input/reftests/rating-fill.html`
- `wpt_internal/rating-input/reftests/preview-fill.html`
- `wpt_internal/rating-input/reftests/rating-fill-content.html`
- `wpt_internal/rating-input/reftests/fill-fraction.html`
- `wpt_internal/rating-input/reftests/clear-icon-default.html`
- `wpt_internal/rating-input/reftests/preview-after-click.html`
- `wpt_internal/rating-input/reftests/fill-default-symbol.html`
- `wpt_internal/rating-input/keyboard.html`
- `wpt_internal/rating-input/dragging.html`
- `wpt_internal/rating-input/preview.html`
- `wpt_internal/rating-input/pointer.html`
- `wpt_internal/rating-input/submission.html`
- `wpt_internal/rating-input/styling.html`
- `wpt_internal/rating-input/examples.html`
- `wpt_internal/rating-input/edge-cases.html`
- `wpt_internal/rating-input/idl.html`
- `wpt_internal/rating-input/clearable.html`
- `wpt_internal/rating-input/autofill.html`
- `wpt_internal/rating-input/accessibility.html`
- `wpt_internal/rating-input/rating-fill.html`
- `wpt_internal/rating-input/value.html`

</details>

## Memory safety

**Passed**: 337 tests ran as expected (336 passed, 1 didn't), 7 didn't: 6 of them also fail without the feature.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2027-01-01 23:43 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 35.3 minutes.

356 tests: 336 passed, 12 skipped, 1 unexpected pass, 1 expected failure, 6 known failures.

### Didn't pass or didn't run

- `external/wpt/html-aam/roles.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] el-tbody
    assert_equals: &lt;tbody data-testname=&quot;el-tbody&quot; data-expectedrole=&quot;rowgroup&quot; class=&quot;ex&quot;&gt;\n    &lt;tr&gt;\n      &lt;th&gt;1&lt;/th&gt;\n      &lt;td&gt;2&lt;/td&gt;\n      &lt;td&gt;3&lt;/td&gt;\n    &lt;/tr&gt;\n    &lt;tr&gt;\n      &lt;th&gt;4&lt;/th&gt;\n      &lt;td&gt;5&lt;/td&gt;\n      &lt;td&gt;6&lt;/td&gt;\n    &lt;/tr&gt;\n  &lt;/tbody&gt; expected &quot;rowgroup&quot; but got &quot;none&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-drag.optional.window.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +[FAIL] Setting checked during a drag stops the drag
  +  assert_true: expected true got false</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur-with-click.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Checkboxes should clear :active when the user tabs away from them while pressing it with a pointing device
  +  assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  +[FAIL] Radios should clear :active when the user tabs away from them while pressing it with a pointing device
  +  assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  +[FAIL] Checkboxes should clear :active when the user tabs away from them while pressing the parent label with a pointing device
  +  assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  +[FAIL] Radios should clear :active when the user tabs away from them while pressing the parent label with a pointing device
  +  assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  +[FAIL] Checkboxes should clear :active when the user tabs away from them while pressing the following label with a pointing device
  +  assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  +[FAIL] Radios should clear :active when the user tabs away from them while pressing the following label with a pointing device
  +  assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/selection-pointer.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Selecting texts across &lt;input type=image&gt; should not cancel selection
  +  promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/click-user-gesture.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  Warning: maxDynamicUniformBuffersPerPipelineLayout artificially reduced from 500000 to 16 to fit dynamic offset allocation limit.
  Warning: maxDynamicStorageBuffersPerPipelineLayout artificially reduced from 500000 to 16 to fit dynamic offset allocation limit.
  Warning: maxDynamicUniformBuffersPerPipelineLayout artificially reduced from 72 to 16 to fit dynamic offset allocation limit.
  Warning: maxDynamicStorageBuffersPerPipelineLayout artificially reduced from 64 to 16 to fit dynamic offset allocation limit.</pre>

  </details>
- `external/wpt/html-aam/accname-computation-by-element/other-form-elements.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  -Found 2 FAIL, 0 TIMEOUT, 0 NOTRUN.
  +Found 7 FAIL, 0 TIMEOUT, 0 NOTRUN.
  +[FAIL] input[type=&quot;file&quot;] expecting name from 2 aria-labelledby refs
  +  assert_equals: &lt;input type=&quot;file&quot; id=&quot;el-43&quot; class=&quot;ex-label&quot; data-testname=&quot;input[type=&amp;quot;file&amp;quot;] expecting name from 2 aria-labelledby refs&quot; aria-labelledby=&quot;el-43-label-1 el-43-label-2&quot; aria-label=&quot;input aria-label attribute value&quot; title=&quot;input title attribute value&quot; data-expectedlabel=&quot;aria-labelledby ref element #1 text contents aria-labelledby ref element #2 text contents&quot;&gt; expected &quot;aria-labelledby ref element #1 text contents aria-labelledby ref element #2 text contents&quot; but got &quot;aria-labelledby ref element #1 text contents aria-labelledby ref element #2 text contents: No file chosen&quot;
  +[FAIL] input[type=&quot;file&quot;] expecting name from 1 aria-labelledby ref
  +  assert_equals: &lt;input type=&quot;file&quot; id=&quot;el-44&quot; class=&quot;ex-label&quot; data-testname=&quot;input[type=&amp;quot;file&amp;quot;] expecting name from 1 aria-labelledby ref&quot; aria-labelledby=&quot;el-44-label-1&quot; aria-label=&quot;input aria-label attribute value&quot; title=&quot;input title attribute value&quot; data-expectedlabel=&quot;aria-labelledby ref element #1 text contents&quot;&gt; expected &quot;aria-labelledby ref element #1 text contents&quot; but got &quot;aria-labelledby ref element #1 text contents: No file chosen&quot;
  +[FAIL] input[type=&quot;file&quot;] expecting name from aria-label
  +  assert_equals: &lt;input type=&quot;file&quot; id=&quot;el-45&quot; class=&quot;ex-label&quot; data-testname=&quot;input[type=&amp;quot;file&amp;quot;] expecting name from aria-label&quot; aria-label=&quot;input aria-label attribute value&quot; title=&quot;input title attribute value&quot; data-expectedlabel=&quot;input aria-label attribute value&quot;&gt; expected &quot;input aria-label attribute value&quot; but got &quot;input aria-label attribute value: No file chosen&quot;
  +[FAIL] input[type=&quot;file&quot;] expecting name from 2 labels
  +  assert_equals: &lt;input type=&quot;file&quot; id=&quot;el-46&quot; class=&quot;ex-label&quot; data-testname=&quot;input[type=&amp;quot;file&amp;quot;] expecting name from 2 labels&quot; title=&quot;input title attribute value&quot; data-expectedlabel=&quot;associated label #1 text contents associated label #2 text contents&quot;&gt; expected &quot;associated label #1 text contents associated label #2 text contents&quot; but got &quot;associated label #1 text contents associated label #2 text contents: No file chosen&quot;
  +[FAIL] input[type=&quot;file&quot;] expecting name from 1 label
  +  assert_equals: &lt;input type=&quot;file&quot; id=&quot;el-47&quot; class=&quot;ex-label&quot; data-testname=&quot;input[type=&amp;quot;file&amp;quot;] expecting name from 1 label&quot; title=&quot;input title attribute value&quot; data-expectedlabel=&quot;associated label #1 text contents&quot;&gt; expected &quot;associated label #1 text contents&quot; but got &quot;associated label #1 text contents: No file chosen&quot;
  -  assert_equals: &lt;input type=&quot;file&quot; id=&quot;el-48&quot; class=&quot;ex-label&quot; data-testname=&quot;input[type=&amp;quot;file&amp;quot;] expecting name from title&quot; title=&quot;input title attribute value&quot; data-expectedlabel=&quot;input title attribute value&quot;&gt; expected &quot;input title attribute value&quot; but got &quot;Choose File&quot;
  +  assert_equals: &lt;input type=&quot;file&quot; id=&quot;el-48&quot; class=&quot;ex-label&quot; data-testname=&quot;input[type=&amp;quot;file&amp;quot;] expecting name from title&quot; title=&quot;input title attribute value&quot; data-expectedlabel=&quot;input title attribute value&quot;&gt; expected &quot;input title attribute value&quot; but got &quot;Choose File: No file chosen&quot;
  -  assert_equals: &lt;input type=&quot;file&quot; id=&quot;el-49&quot; class=&quot;ex-label&quot; data-testname=&quot;input[type=&amp;quot;file&amp;quot;] expecting name to be empty&quot; data-expectedlabel=&quot;&quot;&gt; expected &quot;&quot; but got &quot;Choose File&quot;
  +  assert_equals: &lt;input type=&quot;file&quot; id=&quot;el-49&quot; class=&quot;ex-label&quot; data-testname=&quot;input[type=&amp;quot;file&amp;quot;] expecting name to be empty&quot; data-expectedlabel=&quot;&quot;&gt; expected &quot;&quot; but got &quot;Choose File: No file chosen&quot;</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-02.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7e8c0212bc78 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html-aam/accname-computation-by-element/inputs-with-placeholders.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT).
- `external/wpt/html/semantics/forms/the-input-element/event-select-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/disabled-click-picker-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/file-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-url-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-text-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-password-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-email-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-textarea-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-search-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/rating-input/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-tel-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/rating-input/manual/drawing-and-dragging-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>336 passed</summary>

- `wpt_internal/rating-input/reftests/preview-fill.html`
- `wpt_internal/rating-input/reftests/symbol-content-fallback.html`
- `wpt_internal/rating-input/reftests/placeholder.html`
- `wpt_internal/rating-input/reftests/symbol-image.html`
- `wpt_internal/rating-input/reftests/preview-none.html`
- `wpt_internal/rating-input/reftests/preview-fill-half-rtl.html`
- `wpt_internal/rating-input/reftests/clear-icon.html`
- `wpt_internal/rating-input/reftests/fill-vertical.html`
- `wpt_internal/rating-input/reftests/empty-color.html`
- `wpt_internal/rating-input/reftests/preview-lighter.html`
- `wpt_internal/rating-input/reftests/symbol-properties.html`
- `wpt_internal/rating-input/reftests/clear-slot.html`
- `wpt_internal/rating-input/reftests/clear-icon-default.html`
- `wpt_internal/rating-input/reftests/accent-color.html`
- `wpt_internal/rating-input/reftests/fill-default-symbol.html`
- `wpt_internal/rating-input/reftests/fill-fraction.html`
- `wpt_internal/rating-input/reftests/fill-rtl.html`
- `wpt_internal/rating-input/reftests/rating-fill-content.html`
- `wpt_internal/rating-input/reftests/preview-after-click.html`
- `wpt_internal/rating-input/reftests/rating-fill.html`
- `wpt_internal/rating-input/pointer.html`
- `wpt_internal/rating-input/dragging.html`
- `wpt_internal/rating-input/rating-fill.html`
- `wpt_internal/rating-input/examples.html`
- `wpt_internal/rating-input/edge-cases.html`
- `wpt_internal/rating-input/keyboard.html`
- `wpt_internal/rating-input/submission.html`
- `wpt_internal/rating-input/preview.html`
- `wpt_internal/rating-input/value.html`
- `wpt_internal/rating-input/accessibility.html`
- `wpt_internal/rating-input/styling.html`
- `wpt_internal/rating-input/autofill.html`
- `wpt_internal/rating-input/clearable.html`
- `wpt_internal/rating-input/idl.html`
- `external/wpt/html/semantics/forms/constraints/number-input-lang-validationMessage-crash.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeOverflow-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/radio-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/reportValidity-crash.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-reportValidity.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-tooShort.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-willValidate-datalist.html`
- `external/wpt/html/semantics/forms/constraints/input-pattern-dynamic-value.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-typeMismatch.html`
- `external/wpt/html/semantics/forms/constraints/input-maxlength-emoji.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeOverflow.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-textarea-defaultValue.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validate.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-patternMismatch.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valueMissing-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valid-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-stepMismatch.html`
- `external/wpt/html/semantics/forms/constraints/infinite_backtracking.tentative.html`
- `external/wpt/html/semantics/forms/constraints/input-number-validity-dynamic-value-no-change.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-willValidate.html`
- `external/wpt/html/semantics/forms/constraints/using-form-attribute.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-customError.html`
- `external/wpt/html/semantics/forms/constraints/inputwillvalidate.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-badInput.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-tooLong.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valid.html`
- `external/wpt/html/semantics/forms/constraints/radio-group-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeUnderflow-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-checkValidity.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeUnderflow.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber.html`
- `external/wpt/html/semantics/forms/the-input-element/time-2.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validationmessage.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/range.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-remove-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-04.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-trailing-zeros.html`
- `external/wpt/html/semantics/forms/the-input-element/input-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-cross-origin-iframe.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-add-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-morphed.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-added-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-02.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-empty-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-whitespace.html`
- `external/wpt/html/semantics/forms/the-input-element/input-importNode-to-detached-document-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-does-not-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-checked.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-submit.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-realignment.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/input-value-dirty-flag.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-prevented-default.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validity.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-defaultIndeterminate.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/input-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-disconnected-group-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength-number.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-user-gesture.html`
- `external/wpt/html/semantics/forms/the-input-element/input-willvalidate.html`
- `external/wpt/html/semantics/forms/the-input-element/email-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/date.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-float.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-null.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/minlength.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-nonexistent.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepup.html`
- `external/wpt/html/semantics/forms/the-input-element/password-delete-space.html`
- `external/wpt/html/semantics/forms/the-input-element/image01.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/type-change-text-to-file-to-text.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/number-constraint-validation.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/input-type-button.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password-when-parent-has-spellcheck-attr-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-seconds-leading-zeroes.html`
- `external/wpt/html/semantics/forms/the-input-element/input-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/number-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/range-2.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/invalid-datalist-options-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-file-input-click-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/selection.html`
- `external/wpt/html/semantics/forms/the-input-element/email-value-idn.html`
- `external/wpt/html/semantics/forms/the-input-element/number-renders-even-if-invalid-typed.html`
- `external/wpt/html/semantics/forms/the-input-element/range-restore-oninput-onchange-event.https.html`
- `external/wpt/html/semantics/forms/the-input-element/change-to-empty-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown.html`
- `external/wpt/html/semantics/forms/the-input-element/number-invalid-scientific-key-events.html`
- `external/wpt/html/semantics/forms/the-input-element/defaultValue-clobbering.html`
- `external/wpt/html/semantics/forms/the-input-element/input-labels.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-duplicate-id-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-same-type.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-01.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-cr.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-focusable-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/number-does-not-render-if-invalid-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-height.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-03.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-during-activation-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/number.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-double-activate-pseudo.html`
- `external/wpt/html/semantics/forms/the-input-element/files.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-file-to-text-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-value-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/email.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-activation.window.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/image-width-height.html`
- `external/wpt/html/semantics/forms/the-input-element/time.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode.html`
- `external/wpt/html/semantics/forms/the-input-element/telephone.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-disabled-readonly.html`
- `external/wpt/html/semantics/forms/the-input-element/range-touch-events-without-touches-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-input-element/reset.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-crlf.html`
- `external/wpt/html/semantics/forms/the-input-element/range-drag-after-selection.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength.html`
- `external/wpt/html/semantics/forms/the-input-element/number-lang-change.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/change-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/date-readonly-keyboard.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/month.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden-charset-case-sensitive.html`
- `external/wpt/html/semantics/forms/the-input-element/image-click-form-data.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-value.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-untrusted-event.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-keyboard-navigation-order.html`
- `external/wpt/html/semantics/forms/the-input-element/required_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/dynamic-value-update.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-first-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-number-rtl-invalid-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focused-and-scrolled-into-view.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/default-type.html`
- `external/wpt/html/semantics/forms/the-input-element/input-width.html`
- `external/wpt/html/semantics/forms/the-input-element/selection-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/button.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update-no-value.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/date-time-with-trusted-types.html`
- `external/wpt/html/semantics/forms/the-input-element/input-disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/search_input.html`
- `external/wpt/html/semantics/forms/the-input-element/file-input-reset-shared-file-list.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/checked.xhtml`
- `external/wpt/html/semantics/forms/the-input-element/radio.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-attempt-focus-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-nan.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-being-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/range-setattribute-value.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-groupname-case.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/color.html`
- `external/wpt/html/semantics/forms/the-input-element/week.html`
- `external/wpt/html/semantics/forms/the-input-element/color-attributes.window.html`
- `external/wpt/html/semantics/forms/the-input-element/url.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-input-cancel.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-05.html`
- `external/wpt/html/semantics/forms/the-input-element/text.html`
- `external/wpt/html/semantics/forms/the-input-element/color.window.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-in-keypress-listener.html`
- `external/wpt/html/semantics/forms/the-input-element/auto-direction-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/radio-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-multiple-selected.html`
- `external/wpt/html/semantics/forms/the-input-element/input-form-detach-style-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/password.html`
- `external/wpt/html/semantics/forms/the-input-element/clone.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/input-list.html`
- `external/wpt/html/semantics/forms/the-input-element/cloning-steps.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner-reset.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/input-text-overflow-ellipsis-scroll.html`
- `external/wpt/html/semantics/forms/the-input-element/time-datalist-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute_v_flag.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state.html`
- `external/wpt/html/semantics/forms/the-input-element/range-remove-on-mousedown.html`
- `external/wpt/html/semantics/forms/the-input-element/time-focus-dynamic-value-change.html`
- `external/wpt/html/semantics/forms/the-input-element/large-step-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-reentrant-blur.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch.window.html`
- `external/wpt/html-aam/heading/invalid-nesting.html`
- `external/wpt/html-aam/img-src-srcset-roles.tentative.html`
- `external/wpt/html-aam/roles.html`
- `external/wpt/html-aam/accname-computation-by-element/section-and-grouping-elements.html`
- `external/wpt/html-aam/accname-computation-by-element/fieldset.html`
- `external/wpt/html-aam/accname-computation-by-element/phrasing-elements.html`
- `external/wpt/html-aam/accname-computation-by-element/table.html`
- `external/wpt/html-aam/accname-computation-by-element/tr-td-th.tentative.html`
- `external/wpt/html-aam/accname-computation-by-element/img.html`
- `external/wpt/html-aam/accname-computation-by-element/area.html`
- `external/wpt/html-aam/accname-computation-by-element/button.html`
- `external/wpt/html-aam/accname-computation-by-element/a.html`
- `external/wpt/html-aam/accname-computation-by-element/input-button-submit-reset.html`
- `external/wpt/html-aam/accname-computation-by-element/output.html`
- `external/wpt/html-aam/accname-computation-by-element/input-image.html`
- `external/wpt/html-aam/accname-computation-by-element/figure.html`
- `external/wpt/html-aam/accname-computation-by-element/summary.html`
- `external/wpt/html-aam/accname-computation-by-element/iframe.html`
- `external/wpt/html-aam/roles-generic.tentative.html`
- `external/wpt/html-aam/table-roles.html`
- `external/wpt/html-aam/dir-role.tentative.html`
- `external/wpt/html-aam/roles-contextual.html`
- `external/wpt/html-aam/roles-generic.html`
- `external/wpt/html-aam/area-role.html`
- `external/wpt/html-aam/optgroup-role.tentative.html`
- `external/wpt/html-aam/hidden-names.html`
- `external/wpt/html-aam/optgroup-name.tentative.html`
- `external/wpt/html-aam/aside-in-prefixed-article.html`
- `external/wpt/html-aam/summary.html`
- `external/wpt/html-aam/roles-contextual.tentative.html`
- `external/wpt/html-aam/names.html`
- `external/wpt/html-aam/figure-name-no-figcaption.tentative.html`
- `external/wpt/html-aam/roles-dynamic-switch.window.html`
- `external/wpt/html-aam/roles-minimum.tentative.html`
- `fast/forms/range/input-range-validation-message.html`
- `fast/forms/range/range-setrangetext.html`
- `fast/forms/range/slider-onchange-event.html`
- `fast/forms/range/range-set-attribute.html`
- `fast/forms/range/range-update.html`
- `fast/forms/range/range-disabled-on-input.html`
- `fast/forms/range/slider-mouse-events.html`
- `fast/forms/range/input-valueasnumber-range.html`
- `fast/forms/range/slider-thumb-stylability.html`
- `fast/forms/range/slider-transformed.html`
- `fast/forms/range/slider-padding.html`
- `fast/forms/range/range-change-min-max.html`
- `fast/forms/range/range-focus-by-mouse.html`
- `fast/forms/range/range-appearance-border-padding.html`
- `fast/forms/range/range-slow-drag-to-edge.html`
- `fast/forms/range/slider-delete-while-dragging-thumb.html`
- `fast/forms/range/input-appearance-range.html`
- `fast/forms/range/range-update-styled.html`
- `fast/forms/range/slider-in-multi-column.html`
- `fast/forms/range/range-drag-vertical.html`
- `fast/forms/range/ValidityState-stepMismatch-range.html`
- `fast/forms/range/slider-inline-crash.html`
- `fast/forms/range/slider-horizontal-to-vertical.html`
- `fast/forms/range/range-drag-when-toggled-disabled.html`
- `fast/forms/range/range-value-rounding.html`
- `fast/forms/range/range-keyoperation.html`
- `fast/forms/range/range-usecounter.html`
- `fast/forms/range/range-reset.html`
- `fast/forms/range/range-type-change-oninput.html`
- `fast/forms/range/range-appearance-basic.html`
- `fast/forms/range/range-type-change-onchange-2.html`
- `fast/forms/range/slider-hit-testing.html`
- `fast/forms/range/range-hit-test-with-padding.html`
- `fast/forms/range/slider-thumb-shared-style.html`
- `fast/forms/range/range-default-value.html`
- `fast/forms/range/range-type-change-crash.html`
- `fast/forms/range/range-stepup-stepdown-from-renderer.html`
- `fast/forms/range/range-input-dynamic-oninput.html`
- `fast/forms/range/input-range-progress-indicator.html`
- `fast/forms/range/range-stepup-stepdown.html`
- `fast/forms/range/slider-zoomed.html`
- `fast/forms/range/input-appearance-range-rtl.html`
- `fast/forms/range/range-type-change-onchange.html`
- `fast/forms/range/range-keyboard-oninput-event.html`
- `fast/forms/range/slider-zero-size-crash.html`
- `fast/forms/range/range-thumb-height-percentage.html`
- `fast/forms/range/range-drag.html`

</details>

## Regressions

**Passed**: 303 tests ran as expected (302 passed, 1 didn't), 7 didn't: 6 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2027-01-01 23:43 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 9.6 minutes.

320 tests: 302 passed, 10 skipped, 1 unexpected pass, 1 expected failure, 6 known failures.

### Didn't pass or didn't run

- `external/wpt/html-aam/roles.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] el-tbody
    assert_equals: &lt;tbody data-testname=&quot;el-tbody&quot; data-expectedrole=&quot;rowgroup&quot; class=&quot;ex&quot;&gt;\n    &lt;tr&gt;\n      &lt;th&gt;1&lt;/th&gt;\n      &lt;td&gt;2&lt;/td&gt;\n      &lt;td&gt;3&lt;/td&gt;\n    &lt;/tr&gt;\n    &lt;tr&gt;\n      &lt;th&gt;4&lt;/th&gt;\n      &lt;td&gt;5&lt;/td&gt;\n      &lt;td&gt;6&lt;/td&gt;\n    &lt;/tr&gt;\n  &lt;/tbody&gt; expected &quot;rowgroup&quot; but got &quot;none&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-drag.optional.window.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +[FAIL] Setting checked during a drag stops the drag
  +  assert_true: expected true got false</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/click-user-gesture.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur-with-click.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Checkboxes should clear :active when the user tabs away from them while pressing it with a pointing device
  +  assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  +[FAIL] Radios should clear :active when the user tabs away from them while pressing it with a pointing device
  +  assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  +[FAIL] Checkboxes should clear :active when the user tabs away from them while pressing the parent label with a pointing device
  +  assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  +[FAIL] Radios should clear :active when the user tabs away from them while pressing the parent label with a pointing device
  +  assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  +[FAIL] Checkboxes should clear :active when the user tabs away from them while pressing the following label with a pointing device
  +  assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  +[FAIL] Radios should clear :active when the user tabs away from them while pressing the following label with a pointing device
  +  assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/selection-pointer.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Selecting texts across &lt;input type=image&gt; should not cancel selection
  +  promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html-aam/accname-computation-by-element/other-form-elements.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  -Found 2 FAIL, 0 TIMEOUT, 0 NOTRUN.
  +Found 7 FAIL, 0 TIMEOUT, 0 NOTRUN.
  +[FAIL] input[type=&quot;file&quot;] expecting name from 2 aria-labelledby refs
  +  assert_equals: &lt;input type=&quot;file&quot; id=&quot;el-43&quot; class=&quot;ex-label&quot; data-testname=&quot;input[type=&amp;quot;file&amp;quot;] expecting name from 2 aria-labelledby refs&quot; aria-labelledby=&quot;el-43-label-1 el-43-label-2&quot; aria-label=&quot;input aria-label attribute value&quot; title=&quot;input title attribute value&quot; data-expectedlabel=&quot;aria-labelledby ref element #1 text contents aria-labelledby ref element #2 text contents&quot;&gt; expected &quot;aria-labelledby ref element #1 text contents aria-labelledby ref element #2 text contents&quot; but got &quot;aria-labelledby ref element #1 text contents aria-labelledby ref element #2 text contents: No file chosen&quot;
  +[FAIL] input[type=&quot;file&quot;] expecting name from 1 aria-labelledby ref
  +  assert_equals: &lt;input type=&quot;file&quot; id=&quot;el-44&quot; class=&quot;ex-label&quot; data-testname=&quot;input[type=&amp;quot;file&amp;quot;] expecting name from 1 aria-labelledby ref&quot; aria-labelledby=&quot;el-44-label-1&quot; aria-label=&quot;input aria-label attribute value&quot; title=&quot;input title attribute value&quot; data-expectedlabel=&quot;aria-labelledby ref element #1 text contents&quot;&gt; expected &quot;aria-labelledby ref element #1 text contents&quot; but got &quot;aria-labelledby ref element #1 text contents: No file chosen&quot;
  +[FAIL] input[type=&quot;file&quot;] expecting name from aria-label
  +  assert_equals: &lt;input type=&quot;file&quot; id=&quot;el-45&quot; class=&quot;ex-label&quot; data-testname=&quot;input[type=&amp;quot;file&amp;quot;] expecting name from aria-label&quot; aria-label=&quot;input aria-label attribute value&quot; title=&quot;input title attribute value&quot; data-expectedlabel=&quot;input aria-label attribute value&quot;&gt; expected &quot;input aria-label attribute value&quot; but got &quot;input aria-label attribute value: No file chosen&quot;
  +[FAIL] input[type=&quot;file&quot;] expecting name from 2 labels
  +  assert_equals: &lt;input type=&quot;file&quot; id=&quot;el-46&quot; class=&quot;ex-label&quot; data-testname=&quot;input[type=&amp;quot;file&amp;quot;] expecting name from 2 labels&quot; title=&quot;input title attribute value&quot; data-expectedlabel=&quot;associated label #1 text contents associated label #2 text contents&quot;&gt; expected &quot;associated label #1 text contents associated label #2 text contents&quot; but got &quot;associated label #1 text contents associated label #2 text contents: No file chosen&quot;
  +[FAIL] input[type=&quot;file&quot;] expecting name from 1 label
  +  assert_equals: &lt;input type=&quot;file&quot; id=&quot;el-47&quot; class=&quot;ex-label&quot; data-testname=&quot;input[type=&amp;quot;file&amp;quot;] expecting name from 1 label&quot; title=&quot;input title attribute value&quot; data-expectedlabel=&quot;associated label #1 text contents&quot;&gt; expected &quot;associated label #1 text contents&quot; but got &quot;associated label #1 text contents: No file chosen&quot;
  -  assert_equals: &lt;input type=&quot;file&quot; id=&quot;el-48&quot; class=&quot;ex-label&quot; data-testname=&quot;input[type=&amp;quot;file&amp;quot;] expecting name from title&quot; title=&quot;input title attribute value&quot; data-expectedlabel=&quot;input title attribute value&quot;&gt; expected &quot;input title attribute value&quot; but got &quot;Choose File&quot;
  +  assert_equals: &lt;input type=&quot;file&quot; id=&quot;el-48&quot; class=&quot;ex-label&quot; data-testname=&quot;input[type=&amp;quot;file&amp;quot;] expecting name from title&quot; title=&quot;input title attribute value&quot; data-expectedlabel=&quot;input title attribute value&quot;&gt; expected &quot;input title attribute value&quot; but got &quot;Choose File: No file chosen&quot;
  -  assert_equals: &lt;input type=&quot;file&quot; id=&quot;el-49&quot; class=&quot;ex-label&quot; data-testname=&quot;input[type=&amp;quot;file&amp;quot;] expecting name to be empty&quot; data-expectedlabel=&quot;&quot;&gt; expected &quot;&quot; but got &quot;Choose File&quot;
  +  assert_equals: &lt;input type=&quot;file&quot; id=&quot;el-49&quot; class=&quot;ex-label&quot; data-testname=&quot;input[type=&amp;quot;file&amp;quot;] expecting name to be empty&quot; data-expectedlabel=&quot;&quot;&gt; expected &quot;&quot; but got &quot;Choose File: No file chosen&quot;</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-02.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x8e402683ac8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html-aam/accname-computation-by-element/inputs-with-placeholders.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT).
- `external/wpt/html/semantics/forms/the-input-element/file-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/disabled-click-picker-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-textarea-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-password-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-url-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-tel-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-search-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-text-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/event-select-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-email-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>302 passed</summary>

- `external/wpt/html/semantics/forms/constraints/form-validation-validity-stepMismatch.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valueMissing-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-checkValidity.html`
- `external/wpt/html/semantics/forms/constraints/input-maxlength-emoji.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeUnderflow.html`
- `external/wpt/html/semantics/forms/constraints/input-number-validity-dynamic-value-no-change.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeUnderflow-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-textarea-defaultValue.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeOverflow.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valid-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/reportValidity-crash.html`
- `external/wpt/html/semantics/forms/constraints/radio-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/inputwillvalidate.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valid.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-typeMismatch.html`
- `external/wpt/html/semantics/forms/constraints/infinite_backtracking.tentative.html`
- `external/wpt/html/semantics/forms/constraints/using-form-attribute.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-reportValidity.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-willValidate.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-customError.html`
- `external/wpt/html/semantics/forms/constraints/input-pattern-dynamic-value.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-willValidate-datalist.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validate.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-tooLong.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-tooShort.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeOverflow-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-badInput.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/number-input-lang-validationMessage-crash.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-patternMismatch.html`
- `external/wpt/html/semantics/forms/constraints/radio-group-valueMissing.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-null.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-groupname-case.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-nonexistent.html`
- `external/wpt/html/semantics/forms/the-input-element/input-seconds-leading-zeroes.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-added-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-defaultIndeterminate.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/date.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden-charset-case-sensitive.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/search_input.html`
- `external/wpt/html/semantics/forms/the-input-element/email.html`
- `external/wpt/html/semantics/forms/the-input-element/checked.xhtml`
- `external/wpt/html/semantics/forms/the-input-element/required_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-file-to-text-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/number.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-disconnected-group-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update-no-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-morphed.html`
- `external/wpt/html/semantics/forms/the-input-element/number-constraint-validation.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-user-gesture.html`
- `external/wpt/html/semantics/forms/the-input-element/image-width-height.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-03.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-05.html`
- `external/wpt/html/semantics/forms/the-input-element/color-attributes.window.html`
- `external/wpt/html/semantics/forms/the-input-element/number-renders-even-if-invalid-typed.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/input-importNode-to-detached-document-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-untrusted-event.html`
- `external/wpt/html/semantics/forms/the-input-element/email-value-idn.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-focusable-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/number-lang-change.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/range-remove-on-mousedown.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength-number.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/files.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focused-and-scrolled-into-view.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder.html`
- `external/wpt/html/semantics/forms/the-input-element/range.html`
- `external/wpt/html/semantics/forms/the-input-element/input-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-input-element/time-datalist-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-disabled-readonly.html`
- `external/wpt/html/semantics/forms/the-input-element/input-height.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepup.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-01.html`
- `external/wpt/html/semantics/forms/the-input-element/range-restore-oninput-onchange-event.https.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-first-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute_v_flag.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/clone.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-nan.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-activation.window.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-multiple-selected.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner-reset.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-trailing-zeros.html`
- `external/wpt/html/semantics/forms/the-input-element/radio.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-in-keypress-listener.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-being-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/default-type.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/valueMode.html`
- `external/wpt/html/semantics/forms/the-input-element/date-readonly-keyboard.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch.window.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-number-rtl-invalid-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden.html`
- `external/wpt/html/semantics/forms/the-input-element/number-does-not-render-if-invalid-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-list.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-cr.html`
- `external/wpt/html/semantics/forms/the-input-element/time-2.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/range-setattribute-value.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-dirty-flag.html`
- `external/wpt/html/semantics/forms/the-input-element/number-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/input-width.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/text.html`
- `external/wpt/html/semantics/forms/the-input-element/time-focus-dynamic-value-change.html`
- `external/wpt/html/semantics/forms/the-input-element/image01.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-same-type.html`
- `external/wpt/html/semantics/forms/the-input-element/button.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/disabled-file-input-click-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-text-to-file-to-text.html`
- `external/wpt/html/semantics/forms/the-input-element/input-form-detach-style-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-value.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/range-touch-events-without-touches-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown.html`
- `external/wpt/html/semantics/forms/the-input-element/password-delete-space.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-does-not-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/auto-direction-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/invalid-datalist-options-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-whitespace.html`
- `external/wpt/html/semantics/forms/the-input-element/cloning-steps.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/month.html`
- `external/wpt/html/semantics/forms/the-input-element/number-invalid-scientific-key-events.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password-when-parent-has-spellcheck-attr-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-keyboard-navigation-order.html`
- `external/wpt/html/semantics/forms/the-input-element/password.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/input-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/color.window.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-button.html`
- `external/wpt/html/semantics/forms/the-input-element/large-step-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/url.html`
- `external/wpt/html/semantics/forms/the-input-element/selection-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/change-to-empty-value.html`
- `external/wpt/html/semantics/forms/the-input-element/selection.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-float.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/email-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-realignment.html`
- `external/wpt/html/semantics/forms/the-input-element/defaultValue-clobbering.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-cross-origin-iframe.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-value-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-duplicate-id-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-text-overflow-ellipsis-scroll.html`
- `external/wpt/html/semantics/forms/the-input-element/telephone.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-crlf.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-prevented-default.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-during-activation-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-02.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-04.html`
- `external/wpt/html/semantics/forms/the-input-element/file-input-reset-shared-file-list.html`
- `external/wpt/html/semantics/forms/the-input-element/color.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-empty-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/change-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-checked.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/image-click-form-data.html`
- `external/wpt/html/semantics/forms/the-input-element/input-labels.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-remove-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/week.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/minlength.html`
- `external/wpt/html/semantics/forms/the-input-element/range-drag-after-selection.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-input-cancel.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-add-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/input-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state.html`
- `external/wpt/html/semantics/forms/the-input-element/range-2.html`
- `external/wpt/html/semantics/forms/the-input-element/dynamic-value-update.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-attempt-focus-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-willvalidate.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/time.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-submit.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validity.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/input-validationmessage.html`
- `external/wpt/html/semantics/forms/the-input-element/input-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-reentrant-blur.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/date-time-with-trusted-types.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-double-activate-pseudo.html`
- `external/wpt/html/semantics/forms/the-input-element/reset.html`
- `external/wpt/html-aam/heading/invalid-nesting.html`
- `external/wpt/html-aam/area-role.html`
- `external/wpt/html-aam/accname-computation-by-element/button.html`
- `external/wpt/html-aam/accname-computation-by-element/input-image.html`
- `external/wpt/html-aam/accname-computation-by-element/input-button-submit-reset.html`
- `external/wpt/html-aam/accname-computation-by-element/summary.html`
- `external/wpt/html-aam/accname-computation-by-element/a.html`
- `external/wpt/html-aam/accname-computation-by-element/phrasing-elements.html`
- `external/wpt/html-aam/accname-computation-by-element/section-and-grouping-elements.html`
- `external/wpt/html-aam/accname-computation-by-element/tr-td-th.tentative.html`
- `external/wpt/html-aam/accname-computation-by-element/figure.html`
- `external/wpt/html-aam/accname-computation-by-element/iframe.html`
- `external/wpt/html-aam/accname-computation-by-element/table.html`
- `external/wpt/html-aam/accname-computation-by-element/area.html`
- `external/wpt/html-aam/accname-computation-by-element/img.html`
- `external/wpt/html-aam/accname-computation-by-element/fieldset.html`
- `external/wpt/html-aam/accname-computation-by-element/output.html`
- `external/wpt/html-aam/roles-contextual.html`
- `external/wpt/html-aam/roles-contextual.tentative.html`
- `external/wpt/html-aam/roles.html`
- `external/wpt/html-aam/table-roles.html`
- `external/wpt/html-aam/figure-name-no-figcaption.tentative.html`
- `external/wpt/html-aam/roles-generic.html`
- `external/wpt/html-aam/hidden-names.html`
- `external/wpt/html-aam/summary.html`
- `external/wpt/html-aam/dir-role.tentative.html`
- `external/wpt/html-aam/names.html`
- `external/wpt/html-aam/optgroup-role.tentative.html`
- `external/wpt/html-aam/roles-minimum.tentative.html`
- `external/wpt/html-aam/optgroup-name.tentative.html`
- `external/wpt/html-aam/roles-dynamic-switch.window.html`
- `external/wpt/html-aam/roles-generic.tentative.html`
- `external/wpt/html-aam/img-src-srcset-roles.tentative.html`
- `external/wpt/html-aam/aside-in-prefixed-article.html`
- `fast/forms/range/range-drag-when-toggled-disabled.html`
- `fast/forms/range/range-drag-vertical.html`
- `fast/forms/range/range-keyboard-oninput-event.html`
- `fast/forms/range/slider-zero-size-crash.html`
- `fast/forms/range/range-default-value.html`
- `fast/forms/range/slider-hit-testing.html`
- `fast/forms/range/slider-delete-while-dragging-thumb.html`
- `fast/forms/range/slider-padding.html`
- `fast/forms/range/range-input-dynamic-oninput.html`
- `fast/forms/range/range-disabled-on-input.html`
- `fast/forms/range/range-appearance-basic.html`
- `fast/forms/range/input-appearance-range-rtl.html`
- `fast/forms/range/range-reset.html`
- `fast/forms/range/range-thumb-height-percentage.html`
- `fast/forms/range/input-range-progress-indicator.html`
- `fast/forms/range/slider-horizontal-to-vertical.html`
- `fast/forms/range/slider-onchange-event.html`
- `fast/forms/range/range-stepup-stepdown.html`
- `fast/forms/range/slider-inline-crash.html`
- `fast/forms/range/range-keyoperation.html`
- `fast/forms/range/input-valueasnumber-range.html`
- `fast/forms/range/range-update.html`
- `fast/forms/range/range-change-min-max.html`
- `fast/forms/range/slider-zoomed.html`
- `fast/forms/range/range-drag.html`
- `fast/forms/range/range-stepup-stepdown-from-renderer.html`
- `fast/forms/range/slider-thumb-shared-style.html`
- `fast/forms/range/range-usecounter.html`
- `fast/forms/range/range-setrangetext.html`
- `fast/forms/range/input-appearance-range.html`
- `fast/forms/range/slider-mouse-events.html`
- `fast/forms/range/range-update-styled.html`
- `fast/forms/range/range-appearance-border-padding.html`
- `fast/forms/range/range-value-rounding.html`
- `fast/forms/range/input-range-validation-message.html`
- `fast/forms/range/range-focus-by-mouse.html`
- `fast/forms/range/slider-in-multi-column.html`
- `fast/forms/range/slider-thumb-stylability.html`
- `fast/forms/range/range-type-change-onchange-2.html`
- `fast/forms/range/slider-transformed.html`
- `fast/forms/range/range-slow-drag-to-edge.html`
- `fast/forms/range/range-type-change-oninput.html`
- `fast/forms/range/range-type-change-crash.html`
- `fast/forms/range/range-hit-test-with-padding.html`
- `fast/forms/range/range-set-attribute.html`
- `fast/forms/range/ValidityState-stepMismatch-range.html`
- `fast/forms/range/range-type-change-onchange.html`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy. A story that gives a number only with the feature off fails its suite.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

No new IPC beyond a new value in the existing FormControlType mojom enum (handled in every switch found; autofill treats it as non-fillable). Values are parsed with the existing ParseToDecimalForNumberType and Decimal arithmetic. The symbol count is no longer capped (the spec sets no limit), so a page can build a large shadow tree with a huge max, as it could with script; the double-to-size conversions are clamped to an int before the cast. Shadow DOM is only mutated from value, attribute, pointer-event and task paths, not during style or layout: rating-preview: none ends a preview from a posted task (weak persistent) after style recalc. AdjustStyle on the symbol elements only rewrites content and color in the builder. Events (input, change, and the clear button's trusted beforeinput) fire from user input only; picking ignores untrusted and label-forwarded clicks. GC members (shadow parts, radios, the owner back-pointer of the accessible items) are `Member<>` / HeapVector and traced. Nothing cross-origin.

The last change adds `::rating-fill`, an element in the user agent shadow tree that pages can style, and `:clearable`. Neither parses input, runs script, or tells a page something it couldn't know. It had an independent review, and what that found is fixed.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
