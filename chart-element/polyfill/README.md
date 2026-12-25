# `<chart>` element polyfill

A working JavaScript implementation of [the Chart Element](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [chart-element.js](chart-element.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `<chart>` natively. |
| [demo.html](demo.html) | The polyfill demo: the spec's examples, running live, plus controls to change a chart's type and add points. The images in the spec are screenshots of this page. To check a browser's own implementation, use the [native demo (no polyfill)](../demo/). |
| [test.html](test.html) | Self-checking tests for the normative behavior. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="chart-element.js"></script>

<chart type="pie">
  <figcaption>Fruit sold</figcaption>
  <data value="42">Apples</data>
  <data value="30">Oranges</data>
  <data value="28">Pears</data>
  <legend></legend>
</chart>
```

The script watches the document, so charts added later, and changes to existing ones, redraw without any setup.

## Run the tests

Open `test.html` in a browser, or run it headless:

```sh
chrome --headless=new --virtual-time-budget=15000 --dump-dom chart-element/polyfill/test.html | grep -E "PASS|FAIL"
```

All 15 tests pass in Chrome. Without the script tag, all 15 fail.

With the polyfill, 213 of the 246 [conformance subtests](../tests/) pass, and 33 are expected failures
(`node tools/run-tests.mjs --polyfill chart-element`). The numbers are the differences below that explain them, and
[REQUIREMENTS.md](../tests/REQUIREMENTS.md#polyfill-results) names the subtests.

- **Limit of script**: none.
- **Polyfill gap** (26), which a script could do: lines and regions as pointer targets, 4 in `hit-testing.html` (3); upgrading, 5 in
  `interface.html` (7); the side legend and the logical names of the other sides, 1 in `layout.html` and 6 in `legend.html` (11); text that isn't in an
  element, 1 in `legend.html` and 2 in `chart-areas.html` (4); the elements it adds, 1 in `chart-areas.html` (2); a style from elsewhere, 1 in `dynamic.html`
  (8); focus, 2 in `dynamic.html` and 1 in `hidden.html` (13); canceled keys, 1 in `keyboard.html` (10); a series with no name, 1 in
  `accessibility.html` (15).
- **Polyfill bug** (7), where it does something wrong (14): 1 each in `chart-areas.html`, `data-model.html`, `interface.html`, `keyboard.html`, and
  `ua-styles.html`, and 2 in `marks.html`.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.4 Using `data`, `figcaption`, and `legend` in a chart; 3.1–3.4 The chart's data | `readChart`, `pointName`, `pointValue` |
| 4.1 Chart layout | `render` |
| 4.2.1 Bar charts, 4.2.2 Line charts, 4.2.3 Area charts | `renderCartesian` |
| 4.2.4 Pie charts | `renderPie` |
| 4.3 Painting series | `paintPath` |
| 4.5 Point text | `anchorPadding`, and the `justify-content` values in `renderCartesian` |
| 4.6 The legend | The legend block in `render` |
| 4.7 User agent style sheet | The `@layer chart-polyfill` style sheet |
| 5.1 Keyboard | `updateFocus`, `onKeyDown` |
| 5.3 Dynamic changes | `invalidate`, `flush`, and the `MutationObserver` and `ResizeObserver` |
| 6 The DOM interface | `upgrade` |
| 8 Accessibility considerations | The `role` and `aria-*` attributes set in `render` |

## Where the polyfill differs from the spec

1. **Geometry.** The spec's layout ignores properties like `width` and `position` on points. The polyfill positions
   points with `!important` inline styles, which only an author's own `!important` inline style can override.
2. **Generated content.** Axes, tick labels, and lines are drawn in an `aria-hidden` element at the start of the chart,
   and legend entries are `<span>` elements in the `<legend>`. Selectors such as `chart > :first-child` see them.
3. **Series hit testing.** Lines and filled areas don't receive pointer events. The pointer reaches the chart instead
   of the `<series>` element.
4. **Legend text.** The spec doesn't render a legend's own children. The polyfill hides its child elements, but text
   directly inside `<legend>` still shows, and so does text directly inside `<chart>` or `<series>`.
5. **The user agent style sheet.** It is a cascade layer at the start of `<head>`, so any unlayered author style
   overrides it, as it would a real one. Styles in an author's own layers compete with it by layer order.
6. **Line labels.** Visible line marker contents are pushed above the marker with a `::before` spacer, so a line
   chart's points can't use `::before` for their own content.
7. **Upgrading.** `chart`, `series`, and `axis` start as `HTMLUnknownElement`s and take their interface's prototype.
   Ones created with `document.createElement()` are upgraded at once. Parsed or cloned
   ones are upgraded when their chart next renders, which is a microtask after they're inserted. A `series` or `axis`
   that isn't a child of a chart is only upgraded if it was created by script. `customElements.define()` can't extend them,
   and their setters run no custom element reactions.
8. **Redrawing.** Charts redraw when their own content or attributes change, or they resize. Style changes elsewhere,
   such as a class on `<body>` that changes a series' color, don't redraw a chart until something else does.
9. **Focus.** Keyboard focus uses `tabindex` on points, so the polyfill sets `tabindex` itself, and a point's own
   `tabindex` attribute is ignored.
10. **Canceling keys.** The polyfill handles the arrow keys, Home, and End in a `keydown` listener on the chart. Canceling
    the event at the point, or at an element between the point and the chart, stops the move. Canceling it in a
    listener on the document or window doesn't.
11. **A legend at the side.** Browsers only parse `caption-side: top` and `bottom`. For a side legend, set
    `--caption-side: inline-start` or `inline-end` on the `<legend>`; the polyfill reads that custom property first.
    `caption-side: block-start` and `block-end` aren't parsed either, so write `top` and `bottom`. The polyfill
    also adds `data-chart-polyfill-side` to the legend. Like other style changes, a changed `caption-side` only shows at
    the next redraw.
12. **The dark palette** uses `light-dark()`, so it needs a browser that supports it.
13. **Focus when points change.** When the focused point is removed from the document or gets a `hidden` attribute, the browser drops focus before the polyfill
    can see it, where the spec moves it to the point in its place. It does move for a point that stops being drawn in another way. Each redraw takes `tabindex` off the points and puts it back, so a focused
    point gets an extra `blur` and `focus` event.
14. **Known bugs.** A chart that is a child of a chart is drawn. A value with an exponent right after its decimal point, such as `5.e1`, is
    read without the exponent. The interfaces' attributes aren't enumerable. A `keydown` event that script dispatches moves focus. An author's
    `padding` on a line marker is overwritten. The padding that places an area point's label makes a very small band taller. The
    style sheet has no `@namespace`, so it also styles elements named `chart` that aren't HTML elements.
15. **Series with no name.** The spec gives them no accessible name. The browser makes one from the names of their points, as it does for any
    element with the `graphics-object` role. `aria-label=""` doesn't stop it.

## Notes for browser engines

- **Layout.** The chart is a formatting context with fixed children: caption, legend, axis titles, and marks. The
  marks are absolutely positioned boxes whose used position and size come from the chart, like grid items with
  their geometry properties ignored.
- **Pie wedges.** Apply the wedge as a used `clip-path`, so painting, contents, and hit testing all follow the shape.
- **Series.** A `<series>` element's line and fill are painted like an SVG path, using its computed `stroke` and `fill`
  properties, below the marks.
- **Point text.** Give points `content-visibility: hidden` in the UA sheet, but take their accessible names from the
  DOM text, not from the rendered text.
