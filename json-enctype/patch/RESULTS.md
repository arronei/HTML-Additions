# JSON form submission patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-26 rebuilt this patch on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

248/248 proposal tests; web_tests: 13 tests ran as expected, 1 didn't: New failures: wpt_internal/json-enctype/redirects.https.html

Ran 2026-12-26 01:40 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

28 tests: 25 passed, 2 skipped, 1 failed.

#### Didn't pass or didn't run

- `wpt_internal/json-enctype/redirects.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a 307 redirect to another origin ends the navigation in a network error
    assert_not_equals: the response is treated as a network error, so the navigation ends in an error and the frame no longer shows the form&#39;s page (#redirects) got disallowed value Document node with 2 children
  [FAIL] a 308 redirect to another origin ends the navigation in a network error
    assert_not_equals: the response is treated as a network error, so the navigation ends in an error and the frame no longer shows the form&#39;s page (#redirects) got disallowed value Document node with 2 children
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/json-enctype/manual/console-warning-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `json-enctype/tests/other-proposals.optional.https.html`: **skipped**. Couldn't run in Chrome here: every subtest's precondition failed.
  <details><summary>Log excerpt</summary>

  <pre>PRECONDITION_FAILED  a Number or Range input with a formatter submits the formatted string, not a number
  this subtest needs formatter-attribute, which this browser doesn&#39;t implement
  PRECONDITION_FAILED  a formatter that leaves the value as it is keeps the number; one that changes it to other digits makes a string
  this subtest needs formatter-attribute, which this browser doesn&#39;t implement
  PRECONDITION_FAILED  a collector submits one string, and its collected controls submit nothing
  this subtest needs collector-element, which this browser doesn&#39;t implement
  PRECONDITION_FAILED  a checkbox inside a collector still submits true or false
  this subtest needs collector-element, which this browser doesn&#39;t implement</pre>

  </details>

<details markdown="1"><summary>25 passed</summary>

- `json-enctype/tests/body-size.https.html` (3/3 subtests)
- `json-enctype/tests/encoding.https.html` (42/42 subtests)
- `json-enctype/tests/files-and-serialization.https.html` (14/14 subtests)
- `json-enctype/tests/idl.html` (19/19 subtests)
- `json-enctype/tests/json-values.https.html` (41/41 subtests)
- `json-enctype/tests/method-and-submitter.https.html` (17/17 subtests)
- `json-enctype/tests/other-origins.https.html` (14/14 subtests)
- `json-enctype/tests/paths.https.html` (71/71 subtests)
- `json-enctype/tests/redirects.https.html` (14/14 subtests)
- `json-enctype/tests/rendering.html` (1/1 subtests)
- `json-enctype/tests/submission.https.html` (9/9 subtests)
- `json-enctype/tests/user-input.https.html` (3/3 subtests)
- `wpt_internal/json-enctype/paths.https.html`
- `wpt_internal/json-enctype/files-and-serialization.https.html`
- `wpt_internal/json-enctype/encoding.https.html`
- `wpt_internal/json-enctype/idl.html`
- `wpt_internal/json-enctype/json-values.https.html`
- `wpt_internal/json-enctype/other-proposals.optional.https.html`
- `wpt_internal/json-enctype/edge-cases.https.html`
- `wpt_internal/json-enctype/other-origins.https.html`
- `wpt_internal/json-enctype/user-input.https.html`
- `wpt_internal/json-enctype/submission.https.html`
- `wpt_internal/json-enctype/rendering.html`
- `wpt_internal/json-enctype/body-size.https.html`
- `wpt_internal/json-enctype/method-and-submitter.https.html`

</details>

### Memory safety: Not passed

433 tests ran as expected, 8 didn't: 7 of them also fail without the feature. New failures: wpt_internal/json-enctype/json-values.https.html

Ran 2026-12-26 01:40 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

454 tests: 426 passed, 13 skipped, 7 expected failures, 7 known failures, 1 failed.

#### Didn't pass or didn't run

- `wpt_internal/json-enctype/json-values.https.html`: **failed** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Timed out.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [47160:27388:1225/170617.480:WARNING:content\browser\cache_storage\cache_storage_manager.cc:348] Multiple CacheStorage instances using the same directory detected
  CONSOLE WARNING: The specified value &quot;+5&quot; cannot be parsed, or is out of range.
  CONSOLE WARNING: The specified value &quot;1.&quot; cannot be parsed, or is out of range.
  CONSOLE WARNING: The specified value &quot;0x10&quot; cannot be parsed, or is out of range.
  CONSOLE WARNING: The specified value &quot; 7&quot; cannot be parsed, or is out of range.
  CONSOLE WARNING: The specified value &quot;seven&quot; cannot be parsed, or is out of range.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/click-user-gesture.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Fails on this PC without any patch (checked 2026-12-16: pointer and drag input tests on the-input-element, failing in builds with and without matchvalue.)
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur-with-click.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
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
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-crossdocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when clicking on an &lt;a&gt; element that navigates cross-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-submit-samedocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when submitting a &lt;form&gt; element that navigates same-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-submit-crossdocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when submitting a &lt;form&gt; element that navigates cross-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when clicking on an &lt;a&gt; element that navigates same-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/form-submission-target/form-target-blank-useractivation-multi-globals.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-02.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402623B10 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/reentry-from-focus-reset-navigate-api-tracker.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [26004:20464:1225/170735.161:FATAL:third_party\blink\renderer\core\navigation_api\navigation_api.cc:797] Check failed: !ongoing_api_method_tracker_. 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6609f866a+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff660a1d80b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff660c2af33+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff660c2aa26+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::CheckLogMessage::~CheckLogMessage [0x7ff660c8b460+b0] (D:\src\chromium\src\base\check.cc:205)
  STDERR: 	content_shell!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7ff660c8ad3b+b] (D:\src\chromium\src\base\check.cc:378)
  STDERR: 	content_shell!blink::NavigationApi::DispatchNavigateEvent [0x7ff6693d493d+6c5d]
  STDERR: 	content_shell!blink::History::StateObjectAdded [0x7ff66aec6ca8+5d8]
  STDERR: 	content_shell!blink::History::pushState [0x7ff66aec64ac+50c]</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/traverseTo-detach.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] event is canceled when an iframe is detached
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/signal-abort-reentry-navigate-api-tracker.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: CRASH TIMEOUT.
- `external/wpt/navigation-api/navigate-event/replaceState-inside-back-handler-infinite.optional.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught RangeError: Maximum call stack size exceeded.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/intercept-stops-ongoing-cross-document-navigation.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/forms/the-input-element/selection-pointer.html`: **skipped**. Chromium's TestExpectations skips it: Disable top flakes trigger step failure on builders (`crbug.com/1386214 [ Win ] external/wpt/html/semantics/forms/the-input-element/selection-pointer.html [ Skip Timeout ]`)
- `external/wpt/html/semantics/forms/the-input-element/disabled-click-picker-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/event-select-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/file-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `wpt_internal/json-enctype/manual/console-warning-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>426 passed</summary>

- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin-detached-handler.tentative.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-sameorigin-crossorigindomain.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-submit-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-origin-cross-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-cross-document.html`
- `external/wpt/navigation-api/navigate-event/document-open-after-replaceState.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-fragment-via-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-window-open.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-with-target.html`
- `external/wpt/navigation-api/navigate-event/navigate-location.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-navigate.html`
- `external/wpt/navigation-api/navigate-event/intercept-and-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-dynamic-index.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-single-handler.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-single-handler-reject.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-same-document.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-multiple-handlers.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/restore-after-bfcache.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-back.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-multiple-handlers-and-single-reject.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-restore-callback-abort.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-onformdata-navigate-crash.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-cross-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-same-document-preventDefault-then-traverseTo.html`
- `external/wpt/navigation-api/navigate-event/intercept-multiple-times-reject.html`
- `external/wpt/navigation-api/navigate-event/intercept-popstate.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/intercept-on-synthetic-event.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-cross-site-iframe-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-navigate-cross-site-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-detached-iframe.tentative.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-fragment.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-with-target-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-requestSubmit.html`
- `external/wpt/navigation-api/navigate-event/replaceState-inside-back-handler.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-with-target.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-reload.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-traversal-during-onnavigate-should-reject.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-get.html`
- `external/wpt/navigation-api/navigate-event/intercept-history-replaceState.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-navigation-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-fragment.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-returns-non-promise.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-fragment-via-href.html`
- `external/wpt/navigation-api/navigate-event/navigatesuccess-cross-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-iframe-location.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-url.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/intercept-canceled-event.html`
- `external/wpt/navigation-api/navigate-event/dangling-navigate-event-after-bfcache-restore.html`
- `external/wpt/navigation-api/navigate-event/intercept-resolve.html`
- `external/wpt/navigation-api/navigate-event/cross-origin-traversal-redirect.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-document-same-origin.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-nested-navigateerror.html`
- `external/wpt/navigation-api/navigate-event/intercept-no-beforeunload.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-after-pushState.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-after-fragment.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/navigate-to-javascript.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-back-forward.html`
- `external/wpt/navigation-api/navigate-event/intercept-reject.html`
- `external/wpt/navigation-api/navigate-event/intercept-popstate-no-handler.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-replaceState-crash.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop-in-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-noop.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-go-0.html`
- `external/wpt/navigation-api/navigate-event/navigate-form.html`
- `external/wpt/navigation-api/navigate-event/intercept-detach-multiple.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-cross-origin-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-throws.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-same-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-traverse.html`
- `external/wpt/navigation-api/navigate-event/intercept-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-same-document-in-iframe.html`
- `external/wpt/navigation-api/navigate-event/cross-origin-traversal-does-not-fire-navigate.html`
- `external/wpt/navigation-api/navigate-event/same-url-replace-cross-document.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-opaque-origin.html`
- `external/wpt/navigation-api/navigate-event/navigate-event-canintercept-cross-port.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-download.html`
- `external/wpt/navigation-api/navigate-event/intercepted-navigation-after-bfcache-restore.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-replaceState.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-top-cancels-cross-document-child.html`
- `external/wpt/navigation-api/navigate-event/navigate-event-canintercept-should-compare-percent-encoded-username-and-password.html`
- `external/wpt/navigation-api/navigate-event/intercept-same-document-history-back.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-traversal-during-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-get-sourceElement.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-shadow-tree.html`
- `external/wpt/navigation-api/navigate-event/navigate-to-srcdoc.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-origin-cross-document-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-same-document-preventDefault-multiple-windows.html`
- `external/wpt/navigation-api/navigate-event/same-url-replace-same-document.html`
- `external/wpt/navigation-api/navigate-event/intercept-detach.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-download.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-bfcache.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-detach-in-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-null-or-undefined.html`
- `external/wpt/navigation-api/navigate-event/defaultPrevented-window-stop-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-location.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-cross-document.html`
- `external/wpt/navigation-api/navigate-event/event-constructor.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-navigate.html`
- `external/wpt/navigation-api/navigate-event/intercept-multiple-times.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-after-detach.html`
- `external/wpt/navigation-api/navigate-event/intercept-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-intercept.html`
- `external/wpt/navigation-api/navigate-event/defaultPrevented-navigation-preempted.html`
- `external/wpt/navigation-api/navigate-event/navigatesuccess-same-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-window-open-self.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-iframe-same-document-preventDefault-then-retry.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop-after-intercept.html`
- `external/wpt/navigation-api/navigate-event/intercept-navigation-back.html`
- `external/wpt/navigation-api/navigate-event/potentially-reset-focus-no-document-element-crash.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-download-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-origin-focus-without-user-activation.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-navigates-top-and-same-doc-child-and-cross-doc-child.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-reload.html`
- `external/wpt/navigation-api/navigate-event/navigate-meta-refresh.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-cross-origin.sub.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-iframe-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-download-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-preventDefault.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-empty-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/time-datalist-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-crlf.html`
- `external/wpt/html/semantics/forms/the-input-element/email-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/range-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password-when-parent-has-spellcheck-attr-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/number-constraint-validation.html`
- `external/wpt/html/semantics/forms/the-input-element/input-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-prevented-default.html`
- `external/wpt/html/semantics/forms/the-input-element/input-form-detach-style-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-float.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-attempt-focus-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/time-focus-dynamic-value-change.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch.window.html`
- `external/wpt/html/semantics/forms/the-input-element/auto-direction-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/range-remove-on-mousedown.html`
- `external/wpt/html/semantics/forms/the-input-element/number-renders-even-if-invalid-typed.html`
- `external/wpt/html/semantics/forms/the-input-element/number-lang-change.html`
- `external/wpt/html/semantics/forms/the-input-element/url.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focused-and-scrolled-into-view.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/input-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-nan.html`
- `external/wpt/html/semantics/forms/the-input-element/range-touch-events-without-touches-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-value-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-in-keypress-listener.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/range-list-added-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/files.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-same-type.html`
- `external/wpt/html/semantics/forms/the-input-element/range-2.html`
- `external/wpt/html/semantics/forms/the-input-element/radio.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state.html`
- `external/wpt/html/semantics/forms/the-input-element/selection.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/number.html`
- `external/wpt/html/semantics/forms/the-input-element/cloning-steps.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-01.html`
- `external/wpt/html/semantics/forms/the-input-element/number-does-not-render-if-invalid-value.html`
- `external/wpt/html/semantics/forms/the-input-element/date-time-with-trusted-types.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-trailing-zeros.html`
- `external/wpt/html/semantics/forms/the-input-element/input-text-overflow-ellipsis-scroll.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/input-whitespace.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-cross-origin-iframe.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden-charset-case-sensitive.html`
- `external/wpt/html/semantics/forms/the-input-element/image-click-form-data.html`
- `external/wpt/html/semantics/forms/the-input-element/color.window.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-text-to-file-to-text.html`
- `external/wpt/html/semantics/forms/the-input-element/reset.html`
- `external/wpt/html/semantics/forms/the-input-element/range-restore-oninput-onchange-event.https.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-checked.html`
- `external/wpt/html/semantics/forms/the-input-element/text.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/number-invalid-scientific-key-events.html`
- `external/wpt/html/semantics/forms/the-input-element/input-seconds-leading-zeroes.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/range-setattribute-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-dirty-flag.html`
- `external/wpt/html/semantics/forms/the-input-element/image01.html`
- `external/wpt/html/semantics/forms/the-input-element/input-willvalidate.html`
- `external/wpt/html/semantics/forms/the-input-element/defaultValue-clobbering.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-first-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-activation.window.html`
- `external/wpt/html/semantics/forms/the-input-element/input-labels.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-submit.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-focusable-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/datetime.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-does-not-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/input-disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/email-value-idn.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-04.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown.html`
- `external/wpt/html/semantics/forms/the-input-element/week.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-file-to-text-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/search_input.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-user-gesture.html`
- `external/wpt/html/semantics/forms/the-input-element/range.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update-no-value.html`
- `external/wpt/html/semantics/forms/the-input-element/clone.html`
- `external/wpt/html/semantics/forms/the-input-element/month.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-untrusted-event.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute_v_flag.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner-reset.html`
- `external/wpt/html/semantics/forms/the-input-element/file-input-reset-shared-file-list.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-double-activate-pseudo.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/checked.xhtml`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-02.html`
- `external/wpt/html/semantics/forms/the-input-element/invalid-datalist-options-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-morphed.html`
- `external/wpt/html/semantics/forms/the-input-element/default-type.html`
- `external/wpt/html/semantics/forms/the-input-element/minlength.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepup.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password.html`
- `external/wpt/html/semantics/forms/the-input-element/time.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-null.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-being-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/color-attributes.window.html`
- `external/wpt/html/semantics/forms/the-input-element/button.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-keyboard-navigation-order.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validity.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-multiple-selected.html`
- `external/wpt/html/semantics/forms/the-input-element/change-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-reentrant-blur.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/input-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-nonexistent.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur.html`
- `external/wpt/html/semantics/forms/the-input-element/color.html`
- `external/wpt/html/semantics/forms/the-input-element/input-list.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-05.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-during-activation-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-duplicate-id-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/dynamic-value-update.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/input-importNode-to-detached-document-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/input-width.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local.html`
- `external/wpt/html/semantics/forms/the-input-element/image-width-height.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/input-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-groupname-case.html`
- `external/wpt/html/semantics/forms/the-input-element/large-step-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-disconnected-group-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/required_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/date-readonly-keyboard.html`
- `external/wpt/html/semantics/forms/the-input-element/date.html`
- `external/wpt/html/semantics/forms/the-input-element/telephone.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-remove-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-realignment.html`
- `external/wpt/html/semantics/forms/the-input-element/input-height.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-03.html`
- `external/wpt/html/semantics/forms/the-input-element/selection-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/change-to-empty-value.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-disabled-readonly.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-button.html`
- `external/wpt/html/semantics/forms/the-input-element/range-drag-after-selection.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/maxlength-number.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/input-validationmessage.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/password-delete-space.html`
- `external/wpt/html/semantics/forms/the-input-element/time-2.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-add-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-number-rtl-invalid-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/email.html`
- `external/wpt/html/semantics/forms/the-input-element/number-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/password.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-defaultIndeterminate.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-file-input-click-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-input-cancel.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-cr.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html` (TIMEOUT TIMEOUT TIMEOUT TIMEOUT (alone: PASS))
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html` (TIMEOUT (alone: PASS))
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-button-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/form-target-request-header.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-form-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-input-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-base-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/form-target-blank-useractivation.html`
- `external/wpt/html/semantics/forms/form-submission-target/form-target-iframe.html`
- `external/wpt/xhr/formdata/iteration.any.worker.html`
- `external/wpt/xhr/formdata/append.any.html`
- `external/wpt/xhr/formdata/constructor-formelement.html`
- `external/wpt/xhr/formdata/submitter-coordinate-value.html`
- `external/wpt/xhr/formdata/set-blob.any.worker.html`
- `external/wpt/xhr/formdata/has-formelement.html`
- `external/wpt/xhr/formdata/has.any.html`
- `external/wpt/xhr/formdata/delete.any.worker.html`
- `external/wpt/xhr/formdata/constructor-submitter.html`
- `external/wpt/xhr/formdata/append-formelement.html`
- `external/wpt/xhr/formdata/foreach.any.html`
- `external/wpt/xhr/formdata/append.any.worker.html`
- `external/wpt/xhr/formdata/delete-formelement.html`
- `external/wpt/xhr/formdata/set-blob.any.html`
- `external/wpt/xhr/formdata/get.any.worker.html`
- `external/wpt/xhr/formdata/constructor.any.worker.html`
- `external/wpt/xhr/formdata/constructor.any.html`
- `external/wpt/xhr/formdata/constructor-submitter-coordinate.html`
- `external/wpt/xhr/formdata/set.any.worker.html`
- `external/wpt/xhr/formdata/has.any.worker.html`
- `external/wpt/xhr/formdata/foreach.any.worker.html`
- `external/wpt/xhr/formdata/set-formelement.html`
- `external/wpt/xhr/formdata/delete.any.html`
- `external/wpt/xhr/formdata/iteration.any.html`
- `external/wpt/xhr/formdata/get.any.html`
- `external/wpt/xhr/formdata/get-formelement.html`
- `external/wpt/xhr/formdata/set.any.html`
- `wpt_internal/json-enctype/body-size.https.html`
- `wpt_internal/json-enctype/other-proposals.optional.https.html`
- `wpt_internal/json-enctype/redirects.https.html`
- `wpt_internal/json-enctype/idl.html`
- `wpt_internal/json-enctype/method-and-submitter.https.html`
- `wpt_internal/json-enctype/files-and-serialization.https.html`
- `wpt_internal/json-enctype/rendering.html`
- `wpt_internal/json-enctype/other-origins.https.html`
- `wpt_internal/json-enctype/submission.https.html`
- `wpt_internal/json-enctype/edge-cases.https.html`
- `wpt_internal/json-enctype/encoding.https.html`
- `wpt_internal/json-enctype/paths.https.html`
- `wpt_internal/json-enctype/user-input.https.html`

</details>

### Regressions: Passed

420 tests ran as expected, 7 didn't: 7 of them also fail without the feature.

Ran 2026-12-26 01:40 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

439 tests: 413 passed, 12 skipped, 7 expected failures, 7 known failures.

#### Didn't pass or didn't run

- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur-with-click.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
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
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-submit-crossdocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when submitting a &lt;form&gt; element that navigates cross-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-crossdocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when clicking on an &lt;a&gt; element that navigates cross-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-submit-samedocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when submitting a &lt;form&gt; element that navigates same-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when clicking on an &lt;a&gt; element that navigates same-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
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
- `external/wpt/navigation-api/navigate-event/reentry-from-focus-reset-navigate-api-tracker.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [46408:40080:1225/164323.084:FATAL:third_party\blink\renderer\core\navigation_api\navigation_api.cc:797] Check failed: !ongoing_api_method_tracker_. 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffbd8056195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffbd8030e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffbd7e8eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffbd7e8ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::CheckLogMessage::~CheckLogMessage [0x7ffbd7e591db+5b] (o:\base\check.cc:205)
  STDERR: 	base!logging::CheckNoreturnError::~CheckNoreturnError [0x7ffbd7e58c4b+b] (o:\base\check.cc:373)
  STDERR: 	blink_core!blink::NavigationApi::DispatchNavigateEvent [0x7ffb3969ac7d+38ad]
  STDERR: 	blink_core!blink::History::StateObjectAdded [0x7ffb37fa9ee8+438]
  STDERR: 	blink_core!blink::History::pushState [0x7ffb37fa9a0c+1cc]
  STDERR: 	blink_core!blink::V8History::InstallUnconditionalProperties [0x7ffb3a9df7f4+1374]
  STDERR: 	v8!Builtins_CallApiCallbackGeneric [0x7ffb2c64d3a0+a0]
  STDERR: 	v8!Builtins_InterpreterEntryTrampoline [0x7ffb2c64ace9+169]</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-02.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000069C402105748 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/replaceState-inside-back-handler-infinite.optional.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught RangeError: Maximum call stack size exceeded.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/signal-abort-reentry-navigate-api-tracker.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: CRASH TIMEOUT.
- `external/wpt/navigation-api/navigate-event/traverseTo-detach.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] event is canceled when an iframe is detached
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/intercept-stops-ongoing-cross-document-navigation.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/html/semantics/forms/form-submission-target/form-target-blank-useractivation-multi-globals.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/forms/the-input-element/event-select-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/disabled-click-picker-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/file-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/selection-pointer.html`: **skipped**. Chromium's TestExpectations skips it: Disable top flakes trigger step failure on builders (`crbug.com/1386214 [ Win ] external/wpt/html/semantics/forms/the-input-element/selection-pointer.html [ Skip Timeout ]`)
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>413 passed</summary>

- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin-detached-handler.tentative.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-sameorigin-crossorigindomain.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-submit-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-fragment-via-navigate.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-multiple-handlers-and-single-reject.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-same-document.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-single-handler-reject.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-single-handler.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/restore-after-bfcache.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-back.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-multiple-handlers.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-restore-callback-abort.html`
- `external/wpt/navigation-api/navigate-event/intercepted-navigation-after-bfcache-restore.html`
- `external/wpt/navigation-api/navigate-event/navigate-event-canintercept-cross-port.html`
- `external/wpt/navigation-api/navigate-event/navigate-form.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-go-0.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-onformdata-navigate-crash.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-cross-origin-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-navigation-navigate.html`
- `external/wpt/navigation-api/navigate-event/dangling-navigate-event-after-bfcache-restore.html`
- `external/wpt/navigation-api/navigate-event/intercept-popstate.html`
- `external/wpt/navigation-api/navigate-event/event-constructor.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-noop.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-cross-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-navigate-cross-site-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-fragment-via-href.html`
- `external/wpt/navigation-api/navigate-event/intercept-no-beforeunload.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-with-target-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-nested-navigateerror.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-detached-iframe.tentative.html`
- `external/wpt/navigation-api/navigate-event/intercept-reject.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/potentially-reset-focus-no-document-element-crash.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-get.html`
- `external/wpt/navigation-api/navigate-event/navigate-location.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-back-forward.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-with-target.html`
- `external/wpt/navigation-api/navigate-event/same-url-replace-cross-document.html`
- `external/wpt/navigation-api/navigate-event/intercept-on-synthetic-event.html`
- `external/wpt/navigation-api/navigate-event/document-open-after-replaceState.html`
- `external/wpt/navigation-api/navigate-event/navigate-to-javascript.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-navigate.html`
- `external/wpt/navigation-api/navigate-event/intercept-multiple-times.html`
- `external/wpt/navigation-api/navigate-event/navigate-iframe-location.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-navigate.html`
- `external/wpt/navigation-api/navigate-event/intercept-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-get-sourceElement.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-iframe-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-dynamic-index.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-returns-non-promise.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-with-target.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-fragment.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/cross-origin-traversal-redirect.html`
- `external/wpt/navigation-api/navigate-event/navigate-to-srcdoc.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-same-document-preventDefault-multiple-windows.html`
- `external/wpt/navigation-api/navigate-event/navigate-window-open.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-after-pushState.html`
- `external/wpt/navigation-api/navigate-event/navigate-event-canintercept-should-compare-percent-encoded-username-and-password.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-cross-origin.sub.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-throws.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-document-same-origin.html`
- `external/wpt/navigation-api/navigate-event/intercept-detach-multiple.html`
- `external/wpt/navigation-api/navigate-event/defaultPrevented-window-stop-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-traversal-during-onnavigate-should-reject.html`
- `external/wpt/navigation-api/navigate-event/intercept-popstate-no-handler.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-traversal-during-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-null-or-undefined.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop-after-intercept.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-fragment.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-opaque-origin.html`
- `external/wpt/navigation-api/navigate-event/intercept-multiple-times-reject.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-replaceState.html`
- `external/wpt/navigation-api/navigate-event/same-url-replace-same-document.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-top-cancels-cross-document-child.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-download.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-download-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-bfcache.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-reload.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-origin-focus-without-user-activation.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-same-document-preventDefault-then-traverseTo.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-detach-in-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop-in-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-origin-cross-document-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/cross-origin-traversal-does-not-fire-navigate.html`
- `external/wpt/navigation-api/navigate-event/defaultPrevented-navigation-preempted.html`
- `external/wpt/navigation-api/navigate-event/intercept-navigation-back.html`
- `external/wpt/navigation-api/navigate-event/navigate-meta-refresh.html`
- `external/wpt/navigation-api/navigate-event/intercept-and-navigate.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-replaceState-crash.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-traverse.html`
- `external/wpt/navigation-api/navigate-event/intercept-canceled-event.html`
- `external/wpt/navigation-api/navigate-event/navigate-window-open-self.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-iframe-same-document-preventDefault-then-retry.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-after-fragment.html`
- `external/wpt/navigation-api/navigate-event/navigatesuccess-cross-document.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-navigates-top-and-same-doc-child-and-cross-doc-child.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-cross-site-iframe-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/intercept-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-url.html`
- `external/wpt/navigation-api/navigate-event/intercept-resolve.html`
- `external/wpt/navigation-api/navigate-event/navigatesuccess-same-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-reload.html`
- `external/wpt/navigation-api/navigate-event/intercept-history-replaceState.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-intercept.html`
- `external/wpt/navigation-api/navigate-event/intercept-detach.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-cross-document.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-same-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-same-document-in-iframe.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-after-detach.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-cross-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-location.html`
- `external/wpt/navigation-api/navigate-event/replaceState-inside-back-handler.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-origin-cross-document.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-download-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-shadow-tree.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-requestSubmit.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-download.html`
- `external/wpt/navigation-api/navigate-event/intercept-same-document-history-back.html`
- `external/wpt/html/semantics/forms/the-input-element/input-labels.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-value-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-morphed.html`
- `external/wpt/html/semantics/forms/the-input-element/input-whitespace.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-defaultIndeterminate.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-cross-origin-iframe.html`
- `external/wpt/html/semantics/forms/the-input-element/selection.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-file-input-click-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/clone.html`
- `external/wpt/html/semantics/forms/the-input-element/range-remove-on-mousedown.html`
- `external/wpt/html/semantics/forms/the-input-element/search_input.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/number-constraint-validation.html`
- `external/wpt/html/semantics/forms/the-input-element/telephone.html`
- `external/wpt/html/semantics/forms/the-input-element/month.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength-number.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-empty-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-restore-oninput-onchange-event.https.html`
- `external/wpt/html/semantics/forms/the-input-element/input-disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepup.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-05.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-value.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-disconnected-group-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/valueMode-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/large-step-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/color.html`
- `external/wpt/html/semantics/forms/the-input-element/number-lang-change.html`
- `external/wpt/html/semantics/forms/the-input-element/image01.html`
- `external/wpt/html/semantics/forms/the-input-element/invalid-datalist-options-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-during-activation-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/color-attributes.window.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-checked.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-duplicate-id-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/week.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-nonexistent.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-text-to-file-to-text.html`
- `external/wpt/html/semantics/forms/the-input-element/radio.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/time.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-dirty-flag.html`
- `external/wpt/html/semantics/forms/the-input-element/date-readonly-keyboard.html`
- `external/wpt/html/semantics/forms/the-input-element/dynamic-value-update.html`
- `external/wpt/html/semantics/forms/the-input-element/image-click-form-data.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-in-keypress-listener.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-01.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-03.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-input-cancel.html`
- `external/wpt/html/semantics/forms/the-input-element/file-input-reset-shared-file-list.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-does-not-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/url.html`
- `external/wpt/html/semantics/forms/the-input-element/range-2.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-prevented-default.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/password.html`
- `external/wpt/html/semantics/forms/the-input-element/number-does-not-render-if-invalid-value.html`
- `external/wpt/html/semantics/forms/the-input-element/time-focus-dynamic-value-change.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-submit.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state.html`
- `external/wpt/html/semantics/forms/the-input-element/input-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-02.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validity.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden-charset-case-sensitive.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-number-rtl-invalid-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-same-type.html`
- `external/wpt/html/semantics/forms/the-input-element/email-value-idn.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/minlength.html`
- `external/wpt/html/semantics/forms/the-input-element/change-to-empty-value.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/type-change-reentrant-blur.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/date.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute_v_flag.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-being-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/cloning-steps.html`
- `external/wpt/html/semantics/forms/the-input-element/number.html`
- `external/wpt/html/semantics/forms/the-input-element/range-setattribute-value.html`
- `external/wpt/html/semantics/forms/the-input-element/time-2.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown.html`
- `external/wpt/html/semantics/forms/the-input-element/default-type.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-null.html`
- `external/wpt/html/semantics/forms/the-input-element/text.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-keyboard-navigation-order.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-untrusted-event.html`
- `external/wpt/html/semantics/forms/the-input-element/input-list.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner-reset.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-realignment.html`
- `external/wpt/html/semantics/forms/the-input-element/required_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focused-and-scrolled-into-view.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-attempt-focus-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password-when-parent-has-spellcheck-attr-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/auto-direction-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/range-list-added-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/defaultValue-clobbering.html`
- `external/wpt/html/semantics/forms/the-input-element/input-width.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/input-text-overflow-ellipsis-scroll.html`
- `external/wpt/html/semantics/forms/the-input-element/range-touch-events-without-touches-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength.html`
- `external/wpt/html/semantics/forms/the-input-element/email-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/number-renders-even-if-invalid-typed.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-04.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime.html`
- `external/wpt/html/semantics/forms/the-input-element/reset.html`
- `external/wpt/html/semantics/forms/the-input-element/time-datalist-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update-no-value.html`
- `external/wpt/html/semantics/forms/the-input-element/range-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch.window.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/radio-multiple-selected.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/input-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/range.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-activation.window.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-groupname-case.html`
- `external/wpt/html/semantics/forms/the-input-element/input-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-user-gesture.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-file-to-text-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/input-value-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/number-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-crlf.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/input-type-button.html`
- `external/wpt/html/semantics/forms/the-input-element/input-importNode-to-detached-document-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/checked.xhtml`
- `external/wpt/html/semantics/forms/the-input-element/color.window.html`
- `external/wpt/html/semantics/forms/the-input-element/date-time-with-trusted-types.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/selection-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/button.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/input-form-detach-style-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-remove-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/files.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-first-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/input-height.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-add-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-cr.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/input-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-float.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber.html`
- `external/wpt/html/semantics/forms/the-input-element/number-invalid-scientific-key-events.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validationmessage.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-nan.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-double-activate-pseudo.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-focusable-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/password-delete-space.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-disabled-readonly.html`
- `external/wpt/html/semantics/forms/the-input-element/input-willvalidate.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/range-drag-after-selection.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-trailing-zeros.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder.html`
- `external/wpt/html/semantics/forms/the-input-element/image-width-height.html`
- `external/wpt/html/semantics/forms/the-input-element/change-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/input-seconds-leading-zeroes.html`
- `external/wpt/html/semantics/forms/the-input-element/email.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-valueasdate.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-button-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-base-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/form-target-request-header.html`
- `external/wpt/html/semantics/forms/form-submission-target/form-target-iframe.html`
- `external/wpt/html/semantics/forms/form-submission-target/form-target-blank-useractivation.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-input-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-form-target.html`
- `external/wpt/xhr/formdata/delete.any.worker.html`
- `external/wpt/xhr/formdata/has.any.html`
- `external/wpt/xhr/formdata/constructor.any.worker.html`
- `external/wpt/xhr/formdata/set-blob.any.html`
- `external/wpt/xhr/formdata/iteration.any.worker.html`
- `external/wpt/xhr/formdata/set.any.html`
- `external/wpt/xhr/formdata/constructor.any.html`
- `external/wpt/xhr/formdata/append.any.html`
- `external/wpt/xhr/formdata/constructor-submitter.html`
- `external/wpt/xhr/formdata/get.any.worker.html`
- `external/wpt/xhr/formdata/get-formelement.html`
- `external/wpt/xhr/formdata/set-formelement.html`
- `external/wpt/xhr/formdata/has.any.worker.html`
- `external/wpt/xhr/formdata/submitter-coordinate-value.html`
- `external/wpt/xhr/formdata/iteration.any.html`
- `external/wpt/xhr/formdata/has-formelement.html`
- `external/wpt/xhr/formdata/foreach.any.worker.html`
- `external/wpt/xhr/formdata/set.any.worker.html`
- `external/wpt/xhr/formdata/set-blob.any.worker.html`
- `external/wpt/xhr/formdata/constructor-submitter-coordinate.html`
- `external/wpt/xhr/formdata/get.any.html`
- `external/wpt/xhr/formdata/delete.any.html`
- `external/wpt/xhr/formdata/delete-formelement.html`
- `external/wpt/xhr/formdata/foreach.any.html`
- `external/wpt/xhr/formdata/append.any.worker.html`
- `external/wpt/xhr/formdata/append-formelement.html`
- `external/wpt/xhr/formdata/constructor-formelement.html`

</details>

### Security review: Not passed

- Cross-origin: JSON is only sent to an HTTP(S) URL that SecurityOrigin says is same origin with the form's document, checked on the resolved action and again after upgrade-insecure-requests; any other JSON submission sends nothing.
- The spec's redirect rule is now implemented in the browser (NavigationRequest::OnRequestRedirected): a 307/308 of a form submission that still has an application/json POST body, to a URL not same origin with the initiator, fails with ERR_UNSAFE_REDIRECT on every hop, so the body can't be forwarded to another origin.
- It reads the renderer-supplied request headers and initiator origin, which a compromised renderer controls, but such a renderer can already send any request its process may, so the check only has to hold for honest renderers.
- ok is false because none of it has been compiled or run, and the browser-side check has no browser test, only the web tests.
- Renderer:
  - name parsing indexes WTF::String with bounds checks.
  - indexes stay decimal strings, and are converted to integers only after a list's size is checked to be at most 10 digits and under the body limit, so no overflow.
  - lists store only their set items, and gaps are written while serializing, which stops at 128 MiB of output.
  - files are size-checked before they are read.
  - the encoder uses an index-based arena (no dangling pointers when containers are replaced) and serializes iteratively.
- No new IPC.
- The JSON entry list is kept on the GC'd FormSubmission (Member, traced) and passed to the navigate event as a raw pointer in the stack-allocated FrameLoadRequest, as its source element is.

Ran 2026-12-26 01:40 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Passed**: 248/248 proposal tests; web_tests: All 14 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/json-enctype`.

Ran 2026-12-25 18:29 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

28 tests: 26 passed, 2 skipped.

### Didn't pass or didn't run

- `json-enctype/tests/other-proposals.optional.https.html`: **skipped**. Couldn't run in Chrome here: every subtest's precondition failed.
  <details><summary>Log excerpt</summary>

  <pre>PRECONDITION_FAILED  a Number or Range input with a formatter submits the formatted string, not a number
  this subtest needs formatter-attribute, which this browser doesn&#39;t implement
  PRECONDITION_FAILED  a formatter that leaves the value as it is keeps the number; one that changes it to other digits makes a string
  this subtest needs formatter-attribute, which this browser doesn&#39;t implement
  PRECONDITION_FAILED  a collector submits one string, and its collected controls submit nothing
  this subtest needs collector-element, which this browser doesn&#39;t implement
  PRECONDITION_FAILED  a checkbox inside a collector still submits true or false
  this subtest needs collector-element, which this browser doesn&#39;t implement</pre>

  </details>
- `wpt_internal/json-enctype/manual/console-warning-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>26 passed</summary>

- `json-enctype/tests/body-size.https.html` (3/3 subtests)
- `json-enctype/tests/encoding.https.html` (42/42 subtests)
- `json-enctype/tests/files-and-serialization.https.html` (14/14 subtests)
- `json-enctype/tests/idl.html` (19/19 subtests)
- `json-enctype/tests/json-values.https.html` (41/41 subtests)
- `json-enctype/tests/method-and-submitter.https.html` (17/17 subtests)
- `json-enctype/tests/other-origins.https.html` (14/14 subtests)
- `json-enctype/tests/paths.https.html` (71/71 subtests)
- `json-enctype/tests/redirects.https.html` (14/14 subtests)
- `json-enctype/tests/rendering.html` (1/1 subtests)
- `json-enctype/tests/submission.https.html` (9/9 subtests)
- `json-enctype/tests/user-input.https.html` (3/3 subtests)
- `wpt_internal/json-enctype/other-proposals.optional.https.html`
- `wpt_internal/json-enctype/submission.https.html`
- `wpt_internal/json-enctype/redirects.https.html`
- `wpt_internal/json-enctype/files-and-serialization.https.html`
- `wpt_internal/json-enctype/user-input.https.html`
- `wpt_internal/json-enctype/idl.html`
- `wpt_internal/json-enctype/other-origins.https.html`
- `wpt_internal/json-enctype/paths.https.html`
- `wpt_internal/json-enctype/method-and-submitter.https.html`
- `wpt_internal/json-enctype/edge-cases.https.html`
- `wpt_internal/json-enctype/json-values.https.html`
- `wpt_internal/json-enctype/body-size.https.html`
- `wpt_internal/json-enctype/rendering.html`
- `wpt_internal/json-enctype/encoding.https.html`

</details>

## Memory safety

**Not passed**: 432 tests ran as expected, 9 didn't: 7 of them also fail without the feature. New failures: wpt_internal/json-enctype/method-and-submitter.https.html, wpt_internal/json-enctype/paths.https.html

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

Ran 2026-12-25 18:29 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

454 tests: 425 passed, 13 skipped, 7 expected failures, 7 known failures, 2 failed.

### Didn't pass or didn't run

- `wpt_internal/json-enctype/paths.https.html`: **failed** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Timed out.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [34108:21456:1225/100001.984:WARNING:content\browser\cache_storage\cache_storage_manager.cc:348] Multiple CacheStorage instances using the same directory detected</pre>

  </details>
- `wpt_internal/json-enctype/method-and-submitter.https.html`: **failed** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Timed out.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [35088:20192:1225/095846.237:WARNING:content\browser\cache_storage\cache_storage_manager.cc:348] Multiple CacheStorage instances using the same directory detected</pre>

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
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-crossdocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when clicking on an &lt;a&gt; element that navigates cross-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when clicking on an &lt;a&gt; element that navigates same-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-submit-crossdocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when submitting a &lt;form&gt; element that navigates cross-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-submit-samedocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when submitting a &lt;form&gt; element that navigates same-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/form-submission-target/form-target-blank-useractivation-multi-globals.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-02.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E84025C3AF8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/signal-abort-reentry-navigate-api-tracker.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: CRASH TIMEOUT.
- `external/wpt/navigation-api/navigate-event/reentry-from-focus-reset-navigate-api-tracker.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [29612:15772:1225/095912.293:FATAL:third_party\blink\renderer\core\navigation_api\navigation_api.cc:797] Check failed: !ongoing_api_method_tracker_. 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::CheckLogMessage::~CheckLogMessage [0x7ff6dca6a7e0+b0] (D:\src\chromium\src\base\check.cc:205)
  STDERR: 	content_shell!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7ff6dca6a0bb+b] (D:\src\chromium\src\base\check.cc:378)
  STDERR: 	content_shell!blink::NavigationApi::DispatchNavigateEvent [0x7ff6e51819ad+6c5d]
  STDERR: 	content_shell!blink::History::StateObjectAdded [0x7ff6e6c63b28+5d8]
  STDERR: 	content_shell!blink::History::pushState [0x7ff6e6c6332c+50c]</pre>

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
- `external/wpt/navigation-api/navigate-event/replaceState-inside-back-handler-infinite.optional.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught RangeError: Maximum call stack size exceeded.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/forms/the-input-element/selection-pointer.html`: **skipped**. Chromium's TestExpectations skips it: Disable top flakes trigger step failure on builders (`crbug.com/1386214 [ Win ] external/wpt/html/semantics/forms/the-input-element/selection-pointer.html [ Skip Timeout ]`)
- `external/wpt/html/semantics/forms/the-input-element/event-select-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/file-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/disabled-click-picker-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `wpt_internal/json-enctype/manual/console-warning-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>425 passed</summary>

- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-sameorigin-crossorigindomain.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-submit-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin-detached-handler.tentative.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-same-document-in-iframe.html`
- `external/wpt/navigation-api/navigate-event/intercept-no-beforeunload.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-iframe-same-document-preventDefault-then-retry.html`
- `external/wpt/navigation-api/navigate-event/intercept-on-synthetic-event.html`
- `external/wpt/navigation-api/navigate-event/intercept-and-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-cross-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-same-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-with-target-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-back-forward.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-onformdata-navigate-crash.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-same-document-preventDefault-multiple-windows.html`
- `external/wpt/navigation-api/navigate-event/intercept-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigatesuccess-same-document.html`
- `external/wpt/navigation-api/navigate-event/intercept-resolve.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-reload.html`
- `external/wpt/navigation-api/navigate-event/navigate-meta-refresh.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-fragment-via-navigate.html`
- `external/wpt/navigation-api/navigate-event/potentially-reset-focus-no-document-element-crash.html`
- `external/wpt/navigation-api/navigate-event/replaceState-inside-back-handler.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-intercept.html`
- `external/wpt/navigation-api/navigate-event/cross-origin-traversal-does-not-fire-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-same-document-preventDefault-then-traverseTo.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-cross-origin.sub.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-reload.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-noop.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-multiple-handlers-and-single-reject.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-restore-callback-abort.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-single-handler-reject.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/restore-after-bfcache.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-back.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-same-document.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-single-handler.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-multiple-handlers.html`
- `external/wpt/navigation-api/navigate-event/intercepted-navigation-after-bfcache-restore.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-with-target.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-traversal-during-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-navigation-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-traverse.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-download-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/defaultPrevented-navigation-preempted.html`
- `external/wpt/navigation-api/navigate-event/intercept-popstate-no-handler.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-cross-document.html`
- `external/wpt/navigation-api/navigate-event/intercept-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/navigate-window-open-self.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-document-same-origin.html`
- `external/wpt/navigation-api/navigate-event/navigate-event-canintercept-cross-port.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/intercept-reject.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-bfcache.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-nested-navigateerror.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-location.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-fragment.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-go-0.html`
- `external/wpt/navigation-api/navigate-event/navigate-window-open.html`
- `external/wpt/navigation-api/navigate-event/navigate-location.html`
- `external/wpt/navigation-api/navigate-event/navigate-iframe-location.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-detached-iframe.tentative.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-fragment.html`
- `external/wpt/navigation-api/navigate-event/cross-origin-traversal-redirect.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-cross-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-navigate-cross-site-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-navigates-top-and-same-doc-child-and-cross-doc-child.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigatesuccess-cross-document.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/intercept-popstate.html`
- `external/wpt/navigation-api/navigate-event/event-constructor.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-requestSubmit.html`
- `external/wpt/navigation-api/navigate-event/defaultPrevented-window-stop-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop-in-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/same-url-replace-same-document.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-null-or-undefined.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-cross-site-iframe-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-origin-cross-document-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-dynamic-index.html`
- `external/wpt/navigation-api/navigate-event/navigate-form.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-cross-origin-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/same-url-replace-cross-document.html`
- `external/wpt/navigation-api/navigate-event/intercept-canceled-event.html`
- `external/wpt/navigation-api/navigate-event/navigate-to-javascript.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-get.html`
- `external/wpt/navigation-api/navigate-event/navigate-to-srcdoc.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/intercept-multiple-times.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-traversal-during-onnavigate-should-reject.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-get-sourceElement.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-after-fragment.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-download.html`
- `external/wpt/navigation-api/navigate-event/intercept-history-replaceState.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-download.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-download-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-throws.html`
- `external/wpt/navigation-api/navigate-event/intercept-detach.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-iframe-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-with-target.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-shadow-tree.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop.html`
- `external/wpt/navigation-api/navigate-event/intercept-detach-multiple.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-url.html`
- `external/wpt/navigation-api/navigate-event/document-open-after-replaceState.html`
- `external/wpt/navigation-api/navigate-event/intercept-multiple-times-reject.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-replaceState.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-origin-focus-without-user-activation.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-opaque-origin.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-top-cancels-cross-document-child.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/navigate-event-canintercept-should-compare-percent-encoded-username-and-password.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-replaceState-crash.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-origin-cross-document.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-returns-non-promise.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/dangling-navigate-event-after-bfcache-restore.html`
- `external/wpt/navigation-api/navigate-event/intercept-same-document-history-back.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-fragment-via-href.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-after-pushState.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-after-detach.html`
- `external/wpt/navigation-api/navigate-event/intercept-navigation-back.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop-after-intercept.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-detach-in-onnavigate.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-value-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-duplicate-id-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-willvalidate.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-user-gesture.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-01.html`
- `external/wpt/html/semantics/forms/the-input-element/input-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/date.html`
- `external/wpt/html/semantics/forms/the-input-element/input-text-overflow-ellipsis-scroll.html`
- `external/wpt/html/semantics/forms/the-input-element/selection-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/default-type.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-empty-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/large-step-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/time-datalist-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/week.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-text-to-file-to-text.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-file-to-text-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-2.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/invalid-datalist-options-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute_v_flag.html`
- `external/wpt/html/semantics/forms/the-input-element/range-touch-events-without-touches-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/color.window.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-groupname-case.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-defaultIndeterminate.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/number.html`
- `external/wpt/html/semantics/forms/the-input-element/time.html`
- `external/wpt/html/semantics/forms/the-input-element/input-height.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown.html`
- `external/wpt/html/semantics/forms/the-input-element/date-readonly-keyboard.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-in-keypress-listener.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber.html`
- `external/wpt/html/semantics/forms/the-input-element/radio.html`
- `external/wpt/html/semantics/forms/the-input-element/month.html`
- `external/wpt/html/semantics/forms/the-input-element/number-does-not-render-if-invalid-value.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/image-width-height.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/range-remove-on-mousedown.html`
- `external/wpt/html/semantics/forms/the-input-element/color-attributes.window.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-submit.html`
- `external/wpt/html/semantics/forms/the-input-element/files.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-added-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-add-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-first-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/input-disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/defaultValue-clobbering.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-number-rtl-invalid-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-being-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/input-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-does-not-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/range-drag-after-selection.html`
- `external/wpt/html/semantics/forms/the-input-element/email.html`
- `external/wpt/html/semantics/forms/the-input-element/minlength.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-same-type.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-focusable-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/image01.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/datetime.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength-number.html`
- `external/wpt/html/semantics/forms/the-input-element/input-importNode-to-detached-document-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-disconnected-group-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/time-focus-dynamic-value-change.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/input-form-detach-style-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/change-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/required_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden-charset-case-sensitive.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-remove-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validity.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-03.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/input-width.html`
- `external/wpt/html/semantics/forms/the-input-element/color.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/cloning-steps.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local.html`
- `external/wpt/html/semantics/forms/the-input-element/url.html`
- `external/wpt/html/semantics/forms/the-input-element/clone.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/search_input.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-double-activate-pseudo.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepup.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-null.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update-no-value.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner-reset.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-nonexistent.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-multiple-selected.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-prevented-default.html`
- `external/wpt/html/semantics/forms/the-input-element/checked.xhtml`
- `external/wpt/html/semantics/forms/the-input-element/radio-focused-and-scrolled-into-view.html`
- `external/wpt/html/semantics/forms/the-input-element/input-whitespace.html`
- `external/wpt/html/semantics/forms/the-input-element/password.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/number-invalid-scientific-key-events.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-value.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/input-list.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch.window.html`
- `external/wpt/html/semantics/forms/the-input-element/input-labels.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/image-click-form-data.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-keyboard-navigation-order.html`
- `external/wpt/html/semantics/forms/the-input-element/password-delete-space.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-during-activation-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-05.html`
- `external/wpt/html/semantics/forms/the-input-element/range-restore-oninput-onchange-event.https.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-checked.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-realignment.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-cr.html`
- `external/wpt/html/semantics/forms/the-input-element/number-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/reset.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/file-input-reset-shared-file-list.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/maxlength.html`
- `external/wpt/html/semantics/forms/the-input-element/number-renders-even-if-invalid-typed.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-02.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-dirty-flag.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-cross-origin-iframe.html`
- `external/wpt/html/semantics/forms/the-input-element/range-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-input-element/number-lang-change.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-float.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-crlf.html`
- `external/wpt/html/semantics/forms/the-input-element/input-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-input-cancel.html`
- `external/wpt/html/semantics/forms/the-input-element/time-2.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validationmessage.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-button.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-04.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/input-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-untrusted-event.html`
- `external/wpt/html/semantics/forms/the-input-element/selection.html`
- `external/wpt/html/semantics/forms/the-input-element/email-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-activation.window.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/button.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-morphed.html`
- `external/wpt/html/semantics/forms/the-input-element/date-time-with-trusted-types.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-file-input-click-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/number-constraint-validation.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password-when-parent-has-spellcheck-attr-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/datetime-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-attempt-focus-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-nan.html`
- `external/wpt/html/semantics/forms/the-input-element/auto-direction-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-trailing-zeros.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-disabled-readonly.html`
- `external/wpt/html/semantics/forms/the-input-element/change-to-empty-value.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/telephone.html`
- `external/wpt/html/semantics/forms/the-input-element/range-setattribute-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-seconds-leading-zeroes.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-reentrant-blur.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden.html`
- `external/wpt/html/semantics/forms/the-input-element/email-value-idn.html`
- `external/wpt/html/semantics/forms/the-input-element/dynamic-value-update.html`
- `external/wpt/html/semantics/forms/the-input-element/text.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/range.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html` (TIMEOUT (alone: PASS))
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-target/form-target-request-header.html`
- `external/wpt/html/semantics/forms/form-submission-target/form-target-blank-useractivation.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-input-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/form-target-iframe.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-form-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-button-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-base-target.html`
- `external/wpt/xhr/formdata/set.any.html`
- `external/wpt/xhr/formdata/constructor-submitter.html`
- `external/wpt/xhr/formdata/append.any.html`
- `external/wpt/xhr/formdata/set-blob.any.worker.html`
- `external/wpt/xhr/formdata/constructor-submitter-coordinate.html`
- `external/wpt/xhr/formdata/get.any.worker.html`
- `external/wpt/xhr/formdata/set-formelement.html`
- `external/wpt/xhr/formdata/append-formelement.html`
- `external/wpt/xhr/formdata/iteration.any.html`
- `external/wpt/xhr/formdata/get.any.html`
- `external/wpt/xhr/formdata/set-blob.any.html`
- `external/wpt/xhr/formdata/delete.any.html`
- `external/wpt/xhr/formdata/has-formelement.html`
- `external/wpt/xhr/formdata/foreach.any.html`
- `external/wpt/xhr/formdata/constructor.any.worker.html`
- `external/wpt/xhr/formdata/has.any.worker.html`
- `external/wpt/xhr/formdata/get-formelement.html`
- `external/wpt/xhr/formdata/set.any.worker.html`
- `external/wpt/xhr/formdata/iteration.any.worker.html`
- `external/wpt/xhr/formdata/constructor.any.html`
- `external/wpt/xhr/formdata/delete-formelement.html`
- `external/wpt/xhr/formdata/submitter-coordinate-value.html`
- `external/wpt/xhr/formdata/append.any.worker.html`
- `external/wpt/xhr/formdata/constructor-formelement.html`
- `external/wpt/xhr/formdata/foreach.any.worker.html`
- `external/wpt/xhr/formdata/delete.any.worker.html`
- `external/wpt/xhr/formdata/has.any.html`
- `wpt_internal/json-enctype/redirects.https.html`
- `wpt_internal/json-enctype/other-origins.https.html`
- `wpt_internal/json-enctype/body-size.https.html`
- `wpt_internal/json-enctype/rendering.html`
- `wpt_internal/json-enctype/idl.html`
- `wpt_internal/json-enctype/edge-cases.https.html`
- `wpt_internal/json-enctype/files-and-serialization.https.html`
- `wpt_internal/json-enctype/submission.https.html`
- `wpt_internal/json-enctype/other-proposals.optional.https.html`
- `wpt_internal/json-enctype/encoding.https.html` (TIMEOUT TIMEOUT TIMEOUT TIMEOUT (alone: PASS))
- `wpt_internal/json-enctype/user-input.https.html`
- `wpt_internal/json-enctype/json-values.https.html` (TIMEOUT TIMEOUT TIMEOUT TIMEOUT (alone: PASS))

</details>

## Regressions

**Passed**: 420 tests ran as expected, 7 didn't: 7 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

Ran 2026-12-25 18:29 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

439 tests: 413 passed, 12 skipped, 7 expected failures, 7 known failures.

### Didn't pass or didn't run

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
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when clicking on an &lt;a&gt; element that navigates same-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-submit-crossdocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when submitting a &lt;form&gt; element that navigates cross-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-crossdocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when clicking on an &lt;a&gt; element that navigates cross-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-submit-samedocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when submitting a &lt;form&gt; element that navigates same-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/traverseTo-detach.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] event is canceled when an iframe is detached
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/intercept-stops-ongoing-cross-document-navigation.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/navigation-api/navigate-event/reentry-from-focus-reset-navigate-api-tracker.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [41164:42556:1225/093339.001:FATAL:third_party\blink\renderer\core\navigation_api\navigation_api.cc:797] Check failed: !ongoing_api_method_tracker_. 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffb5be06195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffb5bde0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffb5bc3eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffb5bc3ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::CheckLogMessage::~CheckLogMessage [0x7ffb5bc091db+5b] (o:\base\check.cc:205)
  STDERR: 	base!logging::CheckNoreturnError::~CheckNoreturnError [0x7ffb5bc08c4b+b] (o:\base\check.cc:373)
  STDERR: 	blink_core!blink::NavigationApi::DispatchNavigateEvent [0x7ffb396b44fd+38ad]
  STDERR: 	blink_core!blink::History::StateObjectAdded [0x7ffb37ff85e8+438]
  STDERR: 	blink_core!blink::History::pushState [0x7ffb37ff810c+1cc]
  STDERR: 	blink_core!blink::V8History::InstallUnconditionalProperties [0x7ffb3a9f47a4+1374]
  STDERR: 	v8!Builtins_CallApiCallbackGeneric [0x7ffb3584d3a0+a0]
  STDERR: 	v8!Builtins_InterpreterEntryTrampoline [0x7ffb3584ace9+169]</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/replaceState-inside-back-handler-infinite.optional.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught RangeError: Maximum call stack size exceeded.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-02.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000694C02527888 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/form-submission-target/form-target-blank-useractivation-multi-globals.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/navigation-api/navigate-event/signal-abort-reentry-navigate-api-tracker.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT CRASH.
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/forms/the-input-element/selection-pointer.html`: **skipped**. Chromium's TestExpectations skips it: Disable top flakes trigger step failure on builders (`crbug.com/1386214 [ Win ] external/wpt/html/semantics/forms/the-input-element/selection-pointer.html [ Skip Timeout ]`)
- `external/wpt/html/semantics/forms/the-input-element/disabled-click-picker-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/file-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/forms/the-input-element/event-select-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>413 passed</summary>

- `external/wpt/html/semantics/forms/the-input-element/input-type-button.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-value.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-submit.html`
- `external/wpt/html/semantics/forms/the-input-element/number-does-not-render-if-invalid-value.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/input-willvalidate.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-first-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur.html`
- `external/wpt/html/semantics/forms/the-input-element/number-constraint-validation.html`
- `external/wpt/html/semantics/forms/the-input-element/clone.html`
- `external/wpt/html/semantics/forms/the-input-element/range-2.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-realignment.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-remove-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/email.html`
- `external/wpt/html/semantics/forms/the-input-element/input-seconds-leading-zeroes.html`
- `external/wpt/html/semantics/forms/the-input-element/input-width.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-user-gesture.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/radio-double-activate-pseudo.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-disconnected-group-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-activation.window.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/range.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-attempt-focus-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-04.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-add-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/date.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-input-cancel.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/time.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-prevented-default.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/number-lang-change.html`
- `external/wpt/html/semantics/forms/the-input-element/change-to-empty-value.html`
- `external/wpt/html/semantics/forms/the-input-element/password-delete-space.html`
- `external/wpt/html/semantics/forms/the-input-element/default-type.html`
- `external/wpt/html/semantics/forms/the-input-element/password.html`
- `external/wpt/html/semantics/forms/the-input-element/input-whitespace.html`
- `external/wpt/html/semantics/forms/the-input-element/url.html`
- `external/wpt/html/semantics/forms/the-input-element/time-focus-dynamic-value-change.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/input-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-trailing-zeros.html`
- `external/wpt/html/semantics/forms/the-input-element/telephone.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-file-to-text-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-height.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-groupname-case.html`
- `external/wpt/html/semantics/forms/the-input-element/time-datalist-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/image01.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-nan.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/file-input-reset-shared-file-list.html`
- `external/wpt/html/semantics/forms/the-input-element/range-restore-oninput-onchange-event.https.html`
- `external/wpt/html/semantics/forms/the-input-element/number-renders-even-if-invalid-typed.html`
- `external/wpt/html/semantics/forms/the-input-element/input-text-overflow-ellipsis-scroll.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-duplicate-id-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-cr.html`
- `external/wpt/html/semantics/forms/the-input-element/selection.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focused-and-scrolled-into-view.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/color.window.html`
- `external/wpt/html/semantics/forms/the-input-element/email-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/range-drag-after-selection.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-float.html`
- `external/wpt/html/semantics/forms/the-input-element/auto-direction-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-empty-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/cloning-steps.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/defaultValue-clobbering.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/date-readonly-keyboard.html`
- `external/wpt/html/semantics/forms/the-input-element/month.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/type-change-in-keypress-listener.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password-when-parent-has-spellcheck-attr-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validity.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepup.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/radio-multiple-selected.html`
- `external/wpt/html/semantics/forms/the-input-element/range-setattribute-value.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-nonexistent.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-value-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-importNode-to-detached-document-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden.html`
- `external/wpt/html/semantics/forms/the-input-element/large-step-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-file-input-click-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/input-form-detach-style-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-focusable-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-being-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-null.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute_v_flag.html`
- `external/wpt/html/semantics/forms/the-input-element/color.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-dirty-flag.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-checked.html`
- `external/wpt/html/semantics/forms/the-input-element/minlength.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-added-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner-reset.html`
- `external/wpt/html/semantics/forms/the-input-element/number-invalid-scientific-key-events.html`
- `external/wpt/html/semantics/forms/the-input-element/input-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password.html`
- `external/wpt/html/semantics/forms/the-input-element/input-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/reset.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-during-activation-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-keyboard-navigation-order.html`
- `external/wpt/html/semantics/forms/the-input-element/checked.xhtml`
- `external/wpt/html/semantics/forms/the-input-element/range-list-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-crlf.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/image-width-height.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-reentrant-blur.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-cross-origin-iframe.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-number-rtl-invalid-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-05.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/number.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validationmessage.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update-no-value.html`
- `external/wpt/html/semantics/forms/the-input-element/button.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/files.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/time-2.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/image-click-form-data.html`
- `external/wpt/html/semantics/forms/the-input-element/input-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/search_input.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-01.html`
- `external/wpt/html/semantics/forms/the-input-element/email-value-idn.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden-charset-case-sensitive.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-does-not-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/week.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-defaultIndeterminate.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-disabled-readonly.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-02.html`
- `external/wpt/html/semantics/forms/the-input-element/invalid-datalist-options-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/color-attributes.window.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-text-to-file-to-text.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/range-remove-on-mousedown.html`
- `external/wpt/html/semantics/forms/the-input-element/date-time-with-trusted-types.html`
- `external/wpt/html/semantics/forms/the-input-element/range-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-input-element/range-touch-events-without-touches-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-03.html`
- `external/wpt/html/semantics/forms/the-input-element/input-list.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-morphed.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-untrusted-event.html`
- `external/wpt/html/semantics/forms/the-input-element/change-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/dynamic-value-update.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/required_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/number-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength-number.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode.html`
- `external/wpt/html/semantics/forms/the-input-element/selection-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/input-disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch.window.html`
- `external/wpt/html/semantics/forms/the-input-element/input-labels.html`
- `external/wpt/html/semantics/forms/the-input-element/text.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-same-type.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/radio.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-2`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-form-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-input-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-button-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/form-target-blank-useractivation.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-base-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/form-target-iframe.html`
- `external/wpt/html/semantics/forms/form-submission-target/form-target-request-header.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin-detached-handler.tentative.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-sameorigin-crossorigindomain.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-submit-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-intercept.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-download-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-shadow-tree.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-after-fragment.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-multiple-handlers.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-back.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-single-handler-reject.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-same-document.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-multiple-handlers-and-single-reject.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-single-handler.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/restore-after-bfcache.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-restore-callback-abort.html`
- `external/wpt/navigation-api/navigate-event/intercept-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/intercept-detach-multiple.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-url.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-iframe-same-document-preventDefault-then-retry.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-detached-iframe.tentative.html`
- `external/wpt/navigation-api/navigate-event/event-constructor.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-requestSubmit.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-to-srcdoc.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-returns-non-promise.html`
- `external/wpt/navigation-api/navigate-event/intercept-navigation-back.html`
- `external/wpt/navigation-api/navigate-event/intercept-reject.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-origin-cross-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-with-target.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-origin-focus-without-user-activation.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-navigation-navigate.html`
- `external/wpt/navigation-api/navigate-event/dangling-navigate-event-after-bfcache-restore.html`
- `external/wpt/navigation-api/navigate-event/intercept-no-beforeunload.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-reload.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-fragment.html`
- `external/wpt/navigation-api/navigate-event/navigate-location.html`
- `external/wpt/navigation-api/navigate-event/navigate-meta-refresh.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-nested-navigateerror.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-traversal-during-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/intercept-canceled-event.html`
- `external/wpt/navigation-api/navigate-event/intercept-detach.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-cross-origin.sub.html`
- `external/wpt/navigation-api/navigate-event/document-open-after-replaceState.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-bfcache.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-origin-cross-document-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-after-detach.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-onformdata-navigate-crash.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-same-document-preventDefault-then-traverseTo.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-navigate-cross-site-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/intercept-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-cross-site-iframe-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/cross-origin-traversal-redirect.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-document-same-origin.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-cross-document.html`
- `external/wpt/navigation-api/navigate-event/intercept-history-replaceState.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-detach-in-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-fragment-via-href.html`
- `external/wpt/navigation-api/navigate-event/intercept-and-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-same-document-preventDefault-multiple-windows.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-navigates-top-and-same-doc-child-and-cross-doc-child.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-null-or-undefined.html`
- `external/wpt/navigation-api/navigate-event/same-url-replace-cross-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-location.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-go-0.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/navigate-window-open.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-with-target-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/intercept-resolve.html`
- `external/wpt/navigation-api/navigate-event/navigate-form.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-dynamic-index.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-download.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-opaque-origin.html`
- `external/wpt/navigation-api/navigate-event/navigatesuccess-cross-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-window-open-self.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-noop.html`
- `external/wpt/navigation-api/navigate-event/intercept-on-synthetic-event.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-cross-origin-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-fragment-via-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-back-forward.html`
- `external/wpt/navigation-api/navigate-event/defaultPrevented-window-stop-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/navigate-event-canintercept-cross-port.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-replaceState.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop-in-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-get-sourceElement.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-same-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-with-target.html`
- `external/wpt/navigation-api/navigate-event/intercepted-navigation-after-bfcache-restore.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-iframe-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-cross-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-download.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-reload.html`
- `external/wpt/navigation-api/navigate-event/potentially-reset-focus-no-document-element-crash.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-get.html`
- `external/wpt/navigation-api/navigate-event/intercept-multiple-times.html`
- `external/wpt/navigation-api/navigate-event/same-url-replace-same-document.html`
- `external/wpt/navigation-api/navigate-event/cross-origin-traversal-does-not-fire-navigate.html`
- `external/wpt/navigation-api/navigate-event/intercept-multiple-times-reject.html`
- `external/wpt/navigation-api/navigate-event/intercept-popstate-no-handler.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop-after-intercept.html`
- `external/wpt/navigation-api/navigate-event/navigate-to-javascript.html`
- `external/wpt/navigation-api/navigate-event/intercept-popstate.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-after-pushState.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-traverse.html`
- `external/wpt/navigation-api/navigate-event/replaceState-inside-back-handler.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-replaceState-crash.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-throws.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-fragment.html`
- `external/wpt/navigation-api/navigate-event/navigatesuccess-same-document.html`
- `external/wpt/navigation-api/navigate-event/intercept-same-document-history-back.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-event-canintercept-should-compare-percent-encoded-username-and-password.html`
- `external/wpt/navigation-api/navigate-event/navigate-iframe-location.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-cross-document.html`
- `external/wpt/navigation-api/navigate-event/defaultPrevented-navigation-preempted.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-same-document-in-iframe.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-top-cancels-cross-document-child.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-download-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-traversal-during-onnavigate-should-reject.html`
- `external/wpt/xhr/formdata/append.any.html`
- `external/wpt/xhr/formdata/get.any.worker.html`
- `external/wpt/xhr/formdata/iteration.any.html`
- `external/wpt/xhr/formdata/delete.any.worker.html`
- `external/wpt/xhr/formdata/has-formelement.html`
- `external/wpt/xhr/formdata/set-blob.any.worker.html`
- `external/wpt/xhr/formdata/constructor-submitter.html`
- `external/wpt/xhr/formdata/submitter-coordinate-value.html`
- `external/wpt/xhr/formdata/append.any.worker.html`
- `external/wpt/xhr/formdata/delete.any.html`
- `external/wpt/xhr/formdata/set-formelement.html`
- `external/wpt/xhr/formdata/constructor-formelement.html`
- `external/wpt/xhr/formdata/append-formelement.html`
- `external/wpt/xhr/formdata/iteration.any.worker.html`
- `external/wpt/xhr/formdata/has.any.worker.html`
- `external/wpt/xhr/formdata/get.any.html`
- `external/wpt/xhr/formdata/constructor.any.html`
- `external/wpt/xhr/formdata/foreach.any.html`
- `external/wpt/xhr/formdata/constructor-submitter-coordinate.html`
- `external/wpt/xhr/formdata/set.any.html`
- `external/wpt/xhr/formdata/get-formelement.html`
- `external/wpt/xhr/formdata/has.any.html`
- `external/wpt/xhr/formdata/constructor.any.worker.html`
- `external/wpt/xhr/formdata/foreach.any.worker.html`
- `external/wpt/xhr/formdata/set-blob.any.html`
- `external/wpt/xhr/formdata/set.any.worker.html`
- `external/wpt/xhr/formdata/delete-formelement.html`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Not passed**

The patch writer's review against Chromium's security guidelines.

- Cross-origin: JSON is only sent to an HTTP(S) URL that SecurityOrigin says is same origin with the form's document, checked on the resolved action and again after upgrade-insecure-requests; any other JSON submission sends nothing.
- The spec's redirect rule is now implemented in the browser (NavigationRequest::OnRequestRedirected): a 307/308 of a form submission that still has an application/json POST body, to a URL not same origin with the initiator, fails with ERR_UNSAFE_REDIRECT on every hop, so the body can't be forwarded to another origin.
- It reads the renderer-supplied request headers and initiator origin, which a compromised renderer controls, but such a renderer can already send any request its process may, so the check only has to hold for honest renderers.
- ok is false because none of it has been compiled or run, and the browser-side check has no browser test, only the web tests.
- Renderer:
  - name parsing indexes WTF::String with bounds checks.
  - indexes stay decimal strings, and are converted to integers only after a list's size is checked to be at most 10 digits and under the body limit, so no overflow.
  - lists store only their set items, and gaps are written while serializing, which stops at 128 MiB of output.
  - files are size-checked before they are read.
  - the encoder uses an index-based arena (no dangling pointers when containers are replaced) and serializes iteratively.
- No new IPC.
- The JSON entry list is kept on the GC'd FormSubmission (Member, traced) and passed to the navigate event as a raw pointer in the stack-allocated FrameLoadRequest, as its source element is.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/json-enctype/edge-cases.https.html`: The patch's own test, updated from the earlier draft to the current spec. Expected bodies changed: an array with a gap is an array with null (a[1]=x gives [null,"x"]; a[10], a[9], a[00] give an array of 11 items); a value after an object goes under its empty key ({"a":{"x":["1"],"":"2"}}); the index-past-64-bits case now ends with a[k] so the list becomes an object, since an array that size is refused; a submitter whose formaction is on another origin now sends nothing (no formdata event), with a same-origin control that must send JSON. The submitunchecked subtests became checks that the attribute and an expando of that name change nothing, and that an unchecked checkbox follows its value attribute, type, name and disabled state when the form is submitted. New subtests: a key that holds [, refused bodies (a[4294967295], a[99999999999999999999], a[0][4294967295]) with no request and no navigation, one formdata event per JSON submission and the navigate event's formData, a 303 then a 307 to another origin, and &lt;, U+2028 and U+2029 sent unescaped. No check was dropped.
  - Why: The old expected values were the earlier draft's rules (gaps made an object, a value after an object made an array, other origins fell back to urlencoded, submitunchecked).
  - Spec: #encoding: "A JSON array can't have a gap. An index that no entry set is submitted as null." #set-a-json-value step 5: "If existing is a map and isFile is false, then set container to existing, key to the empty string". #patch-form-submission: "If url is failure, its scheme is not an HTTP(S) scheme, or its origin is not same origin with form's node document's origin, then fail the JSON submission of form and return." #unchecked-checkboxes: "Authors don't ask for this and can't turn it off".

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
