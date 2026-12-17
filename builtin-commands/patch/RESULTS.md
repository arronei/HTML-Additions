# More built-in commands patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Pending**

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/builtin-commands`.

This check is still running, or hasn't run yet for this version of the patch.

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

**Pending**

The patch writer's review against Chromium's security guidelines.

This check is still running, or hasn't run yet for this version of the patch.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/builtin-commands/edge-cases.https.html`: test() calls after promise_setup() became promise_test(); renamed to .https. testharness.js rejects test() after promise_setup(), so none of the file's tests ran. Same 24 assertions.
- `wpt_internal/builtin-commands/copy-text.https.html`: Renamed from copy-text.html so it runs over HTTPS. The spec writes text as navigator.clipboard.writeText() does, and the Clipboard API exists only in secure contexts; wpt_internal serves .html over plain HTTP. Same 12 assertions; the proposal's copy passed 8/8 in Chrome. Spec: builtin-commands spec, copy-text steps: "Write text to the system clipboard as text/plain, as navigator.clipboard.writeText() does"; Clipboard API: [SecureContext] interface Clipboard.
- `wpt_internal/builtin-commands/fullscreen.html`: The no-activation test and the exit test run first, and the setup waits two animation frames. They ran after a test that clicked a real button, which leaves the page with transient activation, so a script click() correctly entered fullscreen. Same 11 assertions. Spec: builtin-commands spec: "If button's relevant global object doesn't have transient activation, return." HTML: transient activation lasts for a timeout after a user click.
- `wpt_internal/builtin-commands/idl.html`: No change. The patch's tests run with --disable-blink-features=HTMLCommandActionsV2 (patch.json driver_flags). The web test runner turns on HTMLCommandActionsV2, a Chromium test-only feature that Chrome doesn't ship, and it makes show-picker a command. Chrome with only this feature on passed 15/15. Spec: builtin-commands spec: show-picker, step-up and step-down "are left for a later version."

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
