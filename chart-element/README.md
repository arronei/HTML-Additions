# The `<chart>` element

**Stage 0: Proposal.** [What the stages mean](../process/)

The `<chart>` element draws a pie, line, bar, or area chart from the `<data>` elements inside it. Each `<data>`
element is a point: its text is the name and its `value` attribute is the number.

```html
<chart type="bar">
  <figcaption>Revenue by quarter</figcaption>
  <axis type="category">Quarter</axis>
  <axis type="value">Revenue ($M)</axis>
  <series name="2025">
    <data value="10">Q1</data>
    <data value="14">Q2</data>
  </series>
  <series name="2026">
    <data value="12">Q1</data>
    <data value="18">Q2</data>
  </series>
  <legend></legend>
</chart>
```

- A `<series>` element groups points. `<data>` elements placed directly in `<chart>` form one series.
- `<figcaption>` is the title, `<legend>` draws the key, and `<axis type="category|value">` names an axis.
- Each `<data>` element's box is its mark: a bar, a pie wedge, a line marker, or a band in an area chart.
  Authors style marks with CSS, and `:hover`, `:focus-visible`, and `click` work on them.
- The user agent sets the position and size of each mark, and authors can't change them. `gap` sets the space between bars.
- A point's text is hidden in the mark by default. `content-visibility: visible` shows it.
- The chart is one tab stop, and the arrow keys move between points.
- A missing value (`value=""`) leaves a gap. A pie chart draws only its first series.
- `caption-side` on the legend moves it: `bottom` (the default), `top`, `inline-start`, or `inline-end`.
- The default colors have a light and a dark set, chosen by `color-scheme`.
- In an area chart that isn't stacked, the pointer targets the series whose value is nearest to it.
- The browser draws no tooltip. A `title` attribute on a point or a series gives it one.
- Browsers without support show the text of the points. Authors should add the spec's three fallback rules, which also
  show each value.
- Kept for later, in the spec's "For later" section: `min` and `max` on the value axis, number formatting, numeric and
  date positions, and selectors for axes, ticks, and legend swatches.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. Its [images/](spec/images/) are screenshots of the polyfill demo. |
| [polyfill/](polyfill/) | A working JavaScript implementation, a live demo, tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format. See [Tests](../#tests). |

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
