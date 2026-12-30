# The `clearable` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 259/259 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 23 tests ran as expected. 1 couldn't be fully checked, because of a precondition: keyboard.html.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/clearable-attribute`.

Ran 2026-12-29 19:52 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

50 tests: 45 passed, 5 skipped.

### Didn't pass or didn't run

- `wpt_internal/clearable-attribute/keyboard.html`: **skipped**. Couldn't be checked here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).
- `wpt_internal/clearable-attribute/manual/add-files-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/clearable-attribute/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/clearable-attribute/manual/interaction-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/clearable-attribute/manual/rendering-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>45 passed</summary>

- `clearable-attribute/tests/accessibility.html` (4/4 subtests)
- `clearable-attribute/tests/clear.html` (20/20 subtests)
- `clearable-attribute/tests/clearable-pseudo.html` (22/22 subtests)
- `clearable-attribute/tests/click-hides-button.html` (5/5 subtests)
- `clearable-attribute/tests/events.html` (42/42 subtests)
- `clearable-attribute/tests/examples.html` (6/6 subtests)
- `clearable-attribute/tests/file-list.html` (13/13 subtests)
- `clearable-attribute/tests/file.html` (10/10 subtests)
- `clearable-attribute/tests/files.html` (17/17 subtests)
- `clearable-attribute/tests/idl.html` (13/13 subtests)
- `clearable-attribute/tests/keyboard.html` (8/10 subtests)
- `clearable-attribute/tests/pointer.html` (14/14 subtests)
- `clearable-attribute/tests/select.html` (24/24 subtests)
- `clearable-attribute/tests/slot.html` (8/8 subtests)
- `clearable-attribute/tests/styling.html` (8/8 subtests)
- `clearable-attribute/tests/textarea.html` (9/9 subtests)
- `clearable-attribute/tests/types.html` (31/31 subtests)
- `clearable-attribute/tests/reftests/clear-icon-color.html` (1/1 subtests)
- `clearable-attribute/tests/reftests/clear-icon-hidden.html` (1/1 subtests)
- `clearable-attribute/tests/reftests/clear-icon-select.html` (1/1 subtests)
- `clearable-attribute/tests/reftests/clear-icon.html` (1/1 subtests)
- `clearable-attribute/tests/reftests/slot.html` (1/1 subtests)
- `wpt_internal/clearable-attribute/accessibility.html`
- `wpt_internal/clearable-attribute/clear.html`
- `wpt_internal/clearable-attribute/clearable-pseudo.html`
- `wpt_internal/clearable-attribute/click-hides-button.html`
- `wpt_internal/clearable-attribute/edge-cases.html`
- `wpt_internal/clearable-attribute/events.html`
- `wpt_internal/clearable-attribute/examples.html`
- `wpt_internal/clearable-attribute/file-list.html`
- `wpt_internal/clearable-attribute/file-selector-button.html`
- `wpt_internal/clearable-attribute/file.html`
- `wpt_internal/clearable-attribute/files.html`
- `wpt_internal/clearable-attribute/idl.html`
- `wpt_internal/clearable-attribute/pointer.html`
- `wpt_internal/clearable-attribute/reftests/clear-icon-color.html`
- `wpt_internal/clearable-attribute/reftests/clear-icon-hidden.html`
- `wpt_internal/clearable-attribute/reftests/clear-icon-select.html`
- `wpt_internal/clearable-attribute/reftests/clear-icon.html`
- `wpt_internal/clearable-attribute/reftests/slot.html`
- `wpt_internal/clearable-attribute/select.html`
- `wpt_internal/clearable-attribute/slot.html`
- `wpt_internal/clearable-attribute/styling.html`
- `wpt_internal/clearable-attribute/textarea.html`
- `wpt_internal/clearable-attribute/types.html`

</details>

## Memory safety

**Passed**: No crashes, no memory errors, and no leaks under AddressSanitizer, in a one-off build with other patches and all their features on. 259 of 261 proposal subtests and 23 of the patch's own web tests passed; leaks were looked for in the patch's own tests. The 2 others, and 1 of the patch's own tests, have a precondition that also fails without AddressSanitizer. Chromium's related tests haven't run under AddressSanitizer with this version yet.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2026-12-30 00:50 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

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

Memory and script safety look fine: no new parsing of untrusted input, no IPC, nothing cross-origin. The clear and remove-a-file algorithms run script (beforeinput, input, change) only from a default event handler on a trusted click or key, never during style or layout; after beforeinput they re-check that the button is shown, or that the file is still in the list, and every object they touch is garbage-collected and held on the stack. The file list is rebuilt in the user agent shadow tree only from SetFiles, the multiple and clearable attributes, focus, blur and the arrow keys; DisabledAttributeChanged, which can run while a fieldset's descendants are walked, only restyles the remove buttons. The style callbacks only read the host's state and the clear button's computed style. The StyleResolver change only keeps collecting outer-scope rules for elements in a ::file-item's shadow tree, behind the flag. Writer's finding: a page can style ::file-item and replace a remove button's `content` with any string, so it can draw text beside or over a real file's name, and the forced ellipsis can be bypassed (overflow, white-space and others aren't locked). Independent review: ok, with conditions. A page can draw any text or image in a ::file-item (its ::before/::after, its content, or its remove button's content), beside or in place of the real name, and can cut a name off with no ellipsis. That adds no new power: a page can already make the file control show any name by setting input.files to files it made, draw text in the control with input[type=file]::before, or replace the control with its own; the names a file control draws are not a trusted record of what the user picked, the OS file picker is. The remove and clear buttons act only on trusted input, behind a cancelable beforeinput, and can only remove files, never add one or open the picker. Conditions: (1) the html.css comment now says the !important only matches the control's own rule (done); (2) the spec's Security and privacy considerations should say drawn names and ::file-list/::file-item are author-stylable presentation, not a trusted indicator (done in the spec, d41dc69). An earlier change, which makes the file control's extra boxes only when the attribute is there, had an independent review: ok.

The last change adds `:clearable`, which matches while the clear button is shown. That depends only on the attribute and on whether the control has a value, which script in the page can already read. It had an independent review, and what that found is fixed.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
