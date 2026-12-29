# More built-in commands patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 207/207 proposal tests on Chromium 82d80ef58c, in a one-off build with other patches, with only this feature on. web_tests: 9 tests ran as expected. 2 didn't, print.html and pickers.html, because Chromium's own test runner doesn't print, and doesn't click inside a frame of another origin; the same checks pass in the proposal's tests.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/builtin-commands`.

Ran 2026-12-29 15:50 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

21 tests: 19 passed, 2 failed.

### Didn't pass or didn't run

- `wpt_internal/builtin-commands/pickers.html`: **failed** (TIMEOUT). In Chromium's own test runner the click on a frame of another origin reaches the page around it, and the test waits forever. The same checks pass in the proposal's tests, which run in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>Stops after 11 subtests, at &quot;show-picker shows a file picker in a cross-origin frame&quot;.</pre>

  </details>
- `wpt_internal/builtin-commands/print.html`: **failed** (FAIL). Chromium's own test runner doesn't print, so no beforeprint event comes. The same checks pass in the proposal's tests, which run in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>10 subtests, each:
    expected 1 but got 0</pre>

  </details>

<details markdown="1"><summary>19 passed</summary>

- `builtin-commands/tests/copy.https.html` (34/34 subtests)
- `builtin-commands/tests/details.html` (14/14 subtests)
- `builtin-commands/tests/events.html` (35/35 subtests)
- `builtin-commands/tests/fullscreen.html` (21/21 subtests)
- `builtin-commands/tests/idl.html` (22/22 subtests)
- `builtin-commands/tests/media.html` (9/9 subtests)
- `builtin-commands/tests/pickers.html` (16/16 subtests)
- `builtin-commands/tests/print.html` (10/10 subtests)
- `builtin-commands/tests/share.optional.https.html` (14/14 subtests)
- `builtin-commands/tests/steps.html` (32/32 subtests)
- `wpt_internal/builtin-commands/copy.https.html`
- `wpt_internal/builtin-commands/details.html`
- `wpt_internal/builtin-commands/edge-cases.https.html`
- `wpt_internal/builtin-commands/events.html`
- `wpt_internal/builtin-commands/fullscreen.html`
- `wpt_internal/builtin-commands/idl.html`
- `wpt_internal/builtin-commands/media.html`
- `wpt_internal/builtin-commands/share.optional.https.html`
- `wpt_internal/builtin-commands/steps.html`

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

- Independent review of this update: ok after fixes (header line join, trailing newline, a DCHECK, a comment on the user-validity order).
- Checked: integer overflow in step-up and step-down, an empty date, CHECK(IsValidBuiltinCommand), GC of the command targets, the feature turned off, the pickers, readonly ranges, and event dispatch.
- No new parsing beyond ASCII case-insensitive matching of fixed keywords, and no new IPC.
- Update (printing an iframe in another process): one new message without parameters, RemoteFrameHost::PrintForCommand(), forwarded as LocalFrame::PrintForCommand().
- The browser checks that the frame is in a related browsing instance, that its parent document is in the sending process, and that it is active, so windows, fenced frames, guests, prerendered and cached pages are left out.
- The spec lets a page print its iframes whatever their origin; the page learns nothing about the frame's content.
- Independent review: no security problem found.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/builtin-commands/idl.html`: No change. The patch's tests run with --disable-blink-features=HTMLCommandActionsV2 (patch.json driver_flags).
  - Why: The web test runner turns on HTMLCommandActionsV2, a Chromium test-only feature that Chrome doesn't ship; it makes show-picker, toggle-fullscreen and toggle-muted commands, which idl.html expects to read as "".
  - Spec: builtin-commands spec #keywords and #alt-names: Open UI's longer names are only an alternative.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
