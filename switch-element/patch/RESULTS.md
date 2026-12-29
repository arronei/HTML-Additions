# Switch element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 208/208 proposal tests on Chromium 82d80ef58c, in a one-off build with seven other patches. Six of their features were on as well; toolbar-element's was off. web_tests: 19 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/switch-element`.

Ran 2026-12-27 00:40 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

37 tests: 37 passed.

<details markdown="1"><summary>37 passed</summary>

- `switch-element/tests/accessibility.html` (7/7 subtests)
- `switch-element/tests/activation.html` (28/28 subtests)
- `switch-element/tests/drag-position.html` (33/33 subtests)
- `switch-element/tests/dragging.html` (42/42 subtests)
- `switch-element/tests/forms.html` (13/13 subtests)
- `switch-element/tests/idl.html` (14/14 subtests)
- `switch-element/tests/rendering.html` (31/31 subtests)
- `switch-element/tests/state.html` (16/16 subtests)
- `switch-element/tests/switch-position.html` (15/15 subtests)
- `switch-element/tests/reftests/accent-color.html` (1/1 subtests)
- `switch-element/tests/reftests/ellipsis.html` (1/1 subtests)
- `switch-element/tests/reftests/empty-thumb.html` (1/1 subtests)
- `switch-element/tests/reftests/on-off-by-thumb.html` (1/1 subtests)
- `switch-element/tests/reftests/on-off-print.html` (1/1 subtests)
- `switch-element/tests/reftests/on-off-without-color.html` (1/1 subtests)
- `switch-element/tests/reftests/on-off.html` (1/1 subtests)
- `switch-element/tests/reftests/parts-as-boxes.html` (1/1 subtests)
- `switch-element/tests/reftests/unrendered-content.html` (1/1 subtests)
- `wpt_internal/switch-element/accessibility.html`
- `wpt_internal/switch-element/activation.html`
- `wpt_internal/switch-element/drag-position.html`
- `wpt_internal/switch-element/dragging.html`
- `wpt_internal/switch-element/edge-cases.html`
- `wpt_internal/switch-element/forms.html`
- `wpt_internal/switch-element/idl.html`
- `wpt_internal/switch-element/reftests/accent-color.html`
- `wpt_internal/switch-element/reftests/ellipsis.html`
- `wpt_internal/switch-element/reftests/empty-thumb.html`
- `wpt_internal/switch-element/reftests/on-off-by-thumb.html`
- `wpt_internal/switch-element/reftests/on-off-print.html`
- `wpt_internal/switch-element/reftests/on-off-without-color.html`
- `wpt_internal/switch-element/reftests/on-off.html`
- `wpt_internal/switch-element/reftests/parts-as-boxes.html`
- `wpt_internal/switch-element/reftests/unrendered-content.html`
- `wpt_internal/switch-element/rendering.html`
- `wpt_internal/switch-element/state.html`
- `wpt_internal/switch-element/switch-position.html`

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

- No new IPC, nothing cross-origin, no buffers or integer arithmetic on untrusted input (the CSS value is a parsed number, clamped).
- Script can run from DefaultEventHandler (the switch dispatches input, change and a simulated click), as the slider and checkbox do; drag state is reset before the click is dispatched and nothing touches the element after it.
- Nothing runs script during style or layout: StyleAdjuster and ManuallyAssignSlots only read the children, and the drag override is a GC'd property set held by a Member.
- Drag ends on removal, disabling and state change, releasing pointer capture, so no stale capture target is kept.
- HandleLocalEvents updates style only for the dragged pointer's trusted pointermove.
- Independent review: ok after one fix (the drag path now responds only to trusted input).
- `<switch>` adds a pointer-drag path that captures the pointer and can end in a user-agent click, which the browser marks trusted; script can't use synthetic events to fake that click or take pointer capture.
- The drag state, the capture and the style override are released when the switch is removed, disabled or changed, without running script, and the override is never stored in the style cache.
- Update: when a drag starts the switch forces style and layout twice from its event handler (as getBoundingClientRect() does; no script runs in between), and DragController::DraggableNode walks the layout ancestors of the pressed node, only while SwitchElement is enabled.
- Independent review of the ff2aee7/8a1d68b update: ok after one fix (a short touch drag could get a second click from the tap).
- Only trusted, non-touch-compat pointer and mouse events can start, move or end a drag; the forced layouts that measure travel run with script forbidden, and removal or disabling cancels the drag.

Config: [known failures on this PC](https://github.com/arronei/web-platform-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
