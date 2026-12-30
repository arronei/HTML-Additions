# Filterable select patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 117/117 proposal tests on Chromium 82d80ef58c, in a one-off build with other patches and all their features on. The 3 in multiple.html ran with Chromium's own experimental feature CustomizableSelectMultiplePopup on as well; without it they fail. web_tests: 9 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/filterable-select`.

Ran 2026-12-26 20:00 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

18 tests: 18 passed.

<details markdown="1"><summary>18 passed</summary>

- `filterable-select/tests/accessibility.html` (3/3 subtests)
- `filterable-select/tests/classic.html` (3/3 subtests)
- `filterable-select/tests/element.html` (16/16 subtests)
- `filterable-select/tests/events.html` (13/13 subtests)
- `filterable-select/tests/filtering.html` (27/27 subtests)
- `filterable-select/tests/keyboard.html` (41/41 subtests)
- `filterable-select/tests/message-and-clear.html` (7/7 subtests)
- `filterable-select/tests/multiple.html` (3/3 subtests)
- `filterable-select/tests/rendering.html` (4/4 subtests)
- `wpt_internal/filterable-select/accessibility.html`
- `wpt_internal/filterable-select/classic.html`
- `wpt_internal/filterable-select/element.html`
- `wpt_internal/filterable-select/events.html`
- `wpt_internal/filterable-select/filtering.html`
- `wpt_internal/filterable-select/keyboard.html`
- `wpt_internal/filterable-select/message-and-clear.html`
- `wpt_internal/filterable-select/multiple.html`
- `wpt_internal/filterable-select/rendering.html`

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

- Independent review of the engine code, 2026-12-25: ok.
- Checked every place where the filter can run page script, and whether state is read again afterward: the beforefilter event, focus, opening and closing the picker, and the rendering-update step.
- Script doesn't run while nodes are being inserted or removed; that work is posted to a task.
- Element references are garbage-collected and traced, and the list of filters is copied before any script can run.
- No security problem was found.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
