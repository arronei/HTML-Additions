# The `enabledby` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 126/126 proposal tests on Chromium 82d80ef58c, in a one-off build with other patches. The features of this patch and of two others were on. web_tests: 11 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/enabledby-attribute`.

Ran 2026-12-27 08:40 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

21 tests: 21 passed.

<details markdown="1"><summary>21 passed</summary>

- `enabledby-attribute/tests/accessibility.html` (1/1 subtests)
- `enabledby-attribute/tests/conditions.html` (28/28 subtests)
- `enabledby-attribute/tests/events.html` (24/24 subtests)
- `enabledby-attribute/tests/focus.html` (18/18 subtests)
- `enabledby-attribute/tests/forms.html` (15/15 subtests)
- `enabledby-attribute/tests/idl.html` (9/9 subtests)
- `enabledby-attribute/tests/live-updates.html` (8/8 subtests)
- `enabledby-attribute/tests/rendering.html` (9/9 subtests)
- `enabledby-attribute/tests/trees.html` (8/8 subtests)
- `enabledby-attribute/tests/user-input.html` (6/6 subtests)
- `wpt_internal/enabledby-attribute/accessibility.html`
- `wpt_internal/enabledby-attribute/conditions.html`
- `wpt_internal/enabledby-attribute/edge-cases.html`
- `wpt_internal/enabledby-attribute/events.html`
- `wpt_internal/enabledby-attribute/focus.html`
- `wpt_internal/enabledby-attribute/forms.html`
- `wpt_internal/enabledby-attribute/idl.html`
- `wpt_internal/enabledby-attribute/live-updates.html`
- `wpt_internal/enabledby-attribute/rendering.html`
- `wpt_internal/enabledby-attribute/trees.html`
- `wpt_internal/enabledby-attribute/user-input.html`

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

- No new IPC, parsing of untrusted bytes, or cross-origin data.
- The attribute value is only used as an ID lookup in the element's own tree scope (Element::GetElementAttribute).
- The registry is a Document supplement holding `Member<>` references to connected elements, removed in RemovedFrom; the IdTargetObserver holds a `Member<Document>` and is unregistered when the entry goes; the scheduled microtask binds a WeakPersistent.
- Recursion in the dormancy algorithm is bounded by the cycle path (each element appears at most once on it), so depth is bounded by the number of elements with the attribute.
- Recompute is reentrancy-guarded, runs no script (restyle and disabled-state invalidation only, inside an EventDispatchForbiddenScope), and is deferred to a microtask only when the lifecycle doesn't allow tree mutations; when it runs in the middle of an insertion or removal it only reads the tree, restyles and resets cached disabled state, as a fieldset's disabled change does.
- The dormantchange events and focus moves run from PageAnimator after animation frame callbacks, where script may run; the elements to fire at are copied first and each is checked to be still connected, in the same document and with the attribute before its event.
- Disconnected-tree updates are guarded against reentrancy.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/enabledby-attribute/edge-cases.html`: In "style follows ID changes", hold references to a, b and p instead of finding them again by ID.
  - Why: The test changes the elements' IDs and then looked them up by their old IDs, so it got null and threw before checking anything. All 51 assertions are the same, with the same expected values.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
