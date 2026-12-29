# Pending forms patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-27 rebuilt this patch on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

191/194 proposal tests; web_tests: 13 tests ran as expected, 5 didn't: Unsteady: wpt_internal/pending-forms/idl.html. New failures: wpt_internal/pending-forms/targets-tab.https.html, wpt_internal/pending-forms/submitting.html, wpt_internal/pending-forms/singlesubmit.html, wpt_internal/pending-forms/replaced.https.html

Ran 2026-12-27 00:39 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

38 tests: 28 passed, 3 skipped, 1 unsteady proposal test, 6 failed.

#### Didn't pass or didn't run

- `pending-forms/tests/replaced.https.html`: **failed** (10/11 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a move to a fragment that a navigate listener takes over ends the submission
  promise_test: Unhandled rejection with value: object &quot;Error: Still waiting after several seconds: the intercepted move replaces the form&#39;s navigation (#submission-over, note; HTML, navigate to a fragment)&quot;</pre>

  </details>
- `pending-forms/tests/targets-tab.https.html`: **failed** (4/6 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a form that opens a new tab is submitting until the new tab has the response
  assert_equals: while the new tab waits for the response: the elements that match :submitting (#the-submitting-pseudo-class) expected &quot;f b&quot; but got &quot;&quot;
  FAIL  a form that opens a new tab is submitting for as long as the response takes
  assert_true: the state has no time limit: the form is submitting for as long as the new tab waits for the response (#submission-over), after 0 ms expected true got false</pre>

  </details>
- `wpt_internal/pending-forms/targets-tab.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a form that opens a new tab is submitting until the new tab has the response
    assert_equals: while the new tab waits for the response: the elements that match :submitting (#the-submitting-pseudo-class) expected &quot;f b&quot; but got &quot;&quot;
  [FAIL] a form that opens a new tab is submitting for as long as the response takes
    assert_true: the state has no time limit: the form is submitting for as long as the new tab waits for the response (#submission-over), after 0 ms expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/pending-forms/submitting.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a form whose target is a frame is submitting until the frame has its new document
    assert_equals: while the frame loads expected true but got false
  [FAIL] a 204 response ends the submission
    assert_equals: while waiting for the response expected true but got false
  [FAIL] a response that is a download ends the submission
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;body&#39;)&quot;
  [FAIL] stopping the navigation ends the submission
    assert_equals: while waiting for the response expected true but got false
  [FAIL] without the attribute, a second submission replaces the first
    assert_equals: the second submission replaced the first, and is still going expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/pending-forms/singlesubmit.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a form that really navigates is blocked, and unblocked when the page stays
    assert_equals: blocked while the browser waits expected 1 but got 2
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/pending-forms/replaced.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a move to a fragment that a navigate listener takes over ends the submission
    promise_test: Unhandled rejection with value: object &quot;Error: Still waiting after several seconds: the intercepted move replaces the form&#39;s navigation (#submission-over, note; HTML, navigate to a fragment)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/pending-forms/idl.html`: **unsteady proposal test** (FAIL PASS). This proposal's own test doesn't pass every time (FAIL PASS). The test and the patch are both checked against the spec.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003EFC02101690 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/pending-forms/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/pending-forms/manual/message-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/pending-forms/manual/over-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>28 passed</summary>

- `pending-forms/tests/algorithm.html` (17/17 subtests)
- `pending-forms/tests/blocking.html` (15/15 subtests)
- `pending-forms/tests/fully-active.html` (7/7 subtests)
- `pending-forms/tests/idl.html` (9/9 subtests)
- `pending-forms/tests/intercept.html` (8/8 subtests)
- `pending-forms/tests/message.html` (1/1 subtests)
- `pending-forms/tests/navigation-over.https.html` (10/10 subtests)
- `pending-forms/tests/refused.https.html` (7/7 subtests)
- `pending-forms/tests/selector.html` (10/10 subtests)
- `pending-forms/tests/singlesubmit.html` (9/9 subtests)
- `pending-forms/tests/submitting.html` (12/12 subtests)
- `pending-forms/tests/targets.https.html` (17/17 subtests)
- `pending-forms/tests/time-limit-start.html` (6/6 subtests)
- `pending-forms/tests/time-limit.html` (40/40 subtests)
- `pending-forms/tests/wait-until.html` (9/9 subtests)
- `wpt_internal/pending-forms/selector.html`
- `wpt_internal/pending-forms/targets.https.html`
- `wpt_internal/pending-forms/fully-active.html`
- `wpt_internal/pending-forms/wait-until.html`
- `wpt_internal/pending-forms/time-limit.html`
- `wpt_internal/pending-forms/edge-cases.html`
- `wpt_internal/pending-forms/message.html`
- `wpt_internal/pending-forms/time-limit-start.html`
- `wpt_internal/pending-forms/navigation-over.https.html`
- `wpt_internal/pending-forms/refused.https.html`
- `wpt_internal/pending-forms/intercept.html`
- `wpt_internal/pending-forms/algorithm.html`
- `wpt_internal/pending-forms/blocking.html`

</details>

### Memory safety: Not passed

- 378 tests ran as expected, 10 didn't: 4 of them also fail without the feature.
- Unsteady: external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html, wpt_internal/pending-forms/edge-cases.html.
- New failures: wpt_internal/pending-forms/singlesubmit.html, wpt_internal/pending-forms/targets-tab.https.html, wpt_internal/pending-forms/submitting.html, wpt_internal/pending-forms/replaced.https.html

Ran 2026-12-27 00:39 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

399 tests: 371 passed, 11 skipped, 7 expected failures, 4 known failures, 1 unsteady, 1 unsteady proposal test, 4 failed.

#### Didn't pass or didn't run

- `wpt_internal/pending-forms/replaced.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a move to a fragment that a navigate listener takes over ends the submission
    promise_test: Unhandled rejection with value: object &quot;Error: Still waiting after several seconds: the intercepted move replaces the form&#39;s navigation (#submission-over, note; HTML, navigate to a fragment)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/pending-forms/targets-tab.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a form that opens a new tab is submitting until the new tab has the response
    assert_equals: while the new tab waits for the response: the elements that match :submitting (#the-submitting-pseudo-class) expected &quot;f b&quot; but got &quot;&quot;
  [FAIL] a form that opens a new tab is submitting for as long as the response takes
    assert_true: the state has no time limit: the form is submitting for as long as the new tab waits for the response (#submission-over), after 0 ms expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/pending-forms/singlesubmit.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a form that really navigates is blocked, and unblocked when the page stays
    assert_equals: blocked while the browser waits expected 1 but got 2
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/pending-forms/submitting.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a form whose target is a frame is submitting until the frame has its new document
    assert_equals: while the frame loads expected true but got false
  [FAIL] a 204 response ends the submission
    assert_equals: while waiting for the response expected true but got false
  [FAIL] a response that is a download ends the submission
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;body&#39;)&quot;
  [FAIL] stopping the navigation ends the submission
    assert_equals: while waiting for the response expected true but got false
  [FAIL] without the attribute, a second submission replaces the first
    assert_equals: the second submission replaced the first, and is still going expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/pending-forms/edge-cases.html`: **unsteady proposal test** (FAIL PASS). This proposal's own test doesn't pass every time (FAIL PASS). The test and the patch are both checked against the spec.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC021016A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`: **unsteady** (TIMEOUT PASS). Failed, then passed when run again (TIMEOUT PASS). Not yet compared with the feature off.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC02134A90 URL: about:blank?reset-web-test
  #EOF</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-submit-samedocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when submitting a &lt;form&gt; element that navigates same-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-submit-crossdocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when submitting a &lt;form&gt; element that navigates cross-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-crossdocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when clicking on an &lt;a&gt; element that navigates cross-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when clicking on an &lt;a&gt; element that navigates same-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/form-submission-target/form-target-blank-useractivation-multi-globals.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/css/selectors/invalidation/has-complexity.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT CRASH PASS FAIL.
- `external/wpt/navigation-api/navigate-event/intercept-stops-ongoing-cross-document-navigation.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/navigation-api/navigate-event/reentry-from-focus-reset-navigate-api-tracker.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [59256:39120:1226/160833.074:FATAL:third_party\blink\renderer\core\navigation_api\navigation_api.cc:797] Check failed: !ongoing_api_method_tracker_. 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6753297ca+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff67534e96b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff67555c093+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff67555bb86+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::CheckLogMessage::~CheckLogMessage [0x7ff6755bc5c0+b0] (D:\src\chromium\src\base\check.cc:205)
  STDERR: 	content_shell!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7ff6755bbe9b+b] (D:\src\chromium\src\base\check.cc:378)
  STDERR: 	content_shell!blink::NavigationApi::DispatchNavigateEvent [0x7ff67dd12b8d+6c5d]
  STDERR: 	content_shell!blink::History::StateObjectAdded [0x7ff67f82ad38+5d8]
  STDERR: 	content_shell!blink::History::pushState [0x7ff67f82a53c+50c]</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/replaceState-inside-back-handler-infinite.optional.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught RangeError: Maximum call stack size exceeded.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/traverseTo-detach.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] event is canceled when an iframe is detached
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/signal-abort-reentry-navigate-api-tracker.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT CRASH.
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `wpt_internal/pending-forms/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/pending-forms/manual/message-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/pending-forms/manual/over-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>371 passed</summary>

- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-submit-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin-detached-handler.tentative.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-sameorigin-crossorigindomain.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-download.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-navigate-cross-site-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-fragment-via-navigate.html`
- `external/wpt/navigation-api/navigate-event/defaultPrevented-window-stop-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-replaceState-crash.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-location.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-same-document-preventDefault-multiple-windows.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-origin-cross-document-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/intercept-multiple-times.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-with-target.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-fragment-via-href.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-traverse.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-nested-navigateerror.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-null-or-undefined.html`
- `external/wpt/navigation-api/navigate-event/cross-origin-traversal-does-not-fire-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-get.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-single-handler.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-back.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-same-document.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/restore-after-bfcache.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-multiple-handlers.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-multiple-handlers-and-single-reject.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-restore-callback-abort.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-single-handler-reject.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-document-same-origin.html`
- `external/wpt/navigation-api/navigate-event/navigate-window-open.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-reload.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop-after-intercept.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-top-cancels-cross-document-child.html`
- `external/wpt/navigation-api/navigate-event/navigate-event-canintercept-cross-port.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-fragment.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-cross-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/document-open-after-replaceState.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-origin-cross-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-meta-refresh.html`
- `external/wpt/navigation-api/navigate-event/intercept-and-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-after-fragment.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-download-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-navigates-top-and-same-doc-child-and-cross-doc-child.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-reload.html`
- `external/wpt/navigation-api/navigate-event/intercept-popstate-no-handler.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-same-document.html`
- `external/wpt/navigation-api/navigate-event/intercept-no-beforeunload.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-dynamic-index.html`
- `external/wpt/navigation-api/navigate-event/intercept-popstate.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-returns-non-promise.html`
- `external/wpt/navigation-api/navigate-event/intercept-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-after-pushState.html`
- `external/wpt/navigation-api/navigate-event/intercept-on-synthetic-event.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-bfcache.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-download-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-url.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-same-document-preventDefault-then-traverseTo.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-navigation-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-replaceState.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-origin-focus-without-user-activation.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-traversal-during-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-same-document-in-iframe.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigatesuccess-cross-document.html`
- `external/wpt/navigation-api/navigate-event/intercept-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/potentially-reset-focus-no-document-element-crash.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-shadow-tree.html`
- `external/wpt/navigation-api/navigate-event/navigate-event-canintercept-should-compare-percent-encoded-username-and-password.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-navigate.html`
- `external/wpt/navigation-api/navigate-event/intercept-reject.html`
- `external/wpt/navigation-api/navigate-event/navigatesuccess-same-document.html`
- `external/wpt/navigation-api/navigate-event/intercept-history-replaceState.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-with-target.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-download.html`
- `external/wpt/navigation-api/navigate-event/intercept-navigation-back.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-back-forward.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-iframe-same-document-preventDefault-then-retry.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-opaque-origin.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/replaceState-inside-back-handler.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-traversal-during-onnavigate-should-reject.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-noop.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-intercept.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-iframe-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-go-0.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-with-target-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-to-javascript.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-detach-in-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/same-url-replace-cross-document.html`
- `external/wpt/navigation-api/navigate-event/same-url-replace-same-document.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-throws.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/navigate-to-srcdoc.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-requestSubmit.html`
- `external/wpt/navigation-api/navigate-event/navigate-window-open-self.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-cross-origin-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/dangling-navigate-event-after-bfcache-restore.html`
- `external/wpt/navigation-api/navigate-event/cross-origin-traversal-redirect.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-detached-iframe.tentative.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-cross-document.html`
- `external/wpt/navigation-api/navigate-event/event-constructor.html`
- `external/wpt/navigation-api/navigate-event/intercept-detach-multiple.html`
- `external/wpt/navigation-api/navigate-event/intercept-multiple-times-reject.html`
- `external/wpt/navigation-api/navigate-event/defaultPrevented-navigation-preempted.html`
- `external/wpt/navigation-api/navigate-event/navigate-location.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-after-detach.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-fragment.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-cross-origin.sub.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-cross-site-iframe-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-get-sourceElement.html`
- `external/wpt/navigation-api/navigate-event/navigate-form.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-onformdata-navigate-crash.html`
- `external/wpt/navigation-api/navigate-event/intercept-detach.html`
- `external/wpt/navigation-api/navigate-event/intercept-resolve.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-cross-document.html`
- `external/wpt/navigation-api/navigate-event/intercepted-navigation-after-bfcache-restore.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop-in-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/intercept-same-document-history-back.html`
- `external/wpt/navigation-api/navigate-event/intercept-canceled-event.html`
- `external/wpt/navigation-api/navigate-event/navigate-iframe-location.html`
- `external/wpt/css/selectors/invalidation/crashtests/nth-child-of-attribute-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/has-pseudoclass-only-crash.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-004.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-hover.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/media-loading-pseudo-classes-in-has.sub.html`
- `external/wpt/css/selectors/invalidation/negated-last-of-type-invalidation.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/defined-in-has.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element-subject-child-mutation.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-document-element.html`
- `external/wpt/css/selectors/invalidation/typed-child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/first-child-last-child.html`
- `external/wpt/css/selectors/invalidation/placeholder-shown.html`
- `external/wpt/css/selectors/invalidation/defined.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-complex.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-xhtml.xhtml`
- `external/wpt/css/selectors/invalidation/where.html`
- `external/wpt/css/selectors/invalidation/negated-has-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-first-in-sibling-chain.html`
- `external/wpt/css/selectors/invalidation/fullscreen-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/attribute.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo-and-never-matching.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has-display-none.html`
- `external/wpt/css/selectors/invalidation/not-001.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-pseudoclass-only.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-checked.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/input-children-changed.html`
- `external/wpt/css/selectors/invalidation/class-id-attr.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-002-crash.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-001.html`
- `external/wpt/css/selectors/invalidation/has-side-effect.html`
- `external/wpt/css/selectors/invalidation/negated-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/not-002.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/input-in-range-in-has-with-readonly.html`
- `external/wpt/css/selectors/invalidation/modal-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/id-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/open-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-multiple-document-elements.html`
- `external/wpt/css/selectors/invalidation/input-in-range-with-disabled.html`
- `external/wpt/css/selectors/invalidation/has-append-first-node.html`
- `external/wpt/css/selectors/invalidation/host-context-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/any-link-attribute-removal.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-after-removing-non-first-element.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree-002.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-non-identifying-compound-insertion.html`
- `external/wpt/css/selectors/invalidation/user-valid-user-invalid.html`
- `external/wpt/css/selectors/invalidation/has-with-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/nth-of-namespace-class-invalidation-crash.html`
- `external/wpt/css/selectors/invalidation/dir-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/input-in-range-disabled-crash.html`
- `external/wpt/css/selectors/invalidation/part-pseudo.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-headingoffset.html`
- `external/wpt/css/selectors/invalidation/attribute-or-elemental-selectors-in-has.html`
- `external/wpt/css/selectors/invalidation/part-lang.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class.html`
- `external/wpt/css/selectors/invalidation/target-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/quirks-mode-stylesheet-dynamic-add-001.html`
- `external/wpt/css/selectors/invalidation/attribute-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/has-custom-state-crash.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/has-maybe-featureless.html`
- `external/wpt/css/selectors/invalidation/negated-nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/user-action-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/input-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/focus-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/enabled-disabled.html`
- `external/wpt/css/selectors/invalidation/option-disabled-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-is.html`
- `external/wpt/css/selectors/invalidation/subject-has-invalidation-with-display-none-anchor-element.html`
- `external/wpt/css/selectors/invalidation/host-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child-sibling-remove.html`
- `external/wpt/css/selectors/invalidation/has-css-nesting-shared.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-002.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-003-crash.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-003.html`
- `external/wpt/css/selectors/invalidation/media-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-slot-reassignment.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-001.html`
- `external/wpt/css/selectors/invalidation/negated-first-of-type-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/has-sibling.html`
- `external/wpt/css/selectors/invalidation/sibling.html`
- `external/wpt/css/selectors/invalidation/location-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/selectorText-dynamic-001.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree.html`
- `external/wpt/css/selectors/invalidation/has-with-is-child-combinator.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/has-in-adjacent-position.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/has-in-is-non-subject-compound.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-has.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-subject-position.html`
- `external/wpt/css/selectors/invalidation/is.html`
- `external/wpt/css/selectors/invalidation/has-in-sibling-position.html`
- `external/wpt/css/selectors/invalidation/negated-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-is.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/has-in-ancestor-position.html`
- `external/wpt/css/selectors/invalidation/sheet-attribute-selector.html`
- `external/wpt/css/selectors/invalidation/has-in-parent-position.html`
- `external/wpt/css/selectors/invalidation/has-sibling-propagation.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-for-wiping-an-element.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-001-crash.html`
- `external/wpt/css/selectors/invalidation/has-with-not.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-child-changes.html`
- `external/wpt/css/selectors/invalidation/state-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/part-dir.html`
- `external/wpt/css/selectors/invalidation/has-sibling-insertion-removal.html`
- `external/wpt/css/selectors/invalidation/has-shared-argument-multiple-rules.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/any-link-pseudo.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-002.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr-largedom.html`
- `external/wpt/css/selectors/invalidation/hover-active-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child.html`
- `external/wpt/css/selectors/invalidation/negated-nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-unstyled.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute-xml.xhtml`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html` (TIMEOUT (alone: PASS))
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-button-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-base-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-input-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/form-target-request-header.html`
- `external/wpt/html/semantics/forms/form-submission-target/form-target-iframe.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-form-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/form-target-blank-useractivation.html`
- `wpt_internal/pending-forms/wait-until.html`
- `wpt_internal/pending-forms/idl.html`
- `wpt_internal/pending-forms/fully-active.html`
- `wpt_internal/pending-forms/targets.https.html`
- `wpt_internal/pending-forms/refused.https.html`
- `wpt_internal/pending-forms/blocking.html`
- `wpt_internal/pending-forms/intercept.html`
- `wpt_internal/pending-forms/selector.html`
- `wpt_internal/pending-forms/navigation-over.https.html`
- `wpt_internal/pending-forms/time-limit-start.html`
- `wpt_internal/pending-forms/message.html`
- `wpt_internal/pending-forms/time-limit.html`
- `wpt_internal/pending-forms/algorithm.html`
- `fast/forms/submit/submit-appearance-basic.html`
- `fast/forms/submit/submit-focus-by-mouse.html`

</details>

### Regressions: Passed

366 tests ran as expected, 4 didn't: 4 of them also fail without the feature.

Ran 2026-12-27 00:39 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

378 tests: 360 passed, 8 skipped, 6 expected failures, 4 known failures.

#### Didn't pass or didn't run

- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when clicking on an &lt;a&gt; element that navigates same-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-crossdocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when clicking on an &lt;a&gt; element that navigates cross-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-submit-crossdocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when submitting a &lt;form&gt; element that navigates cross-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-submit-samedocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when submitting a &lt;form&gt; element that navigates same-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/intercept-stops-ongoing-cross-document-navigation.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/navigation-api/navigate-event/traverseTo-detach.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] event is canceled when an iframe is detached
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/reentry-from-focus-reset-navigate-api-tracker.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [7636:24536:1226/154727.198:FATAL:third_party\blink\renderer\core\navigation_api\navigation_api.cc:797] Check failed: !ongoing_api_method_tracker_. 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fff46086195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fff46060e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fff45ebeb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fff45ebea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::CheckLogMessage::~CheckLogMessage [0x7fff45e891db+5b] (o:\base\check.cc:205)
  STDERR: 	base!logging::CheckNoreturnError::~CheckNoreturnError [0x7fff45e88c4b+b] (o:\base\check.cc:373)
  STDERR: 	blink_core!blink::NavigationApi::DispatchNavigateEvent [0x7ffee4b2234d+38ad]
  STDERR: 	blink_core!blink::History::StateObjectAdded [0x7ffee342b3b8+438]
  STDERR: 	blink_core!blink::History::pushState [0x7ffee342aedc+1cc]
  STDERR: 	blink_core!blink::V8History::InstallUnconditionalProperties [0x7ffee5e6d614+1374]
  STDERR: 	v8!Builtins_CallApiCallbackGeneric [0x7ffedd70d3a0+a0]
  STDERR: 	v8!Builtins_InterpreterEntryTrampoline [0x7ffedd70ace9+169]</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/replaceState-inside-back-handler-infinite.optional.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught RangeError: Maximum call stack size exceeded.</pre>

  </details>
- `external/wpt/html/semantics/forms/form-submission-target/form-target-blank-useractivation-multi-globals.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/navigation-api/navigate-event/signal-abort-reentry-navigate-api-tracker.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: CRASH TIMEOUT.
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>360 passed</summary>

- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin-detached-handler.tentative.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-submit-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-sameorigin-crossorigindomain.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-dynamic-index.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-opaque-origin.html`
- `external/wpt/navigation-api/navigate-event/navigate-to-javascript.html`
- `external/wpt/navigation-api/navigate-event/dangling-navigate-event-after-bfcache-restore.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-onformdata-navigate-crash.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-fragment-via-navigate.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-throws.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-fragment.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-returns-non-promise.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/defaultPrevented-window-stop-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-restore-callback-abort.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/restore-after-bfcache.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-multiple-handlers.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-single-handler.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-back.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-same-document.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-multiple-handlers-and-single-reject.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-single-handler-reject.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-origin-cross-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-location.html`
- `external/wpt/navigation-api/navigate-event/intercept-multiple-times-reject.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-cross-origin-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/intercept-multiple-times.html`
- `external/wpt/navigation-api/navigate-event/intercept-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/intercept-detach-multiple.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-cross-document.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-detach-in-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/defaultPrevented-navigation-preempted.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-reload.html`
- `external/wpt/navigation-api/navigate-event/intercept-on-synthetic-event.html`
- `external/wpt/navigation-api/navigate-event/intercepted-navigation-after-bfcache-restore.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-after-pushState.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-traversal-during-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/intercept-no-beforeunload.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-with-target.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-noop.html`
- `external/wpt/navigation-api/navigate-event/navigate-form.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-iframe-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-event-canintercept-cross-port.html`
- `external/wpt/navigation-api/navigate-event/cross-origin-traversal-does-not-fire-navigate.html`
- `external/wpt/navigation-api/navigate-event/event-constructor.html`
- `external/wpt/navigation-api/navigate-event/intercept-resolve.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-go-0.html`
- `external/wpt/navigation-api/navigate-event/navigate-event-canintercept-should-compare-percent-encoded-username-and-password.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-bfcache.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-fragment-via-href.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-url.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-fragment.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-get.html`
- `external/wpt/navigation-api/navigate-event/intercept-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-download-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-origin-focus-without-user-activation.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-same-document-preventDefault-multiple-windows.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-nested-navigateerror.html`
- `external/wpt/navigation-api/navigate-event/intercept-same-document-history-back.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-with-target-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-iframe-location.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-download.html`
- `external/wpt/navigation-api/navigate-event/intercept-detach.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-location.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-download-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-top-cancels-cross-document-child.html`
- `external/wpt/navigation-api/navigate-event/intercept-and-navigate.html`
- `external/wpt/navigation-api/navigate-event/intercept-popstate-no-handler.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-cross-site-iframe-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-same-document-preventDefault-then-traverseTo.html`
- `external/wpt/navigation-api/navigate-event/intercept-history-replaceState.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop-after-intercept.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-cross-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-cross-document.html`
- `external/wpt/navigation-api/navigate-event/potentially-reset-focus-no-document-element-crash.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-requestSubmit.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-navigates-top-and-same-doc-child-and-cross-doc-child.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-same-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-navigation-navigate.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-null-or-undefined.html`
- `external/wpt/navigation-api/navigate-event/navigatesuccess-same-document.html`
- `external/wpt/navigation-api/navigate-event/intercept-reject.html`
- `external/wpt/navigation-api/navigate-event/replaceState-inside-back-handler.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-traversal-during-onnavigate-should-reject.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-meta-refresh.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-after-fragment.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-after-detach.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-iframe-same-document-preventDefault-then-retry.html`
- `external/wpt/navigation-api/navigate-event/navigate-window-open-self.html`
- `external/wpt/navigation-api/navigate-event/intercept-popstate.html`
- `external/wpt/navigation-api/navigate-event/navigate-window-open.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-document-same-origin.html`
- `external/wpt/navigation-api/navigate-event/cross-origin-traversal-redirect.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-replaceState.html`
- `external/wpt/navigation-api/navigate-event/navigatesuccess-cross-document.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop-in-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-shadow-tree.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-navigate-cross-site-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-get-sourceElement.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-download.html`
- `external/wpt/navigation-api/navigate-event/same-url-replace-same-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-traverse.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-intercept.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-with-target.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-detached-iframe.tentative.html`
- `external/wpt/navigation-api/navigate-event/intercept-navigation-back.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-back-forward.html`
- `external/wpt/navigation-api/navigate-event/navigate-to-srcdoc.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-reload.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-cross-origin.sub.html`
- `external/wpt/navigation-api/navigate-event/intercept-canceled-event.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-replaceState-crash.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-same-document-in-iframe.html`
- `external/wpt/navigation-api/navigate-event/document-open-after-replaceState.html`
- `external/wpt/navigation-api/navigate-event/same-url-replace-cross-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-origin-cross-document-userInitiated.html`
- `external/wpt/css/selectors/invalidation/crashtests/has-pseudoclass-only-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/nth-child-of-attribute-crash.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-for-wiping-an-element.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-003.html`
- `external/wpt/css/selectors/invalidation/nth-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/input-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-sibling.html`
- `external/wpt/css/selectors/invalidation/state-in-has.html`
- `external/wpt/css/selectors/invalidation/user-action-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/host-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-002.html`
- `external/wpt/css/selectors/invalidation/dir-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/defined-in-has.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-003-crash.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child-sibling-remove.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-subject-position.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree.html`
- `external/wpt/css/selectors/invalidation/media-loading-pseudo-classes-in-has.sub.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-after-removing-non-first-element.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-has.html`
- `external/wpt/css/selectors/invalidation/has-shared-argument-multiple-rules.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-side-effect.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/has-in-adjacent-position.html`
- `external/wpt/css/selectors/invalidation/has-in-ancestor-position.html`
- `external/wpt/css/selectors/invalidation/negated-last-of-type-invalidation.html`
- `external/wpt/css/selectors/invalidation/negated-has-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/has-with-not.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/input-in-range-in-has-with-readonly.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-002.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/sheet-attribute-selector.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/attribute-or-elemental-selectors-in-has.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-document-element.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-custom-state-crash.html`
- `external/wpt/css/selectors/invalidation/has-pseudoclass-only.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element-subject-child-mutation.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-001.html`
- `external/wpt/css/selectors/invalidation/subject-has-invalidation-with-display-none-anchor-element.html`
- `external/wpt/css/selectors/invalidation/nth-of-namespace-class-invalidation-crash.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-has.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/has-css-nesting-shared.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute-xml.xhtml`
- `external/wpt/css/selectors/invalidation/not-001.html`
- `external/wpt/css/selectors/invalidation/negated-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/target-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-004.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/location-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/fullscreen-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/part-pseudo.html`
- `external/wpt/css/selectors/invalidation/is.html`
- `external/wpt/css/selectors/invalidation/option-disabled-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-checked.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-child-changes.html`
- `external/wpt/css/selectors/invalidation/quirks-mode-stylesheet-dynamic-add-001.html`
- `external/wpt/css/selectors/invalidation/has-unstyled.html`
- `external/wpt/css/selectors/invalidation/nth-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/has-sibling-propagation.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-complex.html`
- `external/wpt/css/selectors/invalidation/id-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/enabled-disabled.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/class-id-attr.html`
- `external/wpt/css/selectors/invalidation/where.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/has-in-is-non-subject-compound.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-multiple-document-elements.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree-002.html`
- `external/wpt/css/selectors/invalidation/child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/focus-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has-display-none.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo-and-never-matching.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-is.html`
- `external/wpt/css/selectors/invalidation/attribute-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/input-children-changed.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/has-maybe-featureless.html`
- `external/wpt/css/selectors/invalidation/has-in-parent-position.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/first-child-last-child.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-slot-reassignment.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-001.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-headingoffset.html`
- `external/wpt/css/selectors/invalidation/part-lang.html`
- `external/wpt/css/selectors/invalidation/typed-child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-first-in-sibling-chain.html`
- `external/wpt/css/selectors/invalidation/negated-nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/part-dir.html`
- `external/wpt/css/selectors/invalidation/has-in-sibling-position.html`
- `external/wpt/css/selectors/invalidation/attribute.html`
- `external/wpt/css/selectors/invalidation/has-append-first-node.html`
- `external/wpt/css/selectors/invalidation/placeholder-shown.html`
- `external/wpt/css/selectors/invalidation/input-in-range-with-disabled.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class.html`
- `external/wpt/css/selectors/invalidation/defined.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-sibling-insertion-removal.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-001-crash.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-is.html`
- `external/wpt/css/selectors/invalidation/hover-active-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-with-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-hover.html`
- `external/wpt/css/selectors/invalidation/negated-first-of-type-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/any-link-attribute-removal.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-002-crash.html`
- `external/wpt/css/selectors/invalidation/has-non-identifying-compound-insertion.html`
- `external/wpt/css/selectors/invalidation/not-002.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/selectorText-dynamic-001.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/has-with-is-child-combinator.html`
- `external/wpt/css/selectors/invalidation/sibling.html`
- `external/wpt/css/selectors/invalidation/modal-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/media-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/host-context-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/open-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr-largedom.html`
- `external/wpt/css/selectors/invalidation/user-valid-user-invalid.html`
- `external/wpt/css/selectors/invalidation/has-complexity.html`
- `external/wpt/css/selectors/invalidation/any-link-pseudo.html`
- `external/wpt/css/selectors/invalidation/input-in-range-disabled-crash.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-xhtml.xhtml`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-button-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-input-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/form-target-blank-useractivation.html`
- `external/wpt/html/semantics/forms/form-submission-target/form-target-request-header.html`
- `external/wpt/html/semantics/forms/form-submission-target/form-target-iframe.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-form-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-base-target.html`
- `fast/forms/submit/submit-focus-by-mouse.html`
- `fast/forms/submit/submit-appearance-basic.html`

</details>

### Security review: Passed

- No new IPC, and nothing crosses a process boundary.
- The patch only reads loading-state messages that the browser already sends (RemoteFrame::DidStartLoading and DidStopLoading).
- The page can't influence them beyond navigating its own frames.
- Parsing: the singlesubmit duration parser walks a WTF String by index with bounds checks (position &lt; length before every access) and keeps its numbers in doubles.
- Very large values make a long limit, which is clamped through base::Seconds' saturation and never scheduled beyond a day.
- Lifetimes: every object is Oilpan-managed (Member and HeapVector, all traced).
- The registry of watched navigations is a Persistent HeapHashSet with strong members.
- Entries are removed when the navigation ends, the target frame detaches, or the remote fallback fires, so nothing dangles.
- If a document dies first, an entry can keep its frame alive until then.
- Hooks run on paths that forbid script (frame detach, commit, abort) and only change pending-submission state, schedule style invalidation and mark AX objects dirty.
- They run no script.
- Promise reactions to waitUntil() run in the page's own world.
- Cross-origin: a target that is hidden from the form, such as a window that shows another origin or a frame inside a cross-origin frame, ends the state as soon as its navigation begins, so the page learns nothing about its response.
- For a cross-origin iframe directly in the page, the end tells the page about what the frame's load event already does.
- For noopener new tabs the state ends at once.
- The validation bubble shows a fixed browser string, and script can't make it appear without a trusted user press.
- Independent review: ok after two fixes (a sorted-map conflict when stacked, and a registry entry that could keep a detached form's document alive).
- Every hold on a navigation is released when the navigation commits, is dropped, stopped, replaced or detached, after a 10-second remote fallback, or when the form's document is destroyed, and the registry can't keep frames or documents alive.
- waitUntil() works only on trusted submit events while they are being dispatched, and the 'still being sent' bubble shows only for a fresh trusted press, with fixed text and no change of focus.
- Independent review of the hidden-from-the-form change: ok after one fix (a form moved into a document without a frame is now treated as hidden).
- When a submission's navigation begins, a target that is cross-origin to the form, isn't the form's own frame or an ancestor, and isn't in a same-origin document releases the hold at once, so form.submitting and :submitting can't reveal when another origin's window got its response or finished loading.
- Independent review of the frameless-form narrowing (58d37b9): ok after one fix; an unknown origin counts as hidden, so the form can't reveal when a cross-origin target gets its response.

Ran 2026-12-27 00:39 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Not passed**: 191/194 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: New failures: wpt_internal/pending-forms/edge-cases.html, wpt_internal/pending-forms/replaced.https.html, wpt_internal/pending-forms/singlesubmit.html, wpt_internal/pending-forms/submitting.html, wpt_internal/pending-forms/targets-tab.https.html. 13 of the patch's 18 own web test files pass.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/pending-forms`.

Ran 2026-12-26 08:45 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

22 tests: 15 passed, 7 failed.

### Didn't pass or didn't run

- `pending-forms/tests/replaced.https.html`: **failed** (10/11 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a move to a fragment that a navigate listener takes over ends the submission
  promise_test: Unhandled rejection with value: object &quot;Error: Still waiting after several seconds: the intercepted move replaces the form&#39;s navigation (#submission-over, note; HTML, navigate to a fragment)&quot;</pre>

  </details>
- `pending-forms/tests/targets-tab.https.html`: **failed** (4/6 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a form that opens a new tab is submitting until the new tab has the response
  assert_equals: while the new tab waits for the response: the elements that match :submitting (#the-submitting-pseudo-class) expected &quot;f b&quot; but got &quot;&quot;
  FAIL  a form that opens a new tab is submitting for as long as the response takes
  assert_true: the state has no time limit: the form is submitting for as long as the new tab waits for the response (#submission-over), after 0 ms expected true got false</pre>

  </details>
- `wpt_internal/pending-forms/edge-cases.html`: **failed** (FAIL). The file gave no test results in Chromium's own test runner.
- `wpt_internal/pending-forms/replaced.https.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] a move to a fragment that a navigate listener takes over ends the submission
    promise_test: Unhandled rejection with value: object &quot;Error: Still waiting after several seconds: the intercepted move replaces the form&#39;s navigation (#submission-over, note; HTML, navigate to a fragment)&quot;</pre>

  </details>
- `wpt_internal/pending-forms/singlesubmit.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] a form that really navigates is blocked, and unblocked when the page stays
    assert_equals: blocked while the browser waits expected 1 but got 2</pre>

  </details>
- `wpt_internal/pending-forms/submitting.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] a form whose target is a frame is submitting until the frame has its new document
    assert_equals: while the frame loads expected true but got false
  [FAIL] a 204 response ends the submission
    assert_equals: while waiting for the response expected true but got false
  [FAIL] a response that is a download ends the submission
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;body&#39;)&quot;
  [FAIL] stopping the navigation ends the submission
    assert_equals: while waiting for the response expected true but got false
  [FAIL] without the attribute, a second submission replaces the first
    assert_equals: the second submission replaced the first, and is still going expected true but got false</pre>

  </details>
- `wpt_internal/pending-forms/targets-tab.https.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] a form that opens a new tab is submitting until the new tab has the response
    assert_equals: while the new tab waits for the response: the elements that match :submitting (#the-submitting-pseudo-class) expected &quot;f b&quot; but got &quot;&quot;
  [FAIL] a form that opens a new tab is submitting for as long as the response takes
    assert_true: the state has no time limit: the form is submitting for as long as the new tab waits for the response (#submission-over), after 0 ms expected true got false</pre>

  </details>

<details markdown="1"><summary>15 passed</summary>

- `pending-forms/tests/algorithm.html` (17/17 subtests)
- `pending-forms/tests/blocking.html` (15/15 subtests)
- `pending-forms/tests/fully-active.html` (7/7 subtests)
- `pending-forms/tests/idl.html` (9/9 subtests)
- `pending-forms/tests/intercept.html` (8/8 subtests)
- `pending-forms/tests/message.html` (1/1 subtests)
- `pending-forms/tests/navigation-over.https.html` (10/10 subtests)
- `pending-forms/tests/refused.https.html` (7/7 subtests)
- `pending-forms/tests/selector.html` (10/10 subtests)
- `pending-forms/tests/singlesubmit.html` (9/9 subtests)
- `pending-forms/tests/submitting.html` (12/12 subtests)
- `pending-forms/tests/targets.https.html` (17/17 subtests)
- `pending-forms/tests/time-limit-start.html` (6/6 subtests)
- `pending-forms/tests/time-limit.html` (40/40 subtests)
- `pending-forms/tests/wait-until.html` (9/9 subtests)

</details>

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Pending**

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

This check is still running, or hasn't run yet for this version of the patch.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No new IPC, and nothing crosses a process boundary.
- The patch only reads loading-state messages that the browser already sends (RemoteFrame::DidStartLoading and DidStopLoading).
- The page can't influence them beyond navigating its own frames.
- Parsing: the singlesubmit duration parser walks a WTF String by index with bounds checks (position &lt; length before every access) and keeps its numbers in doubles.
- Very large values make a long limit, which is clamped through base::Seconds' saturation and never scheduled beyond a day.
- Lifetimes: every object is Oilpan-managed (Member and HeapVector, all traced).
- The registry of watched navigations is a Persistent HeapHashSet with strong members.
- Entries are removed when the navigation ends, the target frame detaches, or the remote fallback fires, so nothing dangles.
- If a document dies first, an entry can keep its frame alive until then.
- Hooks run on paths that forbid script (frame detach, commit, abort) and only change pending-submission state, schedule style invalidation and mark AX objects dirty.
- They run no script.
- Promise reactions to waitUntil() run in the page's own world.
- Cross-origin: a target that is hidden from the form, such as a window that shows another origin or a frame inside a cross-origin frame, ends the state as soon as its navigation begins, so the page learns nothing about its response.
- For a cross-origin iframe directly in the page, the end tells the page about what the frame's load event already does.
- For noopener new tabs the state ends at once.
- The validation bubble shows a fixed browser string, and script can't make it appear without a trusted user press.
- Independent review: ok after two fixes (a sorted-map conflict when stacked, and a registry entry that could keep a detached form's document alive).
- Every hold on a navigation is released when the navigation commits, is dropped, stopped, replaced or detached, after a 10-second remote fallback, or when the form's document is destroyed, and the registry can't keep frames or documents alive.
- waitUntil() works only on trusted submit events while they are being dispatched, and the 'still being sent' bubble shows only for a fresh trusted press, with fixed text and no change of focus.
- Independent review of the hidden-from-the-form change: ok after one fix (a form moved into a document without a frame is now treated as hidden).
- When a submission's navigation begins, a target that is cross-origin to the form, isn't the form's own frame or an ancestor, and isn't in a same-origin document releases the hold at once, so form.submitting and :submitting can't reveal when another origin's window got its response or finished loading.
- Independent review of the frameless-form narrowing (58d37b9): ok after one fix; an unknown origin counts as hidden, so the form can't reveal when a cross-origin target gets its response.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
