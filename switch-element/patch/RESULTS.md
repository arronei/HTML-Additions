# Switch element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 207/208 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 16 tests ran as expected, 3 didn't: New failures: wpt_internal/switch-element/dragging.html, wpt_internal/switch-element/edge-cases.html, wpt_internal/switch-element/switch-position.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/switch-element`.

Ran 2026-12-26 05:48 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

21 tests: 17 passed, 4 failed.

### Didn't pass or didn't run

- `switch-element/tests/switch-position.html`: **failed** (14/15 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  switch-position() is valid wherever a number is
  assert_true: switch-position() is &quot;valid wherever a &lt;number&gt; is valid&quot; (#the-thumb-position): transition-timing-function: cubic-bezier(switch-position(), 0, 1, 1) expected true got false</pre>

  </details>
- `wpt_internal/switch-element/dragging.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] a drag ends when the user presses Space
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;</pre>

  </details>
- `wpt_internal/switch-element/edge-cases.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] a state change by script during a drag cancels it
    assert_true: what script set expected true got false</pre>

  </details>
- `wpt_internal/switch-element/switch-position.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] switch-position() is valid wherever a number is
    assert_true: switch-position() is &quot;valid wherever a &lt;number&gt; is valid&quot; (#the-thumb-position): transition-timing-function: cubic-bezier(switch-position(), 0, 1, 1) expected true got false</pre>

  </details>

<details markdown="1"><summary>17 passed</summary>

- `switch-element/tests/accessibility.html` (7/7 subtests)
- `switch-element/tests/activation.html` (28/28 subtests)
- `switch-element/tests/drag-position.html` (33/33 subtests)
- `switch-element/tests/dragging.html` (42/42 subtests)
- `switch-element/tests/forms.html` (13/13 subtests)
- `switch-element/tests/idl.html` (14/14 subtests)
- `switch-element/tests/rendering.html` (31/31 subtests)
- `switch-element/tests/state.html` (16/16 subtests)
- `switch-element/tests/reftests/accent-color.html` (1/1 subtests)
- `switch-element/tests/reftests/ellipsis.html` (1/1 subtests)
- `switch-element/tests/reftests/empty-thumb.html` (1/1 subtests)
- `switch-element/tests/reftests/on-off-by-thumb.html` (1/1 subtests)
- `switch-element/tests/reftests/on-off-print.html` (1/1 subtests)
- `switch-element/tests/reftests/on-off-without-color.html` (1/1 subtests)
- `switch-element/tests/reftests/on-off.html` (1/1 subtests)
- `switch-element/tests/reftests/parts-as-boxes.html` (1/1 subtests)
- `switch-element/tests/reftests/unrendered-content.html` (1/1 subtests)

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

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
