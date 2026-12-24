# Chart element: tests

Conformance tests for the [Chart element spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is
  manual, and what the spec leaves open.
- [baseline-passes.json](baseline-passes.json) is empty: no subtest passes in a browser without the feature. If one does, it is
  broken: `node tools/run-tests.mjs --baseline chart-element/`, in a stock Chrome, fails and names it.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only, with a PASS, FAIL, or NOT SUPPORTED check where script can see the behavior and a check by eye where it can't. Checks by eye are disabled where the feature isn't there. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how. Select a
test to read it.

`accessibility.html`, `dynamic.html`, `keyboard.html`, and `pointer.html` use [testdriver.js](https://web-platform-tests.org/writing-tests/testdriver.html) to send
trusted input or read the accessibility tree.

A browser picks its own axis range, ticks, and look of labels and legend entries, so the tests compare marks with each
other and not with fixed places. [resources/](https://github.com/arronei/HTML-Additions/tree/main/chart-element/tests/resources) has the helpers they share.

| Test | What it checks |
| --- | --- |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/chart-element/tests/accessibility.html) | A chart is a graphics-document named by its caption, or by `aria-label` or `aria-labelledby`. Series are graphics-objects, and drawn points are graphics-symbols named by their series, name, and value, joined with commas. The value is the number, not the attribute's text, and missing parts are left out. Points that aren't drawn aren't exposed. |
| [chart-areas.html](https://github.com/arronei/HTML-Additions/blob/main/chart-element/tests/chart-areas.html) | The chart's box and its parts: inner and outer display types, padding, the caption's and legend's own styles, children of the chart and of a series that aren't rendered, where the axis titles go, also in right-to-left text, the font of the labels, and that drawn parts are not elements. |
| [data-model.html](https://github.com/arronei/HTML-Additions/blob/main/chart-element/tests/data-model.html) | How values are parsed, how names are read and compared, which `data` elements are points, which are drawn, and the order of the categories. |
| [dynamic.html](https://github.com/arronei/HTML-Additions/blob/main/chart-element/tests/dynamic.html) | Changing points, their names, or the chart's attributes redraws the chart, and so do its caption, legend, axis titles, and series, a style from elsewhere, and a new size. When the focused point stops being drawn, focus moves to the drawn point in its place, or to the last one, and it is lost when there is none. |
| [hidden.html](https://github.com/arronei/HTML-Additions/blob/main/chart-element/tests/hidden.html) | A series or a point with `display: none` or the `hidden` attribute is left out of the marks, the categories, the stacks, the value axis, the legend, the tab order, and the accessibility tree. |
| [hit-testing.html](https://github.com/arronei/HTML-Additions/blob/main/chart-element/tests/hit-testing.html) | The pointer targets a bar's or wedge's `<data>` element only inside its shape, a series' line targets the `<series>` element, area bands target their point, and anywhere else targets the chart or its caption. Markers respond in their shape only, and where two overlap the later one does. Wedges run clockwise from the top in every writing mode. |
| [interface.html](https://github.com/arronei/HTML-Additions/blob/main/chart-element/tests/interface.html) | `<chart>`, `<series>`, and `<axis>` elements have their interfaces as soon as they're parsed, can't be constructed directly, have the IDL's members, and reflect `type`, `stacked`, `horizontal`, and `name`. They need no parser changes, and work as customized built-in elements. |
| [keyboard.html](https://github.com/arronei/HTML-Additions/blob/main/chart-element/tests/keyboard.html) | A chart is one tab stop. The arrow keys, Home, and End move between drawn points in bar, horizontal, and pie charts, skipping missing ones. Focus returns to the active point, and canceling `keydown` stops a move, wherever a listener cancels it. Each chart has its own active point, which `focus()` changes too. In right-to-left text ArrowLeft and ArrowRight change places, and with a modifier key held nothing moves. |
| [layout.html](https://github.com/arronei/HTML-Additions/blob/main/chart-element/tests/layout.html) | Bars, stacked and negative bars, horizontal bars, pie wedges, line markers, and area bands are placed and sized as the spec's layout says, with `row-gap` and `column-gap`, category order, undrawn points, and the caption and legend. |
| [legend.html](https://github.com/arronei/HTML-Additions/blob/main/chart-element/tests/legend.html) | Which series and points have an entry, the row at the bottom that wraps, and each `caption-side`, also in right-to-left text. |
| [marks.html](https://github.com/arronei/HTML-Additions/blob/main/chart-element/tests/marks.html) | The geometry of each chart type in detail: the gaps and their percentages, stacks, the axis range, marker sizes, area bands, the pie's place, right-to-left text, and the properties and attributes that a chart ignores. |
| [point-text.html](https://github.com/arronei/HTML-Additions/blob/main/chart-element/tests/point-text.html) | Contents that an author makes visible: centered in a bar, two thirds of the way out in a wedge and clipped to it, and just above a line or area point, however tall they are. |
| [pointer.html](https://github.com/arronei/HTML-Additions/blob/main/chart-element/tests/pointer.html) | Real pointer events, `:hover`, and clicks on marks, which focus them, and the tint of an area band. |
| [ua-styles.html](https://github.com/arronei/HTML-Additions/blob/main/chart-element/tests/ua-styles.html) | The user agent style sheet: the chart's size and gaps, square pies, the caption, legend, and axis title styles, the color palette in light and dark, `stroke` and `fill`, hidden point text, and author styles overriding it, and no styles outside a chart. |
| [reftests/](https://github.com/arronei/HTML-Additions/tree/main/chart-element/tests/reftests) | How it looks. Lines, regions, and marks painted with each property, seen through small windows. Gridlines below the series, and labels in the chart's color. Charts that must look the same: written or changed by script, with and without content and attributes that are ignored, with the fallback styles. Legends whose entries are in the order of the series or points. And charts that must not: with other categories, values, names, and colors. |

## Manual tests

Some requirements have no web-exposed API. These pages are in WPT's manual test format: open them in the browser and follow
their steps. Each one checks first that the browser has the feature, and fails at once, with its buttons disabled, if not.

| Test | What it checks |
| --- | --- |
| [manual/drawing-manual.html](https://github.com/arronei/HTML-Additions/blob/main/chart-element/tests/manual/drawing-manual.html) | What the browser draws around the marks: axes, tick labels, axis titles, lines, regions, and legend entries, and the dark palette. |
| [manual/tooltip-manual.html](https://github.com/arronei/HTML-Additions/blob/main/chart-element/tests/manual/tooltip-manual.html) | No tooltip of the browser's own, and the `title` of a point, a series, and a chart. |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/chart-element/tests/manual/assistive-technology-manual.html) | The role description "chart", and how a screen reader reads the chart and its points. |

## With the polyfill

33 of the 245 subtests are expected failures: 26 are a **polyfill gap** (pointer events on lines, a side legend, the time and way elements are upgraded, focus on
a removed or hidden point) and 7 a **polyfill bug**. None is a **limit of script**. [REQUIREMENTS.md](REQUIREMENTS.md#polyfill-results) lists
each one with its label, and the [polyfill README](../polyfill/README.md#where-the-polyfill-differs-from-the-spec) says how the polyfill differs.
