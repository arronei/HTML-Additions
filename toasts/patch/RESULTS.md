# Toasts patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 127/127 proposal tests; web_tests: All 13 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/toasts`.

Ran 2026-12-27 14:26 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), in 3.1 minutes.

27 tests: 25 passed, 2 skipped.

### Didn't pass or didn't run

- `wpt_internal/toasts/manual/browser-interface-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/toasts/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>25 passed</summary>

- `toasts/tests/accessibility.html` (5/5 subtests)
- `toasts/tests/clock.html` (19/19 subtests)
- `toasts/tests/controls.html` (3/3 subtests)
- `toasts/tests/controls.optional.html` (4/4 subtests)
- `toasts/tests/keyboard.html` (20/20 subtests)
- `toasts/tests/modal.html` (13/13 subtests)
- `toasts/tests/popovers.html` (5/5 subtests)
- `toasts/tests/showing.html` (17/17 subtests)
- `toasts/tests/stack.html` (37/37 subtests)
- `toasts/tests/time.html` (2/2 subtests)
- `toasts/tests/reftests/above-dialog.html` (1/1 subtests)
- `toasts/tests/reftests/waiting-backdrop.html` (1/1 subtests)
- `wpt_internal/toasts/reftests/waiting-backdrop.html`
- `wpt_internal/toasts/reftests/above-dialog.html`
- `wpt_internal/toasts/keyboard.html`
- `wpt_internal/toasts/modal.html`
- `wpt_internal/toasts/edge-cases.html`
- `wpt_internal/toasts/controls.html`
- `wpt_internal/toasts/accessibility.html`
- `wpt_internal/toasts/stack.html`
- `wpt_internal/toasts/clock.html`
- `wpt_internal/toasts/controls.optional.html`
- `wpt_internal/toasts/time.html`
- `wpt_internal/toasts/popovers.html`
- `wpt_internal/toasts/showing.html`

</details>

## Memory safety

**Passed**: No memory errors and no leaks under AddressSanitizer, in a one-off build with other patches and all their features on. 293 of 298 tests ran as expected; 5 didn't, and all of those also fail with every proposal feature off. 1 crash in Chromium's debug checks is in Chromium's own list of expected crashes.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again.

Ran 2026-12-26 14:00 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

5 tests: 5 known failures.

### Didn't pass or didn't run

- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-corner-cases.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-light-dismiss-drag.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-toggle-source.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/semantics/popovers/popover-focus-source-contenteditable.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/semantics/popovers/popover-hide-inactive-document.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.

## Regressions

**Pending**

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

This check is still running, or hasn't run yet for this version of the patch.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No new IPC or browser-process code.
- All state is per document (ToastController, GC-traced; the origin element is a WeakMember).
- Script reentrancy: hiding toasts that timed out fires toggle events, so the timed-out list is collected first and each toast is checked again before it is hidden; stale entries (moved to another document, no longer a toast or open) are dropped at each step.
- The trial layout of waiting toasts runs no script.
- Escape handling and holding by pointer only act on trusted events.
- Display times are whole seconds, so the timing leaks little.
- Toasts can cover content above modal dialogs (spoofing risk is the same as any popover the page draws itself).
- Independent review: ok for an experiment (one fix: moved toasts kept their implicit anchor).
- Displayed toasts escape the inertness of a modal dialog or fullscreen element only for themselves and their subtree; the inert attribute and interactivity: inert still apply, and no cross-origin capability is added.
- The spec lets a page put interactive content over its own modal dialog or a fullscreened cross-origin iframe, which is low risk because the fullscreen notice names the embedding page.
- Escape closes a toast only for trusted events and doesn't change close-watcher activation; announcements use ariaNotify's existing path and permissions policy, with no further rate limit.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
