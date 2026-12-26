# Toolbar element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 169/200 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 10 tests ran as expected, 1 didn't: New failures: wpt_internal/toolbar-element/more-menu.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/toolbar-element`.

Ran 2026-12-26 14:00 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

12 tests: 10 passed, 2 failed.

### Didn't pass or didn't run

- `toolbar-element/tests/more-menu.html`: **failed** (5/36 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>(31 failures left out)</pre>

  </details>
- `wpt_internal/toolbar-element/more-menu.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  (left out: 31 failures of the overflow=&quot;menu&quot; gap)</pre>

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
