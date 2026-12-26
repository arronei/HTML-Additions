# Openable attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 126/126 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: All 7 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/openable-attribute`.

Ran 2026-12-26 05:48 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

7 tests: 7 passed.

<details markdown="1"><summary>7 passed</summary>

- `openable-attribute/tests/commands.html` (15/15 subtests)
- `openable-attribute/tests/events.html` (21/21 subtests)
- `openable-attribute/tests/focus.html` (16/16 subtests)
- `openable-attribute/tests/groups.html` (16/16 subtests)
- `openable-attribute/tests/idl.html` (10/10 subtests)
- `openable-attribute/tests/rendering.html` (32/32 subtests)
- `openable-attribute/tests/revealing.html` (16/16 subtests)

</details>

## Memory safety

**Passed**: No memory errors and no leaks under AddressSanitizer, in a one-off build with other patches and all their features on. 612 of 614 tests ran as expected; 2 didn't, and all of those also fail with every proposal feature off. 3 crashes in Chromium's debug checks are in Chromium's own list of expected crashes.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

Ran 2026-12-26 14:00 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

2 tests: 2 known failures.

### Didn't pass or didn't run

- `external/wpt/html/semantics/popovers/popover-focus-source-contenteditable.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/semantics/popovers/popover-hide-inactive-document.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.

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

- Independent review of the engine code, 2026-12-25: ok.
- Checked opening, closing, groups, commands, focus return and find-in-page reveal for script that could run at an unsafe time or leave stale state.
- Changes made while nodes are inserted only remove an attribute and queue a task, so no script runs there.
- After each event the code checks again that the element is still openable and still in the expected state.
- No security problem was found.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
