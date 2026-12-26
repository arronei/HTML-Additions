# Fielderror element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 172/213 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. when.html and which.html stopped with a timeout, so their 41 subtests count as not passed. web_tests: New failures: wpt_internal/fielderror-element/pointer.html. 16 of the patch's 17 own web test files pass.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/fielderror-element`.

Ran 2026-12-26 05:35 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

17 tests: 14 passed, 3 failed.

### Didn't pass or didn't run

- `fielderror-element/tests/when.html`: **failed** (TIMEOUT). The file stopped with a timeout before it reported any subtest.
  <details><summary>Log excerpt</summary>

  <pre>harness TIMEOUT: The runner timed out.</pre>

  </details>
- `fielderror-element/tests/which.html`: **failed** (TIMEOUT). The file stopped with a timeout before it reported any subtest.
  <details><summary>Log excerpt</summary>

  <pre>harness TIMEOUT: The runner timed out.</pre>

  </details>
- `wpt_internal/fielderror-element/pointer.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] leaving the field with the Tab key shows the message even if a pointer happens to be pressed
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] the message waits for the activation behavior of the click too, such as a submission
    assert_object_equals: the click event&#39;s activation behavior, which submits the other form, is part of the wait (#when) expected property &quot;click&quot; missing
  [FAIL] a message waits for the click also when the message of another control is showing
    assert_object_equals: each control waits for the click for itself, also when another message shows already (#when) expected property &quot;change&quot; missing</pre>

  </details>

<details markdown="1"><summary>14 passed</summary>

- `fielderror-element/tests/accessibility.html` (4/4 subtests)
- `fielderror-element/tests/focus.html` (4/4 subtests)
- `fielderror-element/tests/idl.html` (11/11 subtests)
- `fielderror-element/tests/live-updates.html` (52/52 subtests)
- `fielderror-element/tests/parsing.html` (4/4 subtests)
- `fielderror-element/tests/pointer.html` (14/14 subtests)
- `fielderror-element/tests/reftests/browser-message-direction.html` (1/1 subtests)
- `fielderror-element/tests/reftests/browser-message.html` (1/1 subtests)
- `fielderror-element/tests/rendering.html` (10/10 subtests)
- `fielderror-element/tests/report-validity.html` (19/19 subtests)
- `fielderror-element/tests/reset.html` (8/8 subtests)
- `fielderror-element/tests/submission.html` (23/23 subtests)
- `fielderror-element/tests/trees.html` (5/5 subtests)
- `fielderror-element/tests/what.html` (16/16 subtests)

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

- No new IPC, no cross-origin data, no parsing of untrusted input in C++ beyond splitting the match attribute with SpaceSplitString and comparing tokens with EqualIgnoringAsciiCase (no indexing).
- GC objects are held with Member/WeakMember and traced; the registry is a `Supplement<Document>`, the wait listener is a NativeEventListener added to and removed from the window, and the end of the wait is posted with WrapWeakPersistent.
- No script runs during style or layout: :reported only reads state, and the shadow text and lang are updated at the start of UpdateStyleAndLayoutTreeForThisDocument (under ScriptForbiddenScope, guarded by StateAllowsTreeMutations), like the scheduled shadow tree creations there; Text changes in a UA shadow tree dispatch no events.
- The bubble decision updates style and layout from ShowValidationMessage, which already updates layout and may focus (and so run script) just before.
- The page learns nothing new: the shown text is validationMessage, which script can already read; the span's lang reveals the browser language, as validationMessage's wording already does (spec #security-privacy).
- Independent review: ok.
- All work stays in the renderer, with no IPC and no new data leaving the page: the browser message it shows is the control's validationMessage, which script can already read.
- It lives in a closed user agent shadow tree, and for resolves only inside the fielderror's own tree scope, so nothing crosses a shadow boundary or origin.
- Garbage-collected state is traced or weak, and DOM changes run under ScriptForbiddenScope at the point where base already builds UA shadow trees.
- The review fixed a redundant accessibility-invalidation loop and a possible DCHECK during accessibility serialization.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
