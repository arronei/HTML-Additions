# Chart element: tests

Conformance tests for the [Chart element spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it.

`accessibility.html`, `dynamic.html`, and `keyboard.html` use [testdriver.js](https://web-platform-tests.org/writing-tests/testdriver.html) to send
trusted input or read the accessibility tree.

`resources/` has helpers and data that the tests share.

| Test | What it checks |
| --- | --- |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/chart-element/tests/accessibility.html) | A chart is a graphics-document named by its caption, or by `aria-label`. Series are graphics-objects, and drawn points are graphics-symbols named by their series, name, and value. |
| [dynamic.html](https://github.com/arronei/HTML-Additions/blob/main/chart-element/tests/dynamic.html) | Changing points, their names, or the chart's attributes redraws the chart. When the focused point stops being drawn, focus moves to the drawn point in its place, or to the last one. |
| [hit-testing.html](https://github.com/arronei/HTML-Additions/blob/main/chart-element/tests/hit-testing.html) | The pointer targets a bar's or wedge's `<data>` element only inside its shape, a series' line targets the `<series>` element, area bands target their point, and anywhere else targets the chart or its caption. |
| [interface.html](https://github.com/arronei/HTML-Additions/blob/main/chart-element/tests/interface.html) | `<chart>`, `<series>`, and `<axis>` elements have their interfaces as soon as they're parsed, can't be constructed directly, and reflect `type`, `stacked`, `horizontal`, and `name`. |
| [keyboard.html](https://github.com/arronei/HTML-Additions/blob/main/chart-element/tests/keyboard.html) | A chart is one tab stop. The arrow keys, Home, and End move between drawn points in bar, horizontal, and pie charts, skipping missing ones. Focus returns to the active point, and canceling `keydown` stops a move. |
| [layout.html](https://github.com/arronei/HTML-Additions/blob/main/chart-element/tests/layout.html) | Bars, stacked and negative bars, horizontal bars, pie wedges, line markers, and area bands are placed and sized as the spec's layout says, with `row-gap` and `column-gap`, category order, undrawn points, and the caption and legend. |
| [ua-styles.html](https://github.com/arronei/HTML-Additions/blob/main/chart-element/tests/ua-styles.html) | The user agent style sheet: the chart's size and gaps, square pies, the caption, legend, and axis title styles, the color palette, `stroke` and `fill`, hidden point text, and author styles overriding it. |
