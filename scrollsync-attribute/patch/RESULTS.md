# The `scrollsync` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 149/149 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 16/16 of the patch's own web test files pass.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/scrollsync-attribute`.

Ran 2026-12-26 05:35 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

15 tests: 15 passed.

<details markdown="1"><summary>15 passed</summary>

- `scrollsync-attribute/tests/accessibility.html` (2/2 subtests)
- `scrollsync-attribute/tests/axis.html` (16/16 subtests)
- `scrollsync-attribute/tests/example-minimap.html` (1/1 subtests)
- `scrollsync-attribute/tests/examples.html` (4/4 subtests)
- `scrollsync-attribute/tests/groups.html` (25/25 subtests)
- `scrollsync-attribute/tests/idl.html` (29/29 subtests)
- `scrollsync-attribute/tests/iframe.html` (10/10 subtests)
- `scrollsync-attribute/tests/joining.html` (17/17 subtests)
- `scrollsync-attribute/tests/mode.html` (8/8 subtests)
- `scrollsync-attribute/tests/sync.html` (22/22 subtests)
- `scrollsync-attribute/tests/triggers.html` (7/7 subtests)
- `scrollsync-attribute/tests/viewport-body.html` (1/1 subtests)
- `scrollsync-attribute/tests/viewport-joining.html` (1/1 subtests)
- `scrollsync-attribute/tests/viewport-writing-mode.html` (1/1 subtests)
- `scrollsync-attribute/tests/viewport.html` (5/5 subtests)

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

- No parsing of untrusted bytes: attribute values are compared as AtomicStrings.
- New state is a GarbageCollected `Supplement<Document>` with traced WeakMember/Member collections; panes are collected into HeapVectors before any scroll, so scrolling can't disturb the walk.
- A group can reach another document only through an iframe pane whose content document is same origin with the iframe's document (SecurityOrigin::IsSameOriginWith, checked each time), so it never reads or sets a cross-origin page's scroll position; the opaque origin of a data: frame is not same origin.
- Script can already read and set the scroll position of such same-origin pages.
- Synchronization runs no script (scroll events are queued, not dispatched), is guarded per document against re-entry, and is deferred out of layout; the joining step runs in PageAnimator before the scroll steps and forces style and layout only for documents with a wrapper.
- No IPC.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
