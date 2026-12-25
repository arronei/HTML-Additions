# Line numbers and marked lines patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Pending

Couldn't run: no test results

Ran 2026-12-25 06:12 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

### Memory safety: Not passed

553 tests ran as expected, 17 didn't: 3 of them also fail without the feature. New failures: wpt_internal/line-numbers/edge-cases.html, wpt_internal/line-numbers/reftests/marks-text-style.html, wpt_internal/line-numbers/reftests/marks-cascade.html, wpt_internal/line-numbers/reftests/numbers-scroll.html, wpt_internal/line-numbers/reftests/numbers-nested.html, wpt_internal/line-numbers/reftests/numbers.html, wpt_internal/line-numbers/reftests/marks-inline.html, wpt_internal/line-numbers/reftests/marks-image.html, wpt_internal/line-numbers/reftests/target-inline.html, wpt_internal/line-numbers/reftests/numbers-vertical.html, wpt_internal/line-numbers/reftests/marks-shadow.html, wpt_internal/line-numbers/reftests/numbers-style.html, wpt_internal/line-numbers/css.html, wpt_internal/line-numbers/links.html

Ran 2026-12-25 06:12 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

583 tests: 526 passed, 13 skipped, 26 expected failures, 3 known failures, 1 flaky, 14 failed.

#### Didn't pass or didn't run

- `wpt_internal/line-numbers/reftests/marks-inline.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA40210F848 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/line-numbers/links.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a fragment directive after a line fragment is not part of it
    assert_approx_equals: the fragment directive is &quot;removed from the fragment before this runs&quot;, so the line fragment still works (#line-links) expected 0 +/- 1 but got 7952
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/line-numbers/css.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [11320:51276:1224/215303.143:FATAL:third_party\blink\renderer\core\css\css_selector.h:654] Check failed: HasRareData() &amp;&amp; data_.rare_data_-&gt;ident_list_. 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::CheckLogMessage::~CheckLogMessage [0x7ff670048ab0+b0] (D:\src\chromium\src\base\check.cc:205)
  STDERR: 	content_shell!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7ff67004838b+b] (D:\src\chromium\src\base\check.cc:378)
  STDERR: 	content_shell!blink::CSSSelector::IdentList [0x7ff67a71c279+849]
  STDERR: 	content_shell!blink::CSSSelector::SerializeSimpleSelector&lt;0&gt; [0x7ff67b31309b+1feb]
  STDERR: 	content_shell!blink::CSSSelector::SelectorTextInternal&lt;0&gt; [0x7ff67b304923+723]</pre>

  </details>
- `wpt_internal/line-numbers/reftests/numbers-style.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA4021037D0 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/line-numbers/reftests/marks-shadow.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA40210B3B8 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/line-numbers/reftests/numbers-vertical.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA402103788 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/line-numbers/reftests/target-inline.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA40210EE70 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/line-numbers/reftests/marks-image.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA402113A50 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/line-numbers/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] The gutter follows text added and removed by script
    assert_greater_than: the gutter is wider when a tenth line makes the last number two digits (#rendering-numbers) expected a number greater than 24 but got 20
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/line-numbers/reftests/numbers.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA4021078B8 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/line-numbers/reftests/numbers-nested.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA40210EE28 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/line-numbers/reftests/numbers-scroll.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA4021121E8 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/line-numbers/reftests/marks-cascade.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA40210A3C0 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/line-numbers/reftests/marks-text-style.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA40210F020 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/marker-text-combine-upright-dynamic.html`: **flaky** (FAIL PASS). Passed on a retry: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C021074C8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/css/getComputedStyle/computed-style-without-renderer-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This test documents all computed styles on a display: none &lt;span&gt;.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  -webkit-border-horizontal-spacing: 0px
  -webkit-border-image: none
  -webkit-border-vertical-spacing: 0px
  -webkit-box-align: stretch
  -webkit-box-decoration-break: slice
  -webkit-box-direction: normal
  -webkit-box-flex: 0
  -webkit-box-ordinal-group: 1
  -webkit-box-orient: horizontal
  -webkit-box-pack: start
  -webkit-box-reflect: none
  -webkit-font-smoothing: auto
  -webkit-line-break: auto</pre>

  </details>
- `external/wpt/css/css-pseudo/file-selector-button-inherit.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] ::file-selector-button should inherit from its originating element
    assert_equals: ::file-selector-button inheriting background-color expected &quot;rgb(0, 128, 0)&quot; but got &quot;rgba(0, 0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `fast/css/getComputedStyle/computed-style-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This test documents all computed styles on a &lt;div&gt; element.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  -webkit-border-horizontal-spacing: 0px
  -webkit-border-image: none
  -webkit-border-vertical-spacing: 0px
  -webkit-box-align: stretch
  -webkit-box-decoration-break: slice
  -webkit-box-direction: normal
  -webkit-box-flex: 0
  -webkit-box-ordinal-group: 1
  -webkit-box-orient: horizontal
  -webkit-box-pack: start
  -webkit-box-reflect: none
  -webkit-font-smoothing: auto
  -webkit-line-break: auto</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-fill-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF40210EB90 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-c0.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [33828:1120:1224/215129.870:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:17] ..\..\third_party\skia\src\ports\SkTypeface_win_dw.cpp(325) : error 0x80004002: 
  [33828:1120:1224/215129.870:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:34] No such interface supported
  There are 1 documents currently alive:
  - Document 00007EDC02105500 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-digraph-document-lang-dynamic.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC021131E0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-fill-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402107410 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-track-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF40210ECD8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-thumb-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402103718 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-track-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF4021072C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/grammar-error-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC021116A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-digraph-dynamic.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC02107B40 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/grammar-spelling-errors-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC0210FA88 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/selection-overlay-and-spelling-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC02103AA0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC02107708 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/spelling-error-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC0210B0A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-007.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA402107BD0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-027.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC0210B448 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-digraph.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02104118 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/selection-overlay-and-grammar-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC021131E0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-line-opacity-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210B718 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-fill-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF4021128A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-043.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02107708 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-045.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210EC30 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-063.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210F050 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/grammar-spelling-errors-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02112BF8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/svg-text-selection-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02103A10 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-057.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02107798 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-track-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF40210AFE0 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/line-numbers/manual/links-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/active-selection-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/CSSPseudoElement-view-transitions-scoped.tentative.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-pseudo/grammar-error-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/spelling-error-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/active-selection-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/grammar-error-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/CSSPseudoElement-view-transitions.tentative.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `wpt_internal/line-numbers/manual/numbers-and-marks-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/events-on-view-transition-pseudos.tentative.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `wpt_internal/line-numbers/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/spelling-error-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/active-selection-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>526 passed</summary>

- `external/wpt/css/css-pseudo/highlight-styling-002.html`
- `external/wpt/css/css-pseudo/marker-line-height.html`
- `external/wpt/css/css-pseudo/first-line-on-ancestor-block.html`
- `external/wpt/css/css-pseudo/chrome-bug-1299142-crash.html`
- `external/wpt/css/css-pseudo/crashtests/placeholder-style-sharing-crash.html`
- `external/wpt/css/css-pseudo/crashtests/first-line-marquee-crash.html`
- `external/wpt/css/css-pseudo/crashtests/first-letter-pseudo-content-change.html`
- `external/wpt/css/css-pseudo/crashtests/chrome-536997542-crash.html`
- `external/wpt/css/css-pseudo/crashtests/first-letter-inherit-position.html`
- `external/wpt/css/css-pseudo/crashtests/pseudoelement-removal-with-scroll-timeline-crash.html`
- `external/wpt/css/css-pseudo/first-letter-before-dynamic-on-block.html`
- `external/wpt/css/css-pseudo/target-text-text-decoration-001.html`
- `external/wpt/css/css-pseudo/chrome-486467574.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos-search-text.tentative.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties-in-animation.html`
- `external/wpt/css/css-pseudo/parsing/tree-abiding-pseudo-elements.html`
- `external/wpt/css/css-pseudo/svg-text-selection-transparent-background.html`
- `external/wpt/css/css-pseudo/target-text-007.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-pseudos-computed.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-004.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-006.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-004.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-007.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-008.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-currentcolor-color-mix.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-painting-text-shadow-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/cascade-highlight-005.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-008.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-005.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-003.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-006.xhtml`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-computed-inheritance.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-painting-properties-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-pseudos-computed-search-text.tentative.html`
- `external/wpt/css/css-pseudo/highlight-cascade/cascade-highlight-004.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-010.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-computed-visited.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-root-explicit-default-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-005.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-pseudos-visited-computed-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-root-implicit-default-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-parent-style-change.html`
- `external/wpt/css/css-pseudo/highlight-cascade/cascade-highlight-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-painting-text-shadow-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-shadow-boundary.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-computed-originating-color.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-007.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-pseudos-inheritance-computed-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/cascade-highlight-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-root-explicit-default-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-painting-properties-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-root-implicit-default-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-computed.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-003.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-009.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-011.html`
- `external/wpt/css/css-pseudo/hit-testing-active-pseudo-layout-on-mouseup.html`
- `external/wpt/css/css-pseudo/first-letter-005.html`
- `external/wpt/css/css-pseudo/marker-content-006.html`
- `external/wpt/css/css-pseudo/file-selector-button-float.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-004b.html`
- `external/wpt/css/css-pseudo/marker-text-align-001.html`
- `external/wpt/css/css-pseudo/first-letter-skip-marker.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-004a.html`
- `external/wpt/css/css-pseudo/marker-text-decoration-skip-ink.html`
- `external/wpt/css/css-pseudo/marker-content-015.html`
- `external/wpt/css/css-pseudo/hover-on-pseudo-elements.tentative.html`
- `external/wpt/css/css-pseudo/marker-text-transform-default.html`
- `external/wpt/css/css-pseudo/first-line-on-list-item-with-block-children.html`
- `external/wpt/css/css-pseudo/highlight-painting-003.html`
- `external/wpt/css/css-pseudo/before-after-dynamic-custom-property-001.html`
- `external/wpt/css/css-pseudo/selection-background-color-001.html`
- `external/wpt/css/css-pseudo/marker-content-001b.html`
- `external/wpt/css/css-pseudo/first-line-with-out-of-flow-and-nested-span.html`
- `external/wpt/css/css-pseudo/first-letter-with-quote.html`
- `external/wpt/css/css-pseudo/active-selection-011.html`
- `external/wpt/css/css-pseudo/marker-content-003.html`
- `external/wpt/css/css-pseudo/selection-background-color-transparent.html`
- `external/wpt/css/css-pseudo/first-line-replaced-001.html`
- `external/wpt/css/css-pseudo/marker-font-properties.html`
- `external/wpt/css/css-pseudo/marker-reverted-styles.html`
- `external/wpt/css/css-pseudo/selection-link-002.html`
- `external/wpt/css/css-pseudo/selection-text-decoration-currentcolor.html`
- `external/wpt/css/css-pseudo/first-line-inherited-transition-crash.html`
- `external/wpt/css/css-pseudo/marker-content-004.html`
- `external/wpt/css/css-pseudo/first-line-font-relative-units-001.html`
- `external/wpt/css/css-pseudo/events-on-after-before-marker.tentative.html`
- `external/wpt/css/css-pseudo/marker-default-styles.html`
- `external/wpt/css/css-pseudo/first-letter-background-image-dynamic.html`
- `external/wpt/css/css-pseudo/first-letter-require-first-formatted-line.html`
- `external/wpt/css/css-pseudo/backdrop-pseudo-element-click.html`
- `external/wpt/css/css-pseudo/relative-box-order-of-pseudo-elements.html`
- `external/wpt/css/css-pseudo/target-text-005.html`
- `external/wpt/css/css-pseudo/marker-unicode-bidi-default-ref.html`
- `external/wpt/css/css-pseudo/first-line-line-height-002.html`
- `external/wpt/css/css-pseudo/first-line-change-inline-color.html`
- `external/wpt/css/css-pseudo/target-text-text-decoration-currentcolor.html`
- `external/wpt/css/css-pseudo/placeholder-inherit.html`
- `external/wpt/css/css-pseudo/events-on-pseudo-element.tentative.html`
- `external/wpt/css/css-pseudo/first-letter-bidi-pre-crash.html`
- `external/wpt/css/css-pseudo/placeholder-vertical-align.html`
- `external/wpt/css/css-pseudo/first-letter-before-dynamic.html`
- `external/wpt/css/css-pseudo/first-letter-003.html`
- `external/wpt/css/css-pseudo/first-letter-text-and-display-change.html`
- `external/wpt/css/css-pseudo/first-letter-insert-text-node-dynamic.html`
- `external/wpt/css/css-pseudo/marker-text-transform-uppercase.html`
- `external/wpt/css/css-pseudo/selection-link-003.html`
- `external/wpt/css/css-pseudo/marker-tab-size.html`
- `external/wpt/css/css-pseudo/highlight-styling-001.html`
- `external/wpt/css/css-pseudo/marker-content-001c.html`
- `external/wpt/css/css-pseudo/get-computed-style-crash.html`
- `external/wpt/css/css-pseudo/marker-font-variant-numeric-default.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-002a.html`
- `external/wpt/css/css-pseudo/first-letter-hi-001.html`
- `external/wpt/css/css-pseudo/highlight-styling-003.html`
- `external/wpt/css/css-pseudo/marker-unicode-bidi-normal-ref.html`
- `external/wpt/css/css-pseudo/first-letter-allowed-properties.html`
- `external/wpt/css/css-pseudo/first-line-animate.html`
- `external/wpt/css/css-pseudo/active-selection-031.html`
- `external/wpt/css/css-pseudo/marker-unicode-bidi-normal.html`
- `external/wpt/css/css-pseudo/target-text-010.html`
- `external/wpt/css/css-pseudo/target-text-dynamic-004.html`
- `external/wpt/css/css-pseudo/marker-content-018.html`
- `external/wpt/css/css-pseudo/pseudo-element-removal.html`
- `external/wpt/css/css-pseudo/marker-text-transform-dynamic.html`
- `external/wpt/css/css-pseudo/target-text-004.html`
- `external/wpt/css/css-pseudo/target-text-008.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-geometry-edge-cases.tentative.html`
- `external/wpt/css/css-pseudo/marker-display-dynamic-001.html`
- `external/wpt/css/css-pseudo/first-letter-exclude-inline-marker.html`
- `external/wpt/css/css-pseudo/first-letter-with-span.html`
- `external/wpt/css/css-pseudo/first-letter-002.html`
- `external/wpt/css/css-pseudo/highlight-z-index-002.html`
- `external/wpt/css/css-pseudo/highlight-styling-004.html`
- `external/wpt/css/css-pseudo/selection-originating-underline-order.html`
- `external/wpt/css/css-pseudo/first-line-allowed-properties.html`
- `external/wpt/css/css-pseudo/first-line-float-mapped-attribute-crash.html`
- `external/wpt/css/css-pseudo/first-line-with-out-of-flow-and-nested-div.html`
- `external/wpt/css/css-pseudo/first-line-below-float.html`
- `external/wpt/css/css-pseudo/marker-font-variant-numeric-normal.html`
- `external/wpt/css/css-pseudo/active-selection-052.html`
- `external/wpt/css/css-pseudo/first-letter-list-item-dynamic-001.html`
- `external/wpt/css/css-pseudo/highlight-custom-properties-dynamic-001.html`
- `external/wpt/css/css-pseudo/selection-background-color-non-applicable-properties.html`
- `external/wpt/css/css-pseudo/first-line-inherited.html`
- `external/wpt/css/css-pseudo/first-line-remove-focused-input-crash.html`
- `external/wpt/css/css-pseudo/first-letter-and-sibling-display-change.html`
- `external/wpt/css/css-pseudo/marker-computed-size.html`
- `external/wpt/css/css-pseudo/first-letter-004.html`
- `external/wpt/css/css-pseudo/first-letter-before-dynamic-punctuation.html`
- `external/wpt/css/css-pseudo/svg-text-selection-fill-only.html`
- `external/wpt/css/css-pseudo/first-letter-exclude-inline-child-marker.html`
- `external/wpt/css/css-pseudo/marker-content-002.html`
- `external/wpt/css/css-pseudo/target-text-shadow-vertical.html`
- `external/wpt/css/css-pseudo/first-letter-animate.html`
- `external/wpt/css/css-pseudo/marker-content-010.html`
- `external/wpt/css/css-pseudo/before-dynamic-display-none.html`
- `external/wpt/css/css-pseudo/idlharness.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-001.html`
- `external/wpt/css/css-pseudo/highlight-painting-soft-hyphens-002-crash.html`
- `external/wpt/css/css-pseudo/marker-content-022.html`
- `external/wpt/css/css-pseudo/marker-list-style-position.html`
- `external/wpt/css/css-pseudo/spelling-error-005-crash.html`
- `external/wpt/css/css-pseudo/marker-intrinsic-contribution-002.html`
- `external/wpt/css/css-pseudo/before-after-marker-sheet-dynamic.html`
- `external/wpt/css/css-pseudo/textpath-selection-011.html`
- `external/wpt/css/css-pseudo/selection-background-painting-order.html`
- `external/wpt/css/css-pseudo/chrome-first-letter-inside-replaced-crash.html`
- `external/wpt/css/css-pseudo/target-text-006.html`
- `external/wpt/css/css-pseudo/marker-text-align-003.html`
- `external/wpt/css/css-pseudo/first-letter-with-preceding-new-line.html`
- `external/wpt/css/css-pseudo/highlight-fill-color-ignores-stroke-color.html`
- `external/wpt/css/css-pseudo/marker-display-computed.html`
- `external/wpt/css/css-pseudo/selection-input-011.html`
- `external/wpt/css/css-pseudo/selection-background-color-revert.html`
- `external/wpt/css/css-pseudo/selection-over-highlight-001.html`
- `external/wpt/css/css-pseudo/marker-unicode-bidi-default.html`
- `external/wpt/css/css-pseudo/first-letter-width-2.html`
- `external/wpt/css/css-pseudo/highlight-painting-002.html`
- `external/wpt/css/css-pseudo/first-letter-capitalize-supplementary-char.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-001a.html`
- `external/wpt/css/css-pseudo/target-text-dynamic-003.html`
- `external/wpt/css/css-pseudo/highlight-painting-005-crash.html`
- `external/wpt/css/css-pseudo/file-selector-button-001.html`
- `external/wpt/css/css-pseudo/target-text-shadow-horizontal.html`
- `external/wpt/css/css-pseudo/text-selection.html`
- `external/wpt/css/css-pseudo/first-line-with-quote.html`
- `external/wpt/css/css-pseudo/marker-font-variant-numeric-normal-ref.html`
- `external/wpt/css/css-pseudo/active-selection-054.html`
- `external/wpt/css/css-pseudo/highlight-painting-004.html`
- `external/wpt/css/css-pseudo/marker-letter-spacing.html`
- `external/wpt/css/css-pseudo/marker-content-003b.html`
- `external/wpt/css/css-pseudo/first-line-and-placeholder.html`
- `external/wpt/css/css-pseudo/focus-visible-originating-element.html`
- `external/wpt/css/css-pseudo/active-selection-056.html`
- `external/wpt/css/css-pseudo/first-letter-before-dynamic-multi.html`
- `external/wpt/css/css-pseudo/marker-hit-testing.html`
- `external/wpt/css/css-pseudo/first-line-input-image-crash.html`
- `external/wpt/css/css-pseudo/marker-computed-content.html`
- `external/wpt/css/css-pseudo/selection-link-001.html`
- `external/wpt/css/css-pseudo/marker-content-017.html`
- `external/wpt/css/css-pseudo/highlight-painting-shadows-horizontal.html`
- `external/wpt/css/css-pseudo/first-line-select-crash.html`
- `external/wpt/css/css-pseudo/active-selection-014.html`
- `external/wpt/css/css-pseudo/selection-contenteditable-011.html`
- `external/wpt/css/css-pseudo/before-in-display-none-thcrash.html`
- `external/wpt/css/css-pseudo/marker-text-combine-upright-002.html`
- `external/wpt/css/css-pseudo/first-letter-with-before-after.html`
- `external/wpt/css/css-pseudo/first-letter-input-textarea.tentative.html`
- `external/wpt/css/css-pseudo/first-letter-block-to-inline.html`
- `external/wpt/css/css-pseudo/marker-text-shadow.html`
- `external/wpt/css/css-pseudo/marker-content-021.html`
- `external/wpt/css/css-pseudo/first-line-change-inline-color-nested.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-004.html`
- `external/wpt/css/css-pseudo/marker-not-matched-by-other-pseudo-selectors.html`
- `external/wpt/css/css-pseudo/marker-variable.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-selectorText.html`
- `external/wpt/css/css-pseudo/input-element-pseudo-open.optional.html`
- `external/wpt/css/css-pseudo/before-preceding-whitespace-dynamic.html`
- `external/wpt/css/css-pseudo/marker-text-align-002.html`
- `external/wpt/css/css-pseudo/target-text-003.html`
- `external/wpt/css/css-pseudo/marker-word-break.html`
- `external/wpt/css/css-pseudo/first-letter-crash.html`
- `external/wpt/css/css-pseudo/first-letter-hi-002.html`
- `external/wpt/css/css-pseudo/marker-content-008.tentative.html`
- `external/wpt/css/css-pseudo/selection-underline-position.html`
- `external/wpt/css/css-pseudo/active-selection-051.html`
- `external/wpt/css/css-pseudo/marker-content-023.html`
- `external/wpt/css/css-pseudo/marker-text-combine-upright.html`
- `external/wpt/css/css-pseudo/highlight-painting-soft-hyphens-001.html`
- `external/wpt/css/css-pseudo/first-letter-background-image.html`
- `external/wpt/css/css-pseudo/marker-content-024.html`
- `external/wpt/css/css-pseudo/first-letter-and-whitespace.html`
- `external/wpt/css/css-pseudo/selection-universal-shadow-dom.html`
- `external/wpt/css/css-pseudo/target-text-001.html`
- `external/wpt/css/css-pseudo/target-text-dynamic-002.html`
- `external/wpt/css/css-pseudo/svg-text-selection-stroke-only.html`
- `external/wpt/css/css-pseudo/highlight-painting-shadows-vertical.html`
- `external/wpt/css/css-pseudo/selection-originating-decoration-color.html`
- `external/wpt/css/css-pseudo/first-letter-skip-empty-span.html`
- `external/wpt/css/css-pseudo/chrome-first-letter-container-query-crash.html`
- `external/wpt/css/css-pseudo/selection-originating-strikethrough-order.html`
- `external/wpt/css/css-pseudo/marker-overflow-wrap.html`
- `external/wpt/css/css-pseudo/selection-intercharacter-012.html`
- `external/wpt/css/css-pseudo/file-selector-button-after-part.html`
- `external/wpt/css/css-pseudo/marker-and-other-pseudo-elements.html`
- `external/wpt/css/css-pseudo/first-line-with-inline-block.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-003b.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-scroll-button.html`
- `external/wpt/css/css-pseudo/placeholder-input-number.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-005.html`
- `external/wpt/css/css-pseudo/active-selection-012.html`
- `external/wpt/css/css-pseudo/backdrop-animate.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-003a.html`
- `external/wpt/css/css-pseudo/marker-content-016.html`
- `external/wpt/css/css-pseudo/first-letter-punctuation-and-space.html`
- `external/wpt/css/css-pseudo/events-on-pseudo-element-shadow-dom.html`
- `external/wpt/css/css-pseudo/marker-inherit-line-height.html`
- `external/wpt/css/css-pseudo/first-letter-opacity-float-001.html`
- `external/wpt/css/css-pseudo/marker-animate-002.html`
- `external/wpt/css/css-pseudo/marker-content-014.html`
- `external/wpt/css/css-pseudo/active-selection-025.html`
- `external/wpt/css/css-pseudo/first-letter-first-line-dynamic-001-crash.html`
- `external/wpt/css/css-pseudo/marker-content-001.html`
- `external/wpt/css/css-pseudo/first-line-line-height-001.html`
- `external/wpt/css/css-pseudo/first-letter-opacity-001-ref.html`
- `external/wpt/css/css-pseudo/placeholder-excluded-properties.html`
- `external/wpt/css/css-pseudo/highlight-styling-005.html`
- `external/wpt/css/css-pseudo/first-letter-opacity-001.html`
- `external/wpt/css/css-pseudo/first-line-nested-gcs.html`
- `external/wpt/css/css-pseudo/events-on-pseudo-element-mutation.tentative.html`
- `external/wpt/css/css-pseudo/marker-content-005.html`
- `external/wpt/css/css-pseudo/marker-text-emphasis.html`
- `external/wpt/css/css-pseudo/marker-intrinsic-contribution-001.html`
- `external/wpt/css/css-pseudo/first-letter-skip-empty-span-nested.html`
- `external/wpt/css/css-pseudo/first-letter-float-insert-text-before.html`
- `external/wpt/css/css-pseudo/target-text-009.html`
- `external/wpt/css/css-pseudo/spelling-error-006.html`
- `external/wpt/css/css-pseudo/marker-content-012.html`
- `external/wpt/css/css-pseudo/highlight-painting-001.html`
- `external/wpt/css/css-pseudo/first-line-with-inline-block-before.html`
- `external/wpt/css/css-pseudo/marker-content-013.html`
- `external/wpt/css/css-pseudo/selection-paint-image.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-002.html`
- `external/wpt/css/css-pseudo/input-element-pseudo-open-click.optional.html`
- `external/wpt/css/css-pseudo/active-selection-041.html`
- `external/wpt/css/css-pseudo/marker-word-spacing.html`
- `external/wpt/css/css-pseudo/highlight-z-index-001.html`
- `external/wpt/css/css-pseudo/marker-line-break.html`
- `external/wpt/css/css-pseudo/target-text-011.html`
- `external/wpt/css/css-pseudo/active-selection-053.html`
- `external/wpt/css/css-pseudo/marker-inherit-values.html`
- `external/wpt/css/css-pseudo/first-letter-punctuation-dynamic.html`
- `external/wpt/css/css-pseudo/active-selection-016.html`
- `external/wpt/css/css-pseudo/spelling-error-004-crash.html`
- `external/wpt/css/css-pseudo/target-text-dynamic-001.html`
- `external/wpt/css/css-pseudo/first-line-and-marker.html`
- `external/wpt/css/css-pseudo/marker-hyphens.html`
- `external/wpt/css/css-pseudo/first-letter-width.html`
- `external/wpt/css/css-pseudo/first-line-inherited-with-transition.html`
- `external/wpt/css/css-pseudo/selection-transparent-text-ua-background.html`
- `external/wpt/css/css-pseudo/before-as-flex-container.html`
- `external/wpt/css/css-pseudo/placeholder-input-dynamic-crash.html`
- `external/wpt/css/css-pseudo/marker-color.html`
- `external/wpt/css/css-pseudo/first-line-input-textarea.tentative.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-convertPoint.tentative.html`
- `external/wpt/css/css-pseudo/scroll-button-pseudo-element-click.html`
- `external/wpt/css/css-pseudo/first-line-first-letter-insert-crash.html`
- `external/wpt/css/css-pseudo/outside-marker-paint-order.html`
- `external/wpt/css/css-pseudo/placeholder-as-multicol-crash.html`
- `external/wpt/css/css-pseudo/firefox-bug-1907238-crash.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-identity.html`
- `external/wpt/css/css-pseudo/selection-intercharacter-011.html`
- `external/wpt/css/css-pseudo/marker-content-019.html`
- `external/wpt/css/css-pseudo/first-line-with-before-after.html`
- `external/wpt/css/css-pseudo/marker-variable-computed-style.html`
- `external/wpt/css/css-pseudo/first-line-with-out-of-flow.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-getBoxQuads.tentative.html`
- `external/wpt/css/css-pseudo/selection-textarea-011.html`
- `external/wpt/css/css-pseudo/marker-content-020.html`
- `external/wpt/css/css-pseudo/first-line-inherited-no-transition.html`
- `external/wpt/css/css-pseudo/pseudo-replaced-elements.html`
- `external/wpt/css/css-pseudo/first-line-opacity-001-ref.html`
- `external/wpt/css/css-pseudo/svg-text-selection-shadow.html`
- `external/wpt/css/css-pseudo/first-line-single-character-font-size.html`
- `external/wpt/css/css-pseudo/active-selection-021.html`
- `external/wpt/css/css-pseudo/first-letter-trailing-punctuation.html`
- `external/wpt/css/css-pseudo/target-text-002.html`
- `external/wpt/css/css-pseudo/first-letter-exclude-block-child-marker.html`
- `external/wpt/css/css-pseudo/active-selection-018.html`
- `external/wpt/css/css-pseudo/marker-animate.html`
- `external/wpt/css/css-pseudo/first-line-insert-text-node-dynamic.html`
- `external/wpt/css/css-pseudo/backdrop-animate-002.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-003.html`
- `external/wpt/css/css-pseudo/marker-font-variant-numeric-default-ref.html`
- `external/wpt/css/css-pseudo/selection-transparent-text-author-background.html`
- `external/wpt/css/css-pseudo/file-selector-button-display-none-overflow-crash.html`
- `external/wpt/css/css-pseudo/file-selector-button-display-toggle-crash.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-002b.html`
- `external/wpt/css/css-pseudo/first-letter-of-html-root-refcrash.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/html-fragment-in-svg-foreign-object-scrolls-ancestors.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-frag-percent-encoded.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-fragid-from-link-is-synchronous.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-anchor-name.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-position.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/fragment-should-decode-invalid-utf-8-to-replacement-characters.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/target-pseudo-after-adoption.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/007.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-anchor-name-quirks-case.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/forward-triggers-hashchange.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/fragment-and-encoding-2.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/embedded-svg-document-fragment-does-not-scroll-svg-document.tentative.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-position-vertical-rl.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/fragment-and-encoding.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-position-inline-nearest.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-frag-non-utf8-encoded-document.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/003.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/004.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/006.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/replacement-enabled.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/002.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/focus-changes-after-scroll-to-fragment.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/target-pseudo-after-reinsertion.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/005.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-id-top.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-position-vertical-lr.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/001.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/embedded-svg-document-fragment-does-not-scroll-parent.tentative.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-restore-on-reload-non-ascii-fragment.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-top.html`
- `external/wpt/html/semantics/grouping-content/the-dd-element/grouping-dd.html`
- `external/wpt/html/semantics/grouping-content/the-div-element/grouping-div.html`
- `external/wpt/html/semantics/grouping-content/the-dl-element/grouping-dl.html`
- `external/wpt/html/semantics/grouping-content/the-dt-element/grouping-dt.html`
- `external/wpt/html/semantics/grouping-content/the-figcaption-element/grouping-figcaption.html`
- `external/wpt/html/semantics/grouping-content/the-figure-element/grouping-figure.html`
- `external/wpt/html/semantics/grouping-content/the-hr-element/grouping-hr.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-003.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-parent.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-skip-no-boxes.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-not-being-rendered.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-display-list-item.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-ul.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-not-dir.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-ol.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-menu.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-001.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-002.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-004.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-mixed.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-005.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-006.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol-type-reftest-001.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/ol.start-reflection-2.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol-type-reftest-002.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol-start-reftest-002.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/ol.start-reflection-1.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/reversed-1c.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/reversed-2.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol-type-reftest-003.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol-start-reftest-001.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol-rev-reftest-001.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/reversed-1d.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/reversed-1b.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/reversed-1e.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/reversed-1a.html`
- `external/wpt/html/semantics/grouping-content/the-p-element/grouping-p.html`
- `external/wpt/html/semantics/grouping-content/the-pre-element/grouping-pre-reftest-001.html`
- `external/wpt/html/semantics/grouping-content/the-pre-element/pre-newline-bidi.html`
- `external/wpt/html/semantics/grouping-content/the-pre-element/grouping-pre.html`
- `external/wpt/html/semantics/grouping-content/the-ul-element/grouping-ul.html`
- `wpt_internal/line-numbers/idl.html`
- `wpt_internal/line-numbers/accessibility.html`
- `wpt_internal/line-numbers/copy.https.html`
- `wpt_internal/line-numbers/reftests/marks-opacity.html`
- `wpt_internal/line-numbers/reftests/marks-content-box.html`
- `wpt_internal/line-numbers/reftests/numbers-and-marks.html`
- `wpt_internal/line-numbers/reftests/marks-line-boxes.html`
- `wpt_internal/line-numbers/reftests/marks-lines.html`
- `wpt_internal/line-numbers/reftests/target-cleared.html`
- `wpt_internal/line-numbers/reftests/target-kinds.html`
- `wpt_internal/line-numbers/reftests/marks-outline.html`
- `wpt_internal/line-numbers/reftests/numbers-lines.html`
- `wpt_internal/line-numbers/reftests/marks-kinds.html`
- `wpt_internal/line-numbers/reftests/marks-default-kind.html`
- `wpt_internal/line-numbers/reftests/numbers-rtl.html`
- `wpt_internal/line-numbers/reftests/target-history.html`
- `wpt_internal/line-numbers/reftests/numbers-content.html`
- `wpt_internal/line-numbers/reftests/marks-dynamic.html`
- `wpt_internal/line-numbers/reftests/numbers-baseline.html`
- `wpt_internal/line-numbers/reftests/target.html`
- `wpt_internal/line-numbers/reftests/marks-once.html`
- `wpt_internal/line-numbers/reftests/numbers-linestart.html`
- `wpt_internal/line-numbers/reftests/marks-scroll.html`
- `wpt_internal/line-numbers/reftests/marks-tokens.html`
- `wpt_internal/line-numbers/reftests/target-follows.html`
- `wpt_internal/line-numbers/reftests/marks-border.html`
- `wpt_internal/line-numbers/reftests/marks.html`
- `wpt_internal/line-numbers/dom.html`
- `wpt_internal/line-numbers/contrast.html`
- `wpt_internal/line-numbers/lines.html`
- `wpt_internal/line-numbers/gutter.html`
- `wpt_internal/line-numbers/interaction.html`
- `wpt_internal/line-numbers/find-in-page.tentative.html`
- `fast/css/getComputedStyle/getComputedStyle-text-overflow.html`
- `fast/css/getComputedStyle/computed-style-page-break-inside.html`
- `fast/css/getComputedStyle/computed-style-non-element-parameter.html`
- `fast/css/getComputedStyle/getComputedStyle-background-size.html`
- `fast/css/getComputedStyle/computed-style-mask-box-image.html`
- `fast/css/getComputedStyle/zoom-on-display-none.html`
- `fast/css/getComputedStyle/getComputedStyle-outline-shorthand.html`
- `fast/css/getComputedStyle/computed-style-transform-value.html`
- `fast/css/getComputedStyle/computed-style-percentage-top-with-position-inline.html`
- `fast/css/getComputedStyle/computed-style-cross-fade.html`
- `fast/css/getComputedStyle/computed-style-empty-font-family.html`
- `fast/css/getComputedStyle/getComputedStyle-with-before-element.html`
- `fast/css/getComputedStyle/computed-style-font-family.html`
- `fast/css/getComputedStyle/getComputedStyle-background-shorthand.html`
- `fast/css/getComputedStyle/computed-style-properties.html`
- `fast/css/getComputedStyle/pending-stylesheet.html`
- `fast/css/getComputedStyle/counter-reset-with-initial.html`
- `fast/css/getComputedStyle/computed-style-grid-layout.html`
- `fast/css/getComputedStyle/getComputedStyle-border-width.html`
- `fast/css/getComputedStyle/getComputedStyle-list-style-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-with-pseudo-element.html`
- `fast/css/getComputedStyle/counterIncrement-without-counter.html`
- `fast/css/getComputedStyle/computed-style-font-family-monospace.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-auto.html`
- `fast/css/getComputedStyle/getComputedStyle-relayout.html`
- `fast/css/getComputedStyle/getComputedStyle-zoom-and-background-size.html`
- `fast/css/getComputedStyle/invalid-url-double-recalc-serialization.html`
- `fast/css/getComputedStyle/getComputedStyle-all.html`
- `fast/css/getComputedStyle/getComputedStyle-absolute-child-with-percent-left-inside-relative-parent.html`
- `fast/css/getComputedStyle/getComputedStyle-height.html`
- `fast/css/getComputedStyle/getComputedStyle-borderRadius.html`
- `fast/css/getComputedStyle/getComputedStyle-use-computedFontSize-lineHeight.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-background-position.html`
- `fast/css/getComputedStyle/getComputedStyle-border-shorthand.html`
- `fast/css/getComputedStyle/computed-style-with-zoom.html`
- `fast/css/getComputedStyle/computed-style-display-none.html`
- `fast/css/getComputedStyle/getComputedStyle-border-image.html`
- `fast/css/getComputedStyle/getComputedStyle-length-unit.html`
- `fast/css/getComputedStyle/computed-style-recalc.html`
- `fast/css/getComputedStyle/getComputedStyle-outline-offset.html`
- `fast/css/getComputedStyle/getComputedStyle-backgroundImage.html`
- `fast/css/getComputedStyle/getComputedStyle-border-box.html`
- `fast/css/getComputedStyle/getComputedStyle-resolved-values.html`
- `fast/css/getComputedStyle/computed-style-select-overflow.html`
- `fast/css/getComputedStyle/getComputedStyle-border-spacing.html`
- `fast/css/getComputedStyle/computed-style-redistribution.html`
- `fast/css/getComputedStyle/getComputedStyle-text-decoration.html`
- `fast/css/getComputedStyle/counter-reset-with-none.html`
- `fast/css/getComputedStyle/getComputedStyle-exceptions.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-length.html`
- `fast/css/getComputedStyle/getComputedStyle-border-style-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-zIndex-non-auto.html`
- `fast/css/getComputedStyle/computed-style-font.html`
- `fast/css/getComputedStyle/getComputedStyle-background-position-calc.html`
- `fast/css/getComputedStyle/computed-style-cursor.html`
- `fast/css/getComputedStyle/getComputedStyle-z-index-inherit.html`
- `fast/css/getComputedStyle/getComputedStyle-transform.html`
- `fast/css/getComputedStyle/getComputedStyle-column-rule.html`
- `fast/css/getComputedStyle/font-family-fallback-reset.html`
- `fast/css/getComputedStyle/computed-style-clip.html`
- `fast/css/getComputedStyle/computed-style-percentage-top-with-position.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-percentage.html`
- `fast/css/getComputedStyle/getComputedStyle-backgroundColor-serialization.html`
- `fast/css/getComputedStyle/getComputedStyle-padding-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-border-color-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-borderRadius-2.html`
- `fast/css/getComputedStyle/getComputedStyle-first-letter-first-line-hover.html`
- `fast/css/getComputedStyle/computed-style-negative-top.html`
- `fast/css/getComputedStyle/getComputedStyle-border-radius-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-overscrollBehavior-serialization.html`
- `fast/css/getComputedStyle/computed-style-border-image.html`
- `fast/css/getComputedStyle/getComputedStyle-with-pseudo-element-without-renderer.html`
- `fast/css/getComputedStyle/getComputedStyle-webkit-columns-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-border-image-slice.html`

</details>

### Regressions: Passed

520 tests ran as expected, 3 didn't: 3 of them also fail without the feature.

Ran 2026-12-25 06:12 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

533 tests: 493 passed, 10 skipped, 26 expected failures, 3 known failures, 1 flaky.

#### Didn't pass or didn't run

- `external/wpt/css/css-pseudo/marker-text-combine-upright-dynamic.html`: **flaky** (FAIL PASS). Passed on a retry: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002F840210B268 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/css/getComputedStyle/computed-style-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This test documents all computed styles on a &lt;div&gt; element.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  -webkit-border-horizontal-spacing: 0px
  -webkit-border-image: none
  -webkit-border-vertical-spacing: 0px
  -webkit-box-align: stretch
  -webkit-box-decoration-break: slice
  -webkit-box-direction: normal
  -webkit-box-flex: 0
  -webkit-box-ordinal-group: 1
  -webkit-box-orient: horizontal
  -webkit-box-pack: start
  -webkit-box-reflect: none
  -webkit-font-smoothing: auto
  -webkit-line-break: auto</pre>

  </details>
- `fast/css/getComputedStyle/computed-style-without-renderer-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This test documents all computed styles on a display: none &lt;span&gt;.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  -webkit-border-horizontal-spacing: 0px
  -webkit-border-image: none
  -webkit-border-vertical-spacing: 0px
  -webkit-box-align: stretch
  -webkit-box-decoration-break: slice
  -webkit-box-direction: normal
  -webkit-box-flex: 0
  -webkit-box-ordinal-group: 1
  -webkit-box-orient: horizontal
  -webkit-box-pack: start
  -webkit-box-reflect: none
  -webkit-font-smoothing: auto
  -webkit-line-break: auto</pre>

  </details>
- `external/wpt/css/css-pseudo/file-selector-button-inherit.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] ::file-selector-button should inherit from its originating element
    assert_equals: ::file-selector-button inheriting background-color expected &quot;rgb(0, 128, 0)&quot; but got &quot;rgba(0, 0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-digraph.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000007C40210F890 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-line-opacity-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000140402103788 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-digraph-document-lang-dynamic.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001404021075D0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/grammar-spelling-errors-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002F840210B610 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-007.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000046940210C1E0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/selection-overlay-and-grammar-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002F84021077C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-063.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000007C402107420 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-027.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000007C4021073D8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/spelling-error-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000014040210EA80 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-043.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000007C402112910 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000007C40210FEC0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/selection-overlay-and-spelling-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000007C402107660 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/grammar-error-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000007C40210F2A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-057.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000007C402103938 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-c0.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [4852:31728:1224/214028.458:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:17] ..\..\third_party\skia\src\ports\SkTypeface_win_dw.cpp(325) : error 0x80004002: 
  [4852:31728:1224/214028.458:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:34] No such interface supported
  There are 1 documents currently alive:
  - Document 000007C40210EF00 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-digraph-dynamic.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000007C402103C98 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-045.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000140402112A78 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/svg-text-selection-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001404021145C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-fill-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004C940210AED8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-track-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004C94021036D0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-fill-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004C940210EA28 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-fill-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004C9402107220 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-track-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004C9402114350 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-track-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004C940210CB48 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-thumb-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004C9402105340 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/grammar-spelling-errors-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000014040210EE28 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/CSSPseudoElement-view-transitions-scoped.tentative.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-pseudo/spelling-error-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/events-on-view-transition-pseudos.tentative.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-pseudo/spelling-error-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/CSSPseudoElement-view-transitions.tentative.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-pseudo/grammar-error-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/active-selection-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/active-selection-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/active-selection-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/grammar-error-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>493 passed</summary>

- `external/wpt/css/css-pseudo/parsing/tree-abiding-pseudo-elements.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos-search-text.tentative.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties-in-animation.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos.html`
- `external/wpt/css/css-pseudo/crashtests/pseudoelement-removal-with-scroll-timeline-crash.html`
- `external/wpt/css/css-pseudo/crashtests/chrome-536997542-crash.html`
- `external/wpt/css/css-pseudo/crashtests/first-line-marquee-crash.html`
- `external/wpt/css/css-pseudo/crashtests/first-letter-pseudo-content-change.html`
- `external/wpt/css/css-pseudo/crashtests/placeholder-style-sharing-crash.html`
- `external/wpt/css/css-pseudo/crashtests/first-letter-inherit-position.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-painting-properties-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-currentcolor-color-mix.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-009.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-parent-style-change.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-root-explicit-default-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/cascade-highlight-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-computed-inheritance.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-pseudos-computed.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-003.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-pseudos-computed-search-text.tentative.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-painting-properties-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-pseudos-visited-computed-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-computed-originating-color.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-006.xhtml`
- `external/wpt/css/css-pseudo/highlight-cascade/cascade-highlight-005.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-007.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-005.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-003.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-004.html`
- `external/wpt/css/css-pseudo/highlight-cascade/cascade-highlight-004.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-painting-text-shadow-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-root-implicit-default-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-004.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-pseudos-inheritance-computed-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-computed.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-shadow-boundary.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-010.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-007.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-006.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-painting-text-shadow-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/cascade-highlight-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-005.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-008.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-root-implicit-default-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-root-explicit-default-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-computed-visited.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-008.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-011.html`
- `external/wpt/css/css-pseudo/first-line-line-height-001.html`
- `external/wpt/css/css-pseudo/selection-paint-image.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-002b.html`
- `external/wpt/css/css-pseudo/idlharness.html`
- `external/wpt/css/css-pseudo/first-line-remove-focused-input-crash.html`
- `external/wpt/css/css-pseudo/active-selection-011.html`
- `external/wpt/css/css-pseudo/first-line-float-mapped-attribute-crash.html`
- `external/wpt/css/css-pseudo/first-line-change-inline-color-nested.html`
- `external/wpt/css/css-pseudo/first-letter-of-html-root-refcrash.html`
- `external/wpt/css/css-pseudo/svg-text-selection-shadow.html`
- `external/wpt/css/css-pseudo/file-selector-button-001.html`
- `external/wpt/css/css-pseudo/marker-computed-size.html`
- `external/wpt/css/css-pseudo/selection-link-001.html`
- `external/wpt/css/css-pseudo/first-line-insert-text-node-dynamic.html`
- `external/wpt/css/css-pseudo/marker-content-002.html`
- `external/wpt/css/css-pseudo/placeholder-input-number.html`
- `external/wpt/css/css-pseudo/first-line-font-relative-units-001.html`
- `external/wpt/css/css-pseudo/first-letter-003.html`
- `external/wpt/css/css-pseudo/first-letter-block-to-inline.html`
- `external/wpt/css/css-pseudo/highlight-painting-soft-hyphens-002-crash.html`
- `external/wpt/css/css-pseudo/marker-content-004.html`
- `external/wpt/css/css-pseudo/marker-unicode-bidi-default.html`
- `external/wpt/css/css-pseudo/selection-contenteditable-011.html`
- `external/wpt/css/css-pseudo/marker-animate.html`
- `external/wpt/css/css-pseudo/active-selection-052.html`
- `external/wpt/css/css-pseudo/marker-default-styles.html`
- `external/wpt/css/css-pseudo/marker-intrinsic-contribution-002.html`
- `external/wpt/css/css-pseudo/first-letter-allowed-properties.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-getBoxQuads.tentative.html`
- `external/wpt/css/css-pseudo/active-selection-041.html`
- `external/wpt/css/css-pseudo/selection-transparent-text-author-background.html`
- `external/wpt/css/css-pseudo/target-text-004.html`
- `external/wpt/css/css-pseudo/first-letter-exclude-block-child-marker.html`
- `external/wpt/css/css-pseudo/backdrop-pseudo-element-click.html`
- `external/wpt/css/css-pseudo/marker-text-align-001.html`
- `external/wpt/css/css-pseudo/active-selection-021.html`
- `external/wpt/css/css-pseudo/marker-animate-002.html`
- `external/wpt/css/css-pseudo/marker-text-combine-upright-002.html`
- `external/wpt/css/css-pseudo/marker-text-transform-default.html`
- `external/wpt/css/css-pseudo/first-letter-skip-empty-span-nested.html`
- `external/wpt/css/css-pseudo/marker-content-013.html`
- `external/wpt/css/css-pseudo/marker-content-019.html`
- `external/wpt/css/css-pseudo/selection-intercharacter-012.html`
- `external/wpt/css/css-pseudo/target-text-007.html`
- `external/wpt/css/css-pseudo/first-letter-bidi-pre-crash.html`
- `external/wpt/css/css-pseudo/first-letter-before-dynamic.html`
- `external/wpt/css/css-pseudo/before-in-display-none-thcrash.html`
- `external/wpt/css/css-pseudo/marker-list-style-position.html`
- `external/wpt/css/css-pseudo/highlight-styling-002.html`
- `external/wpt/css/css-pseudo/first-letter-opacity-001-ref.html`
- `external/wpt/css/css-pseudo/marker-variable.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-convertPoint.tentative.html`
- `external/wpt/css/css-pseudo/first-line-with-inline-block-before.html`
- `external/wpt/css/css-pseudo/target-text-shadow-vertical.html`
- `external/wpt/css/css-pseudo/first-line-with-before-after.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-002a.html`
- `external/wpt/css/css-pseudo/before-dynamic-display-none.html`
- `external/wpt/css/css-pseudo/first-letter-with-before-after.html`
- `external/wpt/css/css-pseudo/marker-intrinsic-contribution-001.html`
- `external/wpt/css/css-pseudo/highlight-fill-color-ignores-stroke-color.html`
- `external/wpt/css/css-pseudo/highlight-painting-002.html`
- `external/wpt/css/css-pseudo/target-text-008.html`
- `external/wpt/css/css-pseudo/first-line-animate.html`
- `external/wpt/css/css-pseudo/first-line-nested-gcs.html`
- `external/wpt/css/css-pseudo/active-selection-056.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-selectorText.html`
- `external/wpt/css/css-pseudo/marker-font-variant-numeric-normal.html`
- `external/wpt/css/css-pseudo/file-selector-button-display-toggle-crash.html`
- `external/wpt/css/css-pseudo/highlight-z-index-002.html`
- `external/wpt/css/css-pseudo/selection-background-color-non-applicable-properties.html`
- `external/wpt/css/css-pseudo/events-on-after-before-marker.tentative.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-004a.html`
- `external/wpt/css/css-pseudo/first-line-first-letter-insert-crash.html`
- `external/wpt/css/css-pseudo/marker-unicode-bidi-normal-ref.html`
- `external/wpt/css/css-pseudo/active-selection-053.html`
- `external/wpt/css/css-pseudo/first-letter-skip-empty-span.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-scroll-button.html`
- `external/wpt/css/css-pseudo/first-letter-and-sibling-display-change.html`
- `external/wpt/css/css-pseudo/first-letter-005.html`
- `external/wpt/css/css-pseudo/target-text-001.html`
- `external/wpt/css/css-pseudo/first-line-with-quote.html`
- `external/wpt/css/css-pseudo/first-line-inherited-transition-crash.html`
- `external/wpt/css/css-pseudo/first-line-below-float.html`
- `external/wpt/css/css-pseudo/active-selection-054.html`
- `external/wpt/css/css-pseudo/spelling-error-006.html`
- `external/wpt/css/css-pseudo/marker-content-003b.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-004b.html`
- `external/wpt/css/css-pseudo/active-selection-051.html`
- `external/wpt/css/css-pseudo/marker-hyphens.html`
- `external/wpt/css/css-pseudo/first-line-inherited.html`
- `external/wpt/css/css-pseudo/selection-originating-decoration-color.html`
- `external/wpt/css/css-pseudo/file-selector-button-float.html`
- `external/wpt/css/css-pseudo/first-line-and-placeholder.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-001a.html`
- `external/wpt/css/css-pseudo/first-line-line-height-002.html`
- `external/wpt/css/css-pseudo/marker-content-012.html`
- `external/wpt/css/css-pseudo/highlight-painting-shadows-vertical.html`
- `external/wpt/css/css-pseudo/first-letter-skip-marker.html`
- `external/wpt/css/css-pseudo/marker-text-combine-upright.html`
- `external/wpt/css/css-pseudo/selection-underline-position.html`
- `external/wpt/css/css-pseudo/first-line-on-ancestor-block.html`
- `external/wpt/css/css-pseudo/selection-universal-shadow-dom.html`
- `external/wpt/css/css-pseudo/marker-content-003.html`
- `external/wpt/css/css-pseudo/target-text-dynamic-001.html`
- `external/wpt/css/css-pseudo/marker-line-break.html`
- `external/wpt/css/css-pseudo/marker-display-dynamic-001.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-004.html`
- `external/wpt/css/css-pseudo/first-line-opacity-001-ref.html`
- `external/wpt/css/css-pseudo/before-after-dynamic-custom-property-001.html`
- `external/wpt/css/css-pseudo/first-letter-004.html`
- `external/wpt/css/css-pseudo/chrome-first-letter-container-query-crash.html`
- `external/wpt/css/css-pseudo/target-text-010.html`
- `external/wpt/css/css-pseudo/marker-content-016.html`
- `external/wpt/css/css-pseudo/first-letter-float-insert-text-before.html`
- `external/wpt/css/css-pseudo/marker-font-variant-numeric-default.html`
- `external/wpt/css/css-pseudo/marker-content-006.html`
- `external/wpt/css/css-pseudo/highlight-painting-soft-hyphens-001.html`
- `external/wpt/css/css-pseudo/marker-content-005.html`
- `external/wpt/css/css-pseudo/focus-visible-originating-element.html`
- `external/wpt/css/css-pseudo/marker-inherit-values.html`
- `external/wpt/css/css-pseudo/first-letter-and-whitespace.html`
- `external/wpt/css/css-pseudo/active-selection-025.html`
- `external/wpt/css/css-pseudo/get-computed-style-crash.html`
- `external/wpt/css/css-pseudo/marker-content-017.html`
- `external/wpt/css/css-pseudo/first-letter-opacity-float-001.html`
- `external/wpt/css/css-pseudo/placeholder-excluded-properties.html`
- `external/wpt/css/css-pseudo/highlight-painting-shadows-horizontal.html`
- `external/wpt/css/css-pseudo/first-letter-before-dynamic-on-block.html`
- `external/wpt/css/css-pseudo/first-letter-animate.html`
- `external/wpt/css/css-pseudo/first-letter-before-dynamic-punctuation.html`
- `external/wpt/css/css-pseudo/active-selection-018.html`
- `external/wpt/css/css-pseudo/svg-text-selection-stroke-only.html`
- `external/wpt/css/css-pseudo/selection-background-color-001.html`
- `external/wpt/css/css-pseudo/text-selection.html`
- `external/wpt/css/css-pseudo/target-text-003.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-identity.html`
- `external/wpt/css/css-pseudo/target-text-005.html`
- `external/wpt/css/css-pseudo/chrome-first-letter-inside-replaced-crash.html`
- `external/wpt/css/css-pseudo/highlight-painting-001.html`
- `external/wpt/css/css-pseudo/marker-text-transform-uppercase.html`
- `external/wpt/css/css-pseudo/marker-content-024.html`
- `external/wpt/css/css-pseudo/marker-content-021.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-002.html`
- `external/wpt/css/css-pseudo/marker-overflow-wrap.html`
- `external/wpt/css/css-pseudo/first-letter-002.html`
- `external/wpt/css/css-pseudo/marker-content-001c.html`
- `external/wpt/css/css-pseudo/first-letter-require-first-formatted-line.html`
- `external/wpt/css/css-pseudo/placeholder-input-dynamic-crash.html`
- `external/wpt/css/css-pseudo/first-line-inherited-no-transition.html`
- `external/wpt/css/css-pseudo/marker-not-matched-by-other-pseudo-selectors.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-003a.html`
- `external/wpt/css/css-pseudo/target-text-006.html`
- `external/wpt/css/css-pseudo/active-selection-014.html`
- `external/wpt/css/css-pseudo/marker-text-emphasis.html`
- `external/wpt/css/css-pseudo/marker-letter-spacing.html`
- `external/wpt/css/css-pseudo/highlight-painting-005-crash.html`
- `external/wpt/css/css-pseudo/selection-input-011.html`
- `external/wpt/css/css-pseudo/hit-testing-active-pseudo-layout-on-mouseup.html`
- `external/wpt/css/css-pseudo/first-letter-hi-001.html`
- `external/wpt/css/css-pseudo/placeholder-vertical-align.html`
- `external/wpt/css/css-pseudo/backdrop-animate-002.html`
- `external/wpt/css/css-pseudo/marker-content-008.tentative.html`
- `external/wpt/css/css-pseudo/first-letter-width.html`
- `external/wpt/css/css-pseudo/first-line-input-textarea.tentative.html`
- `external/wpt/css/css-pseudo/first-letter-crash.html`
- `external/wpt/css/css-pseudo/first-letter-list-item-dynamic-001.html`
- `external/wpt/css/css-pseudo/highlight-styling-003.html`
- `external/wpt/css/css-pseudo/marker-text-shadow.html`
- `external/wpt/css/css-pseudo/highlight-styling-004.html`
- `external/wpt/css/css-pseudo/marker-font-variant-numeric-normal-ref.html`
- `external/wpt/css/css-pseudo/marker-text-decoration-skip-ink.html`
- `external/wpt/css/css-pseudo/marker-display-computed.html`
- `external/wpt/css/css-pseudo/first-letter-with-span.html`
- `external/wpt/css/css-pseudo/first-letter-with-preceding-new-line.html`
- `external/wpt/css/css-pseudo/highlight-z-index-001.html`
- `external/wpt/css/css-pseudo/placeholder-as-multicol-crash.html`
- `external/wpt/css/css-pseudo/events-on-pseudo-element-mutation.tentative.html`
- `external/wpt/css/css-pseudo/first-line-with-out-of-flow-and-nested-div.html`
- `external/wpt/css/css-pseudo/backdrop-animate.html`
- `external/wpt/css/css-pseudo/spelling-error-004-crash.html`
- `external/wpt/css/css-pseudo/target-text-dynamic-003.html`
- `external/wpt/css/css-pseudo/first-letter-exclude-inline-child-marker.html`
- `external/wpt/css/css-pseudo/first-line-with-inline-block.html`
- `external/wpt/css/css-pseudo/selection-over-highlight-001.html`
- `external/wpt/css/css-pseudo/first-line-change-inline-color.html`
- `external/wpt/css/css-pseudo/file-selector-button-after-part.html`
- `external/wpt/css/css-pseudo/input-element-pseudo-open.optional.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-geometry-edge-cases.tentative.html`
- `external/wpt/css/css-pseudo/marker-variable-computed-style.html`
- `external/wpt/css/css-pseudo/selection-background-color-transparent.html`
- `external/wpt/css/css-pseudo/before-as-flex-container.html`
- `external/wpt/css/css-pseudo/textpath-selection-011.html`
- `external/wpt/css/css-pseudo/highlight-painting-004.html`
- `external/wpt/css/css-pseudo/first-letter-first-line-dynamic-001-crash.html`
- `external/wpt/css/css-pseudo/first-letter-capitalize-supplementary-char.html`
- `external/wpt/css/css-pseudo/events-on-pseudo-element.tentative.html`
- `external/wpt/css/css-pseudo/input-element-pseudo-open-click.optional.html`
- `external/wpt/css/css-pseudo/scroll-button-pseudo-element-click.html`
- `external/wpt/css/css-pseudo/first-letter-punctuation-dynamic.html`
- `external/wpt/css/css-pseudo/events-on-pseudo-element-shadow-dom.html`
- `external/wpt/css/css-pseudo/first-letter-opacity-001.html`
- `external/wpt/css/css-pseudo/marker-and-other-pseudo-elements.html`
- `external/wpt/css/css-pseudo/chrome-486467574.html`
- `external/wpt/css/css-pseudo/first-line-replaced-001.html`
- `external/wpt/css/css-pseudo/first-letter-text-and-display-change.html`
- `external/wpt/css/css-pseudo/highlight-styling-001.html`
- `external/wpt/css/css-pseudo/marker-computed-content.html`
- `external/wpt/css/css-pseudo/marker-tab-size.html`
- `external/wpt/css/css-pseudo/first-line-with-out-of-flow-and-nested-span.html`
- `external/wpt/css/css-pseudo/selection-text-decoration-currentcolor.html`
- `external/wpt/css/css-pseudo/marker-content-010.html`
- `external/wpt/css/css-pseudo/first-letter-with-quote.html`
- `external/wpt/css/css-pseudo/placeholder-inherit.html`
- `external/wpt/css/css-pseudo/first-line-single-character-font-size.html`
- `external/wpt/css/css-pseudo/marker-unicode-bidi-default-ref.html`
- `external/wpt/css/css-pseudo/marker-reverted-styles.html`
- `external/wpt/css/css-pseudo/marker-hit-testing.html`
- `external/wpt/css/css-pseudo/marker-content-020.html`
- `external/wpt/css/css-pseudo/target-text-text-decoration-001.html`
- `external/wpt/css/css-pseudo/chrome-bug-1299142-crash.html`
- `external/wpt/css/css-pseudo/marker-color.html`
- `external/wpt/css/css-pseudo/marker-font-properties.html`
- `external/wpt/css/css-pseudo/target-text-002.html`
- `external/wpt/css/css-pseudo/firefox-bug-1907238-crash.html`
- `external/wpt/css/css-pseudo/first-letter-punctuation-and-space.html`
- `external/wpt/css/css-pseudo/svg-text-selection-fill-only.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-005.html`
- `external/wpt/css/css-pseudo/selection-link-002.html`
- `external/wpt/css/css-pseudo/selection-originating-underline-order.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-003b.html`
- `external/wpt/css/css-pseudo/before-after-marker-sheet-dynamic.html`
- `external/wpt/css/css-pseudo/highlight-styling-005.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-003.html`
- `external/wpt/css/css-pseudo/before-preceding-whitespace-dynamic.html`
- `external/wpt/css/css-pseudo/marker-content-001b.html`
- `external/wpt/css/css-pseudo/highlight-painting-003.html`
- `external/wpt/css/css-pseudo/marker-word-spacing.html`
- `external/wpt/css/css-pseudo/marker-text-transform-dynamic.html`
- `external/wpt/css/css-pseudo/marker-content-015.html`
- `external/wpt/css/css-pseudo/first-letter-trailing-punctuation.html`
- `external/wpt/css/css-pseudo/active-selection-016.html`
- `external/wpt/css/css-pseudo/outside-marker-paint-order.html`
- `external/wpt/css/css-pseudo/svg-text-selection-transparent-background.html`
- `external/wpt/css/css-pseudo/marker-text-align-002.html`
- `external/wpt/css/css-pseudo/first-line-and-marker.html`
- `external/wpt/css/css-pseudo/first-letter-insert-text-node-dynamic.html`
- `external/wpt/css/css-pseudo/target-text-dynamic-002.html`
- `external/wpt/css/css-pseudo/marker-text-align-003.html`
- `external/wpt/css/css-pseudo/pseudo-element-removal.html`
- `external/wpt/css/css-pseudo/marker-content-022.html`
- `external/wpt/css/css-pseudo/first-line-inherited-with-transition.html`
- `external/wpt/css/css-pseudo/relative-box-order-of-pseudo-elements.html`
- `external/wpt/css/css-pseudo/first-letter-background-image.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-001.html`
- `external/wpt/css/css-pseudo/marker-unicode-bidi-normal.html`
- `external/wpt/css/css-pseudo/marker-font-variant-numeric-default-ref.html`
- `external/wpt/css/css-pseudo/selection-transparent-text-ua-background.html`
- `external/wpt/css/css-pseudo/target-text-shadow-horizontal.html`
- `external/wpt/css/css-pseudo/first-line-input-image-crash.html`
- `external/wpt/css/css-pseudo/marker-content-018.html`
- `external/wpt/css/css-pseudo/first-letter-hi-002.html`
- `external/wpt/css/css-pseudo/target-text-009.html`
- `external/wpt/css/css-pseudo/first-letter-input-textarea.tentative.html`
- `external/wpt/css/css-pseudo/hover-on-pseudo-elements.tentative.html`
- `external/wpt/css/css-pseudo/selection-background-painting-order.html`
- `external/wpt/css/css-pseudo/first-line-allowed-properties.html`
- `external/wpt/css/css-pseudo/marker-word-break.html`
- `external/wpt/css/css-pseudo/marker-content-023.html`
- `external/wpt/css/css-pseudo/selection-originating-strikethrough-order.html`
- `external/wpt/css/css-pseudo/first-line-select-crash.html`
- `external/wpt/css/css-pseudo/spelling-error-005-crash.html`
- `external/wpt/css/css-pseudo/first-line-on-list-item-with-block-children.html`
- `external/wpt/css/css-pseudo/target-text-dynamic-004.html`
- `external/wpt/css/css-pseudo/first-letter-width-2.html`
- `external/wpt/css/css-pseudo/highlight-custom-properties-dynamic-001.html`
- `external/wpt/css/css-pseudo/selection-background-color-revert.html`
- `external/wpt/css/css-pseudo/active-selection-012.html`
- `external/wpt/css/css-pseudo/first-letter-background-image-dynamic.html`
- `external/wpt/css/css-pseudo/marker-line-height.html`
- `external/wpt/css/css-pseudo/marker-content-001.html`
- `external/wpt/css/css-pseudo/pseudo-replaced-elements.html`
- `external/wpt/css/css-pseudo/file-selector-button-display-none-overflow-crash.html`
- `external/wpt/css/css-pseudo/marker-inherit-line-height.html`
- `external/wpt/css/css-pseudo/selection-textarea-011.html`
- `external/wpt/css/css-pseudo/marker-content-014.html`
- `external/wpt/css/css-pseudo/selection-intercharacter-011.html`
- `external/wpt/css/css-pseudo/first-letter-exclude-inline-marker.html`
- `external/wpt/css/css-pseudo/first-line-with-out-of-flow.html`
- `external/wpt/css/css-pseudo/target-text-text-decoration-currentcolor.html`
- `external/wpt/css/css-pseudo/active-selection-031.html`
- `external/wpt/css/css-pseudo/selection-link-003.html`
- `external/wpt/css/css-pseudo/target-text-011.html`
- `external/wpt/css/css-pseudo/first-letter-before-dynamic-multi.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/fragment-should-decode-invalid-utf-8-to-replacement-characters.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-position.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/fragment-and-encoding-2.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-fragid-from-link-is-synchronous.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-restore-on-reload-non-ascii-fragment.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-anchor-name.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/003.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/007.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/001.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/002.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-top.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-anchor-name-quirks-case.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/006.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/005.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/focus-changes-after-scroll-to-fragment.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/embedded-svg-document-fragment-does-not-scroll-parent.tentative.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/target-pseudo-after-adoption.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-frag-percent-encoded.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-id-top.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/004.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/target-pseudo-after-reinsertion.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/fragment-and-encoding.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-position-vertical-rl.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/forward-triggers-hashchange.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/html-fragment-in-svg-foreign-object-scrolls-ancestors.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-position-vertical-lr.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-frag-non-utf8-encoded-document.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/embedded-svg-document-fragment-does-not-scroll-svg-document.tentative.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-position-inline-nearest.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/replacement-enabled.html`
- `external/wpt/html/semantics/grouping-content/the-ul-element/grouping-ul.html`
- `external/wpt/html/semantics/grouping-content/the-pre-element/grouping-pre-reftest-001.html`
- `external/wpt/html/semantics/grouping-content/the-pre-element/pre-newline-bidi.html`
- `external/wpt/html/semantics/grouping-content/the-pre-element/grouping-pre.html`
- `external/wpt/html/semantics/grouping-content/the-dd-element/grouping-dd.html`
- `external/wpt/html/semantics/grouping-content/the-dl-element/grouping-dl.html`
- `external/wpt/html/semantics/grouping-content/the-div-element/grouping-div.html`
- `external/wpt/html/semantics/grouping-content/the-dt-element/grouping-dt.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol-type-reftest-002.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/reversed-1c.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol-rev-reftest-001.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/reversed-1a.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/reversed-1b.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol-type-reftest-003.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/ol.start-reflection-2.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/reversed-2.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/ol.start-reflection-1.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol-start-reftest-001.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol-start-reftest-002.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol-type-reftest-001.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/reversed-1d.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/reversed-1e.html`
- `external/wpt/html/semantics/grouping-content/the-hr-element/grouping-hr.html`
- `external/wpt/html/semantics/grouping-content/the-figure-element/grouping-figure.html`
- `external/wpt/html/semantics/grouping-content/the-figcaption-element/grouping-figcaption.html`
- `external/wpt/html/semantics/grouping-content/the-p-element/grouping-p.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-ol.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-006.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-menu.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-not-being-rendered.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-ul.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-skip-no-boxes.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-parent.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-005.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-001.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-mixed.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-004.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-not-dir.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-display-list-item.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-003.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-002.html`
- `fast/css/getComputedStyle/getComputedStyle-border-width.html`
- `fast/css/getComputedStyle/getComputedStyle-column-rule.html`
- `fast/css/getComputedStyle/getComputedStyle-with-pseudo-element.html`
- `fast/css/getComputedStyle/getComputedStyle-background-size.html`
- `fast/css/getComputedStyle/computed-style-mask-box-image.html`
- `fast/css/getComputedStyle/getComputedStyle-z-index-inherit.html`
- `fast/css/getComputedStyle/getComputedStyle-list-style-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-border-style-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-zoom-and-background-size.html`
- `fast/css/getComputedStyle/getComputedStyle-background-position.html`
- `fast/css/getComputedStyle/getComputedStyle-text-overflow.html`
- `fast/css/getComputedStyle/getComputedStyle-background-position-calc.html`
- `fast/css/getComputedStyle/computed-style-percentage-top-with-position-inline.html`
- `fast/css/getComputedStyle/font-family-fallback-reset.html`
- `fast/css/getComputedStyle/computed-style-non-element-parameter.html`
- `fast/css/getComputedStyle/getComputedStyle-absolute-child-with-percent-left-inside-relative-parent.html`
- `fast/css/getComputedStyle/getComputedStyle-length-unit.html`
- `fast/css/getComputedStyle/getComputedStyle-height.html`
- `fast/css/getComputedStyle/getComputedStyle-webkit-columns-shorthand.html`
- `fast/css/getComputedStyle/computed-style-properties.html`
- `fast/css/getComputedStyle/pending-stylesheet.html`
- `fast/css/getComputedStyle/counter-reset-with-initial.html`
- `fast/css/getComputedStyle/getComputedStyle-border-spacing.html`
- `fast/css/getComputedStyle/getComputedStyle-outline-offset.html`
- `fast/css/getComputedStyle/getComputedStyle-backgroundColor-serialization.html`
- `fast/css/getComputedStyle/getComputedStyle-border-image-slice.html`
- `fast/css/getComputedStyle/getComputedStyle-zIndex-non-auto.html`
- `fast/css/getComputedStyle/computed-style-percentage-top-with-position.html`
- `fast/css/getComputedStyle/getComputedStyle-relayout.html`
- `fast/css/getComputedStyle/getComputedStyle-border-shorthand.html`
- `fast/css/getComputedStyle/computed-style-negative-top.html`
- `fast/css/getComputedStyle/computed-style-cross-fade.html`
- `fast/css/getComputedStyle/getComputedStyle-use-computedFontSize-lineHeight.html`
- `fast/css/getComputedStyle/counterIncrement-without-counter.html`
- `fast/css/getComputedStyle/getComputedStyle-border-color-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-percentage.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-auto.html`
- `fast/css/getComputedStyle/computed-style-recalc.html`
- `fast/css/getComputedStyle/getComputedStyle-border-radius-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-outline-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-border-image.html`
- `fast/css/getComputedStyle/getComputedStyle-text-decoration.html`
- `fast/css/getComputedStyle/computed-style-page-break-inside.html`
- `fast/css/getComputedStyle/computed-style-transform-value.html`
- `fast/css/getComputedStyle/getComputedStyle-background-shorthand.html`
- `fast/css/getComputedStyle/computed-style-font-family-monospace.html`
- `fast/css/getComputedStyle/computed-style-select-overflow.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-borderRadius.html`
- `fast/css/getComputedStyle/getComputedStyle-border-box.html`
- `fast/css/getComputedStyle/getComputedStyle-padding-shorthand.html`
- `fast/css/getComputedStyle/zoom-on-display-none.html`
- `fast/css/getComputedStyle/invalid-url-double-recalc-serialization.html`
- `fast/css/getComputedStyle/computed-style-border-image.html`
- `fast/css/getComputedStyle/getComputedStyle-with-before-element.html`
- `fast/css/getComputedStyle/computed-style-with-zoom.html`
- `fast/css/getComputedStyle/counter-reset-with-none.html`
- `fast/css/getComputedStyle/computed-style-font.html`
- `fast/css/getComputedStyle/getComputedStyle-backgroundImage.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-length.html`
- `fast/css/getComputedStyle/getComputedStyle-exceptions.html`
- `fast/css/getComputedStyle/getComputedStyle-with-pseudo-element-without-renderer.html`
- `fast/css/getComputedStyle/getComputedStyle-borderRadius-2.html`
- `fast/css/getComputedStyle/getComputedStyle-all.html`
- `fast/css/getComputedStyle/computed-style-display-none.html`
- `fast/css/getComputedStyle/getComputedStyle-first-letter-first-line-hover.html`
- `fast/css/getComputedStyle/getComputedStyle-transform.html`
- `fast/css/getComputedStyle/computed-style-grid-layout.html`
- `fast/css/getComputedStyle/computed-style-clip.html`
- `fast/css/getComputedStyle/getComputedStyle-overscrollBehavior-serialization.html`
- `fast/css/getComputedStyle/computed-style-cursor.html`
- `fast/css/getComputedStyle/computed-style-redistribution.html`
- `fast/css/getComputedStyle/computed-style-font-family.html`
- `fast/css/getComputedStyle/getComputedStyle-resolved-values.html`
- `fast/css/getComputedStyle/computed-style-empty-font-family.html`

</details>

### Security review: Passed

- The new parsers (marklines tokens, linestart, and the line fragment) use WTF String find/rfind/substr and bounded index loops over the string's own length, with digit runs capped at 18 so int64 arithmetic can't overflow; the fragment is decoded with the existing DecodeUrlEscapeSequences.
- The only new state is a GarbageCollected `Supplement<Document>` holding a traced `Member<Element>` and two integers.
- Painting and layout only read the DOM and styles; style is resolved through the existing pseudo-element style cache, and nothing runs script.
- Scrolling uses the existing ScrollRectToVisible with cross_origin_boundaries off, so a line link never scrolls ancestor frames across origins.
- No IPC, no fetching.
- Every hook is behind RuntimeEnabledFeatures::LineNumbersEnabled(), and the selectors don't parse with it off.

Ran 2026-12-25 06:12 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Pending**

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/line-numbers`.

This check is still running, or hasn't run yet for this version of the patch.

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

**Pending**

The patch writer's review against Chromium's security guidelines.

This check is still running, or hasn't run yet for this version of the patch.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
