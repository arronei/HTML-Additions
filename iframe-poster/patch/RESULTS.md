# Click-to-load iframes patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 213/213 proposal tests; web_tests: All 26 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/iframe-poster`.

Ran 2026-12-31 02:43 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

54 tests: 51 passed, 3 skipped.

### Didn't pass or didn't run

- `wpt_internal/iframe-poster/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/iframe-poster/manual/network-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/iframe-poster/manual/facade-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>51 passed</summary>

- `iframe-poster/tests/accessibility.html` (11/11 subtests)
- `iframe-poster/tests/activation-expiry.https.html` (2/2 subtests)
- `iframe-poster/tests/activation-features.html` (15/15 subtests)
- `iframe-poster/tests/activation.html` (18/18 subtests)
- `iframe-poster/tests/embed-object-activation.html` (14/14 subtests)
- `iframe-poster/tests/embed-object.html` (40/40 subtests)
- `iframe-poster/tests/focus.html` (8/8 subtests)
- `iframe-poster/tests/idl.html` (12/12 subtests)
- `iframe-poster/tests/origin.html` (12/12 subtests)
- `iframe-poster/tests/rendering.html` (16/16 subtests)
- `iframe-poster/tests/requests.https.html` (9/9 subtests)
- `iframe-poster/tests/script.html` (19/19 subtests)
- `iframe-poster/tests/target-activation.html` (5/5 subtests)
- `iframe-poster/tests/target.html` (9/9 subtests)
- `iframe-poster/tests/waiting.html` (13/13 subtests)
- `iframe-poster/tests/reftests/button-style.html` (1/1 subtests)
- `iframe-poster/tests/reftests/button.html` (1/1 subtests)
- `iframe-poster/tests/reftests/caption-color.html` (1/1 subtests)
- `iframe-poster/tests/reftests/caption-font.html` (1/1 subtests)
- `iframe-poster/tests/reftests/caption.html` (1/1 subtests)
- `iframe-poster/tests/reftests/embed-object.html` (1/1 subtests)
- `iframe-poster/tests/reftests/no-poster.html` (1/1 subtests)
- `iframe-poster/tests/reftests/poster-broken.html` (1/1 subtests)
- `iframe-poster/tests/reftests/poster-contain.html` (1/1 subtests)
- `iframe-poster/tests/reftests/poster-cover.html` (1/1 subtests)
- `wpt_internal/iframe-poster/target-activation.html`
- `wpt_internal/iframe-poster/accessibility.html`
- `wpt_internal/iframe-poster/script.html`
- `wpt_internal/iframe-poster/reftests/caption-color.html`
- `wpt_internal/iframe-poster/reftests/button.html`
- `wpt_internal/iframe-poster/reftests/poster-contain.html`
- `wpt_internal/iframe-poster/reftests/caption.html`
- `wpt_internal/iframe-poster/reftests/button-style.html`
- `wpt_internal/iframe-poster/reftests/embed-object.html`
- `wpt_internal/iframe-poster/reftests/poster-cover.html`
- `wpt_internal/iframe-poster/reftests/poster-broken.html`
- `wpt_internal/iframe-poster/reftests/caption-font.html`
- `wpt_internal/iframe-poster/reftests/no-poster.html`
- `wpt_internal/iframe-poster/activation-expiry.https.html`
- `wpt_internal/iframe-poster/activation.html`
- `wpt_internal/iframe-poster/idl.html`
- `wpt_internal/iframe-poster/requests.https.html`
- `wpt_internal/iframe-poster/origin.html`
- `wpt_internal/iframe-poster/focus.html`
- `wpt_internal/iframe-poster/edge-cases.html`
- `wpt_internal/iframe-poster/embed-object.html`
- `wpt_internal/iframe-poster/target.html`
- `wpt_internal/iframe-poster/embed-object-activation.html`
- `wpt_internal/iframe-poster/activation-features.html`
- `wpt_internal/iframe-poster/rendering.html`
- `wpt_internal/iframe-poster/waiting.html`

</details>

## Memory safety

**Not passed**: 520 tests ran as expected, 46 didn't: 45 of them also fail without the feature. Unsteady: wpt_internal/iframe-poster/edge-cases.html.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2026-12-31 02:43 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

578 tests: 507 passed, 12 skipped, 13 expected failures, 45 known failures, 1 unsteady proposal test.

### Didn't pass or didn't run

- `wpt_internal/iframe-poster/edge-cases.html`: **unsteady proposal test** (TIMEOUT PASS). This proposal's own test doesn't pass every time (TIMEOUT PASS). The test and the patch are both checked against the spec.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE WARNING: Failed to execute &#39;requestFullscreen&#39; on &#39;Element&#39;: API can only be initiated by a user gesture.
  CONSOLE WARNING: Failed to execute &#39;requestFullscreen&#39; on &#39;Element&#39;: API can only be initiated by a user gesture.
  CONSOLE ERROR: Permissions policy violation: fullscreen is not allowed in this document.
  There are 1 documents currently alive:
  - Document 00007EC40264A370 URL: about:blank?reset-web-test
  #EOF</pre>

  </details>
- `external/wpt/html/user-activation/reload-of-crossorigin-initiated-entry.html?history-go-zero`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/reload-of-crossorigin-redirected-entry.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a reload of an entry reached through a cross-origin redirection
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/traverse-refetch-through-crossorigin-redirect.https.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a traversal whose re-fetch redirects cross-origin
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/traverse-aborted-by-204.https.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation when a traversal is aborted by a 204 response
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/navigate-to-sameorigin.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a same-origin navigation
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/navigation-api-entry-points.html?reload`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/traverse-keeps-own-activation.https.html?no-store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/navigation-api-entry-points.html?navigate`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/reload-sameorigin.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a reload
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/traverse-after-crossorigin-redirect.https.html?store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/navigate-to-crossorigin-redirect.html?cross-site`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/traverse-carry-over-before-pageshow.https.html?store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/reload-through-crossorigin-redirect.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a reload through a cross-origin redirection
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/navigate-to-javascript-url.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a navigation to a javascript: URL
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/reload-of-crossorigin-initiated-entry.html?location-reload`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/traverse-started-by-crossorigin-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a traversal a cross-origin iframe starts
    assert_equals: Transient bit of the document holding the iframe after the iframe was clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/traverse-same-document-keeps-activation.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation is kept across a traversal within one document
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/replace-sameorigin.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a same-origin replace navigation
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/traverse-to-entry-initiated-by-crossorigin.https.html?store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/navigate-sameorigin-chain.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a chain of same-origin navigations and a reload
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/traverse-to-pushed-entry.https.html?store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/iframe-recreated-by-traversal.https.html?no-store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/navigate-to-sameorigin-redirect.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a same-origin redirection
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/navigation-api-entry-points.html?traverse-to`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/navigation-api-entry-points.html?go-zero`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/navigate-initiated-by-crossorigin.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a navigation initiated by a cross-origin window
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/traverse-to-entry-initiated-by-crossorigin.https.html?no-store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/traverse-after-crossorigin-redirect.https.html?no-store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/navigate-to-crossorigin.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a navigation to a cross-origin document
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/traverse-keeps-own-activation.https.html?store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/reload-to-crossorigin.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a reload that redirects to a cross-origin document
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/traverse-to-crossorigin.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a traversal to a cross-origin document
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/navigation-api-entry-points.html?traverse`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/traverse-to-pushed-entry.https.html?no-store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/traverse-to-sameorigin.https.html?no-store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/navigate-to-crossorigin-redirect.html?same-site`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/iframe-recreated-by-traversal.https.html?store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/navigate-to-csp-sandboxed-document.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a navigation to a document sandboxed by Content-Security-Policy
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/traverse-forward-to-entry-initiated-by-crossorigin.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a forward traversal to an entry a cross-origin document navigated to
    assert_equals: Transient bit of the first document after it was clicked again expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_allow_top_navigation_by_user_activation_with_user_gesture.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/traverse-carry-over-before-pageshow.https.html?no-store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/traverse-to-sameorigin.https.html?store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/semantics/embedded-content/the-iframe-element/bad-src-means-about-blank.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Testing location href of iframe with input src: http://:80/invalid-url
    Failed to read a named property &#39;href&#39; from &#39;Location&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/navigate-top-initiated-by-crossorigin-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a navigation of a top-level frame initiated by a cross-origin iframe
    assert_equals: Transient bit after iframe clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/navigate-with-coop-group-switch.https.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/css/selectors/invalidation/has-complexity.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: FAIL CRASH TIMEOUT PASS.
- `external/wpt/html/user-activation/activation-trigger-pointerevent.html?touch`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/html/user-activation/activation-trigger-pointerevent.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/html/user-activation/navigation-state-reset-crossorigin.sub.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Post-navigation state reset.
    assert_false: expected false got true
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-object-element/object-attributes.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] object.contentWindow
    assert_equals: The contentWindow of the object element should be null as it is showing fallback content. expected null but got object &quot;[object Window]&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_iframe_pdf_viewer.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC402344448 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-reload-navigation-reload.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [30132:33424:1230/173223.704:FATAL:content\renderer\render_frame_impl.cc:5361] DCHECK failed: IsMainFrame() || navigation_params-&gt;frame_load_type == WebFrameLoadType::kReplaceCurrentItem. 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6b1a2d51a+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6b1a526bb+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6b1c5fde3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6b1c5f8d6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6b1cc0c3c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6b1cbfac8+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!content::RenderFrameImpl::SynchronouslyCommitAboutBlankForBug778318 [0x7ff6bea185fc+6bc] (D:\src\chromium\src\content\renderer\render_frame_impl.cc:5360)
  STDERR: 	content_shell!content::RenderFrameImpl::BeginNavigation [0x7ff6bea14174+28c4] (D:\src\chromium\src\content\renderer\render_frame_impl.cc:5305)
  STDERR: 	content_shell!content::WebFrameTestProxy::BeginNavigation [0x7ff6be9a2c47+22f7] (D:\src\chromium\src\content\web_test\renderer\web_frame_test_proxy.cc:0)
  STDERR: 	content_shell!blink::LocalFrameClientImpl::BeginNavigation [0x7ff6bb8847a4+27f4]
  STDERR: 	content_shell!blink::FrameLoader::StartNavigation [0x7ff6b48ffc3c+5bec]
  STDERR: 	content_shell!blink::LocalFrame::Navigate [0x7ff6b50aa60e+29e]</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-nav-link-click-fragment.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-top-close.sub.window.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Sandboxed iframe with allow-top-navigation can close top window
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-nav-form-submit.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Navigating iframe loading=&#39;lazy&#39; before it is loaded: form submit
    Uncaught Error: assert_equals: expected &quot;http://web-platform.test:8001/html/semantics/embedded-content/the-iframe-element/support/blank.htm?&quot; but got &quot;http://web-platform.test:8001/html/semantics/embedded-content/the-iframe-element/support/blank.htm?src&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-nav-meta-refresh.optional.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Navigating iframe loading=&#39;lazy&#39; before it is loaded: meta refresh
    Uncaught Error: assert_equals: expected &quot;http://web-platform.test:8001/html/semantics/embedded-content/the-iframe-element/support/blank.htm?nav&quot; but got &quot;http://web-platform.test:8001/html/semantics/embedded-content/the-iframe-element/support/blank.htm?src&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/detached-iframe.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] navigator.userActivation retains state even if global is removed
    assert_true: isActive expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/fullscreen/api/element-request-fullscreen-cross-origin.sub.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Element#requestFullscreen() works properly with a tree of cross-origin iframes
    assert_equals: Expected report for iframe &quot;C&quot; to have 1 events: [fullscreenchange] expected 1 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/iframe-poster/manual/facade-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/iframe-poster/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/fullscreen/api/keyboard-lock-cross-origin-iframe.sub.html`: **skipped**. Chromium's TestExpectations skips it (`crbug.com/515750300 external/wpt/fullscreen/api/keyboard-lock-cross-origin-iframe.sub.html [ Skip Timeout ]`)
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_003-manual.htm`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_008-manual.htm`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_007-manual.htm`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_010-manual.htm`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_021-manual.htm`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_020-manual.htm`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_022-manual.htm`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_006-manual.htm`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/iframe-poster/manual/network-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>507 passed</summary>

- `wpt_internal/iframe-poster/activation.html`
- `wpt_internal/iframe-poster/activation-features.html`
- `wpt_internal/iframe-poster/embed-object-activation.html`
- `wpt_internal/iframe-poster/idl.html`
- `wpt_internal/iframe-poster/rendering.html`
- `wpt_internal/iframe-poster/origin.html`
- `wpt_internal/iframe-poster/embed-object.html`
- `wpt_internal/iframe-poster/requests.https.html`
- `wpt_internal/iframe-poster/target.html`
- `wpt_internal/iframe-poster/reftests/poster-contain.html`
- `wpt_internal/iframe-poster/reftests/poster-cover.html`
- `wpt_internal/iframe-poster/reftests/caption-color.html`
- `wpt_internal/iframe-poster/reftests/button.html`
- `wpt_internal/iframe-poster/reftests/caption.html`
- `wpt_internal/iframe-poster/reftests/poster-broken.html`
- `wpt_internal/iframe-poster/reftests/no-poster.html`
- `wpt_internal/iframe-poster/reftests/button-style.html`
- `wpt_internal/iframe-poster/reftests/embed-object.html`
- `wpt_internal/iframe-poster/reftests/caption-font.html`
- `wpt_internal/iframe-poster/accessibility.html`
- `wpt_internal/iframe-poster/focus.html`
- `wpt_internal/iframe-poster/activation-expiry.https.html`
- `wpt_internal/iframe-poster/target-activation.html`
- `wpt_internal/iframe-poster/waiting.html`
- `wpt_internal/iframe-poster/script.html`
- `external/wpt/fullscreen/api/fullscreen-request-preconditions.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-two-elements.html`
- `external/wpt/fullscreen/api/document-exit-fullscreen-nested-in-iframe.html`
- `external/wpt/fullscreen/api/document-fullscreen-keyboard-lock-multiple-elements.window.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-timing.html`
- `external/wpt/fullscreen/api/element-ready-check-not-allowed-cross-origin.sub.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-screen-size.https.html`
- `external/wpt/fullscreen/api/element-ready-check-allowed-cross-origin.sub.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-and-exit-iframe.html`
- `external/wpt/fullscreen/api/document-fullscreen-enabled-setting-allowfullscreen-timing.sub.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-same-element.html`
- `external/wpt/fullscreen/api/element-ready-check-fullscreen-element-sibling.html`
- `external/wpt/fullscreen/api/document-fullscreen-enabled-cross-origin.sub.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-svg-svg.html`
- `external/wpt/fullscreen/api/element-ready-check-fullscreen-iframe-child.html`
- `external/wpt/fullscreen/api/navigate-iframe.sub.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-and-remove-in-beforetoggle.tentative.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-options.tentative.https.html`
- `external/wpt/fullscreen/api/document-exit-fullscreen-active-document.html`
- `external/wpt/fullscreen/api/fullscreen-change-event-shape.html`
- `external/wpt/fullscreen/api/document-onfullscreenchange.html`
- `external/wpt/fullscreen/api/document-exit-fullscreen-nested.html`
- `external/wpt/fullscreen/api/promises-resolve.html`
- `external/wpt/fullscreen/api/document-exit-fullscreen-nested-in-direct-fullscreen-iframe.html`
- `external/wpt/fullscreen/api/document-fullscreen-enabled-setting-allowfullscreen.sub.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-namespaces.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-not-allowed.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-twice.html`
- `external/wpt/fullscreen/api/document-fullscreen-element.html`
- `external/wpt/fullscreen/api/document-exit-fullscreen.html`
- `external/wpt/fullscreen/api/permission.tentative.https.html`
- `external/wpt/fullscreen/api/document-fullscreen-keyboard-lock-escape.window.html`
- `external/wpt/fullscreen/api/document-fullscreen-enabled-removing-allowfullscreen.sub.html`
- `external/wpt/fullscreen/api/document-fullscreen-keyboard-lock-shadowdom.window.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-and-move.html`
- `external/wpt/fullscreen/api/document-fullscreen-enabled-active-document.html`
- `external/wpt/fullscreen/api/document-onfullscreenerror.html`
- `external/wpt/fullscreen/api/fullscreen-exit-errors-and-async.html`
- `external/wpt/fullscreen/api/element-ready-check-iframe-child.html`
- `external/wpt/fullscreen/api/fullscreen-reordering.html`
- `external/wpt/fullscreen/api/fullscreen-hides-popovers.html`
- `external/wpt/fullscreen/api/fullscreen-display-contents.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-after-error.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-and-remove-iframe.html`
- `external/wpt/fullscreen/api/historical.html`
- `external/wpt/fullscreen/api/element-ready-check-containing-iframe.html`
- `external/wpt/fullscreen/api/document-fullscreen-keyboard-lock-does-not-outlive-session.window.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-and-move-to-iframe.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-svg-text.html`
- `external/wpt/fullscreen/api/document-exit-fullscreen-timing.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-svg-rect.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-consume-user-activation.html`
- `external/wpt/fullscreen/api/element-request-fullscreen.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-options.html`
- `external/wpt/fullscreen/api/shadowroot-fullscreen-element.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-non-top.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-dialog.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-and-remove.html`
- `external/wpt/fullscreen/api/document-exit-fullscreen-twice.html`
- `external/wpt/fullscreen/api/promises-reject.html`
- `external/wpt/fullscreen/api/document-exit-fullscreen-nested-shadow-dom.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-without-user-activation.tentative.https.html`
- `external/wpt/fullscreen/api/document-fullscreen-keyboard-lock-change.window.html`
- `external/wpt/fullscreen/api/fullscreen-idl-getters.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-top.html`
- `external/wpt/fullscreen/api/element-ready-allowed.html`
- `external/wpt/fullscreen/api/element-ready-check-not-in-document.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-active-document.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-and-move-to-inactive-document-should-fail.html`
- `external/wpt/fullscreen/api/document-fullscreen-enabled.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-nav-window-open.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-top-navigation-grandchild-sandboxed-cross-origin-parent.tentative.sub.window.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/move-node-local-root.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/cross-origin-to-whom-part-2.window.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_012.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-case-insensitive.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/same_origin_parentage.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-allow.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_013.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_popups_nonescaping-2.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-nav-link-click.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/document-getters-return-null-for-cross-origin.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-history-replaceState.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_025.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_navigate_history_go_forward.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/srcdoc-attribute-reset.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-in-scroller-far.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_navigate_itself.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-synchronously-discard.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/move-node-local-root-events-still-fire.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/cross-site/iframe-loading-lazy-siblings-cross-site.sub.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/cross-site/iframe-loading-lazy-nested-cross-site.sub.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/cross-site/iframe-loading-lazy-in-scroller-cross-site.sub.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/cross-site/iframe-loading-lazy-in-scroller-far-cross-site.sub.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/cross-site/iframe-loading-lazy-cross-site.sub.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/cross-site/iframe-loading-lazy-multiple-queued-navigations-cross-site.sub.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_017.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_002.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-network-error.sub.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_001.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_block_modals-3.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_navigate_ancestor-1.sub.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-base-url-2.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_remove_src.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-nav-location-replace-cross-origin.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_navigate_history_go_back-2.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/change_parentage.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-base-url.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-top-navigation-grandchild-unsandboxed-cross-origin-parent.tentative.sub.window.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-modify-scrolling-attr-to-no.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-allowfullscreen.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-eager.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_015.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_javascript_url_01.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-in-scroller-nested-2.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-nav-location-replace.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/cross-origin-to-whom.window.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/move_iframe_in_dom_02.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-load-event.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-in-scroller-horizontal-far.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-top-navigation-grandchild-allow-same-origin.tentative.sub.window.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-in-viewport-001.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_026.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-initially-empty-is-updated.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/multiple-iframes-with-allow-scripts-crash.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_navigation_download_block_downloads.sub.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-top-navigation-child-cross-origin-frame.tentative.sub.window.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_popups_escaping-3.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-in-scroller-nested-4.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-nav-location-assign.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/historical.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-in-scroller-nested.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_028.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/srcdoc-lifecycle-crash-crbug-1472607.https.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_block_modals-4.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-nav-navigation-navigate.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_popups_nonescaping-1.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-display-none-still-loads-images.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_029.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_javascript_url_remove_srcdoc.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-top-navigation-child-delivered.tentative.sub.window.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_023.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/move_iframe_in_dom_04.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-inherit-to-blank-document-unsandboxed.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_016.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_popups_escaping-2.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_032.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_navigate_history_go_back.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_navigate_history_go_back-3.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_024.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_javascript_url_in_src.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-display-none-with-object.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-document-move-to-active-crash.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-referrerpolicy-change.sub.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_popups_nonescaping-3.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-append-to-child-document.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_navigate_descendants.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-load-event.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-hit-test-during-load-event-crash.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/srcdoc-anchor.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_allow_top_navigation-1.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/same-origin-contextual-fragment.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-multiple-queued-navigations.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_allow_top_navigation-2.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_anchor_download_block_downloads.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_navigate_ancestor-1.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-top-navigation-grandchild-unsandboxed-inherit.tentative.sub.window.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_005.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_anchor_download_allow_downloads.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-ascii-case-insensitive.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-document-move-crash.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-toggle-in-inactive-document-crash.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-nosrc.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-top-navigation-child-delivered-both.tentative.sub.window.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-modify-scrolling-attr-to-yes.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_004.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/cross_origin_parentage.sub.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_navigate_ancestor-2.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-to-eager.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_block_modals-1.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-inherit-to-blank-document-unsandboxed-frame.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-in-script-disabled-iframe.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_031.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-src-encoding.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/hittest-detached-iframe-crash.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/srcdoc_process_attributes.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_allow_script.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-in-scroller.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_javascript_url_initial_insertion.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-getSVGDocument-content-type.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-nav-location-replace-set-src.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_allow_top_navigation-3.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-simple-crash.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_allow_top_navigation_by_user_activation_without_user_gesture.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_block_modals-2.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_027.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-base-url-3.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_popups_escaping-1.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_window_open_download_block_downloads.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_011.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-top-navigation-grandchild-sandboxed.tentative.sub.window.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/srcdoc-removed-iframe-crash.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/content_document_changes_only_after_load_matures.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_javascript_url_loading_lazy.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-in-scroller-nested-5.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/src-repeated-in-ancestor.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/move_iframe_in_dom_01.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-in-scroller-horizontal.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_navigate_javascript_url.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_javascript_url_xhr.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-top-navigation-child-unsandboxed.tentative.sub.window.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_018.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-display-none-content-stays-editable.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_navigation_download_allow_downloads.sub.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-first-load-canceled-second-load-blank.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-with-base.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-multiple-times.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-top-navigation-grandchild-frame-allow-top.tentative.sub.window.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_030.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-in-scroller-nested-3.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-adopt-lazy-iframe-from-script-disabled-document.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-reload-location-reload.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_javascript_url_not_about_blank.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_window_open_download_allow_downloads.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_navigate_other_frame_popup.sub.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-history-pushState.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_javascript_url_form_submission.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_019.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/srcdoc_change_hash.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/move_iframe_in_dom_03.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-to-eager-srcdoc.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_014.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-error-status-fires-load.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-represent-nothing-02.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/document-getters-return-null-for-cross-origin.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-represent-nothing-04.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-network-error.sub.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-dimension.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-named-attribute-detached-context-crash.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-ignored-in-media-element.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-allowed-schemas.sub.window.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-document.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-javascript-url.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-hidden-attribute.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-svg-navigation-resets-size.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-represent-nothing-01.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-represent-nothing-03.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-in-object-fallback-image.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-getSVGDocument-content-type.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/historical.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-in-object-fallback-2.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-document-under-content-visibility-gbcr.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-in-object-fallback.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-document-under-content-visibility-focus.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-change-src-2.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-change-src.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-image-display-none-loading.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-image-only-for-print.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-getSVGDocument-content-type.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-param-url.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-image-click.sub.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-allowed-schemas.sub.window.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-ignored-in-media-element.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/usemap-casing.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-remove-param-crash.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/block-object-with-ruby-crash.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-constraint-validation.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/document-getters-return-null-for-cross-origin.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/historical.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-svg-only-for-print.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-events.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-image-display-none-loading-for-print.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-image-style-recalc-fallback.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-image-reattach-pending-load-crash.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-handler.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-in-object-fallback-2.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-construct-in-document-with-null-browsing-context-crash.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-fallback-failed-cross-origin-navigation.sub.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-javascript-url.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-in-display-none-load-event.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-setcustomvalidity.html`
- `external/wpt/html/capability-delegation/delegate-fullscreen-request-popup-same-origin.https.tentative.html`
- `external/wpt/html/capability-delegation/delegation-consumes-activation.https.tentative.html`
- `external/wpt/html/capability-delegation/frame-capability-delegation-popup-blocked.tentative.html`
- `external/wpt/html/capability-delegation/delegate-fullscreen-request-subframe-same-origin.https.tentative.html`
- `external/wpt/html/capability-delegation/delegate-fullscreen-request-popup-cross-origin.https.sub.tentative.html`
- `external/wpt/html/capability-delegation/delegate-fullscreen-request-subframe-cross-origin.https.sub.tentative.html`
- `external/wpt/html/capability-delegation/delegation-sender-checks.tentative.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-order.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-positive.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-zero.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-default-value.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-negative.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter-frame.html`
- `external/wpt/html/user-activation/no-activation-thru-escape-key.html`
- `external/wpt/html/user-activation/message-event-init.tentative.html`
- `external/wpt/html/user-activation/propagation-sameorigin.html`
- `external/wpt/html/user-activation/consumption-crossorigin.sub.html`
- `external/wpt/html/user-activation/propagation-same-and-cross-origin.sub.html`
- `external/wpt/html/user-activation/activation-trigger-keyboard-escape.html`
- `external/wpt/html/user-activation/iframe-navigated-by-itself-in-crossorigin-parent.html`
- `external/wpt/html/user-activation/propagation-crossorigin.sub.html`
- `external/wpt/html/user-activation/activation-trigger-pointerevent.html?mouse`
- `external/wpt/html/user-activation/iframe-navigated-to-inherited-origin.html?blob`
- `external/wpt/html/user-activation/iframe-traverse-to-entry-initiated-by-crossorigin-parent.html`
- `external/wpt/html/user-activation/iframe-navigated-by-crossorigin-parent.html`
- `external/wpt/html/user-activation/activation-trigger-touch.tentative.html`
- `external/wpt/html/user-activation/iframe-clicked-after-navigation-started.html`
- `external/wpt/html/user-activation/activation-trigger-keyboard-enter.html`
- `external/wpt/html/user-activation/message-event-activation-api-iframe-cross-origin.sub.tentative.html`
- `external/wpt/html/user-activation/user-activation-interface.html`
- `external/wpt/html/user-activation/chained-setTimeout.html`
- `external/wpt/html/user-activation/iframe-navigated-to-inherited-origin.html?srcdoc`
- `external/wpt/html/user-activation/consumption-sameorigin.html`
- `external/wpt/html/user-activation/iframe-sandboxed-navigated-by-itself.html`
- `external/wpt/html/user-activation/activation-trigger-mouse-right.html`
- `external/wpt/html/user-activation/iframe-navigated-to-inherited-origin.html?about-blank`
- `external/wpt/html/user-activation/navigation-state-reset-sameorigin.html`
- `external/wpt/html/user-activation/activation-trigger-mouse-left.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/has-with-is-child-combinator.html`
- `external/wpt/css/selectors/invalidation/location-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/not-001.html`
- `external/wpt/css/selectors/invalidation/host-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/first-child-last-child.html`
- `external/wpt/css/selectors/invalidation/defined.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/attribute-or-elemental-selectors-in-has.html`
- `external/wpt/css/selectors/invalidation/has-sibling-insertion-removal.html`
- `external/wpt/css/selectors/invalidation/child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute.html`
- `external/wpt/css/selectors/invalidation/negated-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-append-first-node.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/has-sibling.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/host-context-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-child-changes.html`
- `external/wpt/css/selectors/invalidation/input-in-range-in-has-with-readonly.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/class-id-attr.html`
- `external/wpt/css/selectors/invalidation/attribute-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/has-sibling-propagation.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-for-wiping-an-element.html`
- `external/wpt/css/selectors/invalidation/id-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/any-link-attribute-removal.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-subject-position.html`
- `external/wpt/css/selectors/invalidation/input-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-xhtml.xhtml`
- `external/wpt/css/selectors/invalidation/negated-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/sibling.html`
- `external/wpt/css/selectors/invalidation/user-valid-user-invalid.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-has.html`
- `external/wpt/css/selectors/invalidation/part-pseudo.html`
- `external/wpt/css/selectors/invalidation/crashtests/has-pseudoclass-only-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/nth-child-of-attribute-crash.html`
- `external/wpt/css/selectors/invalidation/option-disabled-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/part-dir.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/has-in-adjacent-position.html`
- `external/wpt/css/selectors/invalidation/nth-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/has-maybe-featureless.html`
- `external/wpt/css/selectors/invalidation/quirks-mode-stylesheet-dynamic-add-001.html`
- `external/wpt/css/selectors/invalidation/has-side-effect.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-first-in-sibling-chain.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/media-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/state-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/has-in-ancestor-position.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/has-pseudoclass-only.html`
- `external/wpt/css/selectors/invalidation/enabled-disabled.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-001-crash.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-003.html`
- `external/wpt/css/selectors/invalidation/subject-has-invalidation-with-display-none-anchor-element.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr-largedom.html`
- `external/wpt/css/selectors/invalidation/dir-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/sheet-attribute-selector.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree-002.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-002.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/media-loading-pseudo-classes-in-has.sub.html`
- `external/wpt/css/selectors/invalidation/is.html`
- `external/wpt/css/selectors/invalidation/open-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-in-sibling-position.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo-and-never-matching.html`
- `external/wpt/css/selectors/invalidation/any-link-pseudo.html`
- `external/wpt/css/selectors/invalidation/selectorText-dynamic-001.html`
- `external/wpt/css/selectors/invalidation/modal-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-document-element.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-004.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/focus-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-first-of-type-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-after-removing-non-first-element.html`
- `external/wpt/css/selectors/invalidation/has-unstyled.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-checked.html`
- `external/wpt/css/selectors/invalidation/where.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child-sibling-remove.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-complex.html`
- `external/wpt/css/selectors/invalidation/negated-last-of-type-invalidation.html`
- `external/wpt/css/selectors/invalidation/defined-in-has.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-003-crash.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-hover.html`
- `external/wpt/css/selectors/invalidation/negated-nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-of-namespace-class-invalidation-crash.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class.html`
- `external/wpt/css/selectors/invalidation/has-css-nesting-shared.html`
- `external/wpt/css/selectors/invalidation/target-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-non-identifying-compound-insertion.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-slot-reassignment.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-has.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-002.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/has-shared-argument-multiple-rules.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/input-in-range-with-disabled.html`
- `external/wpt/css/selectors/invalidation/has-in-is-non-subject-compound.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has-display-none.html`
- `external/wpt/css/selectors/invalidation/has-in-parent-position.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/input-in-range-disabled-crash.html`
- `external/wpt/css/selectors/invalidation/negated-has-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/user-action-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-multiple-document-elements.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-002-crash.html`
- `external/wpt/css/selectors/invalidation/has-with-not.html`
- `external/wpt/css/selectors/invalidation/has-with-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/has-custom-state-crash.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-is.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-headingoffset.html`
- `external/wpt/css/selectors/invalidation/hover-active-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/input-children-changed.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-is.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-001.html`
- `external/wpt/css/selectors/invalidation/part-lang.html`
- `external/wpt/css/selectors/invalidation/not-002.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-001.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element-subject-child-mutation.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/attribute.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute-xml.xhtml`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/fullscreen-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/placeholder-shown.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/typed-child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class.html`

</details>

## Regressions

**Not passed**: 494 tests ran as expected, 46 didn't: 45 of them also fail without the feature. New failures: external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-reload-navigation-reload.html

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-31 02:43 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

549 tests: 486 passed, 9 skipped, 8 expected failures, 45 known failures, 1 failed.

### Didn't pass or didn't run

- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-reload-navigation-reload.html`: **failed** (TIMEOUT CRASH). Crashed or leaked memory on one attempt (TIMEOUT CRASH). A retry that passes doesn't clear that.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [30660:2780:1230/164823.575:FATAL:content\renderer\render_frame_impl.cc:5361] DCHECK failed: IsMainFrame() || navigation_params-&gt;frame_load_type == WebFrameLoadType::kReplaceCurrentItem. 
  	base!base::debug::CollectStackTrace [0x7fff30a96195+15] (o:\base\debug\stack_trace_win.cc:428)
  	base!base::debug::StackTrace::StackTrace [0x7fff30a70e62+112] (o:\base\debug\stack_trace.cc:282)
  	base!logging::LogMessage::Flush [0x7fff308ceb7e+be] (o:\base\logging.cc:689)
  	base!logging::LogMessage::~LogMessage [0x7fff308cea59+19] (o:\base\logging.cc:678)
  	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7fff3089956a+5a] (o:\base\check.cc:187)
  	base!logging::CheckError::~CheckError [0x7fff30898bcc+2c] (o:\base\check.cc:352)
  	content!content::RenderFrameImpl::SynchronouslyCommitAboutBlankForBug778318 [0x7ffee88adbd9+259] (o:\content\renderer\render_frame_impl.cc:5370)
  	content!content::RenderFrameImpl::BeginNavigation [0x7ffee88ac2d2+13b2] (o:\content\renderer\render_frame_impl.cc:5305)
  	content_shell!content::WebFrameTestProxy::BeginNavigation [0x7ff6c4f08e2e+b8e] (o:\content\web_test\renderer\web_frame_test_proxy.cc:629)
  	blink_core!blink::LocalFrameClientImpl::BeginNavigation [0x7ffec56ca40f+151f]
  	blink_core!blink::FrameLoader::StartNavigation [0x7ffec6ac73f8+1b18]
  	blink_core!blink::LocalFrame::Navigate [0x7ffec55104ec+10c]
  	blink_core!blink::NavigationApi::PerformNonTraverseNavigation [0x7ffec6c20255+245]
  	blink_core!blink::NavigationApi::reload [0x7ffec6c20b24+3f4]</pre>

  </details>
- `external/wpt/html/user-activation/traverse-refetch-through-crossorigin-redirect.https.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a traversal whose re-fetch redirects cross-origin
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/navigation-api-entry-points.html?navigate`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/reload-sameorigin.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a reload
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/navigate-to-crossorigin-redirect.html?same-site`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/reload-of-crossorigin-redirected-entry.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a reload of an entry reached through a cross-origin redirection
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/replace-sameorigin.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a same-origin replace navigation
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/reload-of-crossorigin-initiated-entry.html?history-go-zero`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/reload-to-crossorigin.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a reload that redirects to a cross-origin document
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/traverse-after-crossorigin-redirect.https.html?no-store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/traverse-aborted-by-204.https.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation when a traversal is aborted by a 204 response
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/traverse-started-by-crossorigin-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a traversal a cross-origin iframe starts
    assert_equals: Transient bit of the document holding the iframe after the iframe was clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/navigate-to-crossorigin.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a navigation to a cross-origin document
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/navigation-api-entry-points.html?traverse`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/traverse-carry-over-before-pageshow.https.html?no-store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/iframe-recreated-by-traversal.https.html?no-store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/navigate-with-coop-group-switch.https.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/reload-through-crossorigin-redirect.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a reload through a cross-origin redirection
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/navigation-api-entry-points.html?traverse-to`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/navigate-sameorigin-chain.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a chain of same-origin navigations and a reload
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/traverse-to-sameorigin.https.html?no-store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/navigation-api-entry-points.html?reload`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/traverse-to-crossorigin.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a traversal to a cross-origin document
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/traverse-keeps-own-activation.https.html?store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/traverse-to-pushed-entry.https.html?no-store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/navigate-initiated-by-crossorigin.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a navigation initiated by a cross-origin window
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/navigation-api-entry-points.html?go-zero`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/traverse-to-pushed-entry.https.html?store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/traverse-forward-to-entry-initiated-by-crossorigin.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a forward traversal to an entry a cross-origin document navigated to
    assert_equals: Transient bit of the first document after it was clicked again expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/traverse-to-sameorigin.https.html?store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/traverse-to-entry-initiated-by-crossorigin.https.html?store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/traverse-same-document-keeps-activation.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation is kept across a traversal within one document
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_allow_top_navigation_by_user_activation_with_user_gesture.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/iframe-recreated-by-traversal.https.html?store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/semantics/embedded-content/the-iframe-element/bad-src-means-about-blank.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Testing location href of iframe with input src: http://:80/invalid-url
    Failed to read a named property &#39;href&#39; from &#39;Location&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/navigate-to-crossorigin-redirect.html?cross-site`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/traverse-carry-over-before-pageshow.https.html?store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/traverse-to-entry-initiated-by-crossorigin.https.html?no-store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/navigate-to-sameorigin-redirect.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a same-origin redirection
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/navigate-to-javascript-url.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a navigation to a javascript: URL
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/traverse-after-crossorigin-redirect.https.html?store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/reload-of-crossorigin-initiated-entry.html?location-reload`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/traverse-keeps-own-activation.https.html?no-store`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/user-activation/navigate-to-csp-sandboxed-document.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a navigation to a document sandboxed by Content-Security-Policy
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/navigate-to-sameorigin.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a same-origin navigation
    assert_equals: Transient bit after window clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/navigate-top-initiated-by-crossorigin-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] User activation propagation across a navigation of a top-level frame initiated by a cross-origin iframe
    assert_equals: Transient bit after iframe clicked expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/detached-iframe.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] navigator.userActivation retains state even if global is removed
    assert_true: isActive expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/activation-trigger-pointerevent.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/fullscreen/api/element-request-fullscreen-cross-origin.sub.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Element#requestFullscreen() works properly with a tree of cross-origin iframes
    assert_equals: Expected report for iframe &quot;C&quot; to have 1 events: [fullscreenchange] expected 1 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/user-activation/navigation-state-reset-crossorigin.sub.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Post-navigation state reset.
    assert_false: expected false got true
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-nav-link-click-fragment.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-top-close.sub.window.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Sandboxed iframe with allow-top-navigation can close top window
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_iframe_pdf_viewer.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002F740210D990 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/user-activation/activation-trigger-pointerevent.html?touch`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/fullscreen/api/keyboard-lock-cross-origin-iframe.sub.html`: **skipped**. Chromium's TestExpectations skips it (`crbug.com/515750300 external/wpt/fullscreen/api/keyboard-lock-cross-origin-iframe.sub.html [ Skip Timeout ]`)
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_021-manual.htm`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_020-manual.htm`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_010-manual.htm`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_006-manual.htm`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_022-manual.htm`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_007-manual.htm`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_008-manual.htm`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_003-manual.htm`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>486 passed</summary>

- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_navigation_download_block_downloads.sub.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_navigate_ancestor-2.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/cross-site/iframe-loading-lazy-in-scroller-far-cross-site.sub.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/cross-site/iframe-loading-lazy-siblings-cross-site.sub.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/cross-site/iframe-loading-lazy-multiple-queued-navigations-cross-site.sub.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/cross-site/iframe-loading-lazy-nested-cross-site.sub.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/cross-site/iframe-loading-lazy-cross-site.sub.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/cross-site/iframe-loading-lazy-in-scroller-cross-site.sub.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_popups_nonescaping-3.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-initially-empty-is-updated.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-src-encoding.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-synchronously-discard.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-load-event.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-eager.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_javascript_url_xhr.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/move_iframe_in_dom_02.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-nav-location-replace-set-src.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_navigate_history_go_back-3.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-with-base.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_navigate_ancestor-1.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-error-status-fires-load.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_005.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-inherit-to-blank-document-unsandboxed-frame.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-nav-location-assign.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-allow.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/srcdoc-attribute-reset.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-history-replaceState.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/srcdoc-lifecycle-crash-crbug-1472607.https.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_block_modals-2.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_navigation_download_allow_downloads.sub.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_027.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-top-navigation-grandchild-sandboxed-cross-origin-parent.tentative.sub.window.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_popups_escaping-1.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_javascript_url_not_about_blank.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-append-to-child-document.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-modify-scrolling-attr-to-yes.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-first-load-canceled-second-load-blank.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_018.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-in-scroller-nested-2.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-ascii-case-insensitive.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_javascript_url_in_src.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/cross-origin-to-whom-part-2.window.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_013.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_allow_script.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/move_iframe_in_dom_04.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-in-scroller-nested-5.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_030.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_011.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-network-error.sub.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_navigate_itself.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-nosrc.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_javascript_url_form_submission.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/cross-origin-to-whom.window.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-in-scroller-nested.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_javascript_url_01.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-base-url.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-document-move-to-active-crash.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_012.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-allowfullscreen.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/srcdoc-removed-iframe-crash.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-adopt-lazy-iframe-from-script-disabled-document.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/srcdoc-anchor.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/hittest-detached-iframe-crash.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-display-none-content-stays-editable.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_remove_src.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-to-eager.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_002.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_javascript_url_initial_insertion.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_023.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-multiple-queued-navigations.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-base-url-3.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/move-node-local-root.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/srcdoc_change_hash.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_025.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_024.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_navigate_descendants.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/cross_origin_parentage.sub.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-in-script-disabled-iframe.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-top-navigation-grandchild-unsandboxed-cross-origin-parent.tentative.sub.window.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-history-pushState.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_popups_escaping-2.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-hit-test-during-load-event-crash.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_javascript_url_loading_lazy.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-modify-scrolling-attr-to-no.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-top-navigation-grandchild-unsandboxed-inherit.tentative.sub.window.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-nav-link-click.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_026.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-case-insensitive.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-nav-location-replace-cross-origin.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/multiple-iframes-with-allow-scripts-crash.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_anchor_download_allow_downloads.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-in-scroller-far.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_navigate_history_go_forward.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-top-navigation-child-unsandboxed.tentative.sub.window.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_anchor_download_block_downloads.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-top-navigation-grandchild-sandboxed.tentative.sub.window.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-getSVGDocument-content-type.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/document-getters-return-null-for-cross-origin.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-nav-meta-refresh.optional.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-in-scroller-nested-4.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-to-eager-srcdoc.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_032.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/move-node-local-root-events-still-fire.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_allow_top_navigation-2.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_window_open_download_block_downloads.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_block_modals-3.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_popups_nonescaping-1.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_016.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_allow_top_navigation_by_user_activation_without_user_gesture.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/move_iframe_in_dom_01.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-in-scroller-horizontal.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/src-repeated-in-ancestor.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-multiple-times.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_029.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-in-scroller-horizontal-far.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-top-navigation-grandchild-frame-allow-top.tentative.sub.window.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_block_modals-1.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/move_iframe_in_dom_03.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_navigate_history_go_back.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-in-viewport-001.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_004.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_javascript_url_remove_srcdoc.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_popups_nonescaping-2.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_015.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_031.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-top-navigation-grandchild-allow-same-origin.tentative.sub.window.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/srcdoc_process_attributes.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-display-none-still-loads-images.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-top-navigation-child-cross-origin-frame.tentative.sub.window.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-top-navigation-child-delivered-both.tentative.sub.window.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/historical.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_navigate_other_frame_popup.sub.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_navigate_javascript_url.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_navigate_ancestor-1.sub.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_028.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-inherit-to-blank-document-unsandboxed.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_block_modals-4.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/same_origin_parentage.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-simple-crash.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-reload-location-reload.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-document-move-crash.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_allow_top_navigation-1.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_navigate_history_go_back-2.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_allow_top_navigation-3.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_019.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_window_open_download_allow_downloads.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-nav-window-open.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/same-origin-contextual-fragment.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-load-event.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-referrerpolicy-change.sub.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-nav-navigation-navigate.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-in-scroller.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_014.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-top-navigation-child-delivered.tentative.sub.window.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/content_document_changes_only_after_load_matures.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_001.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/change_parentage.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe_sandbox_popups_escaping-3.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox-toggle-in-inactive-document-crash.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-display-none-with-object.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/sandbox_017.htm`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-in-scroller-nested-3.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-nav-location-replace.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-base-url-2.html`
- `external/wpt/html/semantics/embedded-content/the-iframe-element/iframe-loading-lazy-nav-form-submit.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-svg-navigation-resets-size.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-named-attribute-detached-context-crash.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-getSVGDocument-content-type.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-represent-nothing-03.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-ignored-in-media-element.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/historical.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-represent-nothing-02.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-document-under-content-visibility-gbcr.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-dimension.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-in-object-fallback-2.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-javascript-url.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-in-object-fallback-image.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-represent-nothing-01.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-change-src-2.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/document-getters-return-null-for-cross-origin.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-change-src.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-document-under-content-visibility-focus.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-represent-nothing-04.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-in-object-fallback.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-hidden-attribute.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-allowed-schemas.sub.window.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-network-error.sub.html`
- `external/wpt/html/semantics/embedded-content/the-embed-element/embed-document.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-image-click.sub.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-constraint-validation.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-getSVGDocument-content-type.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/document-getters-return-null-for-cross-origin.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-image-reattach-pending-load-crash.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-remove-param-crash.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-handler.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-javascript-url.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-allowed-schemas.sub.window.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-svg-only-for-print.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-param-url.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/block-object-with-ruby-crash.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-fallback-failed-cross-origin-navigation.sub.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-setcustomvalidity.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-in-object-fallback-2.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-events.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/historical.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-construct-in-document-with-null-browsing-context-crash.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-in-display-none-load-event.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-attributes.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-image-only-for-print.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/usemap-casing.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-image-display-none-loading-for-print.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-image-style-recalc-fallback.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-ignored-in-media-element.html`
- `external/wpt/html/semantics/embedded-content/the-object-element/object-image-display-none-loading.html`
- `external/wpt/html/capability-delegation/delegation-sender-checks.tentative.html`
- `external/wpt/html/capability-delegation/delegate-fullscreen-request-popup-same-origin.https.tentative.html`
- `external/wpt/html/capability-delegation/frame-capability-delegation-popup-blocked.tentative.html`
- `external/wpt/html/capability-delegation/delegate-fullscreen-request-subframe-same-origin.https.tentative.html`
- `external/wpt/html/capability-delegation/delegation-consumes-activation.https.tentative.html`
- `external/wpt/html/capability-delegation/delegate-fullscreen-request-subframe-cross-origin.https.sub.tentative.html`
- `external/wpt/html/capability-delegation/delegate-fullscreen-request-popup-cross-origin.https.sub.tentative.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-zero.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-negative.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-order.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter-frame.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-default-value.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-positive.html`
- `external/wpt/html/user-activation/iframe-navigated-to-inherited-origin.html?srcdoc`
- `external/wpt/html/user-activation/activation-trigger-mouse-left.html`
- `external/wpt/html/user-activation/activation-trigger-keyboard-escape.html`
- `external/wpt/html/user-activation/iframe-sandboxed-navigated-by-itself.html`
- `external/wpt/html/user-activation/iframe-navigated-to-inherited-origin.html?blob`
- `external/wpt/html/user-activation/activation-trigger-touch.tentative.html`
- `external/wpt/html/user-activation/message-event-activation-api-iframe-cross-origin.sub.tentative.html`
- `external/wpt/html/user-activation/propagation-crossorigin.sub.html`
- `external/wpt/html/user-activation/iframe-traverse-to-entry-initiated-by-crossorigin-parent.html`
- `external/wpt/html/user-activation/consumption-sameorigin.html`
- `external/wpt/html/user-activation/iframe-navigated-by-itself-in-crossorigin-parent.html`
- `external/wpt/html/user-activation/chained-setTimeout.html`
- `external/wpt/html/user-activation/activation-trigger-pointerevent.html?mouse`
- `external/wpt/html/user-activation/iframe-clicked-after-navigation-started.html`
- `external/wpt/html/user-activation/propagation-sameorigin.html`
- `external/wpt/html/user-activation/user-activation-interface.html`
- `external/wpt/html/user-activation/consumption-crossorigin.sub.html`
- `external/wpt/html/user-activation/navigation-state-reset-sameorigin.html`
- `external/wpt/html/user-activation/activation-trigger-keyboard-enter.html`
- `external/wpt/html/user-activation/propagation-same-and-cross-origin.sub.html`
- `external/wpt/html/user-activation/iframe-navigated-to-inherited-origin.html?about-blank`
- `external/wpt/html/user-activation/no-activation-thru-escape-key.html`
- `external/wpt/html/user-activation/message-event-init.tentative.html`
- `external/wpt/html/user-activation/iframe-navigated-by-crossorigin-parent.html`
- `external/wpt/html/user-activation/activation-trigger-mouse-right.html`
- `external/wpt/fullscreen/api/document-exit-fullscreen-twice.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-and-remove.html`
- `external/wpt/fullscreen/api/document-exit-fullscreen-active-document.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-non-top.html`
- `external/wpt/fullscreen/api/fullscreen-request-preconditions.html`
- `external/wpt/fullscreen/api/document-fullscreen-enabled-setting-allowfullscreen-timing.sub.html`
- `external/wpt/fullscreen/api/document-fullscreen-keyboard-lock-multiple-elements.window.html`
- `external/wpt/fullscreen/api/fullscreen-hides-popovers.html`
- `external/wpt/fullscreen/api/historical.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-consume-user-activation.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-screen-size.https.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-two-elements.html`
- `external/wpt/fullscreen/api/document-fullscreen-enabled-cross-origin.sub.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-active-document.html`
- `external/wpt/fullscreen/api/fullscreen-reordering.html`
- `external/wpt/fullscreen/api/document-fullscreen-enabled-setting-allowfullscreen.sub.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-options.html`
- `external/wpt/fullscreen/api/document-fullscreen-element.html`
- `external/wpt/fullscreen/api/fullscreen-change-event-shape.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-without-user-activation.tentative.https.html`
- `external/wpt/fullscreen/api/element-ready-check-allowed-cross-origin.sub.html`
- `external/wpt/fullscreen/api/document-fullscreen-enabled-removing-allowfullscreen.sub.html`
- `external/wpt/fullscreen/api/document-exit-fullscreen-nested.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-timing.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-and-remove-iframe.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-and-move-to-iframe.html`
- `external/wpt/fullscreen/api/document-fullscreen-keyboard-lock-escape.window.html`
- `external/wpt/fullscreen/api/element-ready-check-not-in-document.html`
- `external/wpt/fullscreen/api/element-ready-allowed.html`
- `external/wpt/fullscreen/api/element-ready-check-fullscreen-element-sibling.html`
- `external/wpt/fullscreen/api/document-exit-fullscreen-nested-shadow-dom.html`
- `external/wpt/fullscreen/api/element-ready-check-containing-iframe.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-and-move-to-inactive-document-should-fail.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-dialog.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-svg-text.html`
- `external/wpt/fullscreen/api/element-ready-check-iframe-child.html`
- `external/wpt/fullscreen/api/fullscreen-exit-errors-and-async.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-not-allowed.html`
- `external/wpt/fullscreen/api/document-fullscreen-keyboard-lock-does-not-outlive-session.window.html`
- `external/wpt/fullscreen/api/document-fullscreen-enabled.html`
- `external/wpt/fullscreen/api/element-ready-check-fullscreen-iframe-child.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-twice.html`
- `external/wpt/fullscreen/api/element-ready-check-not-allowed-cross-origin.sub.html`
- `external/wpt/fullscreen/api/promises-reject.html`
- `external/wpt/fullscreen/api/element-request-fullscreen.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-svg-svg.html`
- `external/wpt/fullscreen/api/document-exit-fullscreen.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-and-remove-in-beforetoggle.tentative.html`
- `external/wpt/fullscreen/api/document-fullscreen-enabled-active-document.html`
- `external/wpt/fullscreen/api/shadowroot-fullscreen-element.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-namespaces.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-and-move.html`
- `external/wpt/fullscreen/api/document-exit-fullscreen-nested-in-direct-fullscreen-iframe.html`
- `external/wpt/fullscreen/api/promises-resolve.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-top.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-same-element.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-svg-rect.html`
- `external/wpt/fullscreen/api/document-exit-fullscreen-timing.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-after-error.html`
- `external/wpt/fullscreen/api/fullscreen-idl-getters.html`
- `external/wpt/fullscreen/api/document-fullscreen-keyboard-lock-shadowdom.window.html`
- `external/wpt/fullscreen/api/fullscreen-display-contents.html`
- `external/wpt/fullscreen/api/document-exit-fullscreen-nested-in-iframe.html`
- `external/wpt/fullscreen/api/document-onfullscreenerror.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-options.tentative.https.html`
- `external/wpt/fullscreen/api/element-request-fullscreen-and-exit-iframe.html`
- `external/wpt/fullscreen/api/navigate-iframe.sub.html`
- `external/wpt/fullscreen/api/permission.tentative.https.html`
- `external/wpt/fullscreen/api/document-fullscreen-keyboard-lock-change.window.html`
- `external/wpt/fullscreen/api/document-onfullscreenchange.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/crashtests/has-pseudoclass-only-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/nth-child-of-attribute-crash.html`
- `external/wpt/css/selectors/invalidation/negated-nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-of-namespace-class-invalidation-crash.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/sheet-attribute-selector.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-complex.html`
- `external/wpt/css/selectors/invalidation/part-lang.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-002.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/defined.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-has.html`
- `external/wpt/css/selectors/invalidation/any-link-attribute-removal.html`
- `external/wpt/css/selectors/invalidation/selectorText-dynamic-001.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/typed-child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/part-pseudo.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-shared-argument-multiple-rules.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/not-002.html`
- `external/wpt/css/selectors/invalidation/has-with-is-child-combinator.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-side-effect.html`
- `external/wpt/css/selectors/invalidation/location-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-for-wiping-an-element.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-document-element.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/input-in-range-with-disabled.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/has-append-first-node.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/input-in-range-in-has-with-readonly.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-first-in-sibling-chain.html`
- `external/wpt/css/selectors/invalidation/nth-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/has-in-adjacent-position.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-after-removing-non-first-element.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-002.html`
- `external/wpt/css/selectors/invalidation/user-valid-user-invalid.html`
- `external/wpt/css/selectors/invalidation/has-with-not.html`
- `external/wpt/css/selectors/invalidation/part-dir.html`
- `external/wpt/css/selectors/invalidation/open-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-child-changes.html`
- `external/wpt/css/selectors/invalidation/user-action-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-is.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/state-in-has.html`
- `external/wpt/css/selectors/invalidation/defined-in-has.html`
- `external/wpt/css/selectors/invalidation/has-non-identifying-compound-insertion.html`
- `external/wpt/css/selectors/invalidation/focus-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/negated-has-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/class-id-attr.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-maybe-featureless.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/has-in-parent-position.html`
- `external/wpt/css/selectors/invalidation/has-sibling-insertion-removal.html`
- `external/wpt/css/selectors/invalidation/has-css-nesting-shared.html`
- `external/wpt/css/selectors/invalidation/nth-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-slot-reassignment.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-001.html`
- `external/wpt/css/selectors/invalidation/host-context-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-003-crash.html`
- `external/wpt/css/selectors/invalidation/subject-has-invalidation-with-display-none-anchor-element.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute-xml.xhtml`
- `external/wpt/css/selectors/invalidation/input-in-range-disabled-crash.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-001-crash.html`
- `external/wpt/css/selectors/invalidation/id-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/sibling.html`
- `external/wpt/css/selectors/invalidation/has-custom-state-crash.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/has-in-sibling-position.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-003.html`
- `external/wpt/css/selectors/invalidation/host-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/has-in-is-non-subject-compound.html`
- `external/wpt/css/selectors/invalidation/has-sibling.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo-and-never-matching.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/media-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child-sibling-remove.html`
- `external/wpt/css/selectors/invalidation/modal-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/attribute.html`
- `external/wpt/css/selectors/invalidation/target-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/quirks-mode-stylesheet-dynamic-add-001.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree-002.html`
- `external/wpt/css/selectors/invalidation/where.html`
- `external/wpt/css/selectors/invalidation/has-unstyled.html`
- `external/wpt/css/selectors/invalidation/negated-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-001.html`
- `external/wpt/css/selectors/invalidation/option-disabled-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-complexity.html`
- `external/wpt/css/selectors/invalidation/attribute-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/placeholder-shown.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-subject-position.html`
- `external/wpt/css/selectors/invalidation/has-sibling-propagation.html`
- `external/wpt/css/selectors/invalidation/negated-first-of-type-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element-subject-child-mutation.html`
- `external/wpt/css/selectors/invalidation/has-with-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/dir-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-pseudoclass-only.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-checked.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/has-in-ancestor-position.html`
- `external/wpt/css/selectors/invalidation/hover-active-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/first-child-last-child.html`
- `external/wpt/css/selectors/invalidation/any-link-pseudo.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-headingoffset.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-is.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/attribute-or-elemental-selectors-in-has.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has-display-none.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-multiple-document-elements.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo.html`
- `external/wpt/css/selectors/invalidation/child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute.html`
- `external/wpt/css/selectors/invalidation/not-001.html`
- `external/wpt/css/selectors/invalidation/enabled-disabled.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-has.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-hover.html`
- `external/wpt/css/selectors/invalidation/input-children-changed.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-004.html`
- `external/wpt/css/selectors/invalidation/negated-last-of-type-invalidation.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-xhtml.xhtml`
- `external/wpt/css/selectors/invalidation/negated-nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/is.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/fullscreen-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/media-loading-pseudo-classes-in-has.sub.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-002-crash.html`
- `external/wpt/css/selectors/invalidation/input-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr-largedom.html`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No new parsing of untrusted input in C++ beyond keyword compares, URL completion of the poster/src, and the allow attribute through the existing PermissionsPolicyParser.
- The poster is fetched through the document's ResourceFetcher as an image request (normal CORS-free image semantics, CSP img-src applies), only while the element waits.
- The facade lives in a closed user agent shadow tree with aria-hidden content; author pages reach only ::poster-button styles.
- Activation passing uses a new LocalFrameHost message from the page's renderer.
- The browser process accepts it only for a direct child frame and only for fullscreen, payment and display-capture (anything else is a bad message), never for a time in the future, and gives it once, to the first document created in the child, for 5 seconds from the click.
- A frame can't get more than the page could already delegate with postMessage: no popups, no userActivation, consumable, only for features the allow attribute names.
- A compromised page renderer gains only a longer duration (5 seconds instead of 1) for what it could delegate already, and Permissions Policy is still checked.
- The first document also loses activation that the initial about:blank had.
- Waiting again for another origin (and always for opaque origins) keeps one click from contacting a second site.
- No script runs during style or layout: loads start from the click default handler, attribute changes or LocalFrame::Navigate, and the layout object is swapped by a forced reattach.
- While waiting nothing is fetched for the frame/plugin URL and the iframe stays about:blank.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
