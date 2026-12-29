# Toggle buttons patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 110/110 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 12 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/toggle-button`.

Ran 2026-12-29 19:53 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

25 tests: 23 passed, 2 skipped.

### Didn't pass or didn't run

- `wpt_internal/toggle-button/manual/appearance-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/toggle-button/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>23 passed</summary>

- `toggle-button/tests/accessibility.html` (6/6 subtests)
- `toggle-button/tests/forms.html` (25/25 subtests)
- `toggle-button/tests/groups.html` (30/30 subtests)
- `toggle-button/tests/idl.html` (11/11 subtests)
- `toggle-button/tests/toggle.html` (32/32 subtests)
- `toggle-button/tests/reftests/disabled-mixed-pressed.html` (1/1 subtests)
- `toggle-button/tests/reftests/disabled-mixed.html` (1/1 subtests)
- `toggle-button/tests/reftests/disabled-pressed.html` (1/1 subtests)
- `toggle-button/tests/reftests/mixed-pressed.html` (1/1 subtests)
- `toggle-button/tests/reftests/mixed.html` (1/1 subtests)
- `toggle-button/tests/reftests/pressed.html` (1/1 subtests)
- `wpt_internal/toggle-button/accessibility.html`
- `wpt_internal/toggle-button/edge-cases.html`
- `wpt_internal/toggle-button/forms.html`
- `wpt_internal/toggle-button/groups.html`
- `wpt_internal/toggle-button/idl.html`
- `wpt_internal/toggle-button/reftests/disabled-mixed-pressed.html`
- `wpt_internal/toggle-button/reftests/disabled-mixed.html`
- `wpt_internal/toggle-button/reftests/disabled-pressed.html`
- `wpt_internal/toggle-button/reftests/mixed-pressed.html`
- `wpt_internal/toggle-button/reftests/mixed.html`
- `wpt_internal/toggle-button/reftests/pressed.html`
- `wpt_internal/toggle-button/toggle.html`

</details>

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again.

This check is still running, or hasn't run yet for this version of the patch.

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

No new IPC, no parsing of untrusted input beyond attribute keyword comparison (EqualIgnoringAsciiCase, AtomicString equality), no arithmetic or buffers. Script runs only where it already can: the input and change events are dispatched from activation behavior after the click event, as a checkbox does, never during style or layout. Group enforcement removes the pressed attribute of other buttons from ParseAttribute and from InsertedInto, as HTMLDetailsElement's name groups already do (no synchronous script: custom element reactions and mutation records are queued). Form owner changes set a flag and enqueue a microtask bound with WrapWeakPersistent, so a collected button is never touched; the microtask copies the pending buttons into a HeapVector before it mutates attributes. Traversals copy into `HeapVector<Member<>>` before removing attributes. Accessibility reads the command target's muted, paused and fullscreen state through existing const getters. Nothing is cross-origin: groups are limited to one tree and one form owner. Independent review: ok. No memory-safety or cross-origin issues: group changes collect the affected buttons into garbage-collected vectors before changing them, the deferred form-owner check holds only a weak reference, and the patch follows the same attribute-changing pattern as `<details name>` at base. The only script it runs is the trusted input and change events after a toggle, and the only data it exposes (a form entry for a pressed, named button, and the accessibility pressed state) is already visible through the page's attributes.

The last change only changes the default look. It had an independent review, and what that found is fixed.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
