# The `note` element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 15/27 proposal tests; web_tests: 2 tests ran as expected, 4 didn't: New failures: wpt_internal/note-element/edge-cases.html, wpt_internal/note-element/dynamic.html, wpt_internal/note-element/rendering.html, wpt_internal/note-element/keyboard.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/note-element`.

Ran 2026-12-18 01:09 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.6 minutes.

11 tests: 4 passed, 7 failed.

### Didn't pass or didn't run

- `note-element/tests/dynamic.html`: **failed** (2/4 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  changing styles changes the presentation and the mark
  assert_greater_than_equal: below the text expected a number greater than or equal to 39 but got 21
  FAIL  removing the text a note was written in removes the note
  assert_equals: only the remaining note is shown expected 17 but got 0
  ```
  </details>
- `note-element/tests/keyboard.html`: **failed** (1/4 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  the call goes to the footnote, and the marker comes back
  assert_true: Enter on the call scrolls to the note expected true got false
  FAIL  the call is in the tab order where the note was written, and the marker where it is shown
  assert_equals: the content after the call expected Element node <button id="mid">Mid</button> but got Element node <button id="after">After</button>
  FAIL  the call toggles a popover note
  assert_true: Enter shows it expected true got false
  ```
  </details>
- `note-element/tests/rendering.html`: **failed** (5/12 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  by default a note is a footnote at the end of its footnote scope
  assert_greater_than_equal: below the last child expected a number greater than or equal to 39 but got 1
  FAIL  a note goes to the first notes element after it in its scope
  assert_greater_than_equal: top expected a number greater than or equal to 39 but got 21
  FAIL  each notes element collects the notes written since the one before it
  assert_greater_than_equal: the first note is in the first notes element: top expected a number greater than or equal to 39 but got 21
  FAIL  a note after every notes element goes to the last one
  assert_greater_than_equal: a note before both: top expected a number greater than or equal to 39 but got 21
  FAIL  a single notes element shows every footnote of its scope, wherever it is
  assert_less_than_equal: the first note: bottom expected a number less than or equal to 21 but got 38
  FAIL  adding a notes element moves the notes before it
  assert_greater_than_equal: with one notes element, the first note is in it: top expected a number greater than or equal to 59 but got 21
  FAIL  float: sidenote puts the note in the inline-end margin, beside its call
  assert_greater_than_equal: a second sidenote moves down expected a number greater than or equal to 39 but got 20
  ```
  </details>
- `wpt_internal/note-element/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] the role follows the presentation
    assert_not_equals: in place got disallowed value "doc-footnote"
  Harness: the test ran to completion.
  ```
  </details>
- `wpt_internal/note-element/dynamic.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] changing styles changes the presentation and the mark
    assert_greater_than_equal: below the text expected a number greater than or equal to 19 but got 1
  [FAIL] removing the text a note was written in removes the note
    assert_equals: only the remaining note is shown expected 18 but got 0
  Harness: the test ran to completion.
  ```
  </details>
- `wpt_internal/note-element/rendering.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] by default a note is a footnote at the end of its footnote scope
    assert_greater_than_equal: below the last child expected a number greater than or equal to 39 but got 1
  [FAIL] the first notes element in a scope is its notes area
    assert_greater_than_equal: top expected a number greater than or equal to 19 but got 1
  [FAIL] float: sidenote puts the note in the inline-end margin, beside its call
    assert_greater_than_equal: a second sidenote moves down expected a number greater than or equal to 19 but got 0
  Harness: the test ran to completion.
  ```
  </details>
- `wpt_internal/note-element/keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] the call goes to the footnote, and the marker comes back
    assert_true: Enter on the call scrolls to the note expected true got false
  [FAIL] the call is in the tab order where the note was written, and the marker where it is shown
    assert_equals: the content after the call expected Element node <button id="mid">Mid</button> but got Element node <button id="after">After</button>
  [FAIL] the call toggles a popover note
    assert_true: Enter shows it expected true got false
  Harness: the test ran to completion.
  ```
  </details>

<details><summary>4 passed</summary>

- `note-element/tests/accessibility.html` (4/4 subtests)
- `note-element/tests/parsing.html` (3/3 subtests)
- `wpt_internal/note-element/accessibility.html`
- `wpt_internal/note-element/parsing.html`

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

**Passed**: No new parsing of untrusted input in C++ beyond three fixed CSS keywords handled by the generated keyword parser, and two tag names added to the generated tag tables. The style adjuster only reads and writes existing ComputedStyle fields (float, display, width, margins) with float arithmetic on lengths already computed. The accessibility code walks the DOM tree of the note's footnote scope with ElementTraversal (stack-local raw pointers, no stored pointers, no script during the walk) and generates a counter representation with the existing CounterStyle code. No new IPC, no cross-origin behavior, no script runs during style or layout. Numbering a note is O(n) in the size of its scope, so computing names for many notes is O(n^2): a performance, not a memory-safety, concern.

The patch writer's review against Chromium's security guidelines.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/note-element/rendering.html`: Removed 'float: sidenote puts the note in the inline-end margin, beside its call', 'a right-to-left sidenote is in the left margin', 'authors can change a sidenote's width' and 'float: popover hides the note until its call is activated'. Level 2 isn't implemented yet (Arron's rule: no patches for level 2). Spec: Level 2 adds the presentations that need new layout: the sidenote presentation and float: sidenote ...; the popover presentation and float: popover ... A user agent that implements only level 1 doesn't support the values sidenote and popover.
- `wpt_internal/note-element/accessibility.html`: 'a sidenote is a doc-footnote too, and aria-label overrides its name' no longer sets float: sidenote and no longer asserts the role there; it checks the name and aria-label override on footnotes, renamed 'aria-label overrides a footnote's name'. Level 2 isn't implemented yet (Arron's rule: no patches for level 2). The aria-label part is level 1 and is kept. Spec: Level 2 adds the presentations that need new layout: the sidenote presentation and float: sidenote ...; the popover presentation and float: popover ... A user agent that implements only level 1 doesn't support the values sidenote and popover.
- `wpt_internal/note-element/dynamic.html`: 'changing styles changes the presentation and the mark' drops the switch to a sidenote (and the .side note { float: sidenote } rule) and the footnote-again position checks that depended on it; it keeps the change of list-style-type and the new mark. Renamed 'changing styles changes the mark'. Level 2 isn't implemented yet (Arron's rule: no patches for level 2). Spec: Level 2 adds the presentations that need new layout: the sidenote presentation and float: sidenote ...; the popover presentation and float: popover ... A user agent that implements only level 1 doesn't support the values sidenote and popover.
- `wpt_internal/note-element/keyboard.html`: Removed 'the call toggles a popover note' (and the now-unused ESCAPE key). Level 2 isn't implemented yet (Arron's rule: no patches for level 2). Spec: Level 2 adds the presentations that need new layout: the sidenote presentation and float: sidenote ...; the popover presentation and float: popover ... A user agent that implements only level 1 doesn't support the values sidenote and popover.
- `wpt_internal/note-element/edge-cases.html`: 'float accepts footnote, sidenote, and popover' now only checks footnote (renamed 'float accepts footnote', invalid examples 'footnotes' and 'footnote none'); 'sidenote and popover compute to none on other elements' keeps only the footnote span (renamed 'float: footnote on other elements leaves them rendered'); 'changing float changes the presentation' drops the sidenote and popover steps; removed 'a sidenote's default width and gap use its own font size'; 'the role follows the presentation' switches back to footnote instead of sidenote. Level 2 isn't implemented yet (Arron's rule: no patches for level 2). Spec: Level 2 adds the presentations that need new layout: the sidenote presentation and float: sidenote ...; the popover presentation and float: popover ... A user agent that implements only level 1 doesn't support the values sidenote and popover.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
