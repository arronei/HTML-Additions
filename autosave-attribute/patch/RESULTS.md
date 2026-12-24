# The `autosave` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 39/39 proposal tests; web_tests: All 5 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/autosave-attribute`.

Ran 2026-12-18 05:15 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.3 minutes.

9 tests: 9 passed.

<details markdown="1"><summary>9 passed</summary>

- `autosave-attribute/tests/clearing.html` (9/9 subtests)
- `autosave-attribute/tests/exclusions.html` (17/17 subtests)
- `autosave-attribute/tests/idl.html` (3/3 subtests)
- `autosave-attribute/tests/restore.html` (10/10 subtests)
- `wpt_internal/autosave-attribute/exclusions.html`
- `wpt_internal/autosave-attribute/edge-cases.html`
- `wpt_internal/autosave-attribute/restore.html`
- `wpt_internal/autosave-attribute/clearing.html`
- `wpt_internal/autosave-attribute/idl.html`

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

- No new IPC and nothing cross-origin: drafts are kept in a renderer-local map keyed by the document's serialized origin, and opaque origins have no store, so a page reads only drafts its own origin saved in the same renderer process.
- No untrusted input is parsed in C++ beyond attribute strings handled with WTF String helpers (no raw buffers or indexing).
- GC objects are held in Member/HeapVector/HeapHashMap locals, and the save microtask holds the form with WrapWeakPersistent.
- Script runs only where the spec fires events: the restore, input and change events, dispatched just before DOMContentLoaded and from DidNotifySubtreeInsertionsToDocument, never during style or layout; the restore loop works on copies of the draft entries and the control list.
- Drafts persist in memory until the renderer exits, which on a shared profile matches the spec's shared-device note.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
