# The `reveal` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

186/187 proposal tests; web_tests: 8 tests ran as expected, 3 didn't: New failures: wpt_internal/reveal-attribute/css.html, wpt_internal/reveal-attribute/hiding.html, wpt_internal/reveal-attribute/edge-cases.html

Ran 2026-12-25 01:38 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), in 1 minutes.

25 tests: 17 passed, 4 skipped, 4 failed.

#### Didn't pass or didn't run

- `reveal-attribute/tests/css.html`: **failed** (7/8 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  author rules with ::reveal style the reveal button, as seen by getComputedStyle()
  assert_equals: ::reveal represents the reveal button, so the author&#39;s color should apply to it (#the-reveal-pseudo-element) expected &quot;rgb(102, 51, 153)&quot; but got &quot;&quot;</pre>

  </details>
- `wpt_internal/reveal-attribute/css.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] author rules with ::reveal style the reveal button, as seen by getComputedStyle()
    assert_equals: ::reveal represents the reveal button, so the author&#39;s color should apply to it (#the-reveal-pseudo-element) expected &quot;rgb(102, 51, 153)&quot; but got &quot;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/reveal-attribute/hiding.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 1 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] the password stays revealed while the user types and deletes
    assert_equals: precondition: the typed character is in the value expected &quot;hunter2x&quot; but got &quot;xhunter2&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/reveal-attribute/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] typing while the reveal button is focused types in the field
    assert_equals: another key goes to the field expected &quot;hunter2x&quot; but got &quot;xhunter2&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/reveal-attribute/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/reveal-attribute/manual/password-field-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/reveal-attribute/manual/masked-field-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/reveal-attribute/manual/reveal-button-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>17 passed</summary>

- `reveal-attribute/tests/events.html` (20/20 subtests)
- `reveal-attribute/tests/examples.html` (8/8 subtests)
- `reveal-attribute/tests/hiding.html` (53/53 subtests)
- `reveal-attribute/tests/idl.html` (34/34 subtests)
- `reveal-attribute/tests/listener-exceptions.html` (3/3 subtests)
- `reveal-attribute/tests/masked.html` (50/50 subtests)
- `reveal-attribute/tests/rendering.html` (3/3 subtests)
- `reveal-attribute/tests/type-clipboard.https.html` (3/3 subtests)
- `reveal-attribute/tests/type.html` (5/5 subtests)
- `wpt_internal/reveal-attribute/idl.html`
- `wpt_internal/reveal-attribute/events.html`
- `wpt_internal/reveal-attribute/examples.html`
- `wpt_internal/reveal-attribute/type.html`
- `wpt_internal/reveal-attribute/masked.html`
- `wpt_internal/reveal-attribute/rendering.html`
- `wpt_internal/reveal-attribute/type-clipboard.https.html`
- `wpt_internal/reveal-attribute/listener-exceptions.html`

</details>

### Memory safety: Not passed

410 tests ran as expected (408 passed, 2 didn't), 22 didn't: 19 of them also fail without the feature. New failures: wpt_internal/reveal-attribute/edge-cases.html, wpt_internal/reveal-attribute/hiding.html, wpt_internal/reveal-attribute/css.html Rechecked 2026-12-25: 1 of the failures excused as also failing without the feature pass once every proposal feature is off, so they are new failures in the combined build (this patch or another; the next build checks which).

Ran 2026-12-25 01:38 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), in 7.6 minutes.

440 tests: 408 passed, 8 skipped, 2 expected failures, 18 known failures, 4 failed.

#### Didn't pass or didn't run

- `fast/forms/text/input-appearance-preventDefault.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC021075E0 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/reveal-attribute/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] typing while the reveal button is focused types in the field
    assert_equals: another key goes to the field expected &quot;hunter2x&quot; but got &quot;xhunter2&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/reveal-attribute/hiding.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 1 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] the password stays revealed while the user types and deletes
    assert_equals: precondition: the typed character is in the value expected &quot;hunter2x&quot; but got &quot;xhunter2&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/reveal-attribute/css.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] author rules with ::reveal style the reveal button, as seen by getComputedStyle()
    assert_equals: ::reveal represents the reveal button, so the author&#39;s color should apply to it (#the-reveal-pseudo-element) expected &quot;rgb(102, 51, 153)&quot; but got &quot;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `fast/forms/text/input-text-self-emptying-click.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC021073E8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-appearance-bkcolor.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC0210F240 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-no-renderer.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC0210E698 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/search/search-rtl.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C0210B710 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/search/search-display-none-cancel-button.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02107908 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-appearance-selection.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02115E30 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur-with-click.html`: **known failure** (FAIL FAIL FAIL FAIL). Fails on this PC without any patch (checked 2026-12-16: pointer and drag input tests on the-input-element, failing in builds with and without matchvalue.)
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Checkboxes should clear :active when the user tabs away from them while pressing it with a pointing device
    assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Radios should clear :active when the user tabs away from them while pressing it with a pointing device
    assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Checkboxes should clear :active when the user tabs away from them while pressing the parent label with a pointing device
    assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Radios should clear :active when the user tabs away from them while pressing the parent label with a pointing device
    assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Checkboxes should clear :active when the user tabs away from them while pressing the following label with a pointing device
    assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Radios should clear :active when the user tabs away from them while pressing the following label with a pointing device
    assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/click-user-gesture.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Fails on this PC without any patch (checked 2026-12-16: pointer and drag input tests on the-input-element, failing in builds with and without matchvalue.)
- `fast/forms/text/text-input-vertical-lr.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC0210DC70 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-drag.optional.window.html`: **known failure** (FAIL FAIL FAIL FAIL). Fails on this PC without any patch (checked 2026-12-16: pointer and drag input tests on the-input-element, failing in builds with and without matchvalue.)
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Dragging the thumb to the other end and releasing outside the switch toggles it
    assert_true: expected true got false
  [FAIL] Dragging the thumb of a switch that is on to the other end and releasing outside the switch toggles it
    assert_false: expected false got true
  [FAIL] Dragging the thumb to the other end and back does not fire a click event
    assert_false: expected false got true
  [FAIL] Setting checked during a drag stops the drag
    assert_true: expected true got false
  [FAIL] Dragging the thumb of a right-to-left switch from right to left toggles it
    assert_true: expected true got false
  [FAIL] Dragging the thumb of a vertical switch from top to bottom toggles it
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `fast/forms/text/input-text-scroll-left-on-blur.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02112B20 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-appearance-focus.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02107998 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-appearance-default-bkcolor.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC0210B4A8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-text-click-inside.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC0210AF78 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-text-click-outside.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02103558 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/text-input-autofilled.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC0210AD38 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/text-font-height-mismatch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [35068:19724:1224/172612.197:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:17] ..\..\third_party\skia\src\ports\SkTypeface_win_dw.cpp(325) : error 0x80004002: 
  [35068:19724:1224/172612.197:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:34] No such interface supported
  There are 1 documents currently alive:
  - Document 00007EDC02104000 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/text-input-vertical-rl.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC0210D018 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: PASS TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E84023CD878 URL: about:blank?reset-web-test
  #EOF</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-02.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC0210D488 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/event-select-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/selection-pointer.html`: **skipped**. Chromium's TestExpectations skips it: Disable top flakes trigger step failure on builders (`crbug.com/1386214 [ Win ] external/wpt/html/semantics/forms/the-input-element/selection-pointer.html [ Skip Timeout ]`)
- `external/wpt/html/semantics/forms/the-input-element/disabled-click-picker-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/file-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/reveal-attribute/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/reveal-attribute/manual/password-field-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/reveal-attribute/manual/reveal-button-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/reveal-attribute/manual/masked-field-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>408 passed</summary>

- `wpt_internal/reveal-attribute/rendering.html`
- `wpt_internal/reveal-attribute/events.html`
- `wpt_internal/reveal-attribute/listener-exceptions.html`
- `wpt_internal/reveal-attribute/masked.html`
- `wpt_internal/reveal-attribute/idl.html`
- `wpt_internal/reveal-attribute/type.html`
- `wpt_internal/reveal-attribute/examples.html`
- `wpt_internal/reveal-attribute/type-clipboard.https.html`
- `external/wpt/html/semantics/forms/the-input-element/auto-direction-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password.html`
- `external/wpt/html/semantics/forms/the-input-element/files.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-null.html`
- `external/wpt/html/semantics/forms/the-input-element/search_input.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/input-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/number-invalid-scientific-key-events.html`
- `external/wpt/html/semantics/forms/the-input-element/time-2.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-button.html`
- `external/wpt/html/semantics/forms/the-input-element/reset.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-remove-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-attempt-focus-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/time-focus-dynamic-value-change.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-03.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/input-willvalidate.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-added-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-nan.html`
- `external/wpt/html/semantics/forms/the-input-element/number-does-not-render-if-invalid-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/number-renders-even-if-invalid-typed.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-same-type.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-text-to-file-to-text.html`
- `external/wpt/html/semantics/forms/the-input-element/dynamic-value-update.html`
- `external/wpt/html/semantics/forms/the-input-element/telephone.html`
- `external/wpt/html/semantics/forms/the-input-element/email-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/invalid-datalist-options-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-file-input-click-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-list.html`
- `external/wpt/html/semantics/forms/the-input-element/date-readonly-keyboard.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/input-stepup.html`
- `external/wpt/html/semantics/forms/the-input-element/selection-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/time.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-in-keypress-listener.html`
- `external/wpt/html/semantics/forms/the-input-element/default-type.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/input-text-overflow-ellipsis-scroll.html`
- `external/wpt/html/semantics/forms/the-input-element/date-time-with-trusted-types.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-05.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-float.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime.html`
- `external/wpt/html/semantics/forms/the-input-element/radio.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/month.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-activation.window.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-empty-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-disabled-readonly.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-first-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change.html`
- `external/wpt/html/semantics/forms/the-input-element/range-remove-on-mousedown.html`
- `external/wpt/html/semantics/forms/the-input-element/change-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/input-validationmessage.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-focusable-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-untrusted-event.html`
- `external/wpt/html/semantics/forms/the-input-element/range-2.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-file-to-text-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-input-element/time-datalist-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-keyboard-navigation-order.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-groupname-case.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch.window.html`
- `external/wpt/html/semantics/forms/the-input-element/email.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/input-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-input-element/number-lang-change.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/maxlength-number.html`
- `external/wpt/html/semantics/forms/the-input-element/large-step-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-touch-events-without-touches-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/minlength.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-crlf.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/button.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-disconnected-group-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/input-form-detach-style-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/image01.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute_v_flag.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-input-cancel.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-prevented-default.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-checked.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-value-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/selection.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-during-activation-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-nonexistent.html`
- `external/wpt/html/semantics/forms/the-input-element/week.html`
- `external/wpt/html/semantics/forms/the-input-element/required_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-reentrant-blur.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-being-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/range-restore-oninput-onchange-event.https.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-04.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/change-to-empty-value.html`
- `external/wpt/html/semantics/forms/the-input-element/date.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-double-activate-pseudo.html`
- `external/wpt/html/semantics/forms/the-input-element/input-height.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/password.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/range-drag-after-selection.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-cr.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focused-and-scrolled-into-view.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validity.html`
- `external/wpt/html/semantics/forms/the-input-element/clone.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-value.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-defaultIndeterminate.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-01.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update-no-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-labels.html`
- `external/wpt/html/semantics/forms/the-input-element/number-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-dirty-flag.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown.html`
- `external/wpt/html/semantics/forms/the-input-element/url.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-morphed.html`
- `external/wpt/html/semantics/forms/the-input-element/image-click-form-data.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/checked.xhtml`
- `external/wpt/html/semantics/forms/the-input-element/valueMode.html`
- `external/wpt/html/semantics/forms/the-input-element/image-width-height.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-cross-origin-iframe.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-duplicate-id-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner-reset.html`
- `external/wpt/html/semantics/forms/the-input-element/password-delete-space.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden-charset-case-sensitive.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-submit.html`
- `external/wpt/html/semantics/forms/the-input-element/defaultValue-clobbering.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-trailing-zeros.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-02.html`
- `external/wpt/html/semantics/forms/the-input-element/input-whitespace.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/color.html`
- `external/wpt/html/semantics/forms/the-input-element/input-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/input-importNode-to-detached-document-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-number-rtl-invalid-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/file-input-reset-shared-file-list.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/color-attributes.window.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local.html`
- `external/wpt/html/semantics/forms/the-input-element/number-constraint-validation.html`
- `external/wpt/html/semantics/forms/the-input-element/color.window.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/cloning-steps.html`
- `external/wpt/html/semantics/forms/the-input-element/text.html`
- `external/wpt/html/semantics/forms/the-input-element/input-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-realignment.html`
- `external/wpt/html/semantics/forms/the-input-element/number.html`
- `external/wpt/html/semantics/forms/the-input-element/range.html`
- `external/wpt/html/semantics/forms/the-input-element/input-width.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-does-not-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-multiple-selected.html`
- `external/wpt/html/semantics/forms/the-input-element/range-setattribute-value.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-add-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-user-gesture.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/email-value-idn.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password-when-parent-has-spellcheck-attr-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-seconds-leading-zeroes.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `fast/forms/password/password-doubleclick-selection.html`
- `fast/forms/password/password-non-empty.html`
- `fast/forms/password/password-alt-f8.html`
- `fast/forms/password/password-losing-focus.html`
- `fast/forms/password/password-mismatched_glyph.html`
- `fast/forms/password/password-small-size-alt-f8.html`
- `fast/forms/password/password-length-emoji.html`
- `fast/forms/password/password-alt-f8-twice.html`
- `fast/forms/password/password-no-reveal-button.html`
- `fast/forms/password/password-small-size.html`
- `fast/forms/password/password-eye-icon-zoom-0.5x.html`
- `fast/forms/password/password-eye-icon-zoom-4x.html`
- `fast/forms/password/password-eye-icon-font-size-48px.html`
- `fast/forms/password/password-placeholder-text-security.html`
- `fast/forms/password/password-eye-icon-font-size-4px.html`
- `fast/forms/password/password-with-csp.html`
- `fast/forms/password/password-script.html`
- `fast/forms/search/search-hidden-cancel-button.html`
- `fast/forms/search/search-shaking-text.html`
- `fast/forms/search/search-cancel-button-events.html`
- `fast/forms/search/intrinsic-search-width-with-decoration-border-padding.html`
- `fast/forms/search/search-appearance-cancel-button-transform.html`
- `fast/forms/search/search-appearance-vertical-rl.html`
- `fast/forms/search/search-abs-pos-cancel-button.html`
- `fast/forms/search/search-delete-while-cancel-button-clicked.html`
- `fast/forms/search/input-search-press-escape-key.html`
- `fast/forms/search/search-results-attribute.html`
- `fast/forms/search/search-cancel-button-vertical.html`
- `fast/forms/search/search-cancel-in-invisible-elements.html`
- `fast/forms/search/search-dialog-escape.html`
- `fast/forms/search/search-change-type-before-onsearch.html`
- `fast/forms/search/search-scroll-hidden-decoration-container-crash.html`
- `fast/forms/search/search-disabled-readonly.html`
- `fast/forms/search/search-zoomed.html`
- `fast/forms/search/search-hide-decoration-container-crash.html`
- `fast/forms/search/search-cancel-button-mouseup.html`
- `fast/forms/search/search-hide-cancel-on-cancel.html`
- `fast/forms/search/search-content-url-crash.html`
- `fast/forms/search/search-transformed.html`
- `fast/forms/search/search-type-change-crash.html`
- `fast/forms/search/searchfield-heights.html`
- `fast/forms/search/search-vertical-alignment.html`
- `fast/forms/search/search-placeholder-value-changed.html`
- `fast/forms/search/search-click-in-placeholder.html`
- `fast/forms/search/search-broken-by-container-style.html`
- `fast/forms/search/search-change-type-onsearch.html`
- `fast/forms/search/search-autoscroll-hidden-decoration-container-crash.html`
- `fast/forms/search/search-appearance-vertical-lr.html`
- `fast/forms/search/search-setrangetext.html`
- `fast/forms/search/search-cancel-button-style-sharing.html`
- `fast/forms/search/disabled-search-input.html`
- `fast/forms/search/search-setrangetext-noevents.html`
- `fast/forms/search/abspos-cancel-button-crash.html`
- `fast/forms/text/input-first-letter-edit.html`
- `fast/forms/text/textfield-onchange-deletion.html`
- `fast/forms/text/text-select-disabled.html`
- `fast/forms/text/input-appearance-autofill-ignoring-first-line.html`
- `fast/forms/text/input-readonly-empty.html`
- `fast/forms/text/placeholder-and-default-value.html`
- `fast/forms/text/input-readonly-focus.html`
- `fast/forms/text/input-readonly-focus-ring.html`
- `fast/forms/text/input-appearance-elementFromPoint.html`
- `fast/forms/text/input-appearance-disabled.html`
- `fast/forms/text/input-appearance-maxlength.html`
- `fast/forms/text/placeholder-set-value.html`
- `fast/forms/text/input-width.html`
- `fast/forms/text/input-placeholder-text-indent.html`
- `fast/forms/text/input-field-text-truncated.html`
- `fast/forms/text/text-selection-after-type-change.html`
- `fast/forms/text/text-dir-auto-with-placeholder.html`
- `fast/forms/text/input-maxlength-ime-completed.html`
- `fast/forms/text/placeholder-set-attribute.html`
- `fast/forms/text/input-baseline.html`
- `fast/forms/text/input-appearance-autofill-ignoring-font-feature-settings.html`
- `fast/forms/text/input-zero-width.html`
- `fast/forms/text/text-lineheight-centering.html`
- `fast/forms/text/input-changing-value.html`
- `fast/forms/text/input-readonly-autoscroll.html`
- `fast/forms/text/input-text-enter.html`
- `fast/forms/text/input-appearance-autocomplete-suggested-value-over-placeholder-value.html`
- `fast/forms/text/text-reset-click-delete-text-change-event.html`
- `fast/forms/text/input-appearance-readonly.html`
- `fast/forms/text/text-appearance-basic.html`
- `fast/forms/text/text-change-event-after-updating-default.html`
- `fast/forms/text/input-setvalue-selection.html`
- `fast/forms/text/textfield-inside-anchor.html`
- `fast/forms/text/placeholder-wrongly-placed-if-too-tall.html`
- `fast/forms/text/text-placeholder-in-flexbox.html`
- `fast/forms/text/input-appearance-visibility.html`
- `fast/forms/text/input-text-drag-down.html`
- `fast/forms/text/input-appearance-scroll-size.html`
- `fast/forms/text/placeholder-with-positioned-element.html`
- `fast/forms/text/input-readonly-dimmed.html`
- `fast/forms/text/input-appearance-width.html`
- `fast/forms/text/input-appearance-autocomplete-very-long-value.html`
- `fast/forms/text/text-input-event.html`
- `fast/forms/text/text-select-invisible.html`
- `fast/forms/text/text-field-sizing-caret.html`
- `fast/forms/text/input-maxlength-ime-preedit.html`
- `fast/forms/text/input-placeholder-paint-order.html`
- `fast/forms/text/textfield-drag-into-disabled.html`
- `fast/forms/text/input-tab-shows-caret.html`
- `fast/forms/text/text-appearance-datalist-dynamic.html`
- `fast/forms/text/input-text-double-click.html`
- `fast/forms/text/input-appearance-scroll-size-mocked.html`
- `fast/forms/text/input-appearance-autofill-value-after-suggested-value-with-placeholder.html`
- `fast/forms/text/text-focus-into-view.html`
- `fast/forms/text/opaque-range-highlight-after-disconnect.html`
- `fast/forms/text/input-delete.html`
- `fast/forms/text/input-select-on-click.html`
- `fast/forms/text/text-padding-dynamic-change.html`
- `fast/forms/text/input-spaces.html`
- `fast/forms/text/input-placeholder-paint-order-2.html`
- `fast/forms/text/input-set-value-on-blur.html`
- `fast/forms/text/input-appearance-autocomplete-suggested-value-when-underlying-placeholder-is-removed.html`
- `fast/forms/text/input-text-maxlength.html`
- `fast/forms/text/input-baseline-overflow.html`
- `fast/forms/text/text-field-setvalue-crash.html`
- `fast/forms/text/input-appearance-autocomplete-suggestion-maxlength.html`
- `fast/forms/text/input-placeholder-layout-view.html`
- `fast/forms/text/input-hit-test-border.html`
- `fast/forms/text/placeholder-abort-crash.html`
- `fast/forms/text/placeholder-pseudo-style.html`
- `fast/forms/text/input-appearance-autocomplete-fill-value-after-suggested-value.html`
- `fast/forms/text/text-update-datalist-while-focused.html`
- `fast/forms/text/input-element-attach-crash.html`
- `fast/forms/text/input-disabled-color.html`
- `fast/forms/text/input-appearance-autocomplete-with-initial-value.html`
- `fast/forms/text/textfield-outline.html`
- `fast/forms/text/input-paste-undo.html`
- `fast/forms/text/input-appearance-autocomplete.html`
- `fast/forms/text/text-window-lost-focus-change-event.html`
- `fast/forms/text/text-height-grow.html`
- `fast/forms/text/input-appearance-autocomplete-empty-suggested-value-after-suggested-value.html`
- `fast/forms/text/input-placeholder-visibility-2.html`
- `fast/forms/text/placeholder-dom-property.html`
- `fast/forms/text/input-text-option-delete.html`
- `fast/forms/text/text-field-sizing-autofill.html`
- `fast/forms/text/password-input-suggested-value-appearance.html`
- `fast/forms/text/text-set-selection-crash.html`
- `fast/forms/text/input-table.html`
- `fast/forms/text/input-placeholder-visibility-3.html`
- `fast/forms/text/textarea-appearance-autocomplete-suggestion-maxlength.html`
- `fast/forms/text/input-appearance-offset-size.html`
- `fast/forms/text/text-change-event-after-clear-in-submit.html`
- `fast/forms/text/input-appearance-scroll-position.html`
- `fast/forms/text/textfield-focus-ring.html`
- `fast/forms/text/input-live-pseudo-selectors.html`
- `fast/forms/text/input-select-webkit-user-select-none.html`
- `fast/forms/text/input-appearance-autofill-after-js-reset.html`
- `fast/forms/text/textfield-no-linebreak.html`
- `fast/forms/text/text-appearance-datalist.html`
- `fast/forms/text/text-placeholder-inserthtml.html`
- `fast/forms/text/text-reset.html`
- `fast/forms/text/text-select-noscroll.html`
- `fast/forms/text/textinput-not-fired-on-enter-in-input.html`
- `fast/forms/text/input-set-composition-scroll.html`
- `fast/forms/text/placeholder-crash-with-scrollbar-corner.html`
- `fast/forms/text/opaque-range-highlight.html`
- `fast/forms/text/input-placeholder-visibility-1.html`
- `fast/forms/text/input-text-paste-maxlength.html`
- `fast/forms/text/textfield-focus-out.html`
- `fast/forms/text/input-double-click-selection-gap-bug.html`
- `fast/forms/text/text-placeholder-whitespace-only.html`
- `fast/forms/text/textfield-overflow.html`
- `fast/forms/text/pattern.html`
- `fast/forms/text/textfield-overflow-by-value-update.html`
- `fast/forms/text/input-selection-hidden.html`
- `fast/forms/text/text-inner-overflow.html`
- `fast/forms/text/input-text-word-wrap.html`
- `fast/forms/text/input-implicit-length-limit.html`

</details>

### Regressions: Not passed

402 tests ran as expected (401 passed, 1 didn't), 19 didn't: 19 of them also fail without the feature. Rechecked 2026-12-25: 1 of the failures excused as also failing without the feature pass once every proposal feature is off, so they are new failures in the combined build (this patch or another; the next build checks which).

Ran 2026-12-25 01:38 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), in 5.6 minutes.

425 tests: 401 passed, 4 skipped, 1 expected failure, 18 known failures, 1 failed.

#### Didn't pass or didn't run

- `fast/forms/text/input-appearance-preventDefault.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000046D40210B878 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-no-renderer.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000046D40210F2E0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-text-click-inside.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000524402113838 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/text-font-height-mismatch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [12592:15072:1224/173335.128:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:17] ..\..\third_party\skia\src\ports\SkTypeface_win_dw.cpp(325) : error 0x80004002: 
  [12592:15072:1224/173335.128:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:34] No such interface supported
  There are 1 documents currently alive:
  - Document 0000524402107DE8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-appearance-bkcolor.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000046D40210EC78 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-text-self-emptying-click.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000046D402103558 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-appearance-focus.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000046D40210EFF0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/text-input-autofilled.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000046D402108050 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-appearance-selection.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000046D40210DC50 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-text-scroll-left-on-blur.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000046D40210EF58 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/text-input-vertical-lr.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000046D40210D200 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/text-input-vertical-rl.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000046D402105920 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-text-click-outside.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000524402106FC0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/search/search-rtl.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004DB402103CE8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/search/search-display-none-cancel-button.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004DB402110440 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-drag.optional.window.html`: **known failure** (FAIL FAIL FAIL FAIL). Fails on this PC without any patch (checked 2026-12-16: pointer and drag input tests on the-input-element, failing in builds with and without matchvalue.)
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Dragging the thumb to the other end and releasing outside the switch toggles it
    assert_true: expected true got false
  [FAIL] Dragging the thumb of a switch that is on to the other end and releasing outside the switch toggles it
    assert_false: expected false got true
  [FAIL] Dragging the thumb to the other end and back does not fire a click event
    assert_false: expected false got true
  [FAIL] Setting checked during a drag stops the drag
    assert_true: expected true got false
  [FAIL] Dragging the thumb of a right-to-left switch from right to left toggles it
    assert_true: expected true got false
  [FAIL] Dragging the thumb of a vertical switch from top to bottom toggles it
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur-with-click.html`: **known failure** (FAIL FAIL FAIL FAIL). Fails on this PC without any patch (checked 2026-12-16: pointer and drag input tests on the-input-element, failing in builds with and without matchvalue.)
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Checkboxes should clear :active when the user tabs away from them while pressing it with a pointing device
    assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Radios should clear :active when the user tabs away from them while pressing it with a pointing device
    assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Checkboxes should clear :active when the user tabs away from them while pressing the parent label with a pointing device
    assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Radios should clear :active when the user tabs away from them while pressing the parent label with a pointing device
    assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Checkboxes should clear :active when the user tabs away from them while pressing the following label with a pointing device
    assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Radios should clear :active when the user tabs away from them while pressing the following label with a pointing device
    assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/click-user-gesture.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Fails on this PC without any patch (checked 2026-12-16: pointer and drag input tests on the-input-element, failing in builds with and without matchvalue.)
- `fast/forms/text/input-appearance-default-bkcolor.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005244021034C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-02.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000147C02103AB0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/file-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/disabled-click-picker-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/selection-pointer.html`: **skipped**. Chromium's TestExpectations skips it: Disable top flakes trigger step failure on builders (`crbug.com/1386214 [ Win ] external/wpt/html/semantics/forms/the-input-element/selection-pointer.html [ Skip Timeout ]`)
- `external/wpt/html/semantics/forms/the-input-element/event-select-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>401 passed</summary>

- `external/wpt/html/semantics/forms/the-input-element/radio-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime.html`
- `external/wpt/html/semantics/forms/the-input-element/number-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-duplicate-id-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-list.html`
- `external/wpt/html/semantics/forms/the-input-element/number-invalid-scientific-key-events.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-button.html`
- `external/wpt/html/semantics/forms/the-input-element/image-width-height.html`
- `external/wpt/html/semantics/forms/the-input-element/number-renders-even-if-invalid-typed.html`
- `external/wpt/html/semantics/forms/the-input-element/week.html`
- `external/wpt/html/semantics/forms/the-input-element/input-whitespace.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-reentrant-blur.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/input-height.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password.html`
- `external/wpt/html/semantics/forms/the-input-element/range-setattribute-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-labels.html`
- `external/wpt/html/semantics/forms/the-input-element/range-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-input-element/reset.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-checked.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute_v_flag.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner-reset.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-realignment.html`
- `external/wpt/html/semantics/forms/the-input-element/input-width.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-file-input-click-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/range-drag-after-selection.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-value-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber.html`
- `external/wpt/html/semantics/forms/the-input-element/input-importNode-to-detached-document-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-prevented-default.html`
- `external/wpt/html/semantics/forms/the-input-element/color.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/email-value-idn.html`
- `external/wpt/html/semantics/forms/the-input-element/email-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password-when-parent-has-spellcheck-attr-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/image01.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-same-type.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validationmessage.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/number-lang-change.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-trailing-zeros.html`
- `external/wpt/html/semantics/forms/the-input-element/range.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focused-and-scrolled-into-view.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-during-activation-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-untrusted-event.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-first-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/password-delete-space.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch.window.html`
- `external/wpt/html/semantics/forms/the-input-element/date-time-with-trusted-types.html`
- `external/wpt/html/semantics/forms/the-input-element/checked.xhtml`
- `external/wpt/html/semantics/forms/the-input-element/range-remove-on-mousedown.html`
- `external/wpt/html/semantics/forms/the-input-element/range-restore-oninput-onchange-event.https.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepup.html`
- `external/wpt/html/semantics/forms/the-input-element/range-2.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-empty-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/image-click-form-data.html`
- `external/wpt/html/semantics/forms/the-input-element/color-attributes.window.html`
- `external/wpt/html/semantics/forms/the-input-element/number-constraint-validation.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-05.html`
- `external/wpt/html/semantics/forms/the-input-element/time.html`
- `external/wpt/html/semantics/forms/the-input-element/file-input-reset-shared-file-list.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-value.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-morphed.html`
- `external/wpt/html/semantics/forms/the-input-element/defaultValue-clobbering.html`
- `external/wpt/html/semantics/forms/the-input-element/search_input.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-add-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-04.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/input-disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-groupname-case.html`
- `external/wpt/html/semantics/forms/the-input-element/url.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-submit.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-crlf.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validity.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden.html`
- `external/wpt/html/semantics/forms/the-input-element/files.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change.html`
- `external/wpt/html/semantics/forms/the-input-element/input-seconds-leading-zeroes.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-disconnected-group-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-remove-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-keyboard-navigation-order.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder.html`
- `external/wpt/html/semantics/forms/the-input-element/input-willvalidate.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-dirty-flag.html`
- `external/wpt/html/semantics/forms/the-input-element/invalid-datalist-options-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-input-element/number.html`
- `external/wpt/html/semantics/forms/the-input-element/change-to-empty-value.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update-no-value.html`
- `external/wpt/html/semantics/forms/the-input-element/clone.html`
- `external/wpt/html/semantics/forms/the-input-element/large-step-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/default-type.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/selection-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/change-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/range-touch-events-without-touches-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-nan.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/password.html`
- `external/wpt/html/semantics/forms/the-input-element/email.html`
- `external/wpt/html/semantics/forms/the-input-element/time-datalist-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-disabled-readonly.html`
- `external/wpt/html/semantics/forms/the-input-element/input-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-being-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-float.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/required_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-nonexistent.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/cloning-steps.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-focusable-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/input-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-file-to-text-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-double-activate-pseudo.html`
- `external/wpt/html/semantics/forms/the-input-element/dynamic-value-update.html`
- `external/wpt/html/semantics/forms/the-input-element/month.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-activation.window.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-02.html`
- `external/wpt/html/semantics/forms/the-input-element/text.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-attempt-focus-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/time-2.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-01.html`
- `external/wpt/html/semantics/forms/the-input-element/auto-direction-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/date.html`
- `external/wpt/html/semantics/forms/the-input-element/input-form-detach-style-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/radio.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-03.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-input-cancel.html`
- `external/wpt/html/semantics/forms/the-input-element/telephone.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-defaultIndeterminate.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/selection.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-null.html`
- `external/wpt/html/semantics/forms/the-input-element/input-text-overflow-ellipsis-scroll.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-multiple-selected.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-text-to-file-to-text.html`
- `external/wpt/html/semantics/forms/the-input-element/date-readonly-keyboard.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-number-rtl-invalid-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/button.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength-number.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/color.window.html`
- `external/wpt/html/semantics/forms/the-input-element/number-does-not-render-if-invalid-value.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-user-gesture.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-cr.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-added-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/time-focus-dynamic-value-change.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/type-change-in-keypress-listener.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/minlength.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-cross-origin-iframe.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-does-not-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden-charset-case-sensitive.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `fast/forms/search/search-appearance-vertical-lr.html`
- `fast/forms/search/search-click-in-placeholder.html`
- `fast/forms/search/search-broken-by-container-style.html`
- `fast/forms/search/input-search-press-escape-key.html`
- `fast/forms/search/disabled-search-input.html`
- `fast/forms/search/search-cancel-button-style-sharing.html`
- `fast/forms/search/search-shaking-text.html`
- `fast/forms/search/search-scroll-hidden-decoration-container-crash.html`
- `fast/forms/search/search-appearance-cancel-button-transform.html`
- `fast/forms/search/search-cancel-button-vertical.html`
- `fast/forms/search/search-setrangetext-noevents.html`
- `fast/forms/search/search-content-url-crash.html`
- `fast/forms/search/search-abs-pos-cancel-button.html`
- `fast/forms/search/search-placeholder-value-changed.html`
- `fast/forms/search/search-change-type-before-onsearch.html`
- `fast/forms/search/search-cancel-in-invisible-elements.html`
- `fast/forms/search/search-vertical-alignment.html`
- `fast/forms/search/intrinsic-search-width-with-decoration-border-padding.html`
- `fast/forms/search/search-dialog-escape.html`
- `fast/forms/search/search-transformed.html`
- `fast/forms/search/search-hide-cancel-on-cancel.html`
- `fast/forms/search/search-delete-while-cancel-button-clicked.html`
- `fast/forms/search/search-zoomed.html`
- `fast/forms/search/search-cancel-button-mouseup.html`
- `fast/forms/search/searchfield-heights.html`
- `fast/forms/search/search-cancel-button-events.html`
- `fast/forms/search/abspos-cancel-button-crash.html`
- `fast/forms/search/search-results-attribute.html`
- `fast/forms/search/search-setrangetext.html`
- `fast/forms/search/search-appearance-vertical-rl.html`
- `fast/forms/search/search-hidden-cancel-button.html`
- `fast/forms/search/search-type-change-crash.html`
- `fast/forms/search/search-disabled-readonly.html`
- `fast/forms/search/search-autoscroll-hidden-decoration-container-crash.html`
- `fast/forms/search/search-change-type-onsearch.html`
- `fast/forms/search/search-hide-decoration-container-crash.html`
- `fast/forms/text/text-window-lost-focus-change-event.html`
- `fast/forms/text/text-focus-into-view.html`
- `fast/forms/text/input-appearance-maxlength.html`
- `fast/forms/text/input-tab-shows-caret.html`
- `fast/forms/text/placeholder-wrongly-placed-if-too-tall.html`
- `fast/forms/text/placeholder-pseudo-style.html`
- `fast/forms/text/input-set-composition-scroll.html`
- `fast/forms/text/input-appearance-disabled.html`
- `fast/forms/text/input-placeholder-visibility-1.html`
- `fast/forms/text/input-appearance-autofill-ignoring-font-feature-settings.html`
- `fast/forms/text/input-appearance-autocomplete-suggested-value-over-placeholder-value.html`
- `fast/forms/text/input-text-option-delete.html`
- `fast/forms/text/textfield-focus-out.html`
- `fast/forms/text/input-readonly-dimmed.html`
- `fast/forms/text/input-zero-width.html`
- `fast/forms/text/input-select-webkit-user-select-none.html`
- `fast/forms/text/textfield-drag-into-disabled.html`
- `fast/forms/text/input-appearance-offset-size.html`
- `fast/forms/text/pattern.html`
- `fast/forms/text/text-change-event-after-updating-default.html`
- `fast/forms/text/text-placeholder-in-flexbox.html`
- `fast/forms/text/input-appearance-autocomplete-fill-value-after-suggested-value.html`
- `fast/forms/text/input-maxlength-ime-completed.html`
- `fast/forms/text/input-spaces.html`
- `fast/forms/text/input-appearance-autocomplete.html`
- `fast/forms/text/input-readonly-focus-ring.html`
- `fast/forms/text/password-input-suggested-value-appearance.html`
- `fast/forms/text/text-appearance-datalist-dynamic.html`
- `fast/forms/text/input-appearance-readonly.html`
- `fast/forms/text/text-inner-overflow.html`
- `fast/forms/text/input-placeholder-paint-order.html`
- `fast/forms/text/textfield-no-linebreak.html`
- `fast/forms/text/text-padding-dynamic-change.html`
- `fast/forms/text/input-select-on-click.html`
- `fast/forms/text/input-appearance-autocomplete-empty-suggested-value-after-suggested-value.html`
- `fast/forms/text/input-appearance-visibility.html`
- `fast/forms/text/input-appearance-width.html`
- `fast/forms/text/textfield-focus-ring.html`
- `fast/forms/text/input-placeholder-visibility-2.html`
- `fast/forms/text/textfield-onchange-deletion.html`
- `fast/forms/text/input-appearance-autocomplete-with-initial-value.html`
- `fast/forms/text/text-selection-after-type-change.html`
- `fast/forms/text/text-appearance-basic.html`
- `fast/forms/text/text-select-noscroll.html`
- `fast/forms/text/input-text-maxlength.html`
- `fast/forms/text/input-appearance-autocomplete-suggestion-maxlength.html`
- `fast/forms/text/input-appearance-autofill-value-after-suggested-value-with-placeholder.html`
- `fast/forms/text/textfield-overflow-by-value-update.html`
- `fast/forms/text/placeholder-set-value.html`
- `fast/forms/text/input-changing-value.html`
- `fast/forms/text/input-appearance-autofill-after-js-reset.html`
- `fast/forms/text/text-select-invisible.html`
- `fast/forms/text/input-delete.html`
- `fast/forms/text/input-appearance-autocomplete-suggested-value-when-underlying-placeholder-is-removed.html`
- `fast/forms/text/text-lineheight-centering.html`
- `fast/forms/text/text-field-setvalue-crash.html`
- `fast/forms/text/input-readonly-autoscroll.html`
- `fast/forms/text/input-disabled-color.html`
- `fast/forms/text/input-placeholder-paint-order-2.html`
- `fast/forms/text/text-reset.html`
- `fast/forms/text/input-appearance-autocomplete-very-long-value.html`
- `fast/forms/text/text-reset-click-delete-text-change-event.html`
- `fast/forms/text/input-element-attach-crash.html`
- `fast/forms/text/input-text-enter.html`
- `fast/forms/text/text-appearance-datalist.html`
- `fast/forms/text/opaque-range-highlight-after-disconnect.html`
- `fast/forms/text/textfield-inside-anchor.html`
- `fast/forms/text/placeholder-and-default-value.html`
- `fast/forms/text/input-appearance-autofill-ignoring-first-line.html`
- `fast/forms/text/input-baseline-overflow.html`
- `fast/forms/text/input-hit-test-border.html`
- `fast/forms/text/input-appearance-scroll-position.html`
- `fast/forms/text/opaque-range-highlight.html`
- `fast/forms/text/input-readonly-focus.html`
- `fast/forms/text/text-placeholder-whitespace-only.html`
- `fast/forms/text/input-readonly-empty.html`
- `fast/forms/text/input-appearance-elementFromPoint.html`
- `fast/forms/text/text-height-grow.html`
- `fast/forms/text/input-double-click-selection-gap-bug.html`
- `fast/forms/text/input-selection-hidden.html`
- `fast/forms/text/placeholder-with-positioned-element.html`
- `fast/forms/text/textfield-overflow.html`
- `fast/forms/text/textfield-outline.html`
- `fast/forms/text/input-implicit-length-limit.html`
- `fast/forms/text/input-live-pseudo-selectors.html`
- `fast/forms/text/input-setvalue-selection.html`
- `fast/forms/text/text-change-event-after-clear-in-submit.html`
- `fast/forms/text/input-set-value-on-blur.html`
- `fast/forms/text/text-placeholder-inserthtml.html`
- `fast/forms/text/input-placeholder-layout-view.html`
- `fast/forms/text/input-text-double-click.html`
- `fast/forms/text/placeholder-set-attribute.html`
- `fast/forms/text/text-update-datalist-while-focused.html`
- `fast/forms/text/input-appearance-scroll-size-mocked.html`
- `fast/forms/text/text-input-event.html`
- `fast/forms/text/input-first-letter-edit.html`
- `fast/forms/text/text-field-sizing-caret.html`
- `fast/forms/text/placeholder-abort-crash.html`
- `fast/forms/text/textinput-not-fired-on-enter-in-input.html`
- `fast/forms/text/input-appearance-scroll-size.html`
- `fast/forms/text/text-set-selection-crash.html`
- `fast/forms/text/input-text-word-wrap.html`
- `fast/forms/text/placeholder-crash-with-scrollbar-corner.html`
- `fast/forms/text/input-table.html`
- `fast/forms/text/input-paste-undo.html`
- `fast/forms/text/textarea-appearance-autocomplete-suggestion-maxlength.html`
- `fast/forms/text/input-text-paste-maxlength.html`
- `fast/forms/text/input-placeholder-text-indent.html`
- `fast/forms/text/input-placeholder-visibility-3.html`
- `fast/forms/text/text-field-sizing-autofill.html`
- `fast/forms/text/placeholder-dom-property.html`
- `fast/forms/text/input-width.html`
- `fast/forms/text/text-select-disabled.html`
- `fast/forms/text/input-text-drag-down.html`
- `fast/forms/text/input-baseline.html`
- `fast/forms/text/input-maxlength-ime-preedit.html`
- `fast/forms/text/text-dir-auto-with-placeholder.html`
- `fast/forms/text/input-field-text-truncated.html`
- `fast/forms/password/password-losing-focus.html`
- `fast/forms/password/password-eye-icon-font-size-4px.html`
- `fast/forms/password/password-placeholder-text-security.html`
- `fast/forms/password/password-doubleclick-selection.html`
- `fast/forms/password/password-script.html`
- `fast/forms/password/password-alt-f8.html`
- `fast/forms/password/password-with-csp.html`
- `fast/forms/password/password-small-size-alt-f8.html`
- `fast/forms/password/password-non-empty.html`
- `fast/forms/password/password-no-reveal-button.html`
- `fast/forms/password/password-eye-icon-zoom-0.5x.html`
- `fast/forms/password/password-alt-f8-twice.html`
- `fast/forms/password/password-length-emoji.html`
- `fast/forms/password/password-eye-icon-font-size-48px.html`
- `fast/forms/password/password-small-size.html`
- `fast/forms/password/password-mismatched_glyph.html`
- `fast/forms/password/password-eye-icon-zoom-4x.html`

</details>

### Security review: Not passed

- No new IPC and nothing cross-origin.
- The only new parsing is the masked-character property (an ident or a CSS string, through the standard helpers), stored as an AtomicString; LayoutText builds the masked text with StringBuilder and records offset-map entries wherever a mask's length differs from the cluster it replaces, as it already did for clusters.
- The state is a lazily created garbage-collected RevealState traced from HTMLInputElement; the reveal event task holds the input and event with WrapPersistent, as popovers do.
- Script (beforereveal) runs only where events already fire or at the top of an operation before anything changes: the blur dispatch, the reveal button's click and the field's keydown default handlers, the revealed and value setters (before the value changes), form reset after the reset event and before the controls reset (the list is copied first, as before), PrepareForSubmission just before the submit event, form.submit() before the submission is scheduled, the visibility change before visibilitychange, and the reveal event task.
- Paths in the middle of DOM or value changes (ParseAttribute, UpdateType, DisabledAttributeChanged, RemovedFrom, SetValue) only change state and defer beforereveal to the task; they never run script.
- The keydown handler updates the style and layout tree to see whether the button is rendered, outside style and layout.
- Marked not ok because the privacy rule the spec relies on, that an autofilled value can't be shown until the user edits it, depends on HTMLFormControlElement::IsAutofilled() staying set for every autofill and password manager fill path, which I couldn't verify by reading Blink alone, and because a masked text field's autofill preview isn't masked.

Ran 2026-12-25 01:38 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Passed**: 35/35 proposal tests; web_tests: All 6 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/reveal-attribute`.

Ran 2026-12-18 05:34 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.3 minutes.

11 tests: 11 passed.

<details markdown="1"><summary>11 passed</summary>

- `reveal-attribute/tests/css.html` (2/2 subtests)
- `reveal-attribute/tests/events.html` (6/6 subtests)
- `reveal-attribute/tests/hiding.html` (13/13 subtests)
- `reveal-attribute/tests/idl.html` (10/10 subtests)
- `reveal-attribute/tests/type.html` (4/4 subtests)
- `wpt_internal/reveal-attribute/hiding.html`
- `wpt_internal/reveal-attribute/type.html`
- `wpt_internal/reveal-attribute/events.html`
- `wpt_internal/reveal-attribute/idl.html`
- `wpt_internal/reveal-attribute/edge-cases.html`
- `wpt_internal/reveal-attribute/css.html`

</details>

## Memory safety

**Not passed**: 406 tests ran as expected (404 passed, 2 didn't), 9 didn't: 3 of them also fail without the feature. New failures: wpt_internal/reveal-attribute/edge-cases.html, wpt_internal/reveal-attribute/css.html, wpt_internal/reveal-attribute/hiding.html, wpt_internal/reveal-attribute/idl.html, wpt_internal/reveal-attribute/events.html, wpt_internal/reveal-attribute/type.html

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again.

Ran 2026-12-18 05:34 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 7.6 minutes.

419 tests: 404 passed, 4 skipped, 2 expected failures, 3 known failures, 6 failed.

### Didn't pass or didn't run

- `wpt_internal/reveal-attribute/edge-cases.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [40584:17028:1216/233152.539:FATAL:third_party\blink\renderer\core\events\toggle_event.cc:32] DCHECK failed: old_state == keywords::kClosed || old_state == keywords::kOpen.  old_state should be &quot;closed&quot; or &quot;open&quot;. Was: &quot;hidden&quot;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff7c4a118ba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:413)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff7c4a3691b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff7c4c45673+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff7c4c45166+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff7c4ca666c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff7c4ca54f8+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ToggleEvent::ToggleEvent [0x7ff7cf80b3e3+583]
  STDERR: 	content_shell!blink::ToggleEvent::Create [0x7ff7c87734fa+16a]
  STDERR: 	content_shell!blink::HTMLInputElement::RevealPassword [0x7ff7c8772e60+2e0]</pre>

  </details>
- `wpt_internal/reveal-attribute/css.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [32092:43536:1216/233201.011:FATAL:third_party\blink\renderer\core\events\toggle_event.cc:32] DCHECK failed: old_state == keywords::kClosed || old_state == keywords::kOpen.  old_state should be &quot;closed&quot; or &quot;open&quot;. Was: &quot;hidden&quot;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff7c4a118ba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:413)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff7c4a3691b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff7c4c45673+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff7c4c45166+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff7c4ca666c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff7c4ca54f8+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ToggleEvent::ToggleEvent [0x7ff7cf80b3e3+583]
  STDERR: 	content_shell!blink::ToggleEvent::Create [0x7ff7c87734fa+16a]
  STDERR: 	content_shell!blink::HTMLInputElement::RevealPassword [0x7ff7c8772e60+2e0]</pre>

  </details>
- `wpt_internal/reveal-attribute/hiding.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [42376:40592:1216/233208.560:FATAL:third_party\blink\renderer\core\events\toggle_event.cc:32] DCHECK failed: old_state == keywords::kClosed || old_state == keywords::kOpen.  old_state should be &quot;closed&quot; or &quot;open&quot;. Was: &quot;hidden&quot;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff7c4a118ba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:413)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff7c4a3691b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff7c4c45673+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff7c4c45166+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff7c4ca666c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff7c4ca54f8+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ToggleEvent::ToggleEvent [0x7ff7cf80b3e3+583]
  STDERR: 	content_shell!blink::ToggleEvent::Create [0x7ff7c87734fa+16a]
  STDERR: 	content_shell!blink::HTMLInputElement::RevealPassword [0x7ff7c8772e60+2e0]</pre>

  </details>
- `wpt_internal/reveal-attribute/idl.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [37100:35672:1216/233215.134:FATAL:third_party\blink\renderer\core\events\toggle_event.cc:32] DCHECK failed: old_state == keywords::kClosed || old_state == keywords::kOpen.  old_state should be &quot;closed&quot; or &quot;open&quot;. Was: &quot;hidden&quot;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff7c4a118ba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:413)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff7c4a3691b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff7c4c45673+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff7c4c45166+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff7c4ca666c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff7c4ca54f8+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ToggleEvent::ToggleEvent [0x7ff7cf80b3e3+583]
  STDERR: 	content_shell!blink::ToggleEvent::Create [0x7ff7c87734fa+16a]
  STDERR: 	content_shell!blink::HTMLInputElement::RevealPassword [0x7ff7c8772e60+2e0]</pre>

  </details>
- `wpt_internal/reveal-attribute/events.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [39212:12472:1216/233221.313:FATAL:third_party\blink\renderer\core\events\toggle_event.cc:32] DCHECK failed: old_state == keywords::kClosed || old_state == keywords::kOpen.  old_state should be &quot;closed&quot; or &quot;open&quot;. Was: &quot;hidden&quot;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff7c4a118ba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:413)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff7c4a3691b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff7c4c45673+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff7c4c45166+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff7c4ca666c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff7c4ca54f8+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ToggleEvent::ToggleEvent [0x7ff7cf80b3e3+583]
  STDERR: 	content_shell!blink::ToggleEvent::Create [0x7ff7c87734fa+16a]
  STDERR: 	content_shell!blink::HTMLInputElement::RevealPassword [0x7ff7c8772e60+2e0]</pre>

  </details>
- `wpt_internal/reveal-attribute/type.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [4996:25724:1216/233228.437:FATAL:third_party\blink\renderer\core\events\toggle_event.cc:32] DCHECK failed: old_state == keywords::kClosed || old_state == keywords::kOpen.  old_state should be &quot;closed&quot; or &quot;open&quot;. Was: &quot;hidden&quot;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff7c4a118ba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:413)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff7c4a3691b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff7c4c45673+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff7c4c45166+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff7c4ca666c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff7c4ca54f8+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ToggleEvent::ToggleEvent [0x7ff7cf80b3e3+583]
  STDERR: 	content_shell!blink::ToggleEvent::Create [0x7ff7c87734fa+16a]
  STDERR: 	content_shell!blink::HTMLInputElement::RevealPassword [0x7ff7c8772e60+2e0]</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur-with-click.html`: **known failure** (FAIL FAIL FAIL FAIL). Fails on this PC without any patch (checked 2026-12-16: pointer and drag input tests on the-input-element, failing in builds with and without matchvalue.)
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Checkboxes should clear :active when the user tabs away from them while pressing it with a pointing device
    assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Radios should clear :active when the user tabs away from them while pressing it with a pointing device
    assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Checkboxes should clear :active when the user tabs away from them while pressing the parent label with a pointing device
    assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Radios should clear :active when the user tabs away from them while pressing the parent label with a pointing device
    assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Checkboxes should clear :active when the user tabs away from them while pressing the following label with a pointing device
    assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Radios should clear :active when the user tabs away from them while pressing the following label with a pointing device
    assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-drag.optional.window.html`: **known failure** (FAIL FAIL FAIL FAIL). Fails on this PC without any patch (checked 2026-12-16: pointer and drag input tests on the-input-element, failing in builds with and without matchvalue.)
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Dragging the thumb to the other end and releasing outside the switch toggles it
    assert_true: expected true got false
  [FAIL] Dragging the thumb of a switch that is on to the other end and releasing outside the switch toggles it
    assert_false: expected false got true
  [FAIL] Dragging the thumb to the other end and back does not fire a click event
    assert_false: expected false got true
  [FAIL] Setting checked during a drag stops the drag
    assert_true: expected true got false
  [FAIL] Dragging the thumb of a right-to-left switch from right to left toggles it
    assert_true: expected true got false
  [FAIL] Dragging the thumb of a vertical switch from top to bottom toggles it
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/click-user-gesture.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Fails on this PC without any patch (checked 2026-12-16: pointer and drag input tests on the-input-element, failing in builds with and without matchvalue.)
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-02.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02107640 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/selectors/invalidation/has-complexity.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: FAIL PASS CRASH TIMEOUT.
- `external/wpt/html/semantics/forms/the-input-element/selection-pointer.html`: **skipped**. Chromium's TestExpectations skips it: Disable top flakes trigger step failure on builders (`crbug.com/1386214 [ Win ] external/wpt/html/semantics/forms/the-input-element/selection-pointer.html [ Skip Timeout ]`)
- `external/wpt/html/semantics/forms/the-input-element/disabled-click-picker-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/file-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/event-select-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>404 passed</summary>

- `external/wpt/html/semantics/forms/the-input-element/checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-disconnected-group-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/range-2.html`
- `external/wpt/html/semantics/forms/the-input-element/week.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update-no-value.html`
- `external/wpt/html/semantics/forms/the-input-element/email-value-idn.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/image01.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-does-not-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-reentrant-blur.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/image-width-height.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-nan.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-focusable-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/time-2.html`
- `external/wpt/html/semantics/forms/the-input-element/number-constraint-validation.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validationmessage.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-input-cancel.html`
- `external/wpt/html/semantics/forms/the-input-element/image-click-form-data.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/button.html`
- `external/wpt/html/semantics/forms/the-input-element/range.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/files.html`
- `external/wpt/html/semantics/forms/the-input-element/search_input.html`
- `external/wpt/html/semantics/forms/the-input-element/password-delete-space.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/radio-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/clone.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-add-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/change-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/range-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-prevented-default.html`
- `external/wpt/html/semantics/forms/the-input-element/input-disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change.html`
- `external/wpt/html/semantics/forms/the-input-element/color.window.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-attempt-focus-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password-when-parent-has-spellcheck-attr-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/required_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-03.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-null.html`
- `external/wpt/html/semantics/forms/the-input-element/input-height.html`
- `external/wpt/html/semantics/forms/the-input-element/number-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-02.html`
- `external/wpt/html/semantics/forms/the-input-element/time-focus-dynamic-value-change.html`
- `external/wpt/html/semantics/forms/the-input-element/change-to-empty-value.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/range-list-duplicate-id-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/selection-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-multiple-selected.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-during-activation-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber.html`
- `external/wpt/html/semantics/forms/the-input-element/input-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-text-to-file-to-text.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute_v_flag.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-remove-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/telephone.html`
- `external/wpt/html/semantics/forms/the-input-element/file-input-reset-shared-file-list.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/invalid-datalist-options-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/date-time-with-trusted-types.html`
- `external/wpt/html/semantics/forms/the-input-element/input-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/range-list-added-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/password.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-double-activate-pseudo.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-value-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/range-restore-oninput-onchange-event.https.html`
- `external/wpt/html/semantics/forms/the-input-element/selection.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-being-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch.window.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/month.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepup.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-keyboard-navigation-order.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-groupname-case.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-file-to-text-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-04.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-in-keypress-listener.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-dirty-flag.html`
- `external/wpt/html/semantics/forms/the-input-element/color.html`
- `external/wpt/html/semantics/forms/the-input-element/input-importNode-to-detached-document-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-willvalidate.html`
- `external/wpt/html/semantics/forms/the-input-element/number-renders-even-if-invalid-typed.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-disabled-readonly.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-01.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-defaultIndeterminate.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/checked.xhtml`
- `external/wpt/html/semantics/forms/the-input-element/valueMode.html`
- `external/wpt/html/semantics/forms/the-input-element/input-list.html`
- `external/wpt/html/semantics/forms/the-input-element/range-drag-after-selection.html`
- `external/wpt/html/semantics/forms/the-input-element/range-setattribute-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-width.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/range-list-nonexistent.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-checked.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-05.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/minlength.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-submit.html`
- `external/wpt/html/semantics/forms/the-input-element/radio.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/input-labels.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-float.html`
- `external/wpt/html/semantics/forms/the-input-element/time-datalist-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-cr.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-realignment.html`
- `external/wpt/html/semantics/forms/the-input-element/number-does-not-render-if-invalid-value.html`
- `external/wpt/html/semantics/forms/the-input-element/reset.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-activation.window.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focused-and-scrolled-into-view.html`
- `external/wpt/html/semantics/forms/the-input-element/date-readonly-keyboard.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength-number.html`
- `external/wpt/html/semantics/forms/the-input-element/text.html`
- `external/wpt/html/semantics/forms/the-input-element/email-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-button.html`
- `external/wpt/html/semantics/forms/the-input-element/color-attributes.window.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/defaultValue-clobbering.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/number.html`
- `external/wpt/html/semantics/forms/the-input-element/input-text-overflow-ellipsis-scroll.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validity.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-untrusted-event.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden-charset-case-sensitive.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-user-gesture.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/email.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-trailing-zeros.html`
- `external/wpt/html/semantics/forms/the-input-element/input-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/input-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-same-type.html`
- `external/wpt/html/semantics/forms/the-input-element/input-whitespace.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-first-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/number-invalid-scientific-key-events.html`
- `external/wpt/html/semantics/forms/the-input-element/auto-direction-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/time.html`
- `external/wpt/html/semantics/forms/the-input-element/url.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/default-type.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/number-lang-change.html`
- `external/wpt/html/semantics/forms/the-input-element/dynamic-value-update.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-crlf.html`
- `external/wpt/html/semantics/forms/the-input-element/date.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-morphed.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-empty-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-number-rtl-invalid-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-form-detach-style-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/large-step-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-seconds-leading-zeroes.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-cross-origin-iframe.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state.html`
- `external/wpt/html/semantics/forms/the-input-element/cloning-steps.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-file-input-click-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner-reset.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/css/selectors/invalidation/crashtests/has-pseudoclass-only-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/nth-child-of-attribute-crash.html`
- `external/wpt/css/selectors/invalidation/open-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/nth-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-side-effect.html`
- `external/wpt/css/selectors/invalidation/has-in-ancestor-position.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-after-removing-non-first-element.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/negated-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-subject-position.html`
- `external/wpt/css/selectors/invalidation/has-unstyled.html`
- `external/wpt/css/selectors/invalidation/input-in-range-disabled-crash.html`
- `external/wpt/css/selectors/invalidation/sibling.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/negated-nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-css-nesting-shared.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-is.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child-sibling-remove.html`
- `external/wpt/css/selectors/invalidation/modal-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/not-002.html`
- `external/wpt/css/selectors/invalidation/has-in-sibling-position.html`
- `external/wpt/css/selectors/invalidation/part-dir.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/input-children-changed.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class.html`
- `external/wpt/css/selectors/invalidation/has-shared-argument-multiple-rules.html`
- `external/wpt/css/selectors/invalidation/class-id-attr.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/target-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/defined-in-has.html`
- `external/wpt/css/selectors/invalidation/focus-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-multiple-document-elements.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-child-changes.html`
- `external/wpt/css/selectors/invalidation/host-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/attribute.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/has-with-is-child-combinator.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-slot-reassignment.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/has-with-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/quirks-mode-stylesheet-dynamic-add-001.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo-and-never-matching.html`
- `external/wpt/css/selectors/invalidation/state-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-003.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/dir-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-in-is-non-subject-compound.html`
- `external/wpt/css/selectors/invalidation/attribute-or-elemental-selectors-in-has.html`
- `external/wpt/css/selectors/invalidation/attribute-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/has-in-parent-position.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-002.html`
- `external/wpt/css/selectors/invalidation/media-loading-pseudo-classes-in-has.sub.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo.html`
- `external/wpt/css/selectors/invalidation/has-with-not.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/media-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/user-action-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-001-crash.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-for-wiping-an-element.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-hover.html`
- `external/wpt/css/selectors/invalidation/has-sibling-insertion-removal.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/nth-of-namespace-class-invalidation-crash.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-004.html`
- `external/wpt/css/selectors/invalidation/defined.html`
- `external/wpt/css/selectors/invalidation/any-link-pseudo.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-first-in-sibling-chain.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/negated-has-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/input-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree-002.html`
- `external/wpt/css/selectors/invalidation/has-sibling-propagation.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-xhtml.xhtml`
- `external/wpt/css/selectors/invalidation/insert-sibling-001.html`
- `external/wpt/css/selectors/invalidation/selectorText-dynamic-001.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-003-crash.html`
- `external/wpt/css/selectors/invalidation/has-non-identifying-compound-insertion.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-headingoffset.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child.html`
- `external/wpt/css/selectors/invalidation/hover-active-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-complex.html`
- `external/wpt/css/selectors/invalidation/is.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-001.html`
- `external/wpt/css/selectors/invalidation/location-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-is.html`
- `external/wpt/css/selectors/invalidation/input-in-range-with-disabled.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has-display-none.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-002-crash.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/any-link-attribute-removal.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-002.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-document-element.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/user-valid-user-invalid.html`
- `external/wpt/css/selectors/invalidation/input-in-range-in-has-with-readonly.html`
- `external/wpt/css/selectors/invalidation/nth-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/placeholder-shown.html`
- `external/wpt/css/selectors/invalidation/has-sibling.html`
- `external/wpt/css/selectors/invalidation/first-child-last-child.html`
- `external/wpt/css/selectors/invalidation/where.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-checked.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element-subject-child-mutation.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element.html`
- `external/wpt/css/selectors/invalidation/negated-first-of-type-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/part-lang.html`
- `external/wpt/css/selectors/invalidation/sheet-attribute-selector.html`
- `external/wpt/css/selectors/invalidation/id-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/host-context-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/option-disabled-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-has.html`
- `external/wpt/css/selectors/invalidation/typed-child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-pseudoclass-only.html`
- `external/wpt/css/selectors/invalidation/has-append-first-node.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute.html`
- `external/wpt/css/selectors/invalidation/not-001.html`
- `external/wpt/css/selectors/invalidation/enabled-disabled.html`
- `external/wpt/css/selectors/invalidation/negated-last-of-type-invalidation.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/fullscreen-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr-largedom.html`
- `external/wpt/css/selectors/invalidation/subject-has-invalidation-with-display-none-anchor-element.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute-xml.xhtml`
- `external/wpt/css/selectors/invalidation/part-pseudo.html`
- `external/wpt/css/selectors/invalidation/has-in-adjacent-position.html`
- `fast/forms/password/password-small-size.html`
- `fast/forms/password/password-small-size-alt-f8.html`
- `fast/forms/password/password-placeholder-text-security.html`
- `fast/forms/password/password-alt-f8-twice.html`
- `fast/forms/password/password-eye-icon-font-size-4px.html`
- `fast/forms/password/password-length-emoji.html`
- `fast/forms/password/password-no-reveal-button.html`
- `fast/forms/password/password-non-empty.html`
- `fast/forms/password/password-doubleclick-selection.html`
- `fast/forms/password/password-with-csp.html`
- `fast/forms/password/password-eye-icon-zoom-0.5x.html`
- `fast/forms/password/password-mismatched_glyph.html`
- `fast/forms/password/password-eye-icon-font-size-48px.html`
- `fast/forms/password/password-alt-f8.html`
- `fast/forms/password/password-eye-icon-zoom-4x.html`
- `fast/forms/password/password-script.html`
- `fast/forms/password/password-losing-focus.html`

</details>

## Regressions

**Passed**: 406 tests ran as expected (405 passed, 1 didn't), 3 didn't: 3 of them fail on this PC without any patch.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-18 05:34 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 6.7 minutes.

413 tests: 405 passed, 4 skipped, 1 expected failure, 3 known failures.

### Didn't pass or didn't run

- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur-with-click.html`: **known failure** (FAIL FAIL FAIL FAIL). Fails on this PC without any patch (checked 2026-12-16: pointer and drag input tests on the-input-element, failing in builds with and without matchvalue.)
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Checkboxes should clear :active when the user tabs away from them while pressing it with a pointing device
    assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Radios should clear :active when the user tabs away from them while pressing it with a pointing device
    assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Checkboxes should clear :active when the user tabs away from them while pressing the parent label with a pointing device
    assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Radios should clear :active when the user tabs away from them while pressing the parent label with a pointing device
    assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Checkboxes should clear :active when the user tabs away from them while pressing the following label with a pointing device
    assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Radios should clear :active when the user tabs away from them while pressing the following label with a pointing device
    assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/click-user-gesture.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Fails on this PC without any patch (checked 2026-12-16: pointer and drag input tests on the-input-element, failing in builds with and without matchvalue.)
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-drag.optional.window.html`: **known failure** (FAIL FAIL FAIL FAIL). Fails on this PC without any patch (checked 2026-12-16: pointer and drag input tests on the-input-element, failing in builds with and without matchvalue.)
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Dragging the thumb to the other end and releasing outside the switch toggles it
    assert_true: expected true got false
  [FAIL] Dragging the thumb of a switch that is on to the other end and releasing outside the switch toggles it
    assert_false: expected false got true
  [FAIL] Dragging the thumb to the other end and back does not fire a click event
    assert_false: expected false got true
  [FAIL] Setting checked during a drag stops the drag
    assert_true: expected true got false
  [FAIL] Dragging the thumb of a right-to-left switch from right to left toggles it
    assert_true: expected true got false
  [FAIL] Dragging the thumb of a vertical switch from top to bottom toggles it
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-02.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023540210D898 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/event-select-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/disabled-click-picker-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/selection-pointer.html`: **skipped**. Chromium's TestExpectations skips it: Disable top flakes trigger step failure on builders (`crbug.com/1386214 [ Win ] external/wpt/html/semantics/forms/the-input-element/selection-pointer.html [ Skip Timeout ]`)
- `external/wpt/html/semantics/forms/the-input-element/file-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>405 passed</summary>

- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder.html`
- `external/wpt/html/semantics/forms/the-input-element/default-type.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-null.html`
- `external/wpt/html/semantics/forms/the-input-element/password-delete-space.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focused-and-scrolled-into-view.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/radio.html`
- `external/wpt/html/semantics/forms/the-input-element/email-value-idn.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-input-cancel.html`
- `external/wpt/html/semantics/forms/the-input-element/change-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/radio-multiple-selected.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/range-restore-oninput-onchange-event.https.html`
- `external/wpt/html/semantics/forms/the-input-element/input-importNode-to-detached-document-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/input-form-detach-style-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validationmessage.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/input-disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepup.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/input-step-float.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/time-focus-dynamic-value-change.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/date-readonly-keyboard.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/disabled-file-input-click-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-trailing-zeros.html`
- `external/wpt/html/semantics/forms/the-input-element/invalid-datalist-options-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-activation.window.html`
- `external/wpt/html/semantics/forms/the-input-element/password.html`
- `external/wpt/html/semantics/forms/the-input-element/input-height.html`
- `external/wpt/html/semantics/forms/the-input-element/input-whitespace.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-file-to-text-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-during-activation-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-disabled-readonly.html`
- `external/wpt/html/semantics/forms/the-input-element/selection-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/files.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-dirty-flag.html`
- `external/wpt/html/semantics/forms/the-input-element/number-constraint-validation.html`
- `external/wpt/html/semantics/forms/the-input-element/large-step-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner-reset.html`
- `external/wpt/html/semantics/forms/the-input-element/range-setattribute-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/input-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/image-click-form-data.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-prevented-default.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/radio-disconnected-group-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-added-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/search_input.html`
- `external/wpt/html/semantics/forms/the-input-element/number.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/input-list.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update-no-value.html`
- `external/wpt/html/semantics/forms/the-input-element/time-2.html`
- `external/wpt/html/semantics/forms/the-input-element/cloning-steps.html`
- `external/wpt/html/semantics/forms/the-input-element/date.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/input-labels.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-focusable-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-in-keypress-listener.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-submit.html`
- `external/wpt/html/semantics/forms/the-input-element/checked.xhtml`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-being-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute_v_flag.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-cr.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch.window.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-same-type.html`
- `external/wpt/html/semantics/forms/the-input-element/number-lang-change.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-empty-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-defaultIndeterminate.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-keyboard-navigation-order.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-untrusted-event.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-groupname-case.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/range-2.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update.html`
- `external/wpt/html/semantics/forms/the-input-element/week.html`
- `external/wpt/html/semantics/forms/the-input-element/input-width.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/range-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-input-element/number-does-not-render-if-invalid-value.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-05.html`
- `external/wpt/html/semantics/forms/the-input-element/url.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/range-drag-after-selection.html`
- `external/wpt/html/semantics/forms/the-input-element/file-input-reset-shared-file-list.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-04.html`
- `external/wpt/html/semantics/forms/the-input-element/input-text-overflow-ellipsis-scroll.html`
- `external/wpt/html/semantics/forms/the-input-element/dynamic-value-update.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change.html`
- `external/wpt/html/semantics/forms/the-input-element/date-time-with-trusted-types.html`
- `external/wpt/html/semantics/forms/the-input-element/image01.html`
- `external/wpt/html/semantics/forms/the-input-element/input-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/button.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-user-gesture.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur.html`
- `external/wpt/html/semantics/forms/the-input-element/color-attributes.window.html`
- `external/wpt/html/semantics/forms/the-input-element/email-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-does-not-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/required_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-nonexistent.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-value.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-double-activate-pseudo.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden-charset-case-sensitive.html`
- `external/wpt/html/semantics/forms/the-input-element/time.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validity.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-number-rtl-invalid-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-text-to-file-to-text.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-checked.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-01.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/input-seconds-leading-zeroes.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-add-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode.html`
- `external/wpt/html/semantics/forms/the-input-element/month.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-crlf.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/number-renders-even-if-invalid-typed.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-button.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/change-to-empty-value.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-duplicate-id-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/number-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/selection.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-value-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/clone.html`
- `external/wpt/html/semantics/forms/the-input-element/color.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/radio-morphed.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-realignment.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength.html`
- `external/wpt/html/semantics/forms/the-input-element/minlength.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-03.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-reentrant-blur.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/text.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/number-invalid-scientific-key-events.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/defaultValue-clobbering.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-attempt-focus-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-willvalidate.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-nan.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password-when-parent-has-spellcheck-attr-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/time-datalist-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength-number.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-cross-origin-iframe.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-first-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-remove-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/range.html`
- `external/wpt/html/semantics/forms/the-input-element/image-width-height.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/auto-direction-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-02.html`
- `external/wpt/html/semantics/forms/the-input-element/color.window.html`
- `external/wpt/html/semantics/forms/the-input-element/email.html`
- `external/wpt/html/semantics/forms/the-input-element/telephone.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/input-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/reset.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/css/selectors/invalidation/crashtests/has-pseudoclass-only-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/nth-child-of-attribute-crash.html`
- `external/wpt/css/selectors/invalidation/dir-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-in-adjacent-position.html`
- `external/wpt/css/selectors/invalidation/defined.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-002-crash.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-001-crash.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-checked.html`
- `external/wpt/css/selectors/invalidation/nth-of-namespace-class-invalidation-crash.html`
- `external/wpt/css/selectors/invalidation/attribute-or-elemental-selectors-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-is-child-combinator.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/selectorText-dynamic-001.html`
- `external/wpt/css/selectors/invalidation/negated-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/not-002.html`
- `external/wpt/css/selectors/invalidation/negated-has-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/negated-last-of-type-invalidation.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-shared-argument-multiple-rules.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/negated-first-of-type-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/has-with-not.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/has-in-ancestor-position.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/attribute-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-hover.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/user-action-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-slot-reassignment.html`
- `external/wpt/css/selectors/invalidation/target-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/where.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/sheet-attribute-selector.html`
- `external/wpt/css/selectors/invalidation/host-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-xhtml.xhtml`
- `external/wpt/css/selectors/invalidation/has-complexity.html`
- `external/wpt/css/selectors/invalidation/enabled-disabled.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute.html`
- `external/wpt/css/selectors/invalidation/first-child-last-child.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child-sibling-remove.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-multiple-document-elements.html`
- `external/wpt/css/selectors/invalidation/child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child.html`
- `external/wpt/css/selectors/invalidation/has-in-is-non-subject-compound.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element-subject-child-mutation.html`
- `external/wpt/css/selectors/invalidation/negated-nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/any-link-pseudo.html`
- `external/wpt/css/selectors/invalidation/has-pseudoclass-only.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo-and-never-matching.html`
- `external/wpt/css/selectors/invalidation/media-loading-pseudo-classes-in-has.sub.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-child-changes.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/location-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-001.html`
- `external/wpt/css/selectors/invalidation/attribute.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-002.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class.html`
- `external/wpt/css/selectors/invalidation/hover-active-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-css-nesting-shared.html`
- `external/wpt/css/selectors/invalidation/not-001.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-document-element.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-001.html`
- `external/wpt/css/selectors/invalidation/modal-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/focus-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-subject-position.html`
- `external/wpt/css/selectors/invalidation/state-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/has-sibling-insertion-removal.html`
- `external/wpt/css/selectors/invalidation/has-sibling-propagation.html`
- `external/wpt/css/selectors/invalidation/input-in-range-disabled-crash.html`
- `external/wpt/css/selectors/invalidation/defined-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-in-parent-position.html`
- `external/wpt/css/selectors/invalidation/input-in-range-in-has-with-readonly.html`
- `external/wpt/css/selectors/invalidation/any-link-attribute-removal.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-for-wiping-an-element.html`
- `external/wpt/css/selectors/invalidation/input-in-range-with-disabled.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-003-crash.html`
- `external/wpt/css/selectors/invalidation/negated-nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo.html`
- `external/wpt/css/selectors/invalidation/is.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/host-context-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-is.html`
- `external/wpt/css/selectors/invalidation/fullscreen-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/media-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/quirks-mode-stylesheet-dynamic-add-001.html`
- `external/wpt/css/selectors/invalidation/subject-has-invalidation-with-display-none-anchor-element.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/user-valid-user-invalid.html`
- `external/wpt/css/selectors/invalidation/sibling.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-is.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/input-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-first-in-sibling-chain.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr-largedom.html`
- `external/wpt/css/selectors/invalidation/has-with-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/nth-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/option-disabled-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has-display-none.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-003.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-append-first-node.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/open-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-in-sibling-position.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-complex.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute-xml.xhtml`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree-002.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-002.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-has.html`
- `external/wpt/css/selectors/invalidation/id-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-after-removing-non-first-element.html`
- `external/wpt/css/selectors/invalidation/input-children-changed.html`
- `external/wpt/css/selectors/invalidation/placeholder-shown.html`
- `external/wpt/css/selectors/invalidation/has-non-identifying-compound-insertion.html`
- `external/wpt/css/selectors/invalidation/part-dir.html`
- `external/wpt/css/selectors/invalidation/class-id-attr.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-has.html`
- `external/wpt/css/selectors/invalidation/has-unstyled.html`
- `external/wpt/css/selectors/invalidation/part-lang.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-004.html`
- `external/wpt/css/selectors/invalidation/typed-child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/part-pseudo.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-sibling.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-headingoffset.html`
- `external/wpt/css/selectors/invalidation/has-side-effect.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-shadow-root.html`
- `fast/forms/password/password-losing-focus.html`
- `fast/forms/password/password-eye-icon-font-size-48px.html`
- `fast/forms/password/password-eye-icon-zoom-0.5x.html`
- `fast/forms/password/password-alt-f8.html`
- `fast/forms/password/password-alt-f8-twice.html`
- `fast/forms/password/password-non-empty.html`
- `fast/forms/password/password-eye-icon-zoom-4x.html`
- `fast/forms/password/password-no-reveal-button.html`
- `fast/forms/password/password-eye-icon-font-size-4px.html`
- `fast/forms/password/password-small-size-alt-f8.html`
- `fast/forms/password/password-script.html`
- `fast/forms/password/password-doubleclick-selection.html`
- `fast/forms/password/password-placeholder-text-security.html`
- `fast/forms/password/password-mismatched_glyph.html`
- `fast/forms/password/password-with-csp.html`
- `fast/forms/password/password-small-size.html`
- `fast/forms/password/password-length-emoji.html`

</details>

## Performance

**Passed**: blink_perf.css -0.4% overall (slowest story NamedContainerLookup_html_1 12.7%); blink_perf.dom 0.1% overall (slowest story custom_element_default_style_with_shadow_html_1 0.7%). Medians of 3 rounds on a shared PC; fails above 10%.

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

Ran 2026-12-18 05:34 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 128.3 minutes.

166 stories: 165 passed, 1 slower.

### Didn't pass or didn't run

- `blink_perf.css/NamedContainerLookup_html_1 (NamedContainerLookup)`: **slower** (12.7%). More than 10% slower with the feature on.

<details markdown="1"><summary>165 passed</summary>

- `blink_perf.css/HighlightInheritanceSelected_html_1 (HighlightInheritanceSelected)` (-0.7%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (LoadSemanticPageExample)` (0.9%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeSelector_html_1 (ChangeStyleQualifiedDataAttributeSelector)` (0.8%)
- `blink_perf.css/NestingIdentNonProperty_html_1 (NestingIdentNonProperty)` (-1.2%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (ChangeStyleQualifiedDataAttributeWithValueSelector)` (2.8%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (Document::updateStyle)` (0.2%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (Document::recalcStyle)` (0.7%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (StyleEngine::invalidateMixinDependentTreeScopes)` (2.7%)
- `blink_perf.css/NestingIdentLeadingBraces_html_1 (NestingIdentLeadingBraces)` (0.5%)
- `blink_perf.css/ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector_html_1 (ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector)` (-0.6%)
- `blink_perf.css/HasSiblingDescendantInvalidation_html_1 (HasSiblingDescendantInvalidation)` (-0.1%)
- `blink_perf.css/ChangeStyleSingleClassSelector_html_1 (Document::updateStyle)` (-0.8%)
- `blink_perf.css/CSSCountersReversedCreate3_html_1 (CSSCountersReversedCreate3)` (-0.2%)
- `blink_perf.css/ChangeStylePartialAttributeMatchingSelector_html_1 (Document::recalcStyle)` (-0.4%)
- `blink_perf.css/BigContainerQuery_html_1 (BigContainerQuery)` (0.3%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (Document::recalcStyle)` (1.2%)
- `blink_perf.css/ChangeStylePartialAttributeMatchingSelector_html_1 (ChangeStylePartialAttributeMatchingSelector)` (1%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (Document::rebuildLayoutTree)` (3.8%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (LoadBootstrapBlog)` (4.6%)
- `blink_perf.css/CSSPropertySetterGetterMethods_html_1 (CSSPropertySetterGetterMethods)` (-0.5%)
- `blink_perf.css/CustomPropertiesNonRootInheritance_html_1 (CustomPropertiesNonRootInheritance)` (0.9%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (Document::updateStyle)` (-4.6%)
- `blink_perf.css/AtScope_html_1 (AtScope)` (-0.8%)
- `blink_perf.css/CustomPropertiesDependency_html_1 (CustomPropertiesDependency)` (-0.6%)
- `blink_perf.css/HasSiblingInvalidation_html_1 (HasSiblingInvalidation)` (0.1%)
- `blink_perf.css/ChangeStyleNewRuleInExistingStylesheet_html_1 (ChangeStyleNewRuleInExistingStylesheet)` (0.6%)
- `blink_perf.css/ImplicitScopeShared_html_1 (ImplicitScopeShared)` (0%)
- `blink_perf.css/ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector_html_1 (Document::updateStyle)` (-2.4%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (CSSParserImpl::parseStyleSheet.parse)` (0.1%)
- `blink_perf.css/MixinUnrelatedStyleChange_html_1 (StyleSheetCollection::updateMixins)` (-3.7%)
- `blink_perf.css/ChangeStyleShallowTree_html_1 (Document::updateStyle)` (-16.4%)
- `blink_perf.css/ChangeStyleCSSVariableRecalc_html_1 (ChangeStyleCSSVariableRecalc)` (-0%)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (ChangeStyleGrandChildElementSelector)` (2.6%)
- `blink_perf.css/CustomPropertiesIdenticalSets_html_1 (CustomPropertiesIdenticalSets)` (0.9%)
- `blink_perf.css/HasDescendantInvalidationWith1NonMatchingHasRule_html_1 (HasDescendantInvalidationWith1NonMatchingHasRule)` (-0.6%)
- `blink_perf.css/HasSiblingDescendantInvalidationAllSubjects_html_1 (HasSiblingDescendantInvalidationAllSubjects)` (-0.6%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (Document::rebuildLayoutTree)` (-6.9%)
- `blink_perf.css/CSSCountersReversedCreate2_html_1 (CSSCountersReversedCreate2)` (-0.4%)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (Document::updateStyle)` (4.2%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (Document::rebuildLayoutTree)` (-2.3%)
- `blink_perf.css/ChangeStyleSingleNthChildSelector_html_1 (Document::recalcStyle)` (-2.6%)
- `blink_perf.css/CSSPropertySetterGetter_html_1 (CSSPropertySetterGetter)` (-0.1%)
- `blink_perf.css/AttributeDescendantSelector_html_1 (AttributeDescendantSelector)` (-0.6%)
- `blink_perf.css/ImplicitAtScopeMatching_html_1 (ImplicitAtScopeMatching)` (-0.3%)
- `blink_perf.css/ChangeStyleChildClassSelector_html_1 (ChangeStyleChildClassSelector)` (1.3%)
- `blink_perf.css/ChangeStyleMultipleClassSelector_html_1 (ChangeStyleMultipleClassSelector)` (0%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (Document::recalcStyle)` (0.2%)
- `blink_perf.css/ClassDescendantSelector_html_1 (ClassDescendantSelector)` (-0.4%)
- `blink_perf.css/ChangeStyleCustomPropertyDeclaration_html_1 (ChangeStyleCustomPropertyDeclaration)` (0.8%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (MixinInvalidationManyShadows)` (0.1%)
- `blink_perf.css/FocusUpdate_html_1 (FocusUpdate)` (0.3%)
- `blink_perf.css/CustomPropertiesLargeRootSet_html_1 (CustomPropertiesLargeRootSet)` (-1%)
- `blink_perf.css/ChangeStyleChildElementSelectors_html_1 (ChangeStyleChildElementSelectors)` (2.9%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeSelector_html_1 (ChangeStyleUnqualifiedDataAttributeSelector)` (0.8%)
- `blink_perf.css/ChangeStylePairOfNthChildSelector_html_1 (Document::updateStyle)` (3.2%)
- `blink_perf.css/HasDescendantInAncestorPositionInvalidation_html_1 (HasDescendantInAncestorPositionInvalidation)` (0.2%)
- `blink_perf.css/ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector_html_1 (Document::recalcStyle)` (-2.5%)
- `blink_perf.css/CSSLogicalDirection_html_1 (CSSLogicalDirection)` (0.3%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (Document::updateStyle)` (0.3%)
- `blink_perf.css/ChangeStyleUnrelatedAttributeSelector_html_1 (ChangeStyleUnrelatedAttributeSelector)` (0%)
- `blink_perf.css/ChangeStyleUniversalSelector_html_1 (ChangeStyleUniversalSelector)` (-1.6%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (ChangeStyleSinglePseudoSelector)` (-1.8%)
- `blink_perf.css/ChangeStyleUnrelatedAttributeSelector_html_1 (Document::updateStyle)` (-2.2%)
- `blink_perf.css/ChangeStyleShallowTree_html_1 (ChangeStyleShallowTree)` (-1%)
- `blink_perf.css/HasDescendantInvalidationWithoutNonMatchingHasRule_html_1 (HasDescendantInvalidationWithoutNonMatchingHasRule)` (0.9%)
- `blink_perf.css/ChangeStyleElementSelector_html_1 (ChangeStyleElementSelector)` (-0.8%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (MixinInvalidationOneShadow)` (1.7%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeSelector_html_1 (Document::recalcStyle)` (1.5%)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (Document::recalcStyle)` (4.1%)
- `blink_perf.css/SelectorCountScaling_html_1 (SelectorCountScaling)` (0.2%)
- `blink_perf.css/ChangeStylePairOfNthChildSelector_html_1 (ChangeStylePairOfNthChildSelector)` (2.7%)
- `blink_perf.css/HasDescendantInvalidationMultipleSubjects_html_1 (HasDescendantInvalidationMultipleSubjects)` (0.2%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (Document::recalcStyle)` (-0.8%)
- `blink_perf.css/ChangeStyleMultipleClassSelector_html_1 (Document::recalcStyle)` (-1.3%)
- `blink_perf.css/HasSiblingInvalidationAllSubjects_html_1 (HasSiblingInvalidationAllSubjects)` (-0.2%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (Document::updateStyle)` (-0.7%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (Document::updateStyle)` (1.4%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (CSSParserImpl::parseStyleSheet.parse)` (2.3%)
- `blink_perf.css/ChangeStylePartialAttributeMatchingSelector_html_1 (Document::updateStyle)` (-0.3%)
- `blink_perf.css/ChangeStyleSingleNthChildSelector_html_1 (ChangeStyleSingleNthChildSelector)` (-4.4%)
- `blink_perf.css/ChangeStyleElementSelector_html_1 (Document::recalcStyle)` (0.2%)
- `blink_perf.css/ChangeStyleChildClassSelector_html_1 (Document::recalcStyle)` (0.3%)
- `blink_perf.css/CSSPropertyUpdateValue_html_1 (CSSPropertyUpdateValue)` (-0.8%)
- `blink_perf.css/CSSQuotesCreate_html_1 (CSSQuotesCreate)` (0.2%)
- `blink_perf.css/ChangeStyleNewRuleInExistingStylesheet_html_1 (Document::updateStyle)` (6.8%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (ChangeStyleUnqualifiedDataAttributeWithValueSelector)` (0.8%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (StyleEngine::invalidateMixinDependentTreeScopes)` (2.2%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (Document::recalcStyle)` (0.1%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeSelector_html_1 (Document::updateStyle)` (-2.1%)
- `blink_perf.css/ChangeStyleUniversalSelector_html_1 (Document::recalcStyle)` (-0.5%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (LocalFrameView::RunPaintLifecyclePhase)` (0.5%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (Document::updateStyle)` (-6.5%)
- `blink_perf.css/ExplicitInheritance_html_1 (ExplicitInheritance)` (-0.3%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (StyleSheetCollection::updateMixins)` (-0.7%)
- `blink_perf.css/ChangeStyleSingleNthChildSelector_html_1 (Document::updateStyle)` (-2.6%)
- `blink_perf.css/ChangeStyleSingleClassSelector_html_1 (Document::recalcStyle)` (-0.7%)
- `blink_perf.css/NestingIdentInvalidValue_html_1 (NestingIdentInvalidValue)` (-0.8%)
- `blink_perf.css/HasInvalidationFiltering_html_1 (HasInvalidationFiltering)` (-0.1%)
- `blink_perf.css/ChangeStyleMultipleClassSelector_html_1 (Document::updateStyle)` (-1.3%)
- `blink_perf.css/CustomPropertiesVarAlias_html_1 (CustomPropertiesVarAlias)` (-2.5%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (Document::recalcStyle)` (5%)
- `blink_perf.css/AtScopeInsertion_html_1 (AtScopeInsertion)` (-15.3%)
- `blink_perf.css/ChangeStyleChildClassSelector_html_1 (Document::updateStyle)` (0.2%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (StyleSheetCollection::updateMixins)` (-2.6%)
- `blink_perf.css/ChangeStyleChildElementSelectors_html_1 (Document::recalcStyle)` (2.8%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (StyleSheetContents::rebuildRuleSetForMixins)` (-0.2%)
- `blink_perf.css/PseudoClassSelectors_html_1 (PseudoClassSelectors)` (-0.4%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (ChangeStyleNestedPseudoSelector)` (-4.8%)
- `blink_perf.css/ChangeStyleElementSelector_html_1 (Document::updateStyle)` (0.1%)
- `blink_perf.css/CustomPropertiesCascade_html_1 (CustomPropertiesCascade)` (0.9%)
- `blink_perf.css/ClassInvalidation_html_1 (ClassInvalidation)` (-0.1%)
- `blink_perf.css/MixinUnrelatedStyleChange_html_1 (MixinUnrelatedStyleChange)` (0.5%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (Document::recalcStyle)` (0.3%)
- `blink_perf.css/ChangeStyleShallowTree_html_1 (Document::recalcStyle)` (-19.1%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (CSSParserImpl::parseStyleSheet.parse)` (-0.1%)
- `blink_perf.css/CustomPropertiesRootInheritance_html_1 (CustomPropertiesRootInheritance)` (0.4%)
- `blink_perf.css/CSSCountersCreate_html_1 (CSSCountersCreate)` (-0.4%)
- `blink_perf.css/HasDescendantInvalidation_html_1 (HasDescendantInvalidation)` (0.3%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (Document::recalcStyle)` (2.5%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (Document::recalcStyle)` (-6.6%)
- `blink_perf.css/ImplicitAtScope_html_1 (ImplicitAtScope)` (1.1%)
- `blink_perf.css/ChangeStylePairOfNthChildSelector_html_1 (Document::recalcStyle)` (2.8%)
- `blink_perf.css/ScrollbarPseudoSelector_html_1 (ScrollbarPseudoSelector)` (-6.5%)
- `blink_perf.css/CustomPropertiesPendingSubstitution_html_1 (CustomPropertiesPendingSubstitution)` (-0.7%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeSelector_html_1 (Document::recalcStyle)` (-2.1%)
- `blink_perf.css/CSSCountersReversedCreate1_html_1 (CSSCountersReversedCreate1)` (-0.8%)
- `blink_perf.css/ChangeStyleUnrelatedAttributeSelector_html_1 (Document::recalcStyle)` (-1.1%)
- `blink_perf.css/ImplicitAtScopeInsertion_html_1 (ImplicitAtScopeInsertion)` (0.4%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (StyleSheetContents::rebuildRuleSetForMixins)` (-0.1%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (Document::updateStyle)` (4.9%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (Document::recalcStyle)` (-3.7%)
- `blink_perf.css/HasDescendantInvalidationAllSubjects_html_1 (HasDescendantInvalidationAllSubjects)` (-0.7%)
- `blink_perf.css/AtScopeAncestor_html_1 (AtScopeAncestor)` (0%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (Document::updateStyle)` (-0.2%)
- `blink_perf.css/ChangeStyleUniversalSelector_html_1 (Document::updateStyle)` (-0.3%)
- `blink_perf.css/ChangeStyleSingleClassSelector_html_1 (ChangeStyleSingleClassSelector)` (-0.8%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeSelector_html_1 (Document::updateStyle)` (1.4%)
- `blink_perf.css/HighlightInheritanceRecalc_html_1 (HighlightInheritanceRecalc)` (-1.1%)
- `blink_perf.css/HasDescendantInvalidationWithMultipleNonMatchingHasRules_html_1 (HasDescendantInvalidationWithMultipleNonMatchingHasRules)` (-0.5%)
- `blink_perf.css/NestingIdentKnownProperty_html_1 (NestingIdentKnownProperty)` (-1.1%)
- `blink_perf.css/ModifySelectorText_html_1 (ModifySelectorText)` (-0.1%)
- `blink_perf.css/ChangeStyleChildElementSelectors_html_1 (Document::updateStyle)` (2.9%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (Document::rebuildLayoutTree)` (-2.1%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (LoadMaterializeStarterPage)` (-0.2%)
- `blink_perf.dom/select_single_remove_html_1 (select-single-remove)` (-0.2%)
- `blink_perf.dom/select_multiple_add_html_1 (select-multiple-add)` (-0.1%)
- `blink_perf.dom/remove_text_nodes_under_subtree_observer_html_1 (remove-text-nodes-under-subtree-observer)` (0.3%)
- `blink_perf.dom/select_open_picker_html_1 (select-open-picker)` (0.4%)
- `blink_perf.dom/custom_element_default_style_html_1 (custom-element-default-style)` (0.5%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_html_1 (child-list-mutation-with-unrelated-observer)` (0.2%)
- `blink_perf.dom/insert_text_with_dir_auto_html_1 (insert-text-with-dir-auto)` (0.4%)
- `blink_perf.dom/select_single_add_html_1 (select-single-add)` (-0.1%)
- `blink_perf.dom/clone_node_containing_form_elements_inserted_into_collection_html_1 (clone-node-containing-form-elements-inserted-into-collection)` (0.1%)
- `blink_perf.dom/customizable_select_single_remove_html_1 (customizable-select-single-remove)` (0.2%)
- `blink_perf.dom/customizable_select_single_add_html_1 (customizable-select-single-add)` (0.5%)
- `blink_perf.dom/custom_element_default_style_with_shadow_html_1 (custom-element-default-style-with-shadow)` (0.7%)
- `blink_perf.dom/deep_tree_clonenode_html_1 (deep-tree-clonenode)` (-1.7%)
- `blink_perf.dom/replace_text_with_dir_auto_html_1 (replace-text-with-dir-auto)` (0.3%)
- `blink_perf.dom/range_get_client_rects_deep_tree_html_1 (range-get-client-rects-deep-tree)` (-0.2%)
- `blink_perf.dom/modify_element_title_html_1 (modify-element-title)` (0.4%)
- `blink_perf.dom/modify_element_id_html_1 (modify-element-id)` (0.7%)
- `blink_perf.dom/modify_element_classname_html_1 (modify-element-classname)` (0.3%)
- `blink_perf.dom/long_sibling_list_html_1 (long-sibling-list)` (0.1%)
- `blink_perf.dom/range_select_node_html_1 (range-select-node)` (0.2%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_connected_html_1 (child-list-mutation-with-unrelated-observer-connected)` (0.2%)

</details>

## Security review

**Not passed**

The patch writer's review against Chromium's security guidelines.

- No parsing of untrusted input and no new IPC: the attribute is a boolean, the state is a lazily created garbage-collected RevealState (bool, TaskHandle, String) traced from HTMLInputElement, and the toggle task holds the input and event with WrapPersistent, as popovers do.
- Script (beforetoggle) runs only where events already fire: the blur dispatch, the reveal button's click and the field's keydown default handlers, the revealed setter, form.submit() and the visibility change before visibilitychange; never during style or layout, and paths in the middle of DOM or value changes (RemovedFrom, ParseAttribute, UpdateType, SetValue, PrepareForSubmission before frame->Client()) hide without firing beforetoggle.
- After script, callers only mark the event handled and return.
- Nothing is cross-origin.
- Marked not ok because the privacy rule the spec relies on, that an autofilled password can't be shown until the user edits it, depends on HTMLFormControlElement::IsAutofilled() staying set for every autofill and password manager fill path, which I couldn't verify by reading Blink alone; if some path leaves it clear, someone with brief access to the computer could reveal a saved password.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/reveal-attribute/edge-cases.html`: After Tab has moved the focus to the reveal button, keys are pressed where the focus is (`test_driver.Actions()`), not with `send_keys(input, …)`. No assertion changed.
  - Why: In content_shell, `send_keys()` focuses the element it is given first, which moves the focus from the button back to the field, so the test pressed the key in the wrong place. Approved on 2026-12-25.
- `wpt_internal/reveal-attribute/hiding.html`: The proposal's test puts the text cursor at the end of the field before it types. No assertion changed.
  - Why: In content_shell the cursor starts at the beginning of the field. Approved on 2026-12-25.

Config: [confirmed flaky tests](https://github.com/arronei/project-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
