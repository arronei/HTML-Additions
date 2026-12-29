# Select multiple patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 95/95 proposal tests on Chromium 82d80ef58c, in a one-off build with other patches. The features of this patch and of six others were on. web_tests: 19 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/select-multiple`.

Ran 2026-12-27 05:13 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

37 tests: 37 passed.

<details markdown="1"><summary>37 passed</summary>

- `select-multiple/tests/deselect.html` (26/26 subtests)
- `select-multiple/tests/disabled.html` (6/6 subtests)
- `select-multiple/tests/forms.html` (3/3 subtests)
- `select-multiple/tests/idl.html` (12/12 subtests)
- `select-multiple/tests/overflow.html` (4/4 subtests)
- `select-multiple/tests/parsing.html` (3/3 subtests)
- `select-multiple/tests/picker.html` (9/9 subtests)
- `select-multiple/tests/reftests/overflow-count-content.html` (1/1 subtests)
- `select-multiple/tests/reftests/overflow-count-direction.html` (1/1 subtests)
- `select-multiple/tests/reftests/overflow-count-dynamic.html` (1/1 subtests)
- `select-multiple/tests/reftests/overflow-count-items.html` (1/1 subtests)
- `select-multiple/tests/reftests/overflow-count-lines.html` (1/1 subtests)
- `select-multiple/tests/reftests/overflow-count-margins.html` (1/1 subtests)
- `select-multiple/tests/reftests/overflow-count-none.html` (1/1 subtests)
- `select-multiple/tests/reftests/overflow-count-where.html` (1/1 subtests)
- `select-multiple/tests/reftests/overflow-count.html` (1/1 subtests)
- `select-multiple/tests/rendering.html` (3/3 subtests)
- `select-multiple/tests/template.html` (20/20 subtests)
- `wpt_internal/select-multiple/deselect.html`
- `wpt_internal/select-multiple/disabled.html`
- `wpt_internal/select-multiple/edge-cases.html`
- `wpt_internal/select-multiple/forms.html`
- `wpt_internal/select-multiple/idl.html`
- `wpt_internal/select-multiple/overflow.html`
- `wpt_internal/select-multiple/parsing.html`
- `wpt_internal/select-multiple/picker.html`
- `wpt_internal/select-multiple/reftests/overflow-count-content.html`
- `wpt_internal/select-multiple/reftests/overflow-count-direction.html`
- `wpt_internal/select-multiple/reftests/overflow-count-dynamic.html`
- `wpt_internal/select-multiple/reftests/overflow-count-items.html`
- `wpt_internal/select-multiple/reftests/overflow-count-lines.html`
- `wpt_internal/select-multiple/reftests/overflow-count-margins.html`
- `wpt_internal/select-multiple/reftests/overflow-count-none.html`
- `wpt_internal/select-multiple/reftests/overflow-count-where.html`
- `wpt_internal/select-multiple/reftests/overflow-count.html`
- `wpt_internal/select-multiple/rendering.html`
- `wpt_internal/select-multiple/template.html`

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

- **Input:** no untrusted input is parsed in C++.
- **Template activation:** the copy is made with `importNode` into the live document, which activates template content that was inert: inline event handlers, `<style>`, `<link rel=stylesheet>` and `<meta http-equiv>`.
  - This happens once per option, and again each time the options are cloned.
  - Only `script`, `frame`, `iframe`, `embed` and `object` (also in shadow trees) are removed before the copy is connected.
  - This is same-origin author markup, so it's not a vulnerability.
- **Script timing:** the deselect command runs script (`command`, then `input` and `change` in a posted task) only from a button's activation behavior. After the event, the command steps re-check the select, `multiple`, the selectedness and the disabled state. The template update is queued through upstream's microtask (`QueueSelectedcontentUpdate`). No script runs during style or layout.
- **Layout side effects:** layout only stores the overflow count on the `<selectedcontent>` and marks counters dirty. It skips both under `DisableLayoutSideEffectsScope`. A changed count schedules a frame, which runs no script. The hidden boxes are laid out with `SetIsHiddenDueToLayout`.
- **Lifetimes:** garbage-collected objects are held with `Member`/`WeakMember` (the set template is a `WeakMember`) and traced. The ID observer is unregistered on removal and re-registered on insertion. The posted task holds the select with `WrapWeakPersistent`.
- **Integers:** the count narrows with `base::checked_cast<int>`.
- **No IPC, nothing cross-origin.** A DevTools protocol enum value (`overflow-count`) is added.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
