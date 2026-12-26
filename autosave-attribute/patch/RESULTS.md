# The `autosave` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 198/199 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: New failures: wpt_internal/autosave-attribute/keys.html, wpt_internal/autosave-attribute/restore-values.html, wpt_internal/autosave-attribute/restore.html, wpt_internal/autosave-attribute/saving.html, wpt_internal/autosave-attribute/stale.html. 9 of the patch's 14 own web test files pass.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/autosave-attribute`.

Ran 2026-12-26 05:35 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

18 tests: 12 passed, 6 failed.

### Didn't pass or didn't run

- `autosave-attribute/tests/keys.html`: **failed** (14/15 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  pages of another origin have a draft store of their own
  assert_equals: precondition: the other origin keeps a draft of its own (#saving, #restoring) expected &quot;other origin&quot; but got &quot;&quot;</pre>

  </details>
- `wpt_internal/autosave-attribute/keys.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] pages of another origin have a draft store of their own
    assert_equals: precondition: the other origin keeps a draft of its own (#saving, #restoring) expected &quot;other origin&quot; but got &quot;&quot;</pre>

  </details>
- `wpt_internal/autosave-attribute/restore-values.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] restored values are sanitized as the value setter does
    assert_equals: an email input should strip the spaces, as the value setter sanitizes (#restoring, step 12.4.2) expected &quot;ada@example.com&quot; but got &quot;ada@examplecom&quot;</pre>

  </details>
- `wpt_internal/autosave-attribute/restore.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] after a canceled restore, values from the markup, or set again by script, don&#39;t replace the draft
    assert_array_equals: nothing was edited after the restore was canceled, so the draft should be kept: a change made by the parser doesn&#39;t set the pending flag, and setting the value a control already has is no change (#saving) expected property 1 to be &quot;B!&quot; but got &quot;!B&quot; (expected array [&quot;A&quot;, &quot;B!&quot;, &quot;y&quot;, true] got [&quot;A&quot;, &quot;!B&quot;, &quot;y&quot;, true])</pre>

  </details>
- `wpt_internal/autosave-attribute/saving.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] a control the user changed back to its default value is still saved
    assert_array_equals: precondition: the user changed a and b back to their default values expected property 0 to be &quot;old&quot; but got &quot;dold&quot; (expected array [&quot;old&quot;, false] got [&quot;dold&quot;, false])</pre>

  </details>
- `wpt_internal/autosave-attribute/stale.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] a draft is restored when the page&#39;s values have not changed
    assert_array_equals: when the page gives every control the value it had when the draft was saved, the whole draft is restored (#stale-values) expected property 0 to be &quot;Old title!&quot; but got &quot;!Old title&quot; (expected array [&quot;Old title!&quot;, &quot;Old body!&quot;, &quot;guide&quot;, &quot;mine&quot;] got [&quot;!Old title&quot;, &quot;!Old body&quot;, &quot;guide&quot;, &quot;mine&quot;])
  [FAIL] an input whose value attribute the server changed keeps the new value
    assert_array_equals: a control whose page value differs from the one in the draft should keep the value the page gave it; the others are restored (#stale-values) expected property 1 to be &quot;Old body!&quot; but got &quot;!Old body&quot; (expected array [&quot;New title&quot;, &quot;Old body!&quot;, &quot;guide&quot;, &quot;mine&quot;] got [&quot;New title&quot;, &quot;!Old body&quot;, &quot;guide&quot;, &quot;mine&quot;])
  [FAIL] a textarea whose content the server changed keeps the new content
    assert_array_equals: a textarea&#39;s page value is its child text content (#saveable-controls) expected property 0 to be &quot;Old title!&quot; but got &quot;!Old title&quot; (expected array [&quot;Old title!&quot;, &quot;New body&quot;, &quot;guide&quot;, &quot;mine&quot;] got [&quot;!Old title&quot;, &quot;New body&quot;, &quot;guide&quot;, &quot;mine&quot;])
  [FAIL] a select whose selected option the server changed keeps the new option
    assert_array_equals: a select&#39;s page value is the values of its options with a selected attribute (#saveable-controls) expected property 0 to be &quot;Old title!&quot; but got &quot;!Old title&quot; (expected array [&quot;Old title!&quot;, &quot;Old body!&quot;, &quot;review&quot;, &quot;mine&quot;] got [&quot;!Old title&quot;, &quot;!Old body&quot;, &quot;review&quot;, &quot;mine&quot;])
  [FAIL] a control the server now fills in keeps the server&#39;s value
    assert_array_equals: a control that had no value attribute has the empty string as its page value, so a value attribute added later is a change (#saveable-controls) expected property 0 to be &quot;Old title!&quot; but got &quot;!Old title&quot; (expected array [&quot;Old title!&quot;, &quot;Old body!&quot;, &quot;guide&quot;, &quot;from the server&quot;] got [&quot;!Old title&quot;, &quot;!Old body&quot;, &quot;guide&quot;, &quot;from the server&quot;])
  [FAIL] a checkbox and an input that the user changed back keep the values the server now gives them
    assert_array_equals: precondition: the user changed a and b, and changed them back expected property 0 to be &quot;old&quot; but got &quot;dold&quot; (expected array [&quot;old&quot;, false] got [&quot;dold&quot;, false])
  [FAIL] an entry that was dropped because the page&#39;s value changed is not saved again
    assert_array_equals: precondition: the title&#39;s entry was dropped, and the others were restored (#stale-values) expected property 1 to be &quot;Old body!&quot; but got &quot;!Old body&quot; (expected array [&quot;New title&quot;, &quot;Old body!&quot;, &quot;guide&quot;, &quot;mine&quot;] got [&quot;New title&quot;, &quot;!Old body&quot;, &quot;guide&quot;, &quot;mine&quot;])</pre>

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
