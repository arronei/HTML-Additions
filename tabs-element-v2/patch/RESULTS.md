# The `tabs` element, version 2 patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 301/301 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 15 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/tabs-element-v2`.

Ran 2026-12-29 19:53 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

32 tests: 29 passed, 3 skipped.

### Didn't pass or didn't run

- `wpt_internal/tabs-element-v2/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/tabs-element-v2/manual/drawing-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/tabs-element-v2/manual/find-in-page-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>29 passed</summary>

- `tabs-element-v2/tests/accessibility.html` (8/8 subtests)
- `tabs-element-v2/tests/events.html` (42/42 subtests)
- `tabs-element-v2/tests/examples.html` (12/12 subtests)
- `tabs-element-v2/tests/focus.html` (35/35 subtests)
- `tabs-element-v2/tests/idl.html` (18/18 subtests)
- `tabs-element-v2/tests/keyboard.html` (60/60 subtests)
- `tabs-element-v2/tests/pairing.html` (12/12 subtests)
- `tabs-element-v2/tests/parsing.html` (39/39 subtests)
- `tabs-element-v2/tests/rendering.html` (21/21 subtests)
- `tabs-element-v2/tests/revealing.html` (16/16 subtests)
- `tabs-element-v2/tests/selection.html` (35/35 subtests)
- `tabs-element-v2/tests/reftests/styled-bottom.html` (1/1 subtests)
- `tabs-element-v2/tests/reftests/styled-strip.html` (1/1 subtests)
- `tabs-element-v2/tests/reftests/styled-vertical.html` (1/1 subtests)
- `wpt_internal/tabs-element-v2/accessibility.html`
- `wpt_internal/tabs-element-v2/edge-cases.html`
- `wpt_internal/tabs-element-v2/events.html`
- `wpt_internal/tabs-element-v2/examples.html`
- `wpt_internal/tabs-element-v2/focus.html`
- `wpt_internal/tabs-element-v2/idl.html`
- `wpt_internal/tabs-element-v2/keyboard.html`
- `wpt_internal/tabs-element-v2/pairing.html`
- `wpt_internal/tabs-element-v2/parsing.html`
- `wpt_internal/tabs-element-v2/reftests/styled-bottom.html`
- `wpt_internal/tabs-element-v2/reftests/styled-strip.html`
- `wpt_internal/tabs-element-v2/reftests/styled-vertical.html`
- `wpt_internal/tabs-element-v2/rendering.html`
- `wpt_internal/tabs-element-v2/revealing.html`
- `wpt_internal/tabs-element-v2/selection.html`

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

Rule of 2: the code handles untrusted page input (markup, script, keys) in C++, but only in the sandboxed renderer, with no new IPC, Mojo or browser-process code. Parser changes only reorder where HTML elements are inserted and reopen an existing wrapper child as a second body start tag does; the stack depth limit and Attach() checks still apply. Attribute writes in insertion and removal steps follow the details element's precedent and dispatch no events. beforetoggle listeners can mutate the tree, so select-a-tab-for-the-user re-checks that the tab is still a tab of the element, enabled, and unselected before selecting. The focus-navigation loop that skips a strip's tabs moves forward on each step and ends at null. The collection_type_ bitfield is widened from 5 to 6 bits so the stacked collection types don't overflow. Independent review: ok. It found one robustness issue in the new parser code: script that moved an open wrapper under its own tabs element could get that element onto the stack of open elements twice; reopening now skips any element already on the stack. Everything else runs only in the sandboxed renderer with no new IPC. Attribute merges still go through the Sanitizer, beforetoggle listeners are re-checked before the selection changes, and the focus-skipping loop always moves forward and ends.

The last change only adds rules to the user agent style sheet. It had an independent review, and what that found is fixed.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
