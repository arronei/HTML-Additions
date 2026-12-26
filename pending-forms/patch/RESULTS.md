# Pending forms patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 190/194 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: New failures: wpt_internal/pending-forms/algorithm.html, wpt_internal/pending-forms/blocking.html, wpt_internal/pending-forms/replaced.https.html, wpt_internal/pending-forms/singlesubmit.html, wpt_internal/pending-forms/submitting.html, wpt_internal/pending-forms/targets-tab.https.html, wpt_internal/pending-forms/wait-until.html. 11 of the patch's 18 own web test files pass.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/pending-forms`.

Ran 2026-12-26 05:35 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

24 tests: 14 passed, 10 failed.

### Didn't pass or didn't run

- `pending-forms/tests/algorithm.html`: **failed** (16/17 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  each form has its own pending submissions
  assert_equals: both forms were submitted: the elements that match :submitting (#the-submitting-pseudo-class) expected &quot;one b1 two b2&quot; but got &quot;two b2&quot;</pre>

  </details>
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
- `wpt_internal/pending-forms/algorithm.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] each form has its own pending submissions
    assert_equals: both forms were submitted: the elements that match :submitting (#the-submitting-pseudo-class) expected &quot;one b1 two b2&quot; but got &quot;two b2&quot;</pre>

  </details>
- `wpt_internal/pending-forms/blocking.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] a form in a shadow tree works the same
    promise_test: Unhandled rejection with value: object &quot;Error: element in different document or iframe&quot;</pre>

  </details>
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
- `wpt_internal/pending-forms/wait-until.html`: **failed** (FAIL). The picture didn't match its reference.

<details markdown="1"><summary>14 passed</summary>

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

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
