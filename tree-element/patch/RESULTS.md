# The `tree` element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Pending**: 173/173 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. The patch's own web tests haven't been run on this version yet.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/tree-element`.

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

**Passed**

The patch writer's review against Chromium's security guidelines.

- No IPC, no new storage and nothing cross-origin.
- Script runs only where the spec fires events: beforetoggle and activate from user actions and the open setter, toggle from a cancellable DOM-manipulation task holding the branch with WrapPersistent (as `<details>` does), and the focus fix-up task holds the branch with WrapWeakPersistent and rechecks the tree and focus before acting.
- After each event the code rechecks state (the open attribute, the tree) instead of trusting values read before it.
- Nothing runs script during style, layout or slot assignment: ManuallyAssignSlots only reads children, and tree-level() only walks parents.
- GC objects are held in Member, WeakMember and HeapVector; type-ahead indexes a String only within its length.
- The row's UA shadow root and the item's slots are created by the engine, never from page input.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
