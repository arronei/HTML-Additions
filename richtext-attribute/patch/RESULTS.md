# The `richtext` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 1,927/1,927 proposal tests on Chromium 82d80ef58c, in a one-off build with other patches, with only this feature on. drag.html ran with a longer time limit. web_tests: All 40 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/richtext-attribute`.

Ran 2026-12-31 13:00 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

77 tests: 77 passed.

<details markdown="1"><summary>77 passed</summary>

- `richtext-attribute/tests/accessibility.html` (4/4 subtests)
- `richtext-attribute/tests/allow.html` (27/27 subtests)
- `richtext-attribute/tests/clipboard.https.html` (37/37 subtests)
- `richtext-attribute/tests/csp.html` (5/5 subtests)
- `richtext-attribute/tests/deletion.html` (88/88 subtests)
- `richtext-attribute/tests/drag.html` (13/13 subtests)
- `richtext-attribute/tests/editing.html` (19/19 subtests)
- `richtext-attribute/tests/exec-command.html` (45/45 subtests)
- `richtext-attribute/tests/form-attributes.html` (14/14 subtests)
- `richtext-attribute/tests/form-control.html` (27/27 subtests)
- `richtext-attribute/tests/format-changes.html` (90/90 subtests)
- `richtext-attribute/tests/format.html` (72/72 subtests)
- `richtext-attribute/tests/formats.html` (36/36 subtests)
- `richtext-attribute/tests/idl.html` (31/31 subtests)
- `richtext-attribute/tests/keyboard.html` (45/45 subtests)
- `richtext-attribute/tests/length.html` (36/36 subtests)
- `richtext-attribute/tests/links.html` (23/23 subtests)
- `richtext-attribute/tests/locked-blocks.html` (24/24 subtests)
- `richtext-attribute/tests/locked-editing.html` (38/38 subtests)
- `richtext-attribute/tests/locked.html` (54/54 subtests)
- `richtext-attribute/tests/loss.html` (50/50 subtests)
- `richtext-attribute/tests/markdown-reading.html` (56/56 subtests)
- `richtext-attribute/tests/markdown-writing.html` (97/97 subtests)
- `richtext-attribute/tests/rendering.html` (10/10 subtests)
- `richtext-attribute/tests/sanitize-attacks.html` (62/62 subtests)
- `richtext-attribute/tests/sanitize-elements.html` (97/97 subtests)
- `richtext-attribute/tests/sanitize-urls.html` (56/56 subtests)
- `richtext-attribute/tests/sanitize.html` (29/29 subtests)
- `richtext-attribute/tests/selection.html` (54/54 subtests)
- `richtext-attribute/tests/state.html` (10/10 subtests)
- `richtext-attribute/tests/structure.html` (79/79 subtests)
- `richtext-attribute/tests/style-formats.html` (143/143 subtests)
- `richtext-attribute/tests/typing-after-deletion.html` (38/38 subtests)
- `richtext-attribute/tests/typing-beside-blocks.html` (237/237 subtests)
- `richtext-attribute/tests/typing-markdown.html` (88/88 subtests)
- `richtext-attribute/tests/undo.html` (19/19 subtests)
- `richtext-attribute/tests/value.html` (74/74 subtests)
- `wpt_internal/richtext-attribute/accessibility.html`
- `wpt_internal/richtext-attribute/allow.html`
- `wpt_internal/richtext-attribute/browser-only.html`
- `wpt_internal/richtext-attribute/clipboard.https.html`
- `wpt_internal/richtext-attribute/csp.html`
- `wpt_internal/richtext-attribute/deletion.html`
- `wpt_internal/richtext-attribute/draft.html`
- `wpt_internal/richtext-attribute/drag.html`
- `wpt_internal/richtext-attribute/edge-cases.html`
- `wpt_internal/richtext-attribute/editing.html`
- `wpt_internal/richtext-attribute/exec-command.html`
- `wpt_internal/richtext-attribute/form-attributes.html`
- `wpt_internal/richtext-attribute/form-control.html`
- `wpt_internal/richtext-attribute/format-changes.html`
- `wpt_internal/richtext-attribute/format.html`
- `wpt_internal/richtext-attribute/formats.html`
- `wpt_internal/richtext-attribute/idl.html`
- `wpt_internal/richtext-attribute/keyboard.html`
- `wpt_internal/richtext-attribute/length.html`
- `wpt_internal/richtext-attribute/links.html`
- `wpt_internal/richtext-attribute/locked-blocks.html`
- `wpt_internal/richtext-attribute/locked-editing.html`
- `wpt_internal/richtext-attribute/locked.html`
- `wpt_internal/richtext-attribute/loss.html`
- `wpt_internal/richtext-attribute/markdown-reading.html`
- `wpt_internal/richtext-attribute/markdown-writing.html`
- `wpt_internal/richtext-attribute/rendering.html`
- `wpt_internal/richtext-attribute/sanitize-attacks.html`
- `wpt_internal/richtext-attribute/sanitize-elements.html`
- `wpt_internal/richtext-attribute/sanitize-urls.html`
- `wpt_internal/richtext-attribute/sanitize.html`
- `wpt_internal/richtext-attribute/selection.html`
- `wpt_internal/richtext-attribute/state.html`
- `wpt_internal/richtext-attribute/structure.html`
- `wpt_internal/richtext-attribute/style-formats.html`
- `wpt_internal/richtext-attribute/typing-after-deletion.html`
- `wpt_internal/richtext-attribute/typing-beside-blocks.html`
- `wpt_internal/richtext-attribute/typing-markdown.html`
- `wpt_internal/richtext-attribute/undo.html`
- `wpt_internal/richtext-attribute/value.html`

</details>

## Memory safety

**Passed**: All 927 tests ran as expected. No memory error and no leak. As the browser closed, two of Chromium's own tests logged a failed debug check in Chromium's font code (`last_resort_fallback`), which runs of other patches show too.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2026-12-31 18:35 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

6 tests: 6 skipped.

### Didn't pass or didn't run

- `fast/events/installresult-global-event-handler-disabled.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `fast/events/page-visibility-iframe-unload.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `wpt_internal/richtext-attribute/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/richtext-attribute/manual/drawing-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/richtext-attribute/manual/links-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/richtext-attribute/manual/paste-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

## Regressions

**Passed**: 886 of 887 existing Chromium tests ran as expected. The other one timed out once in the full test run and once in 5 runs beside a compile, both with the feature on. Run alone, it passes 100 of 100 with the feature on and 100 of 100 with every proposal feature off.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-31 13:00 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

1 test: 1 known failure.

### Didn't pass or didn't run

- `fast/events/middleClickAutoscroll-click.html`: **known failure** (TIMEOUT). Seems sensitive to load: it timed out once in the full test run and once in 5 runs beside a compile, both with the feature on. Alone it passes 100 of 100 with the feature on and with every proposal feature off. Not compared 100 times under load yet. Unsteady in Chromium itself in a memory-check build: 185 of 300 runs failed there with every proposal feature off.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

Independent review of this change: ready.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `state.html`: "a reset after a change of state parses the default value in the new state's format" starts from `<b>a``</b>` **b**, without a `<p>` around it.
  - Why: In Markdown, a line that begins with `<p>` starts an HTML block, where ** stays plain text, so the old test expected a bold b that Markdown never gives. The new text is an ordinary paragraph. The value still differs before and after the reset, so the test still shows that the reset parses the text again. The expected values are unchanged.
  - Spec: #value: "the content is replaced by the child text, parsed in the field's format and sanitized. A form reset sets the dirty value flag to false and does the same." #serialization: the dialect is GFM, and its section 4.6 defines HTML blocks.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
