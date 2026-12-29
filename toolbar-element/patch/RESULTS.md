# Toolbar element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 203/203 proposal tests on Chromium 82d80ef58c, in a one-off build with seven other patches and all their features on. 1 more subtest needs CSS Fit Priority, which wasn't in the build, so it couldn't run and isn't counted. web_tests: 11 tests ran as expected, 1 couldn't be checked here (precondition failed).

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/toolbar-element`.

Ran 2026-12-27 00:50 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

24 tests: 23 passed, 1 skipped.

### Didn't pass or didn't run

- `wpt_internal/toolbar-element/more-menu.html`: **skipped**. Couldn't be checked here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).

<details markdown="1"><summary>23 passed</summary>

- `toolbar-element/tests/accessibility.html` (11/11 subtests)
- `toolbar-element/tests/current-item.html` (8/8 subtests)
- `toolbar-element/tests/disabled.html` (12/12 subtests)
- `toolbar-element/tests/element.html` (9/9 subtests)
- `toolbar-element/tests/fields.html` (14/14 subtests)
- `toolbar-element/tests/items.html` (19/19 subtests)
- `toolbar-element/tests/keyboard.html` (25/25 subtests)
- `toolbar-element/tests/more-fields.html` (18/18 subtests)
- `toolbar-element/tests/more-menu-several.html` (4/4 subtests)
- `toolbar-element/tests/more-menu.html` (35/36 subtests)
- `toolbar-element/tests/orientation.html` (22/22 subtests)
- `toolbar-element/tests/target.html` (26/26 subtests)
- `wpt_internal/toolbar-element/accessibility.html`
- `wpt_internal/toolbar-element/current-item.html`
- `wpt_internal/toolbar-element/disabled.html`
- `wpt_internal/toolbar-element/element.html`
- `wpt_internal/toolbar-element/fields.html`
- `wpt_internal/toolbar-element/items.html`
- `wpt_internal/toolbar-element/keyboard.html`
- `wpt_internal/toolbar-element/more-fields.html`
- `wpt_internal/toolbar-element/more-menu-several.html`
- `wpt_internal/toolbar-element/orientation.html`
- `wpt_internal/toolbar-element/target.html`

</details>

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Passed**: 3022 tests ran as expected, 11 didn't: 8 of them also fail with every proposal feature off, 2 failed once and then passed 15 of 15 times, and 1 passes though Chromium expects it to fail. Not compared with Chromium without the patches.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-27 01:05 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

11 tests: 11 known failures.

### Didn't pass or didn't run

- `external/wpt/html/interaction/focus/sequential-focus-navigation-starting-point.tentative.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal that is switched on causes it.
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-listbox/customizable-select-listbox-mouse-behavior.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal that is switched on causes it.
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-drag-option.optional.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal that is switched on causes it.
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-option-overlap.optional.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal that is switched on causes it.
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pick-option-dirtiness.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal that is switched on causes it.
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-hover-after-picking.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal that is switched on causes it.
- `external/wpt/html/semantics/popovers/popover-focus-source-contenteditable.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal that is switched on causes it.
- `external/wpt/html/semantics/popovers/popover-hide-inactive-document.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal that is switched on causes it.
- `accessibility/noscript-name-contribution.html`: **known failure** (CRASH). Happened once; it then passed 15 of 15 runs alone and every run of its folder, so it is unsteady in this build.
- `accessibility/aria-owns-deferred-restore-cycle-check.html`: **known failure** (TIMEOUT). Happened once; it then passed 15 of 15 runs alone and every run of its folder, so it is unsteady in this build.
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-appearance-ordering.html`: **known failure** (PASS). Passes, though Chromium expects it to fail (crbug.com/522747103). It also passed in the same way in a build without the toolbar feature on.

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
- More menu: the shadow tree is a user agent one, its events are retargeted to the toolbar, and the menu fires no toggle events, so a page can't reach the inner button or menu.
- What fits is decided after layout and changes only slot assignment and attributes in the user agent shadow tree; no script runs there. Focus moves and closing the menu run in tasks, which check again that everything is connected.
- Changes that put more in the menu always go through, and others stop after six frames in a row, so sizes that depend on each other can't loop.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
