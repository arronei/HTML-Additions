# The `tree` element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 173/173 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 14 tests ran as expected, 4 didn't: New failures: wpt_internal/tree-element/edge-cases.html, wpt_internal/tree-element/keyboard.html, wpt_internal/tree-element/pointer.html, wpt_internal/tree-element/type-ahead.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/tree-element`.

Ran 2026-12-26 05:48 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

21 tests: 17 passed, 4 failed.

### Didn't pass or didn't run

- `wpt_internal/tree-element/edge-cases.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] items made by script
    promise_test: Unhandled rejection with value: object &quot;TypeError: Failed to construct &#39;HTMLLeafElement&#39;: Illegal constructor&quot;</pre>

  </details>
- `wpt_internal/tree-element/keyboard.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] * opens every branch at the focused item&#39;s level
    assert_true: the sibling branch opens expected true got false
  [FAIL] a row can hold several controls, reached with Tab in order
    assert_equals: the second expected &quot;link&quot; but got &quot;delete&quot;
  [FAIL] * from a leaf, on disabled branches, and on open ones
    assert_array_equals: on a leaf, * opens each of its siblings that is a branch, and nothing at other levels (#keyboard) lengths differ, expected array [&quot;a&quot;, &quot;a1&quot;, &quot;a3&quot;, &quot;a4&quot;] length 4, got [&quot;a&quot;, &quot;a4&quot;] length 2
  [FAIL] * fires beforetoggle at each branch it opens, and a page can refuse one
    assert_array_equals: beforetoggle fires at each closed branch, in tree order (#keyboard, #beforetoggle-event) lengths differ, expected array [&quot;a closed&gt;open&quot;, &quot;d closed&gt;open&quot;, &quot;e closed&gt;open&quot;] length 3, got [] length 0</pre>

  </details>
- `wpt_internal/tree-element/pointer.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] a click on a select in a row is left to it
    assert_array_equals: the control gets the click, once (#pointer, step 1) lengths differ, expected array [&quot;click&quot;] length 1, got [] length 0</pre>

  </details>
- `wpt_internal/tree-element/type-ahead.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] typing &quot;.&quot; moves to an item that starts with it
    assert_equals: any printable character is typed, not just letters (#type-ahead) expected &quot;i1&quot; but got &quot;i0&quot;</pre>

  </details>

<details markdown="1"><summary>17 passed</summary>

- `tree-element/tests/accessibility.html` (6/6 subtests)
- `tree-element/tests/events.html` (25/25 subtests)
- `tree-element/tests/examples.html` (11/11 subtests)
- `tree-element/tests/focus.html` (13/13 subtests)
- `tree-element/tests/idl.html` (16/16 subtests)
- `tree-element/tests/keyboard.html` (20/20 subtests)
- `tree-element/tests/pointer.html` (15/15 subtests)
- `tree-element/tests/pseudo-elements.html` (8/8 subtests)
- `tree-element/tests/rendering.html` (16/16 subtests)
- `tree-element/tests/revealing.html` (7/7 subtests)
- `tree-element/tests/rows.html` (7/7 subtests)
- `tree-element/tests/stray.html` (9/9 subtests)
- `tree-element/tests/type-ahead.html` (16/16 subtests)
- `tree-element/tests/reftests/default-tree.html` (1/1 subtests)
- `tree-element/tests/reftests/stray-items.html` (1/1 subtests)
- `tree-element/tests/reftests/styling-example.html` (1/1 subtests)
- `tree-element/tests/reftests/tree-group.html` (1/1 subtests)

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

- No IPC, no new storage and nothing cross-origin.
- Script runs only where the spec fires events: beforetoggle and activate from user actions and the open setter, toggle from a cancellable DOM-manipulation task holding the branch with WrapPersistent (as `<details>` does), and the focus fix-up task holds the branch with WrapWeakPersistent and rechecks the tree and focus before acting.
- After each event the code rechecks state (the open attribute, the tree) instead of trusting values read before it.
- Nothing runs script during style, layout or slot assignment: ManuallyAssignSlots only reads children, and tree-level() only walks parents.
- GC objects are held in Member, WeakMember and HeapVector; type-ahead indexes a String only within its length.
- The row's UA shadow root and the item's slots are created by the engine, never from page input.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
