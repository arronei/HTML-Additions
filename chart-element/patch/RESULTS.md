# The `<chart>` element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 239/246 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: New failures: wpt_internal/chart-element/accessibility.html, wpt_internal/chart-element/chart-areas.html, wpt_internal/chart-element/hidden.html, wpt_internal/chart-element/keyboard.html, wpt_internal/chart-element/marks.html. 29 of the patch's 34 own web test files pass.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/chart-element`.

Ran 2026-12-26 05:35 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

38 tests: 29 passed, 9 failed.

### Didn't pass or didn't run

- `chart-element/tests/accessibility.html`: **failed** (7/8 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  series are graphics-objects, and drawn points are graphics-symbols named by series, name, and value
  assert_equals: series role expected &quot;graphics-object&quot; but got &quot;none&quot;</pre>

  </details>
- `chart-element/tests/chart-areas.html`: **failed** (16/20 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the caption and the legend are laid out with their own font and margins
  assert_approx_equals: and on the right expected 370 +/- 1.5 but got 320
  FAIL  each axis title is next to its axis, outside the plot area
  assert_less_than: the category axis title is next to the category axis, along the bottom expected a number less than 24 but got 24
  FAIL  in a horizontal chart the axis titles change places
  assert_less_than: the value axis title is next to the value axis, along the bottom expected a number less than 24 but got 24
  FAIL  in right-to-left text, the axis at the inline-start edge is on the right
  assert_less_than: and the category axis title along the bottom expected a number less than 24 but got 24</pre>

  </details>
- `chart-element/tests/hidden.html`: **failed** (10/11 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  hidden series and points are not in the accessibility tree
  assert_equals: precondition: and a series expected &quot;graphics-object&quot; but got &quot;none&quot;</pre>

  </details>
- `chart-element/tests/marks.html`: **failed** (30/31 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a line marker is centered on its position whatever its size
  assert_approx_equals: padding makes a marker bigger expected 20 +/- 1.5 but got 8</pre>

  </details>
- `wpt_internal/chart-element/accessibility.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] series are graphics-objects, and drawn points are graphics-symbols named by series, name, and value
    assert_equals: series role expected &quot;graphics-object&quot; but got &quot;none&quot;</pre>

  </details>
- `wpt_internal/chart-element/chart-areas.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] the caption and the legend are laid out with their own font and margins
    assert_approx_equals: and on the right expected 370 +/- 1.5 but got 320
  [FAIL] each axis title is next to its axis, outside the plot area
    assert_less_than: the category axis title is next to the category axis, along the bottom expected a number less than 24 but got 24
  [FAIL] in a horizontal chart the axis titles change places
    assert_less_than: the value axis title is next to the value axis, along the bottom expected a number less than 24 but got 24
  [FAIL] in right-to-left text, the axis at the inline-start edge is on the right
    assert_less_than: and the category axis title along the bottom expected a number less than 24 but got 24</pre>

  </details>
- `wpt_internal/chart-element/hidden.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] hidden series and points are not in the accessibility tree
    assert_equals: precondition: and a series expected &quot;graphics-object&quot; but got &quot;none&quot;</pre>

  </details>
- `wpt_internal/chart-element/keyboard.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] the keys do nothing while a modifier key is held
    promise_test: Unhandled rejection with value: object &quot;TypeError: Invalid web code.&quot;</pre>

  </details>
- `wpt_internal/chart-element/marks.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] a line marker is centered on its position whatever its size
    assert_approx_equals: padding makes a marker bigger expected 20 +/- 1.5 but got 8</pre>

  </details>

<details markdown="1"><summary>29 passed</summary>

- `chart-element/tests/data-model.html` (13/13 subtests)
- `chart-element/tests/dynamic.html` (17/17 subtests)
- `chart-element/tests/hit-testing.html` (16/16 subtests)
- `chart-element/tests/interface.html` (28/28 subtests)
- `chart-element/tests/keyboard.html` (23/23 subtests)
- `chart-element/tests/layout.html` (19/19 subtests)
- `chart-element/tests/legend.html` (15/15 subtests)
- `chart-element/tests/point-text.html` (7/7 subtests)
- `chart-element/tests/pointer.html` (4/4 subtests)
- `chart-element/tests/reftests/category-labels.html` (1/1 subtests)
- `chart-element/tests/reftests/dynamic.html` (1/1 subtests)
- `chart-element/tests/reftests/fallback-styles.html` (1/1 subtests)
- `chart-element/tests/reftests/hidden.html` (1/1 subtests)
- `chart-element/tests/reftests/ignored-attributes.html` (1/1 subtests)
- `chart-element/tests/reftests/ignored-content.html` (1/1 subtests)
- `chart-element/tests/reftests/implied-series.html` (1/1 subtests)
- `chart-element/tests/reftests/labels-color.html` (1/1 subtests)
- `chart-element/tests/reftests/legend-names.html` (1/1 subtests)
- `chart-element/tests/reftests/legend-order.html` (1/1 subtests)
- `chart-element/tests/reftests/legend-pie-swatches.html` (1/1 subtests)
- `chart-element/tests/reftests/legend-pie.html` (1/1 subtests)
- `chart-element/tests/reftests/legend-swatches.html` (1/1 subtests)
- `chart-element/tests/reftests/painting-areas.html` (1/1 subtests)
- `chart-element/tests/reftests/painting-gridlines.html` (1/1 subtests)
- `chart-element/tests/reftests/painting-line-joins.html` (1/1 subtests)
- `chart-element/tests/reftests/painting-lines.html` (1/1 subtests)
- `chart-element/tests/reftests/painting-marks.html` (1/1 subtests)
- `chart-element/tests/reftests/value-labels.html` (1/1 subtests)
- `chart-element/tests/ua-styles.html` (15/15 subtests)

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

- Rule of 2: the code handles untrusted input (page DOM and styles) in the renderer, which is sandboxed, and is written in C++, so it must not add a third risk factor such as running outside the sandbox; it doesn't.
- It adds no IPC, no network or file access, and nothing cross-origin.
- The value attribute is parsed with the existing ParseHTMLFloatingPointNumber, and non-finite values are treated as missing; the scale guards against an empty or zero range, so there is no division by zero.
- Layout and painting index only vectors they size from the same model (points, series, categories), and the grid lookup checks its bounds.
- All references to DOM nodes from the model, the layout data, and the focus state are traced Members or WeakPersistent (the posted focus task), so a removed chart or point can't be used after it is freed.
- The layout data is read by painting and hit testing only through the chart's own LayoutChart.
- Focus is only moved after a trusted keydown, or to replace a focused point that stopped being drawn, and through the normal Element::Focus path.
- Everything is gated on the ChartElement runtime feature.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/chart-element/edge-cases.html`: 'chart styles apply only inside a chart' looks up the elements outside the chart with `:scope > div data` (and `axis`, `series`) instead of `div data`.
  - Why: Harness bug in the patch's own test: the fixture container is itself a div, so `div data` matched the chart's own point first and the test read the wrong element.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
