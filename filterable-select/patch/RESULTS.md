# Filterable select patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Pending**

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/filterable-select`.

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

- Independent review, four passes: ok on the final pass (db3740b5a93b4).
- With SelectFilterElement off, ordinary selects pay only flag checks.
- With it on, the new UA rules key on an internal pseudo-class that matches only selects with a selectfilter, so the FilterableSelect and CustomizableCombobox prototypes are unchanged.
- Fixed after earlier passes:
  - rules that leaked into those prototypes.
  - :filtered invalidation for nested and inserted options.
  - the highlighted option cleared on removal.
  - no value change during node removal.
  - no reachable CHECK in slot assignment during a rebuild.
  - ::no-matches element-backed.
  - the selectfilter lookup cached.
  - one accessible searchbox.
  - the per-frame check no longer dirties style when nothing changed.
  - the weak filter set copied into a pre-sized vector.
- Known divergence: beforefilter from a matchtype or minlength change runs before the attribute change is announced to mutation bookkeeping.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
