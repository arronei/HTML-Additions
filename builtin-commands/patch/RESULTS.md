# More built-in commands patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 206/207 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. The patch's own web tests haven't been run on this version yet.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/builtin-commands`.

Ran 2026-12-26 05:35 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

10 tests: 9 passed, 1 failed.

### Didn't pass or didn't run

- `builtin-commands/tests/print.html`: **failed** (9/10 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  print on a cross-origin iframe prints the frame&#39;s document
  assert_equals: print on an iframe prints its document whatever its origin, as the browser&#39;s own &quot;print frame&quot; command does (#print; #security-privacy, &quot;Does it reach outside the frame?&quot;) expected 1 but got 0</pre>

  </details>

<details markdown="1"><summary>9 passed</summary>

- `builtin-commands/tests/copy.https.html` (34/34 subtests)
- `builtin-commands/tests/details.html` (14/14 subtests)
- `builtin-commands/tests/events.html` (35/35 subtests)
- `builtin-commands/tests/fullscreen.html` (21/21 subtests)
- `builtin-commands/tests/idl.html` (22/22 subtests)
- `builtin-commands/tests/media.html` (9/9 subtests)
- `builtin-commands/tests/pickers.html` (16/16 subtests)
- `builtin-commands/tests/share.optional.https.html` (14/14 subtests)
- `builtin-commands/tests/steps.html` (32/32 subtests)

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

- Independent review of this update: ok after fixes (header line join, trailing newline, a DCHECK, a comment on the user-validity order).
- Checked: integer overflow in step-up and step-down, an empty date, CHECK(IsValidBuiltinCommand), GC of the command targets, the feature turned off, the pickers, readonly ranges, and event dispatch.
- No new parsing beyond ASCII case-insensitive matching of fixed keywords, and no new IPC.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/builtin-commands/idl.html`: No change. The patch's tests run with --disable-blink-features=HTMLCommandActionsV2 (patch.json driver_flags).
  - Why: The web test runner turns on HTMLCommandActionsV2, a Chromium test-only feature that Chrome doesn't ship; it makes show-picker, toggle-fullscreen and toggle-muted commands, which idl.html expects to read as "".
  - Spec: builtin-commands spec #keywords and #alt-names: Open UI's longer names are only an alternative.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
