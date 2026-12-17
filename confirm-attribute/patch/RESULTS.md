# The `confirm` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Pending**

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/confirm-attribute`.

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

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/confirm-attribute/edge-cases.html`: Rewritten to answer the prompt with key presses (helpers.js) instead of relying on content_shell answering window.confirm() synchronously with OK; adds cases for cancel's event properties, the prompt not being in the DOM, two open prompts, removing and re-inserting the element, and asking again from a confirm listener. The old 'submitting again from a confirm listener is ignored' and 'removing the element from a confirm listener stops the action' expectations follow the spec now: a new prompt opens, and the action runs but finds no form owner. The patch's own test was written for the old blocking window.confirm() implementation, which the spec doesn't allow; it isn't one of the proposal's tests. Spec: Script keeps running; showing the prompt doesn't block it. ... Set element's confirm prompt to null. ... Fire an event named confirm at element ... Run prompt's action.
- `wpt_internal/confirm-attribute/edge-cases.html`: 'an invalid form doesn't ask' (line 175) passes its event types to record() with 'invalid' added: record(t, ['click', 'confirm', 'cancel', 'submit', 'invalid']). The assertion is unchanged. helpers.js record() no longer listens for invalid by default, so the test couldn't see the invalid event it asserts. A harness fix; the assertion is unchanged.
- `wpt_internal/confirm-attribute/edge-cases.html`: Strengthened the negative tests ('doesn't apply', 'empty attribute', 'canceled click', 'invalid form', 'form.submit()'): after the action they press Esc and wait, so a prompt opened by mistake fires cancel and fails the unchanged assertions. Added tests for the onconfirm content attribute, for clicks on the prompt's buttons not bubbling into the page, and for an activation during the confirmed action asking again. Review feedback: the negative tests never answered a prompt, so one opened by mistake went unnoticed. This only adds checks; no expected value changed.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
