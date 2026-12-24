# Click-to-load iframes patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Pending**: Couldn't run: no test results

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/iframe-poster`.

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

**Passed**

The patch writer's review against Chromium's security guidelines.

- No new parsing of untrusted input in C++ beyond case-insensitive keyword compares and one fixed pseudo-element name.
- The held-back request is a copied ResourceRequestHead in a unique_ptr owned by the element, cleared when the frame is cleared or disconnected and when the element is removed; GC objects are reached only through existing Members.
- No new IPC: the activation hand-off reuses LocalFrame::NotifyUserActivation, which is only called for the first regular commit in a same-process child, within kActivationLifespan of a trusted click while the parent had transient activation, matching the spec's limits and what the parent could already do with capability delegation.
- No script runs during style or layout: loading happens from the click default handler or an attribute change, and the frame view is detached or reattached outside layout.
- While waiting the frame stays about:blank and same-origin with nothing loaded, so no cross-origin data is exposed; the accessible name only uses the src the page set.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
