# Pending forms: tests

Conformance tests for the [Pending Forms spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a test
to read it.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/pending-forms/tests/idl.html) | `singleSubmit` and the read-only `submitting` on `HTMLFormElement`, and when `SubmitEvent.waitUntil()` throws. |
| [submitting.html](https://github.com/arronei/HTML-Additions/blob/main/pending-forms/tests/submitting.html) | When a form starts and stops submitting: a new submission, a canceled or invalid one, `method=dialog`, a move to a fragment, a frame as the target, a 204 response, a download, and a stopped or replaced navigation. `:submitting` matches the form and only the pressed button, in style sheets too. |
| [singlesubmit.html](https://github.com/arronei/HTML-Additions/blob/main/pending-forms/tests/singlesubmit.html) | A second press, another button, Enter in a field, and `requestSubmit()` are ignored, before validation, and `form.submit()` isn't. The button keeps focus and isn't disabled. Time limits, and values that aren't one. |
| [wait-until.html](https://github.com/arronei/HTML-Additions/blob/main/pending-forms/tests/wait-until.html) | A submission lasts until every promise is settled, and until its navigation is over if it isn't canceled. |
| [manual/message-manual.html](manual/message-manual.html) | For a person to check: when the browser shows its message, what a screen reader says, and the Back button. Script can't see the message. |

Some tests need a slow response, a 204, or a download. They ask for it with web-platform-tests'
[pipes](https://web-platform-tests.org/writing-tests/server-pipes.html), and `tools/run-tests.mjs` supports the three they use.

No automated test passes in a browser without the feature.
