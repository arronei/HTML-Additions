# The `<chart>` element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 32/62 proposal tests; web_tests: 2 tests ran as expected, 6 didn't: New failures: wpt_internal/chart-element/dynamic.html, wpt_internal/chart-element/layout.html, wpt_internal/chart-element/hit-testing.html, wpt_internal/chart-element/keyboard.html, wpt_internal/chart-element/edge-cases.html, wpt_internal/chart-element/accessibility.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/chart-element`.

Ran 2026-12-18 05:16 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.8 minutes.

15 tests: 4 passed, 11 failed.

### Didn't pass or didn't run

- `chart-element/tests/accessibility.html`: **failed** (0/2 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a chart is a graphics-document named by its caption
  assert_equals: role expected &quot;graphics-document&quot; but got &quot;generic&quot;
  FAIL  series are graphics-objects, and drawn points are graphics-symbols named by series, name, and value
  assert_equals: series role expected &quot;graphics-object&quot; but got &quot;none&quot;</pre>

  </details>
- `chart-element/tests/dynamic.html`: **failed** (0/3 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  changing points redraws the chart
  assert_approx_equals: drawn to scale expected 51 +/- 1.5 but got 17
  FAIL  changing the chart&#39;s attributes redraws it
  assert_array_equals: pie expected property 1 to be 21.34375 but got 0 (expected array [21.34375, 21.34375] got [21.34375, 0])
  FAIL  when the focused point stops being drawn, focus moves to the point in its place
  assert_equals: focused expected Element node &lt;data id=&quot;p2&quot; value=&quot;2&quot;&gt;B&lt;/data&gt; but got Element node &lt;body&gt;</pre>

  </details>
- `chart-element/tests/hit-testing.html`: **failed** (1/4 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a pointer over a bar targets its data element, and elsewhere the chart
  assert_equals: above a bar expected Element node &lt;chart type=&quot;bar&quot; style=&quot;row-gap: 0; column-gap: 0&quot;&gt;
  FAIL  pie wedges start at the top and run clockwise, and each takes only the pointer inside its shape
  assert_equals: top left expected Element node &lt;data id=&quot;p2&quot; value=&quot;1&quot;&gt;B&lt;/data&gt; but got Element node &lt;data id=&quot;p1&quot; value=&quot;3&quot;&gt;A&lt;/data&gt;
  FAIL  a pointer over a series&#39; line targets the series element
  assert_equals: the line between markers expected Element node &lt;series id=&quot;s&quot;&gt;&lt;data id=&quot;m1&quot; value=&quot;1&quot;&gt;A&lt;/data&gt;&lt;data id=&quot;... but got Element node &lt;data id=&quot;m2&quot; value=&quot;3&quot;&gt;B&lt;/data&gt;</pre>

  </details>
- `chart-element/tests/keyboard.html`: **failed** (1/9 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a chart is one stop in the tab order
  assert_equals: Tab focuses the first drawn point expected &quot;a1&quot; but got &quot;after&quot;
  FAIL  arrow keys, Home, and End move between points
  assert_array_equals: ArrowRight: next category, then stop expected property 0 to be &quot;a2&quot; but got &quot;after&quot; (expected array [&quot;a2&quot;, &quot;a3&quot;, &quot;a3&quot;] got [&quot;after&quot;, &quot;after&quot;, &quot;after&quot;])
  FAIL  in a horizontal chart, ArrowDown and ArrowUp move between categories
  assert_array_equals: expected property 0 to be &quot;a2&quot; but got &quot;after&quot; (expected array [&quot;a2&quot;, &quot;c2&quot;, &quot;c1&quot;, &quot;b1&quot;] got [&quot;after&quot;, &quot;after&quot;, &quot;after&quot;, &quot;after&quot;])
  FAIL  in a pie chart, the arrow keys move through the drawn points in order
  assert_equals: first expected &quot;p1&quot; but got &quot;after&quot;
  FAIL  the first drawn point is the first one focused
  assert_equals: expected &quot;d&quot; but got &quot;after&quot;
  FAIL  focus returns to the active point
  assert_array_equals: leave expected property 0 to be &quot;after&quot; but got &quot;before&quot; (expected array [&quot;after&quot;] got [&quot;before&quot;])
  FAIL  keydown fires at the focused point, then focus moves to the next point
  assert_array_equals: lengths differ, expected array [&quot;keydown a1 ArrowRight&quot;, &quot;blur a1&quot;, &quot;focus a2&quot;] length 3, got [] length 0
  FAIL  canceling keydown stops the move
  assert_equals: expected &quot;a1&quot; but got &quot;after&quot;</pre>

  </details>
- `chart-element/tests/layout.html`: **failed** (1/15 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  bars sit side by side in each category, with lengths proportional to their values
  assert_approx_equals: series 2 follows series 1 expected 47.140625 +/- 1.5 but got 21.34375
  FAIL  row-gap separates categories, and column-gap separates series
  assert_approx_equals: column-gap between series expected 10 +/- 1.5 but got 25.796875
  FAIL  stacked bars start where the previous series ended
  assert_approx_equals: the second series starts where the first ended expected 21 +/- 1.5 but got 38
  FAIL  stacked positive and negative values stack away from zero in opposite directions
  assert_approx_equals: positive values stack up expected 21 +/- 1.5 but got 38
  FAIL  negative bars run from zero the other way
  assert_approx_equals: baseline expected 38 +/- 1.5 but got 21
  FAIL  horizontal bars grow along the inline axis
  assert_approx_equals: lengths are proportional expected 42.6875 +/- 1.5 but got 21.34375
  FAIL  categories are collected from each series in turn
  assert_approx_equals: A is the first category in both series expected 10.671875 +/- 1.5 but got 37.359375
  FAIL  points with missing values, and later points for the same category, are not drawn
  assert_false: missing values expected false got true
  FAIL  when a chart has series, points directly in it are not drawn
  assert_false: loose point expected false got true
  FAIL  a pie draws the first series&#39; positive values, each in the same square
  assert_false: not drawn expected false got true
  FAIL  line markers are centered on each category and value
  assert_array_equals: 0.5em markers expected property 0 to be 8 but got 10.671875 (expected array [8, 8] got [10.671875, 17])
  FAIL  area bands
  assert_approx_equals: stacked: from the series&#39; baseline expected 321 +/- 1.5 but got 338
  FAIL  the first caption is drawn at the top, the first legend at the bottom, and nothing else
  assert_approx_equals: the caption is at the top expected 20 +/- 1.5 but got 60
  FAIL  the chart layout ignores geometry properties on points
  assert_array_equals: a1 expected property 0 to be 21.34375 but got 1005 (expected array [21.34375, 17] got [1005, 11])</pre>

  </details>
- `wpt_internal/chart-element/dynamic.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] changing points redraws the chart
    assert_approx_equals: drawn to scale expected 54 +/- 1.5 but got 18
  [FAIL] changing the chart&#39;s attributes redraws it
    assert_array_equals: pie expected property 1 to be 21 but got 0 (expected array [21, 21] got [21, 0])
  [FAIL] when the focused point stops being drawn, focus moves to the point in its place
    assert_equals: focused expected Element node &lt;data id=&quot;p2&quot; value=&quot;2&quot;&gt;B&lt;/data&gt; but got Element node &lt;button id=&quot;before&quot;&gt;Before&lt;/button&gt;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/chart-element/layout.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] bars sit side by side in each category, with lengths proportional to their values
    assert_approx_equals: series 2 follows series 1 expected 46 +/- 1.5 but got 21
  [FAIL] row-gap separates categories, and column-gap separates series
    assert_approx_equals: column-gap between series expected 10 +/- 1.5 but got 25
  [FAIL] stacked bars start where the previous series ended
    assert_approx_equals: the second series starts where the first ended expected 1 +/- 1.5 but got 19
  [FAIL] stacked positive and negative values stack away from zero in opposite directions
    assert_approx_equals: positive values stack up expected 1 +/- 1.5 but got 19
  [FAIL] negative bars run from zero the other way
    assert_approx_equals: baseline expected 19 +/- 1.5 but got 1
  [FAIL] horizontal bars grow along the inline axis
    assert_approx_equals: lengths are proportional expected 42 +/- 1.5 but got 21
  [FAIL] categories are collected from each series in turn
    assert_approx_equals: A is the first category in both series expected 11 +/- 1.5 but got 38</pre>

  </details>
- `wpt_internal/chart-element/hit-testing.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a pointer over a bar targets its data element, and elsewhere the chart
    assert_equals: above a bar expected Element node &lt;chart type=&quot;bar&quot; style=&quot;row-gap: 0; column-gap: 0&quot;&gt;\n    ... but got Element node &lt;figcaption id=&quot;caption&quot;&gt;Revenue&lt;/figcaption&gt;
  [FAIL] pie wedges start at the top and run clockwise, and each takes only the pointer inside its shape
    assert_equals: top left expected Element node &lt;data id=&quot;p2&quot; value=&quot;1&quot;&gt;B&lt;/data&gt; but got Element node &lt;data id=&quot;p1&quot; value=&quot;3&quot;&gt;A&lt;/data&gt;
  [FAIL] a pointer over a series&#39; line targets the series element
    assert_equals: the line between markers expected Element node &lt;series id=&quot;s&quot;&gt;&lt;data id=&quot;m1&quot; value=&quot;1&quot;&gt;A&lt;/data&gt;&lt;data id=&quot;... but got Element node &lt;data id=&quot;m2&quot; value=&quot;3&quot;&gt;B&lt;/data&gt;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/chart-element/keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a chart is one stop in the tab order
    assert_equals: Tab focuses the first drawn point expected &quot;a1&quot; but got &quot;after&quot;
  [FAIL] arrow keys, Home, and End move between points
    assert_array_equals: ArrowRight: next category, then stop expected property 0 to be &quot;a2&quot; but got &quot;after&quot; (expected array [&quot;a2&quot;, &quot;a3&quot;, &quot;a3&quot;] got [&quot;after&quot;, &quot;after&quot;, &quot;after&quot;])
  [FAIL] in a horizontal chart, ArrowDown and ArrowUp move between categories
    assert_array_equals: expected property 0 to be &quot;a2&quot; but got &quot;after&quot; (expected array [&quot;a2&quot;, &quot;c2&quot;, &quot;c1&quot;, &quot;b1&quot;] got [&quot;after&quot;, &quot;after&quot;, &quot;after&quot;, &quot;after&quot;])
  [FAIL] in a pie chart, the arrow keys move through the drawn points in order
    assert_equals: first expected &quot;p1&quot; but got &quot;after&quot;
  [FAIL] the first drawn point is the first one focused
    assert_equals: expected &quot;d&quot; but got &quot;after&quot;
  [FAIL] focus returns to the active point
    assert_array_equals: leave expected property 0 to be &quot;after&quot; but got &quot;before&quot; (expected array [&quot;after&quot;] got [&quot;before&quot;])
  [FAIL] keydown fires at the focused point, then focus moves to the next point
    assert_array_equals: lengths differ, expected array [&quot;keydown a1 ArrowRight&quot;, &quot;blur a1&quot;, &quot;focus a2&quot;] length 3, got [] length 0</pre>

  </details>
- `wpt_internal/chart-element/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] chart styles apply only inside a chart
    assert_not_equals: series outside a chart only gets currentColor got disallowed value &quot;rgb(42, 120, 214)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/chart-element/accessibility.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a chart is a graphics-document named by its caption
    assert_equals: role expected &quot;graphics-document&quot; but got &quot;generic&quot;
  [FAIL] series are graphics-objects, and drawn points are graphics-symbols named by series, name, and value
    assert_equals: series role expected &quot;graphics-object&quot; but got &quot;none&quot;
  Harness: the test ran to completion.</pre>

  </details>

<details markdown="1"><summary>4 passed</summary>

- `chart-element/tests/interface.html` (22/22 subtests)
- `chart-element/tests/ua-styles.html` (7/7 subtests)
- `wpt_internal/chart-element/ua-styles.html`
- `wpt_internal/chart-element/interface.html`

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

- No new parsing of untrusted input in C++: the type attributes are matched by generated [ReflectOnly] bindings against fixed keywords.
- The three element classes hold no members and no raw pointers, run no script, add no IPC, and touch nothing cross-origin.
- Element creation goes through the generated factory, which falls back to HTMLUnknownElement when the feature is off.
- The style sheet rules are gated by @supports blink-feature(ChartElement).

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/chart-element/edge-cases.html`: 'chart styles apply only inside a chart' looks up the elements outside the chart with `:scope > div data` (and `axis`, `series`) instead of `div data`.
  - Why: Harness bug in the patch's own test: the fixture container is itself a div, so `div data` matched the chart's own point first and the test read the wrong element.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
