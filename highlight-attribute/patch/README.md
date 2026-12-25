# Try The `highlight` attribute in Chromium

This folder holds a Chromium patch that implements [The `highlight` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`highlight-attribute.patch`](highlight-attribute.patch) · <a href="highlight-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=highlight-attribute), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | **Latest run 2026-12-25 on Chromium 82d80ef58c:** didn't pass works, memory; see the results page. |
| Runtime flag | `HighlightAttribute` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 132/133 proposal tests; web_tests: 68 tests ran as expected, 1 didn't: New failures: wpt_internal/highlight-attribute/reftests/dynamic-attribute.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 1196 tests ran as expected, 56 didn't: 55 of them also fail without the feature. New failures: wpt_internal/highlight-attribute/reftests/dynamic-attribute.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 1128 tests ran as expected, 55 didn't: 55 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `highlight` attribute, level 1 of the proposal, which colors the code in a `<code>` element, gated on `HighlightAttribute`, implied by HTMLAdditions.

**Languages**

- `<code highlight="…">` is tokenized in Blink by small table-driven C++ tokenizers for CSS, HTML, JavaScript, JSON and TypeScript.
- HTML includes the CSS in `<style>` and the JavaScript or JSON in `<script>`, by its case-insensitive type.
- They work over the code text: all descendant text, so a token can cross a child element.

**Styling**

- Tokens are painted as a new highlight layer, below every other highlight.
- The new `::token(<custom-ident> [, <custom-ident>]?)` highlight pseudo-element styles them. It takes part in highlight inheritance and `getComputedStyle()`.
- A UA default theme (`light-dark()` colors for 11 categories) matches `code` elements (`code::token(…)`, in the tag bucket). So elements in the code, such as `<mark>`, inherit the code's token styles.

**Copying**

- Copying, cutting or dragging highlighted code writes the painted token colors as inline styles in the `text/html` data.

**API**

- `HTMLElement.highlight` reflects the attribute, and `CSS.highlightLanguages` lists the names the tokenizers accept.

### Not implemented yet

- Not built: every API was checked against the worktree headers only. Least sure: `std::ranges::is_sorted` in `static_assert`s over the `std::array` keyword tables, `base::NoDestructor<std::array<AtomicString, N>>` initialised from a lambda, and the `HeapHashMap<WeakMember<const Text>, unsigned>` in `CodeHighlighter`.
- Tokens are recomputed for the whole `<code>` element on any change to its text or attribute (no incremental tokenizing), and code text past 1 MiB is shown as plain text.
- JavaScript: a template literal is one string token (the code in `${}` isn't tokenized), and declarations are recognised with a simple look-behind, not a parser (both marked TODO).
- CSS: a comment inside a selector is colored as the selector. HTML: character references in attribute values aren't decoded before the `type` of a `<script>` is read.
- Ink overflow ignores `::token()` text decorations and shadows, so a thick `text-decoration` or a `text-shadow` on a token can be clipped at the line box edges.
- In copied HTML of inline code that doesn't preserve white space, a lone space at the edge of a token piece may become a non-breaking space.
- DevTools shows `::token()` styles as `::highlight` (the protocol has no token pseudo type).
- `webexposed/global-interface-listing` baselines are not updated for `HTMLElement.highlight` and `CSS.highlightLanguages`.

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
git checkout -b incubator/highlight-attribute 82d80ef58c5649e3c0adce480df0e1e476d55c7e
gclient sync
python3 path/to/apply-patches.py path/to/highlight-attribute.patch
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
- `third_party/blink/renderer/core/css/css.idl`
- `third_party/blink/renderer/core/css/css_default_style_sheets.cc`
- `third_party/blink/renderer/core/css/css_default_style_sheets.h`
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/css_test_helpers.cc`
- `third_party/blink/renderer/core/css/dom_window_css.cc`
- `third_party/blink/renderer/core/css/dom_window_css.h`
- `third_party/blink/renderer/core/css/element_rule_collector.cc`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/parser/css_selector_parser.cc`
- `third_party/blink/renderer/core/css/resolver/match_result.h`
- `third_party/blink/renderer/core/css/resolver/style_resolver.cc`
- `third_party/blink/renderer/core/css/resolver/style_resolver.h`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/dom/document.cc`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/dom/element.h`
- `third_party/blink/renderer/core/editing/serializers/styled_markup_accumulator.cc`
- `third_party/blink/renderer/core/editing/serializers/styled_markup_accumulator.h`
- `third_party/blink/renderer/core/highlight/build.gni`
- `third_party/blink/renderer/core/highlight/code_highlighter.cc`
- `third_party/blink/renderer/core/highlight/code_highlighter.h`
- `third_party/blink/renderer/core/highlight/code_tokenizer.cc`
- `third_party/blink/renderer/core/highlight/code_tokenizer.h`
- `third_party/blink/renderer/core/highlight/code_tokenizer_test.cc`
- `third_party/blink/renderer/core/highlight/highlight_pseudo_element.cc`
- `third_party/blink/renderer/core/highlight/highlight_style_utils.cc`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_element.cc`
- `third_party/blink/renderer/core/html/html_element.idl`
- `third_party/blink/renderer/core/inspector/inspector_dom_agent.cc`
- `third_party/blink/renderer/core/layout/layout_object.cc`
- `third_party/blink/renderer/core/paint/highlight_overlay.cc`
- `third_party/blink/renderer/core/paint/highlight_overlay.h`
- `third_party/blink/renderer/core/paint/highlight_painter.cc`
- `third_party/blink/renderer/core/paint/highlight_painter.h`
- `third_party/blink/renderer/core/paint/marker_range_mapping_context.cc`
- `third_party/blink/renderer/core/paint/marker_range_mapping_context.h`
- `third_party/blink/renderer/core/style/computed_style.h`
- `third_party/blink/renderer/core/style/computed_style_constants.h`
- `third_party/blink/renderer/core/style/computed_style_extra_fields.json5`
- `third_party/blink/renderer/core/style/style_highlight_data.cc`
- `third_party/blink/renderer/core/style/style_highlight_data.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/README.md`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/copy.https.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/dom.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/drag.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/find-in-page.tentative.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/idl.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/manual/painting-manual.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/manual/steps.js`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/background-color-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/background-color.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/broken-code-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/broken-code.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/child-element-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/child-element.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/code-text-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/code-text.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/color-scheme-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/color-scheme.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/css-at-rules-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/css-at-rules.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/css-comments-strings-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/css-comments-strings.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/css-declarations-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/css-declarations.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/css-descriptors.tentative-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/css-descriptors.tentative.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/css-functions-punctuation-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/css-functions-punctuation.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/css-numbers-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/css-numbers.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/css-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/css-selectors-commas-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/css-selectors-commas.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/css-selectors-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/css-selectors.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/css.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/dynamic-attribute-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/dynamic-attribute.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/dynamic-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/dynamic-text-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/dynamic-text.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/dynamic-tree-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/dynamic-tree.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/dynamic.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/editing-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/editing.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/html-attributes-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/html-attributes.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/html-comments-doctype-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/html-comments-doctype.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/html-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/html-script-javascript-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/html-script-javascript.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/html-script-json-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/html-script-json.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/html-script-legacy-types-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/html-script-legacy-types.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/html-script-other-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/html-script-other.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/html-script-type-case.tentative-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/html-script-type-case.tentative.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/html-style-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/html-style.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/html-tags-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/html-tags.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/html.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/javascript-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/javascript.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/js-comments-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/js-comments.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/js-keywords-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/js-keywords.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/js-names-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/js-names.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/js-numbers-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/js-numbers.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/js-operators-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/js-operators.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/js-strings-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/js-strings.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/js-word-position-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/js-word-position.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/json-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/json-values-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/json-values.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/json.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/language-names-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/language-names-unsupported-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/language-names-unsupported.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/language-names.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/originating-element-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/originating-element.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/other-elements-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/other-elements.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/painting-custom-highlight-priority-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/painting-custom-highlight-priority.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/painting-custom-highlight-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/painting-custom-highlight.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/painting-selection-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/painting-selection.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/painting-target-text-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/painting-target-text.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/properties-applied-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/properties-applied.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/properties-not-applied-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/properties-not-applied.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/scripting-disabled-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/scripting-disabled.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/shadow-tree-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/shadow-tree.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/token-cascade-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/token-cascade.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/token-language-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/token-language.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/token-names-escapes-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/token-names-escapes.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/token-names-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/token-names.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/ts-import-as-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/ts-import-as.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/ts-javascript-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/ts-javascript.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/ts-keywords-as-identifiers-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/ts-keywords-as-identifiers.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/ts-keywords-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/ts-keywords.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/ts-types-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/ts-types.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/typescript-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/typescript.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/unknown-language-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/unknown-language.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/token-pseudo-element.html`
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
out/Default/chrome --enable-blink-features=HighlightAttribute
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=HighlightAttribute node tools/run-tests.mjs highlight-attribute
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/highlight-attribute/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=HighlightAttribute wpt_internal/highlight-attribute
```

## Changes since the last patch

Brought up to the reviewed spec (proposal ddc4cbc0be0c).

**What changed**

- Added the five tokenizers (`core/highlight/code_tokenizer.*`, with the rules that a word after `.` or `?.` is a property or function, a word after `new`/`class`/`extends`/`instanceof` is a type even before `(`, names after `as` in TypeScript imports and exports aren't types, and `<script type>` compares ASCII case-insensitively).
- `CodeHighlighter`, a Document supplement that caches each `<code>`'s tokens and drops them on text, tree or attribute changes.
- The `::token()` pseudo-element (new `PseudoId` and `PseudoType`, parser that rejects CSS-wide keywords and `default` as names or languages, matching, highlight inheritance keyed by category or category plus language, `getComputedStyle()`).
- The default theme as a UA `RuleSet` matched for every element.
- A token highlight layer in `HighlightOverlay`/`HighlightPainter`.
- Token colors in the copy/drag markup serializer.
- Unlike `::highlight()`, a universal `::token()` style is recomputed wherever an element's color scheme differs from its parent's, so `light-dark()` follows each element's color-scheme.
- `CSS.highlightLanguages` now comes from the tokenizer table.
- Brought up to proposal 12e6ca01bd1d (owner's decision): the default theme's rules are now `code::token(…)` (HTML namespace) instead of `::token(…)`, so they sit in the `code` tag bucket and match only the code element; an element in the code with no `::token()` rule keeps the code's token styles through the inherited `HighlightData`, so the author's colors reach a word in a `<mark>`.
- Token repaint on a style change no longer requires the element's own `::token()` rule, so text in such a child repaints when the code's token styles change.

**Tests**

- Tests resynced byte for byte from the proposal's tests/ and `edge-cases.html` extended for serialization, CSS-wide keywords, `light-dark()` in a nested color scheme, NUL in names, and nested or changing code.
- Resynced `token-pseudo-element.html` (two renamed subtests, one new), `README.md` and `REQUIREMENTS.md`, added `reftests/child-element.html`, and extended `edge-cases.html` with a nested child and a dynamic rule change.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "highlight-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [The `highlight` attribute](https://github.com/arronei/HTML-Additions/tree/main/highlight-attribute) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
