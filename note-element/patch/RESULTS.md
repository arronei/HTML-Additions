# The `note` element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 181/182 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: New failures: wpt_internal/note-element/dynamic.html. 12 of the patch's 13 own web test files pass.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/note-element`.

Ran 2026-12-26 05:35 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

13 tests: 11 passed, 2 failed.

### Didn't pass or didn't run

- `note-element/tests/dynamic.html`: **failed** (13/14 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  changing float through the note&#39;s style object changes its presentation
  assert_greater_than_equal: and float: footnote, set from script, is a footnote (#dynamic-changes, #presentations) expected a number greater than or equal to 105.65625 but got 40</pre>

  </details>
- `wpt_internal/note-element/dynamic.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] changing float through the note&#39;s style object changes its presentation
    assert_greater_than_equal: and float: footnote, set from script, is a footnote (#dynamic-changes, #presentations) expected a number greater than or equal to 85.65625 but got 20</pre>

  </details>

<details markdown="1"><summary>11 passed</summary>

- `note-element/tests/accessibility.html` (8/8 subtests)
- `note-element/tests/calls.html` (18/18 subtests)
- `note-element/tests/copying.https.html` (5/5 subtests)
- `note-element/tests/dom.html` (5/5 subtests)
- `note-element/tests/focus.html` (20/20 subtests)
- `note-element/tests/interface.html` (9/9 subtests)
- `note-element/tests/keyboard.html` (4/4 subtests)
- `note-element/tests/nested.html` (8/8 subtests)
- `note-element/tests/numbering.html` (47/47 subtests)
- `note-element/tests/parsing.html` (7/7 subtests)
- `note-element/tests/rendering.html` (37/37 subtests)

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

- No new parsing of untrusted input in C++ beyond one fixed CSS keyword (`footnote`) handled by the generated keyword parser, and two tag names added to the generated tag tables.
- The accessibility code walks the DOM tree of the note's footnote scope with ElementTraversal (stack-local raw pointers, no stored pointers, no script during the walk) and generates a counter representation with the existing CounterStyle code.
- No new IPC, no cross-origin behavior, no script runs during style or layout.
- Numbering a note is O(n) in the size of its scope, so computing names for many notes is O(n^2): a performance, not a memory-safety, concern.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
