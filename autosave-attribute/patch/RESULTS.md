# The `autosave` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 199/199 proposal tests on Chromium 82d80ef58c, in a one-off build with other patches, with only this feature on. web_tests: 12 tests ran as expected. 2 didn't, restore.html and stale.html, because Chromium's own test runner presses Page Up instead of typing `!`; the same checks pass in the proposal's tests.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/autosave-attribute`.

Ran 2026-12-29 11:40 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

27 tests: 25 passed, 2 failed.

### Didn't pass or didn't run

- `wpt_internal/autosave-attribute/restore.html`: **failed** (FAIL). Fails only in Chromium's own test runner, which presses Page Up instead of typing `!`. The same checks pass in the proposal's tests, which run in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] after a canceled restore, values from the markup, or set again by script, don&#39;t replace the draft
    expected property 1 to be &quot;B!&quot; but got &quot;B&quot;</pre>

  </details>
- `wpt_internal/autosave-attribute/stale.html`: **failed** (FAIL). Fails only in Chromium's own test runner, which presses Page Up instead of typing `!`. The same checks pass in the proposal's tests, which run in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>Five subtests, each:
    expected property 1 to be &quot;Old body!&quot; but got &quot;Old body&quot;</pre>

  </details>

<details markdown="1"><summary>25 passed</summary>

- `autosave-attribute/tests/clearing.html` (15/15 subtests)
- `autosave-attribute/tests/exclusions.html` (32/32 subtests)
- `autosave-attribute/tests/idl.html` (10/10 subtests)
- `autosave-attribute/tests/keys.html` (15/15 subtests)
- `autosave-attribute/tests/late-controls.html` (21/21 subtests)
- `autosave-attribute/tests/recommendations.optional.html` (2/2 subtests)
- `autosave-attribute/tests/restore-timing.html` (12/12 subtests)
- `autosave-attribute/tests/restore-values.html` (21/21 subtests)
- `autosave-attribute/tests/restore.html` (16/16 subtests)
- `autosave-attribute/tests/saving.html` (31/31 subtests)
- `autosave-attribute/tests/session-history.html` (6/6 subtests)
- `autosave-attribute/tests/shadow-trees.html` (8/8 subtests)
- `autosave-attribute/tests/stale.html` (10/10 subtests)
- `wpt_internal/autosave-attribute/clearing.html`
- `wpt_internal/autosave-attribute/edge-cases.html`
- `wpt_internal/autosave-attribute/exclusions.html`
- `wpt_internal/autosave-attribute/idl.html`
- `wpt_internal/autosave-attribute/keys.html`
- `wpt_internal/autosave-attribute/late-controls.html`
- `wpt_internal/autosave-attribute/recommendations.optional.html`
- `wpt_internal/autosave-attribute/restore-timing.html`
- `wpt_internal/autosave-attribute/restore-values.html`
- `wpt_internal/autosave-attribute/saving.html`
- `wpt_internal/autosave-attribute/session-history.html`
- `wpt_internal/autosave-attribute/shadow-trees.html`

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

A new interface between the page's process and the browser process, `blink.mojom.AutosaveDraftStore`.

- The storage key comes from the browser's own record of the document (`RenderFrameHost::GetStorageKey()`), never from the page's process, so a compromised renderer reaches no other site's drafts. Opaque origins and sandboxed frames get no store.
- Nothing a renderer sends reaches a CHECK. The browser stores the entries without interpreting them, and mojo rejects missing fields.
- Memory is limited to 10 MB for one storage key and 100 MB for a storage partition.
- The interface has sync methods, so prerendered pages may use it (`kGrant`), as with Cache Storage and IndexedDB.
- Script runs only where the spec fires events: the restore, input and change events, dispatched just before DOMContentLoaded and from DidNotifySubtreeInsertionsToDocument, never during style or layout. The restore loop works on copies of the draft entries and the control list.
- Drafts can hold personal text and stay until the browser exits or a week has passed, which on a shared profile matches the spec's shared-device note.

Independent review: ok. It asked for the 100 MB limit, for removing a draft that no longer fits, and for a second try when the connection was lost. Those three were added after the review.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
