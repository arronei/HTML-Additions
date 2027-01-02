# Toggle buttons patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 110/110 proposal tests; web_tests: All 12 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/toggle-button`.

Ran 2027-01-01 23:25 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 0.2 minutes.

25 tests: 23 passed, 2 skipped.

### Didn't pass or didn't run

- `wpt_internal/toggle-button/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/toggle-button/manual/appearance-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>23 passed</summary>

- `toggle-button/tests/accessibility.html` (6/6 subtests)
- `toggle-button/tests/forms.html` (25/25 subtests)
- `toggle-button/tests/groups.html` (30/30 subtests)
- `toggle-button/tests/idl.html` (11/11 subtests)
- `toggle-button/tests/toggle.html` (32/32 subtests)
- `toggle-button/tests/reftests/disabled-mixed-pressed.html` (1/1 subtests)
- `toggle-button/tests/reftests/disabled-mixed.html` (1/1 subtests)
- `toggle-button/tests/reftests/disabled-pressed.html` (1/1 subtests)
- `toggle-button/tests/reftests/mixed-pressed.html` (1/1 subtests)
- `toggle-button/tests/reftests/mixed.html` (1/1 subtests)
- `toggle-button/tests/reftests/pressed.html` (1/1 subtests)
- `wpt_internal/toggle-button/edge-cases.html`
- `wpt_internal/toggle-button/reftests/mixed.html`
- `wpt_internal/toggle-button/reftests/mixed-pressed.html`
- `wpt_internal/toggle-button/reftests/disabled-mixed-pressed.html`
- `wpt_internal/toggle-button/reftests/disabled-mixed.html`
- `wpt_internal/toggle-button/reftests/pressed.html`
- `wpt_internal/toggle-button/reftests/disabled-pressed.html`
- `wpt_internal/toggle-button/accessibility.html`
- `wpt_internal/toggle-button/forms.html`
- `wpt_internal/toggle-button/idl.html`
- `wpt_internal/toggle-button/toggle.html`
- `wpt_internal/toggle-button/groups.html`

</details>

## Memory safety

**Passed**: 116 tests ran as expected, 3 didn't: 2 of them also fail without the feature.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2027-01-01 23:25 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 2.9 minutes.

121 tests: 116 passed, 2 skipped, 1 unexpected pass, 2 known failures.

### Didn't pass or didn't run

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
- `external/wpt/html-aam/roles.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] el-tbody
    assert_equals: &lt;tbody data-testname=&quot;el-tbody&quot; data-expectedrole=&quot;rowgroup&quot; class=&quot;ex&quot;&gt;\n    &lt;tr&gt;\n      &lt;th&gt;1&lt;/th&gt;\n      &lt;td&gt;2&lt;/td&gt;\n      &lt;td&gt;3&lt;/td&gt;\n    &lt;/tr&gt;\n    &lt;tr&gt;\n      &lt;th&gt;4&lt;/th&gt;\n      &lt;td&gt;5&lt;/td&gt;\n      &lt;td&gt;6&lt;/td&gt;\n    &lt;/tr&gt;\n  &lt;/tbody&gt; expected &quot;rowgroup&quot; but got &quot;none&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html-aam/accname-computation-by-element/inputs-with-placeholders.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT).
- `wpt_internal/toggle-button/manual/appearance-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/toggle-button/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>116 passed</summary>

- `wpt_internal/toggle-button/groups.html`
- `wpt_internal/toggle-button/reftests/disabled-mixed-pressed.html`
- `wpt_internal/toggle-button/reftests/disabled-pressed.html`
- `wpt_internal/toggle-button/reftests/mixed-pressed.html`
- `wpt_internal/toggle-button/reftests/disabled-mixed.html`
- `wpt_internal/toggle-button/reftests/pressed.html`
- `wpt_internal/toggle-button/reftests/mixed.html`
- `wpt_internal/toggle-button/edge-cases.html`
- `wpt_internal/toggle-button/toggle.html`
- `wpt_internal/toggle-button/idl.html`
- `wpt_internal/toggle-button/forms.html`
- `wpt_internal/toggle-button/accessibility.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-button-element/button-type-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/semantics/forms/the-button-element/button-menu-historical.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-resets-with-commandfor.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-children.html`
- `external/wpt/html/semantics/forms/the-button-element/button-willvalidate.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validationmessage.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validation.html`
- `external/wpt/html/semantics/forms/the-button-element/button-willvalidate-readonly-attribute.html`
- `external/wpt/html/semantics/forms/the-button-element/button-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-form-refers-to-elements-with-duplicate-ids-crash.html`
- `external/wpt/html/semantics/forms/the-button-element/button-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-submits.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-submits-with-commandfor.html`
- `external/wpt/html/semantics/forms/the-button-element/button-events.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-children.html`
- `external/wpt/html/semantics/forms/the-button-element/controls-inside-link-activation.tentative.html`
- `external/wpt/html/semantics/forms/the-button-element/button-type.html`
- `external/wpt/html/semantics/forms/the-button-element/button-labels.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-children-jssubmit.html`
- `external/wpt/html/semantics/forms/the-button-element/button-activate.html`
- `external/wpt/html/semantics/forms/the-button-element/button-activate-keyup-prevented.html`
- `external/wpt/html/semantics/forms/the-button-element/active-onblur.html`
- `external/wpt/html/semantics/forms/the-button-element/button-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/resetting-a-form/reset-form-event-realm.html`
- `external/wpt/html/semantics/forms/resetting-a-form/form-attribute-detach-crash.html`
- `external/wpt/html/semantics/forms/resetting-a-form/reset-form.html`
- `external/wpt/html/semantics/forms/resetting-a-form/reset-form-2.html`
- `external/wpt/html/semantics/forms/resetting-a-form/reset-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html-aam/heading/invalid-nesting.html`
- `external/wpt/html-aam/accname-computation-by-element/summary.html`
- `external/wpt/html-aam/accname-computation-by-element/img.html`
- `external/wpt/html-aam/accname-computation-by-element/section-and-grouping-elements.html`
- `external/wpt/html-aam/accname-computation-by-element/a.html`
- `external/wpt/html-aam/accname-computation-by-element/output.html`
- `external/wpt/html-aam/accname-computation-by-element/area.html`
- `external/wpt/html-aam/accname-computation-by-element/phrasing-elements.html`
- `external/wpt/html-aam/accname-computation-by-element/input-button-submit-reset.html`
- `external/wpt/html-aam/accname-computation-by-element/figure.html`
- `external/wpt/html-aam/accname-computation-by-element/table.html`
- `external/wpt/html-aam/accname-computation-by-element/tr-td-th.tentative.html`
- `external/wpt/html-aam/accname-computation-by-element/input-image.html`
- `external/wpt/html-aam/accname-computation-by-element/fieldset.html`
- `external/wpt/html-aam/accname-computation-by-element/iframe.html`
- `external/wpt/html-aam/accname-computation-by-element/button.html`
- `external/wpt/html-aam/names.html`
- `external/wpt/html-aam/roles.html`
- `external/wpt/html-aam/aside-in-prefixed-article.html`
- `external/wpt/html-aam/summary.html`
- `external/wpt/html-aam/roles-generic.tentative.html`
- `external/wpt/html-aam/roles-dynamic-switch.window.html`
- `external/wpt/html-aam/roles-minimum.tentative.html`
- `external/wpt/html-aam/optgroup-name.tentative.html`
- `external/wpt/html-aam/figure-name-no-figcaption.tentative.html`
- `external/wpt/html-aam/img-src-srcset-roles.tentative.html`
- `external/wpt/html-aam/roles-generic.html`
- `external/wpt/html-aam/table-roles.html`
- `external/wpt/html-aam/hidden-names.html`
- `external/wpt/html-aam/roles-contextual.tentative.html`
- `external/wpt/html-aam/dir-role.tentative.html`
- `external/wpt/html-aam/area-role.html`
- `external/wpt/html-aam/roles-contextual.html`
- `external/wpt/html-aam/optgroup-role.tentative.html`

</details>

## Regressions

**Passed**: 104 tests ran as expected, 3 didn't: 2 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2027-01-01 23:25 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 1.2 minutes.

107 tests: 104 passed, 1 unexpected pass, 2 known failures.

### Didn't pass or didn't run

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
- `external/wpt/html-aam/roles.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] el-tbody
    assert_equals: &lt;tbody data-testname=&quot;el-tbody&quot; data-expectedrole=&quot;rowgroup&quot; class=&quot;ex&quot;&gt;\n    &lt;tr&gt;\n      &lt;th&gt;1&lt;/th&gt;\n      &lt;td&gt;2&lt;/td&gt;\n      &lt;td&gt;3&lt;/td&gt;\n    &lt;/tr&gt;\n    &lt;tr&gt;\n      &lt;th&gt;4&lt;/th&gt;\n      &lt;td&gt;5&lt;/td&gt;\n      &lt;td&gt;6&lt;/td&gt;\n    &lt;/tr&gt;\n  &lt;/tbody&gt; expected &quot;rowgroup&quot; but got &quot;none&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html-aam/accname-computation-by-element/inputs-with-placeholders.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT).

<details markdown="1"><summary>104 passed</summary>

- `external/wpt/html-aam/roles-generic.html`
- `external/wpt/html-aam/heading/invalid-nesting.html`
- `external/wpt/html-aam/aside-in-prefixed-article.html`
- `external/wpt/html-aam/accname-computation-by-element/area.html`
- `external/wpt/html-aam/accname-computation-by-element/table.html`
- `external/wpt/html-aam/accname-computation-by-element/iframe.html`
- `external/wpt/html-aam/accname-computation-by-element/button.html`
- `external/wpt/html-aam/accname-computation-by-element/section-and-grouping-elements.html`
- `external/wpt/html-aam/accname-computation-by-element/a.html`
- `external/wpt/html-aam/accname-computation-by-element/phrasing-elements.html`
- `external/wpt/html-aam/accname-computation-by-element/figure.html`
- `external/wpt/html-aam/accname-computation-by-element/output.html`
- `external/wpt/html-aam/accname-computation-by-element/input-image.html`
- `external/wpt/html-aam/accname-computation-by-element/fieldset.html`
- `external/wpt/html-aam/accname-computation-by-element/input-button-submit-reset.html`
- `external/wpt/html-aam/accname-computation-by-element/tr-td-th.tentative.html`
- `external/wpt/html-aam/accname-computation-by-element/img.html`
- `external/wpt/html-aam/accname-computation-by-element/summary.html`
- `external/wpt/html-aam/roles-generic.tentative.html`
- `external/wpt/html-aam/roles-minimum.tentative.html`
- `external/wpt/html-aam/summary.html`
- `external/wpt/html-aam/names.html`
- `external/wpt/html-aam/img-src-srcset-roles.tentative.html`
- `external/wpt/html-aam/roles-contextual.html`
- `external/wpt/html-aam/optgroup-role.tentative.html`
- `external/wpt/html-aam/table-roles.html`
- `external/wpt/html-aam/roles-contextual.tentative.html`
- `external/wpt/html-aam/roles.html`
- `external/wpt/html-aam/area-role.html`
- `external/wpt/html-aam/roles-dynamic-switch.window.html`
- `external/wpt/html-aam/dir-role.tentative.html`
- `external/wpt/html-aam/figure-name-no-figcaption.tentative.html`
- `external/wpt/html-aam/hidden-names.html`
- `external/wpt/html-aam/optgroup-name.tentative.html`
- `external/wpt/html/semantics/forms/the-button-element/button-events.html`
- `external/wpt/html/semantics/forms/the-button-element/button-menu-historical.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-button-element/button-willvalidate-readonly-attribute.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-children-jssubmit.html`
- `external/wpt/html/semantics/forms/the-button-element/button-labels.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validation.html`
- `external/wpt/html/semantics/forms/the-button-element/button-activate-keyup-prevented.html`
- `external/wpt/html/semantics/forms/the-button-element/button-activate.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-submits.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-submits-with-commandfor.html`
- `external/wpt/html/semantics/forms/the-button-element/button-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-button-element/button-type.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validationmessage.html`
- `external/wpt/html/semantics/forms/the-button-element/button-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-button-element/controls-inside-link-activation.tentative.html`
- `external/wpt/html/semantics/forms/the-button-element/button-type-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-children.html`
- `external/wpt/html/semantics/forms/the-button-element/active-onblur.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-children.html`
- `external/wpt/html/semantics/forms/the-button-element/button-form-refers-to-elements-with-duplicate-ids-crash.html`
- `external/wpt/html/semantics/forms/the-button-element/button-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-resets-with-commandfor.html`
- `external/wpt/html/semantics/forms/the-button-element/button-willvalidate.html`
- `external/wpt/html/semantics/forms/resetting-a-form/reset-form.html`
- `external/wpt/html/semantics/forms/resetting-a-form/reset-form-2.html`
- `external/wpt/html/semantics/forms/resetting-a-form/reset-event.html`
- `external/wpt/html/semantics/forms/resetting-a-form/form-attribute-detach-crash.html`
- `external/wpt/html/semantics/forms/resetting-a-form/reset-form-event-realm.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`

</details>

## Performance

**Passed**: blink_perf.dom -0.6% overall (slowest story select_multiple_add_html_1 0.9%). Medians of 3 rounds on a shared PC; fails above 10%.

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy. A story that gives a number only with the feature off fails its suite.

Ran 2026-12-31 18:13 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), in 44.2 minutes.

21 stories: 21 passed.

<details markdown="1"><summary>21 passed</summary>

- `blink_perf.dom/child_list_mutation_with_unrelated_observer_connected_html_1 (child-list-mutation-with-unrelated-observer-connected)` (-0.5%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_html_1 (child-list-mutation-with-unrelated-observer)` (-1.3%)
- `blink_perf.dom/clone_node_containing_form_elements_inserted_into_collection_html_1 (clone-node-containing-form-elements-inserted-into-collection)` (0.1%)
- `blink_perf.dom/customizable_select_single_add_html_1 (customizable-select-single-add)` (-1.5%)
- `blink_perf.dom/customizable_select_single_remove_html_1 (customizable-select-single-remove)` (0.6%)
- `blink_perf.dom/custom_element_default_style_html_1 (custom-element-default-style)` (-0.2%)
- `blink_perf.dom/custom_element_default_style_with_shadow_html_1 (custom-element-default-style-with-shadow)` (0.2%)
- `blink_perf.dom/deep_tree_clonenode_html_1 (deep-tree-clonenode)` (-8.6%)
- `blink_perf.dom/insert_text_with_dir_auto_html_1 (insert-text-with-dir-auto)` (0.1%)
- `blink_perf.dom/long_sibling_list_html_1 (long-sibling-list)` (0.1%)
- `blink_perf.dom/modify_element_classname_html_1 (modify-element-classname)` (0.1%)
- `blink_perf.dom/modify_element_id_html_1 (modify-element-id)` (-0.7%)
- `blink_perf.dom/modify_element_title_html_1 (modify-element-title)` (-0%)
- `blink_perf.dom/range_get_client_rects_deep_tree_html_1 (range-get-client-rects-deep-tree)` (-1.3%)
- `blink_perf.dom/range_select_node_html_1 (range-select-node)` (-1%)
- `blink_perf.dom/remove_text_nodes_under_subtree_observer_html_1 (remove-text-nodes-under-subtree-observer)` (0.6%)
- `blink_perf.dom/replace_text_with_dir_auto_html_1 (replace-text-with-dir-auto)` (0.3%)
- `blink_perf.dom/select_multiple_add_html_1 (select-multiple-add)` (0.9%)
- `blink_perf.dom/select_open_picker_html_1 (select-open-picker)` (-1%)
- `blink_perf.dom/select_single_add_html_1 (select-single-add)` (0%)
- `blink_perf.dom/select_single_remove_html_1 (select-single-remove)` (0.1%)

</details>

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

No new IPC, no parsing of untrusted input beyond attribute keyword comparison (EqualIgnoringAsciiCase, AtomicString equality), no arithmetic or buffers. Script runs only where it already can: the input and change events are dispatched from activation behavior after the click event, as a checkbox does, never during style or layout. Group enforcement removes the pressed attribute of other buttons from ParseAttribute and from InsertedInto, as HTMLDetailsElement's name groups already do (no synchronous script: custom element reactions and mutation records are queued). Form owner changes set a flag and enqueue a microtask bound with WrapWeakPersistent, so a collected button is never touched; the microtask copies the pending buttons into a HeapVector before it mutates attributes. Traversals copy into `HeapVector<Member<>>` before removing attributes. Accessibility reads the command target's muted, paused and fullscreen state through existing const getters. Nothing is cross-origin: groups are limited to one tree and one form owner. Independent review: ok. No memory-safety or cross-origin issues: group changes collect the affected buttons into garbage-collected vectors before changing them, the deferred form-owner check holds only a weak reference, and the patch follows the same attribute-changing pattern as `<details name>` at base. The only script it runs is the trusted input and change events after a toggle, and the only data it exposes (a form entry for a pressed, named button, and the accessibility pressed state) is already visible through the page's attributes.

The last change only changes the default look. It had an independent review, and what that found is fixed.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
