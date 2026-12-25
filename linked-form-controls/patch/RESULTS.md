# Linked form controls: the `link` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

211/211 proposal tests; web_tests: 8 tests ran as expected, 1 didn't: New failures: wpt_internal/linked-form-controls/paste.https.html

Ran 2026-12-25 05:21 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

21 tests: 16 passed, 4 skipped, 1 failed.

#### Didn't pass or didn't run

- `wpt_internal/linked-form-controls/paste.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the pasting rows of the spec&#39;s distribution example
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] a paste into a numeric group keeps only the digits
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] a paste into a numeric group is filtered even when it fits, and can leave nothing
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] beforeinput carries the text as it was pasted
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] digits of other scripts are kept
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] a group is numeric only when every text control in it has inputmode=&quot;numeric&quot;
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] a paste into a group that is not numeric keeps every character
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;</pre>

  </details>
- `wpt_internal/linked-form-controls/manual/user-setting-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/linked-form-controls/manual/autofill-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/linked-form-controls/manual/input-methods-and-drop-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/linked-form-controls/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>16 passed</summary>

- `linked-form-controls/tests/examples.https.html` (5/5 subtests)
- `linked-form-controls/tests/form-submission.html` (60/60 subtests)
- `linked-form-controls/tests/idl.html` (15/15 subtests)
- `linked-form-controls/tests/keyboard-navigation.html` (41/41 subtests)
- `linked-form-controls/tests/link-groups.html` (22/22 subtests)
- `linked-form-controls/tests/paste.https.html` (30/30 subtests)
- `linked-form-controls/tests/select.html` (8/8 subtests)
- `linked-form-controls/tests/typing.html` (30/30 subtests)
- `wpt_internal/linked-form-controls/examples.https.html`
- `wpt_internal/linked-form-controls/select.html`
- `wpt_internal/linked-form-controls/typing.html`
- `wpt_internal/linked-form-controls/idl.html`
- `wpt_internal/linked-form-controls/edge-cases.html`
- `wpt_internal/linked-form-controls/link-groups.html`
- `wpt_internal/linked-form-controls/form-submission.html`
- `wpt_internal/linked-form-controls/keyboard-navigation.html`

</details>

### Memory safety: Not passed

125 tests ran as expected, 4 didn't: 3 of them also fail without the feature. New failures: wpt_internal/linked-form-controls/paste.https.html

Ran 2026-12-25 05:21 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

133 tests: 110 passed, 4 skipped, 15 expected failures, 3 known failures, 1 failed.

#### Didn't pass or didn't run

- `wpt_internal/linked-form-controls/paste.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the pasting rows of the spec&#39;s distribution example
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] a paste into a numeric group keeps only the digits
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] a paste into a numeric group is filtered even when it fits, and can leave nothing
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] beforeinput carries the text as it was pasted
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] digits of other scripts are kept
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] a group is numeric only when every text control in it has inputmode=&quot;numeric&quot;
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] a paste into a group that is not numeric keeps every character
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;</pre>

  </details>
- `external/wpt/input-events/input-events-cut-paste.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Event order and data on textarea.
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] Event order and dataTransfer on contenteditable.
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] preventDefault() should prevent DOM modification but allow clipboard updates.
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Actions other than deletion should have current selection as target ranges.
    assert_array_equals: Expected: test2-5-test2-5,test2a-0-test2a-6,b-0-b-1; Actual: test2-0-test2-0,atest2-0-atest2-6,b-0-b-1. expected property 0 to be &quot;test2-5-test2-5&quot; but got &quot;test2-0-test2-0&quot; (expected array [&quot;test2-5-test2-5&quot;, &quot;test2a-0-test2a-6&quot;, &quot;b-0-b-1&quot;] got [&quot;test2-0-test2-0&quot;, &quot;atest2-0-atest2-6&quot;, &quot;b-0-b-1&quot;])
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/input-events/input-events-get-target-ranges-forwarddelete.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 92 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] Delete at &quot;&lt;p&gt;a[]&lt;span&gt;b&lt;/span&gt;c&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;a\\&quot;, 1) - (&lt;p&gt;, 2)&quot; but got &quot;(#text \\&quot;b\\&quot;, 0) - (#text \\&quot;b\\&quot;, 1)&quot;
  [FAIL] Delete at &quot;&lt;p&gt;a&lt;span&gt;[]b&lt;/span&gt;c&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(&lt;p&gt;, 1) - (&lt;p&gt;, 2)&quot; but got &quot;(#text \\&quot;b\\&quot;, 0) - (#text \\&quot;b\\&quot;, 1)&quot;
  [FAIL] Delete at &quot;&lt;p&gt;ab[]c &lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;ab\\&quot;, 2) - (#text \\&quot;ab\\&quot;, 4)&quot; but got &quot;(#text \\&quot;ab\\&quot;, 2) - (#text \\&quot;ab\\&quot;, 3)&quot;
  [FAIL] Delete at &quot;&lt;p&gt;abc[]&lt;/p&gt;&lt;p&gt;def&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 3) - (&lt;p&gt;, 0)&quot;
  [FAIL] Delete at &quot;&lt;p&gt;abc[]   &lt;/p&gt;&lt;p&gt;   def&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  [FAIL] Delete at &quot;&lt;p&gt;abc []  &lt;/p&gt;&lt;p&gt;   def&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  [FAIL] Delete at &quot;&lt;p&gt;abc  [] &lt;/p&gt;&lt;p&gt;   def&lt;/p&gt;&quot;</pre>

  </details>
- `external/wpt/input-events/input-events-typing.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] It triggers beforeinput and input events on typing DELETE with no pre-existing content
    assert_equals: expected 2 but got 1
  [FAIL] It triggers beforeinput and input events on typing BACK_SPACE with no pre-existing content
    assert_equals: expected 2 but got 1
  [FAIL] InputEvents have correct data/order when typing on textarea and contenteditable
    assert_equals: expected &quot;plain-keydown-B&quot; but got &quot;plain-keydown-b&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Backspace,ol`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: TIMEOUT CRASH FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-element-and-another-list.tentative.html?Backspace`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-during-and-after-dispatch.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check consistency of getTargetRanges() result between during propagation and after propagation
    assert_equals: getTargetRanges() of beforeinput event should keep returning the same array of ranges even after its propagation expected &quot;[{(#text \\&quot;ac\\&quot;, 1) - (#text \\&quot;ac\\&quot;, 2)},]&quot; but got &quot;[]&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Backspace,ul`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: TIMEOUT CRASH FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-elements.tentative.html?Backspace`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Delete,ol`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: TIMEOUT CRASH FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-non-collapsed-selection.tentative.html?TypingA`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-element-and-another-list.tentative.html?Delete`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-non-collapsed-selection.tentative.html?Delete`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-backspace.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 91 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] Backspace at &quot;&lt;p&gt;a&lt;span&gt;b&lt;/span&gt;[]c&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(&lt;p&gt;, 1) - (#text \\&quot;c\\&quot;, 0)&quot; but got &quot;(#text \\&quot;b\\&quot;, 0) - (#text \\&quot;b\\&quot;, 1)&quot;
  [FAIL] Backspace at &quot;&lt;p&gt;a&lt;span&gt;b[]&lt;/span&gt;c&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(&lt;p&gt;, 1) - (&lt;p&gt;, 2)&quot; but got &quot;(#text \\&quot;b\\&quot;, 0) - (#text \\&quot;b\\&quot;, 1)&quot;
  [FAIL] Backspace at &quot;&lt;p&gt; a[]bc&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;bc\\&quot;, 0) - (#text \\&quot;bc\\&quot;, 2)&quot; but got &quot;(#text \\&quot;bc\\&quot;, 1) - (#text \\&quot;bc\\&quot;, 2)&quot;
  [FAIL] Backspace at &quot;&lt;p&gt;abc&lt;/p&gt;&lt;p&gt;[]def&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 3) - (&lt;p&gt;, 0)&quot;
  [FAIL] Backspace at &quot;&lt;p&gt;abc   &lt;/p&gt;&lt;p&gt;   []def&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  [FAIL] Backspace at &quot;&lt;p&gt;abc   &lt;/p&gt;&lt;p&gt;  [] def&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  [FAIL] Backspace at &quot;&lt;p&gt;abc   &lt;/p&gt;&lt;p&gt; []  def&lt;/p&gt;&quot;</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-elements.tentative.html?Delete`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Delete,ul`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: TIMEOUT CRASH FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-non-collapsed-selection.tentative.html?Backspace`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `wpt_internal/linked-form-controls/manual/autofill-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/linked-form-controls/manual/user-setting-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/linked-form-controls/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/linked-form-controls/manual/input-methods-and-drop-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>110 passed</summary>

- `wpt_internal/linked-form-controls/idl.html`
- `wpt_internal/linked-form-controls/link-groups.html`
- `wpt_internal/linked-form-controls/typing.html`
- `wpt_internal/linked-form-controls/examples.https.html`
- `wpt_internal/linked-form-controls/select.html`
- `wpt_internal/linked-form-controls/edge-cases.html`
- `wpt_internal/linked-form-controls/form-submission.html`
- `wpt_internal/linked-form-controls/keyboard-navigation.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html` (TIMEOUT (alone: PASS))
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/textfieldselection/textarea-selection-while-parsing.xhtml`
- `external/wpt/html/semantics/forms/textfieldselection/selection-value-interactions.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-readonly-keyboard.tentative.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-not-application.html?default`
- `external/wpt/html/semantics/forms/textfieldselection/setRangeText-repaint-textarea.html`
- `external/wpt/html/semantics/forms/textfieldselection/textarea-setRangeText-utf16-code-unit-crash.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-set-value-after-focus.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-start-end-extra.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-after-content-change.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-not-application-textarea.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection.html`
- `external/wpt/html/semantics/forms/textfieldselection/setRangeText-repaint-input.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-preserved-after-text-password-type-change.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-not-application.html?week,month`
- `external/wpt/html/semantics/forms/textfieldselection/textfieldselection-setRangeText.html`
- `external/wpt/html/semantics/forms/textfieldselection/defaultSelection.html`
- `external/wpt/html/semantics/forms/textfieldselection/select-event.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-start-end.html`
- `external/wpt/html/semantics/forms/textfieldselection/setSelectionRange.html`
- `external/wpt/html/semantics/forms/textfieldselection/textfieldselection-setSelectionRange.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-submission-with-base-url.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-reflection.html`
- `external/wpt/html/semantics/forms/the-form-element/form-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-form-element/form-indexed-element-shadow.html`
- `external/wpt/html/semantics/forms/the-form-element/form-controls-id-removal-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-requestsubmit.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-sameobject.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action.html`
- `external/wpt/html/semantics/forms/the-form-element/form-length.html`
- `external/wpt/html/semantics/forms/the-form-element/form-indexed-element.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-in-inactive-document-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-submission.html`
- `external/wpt/html/semantics/forms/the-form-element/form-autocomplete.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-interfaces-01.html`
- `external/wpt/html/semantics/forms/the-form-element/form-indexed-property-names.html`
- `external/wpt/html/semantics/forms/the-form-element/form-nameditem.html`
- `external/wpt/html/semantics/forms/the-form-element/form-attribute-form-owner.html`
- `external/wpt/html/semantics/forms/the-form-element/form-check-validity-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-nameditem-01.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-filter.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-form-owner.html`
- `external/wpt/html/semantics/forms/the-form-element/form-controls-nested-id-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-nameditem-02.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-reflection-with-base-url.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-matches.html`
- `external/wpt/input-events/textarea-insertfrompaste-type-inputevent-data.html`
- `external/wpt/input-events/input-events-spin-button-click-on-number-input-delete-document.html`
- `external/wpt/input-events/input-events-arrow-key-on-number-input-delete-document.html`
- `external/wpt/input-events/select-event-drag-remove.html`
- `external/wpt/input-events/contenteditable-insertfrompaste-type-inputevent-data.html`
- `external/wpt/input-events/input-events-arrow-key-on-number-input-prevent-default.html`
- `external/wpt/input-events/input-events-get-target-ranges-deleting-range-across-editing-host-boundaries.tentative.html`
- `external/wpt/input-events/input-events-spin-button-click-on-number-input.html`
- `external/wpt/input-events/textarea-insertfrompaste-type-inputevent-data-withnewline-atstart.html`
- `external/wpt/input-events/idlharness.window.html`
- `external/wpt/input-events/textarea-insertfrompaste-type-inputevent-data-withnewline-atend.html`
- `external/wpt/input-events/input-events-spin-button-click-on-number-input-prevent-default.html`
- `external/wpt/input-events/input-events-arrow-key-on-number-input.html`
- `external/wpt/input-events/table-selection-crash.html`
- `external/wpt/input-events/input-events-get-target-ranges-shadow-dom.html`
- `external/wpt/input-events/input-events-delete-selection.html`
- `external/wpt/input-events/input-events-range-exceptions.tentative.html`
- `external/wpt/input-events/input-events-exec-command.html`

</details>

### Regressions: Passed

118 tests ran as expected, 2 didn't: 2 of them also fail without the feature.

Ran 2026-12-25 05:21 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

120 tests: 103 passed, 15 expected failures, 2 known failures.

#### Didn't pass or didn't run

- `external/wpt/input-events/input-events-cut-paste.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Event order and data on textarea.
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] Event order and dataTransfer on contenteditable.
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] preventDefault() should prevent DOM modification but allow clipboard updates.
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Actions other than deletion should have current selection as target ranges.
    assert_array_equals: Expected: test2-5-test2-5,test2a-0-test2a-6,b-0-b-1; Actual: test2-0-test2-0,atest2-0-atest2-6,b-0-b-1. expected property 0 to be &quot;test2-5-test2-5&quot; but got &quot;test2-0-test2-0&quot; (expected array [&quot;test2-5-test2-5&quot;, &quot;test2a-0-test2a-6&quot;, &quot;b-0-b-1&quot;] got [&quot;test2-0-test2-0&quot;, &quot;atest2-0-atest2-6&quot;, &quot;b-0-b-1&quot;])
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Delete,ol`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-element-and-another-list.tentative.html?Backspace`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-during-and-after-dispatch.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check consistency of getTargetRanges() result between during propagation and after propagation
    assert_equals: getTargetRanges() of beforeinput event should keep returning the same array of ranges even after its propagation expected &quot;[{(#text \\&quot;ac\\&quot;, 1) - (#text \\&quot;ac\\&quot;, 2)},]&quot; but got &quot;[]&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-non-collapsed-selection.tentative.html?TypingA`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Backspace,ol`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH FAIL TIMEOUT.
- `external/wpt/input-events/input-events-typing.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] It triggers beforeinput and input events on typing DELETE with no pre-existing content
    assert_equals: expected 2 but got 1
  [FAIL] It triggers beforeinput and input events on typing BACK_SPACE with no pre-existing content
    assert_equals: expected 2 but got 1
  [FAIL] InputEvents have correct data/order when typing on textarea and contenteditable
    assert_equals: expected &quot;plain-keydown-B&quot; but got &quot;plain-keydown-b&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-backspace.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 91 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] Backspace at &quot;&lt;p&gt;a&lt;span&gt;b&lt;/span&gt;[]c&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(&lt;p&gt;, 1) - (#text \\&quot;c\\&quot;, 0)&quot; but got &quot;(#text \\&quot;b\\&quot;, 0) - (#text \\&quot;b\\&quot;, 1)&quot;
  [FAIL] Backspace at &quot;&lt;p&gt;a&lt;span&gt;b[]&lt;/span&gt;c&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(&lt;p&gt;, 1) - (&lt;p&gt;, 2)&quot; but got &quot;(#text \\&quot;b\\&quot;, 0) - (#text \\&quot;b\\&quot;, 1)&quot;
  [FAIL] Backspace at &quot;&lt;p&gt; a[]bc&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;bc\\&quot;, 0) - (#text \\&quot;bc\\&quot;, 2)&quot; but got &quot;(#text \\&quot;bc\\&quot;, 1) - (#text \\&quot;bc\\&quot;, 2)&quot;
  [FAIL] Backspace at &quot;&lt;p&gt;abc&lt;/p&gt;&lt;p&gt;[]def&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 3) - (&lt;p&gt;, 0)&quot;
  [FAIL] Backspace at &quot;&lt;p&gt;abc   &lt;/p&gt;&lt;p&gt;   []def&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  [FAIL] Backspace at &quot;&lt;p&gt;abc   &lt;/p&gt;&lt;p&gt;  [] def&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  [FAIL] Backspace at &quot;&lt;p&gt;abc   &lt;/p&gt;&lt;p&gt; []  def&lt;/p&gt;&quot;</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-element-and-another-list.tentative.html?Delete`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Backspace,ul`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Delete,ul`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-elements.tentative.html?Delete`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-forwarddelete.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 92 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] Delete at &quot;&lt;p&gt;a[]&lt;span&gt;b&lt;/span&gt;c&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;a\\&quot;, 1) - (&lt;p&gt;, 2)&quot; but got &quot;(#text \\&quot;b\\&quot;, 0) - (#text \\&quot;b\\&quot;, 1)&quot;
  [FAIL] Delete at &quot;&lt;p&gt;a&lt;span&gt;[]b&lt;/span&gt;c&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(&lt;p&gt;, 1) - (&lt;p&gt;, 2)&quot; but got &quot;(#text \\&quot;b\\&quot;, 0) - (#text \\&quot;b\\&quot;, 1)&quot;
  [FAIL] Delete at &quot;&lt;p&gt;ab[]c &lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;ab\\&quot;, 2) - (#text \\&quot;ab\\&quot;, 4)&quot; but got &quot;(#text \\&quot;ab\\&quot;, 2) - (#text \\&quot;ab\\&quot;, 3)&quot;
  [FAIL] Delete at &quot;&lt;p&gt;abc[]&lt;/p&gt;&lt;p&gt;def&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 3) - (&lt;p&gt;, 0)&quot;
  [FAIL] Delete at &quot;&lt;p&gt;abc[]   &lt;/p&gt;&lt;p&gt;   def&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  [FAIL] Delete at &quot;&lt;p&gt;abc []  &lt;/p&gt;&lt;p&gt;   def&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  [FAIL] Delete at &quot;&lt;p&gt;abc  [] &lt;/p&gt;&lt;p&gt;   def&lt;/p&gt;&quot;</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-elements.tentative.html?Backspace`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-non-collapsed-selection.tentative.html?Delete`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-non-collapsed-selection.tentative.html?Backspace`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.

<details markdown="1"><summary>103 passed</summary>

- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/the-form-element/form-requestsubmit.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-nameditem-02.html`
- `external/wpt/html/semantics/forms/the-form-element/form-controls-nested-id-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-indexed-element.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-form-owner.html`
- `external/wpt/html/semantics/forms/the-form-element/form-indexed-property-names.html`
- `external/wpt/html/semantics/forms/the-form-element/form-check-validity-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action.html`
- `external/wpt/html/semantics/forms/the-form-element/form-controls-id-removal-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-form-element/form-attribute-form-owner.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-reflection.html`
- `external/wpt/html/semantics/forms/the-form-element/form-autocomplete.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-submission.html`
- `external/wpt/html/semantics/forms/the-form-element/form-nameditem.html`
- `external/wpt/html/semantics/forms/the-form-element/form-length.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-sameobject.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-interfaces-01.html`
- `external/wpt/html/semantics/forms/the-form-element/form-indexed-element-shadow.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-filter.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-matches.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-nameditem-01.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-submission-with-base-url.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-in-inactive-document-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-reflection-with-base-url.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection.html`
- `external/wpt/html/semantics/forms/textfieldselection/setRangeText-repaint-input.html`
- `external/wpt/html/semantics/forms/textfieldselection/setSelectionRange.html`
- `external/wpt/html/semantics/forms/textfieldselection/textfieldselection-setSelectionRange.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-start-end-extra.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-after-content-change.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-preserved-after-text-password-type-change.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-set-value-after-focus.html`
- `external/wpt/html/semantics/forms/textfieldselection/select-event.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-not-application-textarea.html`
- `external/wpt/html/semantics/forms/textfieldselection/textarea-selection-while-parsing.xhtml`
- `external/wpt/html/semantics/forms/textfieldselection/selection-not-application.html?week,month`
- `external/wpt/html/semantics/forms/textfieldselection/defaultSelection.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-start-end.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-not-application.html?default`
- `external/wpt/html/semantics/forms/textfieldselection/selection-readonly-keyboard.tentative.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-value-interactions.html`
- `external/wpt/html/semantics/forms/textfieldselection/textarea-setRangeText-utf16-code-unit-crash.html`
- `external/wpt/html/semantics/forms/textfieldselection/setRangeText-repaint-textarea.html`
- `external/wpt/html/semantics/forms/textfieldselection/textfieldselection-setRangeText.html`
- `external/wpt/input-events/input-events-arrow-key-on-number-input.html`
- `external/wpt/input-events/contenteditable-insertfrompaste-type-inputevent-data.html`
- `external/wpt/input-events/textarea-insertfrompaste-type-inputevent-data-withnewline-atend.html`
- `external/wpt/input-events/input-events-arrow-key-on-number-input-delete-document.html`
- `external/wpt/input-events/select-event-drag-remove.html`
- `external/wpt/input-events/textarea-insertfrompaste-type-inputevent-data-withnewline-atstart.html`
- `external/wpt/input-events/input-events-spin-button-click-on-number-input-delete-document.html`
- `external/wpt/input-events/input-events-spin-button-click-on-number-input-prevent-default.html`
- `external/wpt/input-events/input-events-get-target-ranges-deleting-range-across-editing-host-boundaries.tentative.html`
- `external/wpt/input-events/input-events-spin-button-click-on-number-input.html`
- `external/wpt/input-events/table-selection-crash.html`
- `external/wpt/input-events/input-events-delete-selection.html`
- `external/wpt/input-events/textarea-insertfrompaste-type-inputevent-data.html`
- `external/wpt/input-events/idlharness.window.html`
- `external/wpt/input-events/input-events-arrow-key-on-number-input-prevent-default.html`
- `external/wpt/input-events/input-events-get-target-ranges-shadow-dom.html`
- `external/wpt/input-events/input-events-range-exceptions.tentative.html`
- `external/wpt/input-events/input-events-exec-command.html`

</details>

### Security review: Passed

- No new parsing of untrusted input beyond comparing the link attribute string.
- Distribution uses WTF String substr with lengths clamped to the string sizes and maxlength checked for negative values; no raw buffers or integer overflow (lengths are bounded by maxlength and string lengths).
- Posted tasks hold controls with WrapPersistent and re-check isConnected and linkage before changing anything, so removal mid-operation can't leave dangling pointers.
- Focus only moves within one tree and form owner, in response to the user's own editing, and never across documents or shadow roots.
- No IPC, no cross-origin access.
- Script can run during the posted tasks (focus, input and change events), not during style or layout.

Ran 2026-12-25 05:21 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Not passed**: 49/51 proposal tests; web_tests: 4 tests ran as expected, 2 didn't: New failures: wpt_internal/linked-form-controls/typing.html, wpt_internal/linked-form-controls/paste.https.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/linked-form-controls`.

Ran 2026-12-18 05:31 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.6 minutes.

11 tests: 8 passed, 3 failed.

### Didn't pass or didn't run

- `linked-form-controls/tests/keyboard-navigation.html`: **failed** (7/9 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  Delete at the end of a control deletes from the next one
  assert_array_equals: Delete at the end expected property 1 to be &quot;23&quot; but got &quot;123&quot; (expected array [&quot;555&quot;, &quot;23&quot;, &quot;office&quot;, 0, 0] got [&quot;555&quot;, &quot;123&quot;, &quot;area&quot;, 3, 3])
  FAIL  word deletion crosses from one control to the next
  assert_array_equals: word Backspace at the start expected property 0 to be &quot;&quot; but got &quot;555&quot; (expected array [&quot;&quot;, &quot;123&quot;, &quot;area&quot;, 0, 0] got [&quot;555&quot;, &quot;123&quot;, &quot;office&quot;, 0, 0])</pre>

  </details>
- `wpt_internal/linked-form-controls/typing.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the typing rows of the spec&#39;s distribution example
    assert_array_equals: type 555: focus expected property 0 to be &quot;office&quot; but got &quot;area&quot; (expected array [&quot;office&quot;, 0, 0] got [&quot;area&quot;, 3, 3])
  [FAIL] advancing focus selects the next control&#39;s contents
    assert_array_equals: expected property 0 to be &quot;office&quot; but got &quot;area&quot; (expected array [&quot;office&quot;, 0, 2] got [&quot;area&quot;, 3, 3])
  [FAIL] typing a whole value fills each control in turn
    assert_array_equals: values expected property 1 to be &quot;123&quot; but got &quot;&quot; (expected array [&quot;555&quot;, &quot;123&quot;, &quot;4567&quot;] got [&quot;555&quot;, &quot;&quot;, &quot;&quot;])
  [FAIL] disabled, read-only, and hidden controls are skipped
    assert_array_equals: values expected property 5 to be &quot;2&quot; but got &quot;&quot; (expected array [&quot;1&quot;, &quot;&quot;, &quot;&quot;, &quot;&quot;, &quot;&quot;, &quot;2&quot;] got [&quot;1&quot;, &quot;&quot;, &quot;&quot;, &quot;&quot;, &quot;&quot;, &quot;&quot;])
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/linked-form-controls/paste.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the pasting rows of the spec&#39;s distribution example
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] a paste into a numeric group keeps only the digits
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] a paste into a numeric group is filtered even when it fits, and can leave nothing
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] beforeinput carries the text as it was pasted
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] digits of other scripts are kept
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] a group is numeric only when every text control in it has inputmode=&quot;numeric&quot;
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;
  [FAIL] a paste into a group that is not numeric keeps every character
    promise_test: Unhandled rejection with value: object &quot;NotAllowedError: Failed to execute &#39;writeText&#39; on &#39;Clipboard&#39;: Write permission denied.&quot;</pre>

  </details>

<details markdown="1"><summary>8 passed</summary>

- `linked-form-controls/tests/form-submission.html` (12/12 subtests)
- `linked-form-controls/tests/idl.html` (5/5 subtests)
- `linked-form-controls/tests/paste.https.html` (15/15 subtests)
- `linked-form-controls/tests/typing.html` (10/10 subtests)
- `wpt_internal/linked-form-controls/form-submission.html`
- `wpt_internal/linked-form-controls/idl.html`
- `wpt_internal/linked-form-controls/edge-cases.html`
- `wpt_internal/linked-form-controls/keyboard-navigation.html`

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

- No new parsing of untrusted input beyond comparing the link attribute string.
- Distribution uses WTF String substr with lengths clamped to the string sizes and maxlength checked for negative values; no raw buffers or integer overflow (lengths are bounded by maxlength and string lengths).
- Posted tasks hold controls with WrapPersistent and re-check isConnected and linkage before changing anything, so removal mid-operation can't leave dangling pointers.
- Focus only moves within one tree and form owner, in response to the user's own editing, and never across documents or shadow roots.
- No IPC, no cross-origin access.
- Script can run during the posted tasks (focus, input and change events), not during style or layout.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
