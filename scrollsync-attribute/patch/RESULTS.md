# The `scrollsync` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 42/42 proposal tests; web_tests: All 6 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/scrollsync-attribute`.

Ran 2026-12-18 05:37 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.2 minutes.

11 tests: 11 passed.

<details markdown="1"><summary>11 passed</summary>

- `scrollsync-attribute/tests/axis.html` (6/6 subtests)
- `scrollsync-attribute/tests/idl.html` (20/20 subtests)
- `scrollsync-attribute/tests/mode.html` (3/3 subtests)
- `scrollsync-attribute/tests/sync.html` (12/12 subtests)
- `scrollsync-attribute/tests/viewport.html` (1/1 subtests)
- `wpt_internal/scrollsync-attribute/axis.html`
- `wpt_internal/scrollsync-attribute/sync.html`
- `wpt_internal/scrollsync-attribute/idl.html`
- `wpt_internal/scrollsync-attribute/edge-cases.html`
- `wpt_internal/scrollsync-attribute/viewport.html`
- `wpt_internal/scrollsync-attribute/mode.html`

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

- No new parsing of untrusted input beyond ASCII case-insensitive keyword compares on attribute values.
- No IPC, nothing cross-origin: a group is limited to one tree in one document.
- Targets are collected into a `HeapVector<Member<Element>>` before any scroll, so DOM changes can't invalidate the walk, and each target's PaintLayerScrollableArea is re-fetched and null-checked just before use.
- Scrolling a target enqueues scroll events but runs no script synchronously.
- A static guard flag (base::AutoReset) prevents recursion.
- Float math only (clamped), no integer overflow.
- The hook skips disposed scrollable areas and scrolls during layout.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
