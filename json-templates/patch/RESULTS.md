# JSON templates patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 263/263 proposal tests; web_tests: All 20 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/json-templates`.

Ran 2026-12-26 22:29 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

40 tests: 39 passed, 1 skipped.

### Didn't pass or didn't run

- `wpt_internal/json-templates/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>39 passed</summary>

- `json-templates/tests/accessibility.html` (3/3 subtests)
- `json-templates/tests/binding-values.html` (18/18 subtests)
- `json-templates/tests/binding.html` (12/12 subtests)
- `json-templates/tests/csp-headers.html` (3/3 subtests)
- `json-templates/tests/csp-policies.html` (32/32 subtests)
- `json-templates/tests/csp.html` (6/6 subtests)
- `json-templates/tests/data-and-reload.html` (13/13 subtests)
- `json-templates/tests/idl-details.html` (13/13 subtests)
- `json-templates/tests/idl.html` (8/8 subtests)
- `json-templates/tests/in-flight.https.html` (9/9 subtests)
- `json-templates/tests/interactions.html` (9/9 subtests)
- `json-templates/tests/loading-details.html` (27/27 subtests)
- `json-templates/tests/loading.html` (15/15 subtests)
- `json-templates/tests/rendering.html` (11/11 subtests)
- `json-templates/tests/request.https.html` (12/12 subtests)
- `json-templates/tests/security.html` (41/41 subtests)
- `json-templates/tests/shadow-and-documents.html` (12/12 subtests)
- `json-templates/tests/template-for.html` (3/3 subtests)
- `json-templates/tests/when-to-render.html` (16/16 subtests)
- `wpt_internal/json-templates/binding-values.html`
- `wpt_internal/json-templates/binding.html`
- `wpt_internal/json-templates/csp-headers.html`
- `wpt_internal/json-templates/idl-details.html`
- `wpt_internal/json-templates/loading.html`
- `wpt_internal/json-templates/data-and-reload.html`
- `wpt_internal/json-templates/edge-cases.html`
- `wpt_internal/json-templates/idl.html`
- `wpt_internal/json-templates/shadow-and-documents.html`
- `wpt_internal/json-templates/accessibility.html`
- `wpt_internal/json-templates/loading-details.html`
- `wpt_internal/json-templates/csp-policies.html`
- `wpt_internal/json-templates/interactions.html`
- `wpt_internal/json-templates/rendering.html`
- `wpt_internal/json-templates/csp.html`
- `wpt_internal/json-templates/in-flight.https.html`
- `wpt_internal/json-templates/template-for.html`
- `wpt_internal/json-templates/request.https.html`
- `wpt_internal/json-templates/when-to-render.html`
- `wpt_internal/json-templates/security.html`

</details>

## Memory safety

**Not passed**: 328 tests ran as expected, 2 didn't: Unsteady: external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-complexity.html, wpt_internal/json-templates/security.html.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again.

Ran 2026-12-26 22:29 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

335 tests: 327 passed, 5 skipped, 1 expected failure, 1 unsteady, 1 unsteady proposal test.

### Didn't pass or didn't run

- `wpt_internal/json-templates/security.html`: **unsteady proposal test** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT (alone: PASS)). This proposal's own test doesn't pass every time: 100 of 100 runs failed. Checked December 26, 2026. One test at a time: 0 of 25 failed with the feature on, 25 of 25 with it off.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE MESSAGE: Autofocus processing was blocked because a document already has a focused element.
  CONSOLE ERROR: Failed to set referrer policy: The value &#39;&#39; is not one of &#39;always&#39;, &#39;default&#39;, &#39;never&#39;, &#39;origin-when-crossorigin&#39;, &#39;no-referrer&#39;, &#39;no-referrer-when-downgrade&#39;, &#39;origin&#39;, &#39;origin-when-cross-origin&#39;, &#39;same-origin&#39;, &#39;strict-origin&#39;, &#39;strict-origin-when-cross-origin&#39;, or &#39;unsafe-url&#39;. The referrer policy has been left unchanged.
  CONSOLE ERROR: Failed to set referrer policy: The value &#39;&#39; is not one of &#39;always&#39;, &#39;default&#39;, &#39;never&#39;, &#39;origin-when-crossorigin&#39;, &#39;no-referrer&#39;, &#39;no-referrer-when-downgrade&#39;, &#39;origin&#39;, &#39;origin-when-cross-origin&#39;, &#39;same-origin&#39;, &#39;strict-origin&#39;, &#39;strict-origin-when-cross-origin&#39;, or &#39;unsafe-url&#39;. The referrer policy has been left unchanged.
  CONSOLE ERROR: Failed to set referrer policy: The value &#39;&#39; is not one of &#39;always&#39;, &#39;default&#39;, &#39;never&#39;, &#39;origin-when-crossorigin&#39;, &#39;no-referrer&#39;, &#39;no-referrer-when-downgrade&#39;, &#39;origin&#39;, &#39;origin-when-cross-origin&#39;, &#39;same-origin&#39;, &#39;strict-origin&#39;, &#39;strict-origin-when-cross-origin&#39;, or &#39;unsafe-url&#39;. The referrer policy has been left unchanged.
  CONSOLE ERROR: Failed to set referrer policy: The value &#39;&#39; is not one of &#39;always&#39;, &#39;default&#39;, &#39;never&#39;, &#39;origin-when-crossorigin&#39;, &#39;no-referrer&#39;, &#39;no-referrer-when-downgrade&#39;, &#39;origin&#39;, &#39;origin-when-cross-origin&#39;, &#39;same-origin&#39;, &#39;strict-origin&#39;, &#39;strict-origin-when-cross-origin&#39;, or &#39;unsafe-url&#39;. The referrer policy has been left unchanged.</pre>

  </details>
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-complexity.html`: **unsteady** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT (alone: PASS)). About as unsteady with the feature on and off: 100 of 100 runs with the feature on, 98 of 100 with it off. Not yet compared with plain Chromium, so it still counts. Checked December 26, 2026. One test at a time: 0 of 25 failed with the feature on, 0 of 25 with it off.
- `external/wpt/html/dom/elements/global-attributes/dir-auto-form-associated.window.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [4024:57176:1226/141009.732:FATAL:third_party\blink\renderer\core\dom\text_diff_range.cc:18] DCHECK failed: StringView(old_text, 0, offset) == StringView(new_text, 0, offset) (&quot;&quot; vs. &lt;null&gt;). &quot;\u05D0&quot; =&gt; &lt;null&gt;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6753297ca+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff67534e96b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff67555c093+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff67555bb86+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6755bceec+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6755bbd78+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::TextDiffRange::CheckValid [0x7ff686c53320+6e0]
  STDERR: 	content_shell!blink::CharacterData::SetDataAndUpdate [0x7ff67fb0f4d0+270]
  STDERR: 	content_shell!blink::CharacterData::setData [0x7ff67fb0f16a+1fa]</pre>

  </details>
- `external/wpt/html/dom/elements/global-attributes/title-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-pagehide-dynamic-markup-insertion.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-invokes-pagehide-with-end.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-invokes-pagehide-without-end.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `wpt_internal/json-templates/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>327 passed</summary>

- `external/wpt/html/dom/elements/global-attributes/lang-attribute-shadow.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-07.html`
- `external/wpt/html/dom/elements/global-attributes/custom-attrs.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-set.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-006.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-42.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-007.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-textarea-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-29.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-009.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-31.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-37.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-41.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-01.html`
- `external/wpt/html/dom/elements/global-attributes/style-01.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-dataChange.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-08.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-001.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-09.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute-document-element-replacement.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-008.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/mapped-attribute-adopt-001.html`
- `external/wpt/html/dom/elements/global-attributes/translate-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-16.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-14.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-div-append-child.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-05.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-textarea-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-40.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-33.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-004.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-009.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-02.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-12.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-13.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-18.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-script-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-11.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir_auto-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-bdi-script.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/data_unicode_attr.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-24.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/cdata-dir_auto.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-39.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-06.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-enumeration.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-011.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-19.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-get-invalid-names.html`
- `external/wpt/html/dom/elements/global-attributes/document-dir.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-textContent.html`
- `external/wpt/html/dom/elements/global-attributes/id-name.html`
- `external/wpt/html/dom/elements/global-attributes/lang-xmllang-01.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-style-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-010.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-changes.window.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-008.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir_auto-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-21.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-03.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-prototype.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-36.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-32.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-28.html`
- `external/wpt/html/dom/elements/global-attributes/dir-slots-directionality.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-010.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-38.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-17.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-bdi-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-15.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-23.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-delete.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-011.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/translate-inherit-no-parent-element.html`
- `external/wpt/html/dom/elements/global-attributes/classlist-nonstring.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-style-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-002.html`
- `external/wpt/html/dom/elements/global-attributes/dataset.html`
- `external/wpt/html/dom/elements/global-attributes/dir-not-changed-text-input-typing.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-isolate.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-35.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-26.html`
- `external/wpt/html/dom/elements/global-attributes/translate-non-html-translation-mode.html`
- `external/wpt/html/dom/elements/global-attributes/lang-xyzzy.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-10.html`
- `external/wpt/html/dom/elements/global-attributes/dir-assorted.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-22.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-30.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-005.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-20.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-25.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-replace.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-007.html`
- `external/wpt/html/dom/elements/global-attributes/id-name-specialcase.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-003.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-script-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-34.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-binding.window.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-get.html`
- `external/wpt/html/dom/elements/global-attributes/id-attribute.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-04.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-27.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-012.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-bdi-R.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-invalid.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-append-to-head.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-end-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/chained-streaming-templates-with-custom-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-insert-adjacent-html.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-duplicate-scope-and-mutations.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-namespace-customized-builtin.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-script-removes-markers-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-document-write-null-in-marker-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-foster-parenting-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-script-removes-target-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-unclosed-at-eof-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-nested-same-name-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-only-html-001.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-body-scope.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-prepend-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-supersedes-invalid-shadowrootmode.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadow-nested.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-case-sensitive-dom-inserted.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadow.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-superseded-by-shadowrootmode.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-marker-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-empty-hash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-foster-parenting.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-empty.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-sanitizer-config.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-script-eval.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-parsing-only.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-script-children.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-marker-malformed-attributes.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-append-with-template-for.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-scripting-nested.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-namespace.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadowrootmode-not-attached.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-adopt-node.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-multiple.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-style.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-malformed-marker.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-adoption-agency-moved-target.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-prepend-text.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-replace-children-with-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-append-text-and-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-title.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-start-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-innerHTML-outside.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-append-has-invalidation.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-mutation-records.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-style-in-head.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-append-positional-pseudo-class-invalidation.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-unclosed-content.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-sanitization.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-head-scope.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-cross-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-replace.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-gradual-append.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-innerHTML-within.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-cross-document-pagehide-parser-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-innerHTML-ambiguous.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-eof.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-cross-document-dynamic-markup-insertion.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-nested-patch.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-replace-children-with-text.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-case-sensitive.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-multiple-cases.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-navigateerror-dynamic-markup-insertion.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-reverse.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-append-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-scoped-custom-element-registry.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-html-setters.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadow-root.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-script-replace.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-construction-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-table-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-parsing-xhtml-documents/node-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-parsing-xhtml-documents/template-child-nodes.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-parsing-xhtml-documents/tag-name.xhtml`
- `external/wpt/html/semantics/scripting-1/the-template-element/reflect-html-for.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-serializing-xhtml-documents/outerhtml.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-css-user-agent-style-sheet/css-user-agent-style-sheet-test-002.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-css-user-agent-style-sheet/css-user-agent-style-sheet-test-001.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-css-user-agent-style-sheet/css-user-agent-style-sheet-test-003.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-steps-to-clone-a-node/templates-copy-document-owner.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-steps-to-clone-a-node/template-clone-children.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents-owner-test-002.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents-owner-document-type.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents-owner-test-001.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/innerhtml-on-templates/innerhtml.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/serializing-html-templates/outerhtml.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-descendant-body.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-set-inner-html-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-move-to-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-as-a-descendant.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-node-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-descendant-frameset.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-construction-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/node-document-changes.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-hierarcy.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-descendant-head.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/content-attribute.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-element-clone-into-inactive-document-crash.html`
- `external/wpt/custom-elements/reactions/Node.html`
- `external/wpt/custom-elements/reactions/AriaMixin-element-attributes.html`
- `external/wpt/custom-elements/reactions/ChildNode.html`
- `external/wpt/custom-elements/reactions/NamedNodeMap.html`
- `external/wpt/custom-elements/reactions/HTMLOptionElement.html`
- `external/wpt/custom-elements/reactions/ElementContentEditable.html`
- `external/wpt/custom-elements/reactions/Range.html`
- `external/wpt/custom-elements/reactions/HTMLTableRowElement.html`
- `external/wpt/custom-elements/reactions/HTMLTitleElement.html`
- `external/wpt/custom-elements/reactions/Animation.html`
- `external/wpt/custom-elements/reactions/HTMLAnchorElement.html`
- `external/wpt/custom-elements/reactions/Attr.html`
- `external/wpt/custom-elements/reactions/HTMLTableElement.html`
- `external/wpt/custom-elements/reactions/with-exceptions.html`
- `external/wpt/custom-elements/reactions/HTMLSelectElement.html`
- `external/wpt/custom-elements/reactions/HTMLElement.html`
- `external/wpt/custom-elements/reactions/DOMStringMap.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLBaseElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLImageElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLMetaElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLMediaElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLInputElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLSlotElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLFieldSetElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLModElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLLabelElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLAreaElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLCanvasElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLButtonElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLProgressElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLStyleElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLSourceElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLTableCellElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLDataElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLOptGroupElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLMeterElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLOListElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLEmbedElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLTimeElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLLIElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLMapElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLDetailsElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLTableColElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLParamElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLQuoteElement.html`
- `external/wpt/custom-elements/reactions/Selection.html`
- `external/wpt/custom-elements/reactions/AriaMixin-string-attributes.html`
- `external/wpt/custom-elements/reactions/ShadowRoot.html`
- `external/wpt/custom-elements/reactions/Document.html`
- `external/wpt/custom-elements/reactions/HTMLOptionsCollection.html`
- `external/wpt/custom-elements/reactions/CSSStyleDeclaration.html`
- `external/wpt/custom-elements/reactions/DOMTokenList.html`
- `external/wpt/custom-elements/reactions/Element.html`
- `external/wpt/custom-elements/reactions/HTMLOutputElement.html`
- `external/wpt/custom-elements/reactions/ParentNode.html`
- `external/wpt/custom-elements/reactions/AriaMixin-string-attributes.tentative.html`
- `external/wpt/custom-elements/reactions/HTMLTableSectionElement.html`
- `wpt_internal/json-templates/edge-cases.html`
- `wpt_internal/json-templates/data-and-reload.html`
- `wpt_internal/json-templates/idl-details.html`
- `wpt_internal/json-templates/idl.html`
- `wpt_internal/json-templates/loading.html`
- `wpt_internal/json-templates/request.https.html`
- `wpt_internal/json-templates/binding-values.html`
- `wpt_internal/json-templates/when-to-render.html`
- `wpt_internal/json-templates/csp-headers.html`
- `wpt_internal/json-templates/template-for.html`
- `wpt_internal/json-templates/in-flight.https.html`
- `wpt_internal/json-templates/shadow-and-documents.html`
- `wpt_internal/json-templates/binding.html`
- `wpt_internal/json-templates/accessibility.html`
- `wpt_internal/json-templates/interactions.html`
- `wpt_internal/json-templates/rendering.html`
- `wpt_internal/json-templates/csp-policies.html`
- `wpt_internal/json-templates/csp.html`
- `wpt_internal/json-templates/loading-details.html`
- `fast/events/tabindex-focus-chain.html`
- `fast/events/window-open-after-keypress.html`

</details>

## Regressions

**Passed**: All 310 tests ran as expected.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-26 22:29 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

314 tests: 309 passed, 4 skipped, 1 expected failure.

### Didn't pass or didn't run

- `external/wpt/html/dom/elements/global-attributes/dir-auto-form-associated.window.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [27640:38544:1226/135559.816:FATAL:third_party\blink\renderer\core\dom\text_diff_range.cc:18] DCHECK failed: StringView(old_text, 0, offset) == StringView(new_text, 0, offset) (&quot;&quot; vs. &lt;null&gt;). &quot;\u05D0&quot; =&gt; &lt;null&gt;
  STDERR: 	base!base::debug::CollectStackTrace [0x7fff3fb36195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fff3fb10e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fff3f96eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fff3f96ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7fff3f93956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7fff3f938bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::TextDiffRange::CheckValid [0x7ffee186af4f+19f]
  STDERR: 	blink_core!blink::CharacterData::SetDataAndUpdate [0x7ffee160db17+f7]
  STDERR: 	blink_core!blink::CharacterData::setData [0x7ffee160d9cf+9f]
  STDERR: 	blink_core!blink::BaseButtonInputType::ValueAttributeChanged [0x7ffee21b3b2d+6d]
  STDERR: 	blink_core!blink::HTMLInputElement::ParseAttribute [0x7ffee4291894+994]
  STDERR: 	blink_core!blink::Element::AttributeChanged [0x7ffee41fd70b+3b]</pre>

  </details>
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-invokes-pagehide-with-end.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-pagehide-dynamic-markup-insertion.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-invokes-pagehide-without-end.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/dom/elements/global-attributes/title-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>309 passed</summary>

- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-unclosed-at-eof-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-document-write-null-in-marker-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-script-removes-target-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-nested-same-name-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-script-removes-markers-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-foster-parenting-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-replace-children-with-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-complexity.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-adopt-node.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-innerHTML-ambiguous.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-unclosed-content.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-scoped-custom-element-registry.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadowrootmode-not-attached.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-innerHTML-outside.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-namespace.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-empty.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-cross-document-pagehide-parser-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/chained-streaming-templates-with-custom-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-prepend-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-malformed-marker.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-mutation-records.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-append-positional-pseudo-class-invalidation.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-append-to-head.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-replace.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-append-has-invalidation.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-multiple-cases.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-end-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-sanitization.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-marker-malformed-attributes.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-superseded-by-shadowrootmode.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadow-root.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-namespace-customized-builtin.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-script-eval.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-cross-document-dynamic-markup-insertion.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-parsing-only.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-append-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-case-sensitive.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-title.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-start-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-navigateerror-dynamic-markup-insertion.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-append-text-and-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-script-replace.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-cross-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-case-sensitive-dom-inserted.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-append-with-template-for.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-body-scope.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-adoption-agency-moved-target.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-script-children.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-style.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-only-html-001.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-multiple.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-eof.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-scripting-nested.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-style-in-head.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-nested-patch.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-invalid.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-replace-children-with-text.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-marker-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-supersedes-invalid-shadowrootmode.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-duplicate-scope-and-mutations.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadow-nested.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-innerHTML-within.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-html-setters.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-gradual-append.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-head-scope.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-reverse.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-sanitizer-config.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-prepend-text.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadow.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-empty-hash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-insert-adjacent-html.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-foster-parenting.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/reflect-html-for.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-table-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-construction-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-steps-to-clone-a-node/templates-copy-document-owner.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-steps-to-clone-a-node/template-clone-children.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents-owner-test-002.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents-owner-document-type.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents-owner-test-001.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/serializing-html-templates/outerhtml.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/innerhtml-on-templates/innerhtml.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-serializing-xhtml-documents/outerhtml.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-parsing-xhtml-documents/template-child-nodes.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-parsing-xhtml-documents/node-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-parsing-xhtml-documents/tag-name.xhtml`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/node-document-changes.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/content-attribute.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-descendant-frameset.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-set-inner-html-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-descendant-body.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-hierarcy.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-construction-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-element-clone-into-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-move-to-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-descendant-head.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-as-a-descendant.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-node-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-css-user-agent-style-sheet/css-user-agent-style-sheet-test-002.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-css-user-agent-style-sheet/css-user-agent-style-sheet-test-003.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-css-user-agent-style-sheet/css-user-agent-style-sheet-test-001.html`
- `external/wpt/html/dom/elements/global-attributes/translate-non-html-translation-mode.html`
- `external/wpt/html/dom/elements/global-attributes/translate-inherit-no-parent-element.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-11.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-008.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-05.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-04.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-31.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-13.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-35.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/lang-xyzzy.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-33.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-36.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-get-invalid-names.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-textarea-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-003.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-19.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-script-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-30.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-03.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-15.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-17.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-25.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-001.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-02.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-bdi-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-004.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-007.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/cdata-dir_auto.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute-document-element-replacement.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/translate-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-07.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-get.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-39.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-011.html`
- `external/wpt/html/dom/elements/global-attributes/document-dir.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-replace.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-22.html`
- `external/wpt/html/dom/elements/global-attributes/dir-slots-directionality.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-14.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir_auto-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-not-changed-text-input-typing.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-42.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-18.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-12.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-set.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-textarea-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-38.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-style-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-20.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-006.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-08.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-23.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-L.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-enumeration.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-007.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-bdi-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute-shadow.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-29.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-style-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir_auto-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-011.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/mapped-attribute-adopt-001.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-dataChange.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-010.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-41.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-34.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-binding.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-script-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-10.html`
- `external/wpt/html/dom/elements/global-attributes/custom-attrs.html`
- `external/wpt/html/dom/elements/global-attributes/data_unicode_attr.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-28.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-27.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-R.html`
- `external/wpt/html/dom/elements/global-attributes/style-01.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-40.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-09.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-textContent.html`
- `external/wpt/html/dom/elements/global-attributes/dir-assorted.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir-L.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute.window.html`
- `external/wpt/html/dom/elements/global-attributes/id-name.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-010.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-32.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-005.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-16.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/id-attribute.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-div-append-child.html`
- `external/wpt/html/dom/elements/global-attributes/dataset.html`
- `external/wpt/html/dom/elements/global-attributes/dir-bdi-script.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-008.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-009.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-26.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-24.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-009.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-21.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-changes.window.html`
- `external/wpt/html/dom/elements/global-attributes/id-name-specialcase.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-37.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-012.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-isolate.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-01.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-002.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-prototype.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-06.html`
- `external/wpt/html/dom/elements/global-attributes/classlist-nonstring.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-delete.html`
- `external/wpt/html/dom/elements/global-attributes/lang-xmllang-01.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir-R.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLMetaElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLInputElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLTableCellElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLTimeElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLParamElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLOListElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLMediaElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLFieldSetElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLAreaElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLTableColElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLLIElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLImageElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLModElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLEmbedElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLLabelElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLMeterElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLButtonElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLCanvasElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLOptGroupElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLQuoteElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLDetailsElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLSlotElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLBaseElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLStyleElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLMapElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLDataElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLSourceElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLProgressElement.html`
- `external/wpt/custom-elements/reactions/HTMLElement.html`
- `external/wpt/custom-elements/reactions/AriaMixin-element-attributes.html`
- `external/wpt/custom-elements/reactions/HTMLOutputElement.html`
- `external/wpt/custom-elements/reactions/ShadowRoot.html`
- `external/wpt/custom-elements/reactions/HTMLTableSectionElement.html`
- `external/wpt/custom-elements/reactions/DOMTokenList.html`
- `external/wpt/custom-elements/reactions/HTMLTableRowElement.html`
- `external/wpt/custom-elements/reactions/NamedNodeMap.html`
- `external/wpt/custom-elements/reactions/AriaMixin-string-attributes.tentative.html`
- `external/wpt/custom-elements/reactions/Attr.html`
- `external/wpt/custom-elements/reactions/with-exceptions.html`
- `external/wpt/custom-elements/reactions/ElementContentEditable.html`
- `external/wpt/custom-elements/reactions/DOMStringMap.html`
- `external/wpt/custom-elements/reactions/HTMLOptionElement.html`
- `external/wpt/custom-elements/reactions/HTMLOptionsCollection.html`
- `external/wpt/custom-elements/reactions/Range.html`
- `external/wpt/custom-elements/reactions/HTMLTitleElement.html`
- `external/wpt/custom-elements/reactions/Selection.html`
- `external/wpt/custom-elements/reactions/CSSStyleDeclaration.html`
- `external/wpt/custom-elements/reactions/Document.html`
- `external/wpt/custom-elements/reactions/ParentNode.html`
- `external/wpt/custom-elements/reactions/HTMLTableElement.html`
- `external/wpt/custom-elements/reactions/ChildNode.html`
- `external/wpt/custom-elements/reactions/HTMLSelectElement.html`
- `external/wpt/custom-elements/reactions/HTMLAnchorElement.html`
- `external/wpt/custom-elements/reactions/Element.html`
- `external/wpt/custom-elements/reactions/AriaMixin-string-attributes.html`
- `external/wpt/custom-elements/reactions/Animation.html`
- `external/wpt/custom-elements/reactions/Node.html`
- `fast/events/tabindex-focus-chain.html`
- `fast/events/window-open-after-keypress.html`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- Independent review of the engine code, 2026-12-25: ok.
- Checked whether JSON data can reach script.
- Script elements take no data.
- Event handlers, srcdoc, nonce, is, http-equiv and javascript: URLs are refused.
- SVG animation and base elements take no attributes, and other attributes are set only if the template's author listed them.
- Loading follows connect-src, CORS and the page's nonce policy, and scripts in rendered copies count as parser-inserted for CSP.
- No path from data to script in the page's origin was found.
- One low finding is open: Trusted Types also guards src on embed, and data and codebase on object, which data can set when the author lists them; javascript: URLs are still refused there.

Config: [confirmed flaky tests](https://github.com/arronei/project-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
