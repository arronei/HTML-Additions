# Toolbar element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 169/200 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 6 tests ran as expected, 5 didn't: New failures: wpt_internal/toolbar-element/disabled.html, wpt_internal/toolbar-element/fields.html, wpt_internal/toolbar-element/keyboard.html, wpt_internal/toolbar-element/more-fields.html, wpt_internal/toolbar-element/more-menu.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/toolbar-element`.

Ran 2026-12-26 10:30 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

16 tests: 10 passed, 6 failed.

### Didn't pass or didn't run

- `toolbar-element/tests/more-menu.html`: **failed** (5/36 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the ones that do not fit are left out of the row, as the size changes
  assert_equals: the first ones are in the row (#what-fits) expected &quot;abc&quot; but got &quot;abcdef&quot;
  FAIL  opening the menu with the keyboard, and going into it
  assert_equals: the arrow keys go on into it (#using-more) expected &quot;&quot; but got &quot;f f&quot;
  FAIL  Esc closes the menu
  assert_equals: expected &quot;f&quot; but got &quot;e&quot;
  FAIL  a group goes as a whole
  assert_equals: (#what-fits) expected &quot;a&quot; but got &quot;abcd&quot;
  FAIL  the focused control goes into the menu
  assert_not_equals: got disallowed value &quot;f&quot;
  FAIL  the exact width
  assert_less_than: and not in 389px (#what-fits) expected a number less than 6 but got 6
  FAIL  how many fit beside the button
  assert_approx_equals: one more goes in the row for each 60px and gap (#what-fits) expected 64 +/- 1 but got 0
  FAIL  the min-content and max-content sizes
  assert_approx_equals: the min-content size is that of the More button alone (#what-fits) expected -53 +/- 1 but got 390
  FAIL  the legend
  assert_less_than_equal: and its size counts (#what-fits) expected a number less than or equal to 250 but got 494
  FAIL  the order property changes which ones fit
  assert_less_than: precondition expected a number less than 6 but got 6
  FAIL  no room for anything but the legend
  assert_equals: precondition: no control fits expected &quot;&quot; but got &quot;abcdef&quot;
  FAIL  other layouts have no menu
  assert_less_than: precondition expected a number less than 6 but got 6
  FAIL  when Enter and Space open and close it
  assert_less_than: precondition: something does not fit (#what-fits) expected a number less than 6 but got 6
  FAIL  the focus leaves the toolbar
  assert_less_than: precondition: something does not fit (#what-fits) expected a number less than 6 but got 6
  FAIL  the focus goes back to the row, and then away
  assert_less_than: precondition: something does not fit (#what-fits) expected a number less than 6 but got 6
  FAIL  the toolbar gets more room while the menu is open
  assert_less_than: precondition: something does not fit (#what-fits) expected a number less than 6 but got 6
  FAIL  the More button goes away while it has the focus
  assert_false: precondition: the focus is on the More button (#using-more) expected false got true
  FAIL  the toolbar is disabled while the menu is open
  assert_less_than: precondition: something does not fit (#what-fits) expected a number less than 6 but got 6
  FAIL  a toolbar in a disabled fieldset
  assert_less_than: precondition expected a number less than 6 but got 6
  FAIL  other popovers
  assert_less_than: precondition: something does not fit (#what-fits) expected a number less than 6 but got 6
  FAIL  controls in the closed menu belong to their form
  assert_less_than: precondition expected a number less than 6 but got 6
  FAIL  :open matches the toolbar while its menu is open
  assert_less_than: precondition: something does not fit (#what-fits) expected a number less than 6 but got 6
  FAIL  the focus and the events of the More button
  assert_equals: the active element is the toolbar (#using-more) expected Element node &lt;toolbar id=&quot;bar&quot; overflow=&quot;menu&quot; aria-label=&quot;Tools&quot;&gt;&lt;but... but got Element node &lt;button type=&quot;button&quot; id=&quot;f&quot; style=&quot;inline-size: 60px&quot;&gt;f&lt;...
  FAIL  the pseudo-elements
  assert_true: (#styling-more) expected true got false
  FAIL  overflow-items has no effect
  assert_less_than: precondition: something does not fit (#what-fits) expected a number less than 6 but got 6
  FAIL  a toolbar in a column
  assert_between_inclusive: as many as fit in 200px of height (#what-fits) expected a number greater than or equal to 1 and less than or equal to 2 but got 6
  FAIL  the menu of a toolbar with a target
  assert_less_than: precondition: something does not fit (#what-fits) expected a number less than 6 but got 6
  FAIL  the menu fires no toggle events
  assert_less_than: precondition: something does not fit (#what-fits) expected a number less than 6 but got 6
  FAIL  a popover outside the toolbar that is opened from the menu
  assert_less_than: precondition: something does not fit (#what-fits) expected a number less than 6 but got 6
  FAIL  the menu closes around the focus, which came from the target
  assert_equals: precondition: the menu is open and the focus is in the target expected &quot;editor abcdef&quot; but got &quot;x abcdef&quot;
  FAIL  the More button in a reversed toolbar
  assert_less_than: precondition expected a number less than 6 but got 6</pre>

  </details>
- `wpt_internal/toolbar-element/disabled.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] disabled turns off the controls, except in the legend
    assert_equals: links still work (#disabled, note) expected &quot;l link link&quot; but got &quot;l l l&quot;</pre>

  </details>
- `wpt_internal/toolbar-element/fields.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] an area that scrolls
    assert_equals: it scrolls up and down, and not sideways (#used-keys) expected &quot;x x c&quot; but got &quot;x x x&quot;
  [FAIL] Home and End in an area that scrolls
    assert_equals: it keeps Home and End (#used-keys) expected &quot;x x c&quot; but got &quot;x x x&quot;</pre>

  </details>
- `wpt_internal/toolbar-element/keyboard.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] disabled and hidden controls, and those with tabindex=-1, are passed over
    assert_equals: (#items) expected &quot;d link d a&quot; but got &quot;d d a a&quot;
  [FAIL] Home and End with Meta
    promise_test: Unhandled rejection with value: object &quot;TypeError: Invalid web code.&quot;</pre>

  </details>
- `wpt_internal/toolbar-element/more-fields.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] a link
    assert_equals: it uses none of the keys (#used-keys) expected &quot;x c x b&quot; but got &quot;c d c b&quot;
  [FAIL] an area that scrolls, with no tabindex
    assert_equals: it is a focusable area, so it is an item (#items) expected &quot;x c&quot; but got &quot;x x&quot;</pre>

  </details>
- `wpt_internal/toolbar-element/more-menu.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  (left out: the 31 failures of the overflow=&quot;menu&quot; gap, same tests in A and B)</pre>

  </details>

<details markdown="1"><summary>10 passed</summary>

- `toolbar-element/tests/accessibility.html` (11/11 subtests)
- `toolbar-element/tests/current-item.html` (8/8 subtests)
- `toolbar-element/tests/disabled.html` (12/12 subtests)
- `toolbar-element/tests/element.html` (9/9 subtests)
- `toolbar-element/tests/fields.html` (14/14 subtests)
- `toolbar-element/tests/items.html` (19/19 subtests)
- `toolbar-element/tests/keyboard.html` (25/25 subtests)
- `toolbar-element/tests/more-fields.html` (18/18 subtests)
- `toolbar-element/tests/orientation.html` (22/22 subtests)
- `toolbar-element/tests/target.html` (26/26 subtests)

</details>

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Passed**: 807 tests ran as expected, 3 didn't: 1 of them also fails with every proposal feature off, and native-picker-size, which was in the same build, causes the other two.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

Ran 2026-12-26 10:30 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

3 tests: 3 known failures.

### Didn't pass or didn't run

- `external/wpt/html/interaction/focus/sequential-focus-navigation-starting-point.tentative.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `accessibility/native-select-activedescendant.html`: **known failure** (FAIL). Caused by the native-picker-size patch, which was in the same build, not by this one.
- `accessibility/role-attribute.html`: **known failure** (FAIL). Caused by the native-picker-size patch, which was in the same build, not by this one.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- Renderer-only, no new IPC or Mojo, nothing across origins: keys in a nested document stay in it, and `Tab` always leaves the toolbar.
- No parsing of untrusted input in C++ beyond comparing attribute values with `EqualIgnoringAsciiCase`; no index arithmetic on raw buffers (`HeapVector` indexes are bounds-checked by `kNotFound` and size tests).
- GC objects are held in `Member<>` (`last_used_item_`, `last_used_place_`, `last_focused_in_target_`), traced, and checked for connection and document before use.
- `Focus()` and `scrollIntoViewWithOptions()` run script (focus events); the code rechecks `isConnected()` and the document afterwards and relies on conservative stack scanning for locals.
- Disabled propagation runs under `EventDispatchForbiddenScope`, as the fieldset code does; the disabled count is kept balanced across attribute changes and `DidMoveToNewDocument`.
- No script runs during style or layout: the keys read computed style at key press time only.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
