# Image placeholders patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 44/44 proposal tests; web_tests: All 6 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/placeholder-attribute`.

Ran 2026-12-18 05:32 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.2 minutes.

11 tests: 11 passed.

<details markdown="1"><summary>11 passed</summary>

- `placeholder-attribute/tests/idl.html` (5/5 subtests)
- `placeholder-attribute/tests/loading-state.html` (12/12 subtests)
- `placeholder-attribute/tests/presentational-hint.html` (18/18 subtests)
- `placeholder-attribute/tests/property.html` (5/5 subtests)
- `placeholder-attribute/tests/pseudo-element.html` (4/4 subtests)
- `wpt_internal/placeholder-attribute/property.html`
- `wpt_internal/placeholder-attribute/edge-cases.html`
- `wpt_internal/placeholder-attribute/pseudo-element.html`
- `wpt_internal/placeholder-attribute/loading-state.html`
- `wpt_internal/placeholder-attribute/idl.html`
- `wpt_internal/placeholder-attribute/presentational-hint.html`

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

- The attribute value is parsed with the existing CSS color parser (strict context) and KURL in the renderer; no new parsing code, buffers or arithmetic.
- Placeholder URLs are only resolved and stored, never fetched.
- No new IPC, nothing cross-origin: :placeholder-shown exposes an image's load state, which complete and load events already expose.
- New Oilpan class StyleImagePlaceholder traces both members.
- Pseudo-state invalidation is skipped during style recalc by Element::PseudoStateChanged, so no script or DOM mutation runs during style or layout.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
