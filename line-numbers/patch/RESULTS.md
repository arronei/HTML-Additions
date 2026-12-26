# Line numbers and marked lines patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 141/148 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: New failures: wpt_internal/line-numbers/edge-cases.html, wpt_internal/line-numbers/reftests/marks-cascade.html, wpt_internal/line-numbers/reftests/marks-image.html, wpt_internal/line-numbers/reftests/marks-inline.html, wpt_internal/line-numbers/reftests/marks-text-style.html, wpt_internal/line-numbers/reftests/numbers-scroll.html, wpt_internal/line-numbers/reftests/numbers-style.html, wpt_internal/line-numbers/reftests/numbers-vertical.html, wpt_internal/line-numbers/reftests/numbers.html, wpt_internal/line-numbers/reftests/target-inline.html. 37 of the patch's 47 own web test files pass.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/line-numbers`.

Ran 2026-12-26 05:35 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

56 tests: 39 passed, 17 failed.

### Didn't pass or didn't run

- `line-numbers/tests/reftests/marks-cascade.html`: **failed** (0/1 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like marks-cascade-ref.html
  The screenshots differ in 190 places.</pre>

  </details>
- `wpt_internal/line-numbers/reftests/numbers-vertical.html`: **failed** (FAIL). The picture didn't match its reference.
- `wpt_internal/line-numbers/reftests/numbers-style.html`: **failed** (FAIL). The picture didn't match its reference.
- `wpt_internal/line-numbers/reftests/numbers-scroll.html`: **failed** (FAIL). The picture didn't match its reference.
- `wpt_internal/line-numbers/reftests/marks-text-style.html`: **failed** (FAIL). The picture didn't match its reference.
- `wpt_internal/line-numbers/reftests/marks-inline.html`: **failed** (FAIL). The picture didn't match its reference.
- `wpt_internal/line-numbers/reftests/marks-image.html`: **failed** (FAIL). The picture didn't match its reference.
- `wpt_internal/line-numbers/reftests/numbers.html`: **failed** (FAIL). The picture didn't match its reference.
- `wpt_internal/line-numbers/reftests/marks-cascade.html`: **failed** (FAIL). The picture didn't match its reference.
- `line-numbers/tests/reftests/target-inline.html`: **failed** (0/1 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like target-inline-ref.html
  The screenshots differ in 580 places.</pre>

  </details>
- `line-numbers/tests/reftests/numbers-vertical.html`: **failed** (0/1 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like numbers-vertical-ref.html
  The screenshots differ in 702 places.</pre>

  </details>
- `line-numbers/tests/reftests/numbers-scroll.html`: **failed** (0/1 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like numbers-scroll-ref.html
  The screenshots differ in 721 places.</pre>

  </details>
- `line-numbers/tests/reftests/marks-text-style.html`: **failed** (0/1 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like marks-text-style-ref.html
  The screenshots differ in 1355 places.</pre>

  </details>
- `line-numbers/tests/reftests/marks-inline.html`: **failed** (0/1 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like marks-inline-ref.html
  The screenshots differ in 2079 places.</pre>

  </details>
- `line-numbers/tests/reftests/marks-image.html`: **failed** (0/1 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like marks-image-ref.html
  The screenshots differ in 6040 places.</pre>

  </details>
- `wpt_internal/line-numbers/edge-cases.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] The gutter follows text added and removed by script
    assert_greater_than: the gutter is wider when a tenth line makes the last number two digits (#rendering-numbers) expected a number greater than 24 but got 20</pre>

  </details>
- `wpt_internal/line-numbers/reftests/target-inline.html`: **failed** (FAIL). The picture didn't match its reference.

<details markdown="1"><summary>39 passed</summary>

- `line-numbers/tests/accessibility.html` (2/2 subtests)
- `line-numbers/tests/contrast.html` (12/12 subtests)
- `line-numbers/tests/copy.https.html` (1/1 subtests)
- `line-numbers/tests/css.html` (13/13 subtests)
- `line-numbers/tests/dom.html` (12/12 subtests)
- `line-numbers/tests/find-in-page.tentative.html` (1/1 subtests)
- `line-numbers/tests/gutter.html` (12/12 subtests)
- `line-numbers/tests/idl.html` (15/15 subtests)
- `line-numbers/tests/interaction.html` (3/3 subtests)
- `line-numbers/tests/lines.html` (17/17 subtests)
- `line-numbers/tests/links.html` (25/25 subtests)
- `line-numbers/tests/reftests/marks-border.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-content-box.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-default-kind.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-dynamic.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-kinds.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-line-boxes.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-lines.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-once.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-opacity.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-outline.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-scroll.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-shadow.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-tokens.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers-and-marks.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers-baseline.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers-content.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers-lines.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers-linestart.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers-nested.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers-rtl.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers-style.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers.html` (1/1 subtests)
- `line-numbers/tests/reftests/target-cleared.html` (1/1 subtests)
- `line-numbers/tests/reftests/target-follows.html` (1/1 subtests)
- `line-numbers/tests/reftests/target-history.html` (1/1 subtests)
- `line-numbers/tests/reftests/target-kinds.html` (1/1 subtests)
- `line-numbers/tests/reftests/target.html` (1/1 subtests)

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

- The new parsers (marklines tokens, linestart, and the line fragment) use WTF String find/rfind/substr and bounded index loops over the string's own length, with digit runs capped at 18 so int64 arithmetic can't overflow; the fragment is decoded with the existing DecodeUrlEscapeSequences.
- The only new state is a GarbageCollected `Supplement<Document>` holding a traced `Member<Element>` and two integers.
- Painting and layout only read the DOM and styles; style is resolved through the existing pseudo-element style cache, and nothing runs script.
- Scrolling uses the existing ScrollRectToVisible with cross_origin_boundaries off, so a line link never scrolls ancestor frames across origins.
- No IPC, no fetching.
- Every hook is behind RuntimeEnabledFeatures::LineNumbersEnabled(), and the selectors don't parse with it off.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
