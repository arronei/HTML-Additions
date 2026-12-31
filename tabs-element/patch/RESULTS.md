# The `tabs` element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 224/224 proposal tests on Chromium 82d80ef58c, in a one-off build with other patches, with only this feature on. web_tests: All 15 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/tabs-element`.

Ran 2026-12-31 19:00 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

29 tests: 29 passed.

<details markdown="1"><summary>29 passed</summary>

- `tabs-element/tests/accessibility.html` (8/8 subtests)
- `tabs-element/tests/events.html` (34/34 subtests)
- `tabs-element/tests/examples.html` (8/8 subtests)
- `tabs-element/tests/focus.html` (33/33 subtests)
- `tabs-element/tests/idl.html` (17/17 subtests)
- `tabs-element/tests/keyboard.html` (36/36 subtests)
- `tabs-element/tests/label.html` (14/14 subtests)
- `tabs-element/tests/parsing.html` (7/7 subtests)
- `tabs-element/tests/pseudo-elements.html` (12/12 subtests)
- `tabs-element/tests/reftests/styled-strip.html` (1/1 subtests)
- `tabs-element/tests/reftests/styled-vertical.html` (1/1 subtests)
- `tabs-element/tests/rendering.html` (25/25 subtests)
- `tabs-element/tests/revealing.html` (12/12 subtests)
- `tabs-element/tests/selection.html` (16/16 subtests)
- `wpt_internal/tabs-element/accessibility.html`
- `wpt_internal/tabs-element/edge-cases.html`
- `wpt_internal/tabs-element/events.html`
- `wpt_internal/tabs-element/examples.html`
- `wpt_internal/tabs-element/focus.html`
- `wpt_internal/tabs-element/idl.html`
- `wpt_internal/tabs-element/keyboard.html`
- `wpt_internal/tabs-element/label.html`
- `wpt_internal/tabs-element/parsing.html`
- `wpt_internal/tabs-element/pseudo-elements.html`
- `wpt_internal/tabs-element/reftests/styled-strip.html`
- `wpt_internal/tabs-element/reftests/styled-vertical.html`
- `wpt_internal/tabs-element/rendering.html`
- `wpt_internal/tabs-element/revealing.html`
- `wpt_internal/tabs-element/selection.html`

</details>

## Memory safety

**Passed**: 405 tests ran as expected, 3 didn't: 3 of them also fail without the feature. No memory error and no leak.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2026-12-31 18:42 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

7 tests: 3 skipped, 1 expected failure, 3 known failures.

### Didn't pass or didn't run

- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-corner-cases.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, with the same output, so no proposal caused it.
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-light-dismiss-drag.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, with the same output, so no proposal caused it.
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-toggle-source.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, with the same output, so no proposal caused it.
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/showmodal-iframe-removed-in-beforetoggle.tentative.html`: **expected failure** (CRASH). Chromium's own test expectations list this crash (crbug.com/600173253). It is a failed debug check in a file that the patch doesn't change.
- `wpt_internal/tabs-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/tabs-element/manual/drawing-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/tabs-element/manual/find-in-page-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

## Regressions

**Passed**: 389 of 392 existing Chromium tests ran as expected. The other three fail the same way with every proposal feature off, and pass in headless_shell with the feature on and off.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-31 19:00 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

3 tests: 3 known failures.

### Didn't pass or didn't run

- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-corner-cases.html`: **known failure** (FAIL). Fails the same way with every proposal feature off. Passes with the feature on and off in headless_shell, the browser that Chromium's own bots use for these tests.
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-light-dismiss-drag.html`: **known failure** (FAIL). Fails the same way with every proposal feature off. Passes with the feature on and off in headless_shell, the browser that Chromium's own bots use for these tests.
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-toggle-source.html`: **known failure** (FAIL). Fails the same way with every proposal feature off. Passes with the feature on and off in headless_shell, the browser that Chromium's own bots use for these tests.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

Independent reviews of every change, the focus change of 12-31 included: ready.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
