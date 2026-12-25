# Toolbar element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Pending**

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/toolbar-element`.

This check is still running, or hasn't run yet for this version of the patch.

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

- Independent review (three passes): ok after fixes.
- Every hook is gated on ToolbarElement and bails out early when no toolbar is connected; the tag is runtimeEnabled.
- Fixed in review:
  - a Range collapsed into a ShadowRoot is mapped to its host before flat-tree calls.
  - the mouse hook no longer returns kHandledSystem (drag, autoscroll and capture keep working; only selection start is suppressed).
  - Esc checks close watchers only with the flag on.
  - the label hook needs a trusted event.
  - a focused toolbar disabled through its fieldset blurs.
  - FindFocusgroupOwner checks for a toolbar inside its loop (a null-parent crash before).
  - the weak toolbar registry is copied into a pre-sized vector.
- Disabled-state work runs inside EventDispatchForbiddenScope and only queues custom element reactions, as fieldset does.
- The new focus_controller hooks always advance, so they can't loop.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
