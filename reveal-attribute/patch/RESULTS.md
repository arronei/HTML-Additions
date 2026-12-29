# The `reveal` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 194/194 proposal tests on Chromium 82d80ef58c, in a one-off build with other patches. Only this patch's two flags were on. web_tests: 12 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/reveal-attribute`.

Ran 2026-12-29 11:41 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

22 tests: 22 passed.

<details markdown="1"><summary>22 passed</summary>

- `reveal-attribute/tests/css.html` (8/8 subtests)
- `reveal-attribute/tests/events.html` (20/20 subtests)
- `reveal-attribute/tests/examples.html` (8/8 subtests)
- `reveal-attribute/tests/hiding.html` (53/53 subtests)
- `reveal-attribute/tests/idl.html` (34/34 subtests)
- `reveal-attribute/tests/listener-exceptions.html` (3/3 subtests)
- `reveal-attribute/tests/masked.html` (57/57 subtests)
- `reveal-attribute/tests/rendering.html` (3/3 subtests)
- `reveal-attribute/tests/type-clipboard.https.html` (3/3 subtests)
- `reveal-attribute/tests/type.html` (5/5 subtests)
- `wpt_internal/reveal-attribute/autofill.html`
- `wpt_internal/reveal-attribute/css.html`
- `wpt_internal/reveal-attribute/edge-cases.html`
- `wpt_internal/reveal-attribute/events.html`
- `wpt_internal/reveal-attribute/examples.html`
- `wpt_internal/reveal-attribute/hiding.html`
- `wpt_internal/reveal-attribute/idl.html`
- `wpt_internal/reveal-attribute/listener-exceptions.html`
- `wpt_internal/reveal-attribute/masked.html`
- `wpt_internal/reveal-attribute/rendering.html`
- `wpt_internal/reveal-attribute/type-clipboard.https.html`
- `wpt_internal/reveal-attribute/type.html`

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

- No new IPC and nothing cross-origin.
- The only new parsing is the masked-character property (an ident or a CSS string, through the standard helpers), stored as an AtomicString; LayoutText builds the masked text with StringBuilder and records offset-map entries wherever a mask's length differs from the cluster it replaces, as it already did for clusters.
- The state is a lazily created garbage-collected RevealState traced from HTMLInputElement; the reveal event task holds the input and event with WrapPersistent, as popovers do.
- Script (beforereveal) runs only where events already fire or at the top of an operation before anything changes: the blur dispatch, the reveal button's click and the field's keydown default handlers, the revealed and value setters (before the value changes), form reset after the reset event and before the controls reset (the list is copied first, as before), PrepareForSubmission just before the submit event, form.submit() before the submission is scheduled, the visibility change before visibilitychange, and the reveal event task.
- Paths in the middle of DOM or value changes (ParseAttribute, UpdateType, DisabledAttributeChanged, RemovedFrom, SetValue) only change state and defer beforereveal to the task; they never run script.
- The keydown handler updates the style and layout tree to see whether the button is rendered, outside style and layout.
- The rule that an autofilled value can't be shown until the user edits it no longer depends on IsAutofilled() alone: the field keeps its own flag, set by every fill, by a clone and by autofill's paste, and cleared only by an edit by the user.
- Suggested values are always masked.
- Independent review of the whole patch: ok, by reading the code; no memory-safety problem, no script at an unsafe time and no path in normal use that shows a filled-in value in the clear.
- It found one contrived way around the rule, which needs a page that moves the focus while autofill pastes (see the known gaps).

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/reveal-attribute/edge-cases.html`: After Tab has moved the focus to the reveal button, keys are pressed where the focus is (`test_driver.Actions()`), not with `send_keys(input, …)`. No assertion changed.
  - Why: In content_shell, `send_keys()` focuses the element it is given first, which moves the focus from the button back to the field, so the test pressed the key in the wrong place. Approved on 2026-12-25.
- `wpt_internal/reveal-attribute/hiding.html`: The proposal's test puts the text cursor at the end of the field before it types. No assertion changed.
  - Why: In content_shell the cursor starts at the beginning of the field. Approved on 2026-12-25.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
