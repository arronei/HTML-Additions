# The `confirm` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 119/119 proposal tests on Chromium 82d80ef58c, in a one-off build with other patches. web_tests: 13 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/confirm-attribute`.

Ran 2026-12-29 20:05 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

26 tests: 24 passed, 2 skipped.

### Didn't pass or didn't run

- `wpt_internal/confirm-attribute/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/confirm-attribute/manual/prompt-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>24 passed</summary>

- `confirm-attribute/tests/actions.html` (18/18 subtests)
- `confirm-attribute/tests/activation.html` (2/2 subtests)
- `confirm-attribute/tests/applies.html` (7/7 subtests)
- `confirm-attribute/tests/changes.html` (17/17 subtests)
- `confirm-attribute/tests/events.html` (7/7 subtests)
- `confirm-attribute/tests/idl.html` (19/19 subtests)
- `confirm-attribute/tests/new-tab.html` (6/6 subtests)
- `confirm-attribute/tests/prompt.html` (15/15 subtests)
- `confirm-attribute/tests/styling.html` (11/11 subtests)
- `confirm-attribute/tests/submit.html` (16/16 subtests)
- `confirm-attribute/tests/reftests/backdrop.html` (1/1 subtests)
- `wpt_internal/confirm-attribute/actions.html`
- `wpt_internal/confirm-attribute/activation.html`
- `wpt_internal/confirm-attribute/applies.html`
- `wpt_internal/confirm-attribute/changes.html`
- `wpt_internal/confirm-attribute/edge-cases.html`
- `wpt_internal/confirm-attribute/events.html`
- `wpt_internal/confirm-attribute/idl.html`
- `wpt_internal/confirm-attribute/new-tab.html`
- `wpt_internal/confirm-attribute/prompt.html`
- `wpt_internal/confirm-attribute/reftests/backdrop.html`
- `wpt_internal/confirm-attribute/styling-edge-cases.html`
- `wpt_internal/confirm-attribute/styling.html`
- `wpt_internal/confirm-attribute/submit.html`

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

No new parsing or IPC. The message is set as text content and as an aria-label of user-agent elements in a closed user-agent shadow root, never parsed as markup. The prompt is an ordinary modal `<dialog>` in the page's own document (top layer, inert, close watcher), so it can't show anything a page couldn't show with showModal(), it doesn't look like browser UI, and it doesn't block other pages. Script runs at the same points as before (activation behavior, form submission) plus when the user answers, never during style or layout. Removing an element closes its prompt before the removal starts (from RemoveChild/RemoveChildren, at the point where blur events already run), skipped whenever script or event dispatch is forbidden; RemoveChild re-checks the child's parent afterwards as it already does for blur handlers. Other removals only update a map and post a task to close the dialog. The check for elements that can no longer ask runs from an internal animation frame callback, after the page's own callbacks and before style and layout, works on a copy of the open prompts and re-reads the map after each decline event. All references are Oilpan Members, the posted task holds a Persistent only until it runs, and the controller re-checks state after script: a prompt whose dialog went away is discarded, the confirmed-action pass-through is consumed once, and PrepareForSubmission re-checks the frame and connection as it always does. Nothing is cross-origin.

The last change lets pages style the prompt's message and buttons. A page could already restyle or cover the whole prompt with `::confirm`, so the prompt isn't a trusted indicator. It had an independent review, and what that found is fixed.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/confirm-attribute/edge-cases.html`: Rewritten to answer the prompt with key presses (helpers.js) instead of relying on content_shell answering window.confirm() synchronously with OK; adds cases for cancel's event properties, the prompt not being in the DOM, two open prompts, removing and re-inserting the element, and asking again from a confirm listener. The old 'submitting again from a confirm listener is ignored' and 'removing the element from a confirm listener stops the action' expectations follow the spec now: a new prompt opens, and the action runs but finds no form owner.
  - Why: The patch's own test was written for the old blocking window.confirm() implementation, which the spec doesn't allow; it isn't one of the proposal's tests.
  - Spec: Script keeps running; showing the prompt doesn't block it. ... Set element's confirm prompt to null. ... Fire an event named confirm at element ... Run prompt's action.
- `wpt_internal/confirm-attribute/edge-cases.html`: 'an invalid form doesn't ask' (line 175) passes its event types to record() with 'invalid' added: record(t, ['click', 'confirm', 'cancel', 'submit', 'invalid']). The assertion is unchanged.
  - Why: helpers.js record() no longer listens for invalid by default, so the test couldn't see the invalid event it asserts. A harness fix; the assertion is unchanged.
- `wpt_internal/confirm-attribute/edge-cases.html`: Strengthened the negative tests ('doesn't apply', 'empty attribute', 'canceled click', 'invalid form', 'form.submit()'): after the action they press Esc and wait, so a prompt opened by mistake fires cancel and fails the unchanged assertions. Added tests for the onconfirm content attribute, for clicks on the prompt's buttons not bubbling into the page, and for an activation during the confirmed action asking again.
  - Why: Review feedback: the negative tests never answered a prompt, so one opened by mistake went unnoticed. This only adds checks; no expected value changed.
- `wpt_internal/confirm-attribute/edge-cases.html`: Every `cancel` the patch's own tests expected from a declined prompt is now `decline` (event lists, answers and the 'decline bubbles, can't be canceled, and is trusted' test).
  - Why: The spec renamed the event; this follows the spec, not the code.
  - Spec: If confirmed is false, then fire an event named decline at element, with the bubbles attribute initialized to true, and return.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
