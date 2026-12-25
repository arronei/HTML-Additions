# Pending forms patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

0/194 proposal tests; web_tests: 13 tests ran as expected, 5 didn't: New failures: wpt_internal/pending-forms/replaced.https.html, wpt_internal/pending-forms/targets-tab.https.html, wpt_internal/pending-forms/algorithm.html, wpt_internal/pending-forms/submitting.html, wpt_internal/pending-forms/blocking.html

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

38 tests: 13 passed, 3 skipped, 22 failed.

#### Didn't pass or didn't run

- `pending-forms/tests/algorithm.html`: **failed** (0/17 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the form starts submitting between submit and formdata when it is submitted with a click
  assert_true: singlesubmit is supported expected true got false
  FAIL  the form starts submitting between submit and formdata when it is submitted with requestSubmit()
  assert_true: singlesubmit is supported expected true got false
  FAIL  the form starts submitting between submit and formdata when it is submitted with requestSubmit(button)
  assert_true: singlesubmit is supported expected true got false
  FAIL  the form starts submitting between submit and formdata when it is submitted with submit()
  assert_true: singlesubmit is supported expected true got false
  FAIL  a form that a formdata listener removes stops submitting at once
  assert_true: singlesubmit is supported expected true got false
  FAIL  a form that a submit listener removes waits only for its promises
  assert_true: singlesubmit is supported expected true got false
  FAIL  a form whose action isn&#39;t a valid URL stops submitting at once
  assert_true: singlesubmit is supported expected true got false
  FAIL  a form with method=dialog has stopped submitting once the dialog is closed
  assert_true: singlesubmit is supported expected true got false
  FAIL  a form with method=dialog waits for the promises of its submit event
  assert_true: singlesubmit is supported expected true got false
  FAIL  a form whose target gets no navigable, because a sandbox blocks the popup, stops submitting at once
  assert_true: singlesubmit is supported expected true got false
  FAIL  a form in a document sandboxed against submitting forms never starts submitting
  assert_true: singlesubmit is supported expected true got false
  FAIL  submissions whose planned navigation is replaced before it starts are over
  assert_true: singlesubmit is supported expected true got false
  FAIL  submit() in a submit listener that doesn&#39;t cancel leaves nothing behind
  assert_true: singlesubmit is supported expected true got false
  FAIL  submissions that start inside submit and formdata are not counted
  assert_true: singlesubmit is supported expected true got false
  FAIL  new FormData(form) starts no submission and ends none
  assert_true: singlesubmit is supported expected true got false
  FAIL  a submission that fails validation never starts, and one that skips it does
  assert_true: singlesubmit is supported expected true got false
  FAIL  each form has its own pending submissions
  assert_true: singlesubmit is supported expected true got false</pre>

  </details>
- `wpt_internal/pending-forms/algorithm.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007C5C02101688 URL: about:blank?reset-web-test</pre>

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
- `wpt_internal/pending-forms/replaced.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a move to a fragment that a navigate listener takes over ends the submission
    promise_test: Unhandled rejection with value: object &quot;Error: Still waiting after several seconds: the intercepted move replaces the form&#39;s navigation (#submission-over, note; HTML, navigate to a fragment)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `pending-forms/tests/wait-until.html`: **failed** (0/9 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a canceled submission lasts until every promise is fulfilled or rejected
  assert_true: singlesubmit is supported expected true got false
  FAIL  waitUntil() doesn&#39;t cancel the submission, and both must be over
  assert_true: singlesubmit is supported expected true got false
  FAIL  a value that isn&#39;t a promise is converted to one
  assert_true: singlesubmit is supported expected true got false
  FAIL  each submit event has its own promises, also when one is dispatched inside another
  assert_true: singlesubmit is supported expected true got false
  FAIL  waitUntil() can be called later in the dispatch of the event
  assert_true: singlesubmit is supported expected true got false
  FAIL  settled promises, repeated promises, and values that aren&#39;t promises
  assert_true: singlesubmit is supported expected true got false
  FAIL  promises from listeners in different places all count
  assert_true: singlesubmit is supported expected true got false
  FAIL  overlapping submissions end independently, in any order
  assert_true: singlesubmit is supported expected true got false
  FAIL  stopping the page and history.pushState() don&#39;t end a submission that only waits for promises
  assert_true: singlesubmit is supported expected true got false</pre>

  </details>
- `pending-forms/tests/time-limit.html`: **failed** (0/40 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  singlesubmit=&quot;0.05s&quot; has a short limit
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;.05s&quot; has a short limit
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;0.0001s&quot; has a short limit
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot; 0.05s&quot; has a short limit
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;0.05 S\n&quot; has a short limit
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;0m 0.05s&quot; has a short limit
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;0.01s0.04s&quot; has a short limit
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;PT0.05S&quot; has a short limit
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;PT0.05s&quot; has a short limit
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;P0DT0H0M0.05S&quot; has a short limit
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;T0.05S&quot; has a short limit
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;0s&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;PT0S&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;P&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;0.05&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;50&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;50ms&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;0.05ms&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;0.0005m&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;0.05sec&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;0.05s.&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;0,05s&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;5e-2s&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;-0.05s&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;+0.05s&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;pt0.05s&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;P1MT0.05S&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;1y 0.05s&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;0.05s┬&#225;&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;┘&#225;.05s&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;soon&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;3600s&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;1m&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;1m 0.05s&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;PT1M&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;1h&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;1D&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;2w&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false
  FAIL  singlesubmit=&quot;99999999999999999999s&quot; has no limit, or a long one
  assert_true: singlesubmit is supported expected true got false</pre>

  </details>
- `pending-forms/tests/time-limit-start.html`: **failed** (0/6 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the time limit is read from the attribute at each submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  the time limit counts from the start of the last submission that is still pending
  assert_true: singlesubmit is supported expected true got false
  FAIL  the time limit counts from after the submit event
  assert_true: singlesubmit is supported expected true got false
  FAIL  after the time limit the first submission goes on beside the second
  assert_true: singlesubmit is supported expected true got false
  FAIL  form.submit() starts the time limit over
  assert_true: singlesubmit is supported expected true got false
  FAIL  the time limit counts from before the formdata event
  assert_true: singlesubmit is supported expected true got false</pre>

  </details>
- `pending-forms/tests/targets.https.html`: **failed** (0/17 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a form that targets a frame can be used again when the new document is active, before it has loaded
  assert_true: singlesubmit is supported expected true got false
  FAIL  a 204 response in the target frame ends the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  a 205 response in the target frame ends the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  a download in the target frame ends the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  stopping the target frame ends the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  another navigation of the target frame ends the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  removing the target frame ends the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  a navigation of another frame doesn&#39;t end the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  submissions of one form to two frames go on beside each other
  assert_true: singlesubmit is supported expected true got false
  FAIL  a button&#39;s formtarget is the target that counts
  assert_true: singlesubmit is supported expected true got false
  FAIL  an error page in the target frame ends the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  a document from another origin in the target frame ends the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  a 204 response in a target frame of another origin ends the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  a download in a target frame of another origin ends the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  a form that targets its parent is submitting until the parent&#39;s navigation is over
  assert_true: singlesubmit is supported expected true got false
  FAIL  a submission that only moves the target frame to a fragment is over at once
  assert_true: singlesubmit is supported expected true got false
  FAIL  a navigation that the target frame&#39;s page takes over lasts until its handler has finished
  assert_true: singlesubmit is supported expected true got false</pre>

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
  Harness: the test ran to completion.</pre>

  </details>
- `pending-forms/tests/submitting.html`: **failed** (0/12 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a form without the attribute is submitting from its submission until the navigation is over
  assert_true: singlesubmit is supported expected true got false
  FAIL  a navigation whose handler fails is over
  assert_true: singlesubmit is supported expected true got false
  FAIL  forms submitted by script are submitting too, with no button
  assert_true: singlesubmit is supported expected true got false
  FAIL  a form that is invalid, canceled, or method=dialog never starts submitting
  assert_true: singlesubmit is supported expected true got false
  FAIL  a canceled navigate event ends the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  a submission that only moves to a fragment is over at once
  assert_true: singlesubmit is supported expected true got false
  FAIL  a form whose target is a frame is submitting until the frame has its new document
  assert_true: singlesubmit is supported expected true got false
  FAIL  a 204 response ends the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  a response that is a download ends the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  stopping the navigation ends the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  without the attribute, a second submission replaces the first
  assert_true: singlesubmit is supported expected true got false
  FAIL  style sheets can use :submitting
  assert_true: singlesubmit is supported expected true got false</pre>

  </details>
- `pending-forms/tests/targets-tab.https.html`: **failed** (0/6 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a form that opens a new tab is submitting until the new tab has the response
  assert_true: singlesubmit is supported expected true got false
  FAIL  a form that opens a new tab is submitting for as long as the response takes
  assert_true: singlesubmit is supported expected true got false
  FAIL  a 204 response in another tab ends the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  closing the tab ends the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  a form whose target is a tab that shows another origin stops submitting when the navigation begins
  assert_true: singlesubmit is supported expected true got false
  FAIL  a form moved into a document with no navigable does not tell when a tab of another origin gets its response
  assert_true: singlesubmit is supported expected true got false</pre>

  </details>
- `pending-forms/tests/selector.html`: **failed** (0/10 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  :submitting is a pseudo-class without arguments
  assert_true: singlesubmit is supported expected true got false
  FAIL  only the form and the submit button that was pressed match
  assert_true: singlesubmit is supported expected true got false
  FAIL  the default button matches after Enter in a field
  assert_true: singlesubmit is supported expected true got false
  FAIL  every submitter of a pending submission matches, until its own submissions are over
  assert_true: singlesubmit is supported expected true got false
  FAIL  whether a button matches follows its form owner and its type
  assert_true: singlesubmit is supported expected true got false
  FAIL  style is updated when the state changes, for the form, the button, and the elements around them
  assert_true: singlesubmit is supported expected true got false
  FAIL  :submitting has the specificity of a pseudo-class
  assert_true: singlesubmit is supported expected true got false
  FAIL  nothing looks different until the page styles it
  assert_true: singlesubmit is supported expected true got false
  FAIL  controls named &quot;submitting&quot; or &quot;singleSubmit&quot; don&#39;t change how the form works
  assert_true: singlesubmit is supported expected true got false
  FAIL  a button that moves into another form that is submitting doesn&#39;t match there
  assert_true: singlesubmit is supported expected true got false</pre>

  </details>
- `pending-forms/tests/replaced.https.html`: **failed** (0/11 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  stopping the page while the server hasn&#39;t answered ends the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  a link or script that navigates the page elsewhere ends the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  another form&#39;s submission ends this one&#39;s
  assert_true: singlesubmit is supported expected true got false
  FAIL  a second submission of the same form replaces the first one&#39;s navigation, and only the first one ends
  assert_true: singlesubmit is supported expected true got false
  FAIL  form.submit() submits a form that blocks new submissions, and replaces its navigation
  assert_true: singlesubmit is supported expected true got false
  FAIL  history.replaceState() during a submission doesn&#39;t end it
  assert_true: singlesubmit is supported expected true got false
  FAIL  history.pushState() during a submission doesn&#39;t end it
  assert_true: singlesubmit is supported expected true got false
  FAIL  a move to a fragment during a submission doesn&#39;t end it
  assert_true: singlesubmit is supported expected true got false
  FAIL  after the time limit a new submission replaces the navigation of the first
  assert_true: singlesubmit is supported expected true got false
  FAIL  going back within the document ends the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  a move to a fragment that a navigate listener takes over ends the submission
  assert_true: singlesubmit is supported expected true got false</pre>

  </details>
- `pending-forms/tests/refused.https.html`: **failed** (0/7 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a navigation that Content Security Policy refuses ends the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  a navigation that sandboxing refuses ends the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  a navigation that is refused because the page is moving through its history ends the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  a javascript: URL that produces no document ends the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  a URL for other software that sandboxing refuses to open ends the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  a form that is removed and put back is still submitting
  assert_true: singlesubmit is supported expected true got false
  FAIL  a submission ends while its form is out of the document
  assert_true: singlesubmit is supported expected true got false</pre>

  </details>
- `pending-forms/tests/navigation-over.https.html`: **failed** (0/10 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a 204 response ends the submission, and the form can be submitted again
  assert_true: singlesubmit is supported expected true got false
  FAIL  a 205 response ends the submission, and the form can be submitted again
  assert_true: singlesubmit is supported expected true got false
  FAIL  a download ends the submission, and the form can be submitted again
  assert_true: singlesubmit is supported expected true got false
  FAIL  a download ends the submission when it starts, not when it is complete
  assert_true: singlesubmit is supported expected true got false
  FAIL  a POST is submitting until its response arrives too
  assert_true: singlesubmit is supported expected true got false
  FAIL  a submission lasts through a redirect
  assert_true: singlesubmit is supported expected true got false
  FAIL  the submission is over when the next page replaces the form&#39;s, before it has loaded
  assert_true: singlesubmit is supported expected true got false
  FAIL  a 204 response doesn&#39;t end a submission that waits for a promise too
  assert_true: singlesubmit is supported expected true got false
  FAIL  the data is the form&#39;s from when it was submitted, and edits and a reset change nothing about the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  a submission lasts for as long as the response takes
  assert_true: singlesubmit is supported expected true got false</pre>

  </details>
- `pending-forms/tests/message.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the message isn&#39;t in the page, moves no focus, and doesn&#39;t get in the way
  assert_true: singlesubmit is supported expected true got false</pre>

  </details>
- `pending-forms/tests/intercept.html`: **failed** (0/8 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  an intercepted navigation is over when every handler has finished
  assert_true: singlesubmit is supported expected true got false
  FAIL  an intercepted navigation is over when one handler has failed, though another hasn&#39;t finished
  assert_true: singlesubmit is supported expected true got false
  FAIL  an intercepted navigation with no handler is over at once
  assert_true: singlesubmit is supported expected true got false
  FAIL  an intercepted move to a fragment lasts until its handler has finished
  assert_true: singlesubmit is supported expected true got false
  FAIL  stopping an intercepted navigation ends the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  a navigation that replaces an intercepted one ends the submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  a form whose navigate event is canceled can be submitted again
  assert_true: singlesubmit is supported expected true got false
  FAIL  a submission whose promises are settled first lasts until its navigation is over
  assert_true: singlesubmit is supported expected true got false</pre>

  </details>
- `pending-forms/tests/idl.html`: **failed** (0/9 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  singleSubmit reflects singlesubmit
  assert_equals: null without the attribute expected (object) null but got (undefined) undefined
  FAIL  submitting is a read-only boolean on HTMLFormElement
  assert_equals: false for a new form expected (boolean) false but got (undefined) undefined
  FAIL  waitUntil() throws for events the browser isn&#39;t dispatching
  Cannot read properties of undefined (reading &#39;length&#39;)
  FAIL  waitUntil() throws after the submit event has been dispatched
  assert_true: singlesubmit is supported expected true got false
  FAIL  singleSubmit and submitting are accessors on HTMLFormElement only
  assert_equals: singleSubmit is an accessor on HTMLFormElement.prototype (#script) expected &quot;function&quot; but got &quot;undefined&quot;
  FAIL  singleSubmit converts values and returns them as they are
  assert_equals: &quot;&quot; is converted to a string and written as it is (#script) expected (string) &quot;&quot; but got (object) null
  FAIL  the singleSubmit setter runs custom element reactions
  assert_true: singlesubmit is supported expected true got false
  FAIL  waitUntil() is an operation of SubmitEvent with one required argument
  assert_equals: waitUntil() is a method of SubmitEvent (#script) expected &quot;function&quot; but got &quot;undefined&quot;
  FAIL  waitUntil() returns undefined, and throws once formdata fires
  assert_true: singlesubmit is supported expected true got false</pre>

  </details>
- `pending-forms/tests/fully-active.html`: **failed** (0/7 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  removing a frame ends the submissions of the forms in it
  assert_true: singlesubmit is supported expected true got false
  FAIL  navigating away ends the submissions of the page&#39;s forms, whatever they wait for
  assert_true: singlesubmit is supported expected true got false
  FAIL  navigating the page around a frame ends the submissions of the forms in the frame
  assert_true: singlesubmit is supported expected true got false
  FAIL  a form whose document isn&#39;t fully active never starts submitting
  assert_true: singlesubmit is supported expected true got false
  FAIL  a submit listener that removes its own frame leaves no submission behind, whatever promise it gave
  assert_true: singlesubmit is supported expected true got false
  FAIL  a formdata listener that removes its own frame ends the submission, whatever it waits for
  assert_true: singlesubmit is supported expected true got false
  FAIL  a page that comes back from the back/forward cache has no form that is submitting
  assert_true: singlesubmit is supported expected true got false</pre>

  </details>
- `pending-forms/tests/blocking.html`: **failed** (0/15 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a press on one submit button blocks them all: button
  assert_true: singlesubmit is supported expected true got false
  FAIL  a press on one submit button blocks them all: submit
  assert_true: singlesubmit is supported expected true got false
  FAIL  a press on one submit button blocks them all: image
  assert_true: singlesubmit is supported expected true got false
  FAIL  a press on one submit button blocks them all: outside
  assert_true: singlesubmit is supported expected true got false
  FAIL  Enter in the only field of a form without a button is ignored
  assert_true: singlesubmit is supported expected true got false
  FAIL  a double click submits the form once
  assert_true: singlesubmit is supported expected true got false
  FAIL  a press is ignored when a listener stops the click&#39;s propagation, and when script dispatches the click
  assert_true: singlesubmit is supported expected true got false
  FAIL  a click listener that removes or adds the attribute decides about its own press
  assert_true: singlesubmit is supported expected true got false
  FAIL  an ignored submission fires no event, validates nothing, and moves no focus
  assert_true: singlesubmit is supported expected true got false
  FAIL  only the form that is submitting ignores new submissions
  assert_true: singlesubmit is supported expected true got false
  FAIL  submissions that never start, or are over at once, block nothing
  assert_true: singlesubmit is supported expected true got false
  FAIL  a submission that form.submit() started blocks the next press
  assert_true: singlesubmit is supported expected true got false
  FAIL  a clone of a form that is submitting isn&#39;t submitting
  assert_true: singlesubmit is supported expected true got false
  FAIL  removing, putting back, or resetting a form doesn&#39;t end its submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  a form in a shadow tree works the same
  assert_true: singlesubmit is supported expected true got false</pre>

  </details>
- `pending-forms/tests/singlesubmit.html`: **failed** (0/9 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a second press is ignored until the submission is over
  assert_true: singlesubmit is supported expected true got false
  FAIL  every way to submit the form is blocked
  assert_true: singlesubmit is supported expected true got false
  FAIL  without the attribute nothing is blocked
  assert_true: singlesubmit is supported expected true got false
  FAIL  the attribute is checked at each submission
  assert_true: singlesubmit is supported expected true got false
  FAIL  the check comes before constraint validation
  assert_true: singlesubmit is supported expected true got false
  FAIL  form.submit() isn&#39;t blocked
  assert_true: singlesubmit is supported expected true got false
  FAIL  a time limit lets the form be submitted again
  assert_true: singlesubmit is supported expected true got false
  FAIL  no value, zero, and values that aren&#39;t durations mean no limit
  assert_true: singlesubmit is supported expected true got false
  FAIL  a form that really navigates is blocked, and unblocked when the page stays
  assert_true: singlesubmit is supported expected true got false</pre>

  </details>
- `wpt_internal/pending-forms/blocking.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a form in a shadow tree works the same
    promise_test: Unhandled rejection with value: object &quot;Error: element in different document or iframe&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/pending-forms/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/pending-forms/manual/message-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/pending-forms/manual/over-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>13 passed</summary>

- `wpt_internal/pending-forms/fully-active.html`
- `wpt_internal/pending-forms/refused.https.html`
- `wpt_internal/pending-forms/selector.html`
- `wpt_internal/pending-forms/intercept.html`
- `wpt_internal/pending-forms/wait-until.html`
- `wpt_internal/pending-forms/time-limit-start.html`
- `wpt_internal/pending-forms/idl.html`
- `wpt_internal/pending-forms/edge-cases.html`
- `wpt_internal/pending-forms/targets.https.html`
- `wpt_internal/pending-forms/time-limit.html`
- `wpt_internal/pending-forms/message.html`
- `wpt_internal/pending-forms/navigation-over.https.html`
- `wpt_internal/pending-forms/singlesubmit.html`

</details>

### Memory safety: Not passed

378 tests ran as expected, 10 didn't: 4 of them also fail without the feature. New failures: wpt_internal/pending-forms/algorithm.html, wpt_internal/pending-forms/singlesubmit.html, wpt_internal/pending-forms/submitting.html, wpt_internal/pending-forms/blocking.html, wpt_internal/pending-forms/targets-tab.https.html, wpt_internal/pending-forms/replaced.https.html

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

399 tests: 368 passed, 11 skipped, 8 expected failures, 4 known failures, 2 flaky, 6 failed.

#### Didn't pass or didn't run

- `wpt_internal/pending-forms/replaced.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a move to a fragment that a navigate listener takes over ends the submission
    promise_test: Unhandled rejection with value: object &quot;Error: Still waiting after several seconds: the intercepted move replaces the form&#39;s navigation (#submission-over, note; HTML, navigate to a fragment)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/pending-forms/blocking.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a form in a shadow tree works the same
    promise_test: Unhandled rejection with value: object &quot;Error: element in different document or iframe&quot;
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
- `wpt_internal/pending-forms/algorithm.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] each form has its own pending submissions
    assert_equals: both forms were submitted: the elements that match :submitting (#the-submitting-pseudo-class) expected &quot;one b1 two b2&quot; but got &quot;two b2&quot;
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
- `wpt_internal/pending-forms/idl.html`: **flaky** (FAIL PASS). Passed on a retry: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE4021016A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`: **flaky** (TIMEOUT TIMEOUT PASS). Passed on a retry: TIMEOUT TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC4023016A0 URL: about:blank?reset-web-test
  #EOF</pre>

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
- `external/wpt/html/semantics/forms/form-submission-target/form-target-blank-useractivation-multi-globals.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940211A400 URL: about:blank?reset-web-test
  #EOF</pre>

  </details>
- `external/wpt/css/selectors/invalidation/has-complexity.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT PASS CRASH FAIL.
- `external/wpt/navigation-api/navigate-event/signal-abort-reentry-navigate-api-tracker.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT CRASH.
- `external/wpt/navigation-api/navigate-event/intercept-stops-ongoing-cross-document-navigation.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/navigation-api/navigate-event/reentry-from-focus-reset-navigate-api-tracker.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [38720:38076:1225/120004.971:FATAL:third_party\blink\renderer\core\navigation_api\navigation_api.cc:797] Check failed: !ongoing_api_method_tracker_. 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::CheckLogMessage::~CheckLogMessage [0x7ff6dca6a7e0+b0] (D:\src\chromium\src\base\check.cc:205)
  STDERR: 	content_shell!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7ff6dca6a0bb+b] (D:\src\chromium\src\base\check.cc:378)
  STDERR: 	content_shell!blink::NavigationApi::DispatchNavigateEvent [0x7ff6e51819ad+6c5d]
  STDERR: 	content_shell!blink::History::StateObjectAdded [0x7ff6e6c63b28+5d8]
  STDERR: 	content_shell!blink::History::pushState [0x7ff6e6c6332c+50c]
  STDERR: 	content_shell!blink::V8History::InstallInterfaceTemplate [0x7ff6ede87fc9+2e09]
  STDERR: 	content_shell!Builtins_CallApiCallbackGeneric [0x7ff6f99450a0+a0]
  STDERR: 	content_shell!Builtins_InterpreterEntryTrampoline [0x7ff6f99429e9+169]</pre>

  </details>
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
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `wpt_internal/pending-forms/manual/message-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/pending-forms/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/pending-forms/manual/over-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>368 passed</summary>

- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin-detached-handler.tentative.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-submit-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-sameorigin-crossorigindomain.html`
- `external/wpt/navigation-api/navigate-event/intercept-history-replaceState.html`
- `external/wpt/navigation-api/navigate-event/intercept-resolve.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-detached-iframe.tentative.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-cross-origin.sub.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-with-target.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-fragment-via-href.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-reload.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-cross-document.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-opaque-origin.html`
- `external/wpt/navigation-api/navigate-event/potentially-reset-focus-no-document-element-crash.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-go-0.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-bfcache.html`
- `external/wpt/navigation-api/navigate-event/navigate-to-srcdoc.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-traverse.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-returns-non-promise.html`
- `external/wpt/navigation-api/navigate-event/intercept-detach-multiple.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-nested-navigateerror.html`
- `external/wpt/navigation-api/navigate-event/replaceState-inside-back-handler.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-event-canintercept-cross-port.html`
- `external/wpt/navigation-api/navigate-event/intercept-canceled-event.html`
- `external/wpt/navigation-api/navigate-event/navigate-to-javascript.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/intercept-on-synthetic-event.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-throws.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-traversal-during-onnavigate-should-reject.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-download-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-download.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-replaceState.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-fragment-via-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-origin-cross-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-navigation-navigate.html`
- `external/wpt/navigation-api/navigate-event/intercept-detach.html`
- `external/wpt/navigation-api/navigate-event/document-open-after-replaceState.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-same-document.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-multiple-handlers-and-single-reject.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-multiple-handlers.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/restore-after-bfcache.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-single-handler.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-back.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-restore-callback-abort.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-single-handler-reject.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-same-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-event-canintercept-should-compare-percent-encoded-username-and-password.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-download.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-same-document-preventDefault-multiple-windows.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-after-detach.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-with-target.html`
- `external/wpt/navigation-api/navigate-event/navigate-form.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-origin-focus-without-user-activation.html`
- `external/wpt/navigation-api/navigate-event/navigate-window-open.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-after-fragment.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop-after-intercept.html`
- `external/wpt/navigation-api/navigate-event/intercept-popstate-no-handler.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-url.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-intercept.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-document-same-origin.html`
- `external/wpt/navigation-api/navigate-event/intercept-reject.html`
- `external/wpt/navigation-api/navigate-event/same-url-replace-same-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-dynamic-index.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-get.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-replaceState-crash.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop-in-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-fragment.html`
- `external/wpt/navigation-api/navigate-event/navigatesuccess-cross-document.html`
- `external/wpt/navigation-api/navigate-event/intercept-no-beforeunload.html`
- `external/wpt/navigation-api/navigate-event/intercept-multiple-times-reject.html`
- `external/wpt/navigation-api/navigate-event/intercept-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-detach-in-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-cross-origin-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/cross-origin-traversal-redirect.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-same-document-in-iframe.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-location.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-after-pushState.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-noop.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-cross-site-iframe-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/intercept-multiple-times.html`
- `external/wpt/navigation-api/navigate-event/defaultPrevented-window-stop-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-back-forward.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-top-cancels-cross-document-child.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/event-constructor.html`
- `external/wpt/navigation-api/navigate-event/intercept-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-navigates-top-and-same-doc-child-and-cross-doc-child.html`
- `external/wpt/navigation-api/navigate-event/navigate-window-open-self.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-shadow-tree.html`
- `external/wpt/navigation-api/navigate-event/navigate-meta-refresh.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-navigate-cross-site-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-iframe-location.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-requestSubmit.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-same-document-preventDefault-then-traverseTo.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-with-target-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-traversal-during-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/defaultPrevented-navigation-preempted.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-cross-document.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-null-or-undefined.html`
- `external/wpt/navigation-api/navigate-event/intercept-popstate.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-iframe-same-document-preventDefault-then-retry.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-cross-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/intercept-navigation-back.html`
- `external/wpt/navigation-api/navigate-event/navigate-location.html`
- `external/wpt/navigation-api/navigate-event/same-url-replace-cross-document.html`
- `external/wpt/navigation-api/navigate-event/intercept-same-document-history-back.html`
- `external/wpt/navigation-api/navigate-event/intercepted-navigation-after-bfcache-restore.html`
- `external/wpt/navigation-api/navigate-event/dangling-navigate-event-after-bfcache-restore.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-origin-cross-document-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-iframe-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/cross-origin-traversal-does-not-fire-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-onformdata-navigate-crash.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-reload.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-download-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigatesuccess-same-document.html`
- `external/wpt/navigation-api/navigate-event/intercept-and-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-fragment.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-get-sourceElement.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element-subject-child-mutation.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child-sibling-remove.html`
- `external/wpt/css/selectors/invalidation/defined.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/has-non-identifying-compound-insertion.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-subject-position.html`
- `external/wpt/css/selectors/invalidation/child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree-002.html`
- `external/wpt/css/selectors/invalidation/negated-last-of-type-invalidation.html`
- `external/wpt/css/selectors/invalidation/hover-active-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element.html`
- `external/wpt/css/selectors/invalidation/part-lang.html`
- `external/wpt/css/selectors/invalidation/has-maybe-featureless.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/attribute-or-elemental-selectors-in-has.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-xhtml.xhtml`
- `external/wpt/css/selectors/invalidation/has-in-ancestor-position.html`
- `external/wpt/css/selectors/invalidation/nth-of-namespace-class-invalidation-crash.html`
- `external/wpt/css/selectors/invalidation/input-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-pseudoclass-only.html`
- `external/wpt/css/selectors/invalidation/part-dir.html`
- `external/wpt/css/selectors/invalidation/open-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/crashtests/nth-child-of-attribute-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/has-pseudoclass-only-crash.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-document-element.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/not-002.html`
- `external/wpt/css/selectors/invalidation/has-in-is-non-subject-compound.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-multiple-document-elements.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-002.html`
- `external/wpt/css/selectors/invalidation/negated-first-of-type-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-child-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-checked.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-004.html`
- `external/wpt/css/selectors/invalidation/has-sibling-propagation.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/dir-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-headingoffset.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/quirks-mode-stylesheet-dynamic-add-001.html`
- `external/wpt/css/selectors/invalidation/input-children-changed.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/negated-nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-shared-argument-multiple-rules.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/has-with-is-child-combinator.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-003.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-003-crash.html`
- `external/wpt/css/selectors/invalidation/any-link-pseudo.html`
- `external/wpt/css/selectors/invalidation/focus-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-sibling.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/where.html`
- `external/wpt/css/selectors/invalidation/host-context-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-002-crash.html`
- `external/wpt/css/selectors/invalidation/user-action-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo-and-never-matching.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has-display-none.html`
- `external/wpt/css/selectors/invalidation/first-child-last-child.html`
- `external/wpt/css/selectors/invalidation/nth-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-is.html`
- `external/wpt/css/selectors/invalidation/typed-child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/any-link-attribute-removal.html`
- `external/wpt/css/selectors/invalidation/media-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/part-pseudo.html`
- `external/wpt/css/selectors/invalidation/sheet-attribute-selector.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-001.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/host-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-not.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-first-in-sibling-chain.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-slot-reassignment.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-for-wiping-an-element.html`
- `external/wpt/css/selectors/invalidation/placeholder-shown.html`
- `external/wpt/css/selectors/invalidation/not-001.html`
- `external/wpt/css/selectors/invalidation/fullscreen-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-complex.html`
- `external/wpt/css/selectors/invalidation/has-side-effect.html`
- `external/wpt/css/selectors/invalidation/selectorText-dynamic-001.html`
- `external/wpt/css/selectors/invalidation/is.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/has-in-sibling-position.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-is.html`
- `external/wpt/css/selectors/invalidation/has-sibling-insertion-removal.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-after-removing-non-first-element.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-001.html`
- `external/wpt/css/selectors/invalidation/user-valid-user-invalid.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-has.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-hover.html`
- `external/wpt/css/selectors/invalidation/nth-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/has-in-adjacent-position.html`
- `external/wpt/css/selectors/invalidation/input-in-range-in-has-with-readonly.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-append-first-node.html`
- `external/wpt/css/selectors/invalidation/class-id-attr.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/has-css-nesting-shared.html`
- `external/wpt/css/selectors/invalidation/has-in-parent-position.html`
- `external/wpt/css/selectors/invalidation/modal-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-has.html`
- `external/wpt/css/selectors/invalidation/input-in-range-with-disabled.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-001-crash.html`
- `external/wpt/css/selectors/invalidation/subject-has-invalidation-with-display-none-anchor-element.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-002.html`
- `external/wpt/css/selectors/invalidation/negated-has-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/location-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/option-disabled-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr-largedom.html`
- `external/wpt/css/selectors/invalidation/input-in-range-disabled-crash.html`
- `external/wpt/css/selectors/invalidation/id-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/negated-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute.html`
- `external/wpt/css/selectors/invalidation/state-in-has.html`
- `external/wpt/css/selectors/invalidation/attribute-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class.html`
- `external/wpt/css/selectors/invalidation/enabled-disabled.html`
- `external/wpt/css/selectors/invalidation/has-unstyled.html`
- `external/wpt/css/selectors/invalidation/has-custom-state-crash.html`
- `external/wpt/css/selectors/invalidation/attribute.html`
- `external/wpt/css/selectors/invalidation/target-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/media-loading-pseudo-classes-in-has.sub.html`
- `external/wpt/css/selectors/invalidation/defined-in-has.html`
- `external/wpt/css/selectors/invalidation/sibling.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute-xml.xhtml`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-complex-in-has.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-base-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/form-target-request-header.html`
- `external/wpt/html/semantics/forms/form-submission-target/form-target-blank-useractivation.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-form-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-button-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/form-target-iframe.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-input-target.html`
- `wpt_internal/pending-forms/time-limit.html`
- `wpt_internal/pending-forms/edge-cases.html`
- `wpt_internal/pending-forms/targets.https.html`
- `wpt_internal/pending-forms/intercept.html`
- `wpt_internal/pending-forms/fully-active.html`
- `wpt_internal/pending-forms/navigation-over.https.html`
- `wpt_internal/pending-forms/time-limit-start.html`
- `wpt_internal/pending-forms/wait-until.html`
- `wpt_internal/pending-forms/message.html`
- `wpt_internal/pending-forms/selector.html`
- `wpt_internal/pending-forms/refused.https.html`
- `fast/forms/submit/submit-appearance-basic.html`
- `fast/forms/submit/submit-focus-by-mouse.html`

</details>

### Regressions: Passed

366 tests ran as expected, 4 didn't: 4 of them also fail without the feature.

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

378 tests: 360 passed, 8 skipped, 6 expected failures, 4 known failures.

#### Didn't pass or didn't run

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
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-crossdocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when clicking on an &lt;a&gt; element that navigates cross-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/replaceState-inside-back-handler-infinite.optional.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught RangeError: Maximum call stack size exceeded.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/reentry-from-focus-reset-navigate-api-tracker.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [24184:28820:1225/114015.200:FATAL:third_party\blink\renderer\core\navigation_api\navigation_api.cc:797] Check failed: !ongoing_api_method_tracker_. 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffb5f706195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffb5f6e0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffb5f53eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffb5f53ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::CheckLogMessage::~CheckLogMessage [0x7ffb5f5091db+5b] (o:\base\check.cc:205)
  STDERR: 	base!logging::CheckNoreturnError::~CheckNoreturnError [0x7ffb5f508c4b+b] (o:\base\check.cc:373)
  STDERR: 	blink_core!blink::NavigationApi::DispatchNavigateEvent [0x7ffb248144fd+38ad]
  STDERR: 	blink_core!blink::History::StateObjectAdded [0x7ffb231585e8+438]
  STDERR: 	blink_core!blink::History::pushState [0x7ffb2315810c+1cc]
  STDERR: 	blink_core!blink::V8History::InstallUnconditionalProperties [0x7ffb25b547a4+1374]
  STDERR: 	v8!Builtins_CallApiCallbackGeneric [0x7ffb2c64d3a0+a0]
  STDERR: 	v8!Builtins_InterpreterEntryTrampoline [0x7ffb2c64ace9+169]</pre>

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
- `external/wpt/html/semantics/forms/form-submission-target/form-target-blank-useractivation-multi-globals.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/navigation-api/navigate-event/signal-abort-reentry-navigate-api-tracker.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: CRASH TIMEOUT.
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>360 passed</summary>

- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin-detached-handler.tentative.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-submit-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-sameorigin-crossorigindomain.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/navigate-to-srcdoc.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-with-target-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/intercept-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/intercept-same-document-history-back.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-fragment.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-with-target.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-throws.html`
- `external/wpt/navigation-api/navigate-event/navigatesuccess-cross-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/document-open-after-replaceState.html`
- `external/wpt/navigation-api/navigate-event/navigatesuccess-same-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-traversal-during-onnavigate-should-reject.html`
- `external/wpt/navigation-api/navigate-event/intercept-no-beforeunload.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-same-document-preventDefault-then-traverseTo.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-intercept.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-single-handler-reject.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-single-handler.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-restore-callback-abort.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-back.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-multiple-handlers.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-same-document.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-multiple-handlers-and-single-reject.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/restore-after-bfcache.html`
- `external/wpt/navigation-api/navigate-event/defaultPrevented-window-stop-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-onformdata-navigate-crash.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-fragment-via-href.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-origin-cross-document.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-cross-origin.sub.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-same-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-cross-document.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop.html`
- `external/wpt/navigation-api/navigate-event/intercept-detach-multiple.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-detach-in-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/same-url-replace-cross-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-location.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-download.html`
- `external/wpt/navigation-api/navigate-event/intercept-resolve.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop-after-intercept.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-cross-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-back-forward.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/navigate-window-open-self.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-navigates-top-and-same-doc-child-and-cross-doc-child.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-replaceState-crash.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-origin-focus-without-user-activation.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-reload.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-url.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-download-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/intercepted-navigation-after-bfcache-restore.html`
- `external/wpt/navigation-api/navigate-event/intercept-reject.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-go-0.html`
- `external/wpt/navigation-api/navigate-event/cross-origin-traversal-does-not-fire-navigate.html`
- `external/wpt/navigation-api/navigate-event/intercept-multiple-times-reject.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-navigation-navigate.html`
- `external/wpt/navigation-api/navigate-event/intercept-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-returns-non-promise.html`
- `external/wpt/navigation-api/navigate-event/defaultPrevented-navigation-preempted.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-traversal-during-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-iframe-same-document-preventDefault-then-retry.html`
- `external/wpt/navigation-api/navigate-event/intercept-history-replaceState.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/navigate-window-open.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-replaceState.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-dynamic-index.html`
- `external/wpt/navigation-api/navigate-event/intercept-multiple-times.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-detached-iframe.tentative.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-after-detach.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-top-cancels-cross-document-child.html`
- `external/wpt/navigation-api/navigate-event/intercept-and-navigate.html`
- `external/wpt/navigation-api/navigate-event/intercept-on-synthetic-event.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-download.html`
- `external/wpt/navigation-api/navigate-event/intercept-popstate-no-handler.html`
- `external/wpt/navigation-api/navigate-event/navigate-iframe-location.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-null-or-undefined.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-origin-cross-document-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-after-fragment.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-download-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-navigate-cross-site-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-event-canintercept-cross-port.html`
- `external/wpt/navigation-api/navigate-event/same-url-replace-same-document.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-shadow-tree.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-same-document-in-iframe.html`
- `external/wpt/navigation-api/navigate-event/event-constructor.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-same-document-preventDefault-multiple-windows.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-cross-site-iframe-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-with-target.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-fragment.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-get.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-noop.html`
- `external/wpt/navigation-api/navigate-event/dangling-navigate-event-after-bfcache-restore.html`
- `external/wpt/navigation-api/navigate-event/navigate-form.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-document-same-origin.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-fragment-via-navigate.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop-in-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/cross-origin-traversal-redirect.html`
- `external/wpt/navigation-api/navigate-event/navigate-event-canintercept-should-compare-percent-encoded-username-and-password.html`
- `external/wpt/navigation-api/navigate-event/intercept-canceled-event.html`
- `external/wpt/navigation-api/navigate-event/potentially-reset-focus-no-document-element-crash.html`
- `external/wpt/navigation-api/navigate-event/navigate-to-javascript.html`
- `external/wpt/navigation-api/navigate-event/navigate-location.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-iframe-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-requestSubmit.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-traverse.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-get-sourceElement.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-reload.html`
- `external/wpt/navigation-api/navigate-event/replaceState-inside-back-handler.html`
- `external/wpt/navigation-api/navigate-event/navigate-meta-refresh.html`
- `external/wpt/navigation-api/navigate-event/intercept-popstate.html`
- `external/wpt/navigation-api/navigate-event/intercept-detach.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-cross-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-nested-navigateerror.html`
- `external/wpt/navigation-api/navigate-event/intercept-navigation-back.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-after-pushState.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-cross-origin-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-bfcache.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-opaque-origin.html`
- `external/wpt/css/selectors/invalidation/crashtests/nth-child-of-attribute-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/has-pseudoclass-only-crash.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-headingoffset.html`
- `external/wpt/css/selectors/invalidation/has-css-nesting-shared.html`
- `external/wpt/css/selectors/invalidation/has-non-identifying-compound-insertion.html`
- `external/wpt/css/selectors/invalidation/quirks-mode-stylesheet-dynamic-add-001.html`
- `external/wpt/css/selectors/invalidation/child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/input-children-changed.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element.html`
- `external/wpt/css/selectors/invalidation/first-child-last-child.html`
- `external/wpt/css/selectors/invalidation/has-in-adjacent-position.html`
- `external/wpt/css/selectors/invalidation/input-in-range-in-has-with-readonly.html`
- `external/wpt/css/selectors/invalidation/class-id-attr.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-xhtml.xhtml`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-multiple-document-elements.html`
- `external/wpt/css/selectors/invalidation/user-valid-user-invalid.html`
- `external/wpt/css/selectors/invalidation/has-with-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/defined.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/attribute-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/host-context-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/option-disabled-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-003.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-complex.html`
- `external/wpt/css/selectors/invalidation/has-in-parent-position.html`
- `external/wpt/css/selectors/invalidation/input-in-range-disabled-crash.html`
- `external/wpt/css/selectors/invalidation/part-pseudo.html`
- `external/wpt/css/selectors/invalidation/location-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-has.html`
- `external/wpt/css/selectors/invalidation/sheet-attribute-selector.html`
- `external/wpt/css/selectors/invalidation/attribute-or-elemental-selectors-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-004.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/input-in-range-with-disabled.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/modal-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/typed-child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/host-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute-xml.xhtml`
- `external/wpt/css/selectors/invalidation/nth-child-of-is.html`
- `external/wpt/css/selectors/invalidation/negated-first-of-type-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-002.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/negated-has-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree-002.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-child-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/state-in-has.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-slot-reassignment.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-002-crash.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-subject-position.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-001.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-document-element.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/media-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/any-link-pseudo.html`
- `external/wpt/css/selectors/invalidation/has-append-first-node.html`
- `external/wpt/css/selectors/invalidation/placeholder-shown.html`
- `external/wpt/css/selectors/invalidation/has-side-effect.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo-and-never-matching.html`
- `external/wpt/css/selectors/invalidation/has-in-sibling-position.html`
- `external/wpt/css/selectors/invalidation/user-action-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-checked.html`
- `external/wpt/css/selectors/invalidation/nth-of-namespace-class-invalidation-crash.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-002.html`
- `external/wpt/css/selectors/invalidation/has-with-is-child-combinator.html`
- `external/wpt/css/selectors/invalidation/selectorText-dynamic-001.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree.html`
- `external/wpt/css/selectors/invalidation/attribute.html`
- `external/wpt/css/selectors/invalidation/part-lang.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/negated-nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-complexity.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/has-sibling-insertion-removal.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/has-custom-state-crash.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element-subject-child-mutation.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/negated-last-of-type-invalidation.html`
- `external/wpt/css/selectors/invalidation/has-in-is-non-subject-compound.html`
- `external/wpt/css/selectors/invalidation/negated-nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-unstyled.html`
- `external/wpt/css/selectors/invalidation/defined-in-has.html`
- `external/wpt/css/selectors/invalidation/sibling.html`
- `external/wpt/css/selectors/invalidation/subject-has-invalidation-with-display-none-anchor-element.html`
- `external/wpt/css/selectors/invalidation/nth-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/has-sibling-propagation.html`
- `external/wpt/css/selectors/invalidation/has-shared-argument-multiple-rules.html`
- `external/wpt/css/selectors/invalidation/focus-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class.html`
- `external/wpt/css/selectors/invalidation/has-pseudoclass-only.html`
- `external/wpt/css/selectors/invalidation/hover-active-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/has-with-not.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-001.html`
- `external/wpt/css/selectors/invalidation/dir-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/not-001.html`
- `external/wpt/css/selectors/invalidation/id-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has-display-none.html`
- `external/wpt/css/selectors/invalidation/target-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/fullscreen-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-003-crash.html`
- `external/wpt/css/selectors/invalidation/negated-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-is.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute.html`
- `external/wpt/css/selectors/invalidation/any-link-attribute-removal.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-001-crash.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/negated-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-for-wiping-an-element.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-first-in-sibling-chain.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/where.html`
- `external/wpt/css/selectors/invalidation/not-002.html`
- `external/wpt/css/selectors/invalidation/has-in-ancestor-position.html`
- `external/wpt/css/selectors/invalidation/enabled-disabled.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-hover.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child.html`
- `external/wpt/css/selectors/invalidation/part-dir.html`
- `external/wpt/css/selectors/invalidation/input-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/media-loading-pseudo-classes-in-has.sub.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr-largedom.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child-sibling-remove.html`
- `external/wpt/css/selectors/invalidation/is.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-after-removing-non-first-element.html`
- `external/wpt/css/selectors/invalidation/open-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-sibling.html`
- `external/wpt/css/selectors/invalidation/has-maybe-featureless.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-class-in-has.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-target/form-target-blank-useractivation.html`
- `external/wpt/html/semantics/forms/form-submission-target/form-target-request-header.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-input-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/form-target-iframe.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-base-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-form-target.html`
- `external/wpt/html/semantics/forms/form-submission-target/rel-button-target.html`
- `fast/forms/submit/submit-appearance-basic.html`
- `fast/forms/submit/submit-focus-by-mouse.html`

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

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Pending**

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/pending-forms`.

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
