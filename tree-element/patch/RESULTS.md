# The `tree` element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 173/173 proposal tests on Chromium 82d80ef58c, in a one-off build with other patches. The features of this patch and of six others were on. web_tests: 18 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/tree-element`.

Ran 2026-12-27 05:13 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

35 tests: 35 passed.

<details markdown="1"><summary>35 passed</summary>

- `tree-element/tests/accessibility.html` (6/6 subtests)
- `tree-element/tests/events.html` (25/25 subtests)
- `tree-element/tests/examples.html` (11/11 subtests)
- `tree-element/tests/focus.html` (13/13 subtests)
- `tree-element/tests/idl.html` (16/16 subtests)
- `tree-element/tests/keyboard.html` (20/20 subtests)
- `tree-element/tests/pointer.html` (15/15 subtests)
- `tree-element/tests/pseudo-elements.html` (8/8 subtests)
- `tree-element/tests/reftests/default-tree.html` (1/1 subtests)
- `tree-element/tests/reftests/stray-items.html` (1/1 subtests)
- `tree-element/tests/reftests/styling-example.html` (1/1 subtests)
- `tree-element/tests/reftests/tree-group.html` (1/1 subtests)
- `tree-element/tests/rendering.html` (16/16 subtests)
- `tree-element/tests/revealing.html` (7/7 subtests)
- `tree-element/tests/rows.html` (7/7 subtests)
- `tree-element/tests/stray.html` (9/9 subtests)
- `tree-element/tests/type-ahead.html` (16/16 subtests)
- `wpt_internal/tree-element/accessibility.html`
- `wpt_internal/tree-element/edge-cases.html`
- `wpt_internal/tree-element/events.html`
- `wpt_internal/tree-element/examples.html`
- `wpt_internal/tree-element/focus.html`
- `wpt_internal/tree-element/idl.html`
- `wpt_internal/tree-element/keyboard.html`
- `wpt_internal/tree-element/pointer.html`
- `wpt_internal/tree-element/pseudo-elements.html`
- `wpt_internal/tree-element/reftests/default-tree.html`
- `wpt_internal/tree-element/reftests/stray-items.html`
- `wpt_internal/tree-element/reftests/styling-example.html`
- `wpt_internal/tree-element/reftests/tree-group.html`
- `wpt_internal/tree-element/rendering.html`
- `wpt_internal/tree-element/revealing.html`
- `wpt_internal/tree-element/rows.html`
- `wpt_internal/tree-element/stray.html`
- `wpt_internal/tree-element/type-ahead.html`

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

- No IPC, no new storage and nothing cross-origin.
- Script runs only where the spec fires events: beforetoggle and activate from user actions and the open setter, toggle from a cancellable DOM-manipulation task holding the branch with WrapPersistent (as `<details>` does), and the focus fix-up task holds the branch with WrapWeakPersistent and rechecks the tree and focus before acting.
- After each event the code rechecks state (the open attribute, the tree) instead of trusting values read before it.
- Nothing runs script during style, layout or slot assignment: ManuallyAssignSlots only reads children, and tree-level() only walks parents.
- GC objects are held in Member, WeakMember and HeapVector; type-ahead indexes a String only within its length.
- The row's UA shadow root and the item's slots are created by the engine, never from page input.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `tree-element/tests/pointer.html`: The list box in the row has `appearance: base-select`. No assertion changed.
  - Why: Chromium's own test runner sends no click event for a list box with the native appearance.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
