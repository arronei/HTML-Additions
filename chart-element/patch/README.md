# Try The `<chart>` element in Chromium

This folder holds a Chromium patch that implements [The `<chart>` element](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`chart-element.patch`](chart-element.patch) · <a href="chart-element.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=chart-element), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | **Latest run 2026-12-25 on Chromium 82d80ef58c:** didn't pass memory; see the results page. |
| Runtime flag | `ChartElement` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Pending: Couldn't run: no test results | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 301 tests ran as expected, 23 didn't: New failures: wpt_internal/chart-element/point-text.html, wpt_internal/chart-element/reftests/legend-pie.html, wpt_internal/chart-element/reftests/legend-swatches.html, wpt_internal/chart-element/reftests/legend-order.html, wpt_internal/chart-element/reftests/ignored-attributes.html, wpt_internal/chart-element/reftests/dynamic.html, wpt_internal/chart-element/reftests/labels-color.html, wpt_internal/chart-element/reftests/hidden.html, wpt_internal/chart-element/reftests/ignored-content.html, wpt_internal/chart-element/reftests/fallback-styles.html, wpt_internal/chart-element/reftests/legend-pie-swatches.html, wpt_internal/chart-element/reftests/legend-names.html, wpt_internal/chart-element/layout.html, wpt_internal/chart-element/hit-testing.html, wpt_internal/chart-element/accessibility.html, wpt_internal/chart-element/chart-areas.html, wpt_internal/chart-element/legend.html, wpt_internal/chart-element/marks.html, wpt_internal/chart-element/ua-styles.html, wpt_internal/chart-element/keyboard.html, wpt_internal/chart-element/hidden.html, wpt_internal/chart-element/edge-cases.html, wpt_internal/chart-element/dynamic.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: All 290 tests ran as expected. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `<chart>`, `<series>` and `<axis>` elements, level 1 of the proposal, behind the `ChartElement` runtime feature (implied by HTMLAdditions). It covers their interfaces and reflected attributes, and the spec's rendering, interaction and accessibility.

**Data**

- `HTMLChartElement` computes the chart's data from the DOM and computed styles: its caption, legend, axis titles, series list, categories and drawn points.
- The series list has the implied series, and a pie's first series only.
- Series and points that are `display: none` are left out.

**Layout**

- A new `LayoutChart` box and `ChartLayoutAlgorithm` lay out the caption, the legend, the axis titles and a mark for each drawn point. Other children get no box.
- The legend goes at the side its `caption-side` names, with the new logical values `block-start`, `block-end`, `inline-start` and `inline-end`.
- Bars use `row-gap` and `column-gap`, with positive and negative stacks and horizontal bars.
- Line markers are sized by the point's own `inline-size` and `block-size`.
- Area bands are stacked with one running stack, or share the plot area by nearest value.
- Pie wedges go clockwise from the top and are clipped by `ClipPathClipper`.

**Painting and hit testing**

- `ChartPainter` paints the gridlines, the axes, and each series' region and line (SVG stroke and fill properties) below the marks. Tick labels, category labels and legend entries go above them.
- Hit testing gives a series' line or region to the series.
- Visible point text is placed at its label anchor.

**Keyboard and focus**

- The chart is one tab stop. Drawn points are focusable, and a click or `focus()` sets the active point.
- The arrow keys, Home and End move by category and series. They are swapped for horizontal bars and right-to-left text, and ignored with a modifier.
- Focus follows the active point when it stops being drawn.

**Accessibility**

- Charts, series and drawn points are `graphics-document`, `graphics-object` and `graphics-symbol`, named by the caption, the `name` attribute, and "series, name, value".

**Default styles**

- The user agent style sheet matches the spec, with the dark palette, `caption-side: bottom` on the legend, and the right-to-left transform origin for horizontal bars.

### Not implemented yet

- Not built: the code was checked against the worktree's headers but never compiled.
- A chart whose block-size is auto gets a plot area 150px tall, and a chart that shrinks to fit is 300px wide, like a replaced element, whatever its parts' sizes.
- The value axis has about five ticks at 1, 2, 2.5, or 5 times a power of ten, whatever the plot's size; labels that don't fit overlap.
- Axis and legend labels are always drawn horizontally, also in vertical writing modes. A point with a writing mode of its own gets its label anchor in the chart's writing mode.
- Visible point text with out-of-flow descendants that the mark doesn't contain stays where the flex layout puts it.
- A line's hit area is its stroke-width, without its dashes. A series' line and region are drawn and hit only when its stroke or fill is a color.
- `display: contents` on a chart computes to `none` (the spec doesn't say). An inline-level chart has no baseline, so it sits on its bottom margin edge.
- A chart doesn't fragment across columns or pages (it is monolithic), and a chart that is a scroll container paints its gridlines and series in its border box.
- Table captions with caption-side: inline-start or inline-end are placed at the top.
- Every DOM change in a document with a chart walks up from the changed node to find the chart. A per-node flag would avoid it.
- `webexposed/` interface listing baselines aren't updated for the three new interfaces.

## Before you start

You need a Chromium checkout that builds. Follow Chromium's
[Get the code](https://www.chromium.org/developers/how-tos/get-the-code/) guide for your platform. A first build
takes hours and needs about 100 GB of disk. These GN args keep the build smaller and faster:

```
is_debug = false
dcheck_always_on = true
is_component_build = true
symbol_level = 1
blink_symbol_level = 0
v8_symbol_level = 0
```

## Apply the patch

In your Chromium `src` folder, start a branch at the revision the patch was made against, then apply it with `git am`,
which keeps the patch's commit message and author:

```sh
git fetch origin 82d80ef58c5649e3c0adce480df0e1e476d55c7e
git checkout -b incubator/chart-element 82d80ef58c5649e3c0adce480df0e1e476d55c7e
gclient sync
python3 path/to/apply-patches.py path/to/chart-element.patch
```

[`apply-patches.py`](https://github.com/arronei/project-incubator/blob/main/tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
with other HTML Additions patches made on the same day: list them all in one command, or run it again for each. Every patch
carries the same **Enable HTML Additions** switch for `chrome://flags`, and where two patches add entries to the same spot in
one of Chromium's lists, the script keeps both. It stops only on a conflict that needs a person.

The patch may also apply to a newer Chromium. If the script stops on a conflict, run `git am --abort` and use the
revision above.

The patch changes these files:

- `chrome/browser/about_flags.cc`
- `chrome/browser/flag-metadata.json`
- `chrome/browser/flag_descriptions.h`
- `third_party/blink/renderer/bindings/generated_in_core.gni`
- `third_party/blink/renderer/bindings/idl_in_core.gni`
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/resolver/style_adjuster.cc`
- `third_party/blink/renderer/core/css/style_engine.cc`
- `third_party/blink/renderer/core/dom/container_node.cc`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/forms/html_legend_element.cc`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_axis_element.cc`
- `third_party/blink/renderer/core/html/html_axis_element.h`
- `third_party/blink/renderer/core/html/html_axis_element.idl`
- `third_party/blink/renderer/core/html/html_chart_element.cc`
- `third_party/blink/renderer/core/html/html_chart_element.h`
- `third_party/blink/renderer/core/html/html_chart_element.idl`
- `third_party/blink/renderer/core/html/html_data_element.cc`
- `third_party/blink/renderer/core/html/html_data_element.h`
- `third_party/blink/renderer/core/html/html_series_element.cc`
- `third_party/blink/renderer/core/html/html_series_element.h`
- `third_party/blink/renderer/core/html/html_series_element.idl`
- `third_party/blink/renderer/core/html/html_tag_names.json5`
- `third_party/blink/renderer/core/html/keywords.json5`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/layout/block_node.cc`
- `third_party/blink/renderer/core/layout/build.gni`
- `third_party/blink/renderer/core/layout/chart_layout_algorithm.cc`
- `third_party/blink/renderer/core/layout/chart_layout_algorithm.h`
- `third_party/blink/renderer/core/layout/flex/flex_layout_algorithm.cc`
- `third_party/blink/renderer/core/layout/layout_box.cc`
- `third_party/blink/renderer/core/layout/layout_chart.cc`
- `third_party/blink/renderer/core/layout/layout_chart.h`
- `third_party/blink/renderer/core/layout/layout_object.h`
- `third_party/blink/renderer/core/layout/table/table_child_iterator.cc`
- `third_party/blink/renderer/core/layout/table/table_layout_algorithm.cc`
- `third_party/blink/renderer/core/paint/box_fragment_painter.cc`
- `third_party/blink/renderer/core/paint/build.gni`
- `third_party/blink/renderer/core/paint/chart_painter.cc`
- `third_party/blink/renderer/core/paint/chart_painter.h`
- `third_party/blink/renderer/core/paint/clip_path_clipper.cc`
- `third_party/blink/renderer/core/style/computed_style.h`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/modules/accessibility/ax_object.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/chart-element/README.md`
- `third_party/blink/web_tests/wpt_internal/chart-element/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/chart-element/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/chart-element/chart-areas.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/data-model.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/dynamic.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/hidden.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/hit-testing.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/interface.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/keyboard.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/layout.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/legend.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/manual/drawing-manual.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/manual/tooltip-manual.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/marks.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/point-text.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/pointer.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/category-labels-ref.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/category-labels.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/dynamic-ref.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/dynamic.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/fallback-styles-ref.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/fallback-styles.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/hidden-ref.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/hidden.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/ignored-attributes-ref.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/ignored-attributes.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/ignored-content-ref.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/ignored-content.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/implied-series-ref.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/implied-series.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/labels-color-ref.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/labels-color.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/legend-names-ref.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/legend-names.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/legend-order-ref.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/legend-order.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/legend-pie-ref.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/legend-pie-swatches-ref.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/legend-pie-swatches.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/legend-pie.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/legend-swatches-ref.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/legend-swatches.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/painting-areas-ref.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/painting-areas.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/painting-gridlines-ref.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/painting-gridlines.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/painting-line-joins-ref.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/painting-line-joins.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/painting-lines-ref.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/painting-lines.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/painting-marks-ref.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/painting-marks.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/value-labels-ref.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/reftests/value-labels.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/resources/fixture.js`
- `third_party/blink/web_tests/wpt_internal/chart-element/resources/manual.js`
- `third_party/blink/web_tests/wpt_internal/chart-element/resources/peek.css`
- `third_party/blink/web_tests/wpt_internal/chart-element/resources/reftest.js`
- `third_party/blink/web_tests/wpt_internal/chart-element/ua-styles.html`
- `tools/metrics/histograms/enums.xml`

## Build

```sh
autoninja -C out/Default chrome
```

To run the tests with Chromium's own runner, also build `blink_tests`.

## Turn on the feature

The feature is off until you turn it on. In your build of Chrome, open `chrome://flags`, search for
**Enable HTML Additions**, set it to Enabled, and restart. That one switch turns on every HTML Additions proposal whose patch
you applied.

To turn on only this proposal, or in `content_shell`, which has no flags page, use its Blink feature from the command
line:

```sh
out/Default/chrome --enable-blink-features=ChartElement
```

On Windows the browser is `out\Default\chrome.exe`, and on macOS it is
`out/Default/Chromium.app/Contents/MacOS/Chromium`.

## Try it

- [Demo](../polyfill/demo.html?polyfill=off): open it in your build with the flag on. This link turns the polyfill off,
  so what you see comes from the patch, and the badge in the corner says whether your build implements the feature.
- [Spec](../spec/): what the feature should do.
- [Polyfill](../polyfill/): compare your build against it in another browser.

## Run the tests

Run the proposal's [tests](../tests/) against your build:

```sh
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=ChartElement node tools/run-tests.mjs chart-element
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/chart-element/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=ChartElement wpt_internal/chart-element
```

## Changes since the last patch

Brought the patch up to the reviewed level 1 spec.

**What changed**

- Brought the patch up to the reviewed level 1 spec: the data model, the chart layout of every chart type, series painting, pie wedge clipping, hit testing, point text anchors, the legend, keyboard navigation and the active point, focus moves on dynamic changes, and the accessibility roles and names.
- Hidden series and points are left out of layout, painting, scales, accessibility, and keys.
- Added the logical caption-side values (table captions map them to top or bottom).
- The user agent style sheet gets the dark palette, `caption-side: bottom`, and the right-to-left horizontal bar rule, and its spec links now include /spec/.

**Tests**

- Resynced `wpt_internal/chart-element` from the proposal's tests, including reftests, manual tests, and resources, and added edge cases for table captions, empty pies, negative bars, vertical writing modes, out-of-flow and display: contents parts, value changes, and removing a chart that has focus.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "chart-element patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [The `<chart>` element](https://github.com/arronei/HTML-Additions/tree/main/chart-element) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
