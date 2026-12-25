# The `<collector>` element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

183/183 proposal tests; web_tests: 13 tests ran as expected, 1 didn't: New failures: wpt_internal/collector-element/linked-paste.https.html

Ran 2026-12-25 05:21 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

31 tests: 26 passed, 4 skipped, 1 failed.

#### Didn't pass or didn't run

- `wpt_internal/collector-element/linked-paste.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the linked example: pasting (206) 555-0123 into the first field fills 206, 555, and 0123
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] without linked, a pasted number stays in the field it was pasted into
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] a linked collector whose pieces are not all numeric keeps every pasted character
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/collector-element/manual/console-warning-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/collector-element/manual/linked-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/collector-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/collector-element/manual/validation-message-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>26 passed</summary>

- `collector-element/tests/collected-controls.html` (21/21 subtests)
- `collector-element/tests/disabled.html` (9/9 subtests)
- `collector-element/tests/events.html` (2/2 subtests)
- `collector-element/tests/examples.html` (7/7 subtests)
- `collector-element/tests/form-submission.html` (12/12 subtests)
- `collector-element/tests/interface.html` (13/13 subtests)
- `collector-element/tests/labels.html` (10/10 subtests)
- `collector-element/tests/linked-paste.https.html` (3/3 subtests)
- `collector-element/tests/linked.html` (14/14 subtests)
- `collector-element/tests/pseudo-classes.html` (12/12 subtests)
- `collector-element/tests/rendering.html` (3/3 subtests)
- `collector-element/tests/validation.html` (35/35 subtests)
- `collector-element/tests/value.html` (42/42 subtests)
- `wpt_internal/collector-element/interface.html`
- `wpt_internal/collector-element/events.html`
- `wpt_internal/collector-element/collected-controls.html`
- `wpt_internal/collector-element/linked.html`
- `wpt_internal/collector-element/edge-cases.html`
- `wpt_internal/collector-element/form-submission.html`
- `wpt_internal/collector-element/rendering.html`
- `wpt_internal/collector-element/labels.html`
- `wpt_internal/collector-element/disabled.html`
- `wpt_internal/collector-element/value.html`
- `wpt_internal/collector-element/validation.html`
- `wpt_internal/collector-element/pseudo-classes.html`
- `wpt_internal/collector-element/examples.html`

</details>

### Memory safety: Not passed

111 tests ran as expected, 2 didn't: 1 of them also fail without the feature. New failures: wpt_internal/collector-element/linked-paste.https.html

Ran 2026-12-25 05:21 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

149 tests: 110 passed, 36 skipped, 1 expected failure, 1 known failure, 1 failed.

#### Didn't pass or didn't run

- `wpt_internal/collector-element/linked-paste.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the linked example: pasting (206) 555-0123 into the first field fills 206, 555, and 0123
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] without linked, a pasted number stays in the field it was pasted into
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] a linked collector whose pieces are not all numeric keeps every pasted character
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/html/semantics/forms/the-label-element/proxy-modifier-click-to-associated-element.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] label with for attribute should proxy click events to the associated element on shift click
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] label with for attribute should proxy click events to the associated element on alt click
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] label with for attribute should proxy click events to the associated element on meta click
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-visibility-collapse-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/flexbox-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-text-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-email-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-url-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-tel-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-textarea-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-search-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-password-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/collector-element/manual/linked-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/collector-element/manual/console-warning-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/collector-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/multiple-legends-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/collector-element/manual/validation-message-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-role-presentation-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-role-group-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-appearance-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-role-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/baseline-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-div-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-abspos-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-child-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/aria-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/grid-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-float-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-child-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-visibility-collapse-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/title-attribute-and-empty-legend-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/shadow-dom-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/role-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>110 passed</summary>

- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-validationmessage.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-nested-legend.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/remove-child-with-focused-disabled-legend-control-crash.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-validity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-002.xhtml`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-001.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/HTMLFieldSetElement.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-willvalidate.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-003.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-checkvalidity.html`
- `external/wpt/html/semantics/forms/constraints/infinite_backtracking.tentative.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-checkValidity.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-tooLong.html`
- `external/wpt/html/semantics/forms/constraints/radio-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valid-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeUnderflow-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeUnderflow.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-badInput.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-willValidate-datalist.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-willValidate.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-patternMismatch.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-reportValidity.html`
- `external/wpt/html/semantics/forms/constraints/number-input-lang-validationMessage-crash.html`
- `external/wpt/html/semantics/forms/constraints/inputwillvalidate.html`
- `external/wpt/html/semantics/forms/constraints/input-maxlength-emoji.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeOverflow.html`
- `external/wpt/html/semantics/forms/constraints/using-form-attribute.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-textarea-defaultValue.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-tooShort.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeOverflow-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validate.html`
- `external/wpt/html/semantics/forms/constraints/input-number-validity-dynamic-value-no-change.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-stepMismatch.html`
- `external/wpt/html/semantics/forms/constraints/input-pattern-dynamic-value.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-customError.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-typeMismatch.html`
- `external/wpt/html/semantics/forms/constraints/reportValidity-crash.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valid.html`
- `external/wpt/html/semantics/forms/constraints/radio-group-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valueMissing-weekmonth.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html` (TIMEOUT (alone: PASS))
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/the-label-element/label-inside-anchor.html`
- `external/wpt/html/semantics/forms/the-label-element/forward-focus-to-associated-element.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-noninteractive-unlabelable-content.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-interactive-content.html`
- `external/wpt/html/semantics/forms/the-label-element/labelable-elements.html`
- `external/wpt/html/semantics/forms/the-label-element/move-label-into-form-and-then-move-form-into-ancestor-crash.html`
- `external/wpt/html/semantics/forms/the-label-element/labels-live-attribute-changes.html`
- `external/wpt/html/semantics/forms/the-label-element/label-forwarded-click-pointer-properties.html`
- `external/wpt/html/semantics/forms/the-label-element/proxy-click-to-associated-element.html`
- `external/wpt/html/semantics/forms/the-label-element/labels-live-label-removal.html`
- `external/wpt/html/semantics/forms/the-label-element/label-attributes.sub.html`
- `external/wpt/html/semantics/forms/the-label-element/move-form-associated-element-into-label-crash.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-noninteractive-labelable-content.html`
- `external/wpt/html/semantics/forms/the-label-element/disabled-labeled-control.html`
- `external/wpt/html/semantics/forms/the-label-element/control-active-with-multiple-clicks.html`
- `wpt_internal/collector-element/edge-cases.html`
- `wpt_internal/collector-element/events.html`
- `wpt_internal/collector-element/value.html`
- `wpt_internal/collector-element/linked.html`
- `wpt_internal/collector-element/validation.html`
- `wpt_internal/collector-element/disabled.html`
- `wpt_internal/collector-element/form-submission.html`
- `wpt_internal/collector-element/interface.html`
- `wpt_internal/collector-element/collected-controls.html`
- `wpt_internal/collector-element/pseudo-classes.html`
- `wpt_internal/collector-element/labels.html`
- `wpt_internal/collector-element/examples.html`
- `wpt_internal/collector-element/rendering.html`

</details>

### Regressions: Passed

All 99 tests ran as expected.

Ran 2026-12-25 05:21 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

131 tests: 98 passed, 32 skipped, 1 expected failure.

#### Didn't pass or didn't run

- `external/wpt/html/semantics/forms/the-label-element/proxy-modifier-click-to-associated-element.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] label with for attribute should proxy click events to the associated element on shift click
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] label with for attribute should proxy click events to the associated element on alt click
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] label with for attribute should proxy click events to the associated element on meta click
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/constraints/tooShort-input-password-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-search-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-textarea-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-email-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-text-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-url-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/grid-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/baseline-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/flexbox-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-role-presentation-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/aria-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/role-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-tel-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-appearance-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/shadow-dom-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-child-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-role-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-visibility-collapse-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/title-attribute-and-empty-legend-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-float-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-div-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-role-group-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-visibility-collapse-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-child-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-abspos-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/multiple-legends-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>98 passed</summary>

- `external/wpt/html/semantics/forms/the-fieldset-element/remove-child-with-focused-disabled-legend-control-crash.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-validationmessage.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-002.xhtml`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-003.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-validity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/HTMLFieldSetElement.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-nested-legend.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-001.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-willvalidate.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/constraints/input-pattern-dynamic-value.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valueMissing-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/using-form-attribute.html`
- `external/wpt/html/semantics/forms/constraints/input-number-validity-dynamic-value-no-change.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validate.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeUnderflow-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/number-input-lang-validationMessage-crash.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-patternMismatch.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valid.html`
- `external/wpt/html/semantics/forms/constraints/reportValidity-crash.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-typeMismatch.html`
- `external/wpt/html/semantics/forms/constraints/input-maxlength-emoji.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-stepMismatch.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valid-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/radio-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/infinite_backtracking.tentative.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-tooLong.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeOverflow-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-willValidate.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-textarea-defaultValue.html`
- `external/wpt/html/semantics/forms/constraints/inputwillvalidate.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-tooShort.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeOverflow.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-badInput.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeUnderflow.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-reportValidity.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-willValidate-datalist.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-checkValidity.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-customError.html`
- `external/wpt/html/semantics/forms/constraints/radio-group-valueMissing.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/the-label-element/labels-live-label-removal.html`
- `external/wpt/html/semantics/forms/the-label-element/move-form-associated-element-into-label-crash.html`
- `external/wpt/html/semantics/forms/the-label-element/labelable-elements.html`
- `external/wpt/html/semantics/forms/the-label-element/proxy-click-to-associated-element.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-interactive-content.html`
- `external/wpt/html/semantics/forms/the-label-element/forward-focus-to-associated-element.html`
- `external/wpt/html/semantics/forms/the-label-element/control-active-with-multiple-clicks.html`
- `external/wpt/html/semantics/forms/the-label-element/move-label-into-form-and-then-move-form-into-ancestor-crash.html`
- `external/wpt/html/semantics/forms/the-label-element/label-inside-anchor.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-noninteractive-unlabelable-content.html`
- `external/wpt/html/semantics/forms/the-label-element/disabled-labeled-control.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-noninteractive-labelable-content.html`
- `external/wpt/html/semantics/forms/the-label-element/label-attributes.sub.html`
- `external/wpt/html/semantics/forms/the-label-element/labels-live-attribute-changes.html`
- `external/wpt/html/semantics/forms/the-label-element/label-forwarded-click-pointer-properties.html`

</details>

### Security review: Passed

- The formatter attribute is parsed with bounds-checked indexes into a WTF String (no raw buffers), and placeholders only select controls by exact name; nothing is evaluated or fetched.
- Collected controls are only looked up in the collector's own tree and form, never across shadow roots or documents.
- The collector holds no new pointers (lists are recomputed on the stack as HeapVectors), so no dangling references.
- The new invalidation hooks run during DOM insertion/removal but only update cached will-validate/validity state and pseudo-class invalidation, as fieldsets already do; focus (with a layout update) only moves from reportValidity, interactive validation and label activation, where focusing is already allowed.
- No IPC and no cross-origin access.
- The unmatched-placeholder console warning only quotes the author's own placeholder names.
- The linked hook only reads the collector's own collected controls.

Ran 2026-12-25 05:21 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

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
