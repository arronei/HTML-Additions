# Try The `<chart>` element in Chromium

This folder holds a Chromium patch that implements [The `<chart>` element](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`chart-element.patch`](chart-element.patch) · <a href="chart-element.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=chart-element), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | **Builds; not tested yet.** It applied and built with every other patch on the revision above. Test results show here as they come in. |
| Runtime flag | `ChartElement` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 32/62 proposal tests; web_tests: 2 tests ran as expected, 6 didn't: New failures: wpt_internal/chart-element/dynamic.html, wpt_internal/chart-element/layout.html, wpt_internal/chart-element/hit-testing.html, wpt_internal/chart-element/keyboard.html, wpt_internal/chart-element/edge-cases.html, wpt_internal/chart-element/accessibility.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: No new parsing of untrusted input in C++: the type attributes are matched by generated [ReflectOnly] bindings against fixed keywords. The three element classes hold no members and no raw pointers, run no script, add no IPC, and touch nothing cross-origin. Element creation goes through the generated factory, which falls back to HTMLUnknownElement when the feature is off. The style sheet rules are gated by @supports blink-feature(ChartElement). | [Details](RESULTS.md#security-review) |

## What the patch implements

A first patch for the chart element. It adds the <chart>, <series>, and <axis> HTML elements behind the ChartElement runtime feature (implied by HTMLAdditions): with the feature on, the parser and createElement make HTMLChartElement, HTMLSeriesElement, and HTMLAxisElement objects (HTMLUnknownElement with it off), and the interfaces are exposed on Window and can't be constructed directly. chart.type reflects the type attribute limited to pie, line, bar, and area (missing and invalid default bar), axis.type is limited to category and value (default category), and chart.stacked, chart.horizontal, and series.name reflect their attributes. The spec's user agent style sheet is added to html.css inside @supports blink-feature(ChartElement): the chart's block size and gaps, square pie charts, caption, legend, and axis title styles, the eight-color palette for series and pie points, stroke and fill for lines and areas, hidden point text, mark backgrounds, line markers, and focus rings. The chart layout itself is not implemented yet, so the chart renders as a block containing its children's text.

### Not implemented yet

- Chart layout: the plot area, axes, tick labels, category bands, bar, line, area, and pie marks (positions and sizes of `<data>` boxes), `row-gap`/`column-gap` handling, `stacked` and `horizontal` layout, and hiding children other than the caption, legend, and axis titles. Most of `layout.html` and part of `ua-styles.html` (the line marker's used width and height) fail until then.
- Painting series lines and filled areas with `stroke`/`fill`, pie wedge clipping, label anchors for visible point text, and the legend's entries.
- Hit testing of marks, series lines, and areas (`hit-testing.html`).
- Keyboard: the chart as one tab stop, the active point, and arrow/Home/End navigation (`keyboard.html`), and moving focus when the focused point stops being drawn (`dynamic.html`).
- Accessibility mappings: graphics-document, graphics-object, and graphics-symbol roles and the combined accessible names (`accessibility.html`).
- The series list, categories, point values, and drawn-point model are not computed anywhere yet.
- Not verified by a build: the new elements are added to the exhaustive `ElementType` switch in `style_adjuster.cc`; no other exhaustive switch over `ElementType` or `HTMLTag` was found. `webexposed/` interface listing baselines aren't updated for the three new interfaces.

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
git fetch origin 1e0e8cc03e61c0029281d3878fa1d25c2400d044
git checkout -b incubator/chart-element 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/chart-element.patch
```

[`apply-patches.py`](../../tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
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
- `third_party/blink/renderer/core/css/resolver/style_adjuster.cc`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_axis_element.cc`
- `third_party/blink/renderer/core/html/html_axis_element.h`
- `third_party/blink/renderer/core/html/html_axis_element.idl`
- `third_party/blink/renderer/core/html/html_chart_element.cc`
- `third_party/blink/renderer/core/html/html_chart_element.h`
- `third_party/blink/renderer/core/html/html_chart_element.idl`
- `third_party/blink/renderer/core/html/html_series_element.cc`
- `third_party/blink/renderer/core/html/html_series_element.h`
- `third_party/blink/renderer/core/html/html_series_element.idl`
- `third_party/blink/renderer/core/html/html_tag_names.json5`
- `third_party/blink/renderer/core/html/keywords.json5`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/chart-element/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/dynamic.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/hit-testing.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/interface.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/keyboard.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/layout.html`
- `third_party/blink/web_tests/wpt_internal/chart-element/resources/fixture.js`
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

Fixed two of the patch's own edge-case tests (no code change). The spec changes since the first patch are open issues only (forced colors, values only in attributes, arrow keys with screen readers, printing).

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "chart-element patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
