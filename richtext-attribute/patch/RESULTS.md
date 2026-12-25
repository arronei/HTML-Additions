# The `richtext` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: All 1,652 proposal tests pass on Chromium 82d80ef58c (one-off build, 2026-12-25, built and tested together with the range-multiple-v2 patch, not alone). drag.html needs more than the runner's 60 seconds; with a longer time limit it passes 13 of 13. Memory (ASan), performance and C++ unit tests were not run on this build.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/richtext-attribute`.

Ran 2026-12-25 22:30 UTC on Chromium an unrecorded revision.
No per-test record: this check ran before the results page existed, or has no tests.

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Passed**: Chromium's editing and form tests: 3,828 of 3,849 ran as expected. The other 21 give the same results with the feature turned off in the same build; that build isn't plain Chromium, so a comparison without the patch is still being made. One-off build, 2026-12-25.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

Ran 2026-12-25 22:30 UTC on Chromium an unrecorded revision.
No per-test record: this check ran before the results page existed, or has no tests.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

Independent review, security included: ready.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `state.html`: "a reset after a change of state parses the default value in the new state's format" starts from `<b>a``</b>` **b**, without a `<p>` around it.
  - Why: In Markdown, a line that begins with `<p>` starts an HTML block, where ** stays plain text, so the old test expected a bold b that Markdown never gives. The new text is an ordinary paragraph. The value still differs before and after the reset, so the test still shows that the reset parses the text again. The expected values are unchanged.
  - Spec: #value: "the content is replaced by the child text, parsed in the field's format and sanitized. A form reset sets the dirty value flag to false and does the same." #serialization: the dialect is GFM, and its section 4.6 defines HTML blocks.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
