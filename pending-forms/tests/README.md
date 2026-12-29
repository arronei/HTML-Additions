# Pending forms: tests

Conformance tests for the [Pending Forms spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is still
  manual or untestable, and where the spec is ambiguous.
- [baseline-passes.json](baseline-passes.json) is empty: no subtest passes in a browser without the feature.
  `node tools/run-tests.mjs --baseline pending-forms`, in a stock Chrome, fails and names any that does.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature. Each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the feature mustn't change), and a check by eye where it can't (the message, the Stop and Back buttons, assistive technology). |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how. Select a test
to read it. Each new assertion message says what the spec expects and which section says so.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/pending-forms/tests/idl.html) | `singleSubmit` and the read-only `submitting` are accessors on `HTMLFormElement` only, how `singleSubmit` converts and returns values, custom element reactions, and when `SubmitEvent.waitUntil()` throws. |
| [submitting.html](https://github.com/arronei/HTML-Additions/blob/main/pending-forms/tests/submitting.html) | When a form starts and stops submitting: a new submission, a canceled or invalid one, `method=dialog`, and a move to a fragment. `:submitting` matches the form and only the pressed button, in style sheets too. |
| [singlesubmit.html](https://github.com/arronei/HTML-Additions/blob/main/pending-forms/tests/singlesubmit.html) | A second press, another button, Enter in a field, and `requestSubmit()` are ignored, before validation, and `form.submit()` isn't. The button keeps focus and isn't disabled. Time limits, and values that aren't one. |
| [wait-until.html](https://github.com/arronei/HTML-Additions/blob/main/pending-forms/tests/wait-until.html) | A submission lasts until every promise is settled, and until its navigation is over if it isn't canceled. Stopping the page doesn't end one that only waits for promises. Promises from several listeners, nested events, and overlapping submissions; values that aren't promises; and a call after an `await`. |
| [algorithm.html](https://github.com/arronei/HTML-Additions/blob/main/pending-forms/tests/algorithm.html) | The changes to the submit algorithm, step by step: the state starts between `submit` and `formdata`, whichever way the form is submitted, and ends at once when no navigation is planned (a listener removed the form, `method=dialog`, an invalid action, a blocked popup). A planned navigation that a later one replaces, and submissions inside `submit` and `formdata`. |
| [blocking.html](https://github.com/arronei/HTML-Additions/blob/main/pending-forms/tests/blocking.html) | What `singlesubmit` ignores: every kind of submit button, Enter, a double click, and clicks that script dispatches or a listener stops. An ignored press fires no event, validates nothing, and moves no focus. Other forms, clones, shadow trees, and removing or resetting the form. |
| [time-limit.html](https://github.com/arronei/HTML-Additions/blob/main/pending-forms/tests/time-limit.html) | 40 values of the attribute: which are a limit, how long it is, and which are none, by HTML's rules for durations. |
| [time-limit-start.html](https://github.com/arronei/HTML-Additions/blob/main/pending-forms/tests/time-limit-start.html) | The limit counts from between the `submit` and `formdata` events of the last submission that is still pending, also one from `form.submit()`, and is read at each press. The first submission goes on when it passes. |
| [selector.html](https://github.com/arronei/HTML-Additions/blob/main/pending-forms/tests/selector.html) | `:submitting`: its syntax and specificity, what matches with each kind of submit button and with several submissions, a change of form owner or type, updates of the style of the elements around, and no default look. |
| [real-navigations.https.html](https://github.com/arronei/HTML-Additions/blob/main/pending-forms/tests/real-navigations.https.html) | Forms that really navigate, a page or a frame: submitting while the response is awaited, and over with the new document, a 204 response, a download, or a stopped navigation. A second submission replaces the first, or is blocked with `singlesubmit`. |
| [navigation-over.https.html](https://github.com/arronei/HTML-Additions/blob/main/pending-forms/tests/navigation-over.https.html) | How a navigation in the form's own page ends: a 204 or 205 response, a download, when it starts, and the next page, before it has loaded. A redirect or a slow response doesn't end it. The data is fixed at the press. |
| [replaced.https.html](https://github.com/arronei/HTML-Additions/blob/main/pending-forms/tests/replaced.https.html) | Stopping the page, another navigation, another form, a second submission, and going back within the page end it. `pushState()`, `replaceState()`, and a move to a fragment don't, unless a `navigate` listener takes the move over. |
| [refused.https.html](https://github.com/arronei/HTML-Additions/blob/main/pending-forms/tests/refused.https.html) | Navigations that Content Security Policy, a sandbox, or a move through the history refuses; `javascript:` and other URLs with no document; and a form that is out of the document. |
| [intercept.html](https://github.com/arronei/HTML-Additions/blob/main/pending-forms/tests/intercept.html) | Navigations that a `navigate` listener takes over or cancels: over when every handler has finished, or one has failed. |
| [targets.https.html](https://github.com/arronei/HTML-Additions/blob/main/pending-forms/tests/targets.https.html) | Forms that submit to a frame of the same or another origin, or to the parent: the state lasts until that has its new document, and ends in all the same ways, or when the frame is removed. Two submissions to different frames don't end each other. |
| [targets-tab.https.html](https://github.com/arronei/HTML-Additions/blob/main/pending-forms/tests/targets-tab.https.html) | Forms that submit to another tab: the state lasts for as long as the response takes, and ends with a 204 response or when the tab is closed. |
| [fully-active.html](https://github.com/arronei/HTML-Additions/blob/main/pending-forms/tests/fully-active.html) | The state is gone when the page is: a frame that is removed, also by a listener during the submission, or that navigates, and a page that comes back from the back/forward cache. |
| [message.html](https://github.com/arronei/HTML-Additions/blob/main/pending-forms/tests/message.html) | The browser's message isn't in the DOM, moves no focus, and fires no events. Script can't see more of it. |

Tests that need the server to answer at a chosen moment, with a 204 or a download for example, use a service worker, [resources/server-sw.js](resources/server-sw.js).
A service worker needs a secure context, so their names end in `.https.html`. It is removed when the file is done. The tests with a frame of another origin use
web-platform-tests' [pipes](https://web-platform-tests.org/writing-tests/server-pipes.html) instead, and `tools/run-tests.mjs` supports the three they use. No test may rely on `trickle()` to hold back a whole response: a
web-platform-tests server delays only the body, and a navigation is over when the headers arrive.

## Expected failures with the polyfill

134 of the 194 subtests pass with the polyfill, and 53 are in [expected-failures.json](../polyfill/expected-failures.json). The other 7 depend on timing, and
are in [varying-results.json](../polyfill/varying-results.json). [REQUIREMENTS.md](REQUIREMENTS.md#expected-failures-with-the-polyfill) gives the reason for each.

| Kind | Subtests | What fails |
| --- | --- | --- |
| Limit of script (impossible in JavaScript) | 0 | |
| Polyfill gap (possible, not done) | 27, and the 7 that vary | A target frame, or the parent, is watched only for its `load` event (13, in targets.https.html and refused.https.html); submissions that end at once, or start without a `formdata` event (6, algorithm.html); a new tab is given one second (targets-tab.https.html); a canceled submission that a user starts begins a moment late (selector.html, and the 7 that vary); selector support (3, selector.html); shadow trees (blocking.html); a form out of the document (refused.https.html); the message is in the page (message.html). |
| Polyfill bug (wrong) | 26 | A navigation that ends quickly leaves the form submitting (13, in navigation-over.https.html, real-navigations.https.html, refused.https.html, and replaced.https.html); an aborted `signal` counts as the end (3, replaced.https.html); an intercepted fragment (intercept.html); promises of nested `submit` events (wait-until.html); a frame that a `submit` listener removes (fully-active.html); how durations are parsed (5, time-limit.html); clones (blocking.html); getters that accept any element (idl.html). |

## Manual tests

Script can't see the browser's message, press Stop, or hear a screen reader. In a browser without the feature, each step fails at once with its buttons
disabled.

| Test | What to check |
| --- | --- |
| [manual/message-manual.html](https://github.com/arronei/HTML-Additions/blob/main/pending-forms/tests/manual/message-manual.html) | When the message shows and when it doesn't, at every kind of button and with the clock changed, where, how many at a time, and when it goes away. |
| [manual/over-manual.https.html](https://github.com/arronei/HTML-Additions/blob/main/pending-forms/tests/manual/over-manual.https.html) | What a user does to end a submission: Stop, Back, staying on the page, a mail program, and a blocked popup. |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/pending-forms/tests/manual/assistive-technology-manual.html) | With a screen reader: the submit buttons are unavailable while the form ignores them, whatever the page's own `aria-disabled` says, the form isn't busy, and the message is announced without interrupting. |
