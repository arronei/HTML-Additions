# Linked form controls: the `link` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 211/211 proposal tests; web_tests: All 9 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/linked-form-controls`.

Ran 2027-01-01 23:24 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 1 minutes.

21 tests: 17 passed, 4 skipped.

### Didn't pass or didn't run

- `wpt_internal/linked-form-controls/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/linked-form-controls/manual/user-setting-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/linked-form-controls/manual/input-methods-and-drop-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/linked-form-controls/manual/autofill-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>17 passed</summary>

- `linked-form-controls/tests/examples.https.html` (5/5 subtests)
- `linked-form-controls/tests/form-submission.html` (60/60 subtests)
- `linked-form-controls/tests/idl.html` (15/15 subtests)
- `linked-form-controls/tests/keyboard-navigation.html` (41/41 subtests)
- `linked-form-controls/tests/link-groups.html` (22/22 subtests)
- `linked-form-controls/tests/paste.https.html` (30/30 subtests)
- `linked-form-controls/tests/select.html` (8/8 subtests)
- `linked-form-controls/tests/typing.html` (30/30 subtests)
- `wpt_internal/linked-form-controls/typing.html`
- `wpt_internal/linked-form-controls/examples.https.html`
- `wpt_internal/linked-form-controls/form-submission.html`
- `wpt_internal/linked-form-controls/link-groups.html`
- `wpt_internal/linked-form-controls/edge-cases.html`
- `wpt_internal/linked-form-controls/idl.html`
- `wpt_internal/linked-form-controls/keyboard-navigation.html`
- `wpt_internal/linked-form-controls/select.html`
- `wpt_internal/linked-form-controls/paste.https.html`

</details>

## Memory safety

**Passed**: 126 tests ran as expected (112 passed, 14 didn't), 2 didn't: 2 of them also fail without the feature.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2027-01-01 23:24 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 3.5 minutes.

133 tests: 112 passed, 5 skipped, 14 expected failures, 2 known failures.

### Didn't pass or didn't run

- `external/wpt/input-events/input-events-get-target-ranges.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Actions other than deletion should have current selection as target ranges.
  +  assert_array_equals: Expected: test2-5-test2-5,test2a-0-test2a-6,b-0-b-1; Actual: test2-0-test2-0,atest2-0-atest2-6,b-0-b-1. expected property 0 to be &quot;test2-5-test2-5&quot; but got &quot;test2-0-test2-0&quot; (expected array [&quot;test2-5-test2-5&quot;, &quot;test2a-0-test2a-6&quot;, &quot;b-0-b-1&quot;] got [&quot;test2-0-test2-0&quot;, &quot;atest2-0-atest2-6&quot;, &quot;b-0-b-1&quot;])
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
- `external/wpt/input-events/input-events-get-target-ranges-during-and-after-dispatch.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check consistency of getTargetRanges() result between during propagation and after propagation
  +  assert_equals: getTargetRanges() of beforeinput event should keep returning the same array of ranges even after its propagation expected &quot;[{(#text \\&quot;ac\\&quot;, 1) - (#text \\&quot;ac\\&quot;, 2)},]&quot; but got &quot;[]&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Backspace,ol`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: FAIL TIMEOUT CRASH.
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Backspace,ul`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: FAIL TIMEOUT CRASH.
- `external/wpt/input-events/input-events-get-target-ranges-non-collapsed-selection.tentative.html?Delete`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Delete,ol`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: FAIL TIMEOUT CRASH.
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
- `external/wpt/input-events/input-events-get-target-ranges-non-collapsed-selection.tentative.html?Backspace`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Delete,ul`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: FAIL TIMEOUT CRASH.
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-element-and-another-list.tentative.html?Delete`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-element-and-another-list.tentative.html?Backspace`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-elements.tentative.html?Backspace`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-elements.tentative.html?Delete`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-non-collapsed-selection.tentative.html?TypingA`: **skipped**. Chromium's test expectations skip it on this platform.
- `wpt_internal/linked-form-controls/manual/user-setting-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/linked-form-controls/manual/input-methods-and-drop-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/linked-form-controls/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/linked-form-controls/manual/autofill-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>112 passed</summary>

- `wpt_internal/linked-form-controls/idl.html`
- `wpt_internal/linked-form-controls/keyboard-navigation.html`
- `wpt_internal/linked-form-controls/form-submission.html`
- `wpt_internal/linked-form-controls/edge-cases.html`
- `wpt_internal/linked-form-controls/paste.https.html`
- `wpt_internal/linked-form-controls/link-groups.html`
- `wpt_internal/linked-form-controls/typing.html`
- `wpt_internal/linked-form-controls/select.html`
- `wpt_internal/linked-form-controls/examples.https.html`
- `external/wpt/input-events/textarea-insertfrompaste-type-inputevent-data-withnewline-atend.html`
- `external/wpt/input-events/input-events-delete-selection.html`
- `external/wpt/input-events/input-events-arrow-key-on-number-input-prevent-default.html`
- `external/wpt/input-events/idlharness.window.html`
- `external/wpt/input-events/contenteditable-insertfrompaste-type-inputevent-data.html`
- `external/wpt/input-events/input-events-spin-button-click-on-number-input-delete-document.html`
- `external/wpt/input-events/input-events-exec-command.html`
- `external/wpt/input-events/input-events-range-exceptions.tentative.html`
- `external/wpt/input-events/textarea-insertfrompaste-type-inputevent-data-withnewline-atstart.html`
- `external/wpt/input-events/select-event-drag-remove.html`
- `external/wpt/input-events/input-events-arrow-key-on-number-input-delete-document.html`
- `external/wpt/input-events/input-events-get-target-ranges-deleting-range-across-editing-host-boundaries.tentative.html`
- `external/wpt/input-events/input-events-spin-button-click-on-number-input.html`
- `external/wpt/input-events/textarea-insertfrompaste-type-inputevent-data.html`
- `external/wpt/input-events/input-events-spin-button-click-on-number-input-prevent-default.html`
- `external/wpt/input-events/input-events-arrow-key-on-number-input.html`
- `external/wpt/input-events/table-selection-crash.html`
- `external/wpt/input-events/input-events-get-target-ranges-shadow-dom.html`
- `external/wpt/html/semantics/forms/textfieldselection/textarea-setRangeText-utf16-code-unit-crash.html`
- `external/wpt/html/semantics/forms/textfieldselection/textfieldselection-setSelectionRange.html`
- `external/wpt/html/semantics/forms/textfieldselection/setRangeText-repaint-input.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-not-application-textarea.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-start-end.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection.html`
- `external/wpt/html/semantics/forms/textfieldselection/setSelectionRange.html`
- `external/wpt/html/semantics/forms/textfieldselection/textarea-selection-while-parsing.xhtml`
- `external/wpt/html/semantics/forms/textfieldselection/setRangeText-repaint-textarea.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-start-end-extra.html`
- `external/wpt/html/semantics/forms/textfieldselection/textfieldselection-setRangeText.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-readonly-keyboard.tentative.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-not-application.html?default`
- `external/wpt/html/semantics/forms/textfieldselection/selection-set-value-after-focus.html`
- `external/wpt/html/semantics/forms/textfieldselection/defaultSelection.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-after-content-change.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-preserved-after-text-password-type-change.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-value-interactions.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-not-application.html?week,month`
- `external/wpt/html/semantics/forms/textfieldselection/select-event.html`
- `external/wpt/html/semantics/forms/the-form-element/form-indexed-element-shadow.html`
- `external/wpt/html/semantics/forms/the-form-element/form-length.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-reflection.html`
- `external/wpt/html/semantics/forms/the-form-element/form-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-nameditem-01.html`
- `external/wpt/html/semantics/forms/the-form-element/form-autocomplete.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-submission-with-base-url.html`
- `external/wpt/html/semantics/forms/the-form-element/form-requestsubmit.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-in-inactive-document-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-interfaces-01.html`
- `external/wpt/html/semantics/forms/the-form-element/form-attribute-form-owner.html`
- `external/wpt/html/semantics/forms/the-form-element/form-controls-nested-id-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-matches.html`
- `external/wpt/html/semantics/forms/the-form-element/form-nameditem.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-form-owner.html`
- `external/wpt/html/semantics/forms/the-form-element/form-controls-id-removal-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-check-validity-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-sameobject.html`
- `external/wpt/html/semantics/forms/the-form-element/form-indexed-element.html`
- `external/wpt/html/semantics/forms/the-form-element/form-indexed-property-names.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-nameditem-02.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-submission.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-filter.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-reflection-with-base-url.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`

</details>

## Regressions

**Passed**: 117 tests ran as expected (103 passed, 14 didn't), 2 didn't: 2 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2027-01-01 23:24 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 2 minutes.

120 tests: 103 passed, 1 skipped, 14 expected failures, 2 known failures.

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
- `external/wpt/input-events/input-events-get-target-ranges.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Actions other than deletion should have current selection as target ranges.
  +  assert_array_equals: Expected: test2-5-test2-5,test2a-0-test2a-6,b-0-b-1; Actual: test2-0-test2-0,atest2-0-atest2-6,b-0-b-1. expected property 0 to be &quot;test2-5-test2-5&quot; but got &quot;test2-0-test2-0&quot; (expected array [&quot;test2-5-test2-5&quot;, &quot;test2a-0-test2a-6&quot;, &quot;b-0-b-1&quot;] got [&quot;test2-0-test2-0&quot;, &quot;atest2-0-atest2-6&quot;, &quot;b-0-b-1&quot;])
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-element-and-another-list.tentative.html?Backspace`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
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
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Backspace,ol`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: TIMEOUT CRASH FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Backspace,ul`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: TIMEOUT CRASH FAIL.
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
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Delete,ol`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: TIMEOUT CRASH FAIL.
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
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Delete,ul`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: TIMEOUT CRASH FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-element-and-another-list.tentative.html?Delete`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-during-and-after-dispatch.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check consistency of getTargetRanges() result between during propagation and after propagation
  +  assert_equals: getTargetRanges() of beforeinput event should keep returning the same array of ranges even after its propagation expected &quot;[{(#text \\&quot;ac\\&quot;, 1) - (#text \\&quot;ac\\&quot;, 2)},]&quot; but got &quot;[]&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-non-collapsed-selection.tentative.html?Delete`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-elements.tentative.html?Backspace`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-elements.tentative.html?Delete`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-non-collapsed-selection.tentative.html?Backspace`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-non-collapsed-selection.tentative.html?TypingA`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>103 passed</summary>

- `external/wpt/input-events/input-events-range-exceptions.tentative.html`
- `external/wpt/input-events/textarea-insertfrompaste-type-inputevent-data-withnewline-atend.html`
- `external/wpt/input-events/input-events-arrow-key-on-number-input-prevent-default.html`
- `external/wpt/input-events/input-events-spin-button-click-on-number-input-prevent-default.html`
- `external/wpt/input-events/idlharness.window.html`
- `external/wpt/input-events/contenteditable-insertfrompaste-type-inputevent-data.html`
- `external/wpt/input-events/textarea-insertfrompaste-type-inputevent-data.html`
- `external/wpt/input-events/input-events-arrow-key-on-number-input.html`
- `external/wpt/input-events/input-events-get-target-ranges-shadow-dom.html`
- `external/wpt/input-events/input-events-spin-button-click-on-number-input-delete-document.html`
- `external/wpt/input-events/input-events-delete-selection.html`
- `external/wpt/input-events/input-events-get-target-ranges-deleting-range-across-editing-host-boundaries.tentative.html`
- `external/wpt/input-events/select-event-drag-remove.html`
- `external/wpt/input-events/table-selection-crash.html`
- `external/wpt/input-events/textarea-insertfrompaste-type-inputevent-data-withnewline-atstart.html`
- `external/wpt/input-events/input-events-exec-command.html`
- `external/wpt/input-events/input-events-arrow-key-on-number-input-delete-document.html`
- `external/wpt/input-events/input-events-spin-button-click-on-number-input.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-in-inactive-document-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-controls-nested-id-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-autocomplete.html`
- `external/wpt/html/semantics/forms/the-form-element/form-controls-id-removal-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-check-validity-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-interfaces-01.html`
- `external/wpt/html/semantics/forms/the-form-element/form-nameditem.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-filter.html`
- `external/wpt/html/semantics/forms/the-form-element/form-indexed-element.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-nameditem-01.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-matches.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-form-owner.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-reflection-with-base-url.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-nameditem-02.html`
- `external/wpt/html/semantics/forms/the-form-element/form-requestsubmit.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-submission-with-base-url.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-submission.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-sameobject.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action.html`
- `external/wpt/html/semantics/forms/the-form-element/form-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-form-element/form-length.html`
- `external/wpt/html/semantics/forms/the-form-element/form-indexed-property-names.html`
- `external/wpt/html/semantics/forms/the-form-element/form-attribute-form-owner.html`
- `external/wpt/html/semantics/forms/the-form-element/form-indexed-element-shadow.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-reflection.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection.html`
- `external/wpt/html/semantics/forms/textfieldselection/setSelectionRange.html`
- `external/wpt/html/semantics/forms/textfieldselection/setRangeText-repaint-textarea.html`
- `external/wpt/html/semantics/forms/textfieldselection/textarea-setRangeText-utf16-code-unit-crash.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-readonly-keyboard.tentative.html`
- `external/wpt/html/semantics/forms/textfieldselection/select-event.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-start-end.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-start-end-extra.html`
- `external/wpt/html/semantics/forms/textfieldselection/textfieldselection-setRangeText.html`
- `external/wpt/html/semantics/forms/textfieldselection/setRangeText-repaint-input.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-after-content-change.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-set-value-after-focus.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-not-application.html?week,month`
- `external/wpt/html/semantics/forms/textfieldselection/textfieldselection-setSelectionRange.html`
- `external/wpt/html/semantics/forms/textfieldselection/textarea-selection-while-parsing.xhtml`
- `external/wpt/html/semantics/forms/textfieldselection/defaultSelection.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-not-application.html?default`
- `external/wpt/html/semantics/forms/textfieldselection/selection-value-interactions.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-preserved-after-text-password-type-change.html`
- `external/wpt/html/semantics/forms/textfieldselection/selection-not-application-textarea.html`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy. A story that gives a number only with the feature off fails its suite.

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

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
