# The `autosave` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 198/199 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. The patch's own web tests haven't been run on this version yet.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/autosave-attribute`.

Ran 2026-12-26 05:35 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

13 tests: 12 passed, 1 failed.

### Didn't pass or didn't run

- `autosave-attribute/tests/keys.html`: **failed** (14/15 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  pages of another origin have a draft store of their own
  assert_equals: precondition: the other origin keeps a draft of its own (#saving, #restoring) expected &quot;other origin&quot; but got &quot;&quot;</pre>

  </details>

<details markdown="1"><summary>12 passed</summary>

- `autosave-attribute/tests/clearing.html` (15/15 subtests)
- `autosave-attribute/tests/exclusions.html` (32/32 subtests)
- `autosave-attribute/tests/idl.html` (10/10 subtests)
- `autosave-attribute/tests/late-controls.html` (21/21 subtests)
- `autosave-attribute/tests/recommendations.optional.html` (2/2 subtests)
- `autosave-attribute/tests/restore-timing.html` (12/12 subtests)
- `autosave-attribute/tests/restore-values.html` (21/21 subtests)
- `autosave-attribute/tests/restore.html` (16/16 subtests)
- `autosave-attribute/tests/saving.html` (31/31 subtests)
- `autosave-attribute/tests/session-history.html` (6/6 subtests)
- `autosave-attribute/tests/shadow-trees.html` (8/8 subtests)
- `autosave-attribute/tests/stale.html` (10/10 subtests)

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
