# The `note` element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 182/182 proposal tests; web_tests: All 13 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/note-element`.

Ran 2027-01-01 23:02 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 0.4 minutes.

29 tests: 25 passed, 4 skipped.

### Didn't pass or didn't run

- `wpt_internal/note-element/manual/print-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-element/manual/focus-ring-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-element/manual/copying-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>25 passed</summary>

- `note-element/tests/accessibility.html` (8/8 subtests)
- `note-element/tests/calls.html` (18/18 subtests)
- `note-element/tests/copying.https.html` (5/5 subtests)
- `note-element/tests/dom.html` (5/5 subtests)
- `note-element/tests/dynamic.html` (14/14 subtests)
- `note-element/tests/focus.html` (20/20 subtests)
- `note-element/tests/interface.html` (9/9 subtests)
- `note-element/tests/keyboard.html` (4/4 subtests)
- `note-element/tests/nested.html` (8/8 subtests)
- `note-element/tests/numbering.html` (47/47 subtests)
- `note-element/tests/parsing.html` (7/7 subtests)
- `note-element/tests/rendering.html` (37/37 subtests)
- `wpt_internal/note-element/accessibility.html`
- `wpt_internal/note-element/keyboard.html`
- `wpt_internal/note-element/numbering.html`
- `wpt_internal/note-element/calls.html`
- `wpt_internal/note-element/dom.html`
- `wpt_internal/note-element/copying.https.html`
- `wpt_internal/note-element/rendering.html`
- `wpt_internal/note-element/interface.html`
- `wpt_internal/note-element/dynamic.html`
- `wpt_internal/note-element/focus.html`
- `wpt_internal/note-element/nested.html`
- `wpt_internal/note-element/edge-cases.html`
- `wpt_internal/note-element/parsing.html`

</details>

## Memory safety

**Passed**: 476 tests ran as expected (464 passed, 12 didn't), 3 didn't: 2 of them also fail without the feature.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2027-01-01 23:02 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 4.4 minutes.

494 tests: 464 passed, 15 skipped, 1 unexpected pass, 12 expected failures, 2 known failures.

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
- `external/wpt/css/CSS2/floats/floats-rule7-outside-right-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7edc021306b0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-007.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7edc02132d58 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule3-outside-left-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7edc021330f8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-006.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7edc02135a00 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-008.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7edc0212b448 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-009.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7b240212b848 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-006.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7b240212ef30 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/float-nowrap-8.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7b240212f2c8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/float-nowrap-7.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7b240212b4d8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule3-outside-right-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7b2402133140 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/float-nowrap-9.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7edc021237a0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule7-outside-left-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7edc0212b450 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html-aam/accname-computation-by-element/inputs-with-placeholders.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT).
- `wpt_internal/note-element/manual/print-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-element/manual/copying-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/CSS2/floats-clear/floats-128.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-110.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-108.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-131.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-127.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-129.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-137.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-109.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-126.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floating-replaced-height-008.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-130.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `wpt_internal/note-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-element/manual/focus-ring-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>464 passed</summary>

- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-011.xht`
- `external/wpt/css/CSS2/floats-clear/clear-with-top-margin-after-cleared-empty-block.html`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-035.xht`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-balancing-001.html`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-024.xht`
- `external/wpt/css/CSS2/floats-clear/no-clearance-due-to-large-margin-after-left-right.html`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-017.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-016.xht`
- `external/wpt/css/CSS2/floats-clear/floats-119.xht`
- `external/wpt/css/CSS2/floats-clear/remove-block-before-self-collapsing-sibling-with-clearance.html`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-157.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-003.xht`
- `external/wpt/css/CSS2/floats-clear/floats-125.xht`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-balancing-002.html`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-001.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-012.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-005.xht`
- `external/wpt/css/CSS2/floats-clear/floats-115.xht`
- `external/wpt/css/CSS2/floats-clear/clear-clearance-calculation-004.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-027.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-004.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-014.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-007.xht`
- `external/wpt/css/CSS2/floats-clear/negative-clearance-after-adjoining-float.html`
- `external/wpt/css/CSS2/floats-clear/clear-on-parent.html`
- `external/wpt/css/CSS2/floats-clear/floats-009.xht`
- `external/wpt/css/CSS2/floats-clear/clear-after-top-margin.html`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-001.xht`
- `external/wpt/css/CSS2/floats-clear/floats-015.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-031.xht`
- `external/wpt/css/CSS2/floats-clear/floats-113.xht`
- `external/wpt/css/CSS2/floats-clear/floats-043.xht`
- `external/wpt/css/CSS2/floats-clear/adjacent-floats-001.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-006.xht`
- `external/wpt/css/CSS2/floats-clear/float-006.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-007.xht`
- `external/wpt/css/CSS2/floats-clear/floats-028.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-033.xht`
- `external/wpt/css/CSS2/floats-clear/floats-132.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-009.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-014.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-001.xht`
- `external/wpt/css/CSS2/floats-clear/clear-initial-001.xht`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-balancing-003.html`
- `external/wpt/css/CSS2/floats-clear/floats-152.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-008.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-121.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-003.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-004.xht`
- `external/wpt/css/CSS2/floats-clear/floats-141.xht`
- `external/wpt/css/CSS2/floats-clear/floats-024.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-034.xht`
- `external/wpt/css/CSS2/floats-clear/clearance-006.xht`
- `external/wpt/css/CSS2/floats-clear/floats-136.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-002.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-142.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-125.xht`
- `external/wpt/css/CSS2/floats-clear/floats-124.xht`
- `external/wpt/css/CSS2/floats-clear/clear-on-replaced-element.html`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-nested-forced-clearance-004.html`
- `external/wpt/css/CSS2/floats-clear/floats-004.xht`
- `external/wpt/css/CSS2/floats-clear/float-003.xht`
- `external/wpt/css/CSS2/floats-clear/clear-005.xht`
- `external/wpt/css/CSS2/floats-clear/nested-clearance-new-formatting-context.html`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-nested-forced-clearance-002.html`
- `external/wpt/css/CSS2/floats-clear/clear-clearance-calculation-005.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-008a.xht`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-before-clearance.html`
- `external/wpt/css/CSS2/floats-clear/floats-146.xht`
- `external/wpt/css/CSS2/floats-clear/clear-default-inheritance-001.xht`
- `external/wpt/css/CSS2/floats-clear/floats-101.xht`
- `external/wpt/css/CSS2/floats-clear/floats-112.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-012.xht`
- `external/wpt/css/CSS2/floats-clear/floats-003.xht`
- `external/wpt/css/CSS2/floats-clear/clear-001.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-004.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-009.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-014.xht`
- `external/wpt/css/CSS2/floats-clear/floats-039.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-007.xht`
- `external/wpt/css/CSS2/floats-clear/floats-036.xht`
- `external/wpt/css/CSS2/floats-clear/floats-041.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-004.xht`
- `external/wpt/css/CSS2/floats-clear/floats-149.xht`
- `external/wpt/css/CSS2/floats-clear/floats-026.xht`
- `external/wpt/css/CSS2/floats-clear/table-among-floats-001.html`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-008.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-004a.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-006.xht`
- `external/wpt/css/CSS2/floats-clear/floats-154.xht`
- `external/wpt/css/CSS2/floats-clear/floats-150.xht`
- `external/wpt/css/CSS2/floats-clear/floats-138.xht`
- `external/wpt/css/CSS2/floats-clear/floats-145.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-158.xht`
- `external/wpt/css/CSS2/floats-clear/floats-111.xht`
- `external/wpt/css/CSS2/floats-clear/clear-004.xht`
- `external/wpt/css/CSS2/floats-clear/floats-038.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-003.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-002.xht`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-001.html`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-003.html`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-015.xht`
- `external/wpt/css/CSS2/floats-clear/floats-153.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-008.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-005.xht`
- `external/wpt/css/CSS2/floats-clear/floats-005.xht`
- `external/wpt/css/CSS2/floats-clear/clear-002.xht`
- `external/wpt/css/CSS2/floats-clear/clear-on-parent-with-margins-no-clearance.html`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-013.xht`
- `external/wpt/css/CSS2/floats-clear/no-clearance-adjoining-opposite-float.html`
- `external/wpt/css/CSS2/floats-clear/clear-clearance-calculation-001.xht`
- `external/wpt/css/CSS2/floats-clear/floats-bfc-002.xht`
- `external/wpt/css/CSS2/floats-clear/second-float-inside-empty-cleared-block.html`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-023.xht`
- `external/wpt/css/CSS2/floats-clear/floats-040.xht`
- `external/wpt/css/CSS2/floats-clear/floats-117.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-122.xht`
- `external/wpt/css/CSS2/floats-clear/clear-no-interpolation.html`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-001a.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-007.xht`
- `external/wpt/css/CSS2/floats-clear/clear-on-parent-and-child.html`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-012.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-002.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-015.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-003.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-008.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-011.xht`
- `external/wpt/css/CSS2/floats-clear/floats-027.xht`
- `external/wpt/css/CSS2/floats-clear/floats-147.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-134.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-006.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-013.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-009.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-005.xht`
- `external/wpt/css/CSS2/floats-clear/float-005.xht`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-002.html`
- `external/wpt/css/CSS2/floats-clear/floats-121.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-008.xht`
- `external/wpt/css/CSS2/floats-clear/clear-003.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-007.xht`
- `external/wpt/css/CSS2/floats-clear/floats-133.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-002.xht`
- `external/wpt/css/CSS2/floats-clear/floats-114.xht`
- `external/wpt/css/CSS2/floats-clear/second-float-inside-empty-cleared-block-after-margin.html`
- `external/wpt/css/CSS2/floats-clear/floats-001.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-001.xht`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-nested-forced-clearance.html`
- `external/wpt/css/CSS2/floats-clear/clearance-containing-fragmented-float-crash.html`
- `external/wpt/css/CSS2/floats-clear/floats-019.xht`
- `external/wpt/css/CSS2/floats-clear/floats-030.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-005.xht`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-new-fc-crash.html`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-135.xht`
- `external/wpt/css/CSS2/floats-clear/floats-143.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-166.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-009.xht`
- `external/wpt/css/CSS2/floats-clear/floats-023.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-height-001.xht`
- `external/wpt/css/CSS2/floats-clear/clear-clearance-calculation-002.xht`
- `external/wpt/css/CSS2/floats-clear/floats-029.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-000.xht`
- `external/wpt/css/CSS2/floats-clear/floats-025.xht`
- `external/wpt/css/CSS2/floats-clear/floats-bfc-001.xht`
- `external/wpt/css/CSS2/floats-clear/clear-on-child-with-margins-2.html`
- `external/wpt/css/CSS2/floats-clear/floats-135.xht`
- `external/wpt/css/CSS2/floats-clear/floats-144.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-002.xht`
- `external/wpt/css/CSS2/floats-clear/floats-142.xht`
- `external/wpt/css/CSS2/floats-clear/floats-bfc-003.html`
- `external/wpt/css/CSS2/floats-clear/floats-007.xht`
- `external/wpt/css/CSS2/floats-clear/floats-116.xht`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-000.html`
- `external/wpt/css/CSS2/floats-clear/floats-008.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-018.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-006.xht`
- `external/wpt/css/CSS2/floats-clear/floats-134.xht`
- `external/wpt/css/CSS2/floats-clear/clear-inline-001.xht`
- `external/wpt/css/CSS2/floats-clear/floats-014.xht`
- `external/wpt/css/CSS2/floats-clear/floats-022.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-003.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-015.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-001.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-123.xht`
- `external/wpt/css/CSS2/floats-clear/no-clearance-due-to-large-margin.html`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-003.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-009.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-003.xht`
- `external/wpt/css/CSS2/floats-clear/clear-on-child-with-margins.html`
- `external/wpt/css/CSS2/floats-clear/floats-139.xht`
- `external/wpt/css/CSS2/floats-clear/floats-123.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-005.xht`
- `external/wpt/css/CSS2/floats-clear/floats-031.xht`
- `external/wpt/css/CSS2/floats-clear/clear-clearance-calculation-003.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-004.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-007.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-002.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-002.xht`
- `external/wpt/css/CSS2/floats-clear/floats-120.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-013.xht`
- `external/wpt/css/CSS2/floats-clear/floats-006.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-004.xht`
- `external/wpt/css/CSS2/floats-clear/clear-on-parent-with-margins.html`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-005.xht`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-new-fc.html`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-165.xht`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-balancing-000.html`
- `external/wpt/css/CSS2/floats-clear/floats-122.xht`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-nested-forced-clearance-003.html`
- `external/wpt/css/CSS2/floats-clear/clear-float-001.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-008.xht`
- `external/wpt/css/CSS2/floats-clear/floats-118.xht`
- `external/wpt/css/CSS2/floats-clear/negative-clearance-after-bottom-margin.html`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-006.xht`
- `external/wpt/css/CSS2/floats-clear/floats-002.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-012.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-009.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-010.xht`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-5.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904409.html`
- `external/wpt/css/CSS2/floats/crashtests/float-append-child.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-3.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-1.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1906768.html`
- `external/wpt/css/CSS2/floats/crashtests/float-rewind-parallel-flow-3-crash.html`
- `external/wpt/css/CSS2/floats/crashtests/float-rewind-parallel-flow-1-crash.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-2.html`
- `external/wpt/css/CSS2/floats/crashtests/float-rewind-parallel-flow-2-crash.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904421.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904428.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-8.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-6.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-4.html`
- `external/wpt/css/CSS2/floats/crashtests/huge-width-after-float.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904419.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-7.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-011.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-right-table.xht`
- `external/wpt/css/CSS2/floats/floats-placement-003.html`
- `external/wpt/css/CSS2/floats/float-avoider-next-to-float-with-fractional-height.html`
- `external/wpt/css/CSS2/floats/hit-test-floats-003.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-right-overflow.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-003r.xht`
- `external/wpt/css/CSS2/floats/float-no-interpolation.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-002.html`
- `external/wpt/css/CSS2/floats/float-nowrap-2.html`
- `external/wpt/css/CSS2/floats/floats-placement-008.html`
- `external/wpt/css/CSS2/floats/floats-in-inline-content-intrinsic-size-001.html`
- `external/wpt/css/CSS2/floats/float-in-nested-multicol-001.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-010.html`
- `external/wpt/css/CSS2/floats/float-backface-visibility-change-overhanging.html`
- `external/wpt/css/CSS2/floats/float-table-align-left-quirk.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-005.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-001r.xht`
- `external/wpt/css/CSS2/floats/zero-width-floats-positioning.tentative.html`
- `external/wpt/css/CSS2/floats/float-in-self-painting-inline.html`
- `external/wpt/css/CSS2/floats/floats-placement-001.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-left-overflow.xht`
- `external/wpt/css/CSS2/floats/float-nowrap-5.html`
- `external/wpt/css/CSS2/floats/line-pushed-by-floats-crash.html`
- `external/wpt/css/CSS2/floats/float-under-flatten-under-preserve-3d.html`
- `external/wpt/css/CSS2/floats/floats-in-table-caption-001.html`
- `external/wpt/css/CSS2/floats/negative-margin-float-positioning.html`
- `external/wpt/css/CSS2/floats/float-wider-than-containing-block-next-to-float-taking-no-room.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-009.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-adjoining-float-2.html`
- `external/wpt/css/CSS2/floats/float-paint-relayout.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-left-overflow.xht`
- `external/wpt/css/CSS2/floats/floats-zero-height-wrap-001.xht`
- `external/wpt/css/CSS2/floats/float-nowrap-hyphen-rewind-1.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-004.xht`
- `external/wpt/css/CSS2/floats/floats-placement-002.html`
- `external/wpt/css/CSS2/floats/zero-width-floats.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-left-table.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-001a.tentative.html`
- `external/wpt/css/CSS2/floats/new-fc-relayout.html`
- `external/wpt/css/CSS2/floats/floats-placement-006.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-008.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-007.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-002l.xht`
- `external/wpt/css/CSS2/floats/float-nowrap-6.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-005.xht`
- `external/wpt/css/CSS2/floats/floats-placement-005.html`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-004.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-001.html`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-003.html`
- `external/wpt/css/CSS2/floats/float-with-absolutely-positioned-child-with-static-inset.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-001b.xht`
- `external/wpt/css/CSS2/floats/float-after-float-with-negative-margin-avoids-earlier-float.html`
- `external/wpt/css/CSS2/floats/float-nowrap-3.html`
- `external/wpt/css/CSS2/floats/non-overhanging-float-paint-order.html`
- `external/wpt/css/CSS2/floats/float-in-block-in-inline-001.html`
- `external/wpt/css/CSS2/floats/float-wider-than-line-inside-inline-with-block.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-002r.xht`
- `external/wpt/css/CSS2/floats/floats-saturated-position-crash.html`
- `external/wpt/css/CSS2/floats/float-below-float-with-fractional-height.html`
- `external/wpt/css/CSS2/floats/inheritance.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-004.xht`
- `external/wpt/css/CSS2/floats/float-in-inline-001.html`
- `external/wpt/css/CSS2/floats/remove-float-then-abspos-in-inline.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-float-with-min-width.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float-4.html`
- `external/wpt/css/CSS2/floats/intrinsic-size-float-and-line.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-002r.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-003.tentative.html`
- `external/wpt/css/CSS2/floats/float-stops-intruding-flex-grid-table-dynamic.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-007.html`
- `external/wpt/css/CSS2/floats/floats-rule3-outside-left-001.xht`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-002.html`
- `external/wpt/css/CSS2/floats/computed-float-position-absolute.html`
- `external/wpt/css/CSS2/floats/float-in-block-inside-inline-paint-order.html`
- `external/wpt/css/CSS2/floats/floated-table-wider-than-specified.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-004-ref2.xht`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-003.xht`
- `external/wpt/css/CSS2/floats/table-sizing-with-adjacent-floats.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-004.html`
- `external/wpt/css/CSS2/floats/overflow-scroll-float-paint-order.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float-3.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-003r.xht`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-001a.xht`
- `external/wpt/css/CSS2/floats/float-in-inline-anonymous-block-with-overflow-hidden.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-001l.xht`
- `external/wpt/css/CSS2/floats/floats-rule3-outside-right-001.xht`
- `external/wpt/css/CSS2/floats/float-no-content-beside-001.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-right-overflow.xht`
- `external/wpt/css/CSS2/floats/hit-test-floats-004.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float-2.html`
- `external/wpt/css/CSS2/floats/floats-line-wrap-shifted-001.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-004.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-008.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-003l.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-outside-001.xht`
- `external/wpt/css/CSS2/floats/float-root.html`
- `external/wpt/css/CSS2/floats/float-dynamic-formatting-context.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-left-table.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-003.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-adjoining-float.html`
- `external/wpt/css/CSS2/floats/block-in-inline-become-float.html`
- `external/wpt/css/CSS2/floats/floats-placement-007.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-float-with-margin.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-005.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-012.html`
- `external/wpt/css/CSS2/floats/remove-float-in-first-line.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-right-table.xht`
- `external/wpt/css/CSS2/floats/hit-test-floats-001.html`
- `external/wpt/css/CSS2/floats/remove-block-between-inline-and-float.html`
- `external/wpt/css/CSS2/floats/overhanging-float-paint-order.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-003l.xht`
- `external/wpt/css/CSS2/floats/float-nowrap-1.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-006.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-001r.xht`
- `external/wpt/css/CSS2/floats/float-after-block-with-collapsed-margin-inside-inline.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-float-with-margin-rtl.html`
- `external/wpt/css/CSS2/floats/float-nowrap-4.html`
- `external/wpt/css/CSS2/floats/adjoining-floats-dynamic.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-004-ref.xht`
- `external/wpt/css/CSS2/floats/float-in-block-in-inline-position-001.html`
- `external/wpt/css/CSS2/floats/list-item-taller-than-opportunity-001.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-001.html`
- `external/wpt/css/CSS2/floats/negative-block-margin-pushing-float-out-of-block-formatting-context.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-010.html`
- `external/wpt/css/CSS2/floats/float-after-wrapped-out-of-flow-box.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-001c.xht`
- `external/wpt/css/CSS2/floats/hit-test-floats-002.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-002.tentative.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-002l.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-001l.xht`
- `external/wpt/css/CSS2/floats/floats-placement-004.html`
- `external/wpt/css/CSS2/floats/hit-test-floats-005.html`
- `external/wpt/css/CSS2/floats/zero-available-space-float-positioning.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-left-overflow.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-left-table.xht`
- `external/wpt/css/CSS2/floats/float-avoider-next-to-float-with-empty-margin-box.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-right-overflow.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-right-table.xht`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-001.html`
- `external/wpt/css/CSS2/floats/float-nowrap-3-ref.html`
- `external/wpt/css/CSS2/floats/floats-zero-height-wrap-002.xht`
- `external/wpt/css/CSS2/floats/float-in-inline-002.html`
- `external/wpt/css/CSS2/floats/float-stops-intruding-formatting-context-root-dynamic.html`
- `external/wpt/html-aam/dir-role.tentative.html`
- `external/wpt/html-aam/heading/invalid-nesting.html`
- `external/wpt/html-aam/figure-name-no-figcaption.tentative.html`
- `external/wpt/html-aam/accname-computation-by-element/input-button-submit-reset.html`
- `external/wpt/html-aam/accname-computation-by-element/button.html`
- `external/wpt/html-aam/accname-computation-by-element/figure.html`
- `external/wpt/html-aam/accname-computation-by-element/phrasing-elements.html`
- `external/wpt/html-aam/accname-computation-by-element/img.html`
- `external/wpt/html-aam/accname-computation-by-element/a.html`
- `external/wpt/html-aam/accname-computation-by-element/tr-td-th.tentative.html`
- `external/wpt/html-aam/accname-computation-by-element/input-image.html`
- `external/wpt/html-aam/accname-computation-by-element/output.html`
- `external/wpt/html-aam/accname-computation-by-element/summary.html`
- `external/wpt/html-aam/accname-computation-by-element/area.html`
- `external/wpt/html-aam/accname-computation-by-element/iframe.html`
- `external/wpt/html-aam/accname-computation-by-element/fieldset.html`
- `external/wpt/html-aam/accname-computation-by-element/table.html`
- `external/wpt/html-aam/accname-computation-by-element/section-and-grouping-elements.html`
- `external/wpt/html-aam/img-src-srcset-roles.tentative.html`
- `external/wpt/html-aam/names.html`
- `external/wpt/html-aam/roles-contextual.tentative.html`
- `external/wpt/html-aam/roles-minimum.tentative.html`
- `external/wpt/html-aam/roles.html`
- `external/wpt/html-aam/hidden-names.html`
- `external/wpt/html-aam/table-roles.html`
- `external/wpt/html-aam/roles-contextual.html`
- `external/wpt/html-aam/optgroup-name.tentative.html`
- `external/wpt/html-aam/summary.html`
- `external/wpt/html-aam/roles-generic.tentative.html`
- `external/wpt/html-aam/roles-generic.html`
- `external/wpt/html-aam/optgroup-role.tentative.html`
- `external/wpt/html-aam/aside-in-prefixed-article.html`
- `external/wpt/html-aam/roles-dynamic-switch.window.html`
- `external/wpt/html-aam/area-role.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-click-handler-with-null-browsing-context-crash.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-download-click-404.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-stringifier.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a.text-getter-01.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-download-click.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-type.historical.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-download-click-redirect-to-javascript.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a.text-setter-01.html`
- `external/wpt/html/semantics/text-level-semantics/historical.html`
- `external/wpt/html/semantics/text-level-semantics/crashtests/q-empty.html`
- `external/wpt/html/semantics/text-level-semantics/the-b-element/b-usage.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-auto-dir-default.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-number-following-2.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-paragraph-level-container.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-another-bdi-2.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-letter-preceding-2.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-letter-following-2.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-another-bdi-1.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-letter-following-1.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-missing-pdf.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-number-following-1.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-wrapped.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-letter-preceding-1.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-nested.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-number.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-separate.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-surrounding-run.html`
- `external/wpt/html/semantics/text-level-semantics/the-br-element/br-bidi.html`
- `external/wpt/html/semantics/text-level-semantics/the-br-element/br-bidi-in-inline-ancestors.html`
- `external/wpt/html/semantics/text-level-semantics/the-ruby-element/rt-without-ruby-crash.html`
- `external/wpt/html/semantics/text-level-semantics/the-ruby-element/ruby-usage.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdo-element/bdo-ltr.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdo-element/bdo-override.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdo-element/bdo-child.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdo-element/bidi-001.html`
- `external/wpt/html/semantics/text-level-semantics/the-time-element/001.html`
- `external/wpt/html/semantics/text-level-semantics/the-wbr-element/wbr-element.html`
- `wpt_internal/note-element/rendering.html`
- `wpt_internal/note-element/dom.html`
- `wpt_internal/note-element/nested.html`
- `wpt_internal/note-element/calls.html`
- `wpt_internal/note-element/parsing.html`
- `wpt_internal/note-element/keyboard.html`
- `wpt_internal/note-element/copying.https.html`
- `wpt_internal/note-element/accessibility.html`
- `wpt_internal/note-element/numbering.html`
- `wpt_internal/note-element/dynamic.html`
- `wpt_internal/note-element/interface.html`
- `wpt_internal/note-element/focus.html`
- `wpt_internal/note-element/edge-cases.html`

</details>

## Regressions

**Passed**: 463 tests ran as expected (451 passed, 12 didn't), 3 didn't: 2 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2027-01-01 23:02 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 1.6 minutes.

477 tests: 451 passed, 11 skipped, 1 unexpected pass, 12 expected failures, 2 known failures.

### Didn't pass or didn't run

- `external/wpt/html-aam/roles.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] el-tbody
    assert_equals: &lt;tbody data-testname=&quot;el-tbody&quot; data-expectedrole=&quot;rowgroup&quot; class=&quot;ex&quot;&gt;\n    &lt;tr&gt;\n      &lt;th&gt;1&lt;/th&gt;\n      &lt;td&gt;2&lt;/td&gt;\n      &lt;td&gt;3&lt;/td&gt;\n    &lt;/tr&gt;\n    &lt;tr&gt;\n      &lt;th&gt;4&lt;/th&gt;\n      &lt;td&gt;5&lt;/td&gt;\n      &lt;td&gt;6&lt;/td&gt;\n    &lt;/tr&gt;\n  &lt;/tbody&gt; expected &quot;rowgroup&quot; but got &quot;none&quot;
  Harness: the test ran to completion.</pre>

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
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-006.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x233c02111518 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-008.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x233c02112c20 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-007.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x233c021037e8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule7-outside-right-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x233c02107570 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-006.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x1ad40210b1a0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/float-nowrap-7.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x1ad402112ac0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule7-outside-left-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x1ad40210b6a8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/float-nowrap-9.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x1ad40210b278 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule3-outside-right-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x1ad402107640 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/float-nowrap-8.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x1ad402110480 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule3-outside-left-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x1ad402113370 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-009.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x1ad40210f080 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html-aam/accname-computation-by-element/inputs-with-placeholders.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT).
- `external/wpt/css/CSS2/floats-clear/floating-replaced-height-008.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-109.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-110.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-131.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-137.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-127.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-129.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-130.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-126.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-128.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-108.xht`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>451 passed</summary>

- `external/wpt/css/CSS2/floats-clear/floats-125.xht`
- `external/wpt/css/CSS2/floats-clear/floats-150.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-008.xht`
- `external/wpt/css/CSS2/floats-clear/floats-007.xht`
- `external/wpt/css/CSS2/floats-clear/clear-after-top-margin.html`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-nested-forced-clearance.html`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-003.xht`
- `external/wpt/css/CSS2/floats-clear/floats-113.xht`
- `external/wpt/css/CSS2/floats-clear/clear-on-replaced-element.html`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-014.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-001.xht`
- `external/wpt/css/CSS2/floats-clear/no-clearance-adjoining-opposite-float.html`
- `external/wpt/css/CSS2/floats-clear/clear-on-parent.html`
- `external/wpt/css/CSS2/floats-clear/floats-149.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-009.xht`
- `external/wpt/css/CSS2/floats-clear/floats-024.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-001.xht`
- `external/wpt/css/CSS2/floats-clear/floats-bfc-003.html`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-new-fc-crash.html`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-165.xht`
- `external/wpt/css/CSS2/floats-clear/floats-029.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-008.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-004.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-007.xht`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-balancing-002.html`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-013.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-011.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-135.xht`
- `external/wpt/css/CSS2/floats-clear/floats-112.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-122.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-007.xht`
- `external/wpt/css/CSS2/floats-clear/clear-clearance-calculation-004.xht`
- `external/wpt/css/CSS2/floats-clear/floats-124.xht`
- `external/wpt/css/CSS2/floats-clear/clear-clearance-calculation-003.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-015.xht`
- `external/wpt/css/CSS2/floats-clear/floats-111.xht`
- `external/wpt/css/CSS2/floats-clear/floats-008.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-157.xht`
- `external/wpt/css/CSS2/floats-clear/float-005.xht`
- `external/wpt/css/CSS2/floats-clear/floats-009.xht`
- `external/wpt/css/CSS2/floats-clear/floats-121.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-005.xht`
- `external/wpt/css/CSS2/floats-clear/floats-122.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-027.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-004.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-017.xht`
- `external/wpt/css/CSS2/floats-clear/clear-initial-001.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-004.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-015.xht`
- `external/wpt/css/CSS2/floats-clear/clear-004.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-035.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-014.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-010.xht`
- `external/wpt/css/CSS2/floats-clear/floats-147.xht`
- `external/wpt/css/CSS2/floats-clear/floats-040.xht`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-nested-forced-clearance-004.html`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-003.xht`
- `external/wpt/css/CSS2/floats-clear/floats-101.xht`
- `external/wpt/css/CSS2/floats-clear/adjacent-floats-001.xht`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-000.html`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-005.xht`
- `external/wpt/css/CSS2/floats-clear/floats-023.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-005.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-003.xht`
- `external/wpt/css/CSS2/floats-clear/clear-clearance-calculation-002.xht`
- `external/wpt/css/CSS2/floats-clear/remove-block-before-self-collapsing-sibling-with-clearance.html`
- `external/wpt/css/CSS2/floats-clear/nested-clearance-new-formatting-context.html`
- `external/wpt/css/CSS2/floats-clear/negative-clearance-after-adjoining-float.html`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-003.xht`
- `external/wpt/css/CSS2/floats-clear/floats-143.xht`
- `external/wpt/css/CSS2/floats-clear/clear-no-interpolation.html`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-002.xht`
- `external/wpt/css/CSS2/floats-clear/floats-154.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-006.xht`
- `external/wpt/css/CSS2/floats-clear/floats-115.xht`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-nested-forced-clearance-002.html`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-new-fc.html`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-007.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-007.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-008a.xht`
- `external/wpt/css/CSS2/floats-clear/clear-on-child-with-margins.html`
- `external/wpt/css/CSS2/floats-clear/floats-bfc-002.xht`
- `external/wpt/css/CSS2/floats-clear/float-003.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-height-001.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-002.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-005.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-009.xht`
- `external/wpt/css/CSS2/floats-clear/clear-with-top-margin-after-cleared-empty-block.html`
- `external/wpt/css/CSS2/floats-clear/no-clearance-due-to-large-margin.html`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-009.xht`
- `external/wpt/css/CSS2/floats-clear/floats-146.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-008.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-018.xht`
- `external/wpt/css/CSS2/floats-clear/floats-144.xht`
- `external/wpt/css/CSS2/floats-clear/clear-001.xht`
- `external/wpt/css/CSS2/floats-clear/floats-006.xht`
- `external/wpt/css/CSS2/floats-clear/floats-014.xht`
- `external/wpt/css/CSS2/floats-clear/floats-005.xht`
- `external/wpt/css/CSS2/floats-clear/floats-bfc-001.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-158.xht`
- `external/wpt/css/CSS2/floats-clear/floats-116.xht`
- `external/wpt/css/CSS2/floats-clear/floats-136.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-121.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-013.xht`
- `external/wpt/css/CSS2/floats-clear/floats-135.xht`
- `external/wpt/css/CSS2/floats-clear/floats-027.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-002.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-001.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-134.xht`
- `external/wpt/css/CSS2/floats-clear/clear-clearance-calculation-001.xht`
- `external/wpt/css/CSS2/floats-clear/second-float-inside-empty-cleared-block-after-margin.html`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-006.xht`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-nested-forced-clearance-003.html`
- `external/wpt/css/CSS2/floats-clear/floats-114.xht`
- `external/wpt/css/CSS2/floats-clear/floats-138.xht`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-001.html`
- `external/wpt/css/CSS2/floats-clear/floats-123.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-012.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-011.xht`
- `external/wpt/css/CSS2/floats-clear/clear-002.xht`
- `external/wpt/css/CSS2/floats-clear/clear-on-child-with-margins-2.html`
- `external/wpt/css/CSS2/floats-clear/floats-038.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-033.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-012.xht`
- `external/wpt/css/CSS2/floats-clear/clear-005.xht`
- `external/wpt/css/CSS2/floats-clear/floats-118.xht`
- `external/wpt/css/CSS2/floats-clear/negative-clearance-after-bottom-margin.html`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-015.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-001.xht`
- `external/wpt/css/CSS2/floats-clear/floats-133.xht`
- `external/wpt/css/CSS2/floats-clear/floats-039.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-142.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-166.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-023.xht`
- `external/wpt/css/CSS2/floats-clear/floats-152.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-006.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-002.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-003.xht`
- `external/wpt/css/CSS2/floats-clear/floats-041.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-034.xht`
- `external/wpt/css/CSS2/floats-clear/table-among-floats-001.html`
- `external/wpt/css/CSS2/floats-clear/floats-002.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-013.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-012.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-012.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-125.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-004.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-009.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-031.xht`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-002.html`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-before-clearance.html`
- `external/wpt/css/CSS2/floats-clear/clear-default-inheritance-001.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-008.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-005.xht`
- `external/wpt/css/CSS2/floats-clear/floats-004.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-004.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-003.xht`
- `external/wpt/css/CSS2/floats-clear/floats-028.xht`
- `external/wpt/css/CSS2/floats-clear/floats-141.xht`
- `external/wpt/css/CSS2/floats-clear/float-006.xht`
- `external/wpt/css/CSS2/floats-clear/floats-030.xht`
- `external/wpt/css/CSS2/floats-clear/clear-on-parent-and-child.html`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-000.xht`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-003.html`
- `external/wpt/css/CSS2/floats-clear/clearance-006.xht`
- `external/wpt/css/CSS2/floats-clear/floats-117.xht`
- `external/wpt/css/CSS2/floats-clear/clear-inline-001.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-016.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-003.xht`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-balancing-003.html`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-007.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-008.xht`
- `external/wpt/css/CSS2/floats-clear/floats-132.xht`
- `external/wpt/css/CSS2/floats-clear/floats-134.xht`
- `external/wpt/css/CSS2/floats-clear/floats-036.xht`
- `external/wpt/css/CSS2/floats-clear/clear-clearance-calculation-005.xht`
- `external/wpt/css/CSS2/floats-clear/floats-119.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-001a.xht`
- `external/wpt/css/CSS2/floats-clear/clear-on-parent-with-margins-no-clearance.html`
- `external/wpt/css/CSS2/floats-clear/floats-003.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-004.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-009.xht`
- `external/wpt/css/CSS2/floats-clear/floats-025.xht`
- `external/wpt/css/CSS2/floats-clear/floats-026.xht`
- `external/wpt/css/CSS2/floats-clear/clearance-containing-fragmented-float-crash.html`
- `external/wpt/css/CSS2/floats-clear/no-clearance-due-to-large-margin-after-left-right.html`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-009.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-006.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-001.xht`
- `external/wpt/css/CSS2/floats-clear/floats-001.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-014.xht`
- `external/wpt/css/CSS2/floats-clear/floats-120.xht`
- `external/wpt/css/CSS2/floats-clear/clear-on-parent-with-margins.html`
- `external/wpt/css/CSS2/floats-clear/floats-043.xht`
- `external/wpt/css/CSS2/floats-clear/floats-142.xht`
- `external/wpt/css/CSS2/floats-clear/floats-145.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-024.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-002.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-123.xht`
- `external/wpt/css/CSS2/floats-clear/floats-015.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-006.xht`
- `external/wpt/css/CSS2/floats-clear/floats-022.xht`
- `external/wpt/css/CSS2/floats-clear/floats-153.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-005.xht`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-balancing-000.html`
- `external/wpt/css/CSS2/floats-clear/floats-019.xht`
- `external/wpt/css/CSS2/floats-clear/floats-031.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-001.xht`
- `external/wpt/css/CSS2/floats-clear/floats-139.xht`
- `external/wpt/css/CSS2/floats-clear/clear-003.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-008.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-002.xht`
- `external/wpt/css/CSS2/floats-clear/second-float-inside-empty-cleared-block.html`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-balancing-001.html`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-004a.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-007.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-002.xht`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-4.html`
- `external/wpt/css/CSS2/floats/crashtests/float-rewind-parallel-flow-1-crash.html`
- `external/wpt/css/CSS2/floats/crashtests/float-append-child.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-6.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1906768.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-3.html`
- `external/wpt/css/CSS2/floats/crashtests/float-rewind-parallel-flow-2-crash.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904428.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-8.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-5.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-1.html`
- `external/wpt/css/CSS2/floats/crashtests/float-rewind-parallel-flow-3-crash.html`
- `external/wpt/css/CSS2/floats/crashtests/huge-width-after-float.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904409.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-7.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904421.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-2.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904419.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-left-overflow.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-001.html`
- `external/wpt/css/CSS2/floats/hit-test-floats-001.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-adjoining-float-2.html`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-004.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-right-table.xht`
- `external/wpt/css/CSS2/floats/floats-rule3-outside-left-001.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-003.tentative.html`
- `external/wpt/css/CSS2/floats/floats-zero-height-wrap-001.xht`
- `external/wpt/css/CSS2/floats/float-in-self-painting-inline.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-010.html`
- `external/wpt/css/CSS2/floats/float-in-block-in-inline-001.html`
- `external/wpt/css/CSS2/floats/floats-saturated-position-crash.html`
- `external/wpt/css/CSS2/floats/float-nowrap-4.html`
- `external/wpt/css/CSS2/floats/floats-placement-003.html`
- `external/wpt/css/CSS2/floats/floats-placement-004.html`
- `external/wpt/css/CSS2/floats/floats-zero-height-wrap-002.xht`
- `external/wpt/css/CSS2/floats/new-fc-beside-float-with-min-width.html`
- `external/wpt/css/CSS2/floats/floats-placement-006.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-left-table.xht`
- `external/wpt/css/CSS2/floats/float-avoider-next-to-float-with-empty-margin-box.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-005.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-005.html`
- `external/wpt/css/CSS2/floats/float-nowrap-3-ref.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-004-ref2.xht`
- `external/wpt/css/CSS2/floats/float-dynamic-formatting-context.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-004-ref.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-left-table.xht`
- `external/wpt/css/CSS2/floats/remove-float-in-first-line.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-right-table.xht`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-001c.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-003l.xht`
- `external/wpt/css/CSS2/floats/hit-test-floats-002.html`
- `external/wpt/css/CSS2/floats/non-overhanging-float-paint-order.html`
- `external/wpt/css/CSS2/floats/float-nowrap-2.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-007.xht`
- `external/wpt/css/CSS2/floats/floats-placement-002.html`
- `external/wpt/css/CSS2/floats/adjoining-floats-dynamic.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float-3.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-001b.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-001a.tentative.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-outside-001.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-001r.xht`
- `external/wpt/css/CSS2/floats/block-in-inline-become-float.html`
- `external/wpt/css/CSS2/floats/hit-test-floats-005.html`
- `external/wpt/css/CSS2/floats/float-after-block-with-collapsed-margin-inside-inline.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float.html`
- `external/wpt/css/CSS2/floats/overhanging-float-paint-order.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-003r.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-008.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-001l.xht`
- `external/wpt/css/CSS2/floats/floats-rule3-outside-right-001.xht`
- `external/wpt/css/CSS2/floats/float-no-content-beside-001.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-left-table.xht`
- `external/wpt/css/CSS2/floats/float-nowrap-hyphen-rewind-1.html`
- `external/wpt/css/CSS2/floats/float-table-align-left-quirk.html`
- `external/wpt/css/CSS2/floats/float-in-nested-multicol-001.html`
- `external/wpt/css/CSS2/floats/float-in-block-inside-inline-paint-order.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-008.html`
- `external/wpt/css/CSS2/floats/float-avoider-next-to-float-with-fractional-height.html`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-002.html`
- `external/wpt/css/CSS2/floats/floats-placement-001.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-right-table.xht`
- `external/wpt/css/CSS2/floats/floats-placement-007.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-002.tentative.html`
- `external/wpt/css/CSS2/floats/float-with-absolutely-positioned-child-with-static-inset.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-004.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-001a.xht`
- `external/wpt/css/CSS2/floats/overflow-scroll-float-paint-order.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-002.html`
- `external/wpt/css/CSS2/floats/float-stops-intruding-formatting-context-root-dynamic.html`
- `external/wpt/css/CSS2/floats/table-sizing-with-adjacent-floats.html`
- `external/wpt/css/CSS2/floats/float-below-float-with-fractional-height.html`
- `external/wpt/css/CSS2/floats/float-nowrap-1.html`
- `external/wpt/css/CSS2/floats/line-pushed-by-floats-crash.html`
- `external/wpt/css/CSS2/floats/float-in-inline-anonymous-block-with-overflow-hidden.html`
- `external/wpt/css/CSS2/floats/float-nowrap-5.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-004.xht`
- `external/wpt/css/CSS2/floats/floats-in-table-caption-001.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float-4.html`
- `external/wpt/css/CSS2/floats/computed-float-position-absolute.html`
- `external/wpt/css/CSS2/floats/float-paint-relayout.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-011.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-003.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-007.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-left-overflow.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-001l.xht`
- `external/wpt/css/CSS2/floats/float-nowrap-6.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-002l.xht`
- `external/wpt/css/CSS2/floats/remove-float-then-abspos-in-inline.html`
- `external/wpt/css/CSS2/floats/negative-block-margin-pushing-float-out-of-block-formatting-context.html`
- `external/wpt/css/CSS2/floats/float-backface-visibility-change-overhanging.html`
- `external/wpt/css/CSS2/floats/float-stops-intruding-flex-grid-table-dynamic.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-float-with-margin.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-009.html`
- `external/wpt/css/CSS2/floats/hit-test-floats-003.html`
- `external/wpt/css/CSS2/floats/floats-line-wrap-shifted-001.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-003.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-005.xht`
- `external/wpt/css/CSS2/floats/new-fc-relayout.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-004.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-float-with-margin-rtl.html`
- `external/wpt/css/CSS2/floats/float-after-wrapped-out-of-flow-box.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-010.html`
- `external/wpt/css/CSS2/floats/float-in-inline-002.html`
- `external/wpt/css/CSS2/floats/floats-in-inline-content-intrinsic-size-001.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-002r.xht`
- `external/wpt/css/CSS2/floats/intrinsic-size-float-and-line.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-right-overflow.xht`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-001.html`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-003.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-003r.xht`
- `external/wpt/css/CSS2/floats/hit-test-floats-004.html`
- `external/wpt/css/CSS2/floats/floats-placement-008.html`
- `external/wpt/css/CSS2/floats/float-no-interpolation.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-001.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-right-overflow.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-002l.xht`
- `external/wpt/css/CSS2/floats/float-in-inline-001.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-adjoining-float.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-003l.xht`
- `external/wpt/css/CSS2/floats/floated-table-wider-than-specified.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-right-overflow.xht`
- `external/wpt/css/CSS2/floats/float-under-flatten-under-preserve-3d.html`
- `external/wpt/css/CSS2/floats/zero-available-space-float-positioning.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-004.xht`
- `external/wpt/css/CSS2/floats/float-after-float-with-negative-margin-avoids-earlier-float.html`
- `external/wpt/css/CSS2/floats/negative-margin-float-positioning.html`
- `external/wpt/css/CSS2/floats/float-nowrap-3.html`
- `external/wpt/css/CSS2/floats/inheritance.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-012.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-left-overflow.xht`
- `external/wpt/css/CSS2/floats/float-wider-than-containing-block-next-to-float-taking-no-room.html`
- `external/wpt/css/CSS2/floats/floats-placement-005.html`
- `external/wpt/css/CSS2/floats/zero-width-floats-positioning.tentative.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float-2.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-001r.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-006.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-002r.xht`
- `external/wpt/css/CSS2/floats/remove-block-between-inline-and-float.html`
- `external/wpt/css/CSS2/floats/float-wider-than-line-inside-inline-with-block.html`
- `external/wpt/css/CSS2/floats/float-root.html`
- `external/wpt/css/CSS2/floats/list-item-taller-than-opportunity-001.html`
- `external/wpt/css/CSS2/floats/float-in-block-in-inline-position-001.html`
- `external/wpt/css/CSS2/floats/zero-width-floats.html`
- `external/wpt/html/semantics/text-level-semantics/historical.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-type.historical.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-click-handler-with-null-browsing-context-crash.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-download-click-redirect-to-javascript.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-download-click-404.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-stringifier.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a.text-setter-01.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-download-click.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a.text-getter-01.html`
- `external/wpt/html/semantics/text-level-semantics/crashtests/q-empty.html`
- `external/wpt/html/semantics/text-level-semantics/the-b-element/b-usage.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-another-bdi-1.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-number-following-2.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-separate.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-letter-following-1.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-another-bdi-2.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-number.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-auto-dir-default.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-number-following-1.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-surrounding-run.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-missing-pdf.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-letter-preceding-2.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-paragraph-level-container.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-wrapped.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-letter-preceding-1.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-letter-following-2.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-nested.html`
- `external/wpt/html/semantics/text-level-semantics/the-br-element/br-bidi.html`
- `external/wpt/html/semantics/text-level-semantics/the-br-element/br-bidi-in-inline-ancestors.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdo-element/bidi-001.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdo-element/bdo-ltr.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdo-element/bdo-child.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdo-element/bdo-override.html`
- `external/wpt/html/semantics/text-level-semantics/the-ruby-element/ruby-usage.html`
- `external/wpt/html/semantics/text-level-semantics/the-ruby-element/rt-without-ruby-crash.html`
- `external/wpt/html/semantics/text-level-semantics/the-time-element/001.html`
- `external/wpt/html/semantics/text-level-semantics/the-wbr-element/wbr-element.html`
- `external/wpt/html-aam/aside-in-prefixed-article.html`
- `external/wpt/html-aam/heading/invalid-nesting.html`
- `external/wpt/html-aam/accname-computation-by-element/output.html`
- `external/wpt/html-aam/accname-computation-by-element/table.html`
- `external/wpt/html-aam/accname-computation-by-element/input-button-submit-reset.html`
- `external/wpt/html-aam/accname-computation-by-element/input-image.html`
- `external/wpt/html-aam/accname-computation-by-element/summary.html`
- `external/wpt/html-aam/accname-computation-by-element/iframe.html`
- `external/wpt/html-aam/accname-computation-by-element/button.html`
- `external/wpt/html-aam/accname-computation-by-element/section-and-grouping-elements.html`
- `external/wpt/html-aam/accname-computation-by-element/img.html`
- `external/wpt/html-aam/accname-computation-by-element/phrasing-elements.html`
- `external/wpt/html-aam/accname-computation-by-element/fieldset.html`
- `external/wpt/html-aam/accname-computation-by-element/area.html`
- `external/wpt/html-aam/accname-computation-by-element/figure.html`
- `external/wpt/html-aam/accname-computation-by-element/a.html`
- `external/wpt/html-aam/accname-computation-by-element/tr-td-th.tentative.html`
- `external/wpt/html-aam/figure-name-no-figcaption.tentative.html`
- `external/wpt/html-aam/optgroup-name.tentative.html`
- `external/wpt/html-aam/roles-minimum.tentative.html`
- `external/wpt/html-aam/roles-contextual.tentative.html`
- `external/wpt/html-aam/optgroup-role.tentative.html`
- `external/wpt/html-aam/roles-generic.tentative.html`
- `external/wpt/html-aam/roles-generic.html`
- `external/wpt/html-aam/dir-role.tentative.html`
- `external/wpt/html-aam/area-role.html`
- `external/wpt/html-aam/img-src-srcset-roles.tentative.html`
- `external/wpt/html-aam/roles.html`
- `external/wpt/html-aam/roles-dynamic-switch.window.html`
- `external/wpt/html-aam/summary.html`
- `external/wpt/html-aam/roles-contextual.html`
- `external/wpt/html-aam/hidden-names.html`
- `external/wpt/html-aam/table-roles.html`
- `external/wpt/html-aam/names.html`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy. A story that gives a number only with the feature off fails its suite.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No new parsing of untrusted input in C++ beyond one fixed CSS keyword (`footnote`) handled by the generated keyword parser, and two tag names added to the generated tag tables.
- The accessibility code walks the DOM tree of the note's footnote scope with ElementTraversal (stack-local raw pointers, no stored pointers, no script during the walk) and generates a counter representation with the existing CounterStyle code.
- No new IPC, no cross-origin behavior, no script runs during style or layout.
- Numbering a note is O(n) in the size of its scope, so computing names for many notes is O(n^2): a performance, not a memory-safety, concern.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
