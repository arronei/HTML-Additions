# The `include` element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-26 rebuilt this patch on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

194/195 proposal tests; web_tests: 21 tests ran as expected, 1 didn't: New failures: wpt_internal/include-element/fragment-navigation.tentative.https.html

Ran 2026-12-26 04:05 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

44 tests: 41 passed, 1 skipped, 2 failed.

#### Didn't pass or didn't run

- `include-element/tests/fragment-navigation.tentative.https.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a page whose URL names an ID inside an include scrolls there when the include loads
  assert_true: the included element whose ID the URL&#39;s fragment names should become the target element when it appears (#other-features, &quot;Fragment navigation&quot;: &quot;If the element is in an include that hasn&#39;t loaded yet, the user agent scrolls when it appears&quot;) expected true got false</pre>

  </details>
- `wpt_internal/include-element/fragment-navigation.tentative.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a page whose URL names an ID inside an include scrolls there when the include loads
    assert_true: the included element whose ID the URL&#39;s fragment names should become the target element when it appears (#other-features, &quot;Fragment navigation&quot;: &quot;If the element is in an include that hasn&#39;t loaded yet, the user agent scrolls when it appears&quot;) expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/include-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>41 passed</summary>

- `include-element/tests/accessibility.html` (3/3 subtests)
- `include-element/tests/csp-allowlist.html` (1/1 subtests)
- `include-element/tests/csp-connect-src.tentative.html` (1/1 subtests)
- `include-element/tests/csp.html` (3/3 subtests)
- `include-element/tests/fragments.html` (6/6 subtests)
- `include-element/tests/idl.html` (19/19 subtests)
- `include-element/tests/in-flight.https.html` (7/7 subtests)
- `include-element/tests/inserting.html` (12/12 subtests)
- `include-element/tests/interactions.html` (9/9 subtests)
- `include-element/tests/lazy.html` (8/8 subtests)
- `include-element/tests/load-event.https.html` (7/7 subtests)
- `include-element/tests/loading.html` (24/24 subtests)
- `include-element/tests/nesting.html` (12/12 subtests)
- `include-element/tests/parsing.html` (4/4 subtests)
- `include-element/tests/render-blocking.https.html` (8/8 subtests)
- `include-element/tests/rendering.html` (5/5 subtests)
- `include-element/tests/request.https.html` (15/15 subtests)
- `include-element/tests/response.html` (18/18 subtests)
- `include-element/tests/sanitizing.html` (23/23 subtests)
- `include-element/tests/scoped-styles.html` (9/9 subtests)
- `wpt_internal/include-element/csp-connect-src.tentative.html`
- `wpt_internal/include-element/loading.html`
- `wpt_internal/include-element/edge-cases.html`
- `wpt_internal/include-element/idl.html`
- `wpt_internal/include-element/nesting.html`
- `wpt_internal/include-element/rendering.html`
- `wpt_internal/include-element/fragments.html`
- `wpt_internal/include-element/accessibility.html`
- `wpt_internal/include-element/parsing.html`
- `wpt_internal/include-element/csp.html`
- `wpt_internal/include-element/lazy.html`
- `wpt_internal/include-element/scoped-styles.html`
- `wpt_internal/include-element/sanitizing.html`
- `wpt_internal/include-element/request.https.html`
- `wpt_internal/include-element/load-event.https.html`
- `wpt_internal/include-element/render-blocking.https.html`
- `wpt_internal/include-element/interactions.html`
- `wpt_internal/include-element/response.html`
- `wpt_internal/include-element/in-flight.https.html`
- `wpt_internal/include-element/inserting.html`
- `wpt_internal/include-element/csp-allowlist.html`

</details>

### Memory safety: Not passed

402 tests ran as expected, 3 didn't: 1 of them also fail without the feature. New failures: wpt_internal/include-element/fragment-navigation.tentative.https.html

Ran 2026-12-26 04:05 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

407 tests: 396 passed, 2 skipped, 1 unexpected pass, 6 expected failures, 1 known failure, 1 failed.

#### Didn't pass or didn't run

- `wpt_internal/include-element/fragment-navigation.tentative.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a page whose URL names an ID inside an include scrolls there when the include loads
    assert_true: the included element whose ID the URL&#39;s fragment names should become the target element when it appears (#other-features, &quot;Fragment navigation&quot;: &quot;If the element is in an include that hasn&#39;t loaded yet, the user agent scrolls when it appears&quot;) expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `fast/dom/HTMLElement/bdo.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC0210D8D8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/dom/elements/global-attributes/dir-auto-form-associated.window.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: FAIL CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: &lt;empty&gt;
  STDERR: [37440:10324:1225/194400.111:FATAL:third_party\blink\renderer\core\dom\text_diff_range.cc:18] DCHECK failed: StringView(old_text, 0, offset) == StringView(new_text, 0, offset) (&quot;&quot; vs. &lt;null&gt;). &quot;\u05D0&quot; =&gt; &lt;null&gt;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6609f866a+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff660a1d80b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff660c2af33+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff660c2aa26+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff660c8bd8c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff660c8ac18+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::TextDiffRange::CheckValid [0x7ff67228dfe0+6e0]
  STDERR: 	content_shell!blink::CharacterData::SetDataAndUpdate [0x7ff66b1ab880+270]
  STDERR: 	content_shell!blink::CharacterData::setData [0x7ff66b1ab51a+1fa]
  STDERR: 	content_shell!blink::BaseButtonInputType::ValueAttributeChanged [0x7ff6728602b5+145]
  STDERR: 	content_shell!blink::HTMLInputElement::ParseAttribute [0x7ff6647bbb80+1d80]
  STDERR: 	content_shell!blink::Element::AttributeChanged [0x7ff66488af4b+18b]</pre>

  </details>
- `external/wpt/css/css-display/display-contents-inline-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE4021037E8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-none-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF4021053C0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/display-contents-svg-tspan-text-fill.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE40210B578 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/display-contents-text-line-height.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402103E60 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/display-contents-text-line-height-quirks.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] A short line-height on a display: contents element does not remove the line height of the parent box
    assert_equals: expected 60 but got 4
  [FAIL] A small font on a display: contents element does not remove the line height of the parent box
    assert_equals: expected 40 but got 8
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-display/invisibility/visibility-collapse-invalidation-001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/html/dom/elements/global-attributes/title-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/include-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>396 passed</summary>

- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir_auto-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-006.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-007.html`
- `external/wpt/html/dom/elements/global-attributes/id-name-specialcase.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-script-R.html`
- `external/wpt/html/dom/elements/global-attributes/data_unicode_attr.html`
- `external/wpt/html/dom/elements/global-attributes/id-attribute.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-delete.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-replace.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-set.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-08.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-script-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/translate-inherit-no-parent-element.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-05.html`
- `external/wpt/html/dom/elements/global-attributes/id-name.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-R.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-binding.window.html`
- `external/wpt/html/dom/elements/global-attributes/cdata-dir_auto.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-16.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-style-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-textarea-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-010.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-42.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-001.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-02.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-002.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-27.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-36.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-14.html`
- `external/wpt/html/dom/elements/global-attributes/custom-attrs.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-23.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-20.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute-shadow.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-34.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute-document-element-replacement.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-09.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-changes.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir-bdi-script.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir_auto-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-textContent.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-012.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-21.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-30.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-dataChange.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-009.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-19.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-11.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-isolate.html`
- `external/wpt/html/dom/elements/global-attributes/lang-xyzzy.html`
- `external/wpt/html/dom/elements/global-attributes/classlist-nonstring.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir-R.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-prototype.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-03.html`
- `external/wpt/html/dom/elements/global-attributes/mapped-attribute-adopt-001.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-005.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-04.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-div-append-child.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/translate-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-35.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-31.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/translate-non-html-translation-mode.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-enumeration.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-25.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-24.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-07.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-39.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-get-invalid-names.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-38.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-37.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-008.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-01.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-bdi-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-get.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/document-dir.html`
- `external/wpt/html/dom/elements/global-attributes/style-01.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-40.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/lang-xmllang-01.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-textarea-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-32.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-33.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-13.html`
- `external/wpt/html/dom/elements/global-attributes/dir-slots-directionality.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-22.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-008.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-29.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-17.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-004.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-18.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-10.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-003.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-28.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-011.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-010.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-06.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-007.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-12.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-15.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-009.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-L.html`
- `external/wpt/html/dom/elements/global-attributes/dataset.html`
- `external/wpt/html/dom/elements/global-attributes/dir-assorted.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-bdi-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-26.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-011.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-41.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-style-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-not-changed-text-input-typing.html`
- `external/wpt/css/css-display/display-contents-focusable-001.html`
- `external/wpt/css/css-display/accessibility/display-contents-role-and-label.html`
- `external/wpt/css/css-display/accessibility/display-contents-widget-container-roles.html`
- `external/wpt/css/css-display/display-table-cell-on-button.html`
- `external/wpt/css/css-display/animations/display-interpolation.html`
- `external/wpt/css/css-display/animations/display-interpolation-none.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-character-positions.html`
- `external/wpt/css/css-display/focus/display-contents-focus.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-003-none.html`
- `external/wpt/css/css-display/display-contents-computed-style.html`
- `external/wpt/css/css-display/parsing/display-computed.html`
- `external/wpt/css/css-display/parsing/display-invalid.html`
- `external/wpt/css/css-display/parsing/display-valid.html`
- `external/wpt/css/css-display/parsing/tentative/display-computed.html`
- `external/wpt/css/css-display/parsing/tentative/display-valid.html`
- `external/wpt/css/css-display/display-contents-text-only-content-properties.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-inheritance.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-none-computation.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-valid.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-computed.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-invalid.html`
- `external/wpt/css/css-display/reading-flow/reading-order-invalid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-grid-lanes-valid.tentative.html`
- `external/wpt/css/css-display/reading-flow/reading-order-valid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-valid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-grid-lanes-computed.tentative.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-computed.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-invalid.html`
- `external/wpt/css/css-display/reading-flow/reading-order-computed.html`
- `external/wpt/css/css-display/display-contents-first-line-002.html`
- `external/wpt/css/css-display/display-list-item-height-after-dom-change.html`
- `external/wpt/css/css-display/display-contents-table-002.html`
- `external/wpt/css/css-display/display-flow-root-001.html`
- `external/wpt/css/css-display/display-contents-unusual-html-elements-none.html`
- `external/wpt/css/css-display/display-contents-fieldset.html`
- `external/wpt/css/css-display/display-contents-before-oof-float-recalc-crash.html`
- `external/wpt/css/css-display/display-contents-dynamic-generated-content-fieldset-001.html`
- `external/wpt/css/css-display/display-on-svg-text-content-element.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-003-inline.html`
- `external/wpt/css/css-display/display-contents-oof-001.html`
- `external/wpt/css/css-display/display-contents-inline-flex-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-001-inline.html`
- `external/wpt/css/css-display/display-contents-shadow-host-whitespace.html`
- `external/wpt/css/css-display/display-first-line-001.html`
- `external/wpt/css/css-display/display-with-float.html`
- `external/wpt/css/css-display/display-contents-table-003.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-001-inline.html`
- `external/wpt/css/css-display/display-contents-slot-reassignment.html`
- `external/wpt/css/css-display/display-flow-root-list-item-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-002-none.html`
- `external/wpt/css/css-display/display-none-inline-img.html`
- `external/wpt/css/css-display/display-inline-dynamic-001.html`
- `external/wpt/css/css-display/display-contents-text-inherit-002.html`
- `external/wpt/css/css-display/display-contents-multicol-001.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-baseline-shift.html`
- `external/wpt/css/css-display/display-contents-before-after-001.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-display-changed.html`
- `external/wpt/css/css-display/display-contents-block-001.html`
- `external/wpt/css/css-display/display-contents-svg-anchor-child.html`
- `external/wpt/css/css-display/display-contents-flex-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-list-001-inline.html`
- `external/wpt/css/css-display/display-contents-root-background.html`
- `external/wpt/css/css-display/display-first-letter-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-inline-parent-style.html`
- `external/wpt/css/css-display/display-contents-oof-002.html`
- `external/wpt/css/css-display/display-contents-state-change-001.html`
- `external/wpt/css/css-display/display-contents-line-height.html`
- `external/wpt/css/css-display/display-contents-text-inherit.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-001-none.html`
- `external/wpt/css/css-display/display-contents-first-letter-002.html`
- `external/wpt/css/css-display/display-none-root-hit-test-crash.html`
- `external/wpt/css/css-display/display-contents-replaced-content.html`
- `external/wpt/css/css-display/display-table-cell-dynamic-replaced.html`
- `external/wpt/css/css-display/display-contents-alignment-002.html`
- `external/wpt/css/css-display/display-math-on-non-mathml-elements.html`
- `external/wpt/css/css-display/display-contents-001-crash.html`
- `external/wpt/css/css-display/display-contents-dynamic-inline-flex-001-none.html`
- `external/wpt/css/css-display/textarea-display.html`
- `external/wpt/css/css-display/display-flow-root-dynamic.html`
- `external/wpt/css/css-display/display-contents-details.html`
- `external/wpt/css/css-display/display-contents-tr-001.html`
- `external/wpt/css/css-display/display-contents-td-001.html`
- `external/wpt/css/css-display/display-contents-fieldset-nested-legend.html`
- `external/wpt/css/css-display/display-contents-dynamic-fieldset-legend-001.html`
- `external/wpt/css/css-display/display-contents-inline-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-multicol-001-inline.html`
- `external/wpt/css/css-display/display-contents-block-002.html`
- `external/wpt/css/css-display/display-contents-svg-switch-child.html`
- `external/wpt/css/css-display/table-display-on-fieldset.html`
- `external/wpt/css/css-display/display-contents-text-only-001.html`
- `external/wpt/css/css-display/display-contents-list-001.html`
- `external/wpt/css/css-display/display-contents-slot-attach-whitespace.html`
- `external/wpt/css/css-display/display-with-float-dynamic.html`
- `external/wpt/css/css-display/display-contents-flex-002.html`
- `external/wpt/css/css-display/display-contents-dynamic-pseudo-insertion-001.html`
- `external/wpt/css/css-display/inheritance.html`
- `external/wpt/css/css-display/order-dynamic.html`
- `external/wpt/css/css-display/display-change-iframe.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-001-none.html`
- `external/wpt/css/css-display/display-change-object-iframe.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-text-inserted.html`
- `external/wpt/css/css-display/display-contents-dynamic-multicol-001-none.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-002-inline.html`
- `external/wpt/css/css-display/display-contents-table-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-002-none.html`
- `external/wpt/css/css-display/display-flow-root-002.html`
- `external/wpt/css/css-display/empty-text-baseline-002.html`
- `external/wpt/css/css-display/display-contents-svg-elements.html`
- `external/wpt/css/css-display/display-contents-float-001.html`
- `external/wpt/css/css-display/display-contents-alignment-001.html`
- `external/wpt/css/css-display/display-contents-pseudo-click-target.html`
- `external/wpt/css/css-display/display-contents-sharing-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-list-001-none.html`
- `external/wpt/css/css-display/display-contents-before-after-002.html`
- `external/wpt/css/css-display/display-first-line-002.html`
- `external/wpt/css/css-display/display-contents-parsing-001.html`
- `external/wpt/css/css-display/display-math-on-pseudo-elements-002.html`
- `external/wpt/css/css-display/display-contents-suppression-dynamic-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-002-inline.html`
- `external/wpt/css/css-display/display-contents-flex-003.html`
- `external/wpt/css/css-display/display-contents-first-line-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-inline-flex-001-inline.html`
- `external/wpt/css/css-display/display-contents-dynamic-before-after-first-letter-001.html`
- `external/wpt/css/css-display/select-4-option-optgroup-display-none.html`
- `external/wpt/css/css-display/display-inline-on-block-container.html`
- `external/wpt/css/css-display/display-math-on-pseudo-elements-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-before-after-001.html`
- `external/wpt/css/css-display/display-contents-blockify-dynamic.html`
- `external/wpt/css/css-display/display-initial.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-removed.html`
- `external/wpt/css/css-display/display-contents-first-letter-001.html`
- `external/wpt/css/css-display/display-contents-details-001.html`
- `external/wpt/css/css-display/display-contents-button.html`
- `external/wpt/css/css-display/display-contents-before-after-003.html`
- `external/wpt/css/css-display/display-contents-shadow-dom-1.html`
- `external/wpt/css/css-display/display-contents-whitespace-inside-inline.html`
- `external/wpt/css/css-display/empty-text-baseline-001.html`
- `external/wpt/css/css-display/display-contents-svg-pseudo-crash.html`
- `external/wpt/css/css-display/display-contents-fieldset-002.html`
- `external/wpt/sanitizer-api/sanitizer-duplicate-html-body.html`
- `external/wpt/sanitizer-api/sanitizer-in-noahs-ark.html`
- `external/wpt/sanitizer-api/sethtml-safety.html`
- `external/wpt/sanitizer-api/sanitizer-basic-filtering.html`
- `external/wpt/sanitizer-api/sethtml-with-trustedtypes-createParserOptions.html`
- `external/wpt/sanitizer-api/sethtml-with-declarative-shadow-root.html`
- `external/wpt/sanitizer-api/sanitizer-config.html`
- `external/wpt/sanitizer-api/sanitizer-custom-elements-constructor.html`
- `external/wpt/sanitizer-api/sethtml-with-trustedtypes-createParserOptions-report-only.html`
- `external/wpt/sanitizer-api/sethtml-scoped-custom-element-registry.html`
- `external/wpt/sanitizer-api/sanitizer-default-config.html`
- `external/wpt/sanitizer-api/sethtml-with-trustedtypes.html`
- `external/wpt/sanitizer-api/crashtests/select-option-selected.html`
- `external/wpt/sanitizer-api/sanitizer-javascript-url.html`
- `external/wpt/sanitizer-api/sanitizer-parseHTML.html`
- `external/wpt/sanitizer-api/trustedhtml-unvetted-parser-options-default-createHTML.html`
- `external/wpt/sanitizer-api/sanitizer-svg-animate.html`
- `external/wpt/sanitizer-api/sethtml-xml-document-sanitizer.html`
- `external/wpt/sanitizer-api/trustedhtml-unvetted-parser-options.html`
- `external/wpt/sanitizer-api/sethtml-form-owner.html`
- `external/wpt/sanitizer-api/sanitizer-mathml-elements.html`
- `external/wpt/sanitizer-api/sethtml-with-trustedhtml-createParserOptions.html`
- `external/wpt/sanitizer-api/sethtml-custom-element-reactions.html`
- `external/wpt/sanitizer-api/sanitizer-in-adoption-agency.html`
- `external/wpt/sanitizer-api/sanitizer-modifiers.html`
- `external/wpt/sanitizer-api/sanitizer-removeUnsafe.html`
- `external/wpt/sanitizer-api/sanitizer-base-immutable.html`
- `external/wpt/sanitizer-api/sanitizer-inert-document.html`
- `external/wpt/sanitizer-api/sethtml-with-custom-elements.html`
- `external/wpt/sanitizer-api/trustedhtml-unvetted-parser-options-no-enforcement.html`
- `external/wpt/sanitizer-api/sethtml-template-contents-no-upgrade.html`
- `external/wpt/sanitizer-api/sethtml-replace-with-children.html`
- `external/wpt/sanitizer-api/sanitizer-get.html`
- `external/wpt/sanitizer-api/sanitizer-processing-instructions.html`
- `external/wpt/sanitizer-api/sethtml-xml-document-sanitizer-report-only.html`
- `external/wpt/sanitizer-api/sanitizer-custom-elements-is.html`
- `external/wpt/sanitizer-api/parsehtmlunsafe-with-trustedtypes.html`
- `external/wpt/sanitizer-api/sanitizer-script-tokenizer.html`
- `external/wpt/sanitizer-api/trustedhtml-unvetted-parser-options-default-createParserOptions.html`
- `external/wpt/sanitizer-api/sanitizer-boolean-defaults.html`
- `external/wpt/sanitizer-api/sanitizer-a-navigation.html?target=svg`
- `external/wpt/sanitizer-api/sanitizer-a-navigation.html?target=mathml`
- `external/wpt/sanitizer-api/sethtml-noscript.html`
- `external/wpt/sanitizer-api/sethtml-tree-construction.html`
- `external/wpt/sanitizer-api/sethtmlunsafe-toplevel-template-script.html`
- `external/wpt/sanitizer-api/sethtml-quirks-mode.html`
- `external/wpt/sanitizer-api/trustedhtml-unvetted-parser-options-report-only.html`
- `external/wpt/sanitizer-api/sethtml-context.tentative.html`
- `external/wpt/sanitizer-api/sethtml-with-trustedtypes-immutable.html`
- `external/wpt/sanitizer-api/html5lib-basics.html`
- `external/wpt/sanitizer-api/sethtml-xml-document.html`
- `external/wpt/sanitizer-api/sethtml-with-trustedtypes-createParserOptions-null.html`
- `external/wpt/sanitizer-api/sanitizer-a-navigation.html?target=html`
- `wpt_internal/include-element/response.html`
- `wpt_internal/include-element/loading.html`
- `wpt_internal/include-element/render-blocking.https.html`
- `wpt_internal/include-element/load-event.https.html`
- `wpt_internal/include-element/sanitizing.html`
- `wpt_internal/include-element/rendering.html`
- `wpt_internal/include-element/lazy.html`
- `wpt_internal/include-element/fragments.html`
- `wpt_internal/include-element/csp-allowlist.html`
- `wpt_internal/include-element/parsing.html`
- `wpt_internal/include-element/scoped-styles.html`
- `wpt_internal/include-element/nesting.html`
- `wpt_internal/include-element/edge-cases.html`
- `wpt_internal/include-element/interactions.html`
- `wpt_internal/include-element/csp.html`
- `wpt_internal/include-element/inserting.html`
- `wpt_internal/include-element/in-flight.https.html`
- `wpt_internal/include-element/csp-connect-src.tentative.html`
- `wpt_internal/include-element/accessibility.html`
- `wpt_internal/include-element/idl.html`
- `wpt_internal/include-element/request.https.html`
- `fast/dom/HTMLElement/class-list-quirks.html`
- `fast/dom/HTMLElement/attr-dir-auto-change-child-node.html`
- `fast/dom/HTMLElement/iscontenteditable-designmodeon-subframe.html`
- `fast/dom/HTMLElement/set-value-caseinsensitive.html`
- `fast/dom/HTMLElement/attr-missing-parent-true.html`
- `fast/dom/HTMLElement/set-true.html`
- `fast/dom/HTMLElement/attr-false-string.html`
- `fast/dom/HTMLElement/class-list-feature-detection-throwing.html`
- `fast/dom/HTMLElement/attr-dir-auto-change-text.html`
- `fast/dom/HTMLElement/translate.html`
- `fast/dom/HTMLElement/innerHTML-selection-crash.html`
- `fast/dom/HTMLElement/class-list.html`
- `fast/dom/HTMLElement/class-list-gc.html`
- `fast/dom/HTMLElement/set-false.html`
- `fast/dom/HTMLElement/iscontenteditable-designmodeon-allinherit.html`
- `fast/dom/HTMLElement/attr-true-string.html`
- `fast/dom/HTMLElement/set-inherit-parent-true.html`
- `fast/dom/HTMLElement/attr-empty-string.html`
- `fast/dom/HTMLElement/set-inherit-parent-false.html`
- `fast/dom/HTMLElement/attr-missing-ancestor-true.html`
- `fast/dom/HTMLElement/attr-dir-auto-text-form-control.html`
- `fast/dom/HTMLElement/attr-invalid-string.html`
- `fast/dom/HTMLElement/spellcheck.html`
- `fast/dom/HTMLElement/attr-dir-auto-remove-add-children.html`
- `fast/dom/HTMLElement/attr-dir-auto-children.html`
- `fast/dom/HTMLElement/attr-dir-auto.html`
- `fast/dom/HTMLElement/insertAdjacentHTML-errors.html`
- `fast/dom/HTMLElement/attr-dir-value-change.html`
- `fast/dom/HTMLElement/attr-missing-parent-ancestor-missing.html`
- `fast/dom/HTMLElement/set-inner-outer-optimization.html`
- `fast/dom/HTMLElement/attr-dir-auto-change-text-form-control.html`
- `fast/dom/HTMLElement/set-invalid-value.html`
- `fast/dom/HTMLElement/iscontenteditable-designmodeon-ancestor.html`
- `fast/dom/HTMLElement/attr-dir-auto-change-before-text-node.html`
- `fast/dom/HTMLElement/attr-missing-parent-false.html`
- `fast/dom/HTMLElement/attr-missing-ancestor-false.html`
- `fast/dom/HTMLElement/attr-dir-auto-text-form-control-child.html`
- `fast/dom/HTMLElement/iscontenteditable-designmodeon.html`

</details>

### Regressions: Passed

381 tests ran as expected, 2 didn't: 1 of them also fail without the feature.

Ran 2026-12-26 04:05 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

384 tests: 375 passed, 1 skipped, 1 unexpected pass, 6 expected failures, 1 known failure.

#### Didn't pass or didn't run

- `fast/dom/HTMLElement/bdo.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006C0C021127A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/dom/elements/global-attributes/dir-auto-form-associated.window.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: FAIL CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [22668:33760:1225/193059.624:FATAL:third_party\blink\renderer\core\dom\text_diff_range.cc:18] DCHECK failed: StringView(old_text, 0, offset) == StringView(new_text, 0, offset) (&quot;&quot; vs. &lt;null&gt;). &quot;\u05D0&quot; =&gt; &lt;null&gt;
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffbd8056195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffbd8030e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffbd7e8eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffbd7e8ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffbd7e5956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffbd7e58bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::TextDiffRange::CheckValid [0x7ffb37a9769f+19f]
  STDERR: 	blink_core!blink::CharacterData::SetDataAndUpdate [0x7ffb3787cfe7+f7]
  STDERR: 	blink_core!blink::CharacterData::setData [0x7ffb3787ce9f+9f]
  STDERR: 	blink_core!blink::BaseButtonInputType::ValueAttributeChanged [0x7ffb383e526d+6d]
  STDERR: 	blink_core!blink::HTMLInputElement::ParseAttribute [0x7ffb3a4b8695+995]
  STDERR: 	blink_core!blink::Element::AttributeChanged [0x7ffb3a423c5b+3b]</pre>

  </details>
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-none-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004CDC02109000 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/display-contents-text-line-height-quirks.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] A short line-height on a display: contents element does not remove the line height of the parent box
    assert_equals: expected 60 but got 4
  [FAIL] A small font on a display: contents element does not remove the line height of the parent box
    assert_equals: expected 40 but got 8
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-display/display-contents-inline-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000FAC02113E30 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/display-contents-text-line-height.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000FAC02107B80 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/display-contents-svg-tspan-text-fill.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000FAC021072A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/invisibility/visibility-collapse-invalidation-001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/html/dom/elements/global-attributes/title-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>375 passed</summary>

- `external/wpt/html/dom/elements/global-attributes/style-01.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-dataChange.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-style-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-35.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-38.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-29.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-14.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir_auto-L.html`
- `external/wpt/html/dom/elements/global-attributes/id-attribute.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-style-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-isolate.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-002.html`
- `external/wpt/html/dom/elements/global-attributes/document-dir.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-33.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-get.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-04.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-delete.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-binding.window.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-011.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-05.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-textContent.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-003.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-12.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-28.html`
- `external/wpt/html/dom/elements/global-attributes/cdata-dir_auto.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-39.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-008.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-010.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-011.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-09.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-changes.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-07.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-11.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-22.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-08.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-div-append-child.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-01.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-012.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-009.html`
- `external/wpt/html/dom/elements/global-attributes/translate-inherit-no-parent-element.html`
- `external/wpt/html/dom/elements/global-attributes/custom-attrs.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-010.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-005.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-36.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-06.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute-shadow.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-42.html`
- `external/wpt/html/dom/elements/global-attributes/id-name.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-21.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-32.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-009.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-40.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-26.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/data_unicode_attr.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-enumeration.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-23.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-get-invalid-names.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-18.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-30.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-20.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-37.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-textarea-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-replace.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-bdi-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-007.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute-document-element-replacement.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-31.html`
- `external/wpt/html/dom/elements/global-attributes/id-name-specialcase.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-03.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-008.html`
- `external/wpt/html/dom/elements/global-attributes/mapped-attribute-adopt-001.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-script-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-41.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-02.html`
- `external/wpt/html/dom/elements/global-attributes/translate-non-html-translation-mode.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-16.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-17.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-007.html`
- `external/wpt/html/dom/elements/global-attributes/dir-not-changed-text-input-typing.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-001.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-15.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-27.html`
- `external/wpt/html/dom/elements/global-attributes/lang-xmllang-01.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-34.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-set.html`
- `external/wpt/html/dom/elements/global-attributes/dataset.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-004.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-13.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-script-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/translate-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-textarea-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-006.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-slots-directionality.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir_auto-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-24.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-bdi-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-bdi-script.html`
- `external/wpt/html/dom/elements/global-attributes/lang-xyzzy.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-25.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-assorted.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-R.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-prototype.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-19.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-10.html`
- `external/wpt/html/dom/elements/global-attributes/classlist-nonstring.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-mixed.html`
- `external/wpt/css/css-display/reading-flow/reading-order-valid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-grid-lanes-valid.tentative.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-valid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-grid-lanes-computed.tentative.html`
- `external/wpt/css/css-display/reading-flow/reading-order-computed.html`
- `external/wpt/css/css-display/reading-flow/reading-order-invalid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-computed.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-invalid.html`
- `external/wpt/css/css-display/animations/display-interpolation.html`
- `external/wpt/css/css-display/animations/display-interpolation-none.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-valid.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-inheritance.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-computed.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-invalid.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-none-computation.html`
- `external/wpt/css/css-display/focus/display-contents-focus.html`
- `external/wpt/css/css-display/display-contents-inline-flex-001.html`
- `external/wpt/css/css-display/parsing/tentative/display-computed.html`
- `external/wpt/css/css-display/parsing/tentative/display-valid.html`
- `external/wpt/css/css-display/parsing/display-computed.html`
- `external/wpt/css/css-display/parsing/display-invalid.html`
- `external/wpt/css/css-display/parsing/display-valid.html`
- `external/wpt/css/css-display/display-math-on-non-mathml-elements.html`
- `external/wpt/css/css-display/display-contents-dynamic-inline-parent-style.html`
- `external/wpt/css/css-display/display-table-cell-on-button.html`
- `external/wpt/css/css-display/display-contents-oof-001.html`
- `external/wpt/css/css-display/accessibility/display-contents-widget-container-roles.html`
- `external/wpt/css/css-display/accessibility/display-contents-role-and-label.html`
- `external/wpt/css/css-display/display-contents-list-001.html`
- `external/wpt/css/css-display/display-contents-svg-switch-child.html`
- `external/wpt/css/css-display/display-contents-before-after-001.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-baseline-shift.html`
- `external/wpt/css/css-display/display-contents-dynamic-multicol-001-inline.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-removed.html`
- `external/wpt/css/css-display/display-contents-svg-elements.html`
- `external/wpt/css/css-display/display-on-svg-text-content-element.html`
- `external/wpt/css/css-display/display-contents-alignment-002.html`
- `external/wpt/css/css-display/display-initial.html`
- `external/wpt/css/css-display/display-contents-shadow-host-whitespace.html`
- `external/wpt/css/css-display/display-change-object-iframe.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-002-inline.html`
- `external/wpt/css/css-display/display-contents-computed-style.html`
- `external/wpt/css/css-display/display-contents-sharing-001.html`
- `external/wpt/css/css-display/display-contents-state-change-001.html`
- `external/wpt/css/css-display/display-with-float-dynamic.html`
- `external/wpt/css/css-display/display-contents-dynamic-list-001-inline.html`
- `external/wpt/css/css-display/display-contents-dynamic-list-001-none.html`
- `external/wpt/css/css-display/display-contents-first-line-001.html`
- `external/wpt/css/css-display/display-contents-fieldset-nested-legend.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-002-none.html`
- `external/wpt/css/css-display/display-contents-first-letter-001.html`
- `external/wpt/css/css-display/display-contents-table-001.html`
- `external/wpt/css/css-display/display-contents-001-crash.html`
- `external/wpt/css/css-display/display-contents-before-after-002.html`
- `external/wpt/css/css-display/display-contents-slot-reassignment.html`
- `external/wpt/css/css-display/display-contents-parsing-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-003-inline.html`
- `external/wpt/css/css-display/display-contents-dynamic-inline-flex-001-inline.html`
- `external/wpt/css/css-display/empty-text-baseline-002.html`
- `external/wpt/css/css-display/display-contents-table-003.html`
- `external/wpt/css/css-display/display-change-iframe.html`
- `external/wpt/css/css-display/table-display-on-fieldset.html`
- `external/wpt/css/css-display/display-contents-line-height.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-002-inline.html`
- `external/wpt/css/css-display/display-math-on-pseudo-elements-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-002-none.html`
- `external/wpt/css/css-display/display-contents-text-inherit.html`
- `external/wpt/css/css-display/display-contents-svg-pseudo-crash.html`
- `external/wpt/css/css-display/display-contents-flex-003.html`
- `external/wpt/css/css-display/display-contents-tr-001.html`
- `external/wpt/css/css-display/order-dynamic.html`
- `external/wpt/css/css-display/display-contents-oof-002.html`
- `external/wpt/css/css-display/empty-text-baseline-001.html`
- `external/wpt/css/css-display/display-contents-alignment-001.html`
- `external/wpt/css/css-display/display-contents-focusable-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-before-after-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-multicol-001-none.html`
- `external/wpt/css/css-display/display-contents-suppression-dynamic-001.html`
- `external/wpt/css/css-display/display-first-letter-001.html`
- `external/wpt/css/css-display/display-contents-flex-001.html`
- `external/wpt/css/css-display/display-contents-pseudo-click-target.html`
- `external/wpt/css/css-display/display-contents-block-002.html`
- `external/wpt/css/css-display/inheritance.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-001-none.html`
- `external/wpt/css/css-display/display-first-line-002.html`
- `external/wpt/css/css-display/display-contents-td-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-fieldset-legend-001.html`
- `external/wpt/css/css-display/display-contents-details-001.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-display-changed.html`
- `external/wpt/css/css-display/display-contents-before-after-003.html`
- `external/wpt/css/css-display/display-contents-whitespace-inside-inline.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-001-inline.html`
- `external/wpt/css/css-display/display-none-root-hit-test-crash.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-character-positions.html`
- `external/wpt/css/css-display/display-contents-text-only-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-003-none.html`
- `external/wpt/css/css-display/textarea-display.html`
- `external/wpt/css/css-display/display-contents-button.html`
- `external/wpt/css/css-display/display-inline-dynamic-001.html`
- `external/wpt/css/css-display/display-contents-multicol-001.html`
- `external/wpt/css/css-display/display-first-line-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-001-none.html`
- `external/wpt/css/css-display/display-contents-text-inherit-002.html`
- `external/wpt/css/css-display/display-contents-before-oof-float-recalc-crash.html`
- `external/wpt/css/css-display/display-contents-blockify-dynamic.html`
- `external/wpt/css/css-display/display-contents-root-background.html`
- `external/wpt/css/css-display/display-contents-shadow-dom-1.html`
- `external/wpt/css/css-display/display-contents-fieldset.html`
- `external/wpt/css/css-display/display-contents-block-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-before-after-first-letter-001.html`
- `external/wpt/css/css-display/display-flow-root-002.html`
- `external/wpt/css/css-display/display-contents-replaced-content.html`
- `external/wpt/css/css-display/display-list-item-height-after-dom-change.html`
- `external/wpt/css/css-display/display-flow-root-001.html`
- `external/wpt/css/css-display/display-contents-first-letter-002.html`
- `external/wpt/css/css-display/display-with-float.html`
- `external/wpt/css/css-display/display-contents-slot-attach-whitespace.html`
- `external/wpt/css/css-display/display-flow-root-dynamic.html`
- `external/wpt/css/css-display/display-table-cell-dynamic-replaced.html`
- `external/wpt/css/css-display/display-contents-first-line-002.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-text-inserted.html`
- `external/wpt/css/css-display/display-contents-dynamic-generated-content-fieldset-001.html`
- `external/wpt/css/css-display/display-contents-table-002.html`
- `external/wpt/css/css-display/display-contents-fieldset-002.html`
- `external/wpt/css/css-display/display-none-inline-img.html`
- `external/wpt/css/css-display/display-contents-text-only-content-properties.html`
- `external/wpt/css/css-display/display-contents-float-001.html`
- `external/wpt/css/css-display/display-flow-root-list-item-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-pseudo-insertion-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-001-inline.html`
- `external/wpt/css/css-display/display-contents-details.html`
- `external/wpt/css/css-display/display-contents-unusual-html-elements-none.html`
- `external/wpt/css/css-display/display-contents-flex-002.html`
- `external/wpt/css/css-display/display-contents-inline-001.html`
- `external/wpt/css/css-display/display-inline-on-block-container.html`
- `external/wpt/css/css-display/display-math-on-pseudo-elements-002.html`
- `external/wpt/css/css-display/select-4-option-optgroup-display-none.html`
- `external/wpt/css/css-display/display-contents-svg-anchor-child.html`
- `external/wpt/css/css-display/display-contents-dynamic-inline-flex-001-none.html`
- `external/wpt/sanitizer-api/sethtmlunsafe-toplevel-template-script.html`
- `external/wpt/sanitizer-api/sethtml-with-trustedtypes-createParserOptions-null.html`
- `external/wpt/sanitizer-api/sanitizer-svg-animate.html`
- `external/wpt/sanitizer-api/trustedhtml-unvetted-parser-options-default-createParserOptions.html`
- `external/wpt/sanitizer-api/sethtml-quirks-mode.html`
- `external/wpt/sanitizer-api/crashtests/select-option-selected.html`
- `external/wpt/sanitizer-api/sanitizer-default-config.html`
- `external/wpt/sanitizer-api/sanitizer-a-navigation.html?target=html`
- `external/wpt/sanitizer-api/html5lib-basics.html`
- `external/wpt/sanitizer-api/sethtml-with-custom-elements.html`
- `external/wpt/sanitizer-api/sanitizer-parseHTML.html`
- `external/wpt/sanitizer-api/sethtml-with-trustedtypes-immutable.html`
- `external/wpt/sanitizer-api/sethtml-xml-document.html`
- `external/wpt/sanitizer-api/sanitizer-removeUnsafe.html`
- `external/wpt/sanitizer-api/parsehtmlunsafe-with-trustedtypes.html`
- `external/wpt/sanitizer-api/sethtml-tree-construction.html`
- `external/wpt/sanitizer-api/sanitizer-custom-elements-constructor.html`
- `external/wpt/sanitizer-api/sethtml-scoped-custom-element-registry.html`
- `external/wpt/sanitizer-api/sanitizer-duplicate-html-body.html`
- `external/wpt/sanitizer-api/trustedhtml-unvetted-parser-options-no-enforcement.html`
- `external/wpt/sanitizer-api/sethtml-replace-with-children.html`
- `external/wpt/sanitizer-api/trustedhtml-unvetted-parser-options-default-createHTML.html`
- `external/wpt/sanitizer-api/sethtml-xml-document-sanitizer-report-only.html`
- `external/wpt/sanitizer-api/sanitizer-a-navigation.html?target=svg`
- `external/wpt/sanitizer-api/sanitizer-basic-filtering.html`
- `external/wpt/sanitizer-api/sanitizer-in-adoption-agency.html`
- `external/wpt/sanitizer-api/sanitizer-inert-document.html`
- `external/wpt/sanitizer-api/sanitizer-boolean-defaults.html`
- `external/wpt/sanitizer-api/trustedhtml-unvetted-parser-options-report-only.html`
- `external/wpt/sanitizer-api/sanitizer-javascript-url.html`
- `external/wpt/sanitizer-api/sanitizer-custom-elements-is.html`
- `external/wpt/sanitizer-api/sethtml-template-contents-no-upgrade.html`
- `external/wpt/sanitizer-api/sethtml-with-declarative-shadow-root.html`
- `external/wpt/sanitizer-api/sanitizer-get.html`
- `external/wpt/sanitizer-api/sanitizer-config.html`
- `external/wpt/sanitizer-api/sethtml-with-trustedhtml-createParserOptions.html`
- `external/wpt/sanitizer-api/sethtml-form-owner.html`
- `external/wpt/sanitizer-api/sethtml-with-trustedtypes.html`
- `external/wpt/sanitizer-api/sethtml-safety.html`
- `external/wpt/sanitizer-api/sethtml-noscript.html`
- `external/wpt/sanitizer-api/sanitizer-mathml-elements.html`
- `external/wpt/sanitizer-api/sanitizer-modifiers.html`
- `external/wpt/sanitizer-api/trustedhtml-unvetted-parser-options.html`
- `external/wpt/sanitizer-api/sanitizer-a-navigation.html?target=mathml`
- `external/wpt/sanitizer-api/sanitizer-in-noahs-ark.html`
- `external/wpt/sanitizer-api/sethtml-xml-document-sanitizer.html`
- `external/wpt/sanitizer-api/sethtml-context.tentative.html`
- `external/wpt/sanitizer-api/sethtml-custom-element-reactions.html`
- `external/wpt/sanitizer-api/sanitizer-base-immutable.html`
- `external/wpt/sanitizer-api/sanitizer-script-tokenizer.html`
- `external/wpt/sanitizer-api/sanitizer-processing-instructions.html`
- `external/wpt/sanitizer-api/sethtml-with-trustedtypes-createParserOptions-report-only.html`
- `external/wpt/sanitizer-api/sethtml-with-trustedtypes-createParserOptions.html`
- `fast/dom/HTMLElement/attr-true-string.html`
- `fast/dom/HTMLElement/attr-missing-parent-true.html`
- `fast/dom/HTMLElement/set-invalid-value.html`
- `fast/dom/HTMLElement/set-inner-outer-optimization.html`
- `fast/dom/HTMLElement/iscontenteditable-designmodeon-subframe.html`
- `fast/dom/HTMLElement/iscontenteditable-designmodeon-ancestor.html`
- `fast/dom/HTMLElement/attr-dir-auto-change-before-text-node.html`
- `fast/dom/HTMLElement/set-true.html`
- `fast/dom/HTMLElement/attr-dir-auto-change-text-form-control.html`
- `fast/dom/HTMLElement/spellcheck.html`
- `fast/dom/HTMLElement/attr-dir-value-change.html`
- `fast/dom/HTMLElement/iscontenteditable-designmodeon.html`
- `fast/dom/HTMLElement/attr-dir-auto-children.html`
- `fast/dom/HTMLElement/attr-missing-ancestor-false.html`
- `fast/dom/HTMLElement/translate.html`
- `fast/dom/HTMLElement/set-inherit-parent-true.html`
- `fast/dom/HTMLElement/attr-dir-auto-change-child-node.html`
- `fast/dom/HTMLElement/attr-dir-auto-text-form-control-child.html`
- `fast/dom/HTMLElement/insertAdjacentHTML-errors.html`
- `fast/dom/HTMLElement/innerHTML-selection-crash.html`
- `fast/dom/HTMLElement/attr-missing-parent-ancestor-missing.html`
- `fast/dom/HTMLElement/set-false.html`
- `fast/dom/HTMLElement/attr-dir-auto-text-form-control.html`
- `fast/dom/HTMLElement/attr-false-string.html`
- `fast/dom/HTMLElement/attr-dir-auto-change-text.html`
- `fast/dom/HTMLElement/class-list-quirks.html`
- `fast/dom/HTMLElement/attr-dir-auto-remove-add-children.html`
- `fast/dom/HTMLElement/set-inherit-parent-false.html`
- `fast/dom/HTMLElement/attr-missing-parent-false.html`
- `fast/dom/HTMLElement/class-list.html`
- `fast/dom/HTMLElement/class-list-feature-detection-throwing.html`
- `fast/dom/HTMLElement/attr-missing-ancestor-true.html`
- `fast/dom/HTMLElement/set-value-caseinsensitive.html`
- `fast/dom/HTMLElement/attr-empty-string.html`
- `fast/dom/HTMLElement/attr-invalid-string.html`
- `fast/dom/HTMLElement/class-list-gc.html`
- `fast/dom/HTMLElement/attr-dir-auto.html`
- `fast/dom/HTMLElement/iscontenteditable-designmodeon-allinherit.html`

</details>

### Security review: Not passed

- Not obviously unsafe, but it inserts fetched markup into the page, so it needs a careful look.
- Fetches go through ThreadableLoader in CORS mode with same-origin credentials, so cross-origin content needs Access-Control-Allow-Origin and CSP (connect-src) applies; no new IPC.
- Default content is parsed unsanitized in the document's inert template document (nothing loads or runs there), then sanitized as a tree with the existing Sanitizer's SanitizeSingleNode() in safe mode, with the built-in safe default plus include/style/link and per-HTML-element style/id/class, then removeUnsafe(), which removes script, iframe, object, embed, frame, base, SVG script and use, event handlers and javascript: URLs; Sanitizer's own CHECKs still guard against kept scripts and event handlers.
- Template contents are sanitized too.
- Style sheets from another origin are scoped to their include (rules and @imports, not @font-face or @keyframes), which limits what they can restyle but not what selectors can test.
- Unsafe content runs scripts with the page's origin by design; they count as parser-inserted for CSP, so 'strict-dynamic' doesn't vouch for them.
- Script runs only from the fetch completion task (mutation and load/error events) and the error task, never during style or layout; the lazy check runs after the rendering update and only posts a task.
- Recursion is bounded by the repeated-URL check and the 16-level depth limit.
- The fetcher holds the element strongly until it is cancelled or done; the element drops the fetcher and the lazy observer when it is disconnected.
- Render blocking can only be added by a parser-created include before the first paint and is removed when it finishes, fails or is disconnected; there is no timeout, so a response that never ends holds the first rendering until the fetch fails.

Ran 2026-12-26 04:05 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Not passed**: 34/36 proposal tests; web_tests: 6 tests ran as expected, 2 didn't: New failures: wpt_internal/include-element/loading.html, wpt_internal/include-element/sanitizing.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/include-element`.

Ran 2026-12-18 05:25 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.6 minutes.

15 tests: 11 passed, 4 failed.

### Didn't pass or didn't run

- `include-element/tests/loading.html`: **failed** (12/13 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a lazy include loads when its fallback is near the viewport
  assert_equals: not loaded far from the viewport expected &quot;placeholder&quot; but got &quot;.included-header { color: rgb(0, 128, 0); }\nIncluded header\n&quot;</pre>

  </details>
- `include-element/tests/sanitizing.html`: **failed** (3/4 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  by default, scripts, frames, event handlers, and javascript: URLs are removed
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;hasAttribute&#39;)&quot;</pre>

  </details>
- `wpt_internal/include-element/loading.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a lazy include loads when its fallback is near the viewport
    assert_equals: not loaded far from the viewport expected &quot;placeholder&quot; but got &quot;.included-header { color: rgb(0, 128, 0); }\\nIncluded header\\n&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/include-element/sanitizing.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] by default, scripts, frames, event handlers, and javascript: URLs are removed
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;hasAttribute&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>

<details markdown="1"><summary>11 passed</summary>

- `include-element/tests/csp.html` (2/2 subtests)
- `include-element/tests/fragments.html` (6/6 subtests)
- `include-element/tests/idl.html` (6/6 subtests)
- `include-element/tests/nesting.html` (4/4 subtests)
- `include-element/tests/rendering.html` (1/1 subtests)
- `wpt_internal/include-element/edge-cases.html`
- `wpt_internal/include-element/fragments.html`
- `wpt_internal/include-element/idl.html`
- `wpt_internal/include-element/nesting.html`
- `wpt_internal/include-element/rendering.html`
- `wpt_internal/include-element/csp.html`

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

**Not passed**

The patch writer's review against Chromium's security guidelines.

- Not obviously unsafe, but it inserts fetched markup into the page, so it needs a careful look.
- Fetches go through ThreadableLoader in CORS mode with same-origin credentials, so cross-origin content needs Access-Control-Allow-Origin and CSP (connect-src) applies; no new IPC.
- Default content is sanitized with the existing Sanitizer (built-in safe default, plus include/style/link and style attributes, then removeUnsafe(), which removes script, iframe, object, embed, frame, base, SVG script and use, event handlers and javascript: URLs); unsafe content runs scripts with the page's origin by design.
- Unverified by reading alone: that the streaming sanitizer applies the same way when parsing with an include context element, that template contents are sanitized, and that removeUnsafe() after AllowElement leaves a valid configuration (Sanitizer::isValid is DCHECKed).
- Script runs only from the fetch completion task (mutation and load/error events) and the error task, never during style or layout.
- Recursion is bounded by the repeated-URL check and the 16-level depth limit.
- The fetcher holds the element strongly until it is cancelled or done; the element drops the fetcher when it is disconnected.
- `<include unsafe>` lets injected markup run fetched scripts, which load under strict-dynamic CSP; needs a design decision (parser-inserted treatment, nonce, or Trusted Types).

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
