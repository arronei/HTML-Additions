# Image placeholders patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 33/44 proposal tests; web_tests: All 6 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/placeholder-attribute`.

Ran 2026-12-18 01:09 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.2 minutes.

11 tests: 10 passed, 1 failed.

### Didn't pass or didn't run

- `placeholder-attribute/tests/loading-state.html`: **failed** (1/12 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  an img matches until its image has loaded
  promise_test: Unhandled rejection with value: object "SyntaxError: Failed to execute 'matches' on 'Element': ':loading' is not a valid selector."
  FAIL  an img matches whether or not it has a placeholder
  promise_test: Unhandled rejection with value: object "SyntaxError: Failed to execute 'matches' on 'Element': ':loading' is not a valid selector."
  FAIL  an img that failed, or has nothing to load, does not match
  promise_test: Unhandled rejection with value: object "SyntaxError: Failed to execute 'matches' on 'Element': ':loading' is not a valid selector."
  FAIL  an img whose source comes from a picture matches while it waits
  promise_test: Unhandled rejection with value: object "SyntaxError: Failed to execute 'matches' on 'Element': ':loading' is not a valid selector."
  FAIL  a video with a poster matches until the poster has loaded
  promise_test: Unhandled rejection with value: object "SyntaxError: Failed to execute 'matches' on 'Element': ':loading' is not a valid selector."
  FAIL  a video with no source, or one that failed, does not match
  promise_test: Unhandled rejection with value: object "SyntaxError: Failed to execute 'matches' on 'Element': ':loading' is not a valid selector."
  FAIL  :failed matches an img that could not load, including one with an empty src
  promise_test: Unhandled rejection with value: object "SyntaxError: Failed to execute 'matches' on 'Element': ':failed' is not a valid selector."
  FAIL  :failed stops matching when a new image loads
  promise_test: Unhandled rejection with value: object "SyntaxError: Failed to execute 'matches' on 'Element': ':failed' is not a valid selector."
  FAIL  :failed matches a video whose source failed
  promise_test: Unhandled rejection with value: object "SyntaxError: Failed to execute 'matches' on 'Element': ':failed' is not a valid selector."
  FAIL  other elements are unaffected
  Failed to execute 'matches' on 'Element': ':loading' is not a valid selector.
  FAIL  :placeholder-shown does not match a loading img
  promise_test: Unhandled rejection with value: object "SyntaxError: Failed to execute 'matches' on 'Element': ':loading' is not a valid selector."
  ```
  </details>

<details><summary>10 passed</summary>

- `placeholder-attribute/tests/idl.html` (5/5 subtests)
- `placeholder-attribute/tests/presentational-hint.html` (18/18 subtests)
- `placeholder-attribute/tests/property.html` (5/5 subtests)
- `placeholder-attribute/tests/pseudo-element.html` (4/4 subtests)
- `wpt_internal/placeholder-attribute/idl.html`
- `wpt_internal/placeholder-attribute/placeholder-shown.html`
- `wpt_internal/placeholder-attribute/presentational-hint.html`
- `wpt_internal/placeholder-attribute/property.html`
- `wpt_internal/placeholder-attribute/pseudo-element.html`
- `wpt_internal/placeholder-attribute/edge-cases.html`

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

**Passed**: The attribute value is parsed with the existing CSS color parser (strict context) and KURL in the renderer; no new parsing code, buffers or arithmetic. Placeholder URLs are only resolved and stored, never fetched. No new IPC, nothing cross-origin: :placeholder-shown exposes an image's load state, which complete and load events already expose. New Oilpan class StyleImagePlaceholder traces both members. Pseudo-state invalidation is skipped during style recalc by Element::PseudoStateChanged, so no script or DOM mutation runs during style or layout.

The patch writer's review against Chromium's security guidelines.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
