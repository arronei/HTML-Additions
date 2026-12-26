# Filterable select patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 116/117 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 8 tests ran as expected, 1 didn't: New failures: wpt_internal/filterable-select/accessibility.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/filterable-select`.

Ran 2026-12-26 05:48 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

10 tests: 8 passed, 2 failed.

### Didn't pass or didn't run

- `filterable-select/tests/accessibility.html`: **failed** (2/3 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the filter is a search field
  assert_equals: (#accessibility) expected &quot;searchbox&quot; but got &quot;generic&quot;</pre>

  </details>
- `wpt_internal/filterable-select/accessibility.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] the filter is a search field
    assert_equals: (#accessibility) expected &quot;searchbox&quot; but got &quot;generic&quot;</pre>

  </details>

<details markdown="1"><summary>8 passed</summary>

- `filterable-select/tests/classic.html` (3/3 subtests)
- `filterable-select/tests/element.html` (16/16 subtests)
- `filterable-select/tests/events.html` (13/13 subtests)
- `filterable-select/tests/filtering.html` (27/27 subtests)
- `filterable-select/tests/keyboard.html` (41/41 subtests)
- `filterable-select/tests/message-and-clear.html` (7/7 subtests)
- `filterable-select/tests/multiple.html` (3/3 subtests)
- `filterable-select/tests/rendering.html` (4/4 subtests)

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

- Independent review of the engine code, 2026-12-25: ok.
- Checked every place where the filter can run page script, and whether state is read again afterward: the beforefilter event, focus, opening and closing the picker, and the rendering-update step.
- Script doesn't run while nodes are being inserted or removed; that work is posted to a task.
- Element references are garbage-collected and traced, and the list of filters is copied before any script can run.
- No security problem was found.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
