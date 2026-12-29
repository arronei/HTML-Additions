# Pending forms patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 194/194 proposal tests on Chromium 82d80ef58c, in a one-off build with other patches, with only this feature on. web_tests: 16 tests ran as expected. 2 didn't, singlesubmit.html and submitting.html, because Chromium's own test server sends the headers of a slow answer at once; the same checks pass in the proposal's tests.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/pending-forms`.

Ran 2026-12-29 19:30 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

35 tests: 33 passed, 2 failed.

### Didn't pass or didn't run

- `wpt_internal/pending-forms/singlesubmit.html`: **failed** (FAIL). Fails only on Chromium's own test server, which sends the headers of a slow answer at once, so the navigation is over when the test looks. The same checks pass in the proposal's tests, whose server holds back the whole answer.
  <details><summary>Log excerpt</summary>

  <pre>FATAL:third_party/blink/renderer/core/navigation_api/navigation_api.cc:798] Check failed: !ongoing_api_method_tracker_.
  #6 blink::NavigationApi::DispatchNavigateEvent()
  #7 blink::History::StateObjectAdded()
  #8 blink::History::pushState()
  #9 blink::(anonymous namespace)::v8_history::PushStateOperationCallback()</pre>

  </details>
- `wpt_internal/pending-forms/submitting.html`: **failed** (FAIL). Fails only on Chromium's own test server, which sends the headers of a slow answer at once, so the navigation is over when the test looks. The same checks pass in the proposal's tests, whose server holds back the whole answer.
  <details><summary>Log excerpt</summary>

  <pre>FATAL:third_party/blink/renderer/core/navigation_api/navigation_api.cc:798] Check failed: !ongoing_api_method_tracker_.
  #6 blink::NavigationApi::DispatchNavigateEvent()
  #7 blink::History::StateObjectAdded()
  #8 blink::History::pushState()
  #9 blink::(anonymous namespace)::v8_history::PushStateOperationCallback()</pre>

  </details>

<details markdown="1"><summary>33 passed</summary>

- `pending-forms/tests/algorithm.html` (17/17 subtests)
- `pending-forms/tests/blocking.html` (15/15 subtests)
- `pending-forms/tests/fully-active.html` (7/7 subtests)
- `pending-forms/tests/idl.html` (9/9 subtests)
- `pending-forms/tests/intercept.html` (8/8 subtests)
- `pending-forms/tests/message.html` (1/1 subtests)
- `pending-forms/tests/navigation-over.https.html` (10/10 subtests)
- `pending-forms/tests/refused.https.html` (7/7 subtests)
- `pending-forms/tests/replaced.https.html` (11/11 subtests)
- `pending-forms/tests/selector.html` (10/10 subtests)
- `pending-forms/tests/singlesubmit.html` (9/9 subtests)
- `pending-forms/tests/submitting.html` (12/12 subtests)
- `pending-forms/tests/targets-tab.https.html` (6/6 subtests)
- `pending-forms/tests/targets.https.html` (17/17 subtests)
- `pending-forms/tests/time-limit-start.html` (6/6 subtests)
- `pending-forms/tests/time-limit.html` (40/40 subtests)
- `pending-forms/tests/wait-until.html` (9/9 subtests)
- `wpt_internal/pending-forms/algorithm.html`
- `wpt_internal/pending-forms/blocking.html`
- `wpt_internal/pending-forms/edge-cases.html`
- `wpt_internal/pending-forms/fully-active.html`
- `wpt_internal/pending-forms/idl.html`
- `wpt_internal/pending-forms/intercept.html`
- `wpt_internal/pending-forms/message.html`
- `wpt_internal/pending-forms/navigation-over.https.html`
- `wpt_internal/pending-forms/refused.https.html`
- `wpt_internal/pending-forms/replaced.https.html`
- `wpt_internal/pending-forms/selector.html`
- `wpt_internal/pending-forms/targets-tab.https.html`
- `wpt_internal/pending-forms/targets.https.html`
- `wpt_internal/pending-forms/time-limit-start.html`
- `wpt_internal/pending-forms/time-limit.html`
- `wpt_internal/pending-forms/wait-until.html`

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

- One new IPC: an optional PendingFormNavigation receiver in CreateNewWindowParams, an interface without methods.
- The browser never binds it, reads nothing from it, and uses it only when the window is a form submission's and opens in a new browsing context group; it moves it into the new window's NavigationRequest, whose destruction closes it.
- A compromised renderer could learn from it when a window that it opened itself has its first response, and nothing about the result; the spec has an open issue on whether pages may learn that.
- Otherwise the patch only reads loading-state messages that the browser already sends (RemoteFrame::DidStartLoading and DidStopLoading).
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
- For noopener new tabs the state ends when the tab's first navigation does, as the spec says.
- The validation bubble shows a fixed browser string, and script can't make it appear without a trusted user press.
- Independent review: ok after two fixes (a sorted-map conflict when stacked, and a registry entry that could keep a detached form's document alive).
- Every hold on a navigation is released when the navigation commits, is dropped, stopped, replaced or detached, after a 10-second remote fallback, or when the form's document is destroyed, and the registry can't keep frames or documents alive.
- waitUntil() works only on trusted submit events while they are being dispatched, and the 'still being sent' bubble shows only for a fresh trusted press, with fixed text and no change of focus.
- Independent review of the hidden-from-the-form change: ok after one fix (a form moved into a document without a frame is now treated as hidden).
- When a submission's navigation begins, a target that is cross-origin to the form, isn't the form's own frame or an ancestor, and isn't in a same-origin document releases the hold at once, so form.submitting and :submitting can't reveal when another origin's window got its response or finished loading.
- Independent review of the frameless-form narrowing (58d37b9): ok after one fix; an unknown origin counts as hidden, so the form can't reveal when a cross-origin target gets its response.
- Independent review of the new tab pipe and the intercepted fragment: ok after two fixes (a missing include, and a hold that could stay when the form had moved to another document).

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
