# Try Line numbers and marked lines in Chromium

This folder holds a Chromium patch that implements [Line numbers and marked lines](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`line-numbers.patch`](line-numbers.patch) · <a href="line-numbers.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=line-numbers), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | Verified 2026-12-30: it applied, built, and passed 148 of 148 tests |
| Runtime flag | `LineNumbers` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 148/148 proposal tests; web_tests: All 48 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 2358 tests ran as expected (2198 passed, 160 didn't), 82 didn't: 66 of them also fail without the feature. New failures: external/wpt/css/css-pseudo/marker-text-combine-upright-dynamic.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 2310 tests ran as expected (2150 passed, 160 didn't), 82 didn't: 66 of them also fail without the feature. 1 is flaky in Chromium with or without the patch. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds line numbers and marked lines to `pre` and `code`, with links to lines (`#id:L3`, `#id:L2-L4`).

**API**

- The attributes are `linenumbers`, `linestart` and `marklines`, with the `lineNumbers`, `lineStart` and `markLines` IDL attributes.
- The pseudo-elements are `::line-number`, `::marked-line` and `::marked-line(<ident>)`.

**Pseudo-elements**

- They are internal pseudo ids styled like scrollbar parts.
- `::line-number` goes through the element's pseudo style cache.
- A mark goes through a style request whose identifier list is the line's kinds, cached under the kinds joined by spaces. So all the kinds' rules cascade into one box.

**Layout**

- A `pre` or `code` that shows line numbers, and has no ancestor line container that does, gets a gutter added to its inline-start padding in `CalculateInitialFragmentGeometry`.
- The gutter is as wide as the wider of its first and last number plus the `::line-number` padding and border. It takes room from the content box and adds to intrinsic sizes.
- The text of a marked line inherits from its mark, as it does from `::first-line`. The inline items of a text node are split at the ends of a marked line, and those on it have a flag and a style of their own.

**Painting**

- `BoxFragmentPainter` paints the marks behind the children and the numbers in the foreground.
- It works from the element's line boxes, where a line box after a forced break starts a new source line.
- In an element that is not a block container, a mark is painted behind each piece of the line's text.
- When the element scrolls sideways, a clip node ends the text at the gutter, and the numbers and marks are painted at an offset that keeps them in place.

**Links to lines**

- A line fragment is parsed when no element has the whole fragment as its ID.
- The document's line target is a supplement. The line container becomes `:target`, and the first target line is scrolled into view.

**Default styles**

- The UA rules from `#default-style-sheet` are in `html.css`, behind `@supports blink-feature(LineNumbers) or blink-feature(HTMLAdditions)`.

### Not implemented yet

- In an element that scrolls sideways, the numbers and marks are painted again after each scroll. While a scroll runs on the compositor, they can be a frame behind the text.
- On the first line, the text takes a `::first-line` style instead of the mark's.
- `white-space`, `text-transform`, `-webkit-text-security`, `direction` and `writing-mode` on `::marked-line` don't reach the text.
- A block in the text, such as an inline block with a border, doesn't inherit from the mark; only the text in it does.
- In an element that is not a block container, a mark is one box for each piece of text, so a border or outline goes around each piece.
- Lines are collected from the element's own line boxes and in-flow block-flow children only: lines inside floats, inline blocks, positioned boxes and inner scroll containers don't get numbers or mark boxes, and a block boundary without a line break starts no new number in the gutter count.
- `linestart` outside the range of `long`, and mark or link numbers over 18 digits, aren't supported (the spec's integers have no limit): the first number falls back to 1 and such tokens are ignored.
- The number's cell paints `background-color`, `border`, `opacity`, `color` and `font`; other properties (`text-align`, background images, shadows, outline) are ignored on `::line-number`, and no property filtering is done for either pseudo-element.
- No DevTools or accessibility exposure of the pseudo-elements.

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
git checkout -b incubator/line-numbers 82d80ef58c5649e3c0adce480df0e1e476d55c7e
gclient sync
python3 path/to/apply-patches.py path/to/line-numbers.patch
```

[`apply-patches.py`](https://github.com/arronei/web-platform-incubator/blob/main/tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
with other HTML Additions patches made on the same day: list them all in one command, or run it again for each. Every patch
carries the same **Enable HTML Additions** switch for `chrome://flags`, and where two patches add entries to the same spot in
one of Chromium's lists, the script keeps both. It stops only on a conflict that needs a person.

The patch may also apply to a newer Chromium. If the script stops on a conflict, run `git am --abort` and use the
revision above.

The patch changes these files:

- `chrome/browser/about_flags.cc`
- `chrome/browser/flag-metadata.json`
- `chrome/browser/flag_descriptions.h`
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/css_test_helpers.cc`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/parser/css_selector_parser.cc`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_element.cc`
- `third_party/blink/renderer/core/html/html_element.h`
- `third_party/blink/renderer/core/html/html_element.idl`
- `third_party/blink/renderer/core/html/line_numbers.cc`
- `third_party/blink/renderer/core/html/line_numbers.h`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/inspector/inspector_dom_agent.cc`
- `third_party/blink/renderer/core/inspector/inspector_style_resolver.cc`
- `third_party/blink/renderer/core/layout/block_layout_algorithm.cc`
- `third_party/blink/renderer/core/layout/inline/fragment_item.cc`
- `third_party/blink/renderer/core/layout/inline/fragment_item.h`
- `third_party/blink/renderer/core/layout/inline/inline_item.cc`
- `third_party/blink/renderer/core/layout/inline/inline_item.h`
- `third_party/blink/renderer/core/layout/inline/inline_node.cc`
- `third_party/blink/renderer/core/layout/inline/inline_node.h`
- `third_party/blink/renderer/core/layout/inline/logical_line_builder.cc`
- `third_party/blink/renderer/core/layout/layout_object.cc`
- `third_party/blink/renderer/core/layout/length_utils.cc`
- `third_party/blink/renderer/core/page/scrolling/element_fragment_anchor.cc`
- `third_party/blink/renderer/core/paint/box_background_paint_context.cc`
- `third_party/blink/renderer/core/paint/box_background_paint_context.h`
- `third_party/blink/renderer/core/paint/box_fragment_painter.cc`
- `third_party/blink/renderer/core/paint/build.gni`
- `third_party/blink/renderer/core/paint/fragment_data.cc`
- `third_party/blink/renderer/core/paint/inline_paint_context.cc`
- `third_party/blink/renderer/core/paint/line_numbers_painter.cc`
- `third_party/blink/renderer/core/paint/line_numbers_painter.h`
- `third_party/blink/renderer/core/paint/object_paint_properties.h`
- `third_party/blink/renderer/core/paint/paint_layer_scrollable_area.cc`
- `third_party/blink/renderer/core/paint/paint_property_tree_builder.cc`
- `third_party/blink/renderer/core/paint/paint_property_tree_printer.cc`
- `third_party/blink/renderer/core/style/computed_style_constants.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/line-numbers/README.md`
- `third_party/blink/web_tests/wpt_internal/line-numbers/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/line-numbers/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/line-numbers/contrast.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/copy.https.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/css.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/dom.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/find-in-page.tentative.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/gutter.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/idl.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/interaction.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/lines.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/links.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/manual/links-manual.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/manual/numbers-and-marks-manual.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/manual/steps.js`
- `third_party/blink/web_tests/wpt_internal/line-numbers/marked-text.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-border-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-border.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-cascade-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-cascade.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-content-box-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-content-box.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-default-kind-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-default-kind.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-dynamic-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-dynamic.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-image-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-image.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-inline-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-inline.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-kinds-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-kinds.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-line-boxes-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-line-boxes.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-lines-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-lines.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-once-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-once.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-opacity-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-opacity.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-outline-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-outline.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-scroll-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-scroll.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-shadow-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-shadow.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-text-style-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-text-style.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-tokens-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks-tokens.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/marks.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/numbers-and-marks-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/numbers-and-marks.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/numbers-baseline-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/numbers-baseline.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/numbers-content-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/numbers-content.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/numbers-lines-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/numbers-lines.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/numbers-linestart-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/numbers-linestart.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/numbers-nested-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/numbers-nested.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/numbers-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/numbers-rtl-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/numbers-rtl.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/numbers-scroll-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/numbers-scroll.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/numbers-style-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/numbers-style.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/numbers-vertical-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/numbers-vertical.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/numbers.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/target-cleared-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/target-cleared.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/target-follows-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/target-follows.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/target-history-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/target-history.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/target-inline-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/target-inline.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/target-kinds-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/target-kinds.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/target-ref.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/reftests/target.html`
- `third_party/blink/web_tests/wpt_internal/line-numbers/resources/helpers.js`
- `third_party/blink/web_tests/wpt_internal/line-numbers/resources/links-frame.html`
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
out/Default/chrome --enable-blink-features=LineNumbers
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=LineNumbers node tools/run-tests.mjs line-numbers
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/line-numbers/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=LineNumbers wpt_internal/line-numbers
```

## Changes since the last patch

The text of a marked line now takes the mark's font, color and decoration, also in a `code` inside a sentence. The numbers stay in place when the element scrolls sideways and are drawn in vertical writing modes, images on marks are drawn, and a change of the `::line-number` or `::marked-line` rules, or of the gutter's width, now lays the lines out again.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "line-numbers patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Line numbers and marked lines](https://github.com/arronei/HTML-Additions/tree/main/line-numbers) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
