# The `clearable` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 259/259 proposal tests; web_tests: 23 tests ran as expected, 1 didn't:

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/clearable-attribute`.

Ran 2027-01-01 23:28 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 1.1 minutes.

50 tests: 45 passed, 5 skipped.

### Didn't pass or didn't run

- `wpt_internal/clearable-attribute/manual/interaction-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/clearable-attribute/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/clearable-attribute/manual/rendering-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/clearable-attribute/manual/add-files-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/clearable-attribute/keyboard.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).

<details markdown="1"><summary>45 passed</summary>

- `clearable-attribute/tests/accessibility.html` (4/4 subtests)
- `clearable-attribute/tests/clear.html` (20/20 subtests)
- `clearable-attribute/tests/clearable-pseudo.html` (22/22 subtests)
- `clearable-attribute/tests/click-hides-button.html` (5/5 subtests)
- `clearable-attribute/tests/events.html` (42/42 subtests)
- `clearable-attribute/tests/examples.html` (6/6 subtests)
- `clearable-attribute/tests/file-list.html` (13/13 subtests)
- `clearable-attribute/tests/file.html` (10/10 subtests)
- `clearable-attribute/tests/files.html` (17/17 subtests)
- `clearable-attribute/tests/idl.html` (13/13 subtests)
- `clearable-attribute/tests/keyboard.html` (8/10 subtests)
- `clearable-attribute/tests/pointer.html` (14/14 subtests)
- `clearable-attribute/tests/select.html` (24/24 subtests)
- `clearable-attribute/tests/slot.html` (8/8 subtests)
- `clearable-attribute/tests/styling.html` (8/8 subtests)
- `clearable-attribute/tests/textarea.html` (9/9 subtests)
- `clearable-attribute/tests/types.html` (31/31 subtests)
- `clearable-attribute/tests/reftests/clear-icon-color.html` (1/1 subtests)
- `clearable-attribute/tests/reftests/clear-icon-hidden.html` (1/1 subtests)
- `clearable-attribute/tests/reftests/clear-icon-select.html` (1/1 subtests)
- `clearable-attribute/tests/reftests/clear-icon.html` (1/1 subtests)
- `clearable-attribute/tests/reftests/slot.html` (1/1 subtests)
- `wpt_internal/clearable-attribute/reftests/clear-icon-select.html`
- `wpt_internal/clearable-attribute/reftests/clear-icon-hidden.html`
- `wpt_internal/clearable-attribute/reftests/clear-icon-color.html`
- `wpt_internal/clearable-attribute/reftests/slot.html`
- `wpt_internal/clearable-attribute/reftests/clear-icon.html`
- `wpt_internal/clearable-attribute/examples.html`
- `wpt_internal/clearable-attribute/select.html`
- `wpt_internal/clearable-attribute/styling.html`
- `wpt_internal/clearable-attribute/file.html`
- `wpt_internal/clearable-attribute/accessibility.html`
- `wpt_internal/clearable-attribute/files.html`
- `wpt_internal/clearable-attribute/clear.html`
- `wpt_internal/clearable-attribute/click-hides-button.html`
- `wpt_internal/clearable-attribute/textarea.html`
- `wpt_internal/clearable-attribute/file-list.html`
- `wpt_internal/clearable-attribute/events.html`
- `wpt_internal/clearable-attribute/file-selector-button.html`
- `wpt_internal/clearable-attribute/types.html`
- `wpt_internal/clearable-attribute/slot.html`
- `wpt_internal/clearable-attribute/clearable-pseudo.html`
- `wpt_internal/clearable-attribute/pointer.html`
- `wpt_internal/clearable-attribute/edge-cases.html`
- `wpt_internal/clearable-attribute/idl.html`

</details>

## Memory safety

**Passed**: 557 tests ran as expected (540 passed, 17 didn't), 7 didn't: 6 of them also fail without the feature.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2027-01-01 23:28 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 35.5 minutes.

574 tests: 540 passed, 11 skipped, 17 expected failures, 6 known failures.

### Didn't pass or didn't run

- `external/wpt/input-events/input-events-get-target-ranges.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Actions other than deletion should have current selection as target ranges.
  +  assert_array_equals: Expected: test2-5-test2-5,test2a-0-test2a-6,b-0-b-1; Actual: test2-0-test2-0,atest2-0-atest2-6,b-0-b-1. expected property 0 to be &quot;test2-5-test2-5&quot; but got &quot;test2-0-test2-0&quot; (expected array [&quot;test2-5-test2-5&quot;, &quot;test2a-0-test2a-6&quot;, &quot;b-0-b-1&quot;] got [&quot;test2-0-test2-0&quot;, &quot;atest2-0-atest2-6&quot;, &quot;b-0-b-1&quot;])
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
- `external/wpt/html/semantics/forms/the-input-element/selection-pointer.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Selecting texts across &lt;input type=image&gt; should not cancel selection
  +  promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  +Harness: the test ran to completion.</pre>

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
- `external/wpt/input-events/input-events-cut-paste.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Event order and data on textarea.
  +  promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  +[FAIL] Event order and dataTransfer on contenteditable.
  +  promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  +[FAIL] preventDefault() should prevent DOM modification but allow clipboard updates.
  +  promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-backspace.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +Found 90 FAIL, 0 TIMEOUT, 0 NOTRUN.
  +[FAIL] Backspace at &quot;&lt;p&gt;a&lt;span&gt;b&lt;/span&gt;[]c&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(&lt;p&gt;, 1) - (#text \\&quot;c\\&quot;, 0)&quot; but got &quot;(#text \\&quot;b\\&quot;, 0) - (#text \\&quot;b\\&quot;, 1)&quot;
  +[FAIL] Backspace at &quot;&lt;p&gt;a&lt;span&gt;b[]&lt;/span&gt;c&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(&lt;p&gt;, 1) - (&lt;p&gt;, 2)&quot; but got &quot;(#text \\&quot;b\\&quot;, 0) - (#text \\&quot;b\\&quot;, 1)&quot;
  +[FAIL] Backspace at &quot;&lt;p&gt; a[]bc&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;bc\\&quot;, 0) - (#text \\&quot;bc\\&quot;, 2)&quot; but got &quot;(#text \\&quot;bc\\&quot;, 1) - (#text \\&quot;bc\\&quot;, 2)&quot;
  +[FAIL] Backspace at &quot;&lt;p&gt;abc&lt;/p&gt;&lt;p&gt;[]def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 3) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Backspace at &quot;&lt;p&gt;abc   &lt;/p&gt;&lt;p&gt;   []def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Backspace at &quot;&lt;p&gt;abc   &lt;/p&gt;&lt;p&gt;  [] def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Backspace at &quot;&lt;p&gt;abc   &lt;/p&gt;&lt;p&gt; []  def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Backspace at &quot;&lt;p&gt;abc   &lt;/p&gt;&lt;p&gt;[]   def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Backspace at &quot;&lt;p&gt;abc&lt;/p&gt;&lt;p&gt;&lt;b&gt;[]def&lt;/b&gt;&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abc\\&quot;, 3) - (#text \\&quot;def\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abc\\&quot;, 3) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Backspace at &quot;&lt;p&gt;&lt;b&gt;abc&lt;/b&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;[]def&lt;/b&gt;&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abc\\&quot;, 3) - (#text \\&quot;def\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abc\\&quot;, 3) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Backspace at &quot;&lt;p&gt;&lt;i&gt;abc&lt;/i&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;[]def&lt;/b&gt;&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abc\\&quot;, 3) - (#text \\&quot;def\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abc\\&quot;, 3) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Backspace at &quot;&lt;pre&gt;abc   &lt;/pre&gt;&lt;p&gt;   []def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abc   def\\&quot;, 6) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abc   def\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Backspace at &quot;&lt;pre&gt;abc   &lt;/pre&gt;&lt;p&gt;   []def   &lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abc   def\\&quot;, 6) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abc   def\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Backspace at &quot;&lt;p&gt;abc   &lt;/p&gt;&lt;pre&gt;[]   def&lt;/pre&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abc&#160; &#160;def\\&quot;, 6) - (#text \\&quot;\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abc&#160; &#160;def\\&quot;, 6) - (&lt;pre&gt;, 0)&quot;
  +[FAIL] Backspace at &quot;&lt;p style=&quot;white-space:pre-line&quot;&gt;abc \\n[]def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;abcdef\\&quot;, 5)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 4) - (#text \\&quot;abcdef\\&quot;, 5)&quot;
  +[FAIL] Backspace at &quot;&lt;p style=&quot;white-space:pre-line&quot;&gt;abc\\n []def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;abcdef\\&quot;, 5)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;abcdef\\&quot;, 4)&quot;
  +[FAIL] Backspace at &quot;&lt;p style=&quot;white-space:pre-line&quot;&gt;abc \\n []def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;abcdef\\&quot;, 6)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 4) - (#text \\&quot;abcdef\\&quot;, 5)&quot;
  +[FAIL] Backspace at &quot;&lt;p style=&quot;white-space:pre-line&quot;&gt;abc \\n \\n []def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abc \\ndef\\&quot;, 5) - (#text \\&quot;abc \\ndef\\&quot;, 8)&quot; but got &quot;(#text \\&quot;abc \\ndef\\&quot;, 6) - (#text \\&quot;abc \\ndef\\&quot;, 7)&quot;
  +[FAIL] Backspace at &quot;&lt;p&gt;abc&lt;br&gt;&lt;/p&gt;&lt;p&gt;[]def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(&lt;p&gt;, 1) - (#text \\&quot;\\&quot;, 0)&quot; but got &quot;(&lt;p&gt;, 1) - (&lt;p&gt;, 0)&quot;
  ... and 143 more lines</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-element-and-another-list.tentative.html?Backspace`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-element-and-another-list.tentative.html?Delete`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Delete,ol`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-forwarddelete.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +Found 92 FAIL, 0 TIMEOUT, 0 NOTRUN.
  +[FAIL] Delete at &quot;&lt;p&gt;a[]&lt;span&gt;b&lt;/span&gt;c&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;a\\&quot;, 1) - (&lt;p&gt;, 2)&quot; but got &quot;(#text \\&quot;b\\&quot;, 0) - (#text \\&quot;b\\&quot;, 1)&quot;
  +[FAIL] Delete at &quot;&lt;p&gt;a&lt;span&gt;[]b&lt;/span&gt;c&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(&lt;p&gt;, 1) - (&lt;p&gt;, 2)&quot; but got &quot;(#text \\&quot;b\\&quot;, 0) - (#text \\&quot;b\\&quot;, 1)&quot;
  +[FAIL] Delete at &quot;&lt;p&gt;ab[]c &lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;ab\\&quot;, 2) - (#text \\&quot;ab\\&quot;, 4)&quot; but got &quot;(#text \\&quot;ab\\&quot;, 2) - (#text \\&quot;ab\\&quot;, 3)&quot;
  +[FAIL] Delete at &quot;&lt;p&gt;abc[]&lt;/p&gt;&lt;p&gt;def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 3) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Delete at &quot;&lt;p&gt;abc[]   &lt;/p&gt;&lt;p&gt;   def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Delete at &quot;&lt;p&gt;abc []  &lt;/p&gt;&lt;p&gt;   def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Delete at &quot;&lt;p&gt;abc  [] &lt;/p&gt;&lt;p&gt;   def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Delete at &quot;&lt;p&gt;abc   []&lt;/p&gt;&lt;p&gt;   def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Delete at &quot;&lt;p&gt;abc[]&lt;/p&gt;&lt;p&gt;&lt;b&gt;def&lt;/b&gt;&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abc\\&quot;, 3) - (#text \\&quot;def\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abc\\&quot;, 3) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Delete at &quot;&lt;p&gt;&lt;b&gt;abc[]&lt;/b&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;def&lt;/b&gt;&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abc\\&quot;, 3) - (#text \\&quot;def\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abc\\&quot;, 3) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Delete at &quot;&lt;p&gt;&lt;i&gt;abc[]&lt;/i&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;def&lt;/b&gt;&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abc\\&quot;, 3) - (#text \\&quot;def\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abc\\&quot;, 3) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Delete at &quot;&lt;pre&gt;abc   []&lt;/pre&gt;&lt;p&gt;   def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abc   def\\&quot;, 6) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abc   def\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Delete at &quot;&lt;pre&gt;abc   []&lt;/pre&gt;&lt;p&gt;   def   &lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abc   def\\&quot;, 6) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abc   def\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Delete at &quot;&lt;p&gt;abc[]   &lt;/p&gt;&lt;pre&gt;   def&lt;/pre&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abc&#160; &#160;def\\&quot;, 3) - (#text \\&quot;\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abc&#160; &#160;def\\&quot;, 6) - (&lt;pre&gt;, 0)&quot;
  +[FAIL] Delete at &quot;&lt;p style=&quot;white-space:pre-line&quot;&gt;abc[]\\n def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;abcdef\\&quot;, 5)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;abcdef\\&quot;, 4)&quot;
  +[FAIL] Delete at &quot;&lt;p style=&quot;white-space:pre-line&quot;&gt;abc[] \\ndef&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;abcdef\\&quot;, 6)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 4) - (#text \\&quot;abcdef\\&quot;, 5)&quot;
  +[FAIL] Delete at &quot;&lt;p style=&quot;white-space:pre-line&quot;&gt;abc[] \\n def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;abcdef\\&quot;, 6)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 4) - (#text \\&quot;abcdef\\&quot;, 5)&quot;
  +[FAIL] Delete at &quot;&lt;p style=&quot;white-space:pre-line&quot;&gt;abc[] \\n \\n def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abc\\n def\\&quot;, 3) - (#text \\&quot;abc\\n def\\&quot;, 8)&quot; but got &quot;(#text \\&quot;abc\\n def\\&quot;, 4) - (#text \\&quot;abc\\n def\\&quot;, 5)&quot;
  +[FAIL] Delete at &quot;&lt;p&gt;abc[]&lt;br&gt;&lt;/p&gt;&lt;p&gt;def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 0)&quot; but got &quot;(&lt;p&gt;, 1) - (&lt;p&gt;, 0)&quot;
  ... and 147 more lines</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Delete,ul`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-during-and-after-dispatch.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check consistency of getTargetRanges() result between during propagation and after propagation
  +  assert_equals: getTargetRanges() of beforeinput event should keep returning the same array of ranges even after its propagation expected &quot;[{(#text \\&quot;ac\\&quot;, 1) - (#text \\&quot;ac\\&quot;, 2)},]&quot; but got &quot;[]&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-non-collapsed-selection.tentative.html?Delete`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-elements.tentative.html?Backspace`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/input-events/input-events-typing.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] It triggers beforeinput and input events on typing DELETE with no pre-existing content
  +  assert_equals: expected 2 but got 1
  +[FAIL] It triggers beforeinput and input events on typing BACK_SPACE with no pre-existing content
  +  assert_equals: expected 2 but got 1
  +[FAIL] InputEvents have correct data/order when typing on textarea and contenteditable
  +  assert_equals: expected &quot;plain-keydown-B&quot; but got &quot;plain-keydown-b&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `fast/forms/select/menulist-appearance-rtl.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7ecc02128630 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Backspace,ul`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-elements.tentative.html?Delete`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Backspace,ol`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-non-collapsed-selection.tentative.html?Backspace`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-02.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7eb40212cee0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/listbox-tap.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  -PASS getSelectedValues(select) is &quot;1,2,3&quot;
  -PASS getSelectedValues(select) is &quot;1,3&quot;
  -PASS getSelectedValues(select) is &quot;3&quot;
  -PASS getSelectedValues(select) is &quot;&quot;
  +FAIL getSelectedValues(select) should be 1,2,3. Was 1,2.
  +FAIL getSelectedValues(select) should be 1,3. Was 1.
  +FAIL getSelectedValues(select) should be 3. Was .
  +FAIL getSelectedValues(select) should be . Was 3.</pre>

  </details>
- `wpt_internal/clearable-attribute/keyboard.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).
- `wpt_internal/clearable-attribute/manual/interaction-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/clearable-attribute/manual/add-files-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/clearable-attribute/manual/rendering-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/file-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-placeholder-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/event-select-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/disabled-click-picker-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/input-events/input-events-get-target-ranges-non-collapsed-selection.tentative.html?TypingA`: **skipped**. Chromium's test expectations skip it on this platform.
- `wpt_internal/clearable-attribute/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-select-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>540 passed</summary>

- `external/wpt/html/semantics/forms/the-textarea-element/textarea-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-textarea-element/multiline-placeholder.html`
- `external/wpt/html/semantics/forms/the-textarea-element/change-to-empty-value.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-textLength.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-validity-valueMissing-inside-datalist.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-splittext-with-range-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/value-defaultValue-textContent.html`
- `external/wpt/html/semantics/forms/the-textarea-element/placeholder-white-space.tentative.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-selection-range-intersects-character-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/text-area-disconnected-firefox-bug-1933919-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-type.html`
- `external/wpt/html/semantics/forms/the-textarea-element/multiline-placeholder-crlf.html`
- `external/wpt/html/semantics/forms/the-textarea-element/multiline-placeholder-cr.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-newline-bidi.html`
- `external/wpt/html/semantics/forms/the-textarea-element/value-defaultValue-textContent-xhtml.xhtml`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-splittext-with-range-simple-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/wrap-reflect-1b.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-maxlength.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-validity-clone.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-text-overflow-ellipsis-scroll.html`
- `external/wpt/html/semantics/forms/the-textarea-element/wrap-reflect-1a.html`
- `external/wpt/html/semantics/forms/the-textarea-element/selection-after-whitespace-change.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-placeholder-lineheight.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-update-default-value-in-shadow-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-minlength.html`
- `external/wpt/html/semantics/forms/the-textarea-element/wrapping-transformation.window.html`
- `external/wpt/html/semantics/forms/the-textarea-element/cloning-steps.html`
- `external/wpt/html/semantics/forms/the-textarea-element/wrap-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-trailing-zeros.html`
- `external/wpt/html/semantics/forms/the-input-element/defaultValue-clobbering.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-remove-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/clone.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown.html`
- `external/wpt/html/semantics/forms/the-input-element/input-width.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-file-input-click-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/date-time-with-trusted-types.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/number.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-same-type.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validity.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password.html`
- `external/wpt/html/semantics/forms/the-input-element/time-focus-dynamic-value-change.html`
- `external/wpt/html/semantics/forms/the-input-element/image-click-form-data.html`
- `external/wpt/html/semantics/forms/the-input-element/password-delete-space.html`
- `external/wpt/html/semantics/forms/the-input-element/selection.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-cross-origin-iframe.html`
- `external/wpt/html/semantics/forms/the-input-element/range-2.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber.html`
- `external/wpt/html/semantics/forms/the-input-element/week.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/number-invalid-scientific-key-events.html`
- `external/wpt/html/semantics/forms/the-input-element/number-renders-even-if-invalid-typed.html`
- `external/wpt/html/semantics/forms/the-input-element/search_input.html`
- `external/wpt/html/semantics/forms/the-input-element/cloning-steps.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/radio-focused-and-scrolled-into-view.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/range-setattribute-value.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength-number.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/selection-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/image-width-height.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/email-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-double-activate-pseudo.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/range.html`
- `external/wpt/html/semantics/forms/the-input-element/button.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-value.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-checked.html`
- `external/wpt/html/semantics/forms/the-input-element/image01.html`
- `external/wpt/html/semantics/forms/the-input-element/number-does-not-render-if-invalid-value.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-add-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-untrusted-event.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-nonexistent.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-number-rtl-invalid-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-focusable-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-duplicate-id-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/invalid-datalist-options-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-touch-events-without-touches-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-reentrant-blur.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/default-type.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-01.html`
- `external/wpt/html/semantics/forms/the-input-element/email.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-dirty-flag.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password-when-parent-has-spellcheck-attr-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute_v_flag.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/radio.html`
- `external/wpt/html/semantics/forms/the-input-element/text.html`
- `external/wpt/html/semantics/forms/the-input-element/color.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-being-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/checked.xhtml`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-during-activation-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/time.html`
- `external/wpt/html/semantics/forms/the-input-element/range-drag-after-selection.html`
- `external/wpt/html/semantics/forms/the-input-element/input-importNode-to-detached-document-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-float.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/input-seconds-leading-zeroes.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-groupname-case.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/input-value-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/range-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-in-keypress-listener.html`
- `external/wpt/html/semantics/forms/the-input-element/range-restore-oninput-onchange-event.https.html`
- `external/wpt/html/semantics/forms/the-input-element/number-constraint-validation.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/change-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/date.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepup.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/input-labels.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-user-gesture.html`
- `external/wpt/html/semantics/forms/the-input-element/input-disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/input-list.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-prevented-default.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/auto-direction-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-defaultIndeterminate.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-02.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-realignment.html`
- `external/wpt/html/semantics/forms/the-input-element/telephone.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/radio-multiple-selected.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner-reset.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-input-cancel.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength.html`
- `external/wpt/html/semantics/forms/the-input-element/color.window.html`
- `external/wpt/html/semantics/forms/the-input-element/change-to-empty-value.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/valueMode.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update-no-value.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-03.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch.window.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-null.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-crlf.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-added-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-nan.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-file-to-text-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/time-datalist-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/large-step-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-value-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/input-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-disconnected-group-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/minlength.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/input-willvalidate.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-05.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-activation.window.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/reset.html`
- `external/wpt/html/semantics/forms/the-input-element/input-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/input-whitespace.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-button.html`
- `external/wpt/html/semantics/forms/the-input-element/input-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-submit.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/time-2.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/input-form-detach-style-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/hidden.html`
- `external/wpt/html/semantics/forms/the-input-element/file-input-reset-shared-file-list.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-disabled-readonly.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-first-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/number-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/required_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-does-not-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/number-lang-change.html`
- `external/wpt/html/semantics/forms/the-input-element/input-text-overflow-ellipsis-scroll.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-keyboard-navigation-order.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/range-remove-on-mousedown.html`
- `external/wpt/html/semantics/forms/the-input-element/files.html`
- `external/wpt/html/semantics/forms/the-input-element/dynamic-value-update.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-empty-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-04.html`
- `external/wpt/html/semantics/forms/the-input-element/url.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validationmessage.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/password.html`
- `external/wpt/html/semantics/forms/the-input-element/email-value-idn.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-cr.html`
- `external/wpt/html/semantics/forms/the-input-element/month.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden-charset-case-sensitive.html`
- `external/wpt/html/semantics/forms/the-input-element/color-attributes.window.html`
- `external/wpt/html/semantics/forms/the-input-element/date-readonly-keyboard.html`
- `external/wpt/html/semantics/forms/the-input-element/input-height.html`
- `external/wpt/html/semantics/forms/the-input-element/input-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-morphed.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-attempt-focus-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-text-to-file-to-text.html`
- `external/wpt/input-events/textarea-insertfrompaste-type-inputevent-data.html`
- `external/wpt/input-events/input-events-delete-selection.html`
- `external/wpt/input-events/textarea-insertfrompaste-type-inputevent-data-withnewline-atend.html`
- `external/wpt/input-events/contenteditable-insertfrompaste-type-inputevent-data.html`
- `external/wpt/input-events/input-events-exec-command.html`
- `external/wpt/input-events/table-selection-crash.html`
- `external/wpt/input-events/input-events-spin-button-click-on-number-input-prevent-default.html`
- `external/wpt/input-events/input-events-arrow-key-on-number-input-prevent-default.html`
- `external/wpt/input-events/select-event-drag-remove.html`
- `external/wpt/input-events/input-events-arrow-key-on-number-input.html`
- `external/wpt/input-events/input-events-get-target-ranges-deleting-range-across-editing-host-boundaries.tentative.html`
- `external/wpt/input-events/idlharness.window.html`
- `external/wpt/input-events/input-events-get-target-ranges-shadow-dom.html`
- `external/wpt/input-events/input-events-range-exceptions.tentative.html`
- `external/wpt/input-events/input-events-arrow-key-on-number-input-delete-document.html`
- `external/wpt/input-events/input-events-spin-button-click-on-number-input-delete-document.html`
- `external/wpt/input-events/input-events-spin-button-click-on-number-input.html`
- `external/wpt/input-events/textarea-insertfrompaste-type-inputevent-data-withnewline-atstart.html`
- `wpt_internal/clearable-attribute/reftests/clear-icon-select.html`
- `wpt_internal/clearable-attribute/reftests/clear-icon-hidden.html`
- `wpt_internal/clearable-attribute/reftests/clear-icon-color.html`
- `wpt_internal/clearable-attribute/reftests/clear-icon.html`
- `wpt_internal/clearable-attribute/reftests/slot.html`
- `wpt_internal/clearable-attribute/select.html`
- `wpt_internal/clearable-attribute/examples.html`
- `wpt_internal/clearable-attribute/click-hides-button.html`
- `wpt_internal/clearable-attribute/accessibility.html`
- `wpt_internal/clearable-attribute/clearable-pseudo.html`
- `wpt_internal/clearable-attribute/edge-cases.html`
- `wpt_internal/clearable-attribute/styling.html`
- `wpt_internal/clearable-attribute/file.html`
- `wpt_internal/clearable-attribute/events.html`
- `wpt_internal/clearable-attribute/types.html`
- `wpt_internal/clearable-attribute/files.html`
- `wpt_internal/clearable-attribute/file-list.html`
- `wpt_internal/clearable-attribute/clear.html`
- `wpt_internal/clearable-attribute/slot.html`
- `wpt_internal/clearable-attribute/pointer.html`
- `wpt_internal/clearable-attribute/idl.html`
- `wpt_internal/clearable-attribute/textarea.html`
- `wpt_internal/clearable-attribute/file-selector-button.html`
- `fast/forms/select/customizable-select/allowed-select-descendants-console-message.html`
- `fast/forms/select/customizable-select/nested-select-console-message.html`
- `fast/forms/select/customizable-select/button-or-datalist-in-select-usecounter.html`
- `fast/forms/select/customizable-select/appearance-base-select-usecounter.html`
- `fast/forms/select/customizable-select/input-in-select-usecounter.html`
- `fast/forms/select/customizable-select/new-structure-in-appearance-auto.html`
- `fast/forms/select/option-mouseevents.html`
- `fast/forms/select/select-state-restore.html`
- `fast/forms/select/HTMLOptionElement_selected.html`
- `fast/forms/select/appearance-menulist-crash.html`
- `fast/forms/select/003.html`
- `fast/forms/select/menulist-submit-without-selection.html`
- `fast/forms/select/select-option-accesskey-crash.html`
- `fast/forms/select/menulist-popup-type-ahead-style-change.html`
- `fast/forms/select/option-strip-unicode-spaces.html`
- `fast/forms/select/menulist-no-renderer-onmousedown.html`
- `fast/forms/select/select-live-pseudo-selectors.html`
- `fast/forms/select/select-popup-pagekeys.html`
- `fast/forms/select/option-relayout-modified-text.html`
- `fast/forms/select/select-set-length.html`
- `fast/forms/select/select-multiple-elements-with-mouse-drag-with-options-less-than-size.html`
- `fast/forms/select/selected-index-value.html`
- `fast/forms/select/intrinsic-min-width-applies-with-fixed-width.html`
- `fast/forms/select/menulist-popup-outside-viewport.html`
- `fast/forms/select/select-align.html`
- `fast/forms/select/menulist-no-overflow.html`
- `fast/forms/select/menulist-emptify-option.html`
- `fast/forms/select/menulist-narrow-width.html`
- `fast/forms/select/select-autofill-popover-preview.html`
- `fast/forms/select/listbox-drag-in-non-multiple.html`
- `fast/forms/select/select-selectedIndex-noAnchorIndex-crash.html`
- `fast/forms/select/select-max-length.html`
- `fast/forms/select/listbox-clip.html`
- `fast/forms/select/option-dirtiness.html`
- `fast/forms/select/listbox-hit-test-zoomed.html`
- `fast/forms/select/multiselect-in-listbox-via-keyboard.html`
- `fast/forms/select/select-writing-direction-natural.html`
- `fast/forms/select/length-not-overridden.html`
- `fast/forms/select/select-out-of-bounds-index.html`
- `fast/forms/select/listbox-typeahead-cyrillic.html`
- `fast/forms/select/select-type-ahead-non-latin.html`
- `fast/forms/select/option-prototype.html`
- `fast/forms/select/select-clientheight-large-size.html`
- `fast/forms/select/select-multiple-rtl.html`
- `fast/forms/select/click-size-zero-no-crash.html`
- `fast/forms/select/listbox-typeahead-scroll.html`
- `fast/forms/select/listbox-nooverlay-scrollbar.html`
- `fast/forms/select/menulist-separator-painting.html`
- `fast/forms/select/listbox-focusable-items.html`
- `fast/forms/select/option-defaultselected.html`
- `fast/forms/select/option-display-none-computed-style.html`
- `fast/forms/select/option-strip-whitespace.html`
- `fast/forms/select/options-collection-set-string-length.html`
- `fast/forms/select/select-popup-close-no-crash.html`
- `fast/forms/select/select-change-type-on-focus.html`
- `fast/forms/select/select-baseline.html`
- `fast/forms/select/select-visual-hebrew.html`
- `fast/forms/select/select-validation-assertion.html`
- `fast/forms/select/select-change-type-on-mousedown-focus.html`
- `fast/forms/select/listbox-typeahead-greek.html`
- `fast/forms/select/select-background-none.html`
- `fast/forms/select/menulist-popup-item-style.html`
- `fast/forms/select/select-double-onchange.html`
- `fast/forms/select/hidden-listbox.html`
- `fast/forms/select/listbox-drag-in-from-outside.html`
- `fast/forms/select/options-collection-detached.html`
- `fast/forms/select/option-innertext.html`
- `fast/forms/select/select-clientheight-with-multiple-attr.html`
- `fast/forms/select/option-value-trim-html-spaces.html`
- `fast/forms/select/select-generated-content.html`
- `fast/forms/select/004.html`
- `fast/forms/select/select-value-null.html`
- `fast/forms/select/menulist-popup-crash.html`
- `fast/forms/select/select-script-onchange.html`
- `fast/forms/select/selected-index-assert.html`
- `fast/forms/select/menulist-clip.html`
- `fast/forms/select/select-add.html`
- `fast/forms/select/select-set-length-optgroup.html`
- `fast/forms/select/select-change-popup-to-listbox.html`
- `fast/forms/select/disabled-select-change-index.html`
- `fast/forms/select/listbox-line-height.html`
- `fast/forms/select/listbox-clear-restore.html`
- `fast/forms/select/listbox-disabled-no-autoscroll.html`
- `fast/forms/select/select-list-box-with-height.html`
- `fast/forms/select/options-indexed-properties.html`
- `fast/forms/select/remove-element-from-within-focus-handler-crash.html`
- `fast/forms/select/select-user-valid.html`
- `fast/forms/select/select-change-popup-to-listbox-roundtrip.html`
- `fast/forms/select/select-overflow-scroll-inherited.html`
- `fast/forms/select/select-element-item-argument.html`
- `fast/forms/select/select-listbox-multiple-no-focusring.html`
- `fast/forms/select/menulist-type-ahead-find-original-item.html`
- `fast/forms/select/select-width-font-change.html`
- `fast/forms/select/ignore-keydown-with-modifiers.html`
- `fast/forms/select/menulist-type-ahead-find.html`
- `fast/forms/select/listbox-scroll-to-selection.html`
- `fast/forms/select/option-value-and-label.html`
- `fast/forms/select/select-no-name.html`
- `fast/forms/select/select-percent-width.html`
- `fast/forms/select/menulist-no-renderer-for-unexpected-children.html`
- `fast/forms/select/listbox-select-all.html`
- `fast/forms/select/select-selectedIndex-bug-12942.html`
- `fast/forms/select/select-namedItem.html`
- `fast/forms/select/select-accesskey-change-event.html`
- `fast/forms/select/HTMLOptionElement_label04.html`
- `fast/forms/select/menulist-remove-option-onchange.html`
- `fast/forms/select/add-selected-option.html`
- `fast/forms/select/menulist-onchange-fired-with-key-up-down.html`
- `fast/forms/select/select-overflow-baseline.html`
- `fast/forms/select/select-appearance-multiple.html`
- `fast/forms/select/menulist-width-change.html`
- `fast/forms/select/basic-selects.html`
- `fast/forms/select/menulist-disabled-option.html`
- `fast/forms/select/select-overflow-scroll.html`
- `fast/forms/select/menulist-style-color.html`
- `fast/forms/select/listbox-width-change.html`
- `fast/forms/select/HTMLOptionElement_selected2.html`
- `fast/forms/select/menulist-contenteditable.html`
- `fast/forms/select/menulist-popup-mutation-crash.html`
- `fast/forms/select/optgroup-clicking.html`
- `fast/forms/select/listbox-appearance-basic.html`
- `fast/forms/select/select-appearance-content-model-issues-usecounter.html`
- `fast/forms/select/select-display-none-style-resolve.html`
- `fast/forms/select/option-label-trim-html-spaces.html`
- `fast/forms/select/select-multiple-elements-with-mouse-drag.html`
- `fast/forms/select/select-change-listbox-to-popup.html`
- `fast/forms/select/select-ask-for-reset.html`
- `fast/forms/select/listbox-selection-2.html`
- `fast/forms/select/options-default-white-space.html`
- `fast/forms/select/select-typeahead-with-spacekey.html`
- `fast/forms/select/remove-option.html`
- `fast/forms/select/listbox-in-multi-column.html`
- `fast/forms/select/menulist-focusable-items.html`
- `fast/forms/select/select-item-background-clip.html`
- `fast/forms/select/listbox-bidi-align.html`
- `fast/forms/select/select-autofill-scroll-oracle.html`
- `fast/forms/select/menulist-dynamic-style-change.html`
- `fast/forms/select/HTMLOptionElement_label02.html`
- `fast/forms/select/menulist-baseline-with-emoji.html`
- `fast/forms/select/change-multiple-preserve-selection.html`
- `fast/forms/select/popup-with-display-none-optgroup.html`
- `fast/forms/select/menulist-deselect-update.html`
- `fast/forms/select/select-reset-multiple-selections-4-single-selection.html`
- `fast/forms/select/listbox-overlay-scrollbar.html`
- `fast/forms/select/select-dirty-parent-pref-widths.html`
- `fast/forms/select/menulist-oninput-fired.html`
- `fast/forms/select/optgroup-rendering.html`
- `fast/forms/select/menulist-update-text-popup.html`
- `fast/forms/select/menulist-appearance-none.html`
- `fast/forms/select/listbox-tap-input-change-event.html`
- `fast/forms/select/listbox-scrollbar-incremental-load.html`
- `fast/forms/select/listbox-intrinsic-min-width-applies-with-fixed-width.html`
- `fast/forms/select/select-show-picker.html`
- `fast/forms/select/listbox-appearance-separator.html`
- `fast/forms/select/select-empty-list.html`
- `fast/forms/select/select-open-pseudo.html`
- `fast/forms/select/menulist-field-sizing-autofill.html`
- `fast/forms/select/set-option-index-text.html`
- `fast/forms/select/select-selection-reset-by-option-text.html`
- `fast/forms/select/select-list-box-mouse-focus.html`
- `fast/forms/select/select-style.html`
- `fast/forms/select/select-selectedIndex.html`
- `fast/forms/select/multiselect-in-listbox-mouse-release-outside.html`
- `fast/forms/select/popup-closes-on-blur.html`
- `fast/forms/select/select-cache-desynchronization.html`
- `fast/forms/select/select-size-invalid.html`
- `fast/forms/select/exceptions.html`
- `fast/forms/select/optgroup-disabled.html`
- `fast/forms/select/listbox-group-indent.html`
- `fast/forms/select/select-add-assertion.html`
- `fast/forms/select/select-type-ahead-list-box-no-selection.html`
- `fast/forms/select/select-size.html`
- `fast/forms/select/select-typeahead-crash.html`
- `fast/forms/select/select-text-autospace.html`
- `fast/forms/select/listbox-select-reset.html`
- `fast/forms/select/select-autofilled.html`
- `fast/forms/select/listbox-onchange.html`
- `fast/forms/select/select-appearance.html`
- `fast/forms/select/select-change-popup-to-listbox-in-event-handler.html`
- `fast/forms/select/option-script.html`
- `fast/forms/select/select-selectedOptions.html`
- `fast/forms/select/listbox-click-on-scrollbar.html`
- `fast/forms/select/option-index.html`
- `fast/forms/select/menulist-disabled-selected-option.html`
- `fast/forms/select/select-accesskey.html`
- `fast/forms/select/select-index-setter.html`
- `fast/forms/select/select-block-background.html`
- `fast/forms/select/select-change-listbox-to-popup-roundtrip.html`
- `fast/forms/select/select-popover-usecounter.html`
- `fast/forms/select/select-multiple-keyoperation.html`
- `fast/forms/select/option-in-optgroup-removal.html`
- `fast/forms/select/select-selected.html`
- `fast/forms/select/menulist-restrict-line-height.html`
- `fast/forms/select/select-set-inner.html`
- `fast/forms/select/menulist-selection-reset.html`
- `fast/forms/select/selected-false.html`
- `fast/forms/select/selected-index-preserved-when-option-text-changes.html`
- `fast/forms/select/select-assign-null.html`
- `fast/forms/select/option-text-clip.html`
- `fast/forms/select/select-empty-option-height.html`
- `fast/forms/select/select-disabled-appearance.html`
- `fast/forms/select/listbox-disabled-scroll-no-onchange.html`
- `fast/forms/select/listbox-scroll-after-options-removed.html`
- `fast/forms/select/menulist-change-event-with-reset-blur.html`
- `fast/forms/select/select-remove-option-single.html`
- `fast/forms/select/menulist-appearance-basic.html`
- `fast/forms/select/select-empty-optgroup.html`
- `fast/forms/select/listbox-height-with-before.html`
- `fast/forms/select/HTMLOptionElement_selected3.html`
- `fast/forms/select/select-empty-optgroup-crash.html`
- `fast/forms/select/select-selectedIndex-multiple.html`
- `fast/forms/select/option-value-and-label-changed-by-js.html`
- `fast/forms/select/select-change-layout-object-crash.html`
- `fast/forms/select/multiselect-in-listbox-keyboard-focusring.html`
- `fast/forms/select/select-initial-position.html`
- `fast/forms/select/listbox-selection.html`
- `fast/forms/select/styling-option-checked.html`
- `fast/forms/select/listbox-deselect-scroll.html`
- `fast/forms/select/collection-setter-getter.html`
- `fast/forms/select/setting-to-invalid-value.html`
- `fast/forms/select/select-change-listbox-size.html`
- `fast/forms/select/option-constructor-selected.html`
- `fast/forms/select/select-disabled.html`
- `fast/forms/select/selectlist-minsize.html`
- `fast/forms/select/select-remove-option.html`
- `fast/forms/select/select-text-transform.html`
- `fast/forms/select/select-listbox-focus-displaynone.html`
- `fast/forms/select/option-change-single-selected.html`
- `fast/forms/select/menulist-option-wrap.html`
- `fast/forms/select/select-reset.html`
- `fast/forms/select/listbox-typeahead-empty.html`
- `fast/forms/select/listbox-oninput-fired.html`
- `fast/forms/select/input-select-after-resize.html`
- `fast/forms/select/option-selecting.html`
- `fast/forms/select/select-with-display-none-options.html`
- `fast/forms/select/select-replace-option.html`
- `fast/forms/select/select-appearance-none-usecounter.html`
- `fast/forms/select/multiple-selected-options-innerHTML.html`
- `fast/forms/select/listbox-with-display-none-option.html`
- `fast/forms/file/recover-file-input-in-unposted-form.html`
- `fast/forms/file/sibling-of-disabled-file-input.html`
- `fast/forms/file/file-vertical-padding-border.html`
- `fast/forms/file/file-user-selection.html`
- `fast/forms/file/hidden-input-file.html`
- `fast/forms/file/file-input-change-event.html`
- `fast/forms/file/file-input-capture.html`
- `fast/forms/file/file-input-pressed-state.html`
- `fast/forms/file/file-truncation-crash.html`
- `fast/forms/file/file-input-hit-test.html`
- `fast/forms/file/file-input-reset-validation.html`
- `fast/forms/file/file-appearance-transform-no-effects.html`
- `fast/forms/file/file-display.html`
- `fast/forms/file/file-setrangetext.html`
- `fast/forms/file/file-appearance-no-default-width.html`
- `fast/forms/file/input-file-write-files.html`
- `fast/forms/file/file-input-change-event-on-back-forward.html`
- `fast/forms/file/selected-files-from-history-state.html`
- `fast/forms/file/display-none-upload-button.html`
- `fast/forms/file/file-input-reset.html`
- `fast/forms/file/input-file-entries.html`
- `fast/forms/file/file-crash-by-pseudo-after-with-padding.html`
- `fast/forms/file/file-appearance-bidi-filenames.html`
- `fast/forms/file/file-style-inheritance.html`
- `fast/forms/file/input-file-re-render.html`
- `fast/forms/file/file-text-overflow-string.html`
- `fast/forms/file/file-input-empty-validation.html`
- `fast/forms/file/file-crash-by-display-none-button.html`
- `fast/forms/file/input-file-value-with-zoom.html`
- `fast/forms/file/input-file-not-open-without-gesture.html`
- `fast/forms/file/file-field-sizing.html`
- `fast/forms/file/disabling-file-busy-loop.html`
- `fast/forms/file/input-file-label.html`
- `fast/forms/file/intrinsic-min-width-overrides-width.html`
- `fast/forms/file/file-reset-in-change.html`
- `fast/forms/file/file-input-direction.html`
- `fast/forms/file/input-file-value.html`
- `fast/forms/file/get-file-upload.html`
- `fast/forms/file/file-appearance-basic.html`
- `fast/forms/file/file-cloneNode.html`
- `editing/pasteboard/copy-image-with-alt-text.html`
- `editing/pasteboard/paste-when-over-link.html`

</details>

## Regressions

**Passed**: 534 tests ran as expected (517 passed, 17 didn't), 6 didn't: 6 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2027-01-01 23:28 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 9.6 minutes.

546 tests: 517 passed, 6 skipped, 17 expected failures, 6 known failures.

### Didn't pass or didn't run

- `external/wpt/input-events/input-events-cut-paste.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Event order and data on textarea.
  +  promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  +[FAIL] Event order and dataTransfer on contenteditable.
  +  promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  +[FAIL] preventDefault() should prevent DOM modification but allow clipboard updates.
  +  promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  +Harness: the test ran to completion.</pre>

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
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-drag.optional.window.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +[FAIL] Setting checked during a drag stops the drag
  +  assert_true: expected true got false</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Actions other than deletion should have current selection as target ranges.
  +  assert_array_equals: Expected: test2-5-test2-5,test2a-0-test2a-6,b-0-b-1; Actual: test2-0-test2-0,atest2-0-atest2-6,b-0-b-1. expected property 0 to be &quot;test2-5-test2-5&quot; but got &quot;test2-0-test2-0&quot; (expected array [&quot;test2-5-test2-5&quot;, &quot;test2a-0-test2a-6&quot;, &quot;b-0-b-1&quot;] got [&quot;test2-0-test2-0&quot;, &quot;atest2-0-atest2-6&quot;, &quot;b-0-b-1&quot;])
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Delete,ol`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: TIMEOUT CRASH FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-during-and-after-dispatch.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check consistency of getTargetRanges() result between during propagation and after propagation
  +  assert_equals: getTargetRanges() of beforeinput event should keep returning the same array of ranges even after its propagation expected &quot;[{(#text \\&quot;ac\\&quot;, 1) - (#text \\&quot;ac\\&quot;, 2)},]&quot; but got &quot;[]&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Delete,ul`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: TIMEOUT CRASH FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-backspace.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +Found 90 FAIL, 0 TIMEOUT, 0 NOTRUN.
  +[FAIL] Backspace at &quot;&lt;p&gt;a&lt;span&gt;b&lt;/span&gt;[]c&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(&lt;p&gt;, 1) - (#text \\&quot;c\\&quot;, 0)&quot; but got &quot;(#text \\&quot;b\\&quot;, 0) - (#text \\&quot;b\\&quot;, 1)&quot;
  +[FAIL] Backspace at &quot;&lt;p&gt;a&lt;span&gt;b[]&lt;/span&gt;c&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(&lt;p&gt;, 1) - (&lt;p&gt;, 2)&quot; but got &quot;(#text \\&quot;b\\&quot;, 0) - (#text \\&quot;b\\&quot;, 1)&quot;
  +[FAIL] Backspace at &quot;&lt;p&gt; a[]bc&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;bc\\&quot;, 0) - (#text \\&quot;bc\\&quot;, 2)&quot; but got &quot;(#text \\&quot;bc\\&quot;, 1) - (#text \\&quot;bc\\&quot;, 2)&quot;
  +[FAIL] Backspace at &quot;&lt;p&gt;abc&lt;/p&gt;&lt;p&gt;[]def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 3) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Backspace at &quot;&lt;p&gt;abc   &lt;/p&gt;&lt;p&gt;   []def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Backspace at &quot;&lt;p&gt;abc   &lt;/p&gt;&lt;p&gt;  [] def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Backspace at &quot;&lt;p&gt;abc   &lt;/p&gt;&lt;p&gt; []  def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Backspace at &quot;&lt;p&gt;abc   &lt;/p&gt;&lt;p&gt;[]   def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Backspace at &quot;&lt;p&gt;abc&lt;/p&gt;&lt;p&gt;&lt;b&gt;[]def&lt;/b&gt;&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abc\\&quot;, 3) - (#text \\&quot;def\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abc\\&quot;, 3) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Backspace at &quot;&lt;p&gt;&lt;b&gt;abc&lt;/b&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;[]def&lt;/b&gt;&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abc\\&quot;, 3) - (#text \\&quot;def\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abc\\&quot;, 3) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Backspace at &quot;&lt;p&gt;&lt;i&gt;abc&lt;/i&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;[]def&lt;/b&gt;&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abc\\&quot;, 3) - (#text \\&quot;def\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abc\\&quot;, 3) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Backspace at &quot;&lt;pre&gt;abc   &lt;/pre&gt;&lt;p&gt;   []def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abc   def\\&quot;, 6) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abc   def\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Backspace at &quot;&lt;pre&gt;abc   &lt;/pre&gt;&lt;p&gt;   []def   &lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abc   def\\&quot;, 6) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abc   def\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Backspace at &quot;&lt;p&gt;abc   &lt;/p&gt;&lt;pre&gt;[]   def&lt;/pre&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abc&#160; &#160;def\\&quot;, 6) - (#text \\&quot;\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abc&#160; &#160;def\\&quot;, 6) - (&lt;pre&gt;, 0)&quot;
  +[FAIL] Backspace at &quot;&lt;p style=&quot;white-space:pre-line&quot;&gt;abc \\n[]def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;abcdef\\&quot;, 5)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 4) - (#text \\&quot;abcdef\\&quot;, 5)&quot;
  +[FAIL] Backspace at &quot;&lt;p style=&quot;white-space:pre-line&quot;&gt;abc\\n []def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;abcdef\\&quot;, 5)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;abcdef\\&quot;, 4)&quot;
  +[FAIL] Backspace at &quot;&lt;p style=&quot;white-space:pre-line&quot;&gt;abc \\n []def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;abcdef\\&quot;, 6)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 4) - (#text \\&quot;abcdef\\&quot;, 5)&quot;
  +[FAIL] Backspace at &quot;&lt;p style=&quot;white-space:pre-line&quot;&gt;abc \\n \\n []def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abc \\ndef\\&quot;, 5) - (#text \\&quot;abc \\ndef\\&quot;, 8)&quot; but got &quot;(#text \\&quot;abc \\ndef\\&quot;, 6) - (#text \\&quot;abc \\ndef\\&quot;, 7)&quot;
  +[FAIL] Backspace at &quot;&lt;p&gt;abc&lt;br&gt;&lt;/p&gt;&lt;p&gt;[]def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(&lt;p&gt;, 1) - (#text \\&quot;\\&quot;, 0)&quot; but got &quot;(&lt;p&gt;, 1) - (&lt;p&gt;, 0)&quot;
  ... and 143 more lines</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Backspace,ul`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: TIMEOUT CRASH FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Backspace,ol`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: TIMEOUT CRASH FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-element-and-another-list.tentative.html?Delete`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-non-collapsed-selection.tentative.html?Delete`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/input-events/input-events-typing.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] It triggers beforeinput and input events on typing DELETE with no pre-existing content
  +  assert_equals: expected 2 but got 1
  +[FAIL] It triggers beforeinput and input events on typing BACK_SPACE with no pre-existing content
  +  assert_equals: expected 2 but got 1
  +[FAIL] InputEvents have correct data/order when typing on textarea and contenteditable
  +  assert_equals: expected &quot;plain-keydown-B&quot; but got &quot;plain-keydown-b&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-element-and-another-list.tentative.html?Backspace`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `fast/forms/select/listbox-tap.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  -PASS getSelectedValues(select) is &quot;1,2,3&quot;
  -PASS getSelectedValues(select) is &quot;1,3&quot;
  -PASS getSelectedValues(select) is &quot;3&quot;
  -PASS getSelectedValues(select) is &quot;&quot;
  +FAIL getSelectedValues(select) should be 1,2,3. Was 1,2.
  +FAIL getSelectedValues(select) should be 1,3. Was 1.
  +FAIL getSelectedValues(select) should be 3. Was .
  +FAIL getSelectedValues(select) should be . Was 3.</pre>

  </details>
- `fast/forms/select/menulist-appearance-rtl.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x3c64023d3b38 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-non-collapsed-selection.tentative.html?Backspace`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-elements.tentative.html?Backspace`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-forwarddelete.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +Found 92 FAIL, 0 TIMEOUT, 0 NOTRUN.
  +[FAIL] Delete at &quot;&lt;p&gt;a[]&lt;span&gt;b&lt;/span&gt;c&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;a\\&quot;, 1) - (&lt;p&gt;, 2)&quot; but got &quot;(#text \\&quot;b\\&quot;, 0) - (#text \\&quot;b\\&quot;, 1)&quot;
  +[FAIL] Delete at &quot;&lt;p&gt;a&lt;span&gt;[]b&lt;/span&gt;c&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(&lt;p&gt;, 1) - (&lt;p&gt;, 2)&quot; but got &quot;(#text \\&quot;b\\&quot;, 0) - (#text \\&quot;b\\&quot;, 1)&quot;
  +[FAIL] Delete at &quot;&lt;p&gt;ab[]c &lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;ab\\&quot;, 2) - (#text \\&quot;ab\\&quot;, 4)&quot; but got &quot;(#text \\&quot;ab\\&quot;, 2) - (#text \\&quot;ab\\&quot;, 3)&quot;
  +[FAIL] Delete at &quot;&lt;p&gt;abc[]&lt;/p&gt;&lt;p&gt;def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 3) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Delete at &quot;&lt;p&gt;abc[]   &lt;/p&gt;&lt;p&gt;   def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Delete at &quot;&lt;p&gt;abc []  &lt;/p&gt;&lt;p&gt;   def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Delete at &quot;&lt;p&gt;abc  [] &lt;/p&gt;&lt;p&gt;   def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Delete at &quot;&lt;p&gt;abc   []&lt;/p&gt;&lt;p&gt;   def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Delete at &quot;&lt;p&gt;abc[]&lt;/p&gt;&lt;p&gt;&lt;b&gt;def&lt;/b&gt;&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abc\\&quot;, 3) - (#text \\&quot;def\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abc\\&quot;, 3) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Delete at &quot;&lt;p&gt;&lt;b&gt;abc[]&lt;/b&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;def&lt;/b&gt;&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abc\\&quot;, 3) - (#text \\&quot;def\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abc\\&quot;, 3) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Delete at &quot;&lt;p&gt;&lt;i&gt;abc[]&lt;/i&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;def&lt;/b&gt;&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abc\\&quot;, 3) - (#text \\&quot;def\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abc\\&quot;, 3) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Delete at &quot;&lt;pre&gt;abc   []&lt;/pre&gt;&lt;p&gt;   def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abc   def\\&quot;, 6) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abc   def\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Delete at &quot;&lt;pre&gt;abc   []&lt;/pre&gt;&lt;p&gt;   def   &lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abc   def\\&quot;, 6) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abc   def\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  +[FAIL] Delete at &quot;&lt;p&gt;abc[]   &lt;/p&gt;&lt;pre&gt;   def&lt;/pre&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abc&#160; &#160;def\\&quot;, 3) - (#text \\&quot;\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abc&#160; &#160;def\\&quot;, 6) - (&lt;pre&gt;, 0)&quot;
  +[FAIL] Delete at &quot;&lt;p style=&quot;white-space:pre-line&quot;&gt;abc[]\\n def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;abcdef\\&quot;, 5)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;abcdef\\&quot;, 4)&quot;
  +[FAIL] Delete at &quot;&lt;p style=&quot;white-space:pre-line&quot;&gt;abc[] \\ndef&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;abcdef\\&quot;, 6)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 4) - (#text \\&quot;abcdef\\&quot;, 5)&quot;
  +[FAIL] Delete at &quot;&lt;p style=&quot;white-space:pre-line&quot;&gt;abc[] \\n def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;abcdef\\&quot;, 6)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 4) - (#text \\&quot;abcdef\\&quot;, 5)&quot;
  +[FAIL] Delete at &quot;&lt;p style=&quot;white-space:pre-line&quot;&gt;abc[] \\n \\n def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abc\\n def\\&quot;, 3) - (#text \\&quot;abc\\n def\\&quot;, 8)&quot; but got &quot;(#text \\&quot;abc\\n def\\&quot;, 4) - (#text \\&quot;abc\\n def\\&quot;, 5)&quot;
  +[FAIL] Delete at &quot;&lt;p&gt;abc[]&lt;br&gt;&lt;/p&gt;&lt;p&gt;def&lt;/p&gt;&quot;
  +  assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 0)&quot; but got &quot;(&lt;p&gt;, 1) - (&lt;p&gt;, 0)&quot;
  ... and 147 more lines</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-02.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x2fe40210fe10 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-elements.tentative.html?Delete`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-non-collapsed-selection.tentative.html?TypingA`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-select-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-placeholder-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/file-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/disabled-click-picker-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/event-select-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>517 passed</summary>

- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/time-2.html`
- `external/wpt/html/semantics/forms/the-input-element/range-remove-on-mousedown.html`
- `external/wpt/html/semantics/forms/the-input-element/invalid-datalist-options-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-null.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/input-width.html`
- `external/wpt/html/semantics/forms/the-input-element/range-2.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-first-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/dynamic-value-update.html`
- `external/wpt/html/semantics/forms/the-input-element/input-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-input-element/input-whitespace.html`
- `external/wpt/html/semantics/forms/the-input-element/input-disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-untrusted-event.html`
- `external/wpt/html/semantics/forms/the-input-element/image-click-form-data.html`
- `external/wpt/html/semantics/forms/the-input-element/range-touch-events-without-touches-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-checked.html`
- `external/wpt/html/semantics/forms/the-input-element/input-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/button.html`
- `external/wpt/html/semantics/forms/the-input-element/email-value-idn.html`
- `external/wpt/html/semantics/forms/the-input-element/selection-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-button.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-duplicate-id-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/week.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/type-change-in-keypress-listener.html`
- `external/wpt/html/semantics/forms/the-input-element/files.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/radio-focused-and-scrolled-into-view.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/input-labels.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-multiple-selected.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-number-rtl-invalid-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-prevented-default.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-text-to-file-to-text.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-02.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-cr.html`
- `external/wpt/html/semantics/forms/the-input-element/input-height.html`
- `external/wpt/html/semantics/forms/the-input-element/required_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch.window.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/time-datalist-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-value.html`
- `external/wpt/html/semantics/forms/the-input-element/cloning-steps.html`
- `external/wpt/html/semantics/forms/the-input-element/number-invalid-scientific-key-events.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-04.html`
- `external/wpt/html/semantics/forms/the-input-element/checked.xhtml`
- `external/wpt/html/semantics/forms/the-input-element/input-step-realignment.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-cross-origin-iframe.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength-number.html`
- `external/wpt/html/semantics/forms/the-input-element/input-importNode-to-detached-document-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password-when-parent-has-spellcheck-attr-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-disabled-readonly.html`
- `external/wpt/html/semantics/forms/the-input-element/radio.html`
- `external/wpt/html/semantics/forms/the-input-element/number-does-not-render-if-invalid-value.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength.html`
- `external/wpt/html/semantics/forms/the-input-element/date.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update-no-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-attempt-focus-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder.html`
- `external/wpt/html/semantics/forms/the-input-element/image-width-height.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute_v_flag.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/color.window.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-defaultIndeterminate.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/input-willvalidate.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-being-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/range-restore-oninput-onchange-event.https.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-activation.window.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/range-list-nonexistent.html`
- `external/wpt/html/semantics/forms/the-input-element/date-readonly-keyboard.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-same-type.html`
- `external/wpt/html/semantics/forms/the-input-element/number-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/input-form-detach-style-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-morphed.html`
- `external/wpt/html/semantics/forms/the-input-element/number-constraint-validation.html`
- `external/wpt/html/semantics/forms/the-input-element/change-to-empty-value.html`
- `external/wpt/html/semantics/forms/the-input-element/color-attributes.window.html`
- `external/wpt/html/semantics/forms/the-input-element/password-delete-space.html`
- `external/wpt/html/semantics/forms/the-input-element/file-input-reset-shared-file-list.html`
- `external/wpt/html/semantics/forms/the-input-element/selection.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/defaultValue-clobbering.html`
- `external/wpt/html/semantics/forms/the-input-element/month.html`
- `external/wpt/html/semantics/forms/the-input-element/default-type.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-added-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-dirty-flag.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-01.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/radio-keyboard-navigation-order.html`
- `external/wpt/html/semantics/forms/the-input-element/minlength.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/radio-input-cancel.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-submit.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/range.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/input-stepup.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-file-input-click-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime.html`
- `external/wpt/html/semantics/forms/the-input-element/range-drag-after-selection.html`
- `external/wpt/html/semantics/forms/the-input-element/reset.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-disconnected-group-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden-charset-case-sensitive.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-focusable-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/number-lang-change.html`
- `external/wpt/html/semantics/forms/the-input-element/password.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/input-list.html`
- `external/wpt/html/semantics/forms/the-input-element/date-time-with-trusted-types.html`
- `external/wpt/html/semantics/forms/the-input-element/search_input.html`
- `external/wpt/html/semantics/forms/the-input-element/telephone.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validity.html`
- `external/wpt/html/semantics/forms/the-input-element/time-focus-dynamic-value-change.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-03.html`
- `external/wpt/html/semantics/forms/the-input-element/auto-direction-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change.html`
- `external/wpt/html/semantics/forms/the-input-element/url.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner-reset.html`
- `external/wpt/html/semantics/forms/the-input-element/text.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-float.html`
- `external/wpt/html/semantics/forms/the-input-element/input-text-overflow-ellipsis-scroll.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/radio-groupname-case.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-nan.html`
- `external/wpt/html/semantics/forms/the-input-element/image01.html`
- `external/wpt/html/semantics/forms/the-input-element/clone.html`
- `external/wpt/html/semantics/forms/the-input-element/number.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-crlf.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-during-activation-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/range-setattribute-value.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-remove-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/email-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-05.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-empty-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-value-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-reentrant-blur.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-double-activate-pseudo.html`
- `external/wpt/html/semantics/forms/the-input-element/time.html`
- `external/wpt/html/semantics/forms/the-input-element/input-seconds-leading-zeroes.html`
- `external/wpt/html/semantics/forms/the-input-element/input-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-input-element/number-renders-even-if-invalid-typed.html`
- `external/wpt/html/semantics/forms/the-input-element/change-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validationmessage.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-trailing-zeros.html`
- `external/wpt/html/semantics/forms/the-input-element/input-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-user-gesture.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/color.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-add-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-does-not-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-file-to-text-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/large-step-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/email.html`
- `external/wpt/html/semantics/forms/the-textarea-element/wrap-reflect-1b.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-minlength.html`
- `external/wpt/html/semantics/forms/the-textarea-element/value-defaultValue-textContent-xhtml.xhtml`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-splittext-with-range-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/cloning-steps.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-update-default-value-in-shadow-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/placeholder-white-space.tentative.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-validity-valueMissing-inside-datalist.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-validity-clone.html`
- `external/wpt/html/semantics/forms/the-textarea-element/value-defaultValue-textContent.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-placeholder-lineheight.html`
- `external/wpt/html/semantics/forms/the-textarea-element/selection-after-whitespace-change.html`
- `external/wpt/html/semantics/forms/the-textarea-element/wrapping-transformation.window.html`
- `external/wpt/html/semantics/forms/the-textarea-element/multiline-placeholder-crlf.html`
- `external/wpt/html/semantics/forms/the-textarea-element/multiline-placeholder.html`
- `external/wpt/html/semantics/forms/the-textarea-element/text-area-disconnected-firefox-bug-1933919-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/wrap-reflect-1a.html`
- `external/wpt/html/semantics/forms/the-textarea-element/change-to-empty-value.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-splittext-with-range-simple-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-selection-range-intersects-character-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-type.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-textLength.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-maxlength.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-text-overflow-ellipsis-scroll.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-newline-bidi.html`
- `external/wpt/html/semantics/forms/the-textarea-element/multiline-placeholder-cr.html`
- `external/wpt/html/semantics/forms/the-textarea-element/wrap-enumerated-ascii-case-insensitive.html`
- `external/wpt/input-events/table-selection-crash.html`
- `external/wpt/input-events/select-event-drag-remove.html`
- `external/wpt/input-events/textarea-insertfrompaste-type-inputevent-data-withnewline-atend.html`
- `external/wpt/input-events/input-events-arrow-key-on-number-input-prevent-default.html`
- `external/wpt/input-events/idlharness.window.html`
- `external/wpt/input-events/input-events-spin-button-click-on-number-input-delete-document.html`
- `external/wpt/input-events/input-events-delete-selection.html`
- `external/wpt/input-events/input-events-exec-command.html`
- `external/wpt/input-events/contenteditable-insertfrompaste-type-inputevent-data.html`
- `external/wpt/input-events/textarea-insertfrompaste-type-inputevent-data.html`
- `external/wpt/input-events/input-events-spin-button-click-on-number-input.html`
- `external/wpt/input-events/textarea-insertfrompaste-type-inputevent-data-withnewline-atstart.html`
- `external/wpt/input-events/input-events-arrow-key-on-number-input.html`
- `external/wpt/input-events/input-events-range-exceptions.tentative.html`
- `external/wpt/input-events/input-events-spin-button-click-on-number-input-prevent-default.html`
- `external/wpt/input-events/input-events-get-target-ranges-deleting-range-across-editing-host-boundaries.tentative.html`
- `external/wpt/input-events/input-events-get-target-ranges-shadow-dom.html`
- `external/wpt/input-events/input-events-arrow-key-on-number-input-delete-document.html`
- `fast/forms/select/customizable-select/input-in-select-usecounter.html`
- `fast/forms/select/customizable-select/new-structure-in-appearance-auto.html`
- `fast/forms/select/customizable-select/allowed-select-descendants-console-message.html`
- `fast/forms/select/customizable-select/appearance-base-select-usecounter.html`
- `fast/forms/select/customizable-select/nested-select-console-message.html`
- `fast/forms/select/customizable-select/button-or-datalist-in-select-usecounter.html`
- `fast/forms/select/select-accesskey-change-event.html`
- `fast/forms/select/select-reset-multiple-selections-4-single-selection.html`
- `fast/forms/select/appearance-menulist-crash.html`
- `fast/forms/select/select-multiple-elements-with-mouse-drag.html`
- `fast/forms/select/select-open-pseudo.html`
- `fast/forms/select/disabled-select-change-index.html`
- `fast/forms/select/listbox-select-all.html`
- `fast/forms/select/remove-element-from-within-focus-handler-crash.html`
- `fast/forms/select/select-empty-optgroup.html`
- `fast/forms/select/menulist-type-ahead-find.html`
- `fast/forms/select/select-generated-content.html`
- `fast/forms/select/select-style.html`
- `fast/forms/select/option-change-single-selected.html`
- `fast/forms/select/menulist-no-overflow.html`
- `fast/forms/select/select-selected.html`
- `fast/forms/select/add-selected-option.html`
- `fast/forms/select/option-constructor-selected.html`
- `fast/forms/select/length-not-overridden.html`
- `fast/forms/select/selected-false.html`
- `fast/forms/select/intrinsic-min-width-applies-with-fixed-width.html`
- `fast/forms/select/menulist-selection-reset.html`
- `fast/forms/select/setting-to-invalid-value.html`
- `fast/forms/select/options-collection-detached.html`
- `fast/forms/select/HTMLOptionElement_selected.html`
- `fast/forms/select/select-align.html`
- `fast/forms/select/HTMLOptionElement_label02.html`
- `fast/forms/select/listbox-appearance-basic.html`
- `fast/forms/select/select-add-assertion.html`
- `fast/forms/select/select-selectedIndex-noAnchorIndex-crash.html`
- `fast/forms/select/multiselect-in-listbox-keyboard-focusring.html`
- `fast/forms/select/select-empty-option-height.html`
- `fast/forms/select/menulist-option-wrap.html`
- `fast/forms/select/options-default-white-space.html`
- `fast/forms/select/select-change-popup-to-listbox-in-event-handler.html`
- `fast/forms/select/option-defaultselected.html`
- `fast/forms/select/listbox-disabled-scroll-no-onchange.html`
- `fast/forms/select/listbox-scroll-after-options-removed.html`
- `fast/forms/select/option-value-and-label.html`
- `fast/forms/select/listbox-width-change.html`
- `fast/forms/select/select-listbox-focus-displaynone.html`
- `fast/forms/select/menulist-dynamic-style-change.html`
- `fast/forms/select/select-max-length.html`
- `fast/forms/select/menulist-popup-item-style.html`
- `fast/forms/select/menulist-submit-without-selection.html`
- `fast/forms/select/listbox-height-with-before.html`
- `fast/forms/select/select-set-length-optgroup.html`
- `fast/forms/select/select-assign-null.html`
- `fast/forms/select/option-dirtiness.html`
- `fast/forms/select/select-percent-width.html`
- `fast/forms/select/option-strip-whitespace.html`
- `fast/forms/select/hidden-listbox.html`
- `fast/forms/select/menulist-clip.html`
- `fast/forms/select/menulist-type-ahead-find-original-item.html`
- `fast/forms/select/select-typeahead-with-spacekey.html`
- `fast/forms/select/select-state-restore.html`
- `fast/forms/select/menulist-onchange-fired-with-key-up-down.html`
- `fast/forms/select/option-index.html`
- `fast/forms/select/popup-with-display-none-optgroup.html`
- `fast/forms/select/select-empty-list.html`
- `fast/forms/select/listbox-with-display-none-option.html`
- `fast/forms/select/option-prototype.html`
- `fast/forms/select/select-reset.html`
- `fast/forms/select/listbox-typeahead-empty.html`
- `fast/forms/select/option-display-none-computed-style.html`
- `fast/forms/select/menulist-deselect-update.html`
- `fast/forms/select/select-ask-for-reset.html`
- `fast/forms/select/menulist-remove-option-onchange.html`
- `fast/forms/select/select-display-none-style-resolve.html`
- `fast/forms/select/select-remove-option.html`
- `fast/forms/select/menulist-focusable-items.html`
- `fast/forms/select/collection-setter-getter.html`
- `fast/forms/select/menulist-disabled-option.html`
- `fast/forms/select/option-relayout-modified-text.html`
- `fast/forms/select/select-popover-usecounter.html`
- `fast/forms/select/menulist-popup-mutation-crash.html`
- `fast/forms/select/select-change-listbox-to-popup-roundtrip.html`
- `fast/forms/select/listbox-typeahead-scroll.html`
- `fast/forms/select/select-size-invalid.html`
- `fast/forms/select/option-selecting.html`
- `fast/forms/select/selected-index-preserved-when-option-text-changes.html`
- `fast/forms/select/select-add.html`
- `fast/forms/select/menulist-separator-painting.html`
- `fast/forms/select/select-overflow-scroll.html`
- `fast/forms/select/option-innertext.html`
- `fast/forms/select/select-appearance.html`
- `fast/forms/select/select-out-of-bounds-index.html`
- `fast/forms/select/select-live-pseudo-selectors.html`
- `fast/forms/select/multiselect-in-listbox-via-keyboard.html`
- `fast/forms/select/select-baseline.html`
- `fast/forms/select/selectlist-minsize.html`
- `fast/forms/select/menulist-contenteditable.html`
- `fast/forms/select/select-popup-close-no-crash.html`
- `fast/forms/select/select-autofill-popover-preview.html`
- `fast/forms/select/listbox-clear-restore.html`
- `fast/forms/select/ignore-keydown-with-modifiers.html`
- `fast/forms/select/select-list-box-mouse-focus.html`
- `fast/forms/select/listbox-in-multi-column.html`
- `fast/forms/select/listbox-intrinsic-min-width-applies-with-fixed-width.html`
- `fast/forms/select/HTMLOptionElement_selected3.html`
- `fast/forms/select/option-text-clip.html`
- `fast/forms/select/003.html`
- `fast/forms/select/listbox-overlay-scrollbar.html`
- `fast/forms/select/option-label-trim-html-spaces.html`
- `fast/forms/select/listbox-oninput-fired.html`
- `fast/forms/select/optgroup-rendering.html`
- `fast/forms/select/change-multiple-preserve-selection.html`
- `fast/forms/select/listbox-selection.html`
- `fast/forms/select/select-disabled-appearance.html`
- `fast/forms/select/menulist-popup-crash.html`
- `fast/forms/select/select-index-setter.html`
- `fast/forms/select/select-double-onchange.html`
- `fast/forms/select/select-text-transform.html`
- `fast/forms/select/select-appearance-multiple.html`
- `fast/forms/select/menulist-oninput-fired.html`
- `fast/forms/select/menulist-narrow-width.html`
- `fast/forms/select/listbox-tap-input-change-event.html`
- `fast/forms/select/menulist-appearance-basic.html`
- `fast/forms/select/listbox-click-on-scrollbar.html`
- `fast/forms/select/remove-option.html`
- `fast/forms/select/select-replace-option.html`
- `fast/forms/select/select-text-autospace.html`
- `fast/forms/select/option-strip-unicode-spaces.html`
- `fast/forms/select/selected-index-value.html`
- `fast/forms/select/select-listbox-multiple-no-focusring.html`
- `fast/forms/select/select-show-picker.html`
- `fast/forms/select/option-mouseevents.html`
- `fast/forms/select/options-collection-set-string-length.html`
- `fast/forms/select/select-initial-position.html`
- `fast/forms/select/listbox-typeahead-greek.html`
- `fast/forms/select/select-block-background.html`
- `fast/forms/select/listbox-scroll-to-selection.html`
- `fast/forms/select/listbox-focusable-items.html`
- `fast/forms/select/listbox-nooverlay-scrollbar.html`
- `fast/forms/select/select-accesskey.html`
- `fast/forms/select/input-select-after-resize.html`
- `fast/forms/select/listbox-selection-2.html`
- `fast/forms/select/select-option-accesskey-crash.html`
- `fast/forms/select/select-writing-direction-natural.html`
- `fast/forms/select/select-element-item-argument.html`
- `fast/forms/select/select-no-name.html`
- `fast/forms/select/select-change-type-on-focus.html`
- `fast/forms/select/select-appearance-none-usecounter.html`
- `fast/forms/select/select-selectedIndex.html`
- `fast/forms/select/HTMLOptionElement_selected2.html`
- `fast/forms/select/select-selection-reset-by-option-text.html`
- `fast/forms/select/select-item-background-clip.html`
- `fast/forms/select/multiple-selected-options-innerHTML.html`
- `fast/forms/select/select-type-ahead-list-box-no-selection.html`
- `fast/forms/select/listbox-appearance-separator.html`
- `fast/forms/select/select-with-display-none-options.html`
- `fast/forms/select/options-indexed-properties.html`
- `fast/forms/select/HTMLOptionElement_label04.html`
- `fast/forms/select/menulist-popup-outside-viewport.html`
- `fast/forms/select/select-overflow-scroll-inherited.html`
- `fast/forms/select/optgroup-disabled.html`
- `fast/forms/select/selected-index-assert.html`
- `fast/forms/select/menulist-emptify-option.html`
- `fast/forms/select/listbox-typeahead-cyrillic.html`
- `fast/forms/select/option-value-and-label-changed-by-js.html`
- `fast/forms/select/listbox-drag-in-non-multiple.html`
- `fast/forms/select/option-script.html`
- `fast/forms/select/select-autofilled.html`
- `fast/forms/select/menulist-change-event-with-reset-blur.html`
- `fast/forms/select/menulist-disabled-selected-option.html`
- `fast/forms/select/select-cache-desynchronization.html`
- `fast/forms/select/select-appearance-content-model-issues-usecounter.html`
- `fast/forms/select/menulist-no-renderer-for-unexpected-children.html`
- `fast/forms/select/select-validation-assertion.html`
- `fast/forms/select/select-value-null.html`
- `fast/forms/select/select-width-font-change.html`
- `fast/forms/select/multiselect-in-listbox-mouse-release-outside.html`
- `fast/forms/select/menulist-no-renderer-onmousedown.html`
- `fast/forms/select/select-autofill-scroll-oracle.html`
- `fast/forms/select/select-remove-option-single.html`
- `fast/forms/select/listbox-clip.html`
- `fast/forms/select/select-change-type-on-mousedown-focus.html`
- `fast/forms/select/click-size-zero-no-crash.html`
- `fast/forms/select/select-dirty-parent-pref-widths.html`
- `fast/forms/select/menulist-field-sizing-autofill.html`
- `fast/forms/select/select-selectedIndex-multiple.html`
- `fast/forms/select/select-disabled.html`
- `fast/forms/select/select-overflow-baseline.html`
- `fast/forms/select/select-background-none.html`
- `fast/forms/select/listbox-group-indent.html`
- `fast/forms/select/set-option-index-text.html`
- `fast/forms/select/listbox-select-reset.html`
- `fast/forms/select/select-multiple-rtl.html`
- `fast/forms/select/listbox-bidi-align.html`
- `fast/forms/select/select-empty-optgroup-crash.html`
- `fast/forms/select/menulist-style-color.html`
- `fast/forms/select/popup-closes-on-blur.html`
- `fast/forms/select/option-value-trim-html-spaces.html`
- `fast/forms/select/menulist-width-change.html`
- `fast/forms/select/004.html`
- `fast/forms/select/menulist-appearance-none.html`
- `fast/forms/select/select-selectedIndex-bug-12942.html`
- `fast/forms/select/listbox-disabled-no-autoscroll.html`
- `fast/forms/select/select-selectedOptions.html`
- `fast/forms/select/menulist-baseline-with-emoji.html`
- `fast/forms/select/menulist-update-text-popup.html`
- `fast/forms/select/exceptions.html`
- `fast/forms/select/select-script-onchange.html`
- `fast/forms/select/select-type-ahead-non-latin.html`
- `fast/forms/select/select-change-listbox-to-popup.html`
- `fast/forms/select/select-size.html`
- `fast/forms/select/menulist-restrict-line-height.html`
- `fast/forms/select/select-change-popup-to-listbox-roundtrip.html`
- `fast/forms/select/select-set-length.html`
- `fast/forms/select/listbox-drag-in-from-outside.html`
- `fast/forms/select/listbox-onchange.html`
- `fast/forms/select/select-change-popup-to-listbox.html`
- `fast/forms/select/listbox-hit-test-zoomed.html`
- `fast/forms/select/select-user-valid.html`
- `fast/forms/select/styling-option-checked.html`
- `fast/forms/select/select-set-inner.html`
- `fast/forms/select/listbox-scrollbar-incremental-load.html`
- `fast/forms/select/basic-selects.html`
- `fast/forms/select/select-multiple-elements-with-mouse-drag-with-options-less-than-size.html`
- `fast/forms/select/select-multiple-keyoperation.html`
- `fast/forms/select/select-change-layout-object-crash.html`
- `fast/forms/select/menulist-popup-type-ahead-style-change.html`
- `fast/forms/select/select-clientheight-large-size.html`
- `fast/forms/select/select-clientheight-with-multiple-attr.html`
- `fast/forms/select/select-namedItem.html`
- `fast/forms/select/optgroup-clicking.html`
- `fast/forms/select/select-change-listbox-size.html`
- `fast/forms/select/select-visual-hebrew.html`
- `fast/forms/select/listbox-deselect-scroll.html`
- `fast/forms/select/listbox-line-height.html`
- `fast/forms/select/option-in-optgroup-removal.html`
- `fast/forms/select/select-list-box-with-height.html`
- `fast/forms/select/select-popup-pagekeys.html`
- `fast/forms/select/select-typeahead-crash.html`
- `fast/forms/file/file-input-reset.html`
- `fast/forms/file/file-input-empty-validation.html`
- `fast/forms/file/file-text-overflow-string.html`
- `fast/forms/file/sibling-of-disabled-file-input.html`
- `fast/forms/file/input-file-value-with-zoom.html`
- `fast/forms/file/file-appearance-basic.html`
- `fast/forms/file/file-user-selection.html`
- `fast/forms/file/file-reset-in-change.html`
- `fast/forms/file/disabling-file-busy-loop.html`
- `fast/forms/file/file-crash-by-display-none-button.html`
- `fast/forms/file/recover-file-input-in-unposted-form.html`
- `fast/forms/file/file-input-hit-test.html`
- `fast/forms/file/input-file-re-render.html`
- `fast/forms/file/input-file-write-files.html`
- `fast/forms/file/file-field-sizing.html`
- `fast/forms/file/selected-files-from-history-state.html`
- `fast/forms/file/hidden-input-file.html`
- `fast/forms/file/file-input-reset-validation.html`
- `fast/forms/file/file-input-change-event-on-back-forward.html`
- `fast/forms/file/file-cloneNode.html`
- `fast/forms/file/input-file-value.html`
- `fast/forms/file/file-vertical-padding-border.html`
- `fast/forms/file/input-file-not-open-without-gesture.html`
- `fast/forms/file/file-appearance-transform-no-effects.html`
- `fast/forms/file/file-crash-by-pseudo-after-with-padding.html`
- `fast/forms/file/input-file-entries.html`
- `fast/forms/file/file-appearance-bidi-filenames.html`
- `fast/forms/file/get-file-upload.html`
- `fast/forms/file/file-input-pressed-state.html`
- `fast/forms/file/file-setrangetext.html`
- `fast/forms/file/file-input-direction.html`
- `fast/forms/file/input-file-label.html`
- `fast/forms/file/file-appearance-no-default-width.html`
- `fast/forms/file/intrinsic-min-width-overrides-width.html`
- `fast/forms/file/file-truncation-crash.html`
- `fast/forms/file/file-style-inheritance.html`
- `fast/forms/file/file-input-change-event.html`
- `fast/forms/file/file-input-capture.html`
- `fast/forms/file/file-display.html`
- `fast/forms/file/display-none-upload-button.html`
- `editing/pasteboard/copy-image-with-alt-text.html`
- `editing/pasteboard/paste-when-over-link.html`

</details>

## Performance

**Passed**: blink_perf.dom -0.2% overall (slowest story deep_tree_clonenode_html_1 2.8%); blink_perf.css 0.5% overall (slowest story ChangeStyleNestedPseudoSelector_html_1 35.2%). Medians of 3 rounds on a shared PC; fails above 10%.

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy. A story that gives a number only with the feature off fails its suite.

Ran 2026-12-31 22:24 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), in 122.9 minutes.

172 stories: 169 passed, 3 slower.

### Didn't pass or didn't run

- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (Document::updateStyle)`: **slower** (27.4%). More than 10% slower with the feature on.
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (Document::recalcStyle)`: **slower** (35.2%). More than 10% slower with the feature on.
- `blink_perf.css/ChangeStyleNewRuleInExistingStylesheet_html_1 (Document::updateStyle)`: **slower** (11.1%). More than 10% slower with the feature on.

<details markdown="1"><summary>169 passed</summary>

- `blink_perf.dom/child_list_mutation_with_unrelated_observer_connected_html_1 (child-list-mutation-with-unrelated-observer-connected)` (0.3%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_html_1 (child-list-mutation-with-unrelated-observer)` (-0%)
- `blink_perf.dom/clone_node_containing_form_elements_inserted_into_collection_html_1 (clone-node-containing-form-elements-inserted-into-collection)` (-0.9%)
- `blink_perf.dom/customizable_select_single_add_html_1 (customizable-select-single-add)` (-0.9%)
- `blink_perf.dom/customizable_select_single_remove_html_1 (customizable-select-single-remove)` (-0.3%)
- `blink_perf.dom/custom_element_default_style_html_1 (custom-element-default-style)` (-0%)
- `blink_perf.dom/custom_element_default_style_with_shadow_html_1 (custom-element-default-style-with-shadow)` (-0.8%)
- `blink_perf.dom/deep_tree_clonenode_html_1 (deep-tree-clonenode)` (2.8%)
- `blink_perf.dom/insert_text_with_dir_auto_html_1 (insert-text-with-dir-auto)` (0.8%)
- `blink_perf.dom/long_sibling_list_html_1 (long-sibling-list)` (0.8%)
- `blink_perf.dom/modify_element_classname_html_1 (modify-element-classname)` (-0.6%)
- `blink_perf.dom/modify_element_id_html_1 (modify-element-id)` (-0.5%)
- `blink_perf.dom/modify_element_title_html_1 (modify-element-title)` (-1.7%)
- `blink_perf.dom/range_get_client_rects_deep_tree_html_1 (range-get-client-rects-deep-tree)` (0.7%)
- `blink_perf.dom/range_select_node_html_1 (range-select-node)` (-0.1%)
- `blink_perf.dom/remove_text_nodes_under_subtree_observer_html_1 (remove-text-nodes-under-subtree-observer)` (-0.5%)
- `blink_perf.dom/replace_text_with_dir_auto_html_1 (replace-text-with-dir-auto)` (0.2%)
- `blink_perf.dom/select_multiple_add_html_1 (select-multiple-add)` (-0.7%)
- `blink_perf.dom/select_open_picker_html_1 (select-open-picker)` (-1.7%)
- `blink_perf.dom/select_single_add_html_1 (select-single-add)` (0.1%)
- `blink_perf.dom/select_single_remove_html_1 (select-single-remove)` (-0.4%)
- `blink_perf.css/AtScopeAncestor_html_1 (AtScopeAncestor)` (1%)
- `blink_perf.css/AtScopeInsertion_html_1 (AtScopeInsertion)` (0.3%)
- `blink_perf.css/AtScope_html_1 (AtScope)` (-1.2%)
- `blink_perf.css/AttributeDescendantSelector_html_1 (AttributeDescendantSelector)` (-6.2%)
- `blink_perf.css/BigContainerQuery_html_1 (BigContainerQuery)` (0.3%)
- `blink_perf.css/ChangeStyleChildClassSelector_html_1 (ChangeStyleChildClassSelector)` (-0.7%)
- `blink_perf.css/ChangeStyleChildClassSelector_html_1 (Document::updateStyle)` (-1%)
- `blink_perf.css/ChangeStyleChildClassSelector_html_1 (Document::recalcStyle)` (-0.9%)
- `blink_perf.css/ChangeStyleChildElementSelectors_html_1 (ChangeStyleChildElementSelectors)` (2.2%)
- `blink_perf.css/ChangeStyleChildElementSelectors_html_1 (Document::updateStyle)` (1.5%)
- `blink_perf.css/ChangeStyleChildElementSelectors_html_1 (Document::recalcStyle)` (1.3%)
- `blink_perf.css/ChangeStyleCSSVariableRecalc_html_1 (ChangeStyleCSSVariableRecalc)` (-0%)
- `blink_perf.css/ChangeStyleCustomPropertyDeclaration_html_1 (ChangeStyleCustomPropertyDeclaration)` (-1.5%)
- `blink_perf.css/ChangeStyleElementSelector_html_1 (ChangeStyleElementSelector)` (0.4%)
- `blink_perf.css/ChangeStyleElementSelector_html_1 (Document::updateStyle)` (0%)
- `blink_perf.css/ChangeStyleElementSelector_html_1 (Document::recalcStyle)` (-0%)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (ChangeStyleGrandChildElementSelector)` (-1.8%)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (Document::updateStyle)` (0.4%)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (Document::recalcStyle)` (0.6%)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (Document::rebuildLayoutTree)` (0 ms with it off, 0.006 ms on)
- `blink_perf.css/ChangeStyleMultipleClassSelector_html_1 (ChangeStyleMultipleClassSelector)` (-0.9%)
- `blink_perf.css/ChangeStyleMultipleClassSelector_html_1 (Document::updateStyle)` (-0.3%)
- `blink_perf.css/ChangeStyleMultipleClassSelector_html_1 (Document::recalcStyle)` (-0.3%)
- `blink_perf.css/ChangeStyleMultipleClassSelector_html_1 (Document::rebuildLayoutTree)` (0 ms with it off, 0.006 ms on)
- `blink_perf.css/ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector_html_1 (ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector)` (-0.6%)
- `blink_perf.css/ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector_html_1 (Document::updateStyle)` (0%)
- `blink_perf.css/ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector_html_1 (Document::recalcStyle)` (-0%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (ChangeStyleNestedPseudoSelector)` (-0.8%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (Document::rebuildLayoutTree)` (-0.3%)
- `blink_perf.css/ChangeStyleNewRuleInExistingStylesheet_html_1 (ChangeStyleNewRuleInExistingStylesheet)` (1.4%)
- `blink_perf.css/ChangeStylePairOfNthChildSelector_html_1 (ChangeStylePairOfNthChildSelector)` (-2.9%)
- `blink_perf.css/ChangeStylePairOfNthChildSelector_html_1 (Document::updateStyle)` (-0.2%)
- `blink_perf.css/ChangeStylePairOfNthChildSelector_html_1 (Document::recalcStyle)` (0.3%)
- `blink_perf.css/ChangeStylePartialAttributeMatchingSelector_html_1 (ChangeStylePartialAttributeMatchingSelector)` (0%)
- `blink_perf.css/ChangeStylePartialAttributeMatchingSelector_html_1 (Document::updateStyle)` (0.6%)
- `blink_perf.css/ChangeStylePartialAttributeMatchingSelector_html_1 (Document::recalcStyle)` (0.4%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeSelector_html_1 (ChangeStyleQualifiedDataAttributeSelector)` (-2.1%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeSelector_html_1 (Document::updateStyle)` (-0.2%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeSelector_html_1 (Document::recalcStyle)` (-0%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (ChangeStyleQualifiedDataAttributeWithValueSelector)` (-1.2%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (Document::updateStyle)` (0.2%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (Document::recalcStyle)` (0.1%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (Document::rebuildLayoutTree)` (0 ms with it off, 0.006 ms on)
- `blink_perf.css/ChangeStyleShallowTree_html_1 (ChangeStyleShallowTree)` (0.3%)
- `blink_perf.css/ChangeStyleShallowTree_html_1 (Document::updateStyle)` (1.5%)
- `blink_perf.css/ChangeStyleShallowTree_html_1 (Document::recalcStyle)` (0.9%)
- `blink_perf.css/ChangeStyleSingleClassSelector_html_1 (ChangeStyleSingleClassSelector)` (0%)
- `blink_perf.css/ChangeStyleSingleClassSelector_html_1 (Document::updateStyle)` (0%)
- `blink_perf.css/ChangeStyleSingleClassSelector_html_1 (Document::recalcStyle)` (-0%)
- `blink_perf.css/ChangeStyleSingleClassSelector_html_1 (Document::rebuildLayoutTree)` (0.006 ms with it off, 0.006 ms on)
- `blink_perf.css/ChangeStyleSingleNthChildSelector_html_1 (ChangeStyleSingleNthChildSelector)` (1.6%)
- `blink_perf.css/ChangeStyleSingleNthChildSelector_html_1 (Document::updateStyle)` (1.8%)
- `blink_perf.css/ChangeStyleSingleNthChildSelector_html_1 (Document::recalcStyle)` (1.5%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (ChangeStyleSinglePseudoSelector)` (-1.3%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (Document::updateStyle)` (-1.4%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (Document::recalcStyle)` (-1.1%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (Document::rebuildLayoutTree)` (3%)
- `blink_perf.css/ChangeStyleUniversalSelector_html_1 (ChangeStyleUniversalSelector)` (0.4%)
- `blink_perf.css/ChangeStyleUniversalSelector_html_1 (Document::updateStyle)` (0.5%)
- `blink_perf.css/ChangeStyleUniversalSelector_html_1 (Document::recalcStyle)` (0.4%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeSelector_html_1 (ChangeStyleUnqualifiedDataAttributeSelector)` (0%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeSelector_html_1 (Document::updateStyle)` (-0.2%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeSelector_html_1 (Document::recalcStyle)` (-0.3%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (ChangeStyleUnqualifiedDataAttributeWithValueSelector)` (0%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (Document::updateStyle)` (-0.4%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (Document::recalcStyle)` (0%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (Document::rebuildLayoutTree)` (0.002 ms with it off, 0 ms on)
- `blink_perf.css/ChangeStyleUnrelatedAttributeSelector_html_1 (ChangeStyleUnrelatedAttributeSelector)` (-0.4%)
- `blink_perf.css/ChangeStyleUnrelatedAttributeSelector_html_1 (Document::updateStyle)` (0%)
- `blink_perf.css/ChangeStyleUnrelatedAttributeSelector_html_1 (Document::recalcStyle)` (-0.5%)
- `blink_perf.css/ClassDescendantSelector_html_1 (ClassDescendantSelector)` (0.3%)
- `blink_perf.css/ClassInvalidation_html_1 (ClassInvalidation)` (-0.7%)
- `blink_perf.css/CSSCountersCreate_html_1 (CSSCountersCreate)` (0.4%)
- `blink_perf.css/CSSCountersReversedCreate1_html_1 (CSSCountersReversedCreate1)` (3.3%)
- `blink_perf.css/CSSCountersReversedCreate2_html_1 (CSSCountersReversedCreate2)` (-0.3%)
- `blink_perf.css/CSSCountersReversedCreate3_html_1 (CSSCountersReversedCreate3)` (-0.9%)
- `blink_perf.css/CSSLogicalDirection_html_1 (CSSLogicalDirection)` (-0.4%)
- `blink_perf.css/CSSPropertySetterGetterMethods_html_1 (CSSPropertySetterGetterMethods)` (-0.5%)
- `blink_perf.css/CSSPropertySetterGetter_html_1 (CSSPropertySetterGetter)` (-0.8%)
- `blink_perf.css/CSSPropertyUpdateValue_html_1 (CSSPropertyUpdateValue)` (-0.7%)
- `blink_perf.css/CSSQuotesCreate_html_1 (CSSQuotesCreate)` (-0.3%)
- `blink_perf.css/CustomPropertiesCascade_html_1 (CustomPropertiesCascade)` (0.1%)
- `blink_perf.css/CustomPropertiesDependency_html_1 (CustomPropertiesDependency)` (0.2%)
- `blink_perf.css/CustomPropertiesIdenticalSets_html_1 (CustomPropertiesIdenticalSets)` (1%)
- `blink_perf.css/CustomPropertiesLargeRootSet_html_1 (CustomPropertiesLargeRootSet)` (-1.6%)
- `blink_perf.css/CustomPropertiesNonRootInheritance_html_1 (CustomPropertiesNonRootInheritance)` (0%)
- `blink_perf.css/CustomPropertiesPendingSubstitution_html_1 (CustomPropertiesPendingSubstitution)` (0.3%)
- `blink_perf.css/CustomPropertiesRootInheritance_html_1 (CustomPropertiesRootInheritance)` (-0.5%)
- `blink_perf.css/CustomPropertiesVarAlias_html_1 (CustomPropertiesVarAlias)` (-0.6%)
- `blink_perf.css/ExplicitInheritance_html_1 (ExplicitInheritance)` (-0%)
- `blink_perf.css/FocusUpdate_html_1 (FocusUpdate)` (6.1%)
- `blink_perf.css/HasDescendantInAncestorPositionInvalidation_html_1 (HasDescendantInAncestorPositionInvalidation)` (0.4%)
- `blink_perf.css/HasDescendantInvalidationAllSubjects_html_1 (HasDescendantInvalidationAllSubjects)` (-0.7%)
- `blink_perf.css/HasDescendantInvalidationMultipleSubjects_html_1 (HasDescendantInvalidationMultipleSubjects)` (-0.5%)
- `blink_perf.css/HasDescendantInvalidationWith1NonMatchingHasRule_html_1 (HasDescendantInvalidationWith1NonMatchingHasRule)` (0.7%)
- `blink_perf.css/HasDescendantInvalidationWithMultipleNonMatchingHasRules_html_1 (HasDescendantInvalidationWithMultipleNonMatchingHasRules)` (-0.2%)
- `blink_perf.css/HasDescendantInvalidationWithoutNonMatchingHasRule_html_1 (HasDescendantInvalidationWithoutNonMatchingHasRule)` (0.1%)
- `blink_perf.css/HasDescendantInvalidation_html_1 (HasDescendantInvalidation)` (-0.5%)
- `blink_perf.css/HasInvalidationFiltering_html_1 (HasInvalidationFiltering)` (0.3%)
- `blink_perf.css/HasSiblingDescendantInvalidationAllSubjects_html_1 (HasSiblingDescendantInvalidationAllSubjects)` (0.5%)
- `blink_perf.css/HasSiblingDescendantInvalidation_html_1 (HasSiblingDescendantInvalidation)` (0.1%)
- `blink_perf.css/HasSiblingInvalidationAllSubjects_html_1 (HasSiblingInvalidationAllSubjects)` (-0.1%)
- `blink_perf.css/HasSiblingInvalidation_html_1 (HasSiblingInvalidation)` (0.1%)
- `blink_perf.css/HighlightInheritanceRecalc_html_1 (HighlightInheritanceRecalc)` (0.1%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (HighlightInheritanceSelected)` (0.3%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (Document::updateStyle)` (0%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (Document::recalcStyle)` (0%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (LocalFrameView::RunPaintLifecyclePhase)` (0.6%)
- `blink_perf.css/ImplicitAtScopeInsertion_html_1 (ImplicitAtScopeInsertion)` (-1%)
- `blink_perf.css/ImplicitAtScopeMatching_html_1 (ImplicitAtScopeMatching)` (-18.5%)
- `blink_perf.css/ImplicitAtScope_html_1 (ImplicitAtScope)` (0.6%)
- `blink_perf.css/ImplicitScopeShared_html_1 (ImplicitScopeShared)` (-1.6%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (LoadBootstrapBlog)` (1%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (CSSParserImpl::parseStyleSheet.parse)` (-3.8%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (Document::updateStyle)` (1.6%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (Document::recalcStyle)` (1.8%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (Document::rebuildLayoutTree)` (-0.3%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (LoadMaterializeStarterPage)` (-0.5%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (CSSParserImpl::parseStyleSheet.parse)` (0.1%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (Document::updateStyle)` (0.4%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (Document::recalcStyle)` (0.5%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (LoadSemanticPageExample)` (0.2%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (CSSParserImpl::parseStyleSheet.parse)` (-0.1%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (Document::updateStyle)` (-0.3%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (Document::recalcStyle)` (-0.4%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (Document::rebuildLayoutTree)` (0.7%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (MixinInvalidationManyShadows)` (-0.1%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (StyleSheetCollection::updateMixins)` (0.2%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (StyleEngine::invalidateMixinDependentTreeScopes)` (-1.6%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (StyleSheetContents::rebuildRuleSetForMixins)` (-0.3%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (Document::recalcStyle)` (4.1%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (MixinInvalidationOneShadow)` (2.4%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (StyleSheetCollection::updateMixins)` (0%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (StyleEngine::invalidateMixinDependentTreeScopes)` (5.4%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (StyleSheetContents::rebuildRuleSetForMixins)` (2%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (Document::recalcStyle)` (3.6%)
- `blink_perf.css/MixinUnrelatedStyleChange_html_1 (MixinUnrelatedStyleChange)` (2.1%)
- `blink_perf.css/MixinUnrelatedStyleChange_html_1 (StyleSheetCollection::updateMixins)` (1.2%)
- `blink_perf.css/MixinUnrelatedStyleChange_html_1 (Document::recalcStyle)` (0.022 ms with it off, 0.039 ms on)
- `blink_perf.css/ModifySelectorText_html_1 (ModifySelectorText)` (3.1%)
- `blink_perf.css/NamedContainerLookup_html_1 (NamedContainerLookup)` (1.7%)
- `blink_perf.css/NestingIdentInvalidValue_html_1 (NestingIdentInvalidValue)` (0.4%)
- `blink_perf.css/NestingIdentKnownProperty_html_1 (NestingIdentKnownProperty)` (0.3%)
- `blink_perf.css/NestingIdentLeadingBraces_html_1 (NestingIdentLeadingBraces)` (2.3%)
- `blink_perf.css/NestingIdentNonProperty_html_1 (NestingIdentNonProperty)` (-0.6%)
- `blink_perf.css/PseudoClassSelectors_html_1 (PseudoClassSelectors)` (-0.3%)
- `blink_perf.css/ScrollbarPseudoSelector_html_1 (ScrollbarPseudoSelector)` (3.3%)
- `blink_perf.css/SelectorCountScaling_html_1 (SelectorCountScaling)` (1.9%)

</details>

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

Memory and script safety look fine: no new parsing of untrusted input, no IPC, nothing cross-origin. The clear and remove-a-file algorithms run script (beforeinput, input, change) only from a default event handler on a trusted click or key, never during style or layout; after beforeinput they re-check that the button is shown, or that the file is still in the list, and every object they touch is garbage-collected and held on the stack. The file list is rebuilt in the user agent shadow tree only from SetFiles, the multiple and clearable attributes, focus, blur and the arrow keys; DisabledAttributeChanged, which can run while a fieldset's descendants are walked, only restyles the remove buttons. The style callbacks only read the host's state and the clear button's computed style. The StyleResolver change only keeps collecting outer-scope rules for elements in a ::file-item's shadow tree, behind the flag. Writer's finding: a page can style ::file-item and replace a remove button's `content` with any string, so it can draw text beside or over a real file's name, and the forced ellipsis can be bypassed (overflow, white-space and others aren't locked). Independent review: ok, with conditions. A page can draw any text or image in a ::file-item (its ::before/::after, its content, or its remove button's content), beside or in place of the real name, and can cut a name off with no ellipsis. That adds no new power: a page can already make the file control show any name by setting input.files to files it made, draw text in the control with input[type=file]::before, or replace the control with its own; the names a file control draws are not a trusted record of what the user picked, the OS file picker is. The remove and clear buttons act only on trusted input, behind a cancelable beforeinput, and can only remove files, never add one or open the picker. Conditions: (1) the html.css comment now says the !important only matches the control's own rule (done); (2) the spec's Security and privacy considerations should say drawn names and ::file-list/::file-item are author-stylable presentation, not a trusted indicator (done in the spec, d41dc69). An earlier change, which makes the file control's extra boxes only when the attribute is there, had an independent review: ok.

The last change adds `:clearable`, which matches while the clear button is shown. That depends only on the attribute and on whether the control has a value, which script in the page can already read. It had an independent review, and what that found is fixed.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
