# The `scrollsync` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 149/149 proposal tests; web_tests: All 16 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/scrollsync-attribute`.

Ran 2027-01-01 05:57 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

32 tests: 31 passed, 1 skipped.

### Didn't pass or didn't run

- `wpt_internal/scrollsync-attribute/manual/user-scrolling-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>31 passed</summary>

- `scrollsync-attribute/tests/accessibility.html` (2/2 subtests)
- `scrollsync-attribute/tests/axis.html` (16/16 subtests)
- `scrollsync-attribute/tests/example-minimap.html` (1/1 subtests)
- `scrollsync-attribute/tests/examples.html` (4/4 subtests)
- `scrollsync-attribute/tests/groups.html` (25/25 subtests)
- `scrollsync-attribute/tests/idl.html` (29/29 subtests)
- `scrollsync-attribute/tests/iframe.html` (10/10 subtests)
- `scrollsync-attribute/tests/joining.html` (17/17 subtests)
- `scrollsync-attribute/tests/mode.html` (8/8 subtests)
- `scrollsync-attribute/tests/sync.html` (22/22 subtests)
- `scrollsync-attribute/tests/triggers.html` (7/7 subtests)
- `scrollsync-attribute/tests/viewport-body.html` (1/1 subtests)
- `scrollsync-attribute/tests/viewport-joining.html` (1/1 subtests)
- `scrollsync-attribute/tests/viewport-writing-mode.html` (1/1 subtests)
- `scrollsync-attribute/tests/viewport.html` (5/5 subtests)
- `wpt_internal/scrollsync-attribute/accessibility.html`
- `wpt_internal/scrollsync-attribute/examples.html`
- `wpt_internal/scrollsync-attribute/axis.html`
- `wpt_internal/scrollsync-attribute/edge-cases.html`
- `wpt_internal/scrollsync-attribute/iframe.html`
- `wpt_internal/scrollsync-attribute/groups.html`
- `wpt_internal/scrollsync-attribute/viewport.html`
- `wpt_internal/scrollsync-attribute/sync.html`
- `wpt_internal/scrollsync-attribute/viewport-joining.html`
- `wpt_internal/scrollsync-attribute/idl.html`
- `wpt_internal/scrollsync-attribute/viewport-writing-mode.html`
- `wpt_internal/scrollsync-attribute/triggers.html`
- `wpt_internal/scrollsync-attribute/example-minimap.html`
- `wpt_internal/scrollsync-attribute/joining.html`
- `wpt_internal/scrollsync-attribute/viewport-body.html`
- `wpt_internal/scrollsync-attribute/mode.html`

</details>

## Memory safety

**Passed**: All 472 tests ran as expected.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2026-12-29 20:20 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

475 tests: 470 passed, 3 skipped, 2 expected failures.

### Didn't pass or didn't run

- `external/wpt/html/dom/elements/global-attributes/dir-auto-form-associated.window.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: FAIL CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [30500:50624:1229/120524.792:FATAL:third_party\blink\renderer\core\dom\text_diff_range.cc:18] DCHECK failed: StringView(old_text, 0, offset) == StringView(new_text, 0, offset) (&quot;&quot; vs. &lt;null&gt;). &quot;\u05D0&quot; =&gt; &lt;null&gt;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff79ed06f3a+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff79ed2c0db+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff79ef39803+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff79ef392f6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff79ef9a65c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff79ef994e8+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::TextDiffRange::CheckValid [0x7ff7b06babd0+6e0]
  STDERR: 	content_shell!blink::CharacterData::SetDataAndUpdate [0x7ff7a9515800+270]
  STDERR: 	content_shell!blink::CharacterData::setData [0x7ff7a951549a+1fa]</pre>

  </details>
- `external/wpt/css/cssom-view/scrollIntoView-fixed.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] [Box B] scrollIntoView from unscrollable position:fixed in iframe
    assert_approx_equals: must scroll outer window [scrollX] expected 100 +/- 20 but got 0
  [FAIL] [Box D] scrollIntoView from scrollable position:fixed in iframe
    assert_approx_equals: must scroll outer window [scrollX] expected 740 +/- 20 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/elements/global-attributes/title-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/cssom-view/scroll-behavior-smooth-navigation.html`: **skipped**. Chromium's TestExpectations skips it (`crbug.com/1289222 external/wpt/css/cssom-view/scroll-behavior-smooth-navigation.html [ Skip Timeout ]`)
- `wpt_internal/scrollsync-attribute/manual/user-scrolling-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>470 passed</summary>

- `external/wpt/html/dom/elements/global-attributes/dir-auto-div-append-child.html`
- `external/wpt/html/dom/elements/global-attributes/dataset.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-16.html`
- `external/wpt/html/dom/elements/global-attributes/classlist-nonstring.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-03.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-01.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-31.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-09.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute-document-element-replacement.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-binding.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-15.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute.window.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-get.html`
- `external/wpt/html/dom/elements/global-attributes/lang-xmllang-01.html`
- `external/wpt/html/dom/elements/global-attributes/lang-xyzzy.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-style-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-32.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-textarea-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-bdi-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-009.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-set.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-002.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir_auto-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-38.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-21.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-008.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-isolate.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-005.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-10.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-textContent.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-26.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-42.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-14.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-011.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-39.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-001.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute-shadow.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-34.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-R.html`
- `external/wpt/html/dom/elements/global-attributes/translate-inherit-no-parent-element.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-009.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-27.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-12.html`
- `external/wpt/html/dom/elements/global-attributes/id-name-specialcase.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-02.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-28.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-37.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-24.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-enumeration.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-04.html`
- `external/wpt/html/dom/elements/global-attributes/id-name.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-004.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-replace.html`
- `external/wpt/html/dom/elements/global-attributes/dir-bdi-script.html`
- `external/wpt/html/dom/elements/global-attributes/document-dir.html`
- `external/wpt/html/dom/elements/global-attributes/custom-attrs.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-11.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-script-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-35.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-bdi-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-05.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-delete.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-get-invalid-names.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-006.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-17.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-003.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-010.html`
- `external/wpt/html/dom/elements/global-attributes/id-attribute.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-08.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/translate-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-29.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/translate-non-html-translation-mode.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-13.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-007.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-R.html`
- `external/wpt/html/dom/elements/global-attributes/cdata-dir_auto.html`
- `external/wpt/html/dom/elements/global-attributes/style-01.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-25.html`
- `external/wpt/html/dom/elements/global-attributes/dir-not-changed-text-input-typing.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-22.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-36.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-012.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir_auto-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-18.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-011.html`
- `external/wpt/html/dom/elements/global-attributes/dir-assorted.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-40.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-style-L.html`
- `external/wpt/html/dom/elements/global-attributes/mapped-attribute-adopt-001.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-textarea-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-008.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-41.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-23.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-dataChange.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-changes.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-06.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-010.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-07.html`
- `external/wpt/html/dom/elements/global-attributes/data_unicode_attr.html`
- `external/wpt/html/dom/elements/global-attributes/dir-slots-directionality.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-007.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-prototype.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-33.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-20.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-19.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-script-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-30.html`
- `external/wpt/css/cssom-view/image-x-y-zoom.html`
- `external/wpt/css/cssom-view/CaretPosition-001.html`
- `external/wpt/css/cssom-view/pt-to-px-width.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-content-visibility-hidden.html`
- `external/wpt/css/cssom-view/MediaQueryList-addListener-removeListener.html`
- `external/wpt/css/cssom-view/htmlelement-offset-width-001.html`
- `external/wpt/css/cssom-view/offsetTopLeft-border-box.html`
- `external/wpt/css/cssom-view/getClientRects-inline-atomic-child.html`
- `external/wpt/css/cssom-view/getClientRects-br-vlr-ltr.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-contain-layout.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-scroll.html`
- `external/wpt/css/cssom-view/scrollIntoView-svg-container.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-vrl-rtl.html`
- `external/wpt/css/cssom-view/scrollIntoView-fixed-outside-of-viewport.html`
- `external/wpt/css/cssom-view/table-with-border-client-width-height.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-nested.html`
- `external/wpt/css/cssom-view/scrollIntoView-iframe-self-insertion-crash.html`
- `external/wpt/css/cssom-view/offsetTopLeft-inline.html`
- `external/wpt/css/cssom-view/cssom-view-img-attributes-001.html`
- `external/wpt/css/cssom-view/HTMLBody-ScrollArea_quirksmode.html`
- `external/wpt/css/cssom-view/parsing/scroll-behavior-valid.html`
- `external/wpt/css/cssom-view/parsing/scroll-behavior-computed.html`
- `external/wpt/css/cssom-view/parsing/scroll-behavior-invalid.html`
- `external/wpt/css/cssom-view/scroll-behavior-main-frame-root.html`
- `external/wpt/css/cssom-view/window-scrollBy-display-change.html`
- `external/wpt/css/cssom-view/elementsFromPoint-simple.html`
- `external/wpt/css/cssom-view/scrollTo-zoom.html`
- `external/wpt/css/cssom-view/scroll-zoom.html`
- `external/wpt/css/cssom-view/window-scroll-promises.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-lifecycle.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-transforms.html`
- `external/wpt/css/cssom-view/scrollIntoView-multiple.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-shadow-dom.html`
- `external/wpt/css/cssom-view/add-background-attachment-fixed-during-smooth-scroll.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-htb-ltr.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-element-types.html`
- `external/wpt/css/cssom-view/resizeTo-negative.html`
- `external/wpt/css/cssom-view/client-props-root.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-svg.html`
- `external/wpt/css/cssom-view/DOMRectList.html`
- `external/wpt/css/cssom-view/scrollLeftTop.html`
- `external/wpt/css/cssom-view/scroll-back-to-initial-position.html`
- `external/wpt/css/cssom-view/scroll-offsets-fractional-zoom.html`
- `external/wpt/css/cssom-view/getClientRects-inline-inline-child.html`
- `external/wpt/css/cssom-view/scroll-behavior-subframe-root.html`
- `external/wpt/css/cssom-view/MediaQueryList-change-event-matches-value.html`
- `external/wpt/css/cssom-view/elementFromPoint-subpixel.html`
- `external/wpt/css/cssom-view/visual-scrollIntoView-002.html`
- `external/wpt/css/cssom-view/client-props-input.html`
- `external/wpt/css/cssom-view/offsetTopLeft-table-caption.html`
- `external/wpt/css/cssom-view/table-offset-props.html`
- `external/wpt/css/cssom-view/Screen-pixelDepth-Screen-colorDepth001.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-cross-origin-path.https.html`
- `external/wpt/css/cssom-view/getClientRects-br-htb-ltr.html`
- `external/wpt/css/cssom-view/scrollIntoView-should-treat-slot-as-scroll-container.html`
- `external/wpt/css/cssom-view/scrollIntoView-sideways-lr-writing-mode-and-rtl-direction.html`
- `external/wpt/css/cssom-view/scrollintoview-zero-height-item.html`
- `external/wpt/css/cssom-view/scrollIntoView-scrollMargin.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-text.html`
- `external/wpt/css/cssom-view/MediaQueryList-extends-EventTarget-interop.html`
- `external/wpt/css/cssom-view/historical.html`
- `external/wpt/css/cssom-view/scrollIntoView-horizontal-tb-writing-mode-and-rtl-direction.html`
- `external/wpt/css/cssom-view/elementsFromPoint-invalid-cases.html`
- `external/wpt/css/cssom-view/scrollintoview.html`
- `external/wpt/css/cssom-view/scrollIntoView-smooth.html`
- `external/wpt/css/cssom-view/scrollIntoView-svg-shape.html`
- `external/wpt/css/cssom-view/scroll-behavior-smooth-after-hiding-iframe.html`
- `external/wpt/css/cssom-view/cssom-getBoundingClientRect-vertical-rl.html`
- `external/wpt/css/cssom-view/offsetTopLeft-inline-offsetParent.html`
- `external/wpt/css/cssom-view/scroll-behavior-scrollintoview-nested.html`
- `external/wpt/css/cssom-view/GetBoundingRect.html`
- `external/wpt/css/cssom-view/scrollIntoView-nearest-visible-element.html`
- `external/wpt/css/cssom-view/resize-event-on-initial-layout-001.html`
- `external/wpt/css/cssom-view/scrollIntoView-scrollPadding.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-negative-margin-001.html`
- `external/wpt/css/cssom-view/client-props-inline-list-item.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-zoom.html`
- `external/wpt/css/cssom-view/offsetTopLeft-empty-inline-offset.html`
- `external/wpt/css/cssom-view/matchMedia-display-none-iframe.html`
- `external/wpt/css/cssom-view/elementScroll-002.html`
- `external/wpt/css/cssom-view/smooth-scrollIntoView-with-unrelated-gesture-scroll.html`
- `external/wpt/css/cssom-view/visual-scrollIntoView-001.html`
- `external/wpt/css/cssom-view/offsetParent-body-and-html.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-self-painting.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-negative-margin-002.html`
- `external/wpt/css/cssom-view/scrollIntoView-vertical-lr-writing-mode-and-rtl-direction.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-vlr-ltr.html`
- `external/wpt/css/cssom-view/dom-element-scroll.html`
- `external/wpt/css/cssom-view/screenLeftTop.html`
- `external/wpt/css/cssom-view/scroll-clamp-after-transform-shrinks-overflow.html`
- `external/wpt/css/cssom-view/scrollIntoView-stuck.tentative.html`
- `external/wpt/css/cssom-view/scroll-overflow-clip-quirks-002.html`
- `external/wpt/css/cssom-view/position-sticky-root-scroller-with-scroll-behavior.html`
- `external/wpt/css/cssom-view/getClientRects-br-vrl-ltr.html`
- `external/wpt/css/cssom-view/scrollIntoView-inline-image.html`
- `external/wpt/css/cssom-view/scroll-behavior-main-frame-window.html`
- `external/wpt/css/cssom-view/screen-detached-frame.html`
- `external/wpt/css/cssom-view/scrollingElement-quirks-dynamic-002.html`
- `external/wpt/css/cssom-view/element-scroll-promise-interruption.html`
- `external/wpt/css/cssom-view/scrollIntoView-nearest-oversized-element.html`
- `external/wpt/css/cssom-view/elementsFromPoint-svg-text.html`
- `external/wpt/css/cssom-view/scrollParent.html`
- `external/wpt/css/cssom-view/scrollingElement.html`
- `external/wpt/css/cssom-view/element-scroll-arguments.html`
- `external/wpt/css/cssom-view/elementsFromPoint.html`
- `external/wpt/css/cssom-view/scrollintoview-containingblock-chain.html`
- `external/wpt/css/cssom-view/element-scroll-promises.html`
- `external/wpt/css/cssom-view/scrollIntoView-horizontal-partially-visible.html`
- `external/wpt/css/cssom-view/resize-event-on-initial-layout-002.html`
- `external/wpt/css/cssom-view/scrollIntoView-sideways-rl-writing-mode.html`
- `external/wpt/css/cssom-view/scroll-target-into-view-fragment-in-same-origin-subframe.html`
- `external/wpt/css/cssom-view/elementFromPoint-negative-z-index-inline.html`
- `external/wpt/css/cssom-view/long_scroll_composited.html`
- `external/wpt/css/cssom-view/elementFromPosition.html`
- `external/wpt/css/cssom-view/scrollLeft-of-scroller-with-wider-scrollbar.html`
- `external/wpt/css/cssom-view/elementFromPoint-parameters.html`
- `external/wpt/css/cssom-view/elementFromPoint-ellipsis-in-inline-box.html`
- `external/wpt/css/cssom-view/elementsFromPoint-svg.html`
- `external/wpt/css/cssom-view/scroll-behavior-smooth.html`
- `external/wpt/css/cssom-view/matchMedia.html`
- `external/wpt/css/cssom-view/ttwf-js-cssomview-getclientrects-length.html`
- `external/wpt/css/cssom-view/elementFromPoint-visibility-hidden-resizer.html`
- `external/wpt/css/cssom-view/client-props-zoom.html`
- `external/wpt/css/cssom-view/elementFromPoint-ua-shadowroot-crash.html`
- `external/wpt/css/cssom-view/getClientRects-br-htb-rtl.html`
- `external/wpt/css/cssom-view/cssom-getClientRects-002.html`
- `external/wpt/css/cssom-view/mouseEvent-offsetXY-svg.html`
- `external/wpt/css/cssom-view/scroll-position-root-child-ib-split-insertion.html`
- `external/wpt/css/cssom-view/table-scroll-props.html`
- `external/wpt/css/cssom-view/scrollIntoView-root-overflow-clip.html`
- `external/wpt/css/cssom-view/scroll-width-with-over-constrained-block-in-inline.html`
- `external/wpt/css/cssom-view/interrupt-hidden-smooth-scroll.html`
- `external/wpt/css/cssom-view/scrollIntoView-iframes.html`
- `external/wpt/css/cssom-view/table-client-props.html`
- `external/wpt/css/cssom-view/scroll-behavior-subframe-window.html`
- `external/wpt/css/cssom-view/scrollWidthHeightWhenNotScrollable.xht`
- `external/wpt/css/cssom-view/window-screen-width-immutable.html`
- `external/wpt/css/cssom-view/MediaQueryList-extends-EventTarget.html`
- `external/wpt/css/cssom-view/scrollParent-quirks-mode.html`
- `external/wpt/css/cssom-view/outer-svg.html`
- `external/wpt/css/cssom-view/scroll-behavior-default-css.html`
- `external/wpt/css/cssom-view/scrollIntoView-container.html`
- `external/wpt/css/cssom-view/scrollIntoView-shadow.html`
- `external/wpt/css/cssom-view/getClientRects-br-vlr-rtl.html`
- `external/wpt/css/cssom-view/range-bounding-client-rect-with-display-contents.html`
- `external/wpt/css/cssom-view/offsetTop-offsetLeft-with-zoom.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-convertPointFromNode.html`
- `external/wpt/css/cssom-view/getClientRects-inline-with-block-child.html`
- `external/wpt/css/cssom-view/Element-currentCSSZoom.html`
- `external/wpt/css/cssom-view/scrollIntoView-sideways-lr-writing-mode.html`
- `external/wpt/css/cssom-view/devicePixelRatio-undisplayed-iframe.tentative.html`
- `external/wpt/css/cssom-view/window-screen-height-immutable.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-convertQuadFromNode.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-flex-column-padding-001.html`
- `external/wpt/css/cssom-view/scrollIntoView-multiple-nested.html`
- `external/wpt/css/cssom-view/offsetTopLeft-trailing-space-inline.html`
- `external/wpt/css/cssom-view/client-scroll-props-input.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-same-origin-iframe.html`
- `external/wpt/css/cssom-view/scrollingElement-quirks-dynamic-001.html`
- `external/wpt/css/cssom-view/scrolling-no-browsing-context.html`
- `external/wpt/css/cssom-view/detached-element-geometry.window.html`
- `external/wpt/css/cssom-view/MediaQueryListEvent.html`
- `external/wpt/css/cssom-view/cssom-getBoxQuads-001.html`
- `external/wpt/css/cssom-view/scrollTop-display-change.html`
- `external/wpt/css/cssom-view/cssom-getClientRects.html`
- `external/wpt/css/cssom-view/scrollIntoView-scrolling-container.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-not-scrollable-fractional-zoom.html`
- `external/wpt/css/cssom-view/cssom-getBoundingClientRect-003.html`
- `external/wpt/css/cssom-view/focused-text-field-resize-does-not-scroll-viewport.html`
- `external/wpt/css/cssom-view/smooth-scroll-nonstop.html`
- `external/wpt/css/cssom-view/subpixel-sizes-and-offsets.tentative.html`
- `external/wpt/css/cssom-view/offsetTopLeftInScrollableParent.html`
- `external/wpt/css/cssom-view/scrollIntoView-nested-scroller-partially-clipped-target.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-document-domain.html`
- `external/wpt/css/cssom-view/scroll-behavior-element.html`
- `external/wpt/css/cssom-view/element-scroll-promise-after-removal.html`
- `external/wpt/css/cssom-view/elementFromPoint-003.html`
- `external/wpt/css/cssom-view/elementFromPoint-002.html`
- `external/wpt/css/cssom-view/offsetTopLeft-leading-space-inline.html`
- `external/wpt/css/cssom-view/scrollIntoView-align-scrollport-covering-child.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-vlr-rtl.html`
- `external/wpt/css/cssom-view/elementsFromPoint-table.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-overflow-visible-negative-margins.html`
- `external/wpt/css/cssom-view/table-border-collapse-client-width-height.html`
- `external/wpt/css/cssom-view/window-screen-width.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-fragmentation.html`
- `external/wpt/css/cssom-view/scroll-behavior-smooth-positions.html`
- `external/wpt/css/cssom-view/range-bounding-client-rect-with-shadow-dom.html`
- `external/wpt/css/cssom-view/window-scroll-arguments.html`
- `external/wpt/css/cssom-view/table-border-separate-client-width-height.html`
- `external/wpt/css/cssom-view/smooth-scrollIntoView-with-smooth-fragment-scroll.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-vrl-ltr.html`
- `external/wpt/css/cssom-view/range-client-rects-surrogate-indexing.html`
- `external/wpt/css/cssom-view/window-scroll-promise-interruption.html`
- `external/wpt/css/cssom-view/cssom-getBoundingClientRect-002.html`
- `external/wpt/css/cssom-view/cssom-getBoundingClientRect-001.html`
- `external/wpt/css/cssom-view/overflow-hidden-smooth-scroll-crash.html`
- `external/wpt/css/cssom-view/MediaQueryList-change-event-after-matches-read.html`
- `external/wpt/css/cssom-view/visual-scrollIntoView-003.html`
- `external/wpt/css/cssom-view/getClientRects-zoom.html`
- `external/wpt/css/cssom-view/user-scroll-interrupts-smooth-scroll.html`
- `external/wpt/css/cssom-view/elementsFromPoint-shadowroot.html`
- `external/wpt/css/cssom-view/elementFromPoint-001.html`
- `external/wpt/css/cssom-view/offsetParent-block-in-inline.html`
- `external/wpt/css/cssom-view/scrollIntoView-then-scrollBy.html`
- `external/wpt/css/cssom-view/range-bounding-client-rect-with-nested-text.html`
- `external/wpt/css/cssom-view/scrollWidthHeight.xht`
- `external/wpt/css/cssom-view/scrollIntoView-vertical-rl-writing-mode.html`
- `external/wpt/css/cssom-view/elementFromPoint-negative-z-index-inline-overflow-clip.html`
- `external/wpt/css/cssom-view/scrollParent-shadow-tree.html`
- `external/wpt/css/cssom-view/MediaQueryList-addListener-handleEvent.html`
- `external/wpt/css/cssom-view/HTMLImageElement-x-and-y-ignore-transforms.html`
- `external/wpt/css/cssom-view/scroll-no-layout-box.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-connected-callback.html`
- `external/wpt/css/cssom-view/elementFromPoint-list-001.html`
- `external/wpt/css/cssom-view/scrollIntoView-horizontal-tb-writing-mode.html`
- `external/wpt/css/cssom-view/offsetTopLeft-empty-inline.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-overflow-visible-margin-collapsing.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-htb-rtl.html`
- `external/wpt/css/cssom-view/window-screen-height.html`
- `external/wpt/css/cssom-view/getClientRects-br-vrl-rtl.html`
- `external/wpt/css/cssom-view/elementFromPoint-float-in-table.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-subpixel-position.tentative.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-empty-inline-002.html`
- `external/wpt/css/cssom-view/negativeMargins.html`
- `external/wpt/css/cssom-view/cssom-getBoxQuads-002.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-child-border-within-padding.tentative.html`
- `external/wpt/css/cssom-view/scrollIntoView-vertical-lr-writing-mode.html`
- `external/wpt/css/cssom-view/elementFromPoint-dynamic-anon-box.html`
- `external/wpt/css/cssom-view/background-change-during-smooth-scroll.html`
- `external/wpt/css/cssom-view/range-bounding-client-rect-rtl-ligature-split.html`
- `external/wpt/css/cssom-view/cssom-view-window-screen-interface.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-shy.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-convertRectFromNode.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-empty-inline.html`
- `external/wpt/css/cssom-view/offsetTop-offsetLeft-nested-offsetParents.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-getBoxQuads-options.html`
- `external/wpt/css/cssom-view/elementFromPoint.html`
- `external/wpt/css/cssom-view/smooth-scroll-in-load-event.html`
- `external/wpt/css/cssom-view/scrollIntoView-scrolling-box-with-large-border.html`
- `external/wpt/css/cssom-view/client-props-root-display-none-crash.html`
- `external/wpt/css/cssom-view/scrollIntoView-sideways-rl-writing-mode-and-rtl-direction.html`
- `external/wpt/css/cssom-view/mouseEvent.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-newline.html`
- `external/wpt/css/cssom-view/getClientRects-inline.html`
- `external/wpt/css/cssom-view/checkVisibility.html`
- `external/wpt/css/cssom-view/elementsFromPoint-iframes.html`
- `external/wpt/css/cssom-view/scroll-overflow-clip-quirks-001.html`
- `external/wpt/css/cssom-view/elementFromPoint-mixed-font-sizes.html`
- `external/wpt/css/cssom-view/elementScroll.html`
- `external/wpt/css/cssom-view/elementFromPoint-float-in-relative.html`
- `external/wpt/css/cssom-view/offsetParent_element_test.html`
- `external/wpt/css/cssom-view/scrollTo-after-focusing-text-field.html`
- `external/wpt/css/cssom-view/offsetParent-fixed.html`
- `external/wpt/css/cssom-view/scrolling-quirks-vs-nonquirks.html`
- `external/wpt/css/cssom-view/inheritance.html`
- `external/wpt/css/cssom-view/idlharness.html`
- `wpt_internal/scrollsync-attribute/viewport-writing-mode.html`
- `wpt_internal/scrollsync-attribute/mode.html`
- `wpt_internal/scrollsync-attribute/example-minimap.html`
- `wpt_internal/scrollsync-attribute/groups.html`
- `wpt_internal/scrollsync-attribute/triggers.html`
- `wpt_internal/scrollsync-attribute/sync.html`
- `wpt_internal/scrollsync-attribute/joining.html`
- `wpt_internal/scrollsync-attribute/examples.html`
- `wpt_internal/scrollsync-attribute/viewport-joining.html`
- `wpt_internal/scrollsync-attribute/iframe.html`
- `wpt_internal/scrollsync-attribute/edge-cases.html`
- `wpt_internal/scrollsync-attribute/accessibility.html`
- `wpt_internal/scrollsync-attribute/idl.html`
- `wpt_internal/scrollsync-attribute/viewport.html`
- `wpt_internal/scrollsync-attribute/viewport-body.html`
- `wpt_internal/scrollsync-attribute/axis.html`
- `fast/scroll-behavior/overflow-scroll-with-local-background-and-text.html`
- `fast/scroll-behavior/overflow-hidden-scroll.html`
- `fast/scroll-behavior/overflow-scroll-scrollLeft.html`
- `fast/scroll-behavior/bordered-container-child-scroll.html`
- `fast/scroll-behavior/subframe-scrollLeft.html`
- `fast/scroll-behavior/scroll-iframe-into-view-twice.html`
- `fast/scroll-behavior/smooth-scroll-overflow-hidden.html`
- `fast/scroll-behavior/main-frame-scroll-in-standards-mode.html`
- `fast/scroll-behavior/subframe-scrollTop.html`
- `fast/scroll-behavior/subframe-element-scroll.html`
- `fast/scroll-behavior/overflow-scroll-scrollTo.html`
- `fast/scroll-behavior/main-frame-element-scrollBy.html`
- `fast/scroll-behavior/subframe-scroll.html`
- `fast/scroll-behavior/scroll-into-view-scrolls-viewport.html`
- `fast/scroll-behavior/main-frame-scrollBy.html`
- `fast/scroll-behavior/overflow-hidden-scrollTop.html`
- `fast/scroll-behavior/main-frame-element-scroll.html`
- `fast/scroll-behavior/overflow-hidden-scrollBy.html`
- `fast/scroll-behavior/middleclick-autoscroll-use-count.html`
- `fast/scroll-behavior/middleclick-autoscroll-nested-elements.html`
- `fast/scroll-behavior/overflow-scroll-animates.html`
- `fast/scroll-behavior/no-erroneous-auto-scroll-pinch-zoom.html`
- `fast/scroll-behavior/subframe-scrollBy.html`
- `fast/scroll-behavior/subframe-element-scrollTo.html`
- `fast/scroll-behavior/overflow-scroll-loses-composited-scrolling.html`
- `fast/scroll-behavior/overflow-hidden-scrollTo.html`
- `fast/scroll-behavior/overscroll-behavior.html`
- `fast/scroll-behavior/main-frame-scrollLeft.html`
- `fast/scroll-behavior/parse-scroll-behavior.html`
- `fast/scroll-behavior/overflow-scroll-root-frame-animates.html`
- `fast/scroll-behavior/subframe-element-scrollBy.html`
- `fast/scroll-behavior/main-frame-scroll.html`
- `fast/scroll-behavior/scroll-padding-page-scrolling.html`
- `fast/scroll-behavior/overflow-hidden-scrollLeft.html`
- `fast/scroll-behavior/scroll-element-without-overflow.html`
- `fast/scroll-behavior/overflow-scroll-scroll.html`
- `fast/scroll-behavior/scroll-into-view-sticky.html`
- `fast/scroll-behavior/overflow-scroll-scrollTop.html`
- `fast/scroll-behavior/main-frame-scrollTop.html`
- `fast/scroll-behavior/main-frame-scroll-in-quirks-mode.html`
- `fast/scroll-behavior/main-frame-element-scrollTo.html`
- `fast/scroll-behavior/main-frame-pinch-scrolls-layout-viewport.html`
- `fast/scroll-behavior/subframe-scrollTo.html`
- `fast/scroll-behavior/overflow-scroll-scrollBy.html`
- `fast/scroll-behavior/main-frame-scrollTo.html`
- `fast/scroll-behavior/smooth-scroll/ongoing-smooth-scroll-anchors.html`
- `fast/scroll-behavior/smooth-scroll/clamp-scroll-offset-if-size-changes-during-animation.html`
- `fast/scroll-behavior/smooth-scroll/keyboard-scroll.html`
- `fast/scroll-behavior/smooth-scroll/track-scroll.html`
- `fast/scroll-behavior/smooth-scroll/scroll-during-selection.html`
- `fast/scroll-behavior/smooth-scroll/ongoing-smooth-scroll-vertical-rl-anchors.html`
- `fast/scroll-behavior/smooth-scroll/mousewheel-scroll.html`

</details>

## Regressions

**Passed**: All 456 tests ran as expected (454 passed, 2 didn't).

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-30 18:37 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), in 3.5 minutes.

458 tests: 454 passed, 2 skipped, 2 expected failures.

### Didn't pass or didn't run

- `external/wpt/html/dom/elements/global-attributes/dir-auto-form-associated.window.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [57036:20532:1230/103423.446:FATAL:third_party\blink\renderer\core\dom\text_diff_range.cc:18] DCHECK failed: StringView(old_text, 0, offset) == StringView(new_text, 0, offset) (&quot;&quot; vs. &lt;null&gt;). &quot;\u05D0&quot; =&gt; &lt;null&gt;
  STDERR: 	base!base::debug::CollectStackTrace [0x7fff37466195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fff37440e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fff3729eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fff3729ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7fff3726956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7fff37268bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::TextDiffRange::CheckValid [0x7ffeda98ff1f+19f]
  STDERR: 	blink_core!blink::CharacterData::SetDataAndUpdate [0x7ffeda7329a7+f7]
  STDERR: 	blink_core!blink::CharacterData::setData [0x7ffeda73285f+9f]
  STDERR: 	blink_core!blink::BaseButtonInputType::ValueAttributeChanged [0x7ffedb2e8a7d+6d]
  STDERR: 	blink_core!blink::HTMLInputElement::ParseAttribute [0x7ffedd4223fe+9be]
  STDERR: 	blink_core!blink::Element::AttributeChanged [0x7ffedd38da2b+3b]</pre>

  </details>
- `external/wpt/css/cssom-view/scrollIntoView-fixed.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS CRASH FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] [Box B] scrollIntoView from unscrollable position:fixed in iframe
    assert_approx_equals: must scroll outer window [scrollX] expected 100 +/- 20 but got 0
  [FAIL] [Box D] scrollIntoView from scrollable position:fixed in iframe
    assert_approx_equals: must scroll outer window [scrollX] expected 740 +/- 20 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/elements/global-attributes/title-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/cssom-view/scroll-behavior-smooth-navigation.html`: **skipped**. Chromium's TestExpectations skips it (`crbug.com/1289222 external/wpt/css/cssom-view/scroll-behavior-smooth-navigation.html [ Skip Timeout ]`)

<details markdown="1"><summary>454 passed</summary>

- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-008.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-19.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-binding.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-textContent.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-003.html`
- `external/wpt/html/dom/elements/global-attributes/dataset.html`
- `external/wpt/html/dom/elements/global-attributes/dir-bdi-script.html`
- `external/wpt/html/dom/elements/global-attributes/dir-assorted.window.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-get.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-009.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-37.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/mapped-attribute-adopt-001.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-007.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-set.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-script-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-002.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-005.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-changes.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-textarea-R.html`
- `external/wpt/html/dom/elements/global-attributes/cdata-dir_auto.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-prototype.html`
- `external/wpt/html/dom/elements/global-attributes/translate-inherit-no-parent-element.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-17.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-39.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-18.html`
- `external/wpt/html/dom/elements/global-attributes/translate-non-html-translation-mode.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-31.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-001.html`
- `external/wpt/html/dom/elements/global-attributes/translate-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-33.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-01.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-32.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-dataChange.html`
- `external/wpt/html/dom/elements/global-attributes/id-name.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-05.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-35.html`
- `external/wpt/html/dom/elements/global-attributes/dir-slots-directionality.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-30.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-36.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir-not-changed-text-input-typing.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-style-L.html`
- `external/wpt/html/dom/elements/global-attributes/lang-xyzzy.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-011.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-23.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-010.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-42.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-006.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-isolate.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-004.html`
- `external/wpt/html/dom/elements/global-attributes/lang-xmllang-01.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-28.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-21.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-40.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-04.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-08.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-13.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-41.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-delete.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-div-append-child.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-26.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-20.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-22.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-bdi-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-34.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-09.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-007.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-010.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-textarea-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-29.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-11.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute-document-element-replacement.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-get-invalid-names.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-38.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-replace.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-12.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/id-name-specialcase.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-10.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir_auto-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-27.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-008.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-bdi-L.html`
- `external/wpt/html/dom/elements/global-attributes/id-attribute.html`
- `external/wpt/html/dom/elements/global-attributes/custom-attrs.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-25.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-script-L.html`
- `external/wpt/html/dom/elements/global-attributes/classlist-nonstring.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-15.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-07.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-009.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-style-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-14.html`
- `external/wpt/html/dom/elements/global-attributes/data_unicode_attr.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-011.html`
- `external/wpt/html/dom/elements/global-attributes/style-01.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-24.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute-shadow.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-012.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-enumeration.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-02.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir_auto-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-03.html`
- `external/wpt/html/dom/elements/global-attributes/document-dir.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-16.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-06.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-L.html`
- `external/wpt/css/cssom-view/Screen-pixelDepth-Screen-colorDepth001.html`
- `external/wpt/css/cssom-view/parsing/scroll-behavior-valid.html`
- `external/wpt/css/cssom-view/parsing/scroll-behavior-computed.html`
- `external/wpt/css/cssom-view/parsing/scroll-behavior-invalid.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-element-types.html`
- `external/wpt/css/cssom-view/elementFromPoint-negative-z-index-inline-overflow-clip.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-shy.html`
- `external/wpt/css/cssom-view/scrollTop-display-change.html`
- `external/wpt/css/cssom-view/scrollIntoView-fixed-outside-of-viewport.html`
- `external/wpt/css/cssom-view/scrollIntoView-container.html`
- `external/wpt/css/cssom-view/cssom-getBoxQuads-001.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-not-scrollable-fractional-zoom.html`
- `external/wpt/css/cssom-view/elementFromPoint-list-001.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-document-domain.html`
- `external/wpt/css/cssom-view/window-screen-width-immutable.html`
- `external/wpt/css/cssom-view/getClientRects-inline-atomic-child.html`
- `external/wpt/css/cssom-view/scrollIntoView-scrollPadding.html`
- `external/wpt/css/cssom-view/getClientRects-inline-inline-child.html`
- `external/wpt/css/cssom-view/cssom-view-window-screen-interface.html`
- `external/wpt/css/cssom-view/window-screen-height-immutable.html`
- `external/wpt/css/cssom-view/focused-text-field-resize-does-not-scroll-viewport.html`
- `external/wpt/css/cssom-view/scrollIntoView-stuck.tentative.html`
- `external/wpt/css/cssom-view/cssom-getBoundingClientRect-003.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-child-border-within-padding.tentative.html`
- `external/wpt/css/cssom-view/scrollIntoView-scrolling-box-with-large-border.html`
- `external/wpt/css/cssom-view/window-scroll-arguments.html`
- `external/wpt/css/cssom-view/visual-scrollIntoView-002.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-vrl-ltr.html`
- `external/wpt/css/cssom-view/outer-svg.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-transforms.html`
- `external/wpt/css/cssom-view/screenLeftTop.html`
- `external/wpt/css/cssom-view/scroll-behavior-subframe-root.html`
- `external/wpt/css/cssom-view/long_scroll_composited.html`
- `external/wpt/css/cssom-view/visual-scrollIntoView-001.html`
- `external/wpt/css/cssom-view/resize-event-on-initial-layout-001.html`
- `external/wpt/css/cssom-view/scrollIntoView-should-treat-slot-as-scroll-container.html`
- `external/wpt/css/cssom-view/scrollIntoView-sideways-lr-writing-mode-and-rtl-direction.html`
- `external/wpt/css/cssom-view/element-scroll-promises.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-fragmentation.html`
- `external/wpt/css/cssom-view/scrollIntoView-horizontal-tb-writing-mode-and-rtl-direction.html`
- `external/wpt/css/cssom-view/scrollIntoView-smooth.html`
- `external/wpt/css/cssom-view/matchMedia.html`
- `external/wpt/css/cssom-view/table-with-border-client-width-height.html`
- `external/wpt/css/cssom-view/scrollLeftTop.html`
- `external/wpt/css/cssom-view/elementsFromPoint.html`
- `external/wpt/css/cssom-view/scrolling-no-browsing-context.html`
- `external/wpt/css/cssom-view/scrollIntoView-multiple-nested.html`
- `external/wpt/css/cssom-view/resizeTo-negative.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-getBoxQuads-options.html`
- `external/wpt/css/cssom-view/scroll-clamp-after-transform-shrinks-overflow.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-nested.html`
- `external/wpt/css/cssom-view/elementFromPoint-003.html`
- `external/wpt/css/cssom-view/elementFromPoint-negative-z-index-inline.html`
- `external/wpt/css/cssom-view/offsetTopLeft-inline-offsetParent.html`
- `external/wpt/css/cssom-view/scroll-behavior-scrollintoview-nested.html`
- `external/wpt/css/cssom-view/scroll-behavior-smooth.html`
- `external/wpt/css/cssom-view/getClientRects-br-vlr-rtl.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-overflow-visible-negative-margins.html`
- `external/wpt/css/cssom-view/subpixel-sizes-and-offsets.tentative.html`
- `external/wpt/css/cssom-view/range-bounding-client-rect-with-shadow-dom.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-vlr-rtl.html`
- `external/wpt/css/cssom-view/scroll-zoom.html`
- `external/wpt/css/cssom-view/elementFromPoint-visibility-hidden-resizer.html`
- `external/wpt/css/cssom-view/elementFromPoint-ellipsis-in-inline-box.html`
- `external/wpt/css/cssom-view/scrollIntoView-sideways-rl-writing-mode.html`
- `external/wpt/css/cssom-view/client-props-input.html`
- `external/wpt/css/cssom-view/offsetTopLeft-border-box.html`
- `external/wpt/css/cssom-view/scroll-behavior-default-css.html`
- `external/wpt/css/cssom-view/scrollIntoView-iframe-self-insertion-crash.html`
- `external/wpt/css/cssom-view/elementFromPoint-subpixel.html`
- `external/wpt/css/cssom-view/devicePixelRatio-undisplayed-iframe.tentative.html`
- `external/wpt/css/cssom-view/historical.html`
- `external/wpt/css/cssom-view/cssom-getClientRects-002.html`
- `external/wpt/css/cssom-view/elementFromPoint-float-in-relative.html`
- `external/wpt/css/cssom-view/scroll-behavior-main-frame-window.html`
- `external/wpt/css/cssom-view/scroll-no-layout-box.html`
- `external/wpt/css/cssom-view/cssom-getBoxQuads-002.html`
- `external/wpt/css/cssom-view/range-bounding-client-rect-with-display-contents.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-newline.html`
- `external/wpt/css/cssom-view/offsetTopLeft-inline.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-convertQuadFromNode.html`
- `external/wpt/css/cssom-view/MediaQueryList-addListener-removeListener.html`
- `external/wpt/css/cssom-view/client-props-root.html`
- `external/wpt/css/cssom-view/getClientRects-br-vrl-rtl.html`
- `external/wpt/css/cssom-view/scrollIntoView-svg-shape.html`
- `external/wpt/css/cssom-view/smooth-scrollIntoView-with-smooth-fragment-scroll.html`
- `external/wpt/css/cssom-view/elementsFromPoint-shadowroot.html`
- `external/wpt/css/cssom-view/user-scroll-interrupts-smooth-scroll.html`
- `external/wpt/css/cssom-view/getClientRects-inline.html`
- `external/wpt/css/cssom-view/window-scroll-promise-interruption.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-self-painting.html`
- `external/wpt/css/cssom-view/Element-currentCSSZoom.html`
- `external/wpt/css/cssom-view/table-client-props.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-shadow-dom.html`
- `external/wpt/css/cssom-view/MediaQueryList-change-event-matches-value.html`
- `external/wpt/css/cssom-view/pt-to-px-width.html`
- `external/wpt/css/cssom-view/scroll-target-into-view-fragment-in-same-origin-subframe.html`
- `external/wpt/css/cssom-view/scrollIntoView-align-scrollport-covering-child.html`
- `external/wpt/css/cssom-view/elementsFromPoint-svg-text.html`
- `external/wpt/css/cssom-view/elementsFromPoint-iframes.html`
- `external/wpt/css/cssom-view/table-scroll-props.html`
- `external/wpt/css/cssom-view/cssom-getBoundingClientRect-001.html`
- `external/wpt/css/cssom-view/offsetParent-block-in-inline.html`
- `external/wpt/css/cssom-view/elementFromPoint-ua-shadowroot-crash.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-vrl-rtl.html`
- `external/wpt/css/cssom-view/scroll-width-with-over-constrained-block-in-inline.html`
- `external/wpt/css/cssom-view/scrollingElement-quirks-dynamic-001.html`
- `external/wpt/css/cssom-view/getClientRects-br-htb-rtl.html`
- `external/wpt/css/cssom-view/window-scrollBy-display-change.html`
- `external/wpt/css/cssom-view/element-scroll-promise-after-removal.html`
- `external/wpt/css/cssom-view/range-bounding-client-rect-rtl-ligature-split.html`
- `external/wpt/css/cssom-view/scrollIntoView-sideways-lr-writing-mode.html`
- `external/wpt/css/cssom-view/scrollWidthHeightWhenNotScrollable.xht`
- `external/wpt/css/cssom-view/ttwf-js-cssomview-getclientrects-length.html`
- `external/wpt/css/cssom-view/offsetParent-fixed.html`
- `external/wpt/css/cssom-view/scrollIntoView-vertical-lr-writing-mode.html`
- `external/wpt/css/cssom-view/getClientRects-br-vrl-ltr.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-convertRectFromNode.html`
- `external/wpt/css/cssom-view/element-scroll-promise-interruption.html`
- `external/wpt/css/cssom-view/smooth-scroll-nonstop.html`
- `external/wpt/css/cssom-view/scrollIntoView-scrolling-container.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-lifecycle.html`
- `external/wpt/css/cssom-view/offsetTopLeft-trailing-space-inline.html`
- `external/wpt/css/cssom-view/scrollIntoView-inline-image.html`
- `external/wpt/css/cssom-view/scroll-behavior-smooth-after-hiding-iframe.html`
- `external/wpt/css/cssom-view/CaretPosition-001.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-content-visibility-hidden.html`
- `external/wpt/css/cssom-view/scrolling-quirks-vs-nonquirks.html`
- `external/wpt/css/cssom-view/MediaQueryList-extends-EventTarget-interop.html`
- `external/wpt/css/cssom-view/scrollIntoView-nested-scroller-partially-clipped-target.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-scroll.html`
- `external/wpt/css/cssom-view/scrollTo-after-focusing-text-field.html`
- `external/wpt/css/cssom-view/HTMLBody-ScrollArea_quirksmode.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-empty-inline.html`
- `external/wpt/css/cssom-view/scrollIntoView-root-overflow-clip.html`
- `external/wpt/css/cssom-view/elementsFromPoint-svg.html`
- `external/wpt/css/cssom-view/offsetParent-body-and-html.html`
- `external/wpt/css/cssom-view/elementFromPoint-float-in-table.html`
- `external/wpt/css/cssom-view/offsetTopLeft-empty-inline-offset.html`
- `external/wpt/css/cssom-view/cssom-getClientRects.html`
- `external/wpt/css/cssom-view/cssom-view-img-attributes-001.html`
- `external/wpt/css/cssom-view/elementsFromPoint-table.html`
- `external/wpt/css/cssom-view/scroll-position-root-child-ib-split-insertion.html`
- `external/wpt/css/cssom-view/visual-scrollIntoView-003.html`
- `external/wpt/css/cssom-view/detached-element-geometry.window.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-overflow-visible-margin-collapsing.html`
- `external/wpt/css/cssom-view/offsetTopLeft-table-caption.html`
- `external/wpt/css/cssom-view/scroll-overflow-clip-quirks-001.html`
- `external/wpt/css/cssom-view/window-screen-height.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-htb-rtl.html`
- `external/wpt/css/cssom-view/overflow-hidden-smooth-scroll-crash.html`
- `external/wpt/css/cssom-view/elementFromPoint-parameters.html`
- `external/wpt/css/cssom-view/scroll-behavior-element.html`
- `external/wpt/css/cssom-view/elementFromPoint-001.html`
- `external/wpt/css/cssom-view/elementsFromPoint-invalid-cases.html`
- `external/wpt/css/cssom-view/cssom-getBoundingClientRect-vertical-rl.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-negative-margin-002.html`
- `external/wpt/css/cssom-view/getClientRects-br-vlr-ltr.html`
- `external/wpt/css/cssom-view/elementFromPoint.html`
- `external/wpt/css/cssom-view/scroll-offsets-fractional-zoom.html`
- `external/wpt/css/cssom-view/scrollParent.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-subpixel-position.tentative.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-htb-ltr.html`
- `external/wpt/css/cssom-view/scrollIntoView-horizontal-partially-visible.html`
- `external/wpt/css/cssom-view/scrollIntoView-multiple.html`
- `external/wpt/css/cssom-view/scrollIntoView-svg-container.html`
- `external/wpt/css/cssom-view/add-background-attachment-fixed-during-smooth-scroll.html`
- `external/wpt/css/cssom-view/window-scroll-promises.html`
- `external/wpt/css/cssom-view/interrupt-hidden-smooth-scroll.html`
- `external/wpt/css/cssom-view/table-border-collapse-client-width-height.html`
- `external/wpt/css/cssom-view/scrollIntoView-shadow.html`
- `external/wpt/css/cssom-view/scrollIntoView-nearest-oversized-element.html`
- `external/wpt/css/cssom-view/client-props-zoom.html`
- `external/wpt/css/cssom-view/MediaQueryListEvent.html`
- `external/wpt/css/cssom-view/scrollIntoView-then-scrollBy.html`
- `external/wpt/css/cssom-view/negativeMargins.html`
- `external/wpt/css/cssom-view/scroll-overflow-clip-quirks-002.html`
- `external/wpt/css/cssom-view/scroll-behavior-smooth-positions.html`
- `external/wpt/css/cssom-view/client-props-inline-list-item.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-convertPointFromNode.html`
- `external/wpt/css/cssom-view/offsetParent_element_test.html`
- `external/wpt/css/cssom-view/getClientRects-inline-with-block-child.html`
- `external/wpt/css/cssom-view/offsetTopLeft-empty-inline.html`
- `external/wpt/css/cssom-view/element-scroll-arguments.html`
- `external/wpt/css/cssom-view/MediaQueryList-addListener-handleEvent.html`
- `external/wpt/css/cssom-view/mouseEvent.html`
- `external/wpt/css/cssom-view/scrollParent-quirks-mode.html`
- `external/wpt/css/cssom-view/smooth-scrollIntoView-with-unrelated-gesture-scroll.html`
- `external/wpt/css/cssom-view/screen-detached-frame.html`
- `external/wpt/css/cssom-view/scrollintoview-zero-height-item.html`
- `external/wpt/css/cssom-view/MediaQueryList-change-event-after-matches-read.html`
- `external/wpt/css/cssom-view/scrollingElement-quirks-dynamic-002.html`
- `external/wpt/css/cssom-view/scrollParent-shadow-tree.html`
- `external/wpt/css/cssom-view/inheritance.html`
- `external/wpt/css/cssom-view/mouseEvent-offsetXY-svg.html`
- `external/wpt/css/cssom-view/MediaQueryList-extends-EventTarget.html`
- `external/wpt/css/cssom-view/matchMedia-display-none-iframe.html`
- `external/wpt/css/cssom-view/DOMRectList.html`
- `external/wpt/css/cssom-view/htmlelement-offset-width-001.html`
- `external/wpt/css/cssom-view/scrollIntoView-vertical-lr-writing-mode-and-rtl-direction.html`
- `external/wpt/css/cssom-view/scrollIntoView-iframes.html`
- `external/wpt/css/cssom-view/scrollTo-zoom.html`
- `external/wpt/css/cssom-view/scrollIntoView-vertical-rl-writing-mode.html`
- `external/wpt/css/cssom-view/offsetTopLeftInScrollableParent.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-vlr-ltr.html`
- `external/wpt/css/cssom-view/range-client-rects-surrogate-indexing.html`
- `external/wpt/css/cssom-view/offsetTopLeft-leading-space-inline.html`
- `external/wpt/css/cssom-view/idlharness.html`
- `external/wpt/css/cssom-view/elementFromPoint-mixed-font-sizes.html`
- `external/wpt/css/cssom-view/elementScroll-002.html`
- `external/wpt/css/cssom-view/range-bounding-client-rect-with-nested-text.html`
- `external/wpt/css/cssom-view/scrollintoview.html`
- `external/wpt/css/cssom-view/background-change-during-smooth-scroll.html`
- `external/wpt/css/cssom-view/offsetTop-offsetLeft-nested-offsetParents.html`
- `external/wpt/css/cssom-view/table-offset-props.html`
- `external/wpt/css/cssom-view/getClientRects-br-htb-ltr.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-same-origin-iframe.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-text.html`
- `external/wpt/css/cssom-view/scrollintoview-containingblock-chain.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-contain-layout.html`
- `external/wpt/css/cssom-view/window-screen-width.html`
- `external/wpt/css/cssom-view/image-x-y-zoom.html`
- `external/wpt/css/cssom-view/scroll-behavior-subframe-window.html`
- `external/wpt/css/cssom-view/GetBoundingRect.html`
- `external/wpt/css/cssom-view/client-props-root-display-none-crash.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-zoom.html`
- `external/wpt/css/cssom-view/checkVisibility.html`
- `external/wpt/css/cssom-view/scrollIntoView-nearest-visible-element.html`
- `external/wpt/css/cssom-view/smooth-scroll-in-load-event.html`
- `external/wpt/css/cssom-view/cssom-getBoundingClientRect-002.html`
- `external/wpt/css/cssom-view/table-border-separate-client-width-height.html`
- `external/wpt/css/cssom-view/scrollWidthHeight.xht`
- `external/wpt/css/cssom-view/getBoundingClientRect-empty-inline-002.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-flex-column-padding-001.html`
- `external/wpt/css/cssom-view/elementFromPosition.html`
- `external/wpt/css/cssom-view/scrollIntoView-sideways-rl-writing-mode-and-rtl-direction.html`
- `external/wpt/css/cssom-view/client-scroll-props-input.html`
- `external/wpt/css/cssom-view/scroll-behavior-main-frame-root.html`
- `external/wpt/css/cssom-view/scrollLeft-of-scroller-with-wider-scrollbar.html`
- `external/wpt/css/cssom-view/elementFromPoint-002.html`
- `external/wpt/css/cssom-view/scrollIntoView-scrollMargin.html`
- `external/wpt/css/cssom-view/dom-element-scroll.html`
- `external/wpt/css/cssom-view/resize-event-on-initial-layout-002.html`
- `external/wpt/css/cssom-view/elementScroll.html`
- `external/wpt/css/cssom-view/elementFromPoint-dynamic-anon-box.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-svg.html`
- `external/wpt/css/cssom-view/scrollingElement.html`
- `external/wpt/css/cssom-view/getClientRects-zoom.html`
- `external/wpt/css/cssom-view/elementsFromPoint-simple.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-cross-origin-path.https.html`
- `external/wpt/css/cssom-view/position-sticky-root-scroller-with-scroll-behavior.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-connected-callback.html`
- `external/wpt/css/cssom-view/scrollIntoView-horizontal-tb-writing-mode.html`
- `external/wpt/css/cssom-view/scroll-back-to-initial-position.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-negative-margin-001.html`
- `external/wpt/css/cssom-view/HTMLImageElement-x-and-y-ignore-transforms.html`
- `external/wpt/css/cssom-view/offsetTop-offsetLeft-with-zoom.html`
- `fast/scroll-behavior/overflow-scroll-scrollTop.html`
- `fast/scroll-behavior/overflow-hidden-scrollTo.html`
- `fast/scroll-behavior/main-frame-scrollLeft.html`
- `fast/scroll-behavior/smooth-scroll/keyboard-scroll.html`
- `fast/scroll-behavior/smooth-scroll/track-scroll.html`
- `fast/scroll-behavior/smooth-scroll/ongoing-smooth-scroll-anchors.html`
- `fast/scroll-behavior/smooth-scroll/ongoing-smooth-scroll-vertical-rl-anchors.html`
- `fast/scroll-behavior/smooth-scroll/mousewheel-scroll.html`
- `fast/scroll-behavior/smooth-scroll/scroll-during-selection.html`
- `fast/scroll-behavior/smooth-scroll/clamp-scroll-offset-if-size-changes-during-animation.html`
- `fast/scroll-behavior/main-frame-scrollTo.html`
- `fast/scroll-behavior/subframe-scrollTop.html`
- `fast/scroll-behavior/overflow-scroll-scrollTo.html`
- `fast/scroll-behavior/smooth-scroll-overflow-hidden.html`
- `fast/scroll-behavior/subframe-scrollLeft.html`
- `fast/scroll-behavior/main-frame-scroll-in-quirks-mode.html`
- `fast/scroll-behavior/scroll-iframe-into-view-twice.html`
- `fast/scroll-behavior/scroll-element-without-overflow.html`
- `fast/scroll-behavior/subframe-element-scrollTo.html`
- `fast/scroll-behavior/scroll-into-view-scrolls-viewport.html`
- `fast/scroll-behavior/main-frame-element-scrollBy.html`
- `fast/scroll-behavior/subframe-element-scroll.html`
- `fast/scroll-behavior/main-frame-element-scroll.html`
- `fast/scroll-behavior/overflow-hidden-scrollBy.html`
- `fast/scroll-behavior/middleclick-autoscroll-use-count.html`
- `fast/scroll-behavior/main-frame-scrollBy.html`
- `fast/scroll-behavior/main-frame-element-scrollTo.html`
- `fast/scroll-behavior/main-frame-pinch-scrolls-layout-viewport.html`
- `fast/scroll-behavior/overscroll-behavior.html`
- `fast/scroll-behavior/main-frame-scroll.html`
- `fast/scroll-behavior/overflow-scroll-scrollLeft.html`
- `fast/scroll-behavior/main-frame-scrollTop.html`
- `fast/scroll-behavior/overflow-scroll-scrollBy.html`
- `fast/scroll-behavior/subframe-scroll.html`
- `fast/scroll-behavior/overflow-scroll-root-frame-animates.html`
- `fast/scroll-behavior/subframe-scrollBy.html`
- `fast/scroll-behavior/subframe-element-scrollBy.html`
- `fast/scroll-behavior/overflow-hidden-scrollTop.html`
- `fast/scroll-behavior/overflow-scroll-loses-composited-scrolling.html`
- `fast/scroll-behavior/overflow-scroll-with-local-background-and-text.html`
- `fast/scroll-behavior/overflow-hidden-scrollLeft.html`
- `fast/scroll-behavior/bordered-container-child-scroll.html`
- `fast/scroll-behavior/main-frame-scroll-in-standards-mode.html`
- `fast/scroll-behavior/scroll-into-view-sticky.html`
- `fast/scroll-behavior/subframe-scrollTo.html`
- `fast/scroll-behavior/scroll-padding-page-scrolling.html`
- `fast/scroll-behavior/parse-scroll-behavior.html`
- `fast/scroll-behavior/overflow-scroll-animates.html`
- `fast/scroll-behavior/overflow-hidden-scroll.html`
- `fast/scroll-behavior/no-erroneous-auto-scroll-pinch-zoom.html`
- `fast/scroll-behavior/middleclick-autoscroll-nested-elements.html`
- `fast/scroll-behavior/overflow-scroll-scroll.html`

</details>

## Performance

**Passed**: blink_perf.layout 0% overall (slowest story latin_ebook_resize_html_1 4.4%); blink_perf.dom -0.2% overall (slowest story deep_tree_clonenode_html_1 0.6%). Medians of 3 rounds on a shared PC; fails above 10%.

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy.

Ran 2026-12-31 08:48 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), in 158.5 minutes.

159 stories: 159 passed.

<details markdown="1"><summary>159 passed</summary>

- `blink_perf.layout/multicol_balance_tall_unbreakable_with_short_sibling_html_1 (multicol_balance-tall-unbreakable-with-short-sibling)` (-1.2%)
- `blink_perf.layout/deeply_nested_grid_html_1 (deeply-nested-grid)` (0%)
- `blink_perf.layout/multicol_tall_content_short_columns_realistic_html_1 (multicol_tall-content-short-columns-realistic)` (-0.1%)
- `blink_perf.layout/many_block_children_auto_inline_size_html_1 (many-block-children-auto-inline-size)` (-0.2%)
- `blink_perf.layout/grid_lanes_stacking_axis_alignment_alternating_lane_openings_html_1 (grid-lanes-stacking-axis-alignment-alternating-lane-openings)` (0.2%)
- `blink_perf.layout/flexbox_column_wrap_html_1 (flexbox-column-wrap)` (0.2%)
- `blink_perf.layout/large_table_with_collapsed_borders_and_no_colspans_html_1 (large-table-with-collapsed-borders-and-no-colspans)` (-0%)
- `blink_perf.layout/multicol_lots_of_text_autofill_html_1 (multicol_lots-of-text-autofill)` (-0.9%)
- `blink_perf.layout/multicol_lots_of_small_unbreakable_blocks_autofill_html_1 (multicol_lots-of-small-unbreakable-blocks-autofill)` (-0.1%)
- `blink_perf.layout/long_line_nowrap_collapse_html_1 (long-line-nowrap-collapse)` (-1.2%)
- `blink_perf.layout/grid_lanes_with_block_constraints_dependence_html_1 (grid-lanes-with-block-constraints-dependence)` (-0.2%)
- `blink_perf.layout/floats_20_100_nested_html_1 (floats_20_100_nested)` (0.1%)
- `blink_perf.layout/culled_inline_hittest_html_1 (culled-inline-hittest)` (0.7%)
- `blink_perf.layout/multicol_balance_forced_breaks_html_1 (multicol_balance-forced-breaks)` (-0.7%)
- `blink_perf.layout/chapter_reflow_once_html_1 (chapter-reflow-once)` (-0.2%)
- `blink_perf.layout/chapter_reflow_once_random_html_1 (chapter-reflow-once-random)` (-0.2%)
- `blink_perf.layout/layers_overlap_3d_html_1 (layers_overlap_3d)` (-0.1%)
- `blink_perf.layout/auto_grid_lots_of_spanning_data_html_1 (auto-grid-lots-of-spanning-data)` (-0.1%)
- `blink_perf.layout/large_table_with_collapsed_borders_and_colspans_html_1 (large-table-with-collapsed-borders-and-colspans)` (-0.3%)
- `blink_perf.layout/flexbox_row_stretch_height_indefinite_html_1 (flexbox-row-stretch-height-indefinite)` (-0.6%)
- `blink_perf.layout/auto_grid_lots_of_data_html_1 (auto-grid-lots-of-data)` (0.1%)
- `blink_perf.layout/relpos_inline_hittest_html_1 (relpos-inline-hittest)` (0.3%)
- `blink_perf.layout/flexbox_with_stretch_layout_html_1 (flexbox-with-stretch-layout)` (-0.8%)
- `blink_perf.layout/flexbox_row_stretch_height_definite_html_1 (flexbox-row-stretch-height-definite)` (0.4%)
- `blink_perf.layout/multicol_deeply_nested_tables_html_1 (multicol_deeply-nested-tables)` (0%)
- `blink_perf.layout/word_break_break_all_html_1 (word-break-break-all)` (0.5%)
- `blink_perf.layout/layer_overhead_html_1 (layer-overhead)` (-0.3%)
- `blink_perf.layout/hindi_line_layout_html_1 (hindi-line-layout)` (0.2%)
- `blink_perf.layout/multicol_lots_of_text_balanced_html_1 (multicol_lots-of-text-balanced)` (0.1%)
- `blink_perf.layout/gap_decorations_multicol_lots_of_columns_html_1 (gap-decorations-multicol-lots-of-columns)` (0.9%)
- `blink_perf.layout/editing_insert_html_1 (editing_insert)` (-0.7%)
- `blink_perf.layout/subtree_layout_scrollable_area_html_1 (subtree-layout-scrollable-area)` (0.4%)
- `blink_perf.layout/Shapes_MultipleShapes_html_1 (Shapes_MultipleShapes)` (-2.8%)
- `blink_perf.layout/large_grid_html_1 (large-grid)` (-0.3%)
- `blink_perf.layout/text_wrap_balance_html_1 (text-wrap-balance)` (-0.2%)
- `blink_perf.layout/nested_grid_html_1 (nested-grid)` (0.4%)
- `blink_perf.layout/chapter_reflow_html_1 (chapter-reflow)` (0.1%)
- `blink_perf.layout/floats_50_100_nested_html_1 (floats_50_100_nested)` (1.1%)
- `blink_perf.layout/flexbox_deeply_nested_with_ortho_flow_html_1 (flexbox-deeply-nested-with-ortho-flow)` (0.5%)
- `blink_perf.layout/fixed_grid_lots_of_stretched_data_html_1 (fixed-grid-lots-of-stretched-data)` (-0.1%)
- `blink_perf.layout/fixed_grid_lots_of_data_html_1 (fixed-grid-lots-of-data)` (0%)
- `blink_perf.layout/grid_nested_baseline_html_1 (grid-nested-baseline)` (0.1%)
- `blink_perf.layout/grid_subgridded_to_grid_lanes_html_1 (grid-subgridded-to-grid-lanes)` (0.1%)
- `blink_perf.layout/nested_subgrid_html_1 (nested-subgrid)` (0.1%)
- `blink_perf.layout/anchor_large_html_1 (anchor-large)` (0.9%)
- `blink_perf.layout/nested_blocks_with_percent_height_and_max_height_html_1 (nested-blocks-with-percent-height-and-max-height)` (0.2%)
- `blink_perf.layout/latin_ebook_resize_html_1 (latin-ebook-resize)` (4.4%)
- `blink_perf.layout/multicol_fixed_height_with_spanner_and_nested_tables_html_1 (multicol_fixed-height-with-spanner-and-nested-tables)` (-2.4%)
- `blink_perf.layout/ruby_html_1 (ruby)` (0.4%)
- `blink_perf.layout/word_wrap_break_word_html_1 (word-wrap-break-word)` (-0.9%)
- `blink_perf.layout/multicol_nested_forced_breaks_html_1 (multicol_nested-forced-breaks)` (-0.6%)
- `blink_perf.layout/floats_show_hide_html_1 (floats_show_hide)` (0.2%)
- `blink_perf.layout/layers_overlap_2d_html_1 (layers_overlap_2d)` (0.2%)
- `blink_perf.layout/line_layout_html_1 (line-layout)` (-0.4%)
- `blink_perf.layout/SimpleTextPathLineLayout_html_1 (SimpleTextPathLineLayout)` (0.2%)
- `blink_perf.layout/large_table_with_collapsed_borders_and_colspans_wider_than_table_html_1 (large-table-with-collapsed-borders-and-colspans-wider-than-table)` (-1.3%)
- `blink_perf.layout/grid_lanes_dense_packing_html_1 (grid-lanes-dense-packing)` (0.1%)
- `blink_perf.layout/chapter_reflow_twice_html_1 (chapter-reflow-twice)` (0.6%)
- `blink_perf.layout/culled_inline_bounding_rects_html_1 (culled-inline-bounding-rects)` (0.2%)
- `blink_perf.layout/gap_decorations_fixed_grid_lots_of_data_html_1 (gap-decorations-fixed-grid-lots-of-data)` (0.1%)
- `blink_perf.layout/multicol_lots_of_text_balanced_orphans_widows_html_1 (multicol_lots-of-text-balanced-orphans-widows)` (-1.1%)
- `blink_perf.layout/abspos_html_1 (abspos)` (0.2%)
- `blink_perf.layout/chapter_reflow_thrice_html_1 (chapter-reflow-thrice)` (0.5%)
- `blink_perf.layout/latin_ebook_french_html_1 (latin-ebook-french)` (0.1%)
- `blink_perf.layout/gap_decorations_flexbox_lots_of_data_html_1 (gap-decorations-flexbox-lots-of-data)` (0%)
- `blink_perf.layout/gap_decorations_grid_lanes_spanning_items_html_1 (gap-decorations-grid-lanes-spanning-items)` (1.3%)
- `blink_perf.layout/css_contain_change_text_html_1 (css-contain-change-text)` (-0.6%)
- `blink_perf.layout/floats_50_100_html_1 (floats_50_100)` (-0.3%)
- `blink_perf.layout/css_contain_change_text_without_subtree_root_html_1 (css-contain-change-text-without-subtree-root)` (0.9%)
- `blink_perf.layout/flexbox_lots_of_data_html_1 (flexbox-lots-of-data)` (-0%)
- `blink_perf.layout/word_break_break_word_html_1 (word-break-break-word)` (0.4%)
- `blink_perf.layout/attach_inlines_html_1 (attach-inlines)` (-0.3%)
- `blink_perf.layout/css_contain_change_text_different_subtree_root_html_1 (css-contain-change-text-different-subtree-root)` (0.6%)
- `blink_perf.layout/floats_2_100_nested_html_1 (floats_2_100_nested)` (0.2%)
- `blink_perf.layout/floats_20_100_html_1 (floats_20_100)` (0.1%)
- `blink_perf.layout/latin_ebook_html_1 (latin-ebook)` (1%)
- `blink_perf.layout/multicol_tall_content_short_columns_html_1 (multicol_tall-content-short-columns)` (3.6%)
- `blink_perf.layout/attach_inlines_2_html_1 (attach-inlines-2)` (-0.1%)
- `blink_perf.layout/editing_prepend_html_1 (editing_prepend)` (-0.2%)
- `blink_perf.layout/floats_10_1000_html_1 (floats_10_1000)` (-0.1%)
- `blink_perf.layout/add_remove_inline_floats_html_1 (add-remove-inline-floats)` (-0.3%)
- `blink_perf.layout/animate_abspos_deep_html_1 (animate-abspos-deep)` (0.7%)
- `blink_perf.layout/flexbox_input_html_1 (flexbox-input)` (0.1%)
- `blink_perf.layout/character_fallback_html_1 (character_fallback)` (1.4%)
- `blink_perf.layout/grid_lanes_intrinsic_track_sizing_html_1 (grid-lanes-intrinsic-track-sizing)` (-0.1%)
- `blink_perf.layout/vertical_japanese_kokoro_insert_html_1 (vertical-japanese-kokoro-insert)` (0.8%)
- `blink_perf.layout/nested_grid_lots_of_tracks_html_1 (nested-grid-lots-of-tracks)` (-0.2%)
- `blink_perf.layout/flexbox_column_nowrap_html_1 (flexbox-column-nowrap)` (0.2%)
- `blink_perf.layout/flexbox_deeply_nested_column_flow_html_1 (flexbox-deeply-nested-column-flow)` (1%)
- `blink_perf.layout/many_block_children_rebuild_box_tree_html_1 (many-block-children-rebuild-box-tree)` (-0.5%)
- `blink_perf.layout/grid_lanes_fill_reverse_stacking_axis_alignment_html_1 (grid-lanes-fill-reverse-stacking-axis-alignment)` (0.3%)
- `blink_perf.layout/gap_decorations_grid_lanes_dense_packing_html_1 (gap-decorations-grid-lanes-dense-packing)` (0.8%)
- `blink_perf.layout/grid_with_block_constraints_dependence_html_1 (grid-with-block-constraints-dependence)` (-0.7%)
- `blink_perf.layout/long_line_nowrap_html_1 (long-line-nowrap)` (-1.1%)
- `blink_perf.layout/nested_tables_with_overflow_auto_html_1 (nested-tables-with-overflow-auto)` (0.4%)
- `blink_perf.layout/CJK_article_html_1 (CJK-article)` (0.8%)
- `blink_perf.layout/multicol_balance_tall_break_avoid_block_html_1 (multicol_balance-tall-break-avoid-block)` (-1%)
- `blink_perf.layout/grid_lanes_track_reverse_html_1 (grid-lanes-track-reverse)` (-0.2%)
- `blink_perf.layout/line_layout_repeat_append_select_html_1 (line-layout-repeat-append-select)` (0.2%)
- `blink_perf.layout/long_line_nowrap_spans_collapse_html_1 (long-line-nowrap-spans-collapse)` (0.2%)
- `blink_perf.layout/grid_lanes_auto_placement_html_1 (grid-lanes-auto-placement)` (0%)
- `blink_perf.layout/grid_lanes_spanning_items_html_1 (grid-lanes-spanning-items)` (0.3%)
- `blink_perf.layout/multicol_large_inline_formatting_context_html_1 (multicol_large-inline-formatting-context)` (-0.9%)
- `blink_perf.layout/subtree_detaching_html_1 (subtree-detaching)` (-0%)
- `blink_perf.layout/nested_percent_height_tables_html_1 (nested-percent-height-tables)` (0.1%)
- `blink_perf.layout/hittest_nested_inline_blocks_listbased_html_1 (hittest-nested-inline-blocks-listbased)` (0.1%)
- `blink_perf.layout/large_spanning_grid_item_html_1 (large-spanning-grid-item)` (0.3%)
- `blink_perf.layout/contain_content_style_change_html_1 (contain-content-style-change)` (-0.3%)
- `blink_perf.layout/hittest_block_children_html_1 (hittest-block-children)` (0.2%)
- `blink_perf.layout/anchor_scope_html_1 (anchor-scope)` (-0.3%)
- `blink_perf.layout/multicol_deeply_nested_tables_2_html_1 (multicol_deeply-nested-tables-2)` (0%)
- `blink_perf.layout/floats_2_100_html_1 (floats_2_100)` (1.1%)
- `blink_perf.layout/floats_100_100_nested_html_1 (floats_100_100_nested)` (0.8%)
- `blink_perf.layout/multicol_lots_of_small_nested_unbreakable_blocks_autofill_html_1 (multicol_lots-of-small-nested-unbreakable-blocks-autofill)` (0.1%)
- `blink_perf.layout/many_block_children_fixed_inline_size_html_1 (many-block-children-fixed-inline-size)` (-0.3%)
- `blink_perf.layout/line_layout_line_height_html_1 (line-layout-line-height)` (0%)
- `blink_perf.layout/japanese_kokoro_insert_html_1 (japanese-kokoro-insert)` (0.1%)
- `blink_perf.layout/flexbox_nested_rows_and_columns_auto_overflow_html_1 (flexbox-nested-rows-and-columns-auto-overflow)` (0.6%)
- `blink_perf.layout/editing_delete_html_1 (editing_delete)` (-1.1%)
- `blink_perf.layout/multicol_balance_list_items_with_tall_marker_html_1 (multicol_balance-list-items-with-tall-marker)` (-0.7%)
- `blink_perf.layout/line_layout_repeat_append_html_1 (line-layout-repeat-append)` (-0%)
- `blink_perf.layout/gap_decorations_grid_lanes_auto_placement_html_1 (gap-decorations-grid-lanes-auto-placement)` (0.1%)
- `blink_perf.layout/flexbox_with_list_item_html_1 (flexbox_with_list_item)` (0.7%)
- `blink_perf.layout/multicol_lots_of_small_unbreakable_blocks_balanced_html_1 (multicol_lots-of-small-unbreakable-blocks-balanced)` (-0.3%)
- `blink_perf.layout/flexbox_hittest_html_1 (flexbox-hittest)` (0.1%)
- `blink_perf.layout/fit_content_change_available_size_text_html_1 (fit-content-change-available-size-text)` (-0.3%)
- `blink_perf.layout/floats_100_100_html_1 (floats_100_100)` (0.4%)
- `blink_perf.layout/editing_append_single_line_html_1 (editing_append_single_line)` (-0.4%)
- `blink_perf.layout/flexbox_row_wrap_html_1 (flexbox-row-wrap)` (0.8%)
- `blink_perf.layout/line_layout_fit_content_break_word_html_1 (line-layout-fit-content-break-word)` (0.3%)
- `blink_perf.layout/ArabicLineLayout_html_1 (ArabicLineLayout)` (0%)
- `blink_perf.layout/multicol_balance_tables_with_break_inside_avoidance_html_1 (multicol_balance-tables-with-break-inside-avoidance)` (-0.4%)
- `blink_perf.layout/multicol_balance_tall_break_avoid_flex_html_1 (multicol_balance-tall-break-avoid-flex)` (-1%)
- `blink_perf.layout/editing_append_html_1 (editing_append)` (0.1%)
- `blink_perf.layout/flexbox_row_nowrap_html_1 (flexbox-row-nowrap)` (-0.1%)
- `blink_perf.layout/culled_inline_hittest_long_line_html_1 (culled-inline-hittest-long-line)` (0.6%)
- `blink_perf.layout/fit_content_change_available_size_blocks_html_1 (fit-content-change-available-size-blocks)` (0.2%)
- `blink_perf.layout/chapter_reflow_pre_html_1 (chapter-reflow-pre)` (0.4%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_connected_html_1 (child-list-mutation-with-unrelated-observer-connected)` (-0.1%)
- `blink_perf.dom/modify_element_classname_html_1 (modify-element-classname)` (-0.3%)
- `blink_perf.dom/select_single_remove_html_1 (select-single-remove)` (-0.1%)
- `blink_perf.dom/customizable_select_single_add_html_1 (customizable-select-single-add)` (-0.5%)
- `blink_perf.dom/clone_node_containing_form_elements_inserted_into_collection_html_1 (clone-node-containing-form-elements-inserted-into-collection)` (0.1%)
- `blink_perf.dom/custom_element_default_style_with_shadow_html_1 (custom-element-default-style-with-shadow)` (-1%)
- `blink_perf.dom/insert_text_with_dir_auto_html_1 (insert-text-with-dir-auto)` (0.1%)
- `blink_perf.dom/modify_element_id_html_1 (modify-element-id)` (-0.8%)
- `blink_perf.dom/select_multiple_add_html_1 (select-multiple-add)` (0.2%)
- `blink_perf.dom/deep_tree_clonenode_html_1 (deep-tree-clonenode)` (0.6%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_html_1 (child-list-mutation-with-unrelated-observer)` (0.2%)
- `blink_perf.dom/range_select_node_html_1 (range-select-node)` (-0.2%)
- `blink_perf.dom/customizable_select_single_remove_html_1 (customizable-select-single-remove)` (-0.3%)
- `blink_perf.dom/replace_text_with_dir_auto_html_1 (replace-text-with-dir-auto)` (-0.6%)
- `blink_perf.dom/long_sibling_list_html_1 (long-sibling-list)` (-0%)
- `blink_perf.dom/custom_element_default_style_html_1 (custom-element-default-style)` (-1.4%)
- `blink_perf.dom/remove_text_nodes_under_subtree_observer_html_1 (remove-text-nodes-under-subtree-observer)` (0.1%)
- `blink_perf.dom/select_single_add_html_1 (select-single-add)` (0%)
- `blink_perf.dom/modify_element_title_html_1 (modify-element-title)` (0.1%)
- `blink_perf.dom/select_open_picker_html_1 (select-open-picker)` (0.4%)
- `blink_perf.dom/range_get_client_rects_deep_tree_html_1 (range-get-client-rects-deep-tree)` (-1.3%)

</details>

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No parsing of untrusted bytes: attribute values are compared as AtomicStrings.
- New state is a GarbageCollected `Supplement<Document>` with traced WeakMember/Member collections; panes are collected into HeapVectors before any scroll, so scrolling can't disturb the walk.
- A group can reach another document only through an iframe pane whose content document is same origin with the iframe's document (SecurityOrigin::IsSameOriginWith, checked each time), so it never reads or sets a cross-origin page's scroll position; the opaque origin of a data: frame is not same origin.
- Script can already read and set the scroll position of such same-origin pages.
- Synchronization runs no script (scroll events are queued, not dispatched), is guarded per document against re-entry, and is deferred out of layout; the joining step runs in PageAnimator before the scroll steps and forces style and layout only for documents with a wrapper.
- No IPC.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
