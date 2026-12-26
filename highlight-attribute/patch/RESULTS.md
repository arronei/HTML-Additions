# The `highlight` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 133/133 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: All 69 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/highlight-attribute`.

Ran 2026-12-26 05:48 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

68 tests: 68 passed.

<details markdown="1"><summary>68 passed</summary>

- `highlight-attribute/tests/copy.https.html` (21/21 subtests)
- `highlight-attribute/tests/dom.html` (11/11 subtests)
- `highlight-attribute/tests/drag.html` (1/1 subtests)
- `highlight-attribute/tests/find-in-page.tentative.html` (1/1 subtests)
- `highlight-attribute/tests/idl.html` (12/12 subtests)
- `highlight-attribute/tests/token-pseudo-element.html` (25/25 subtests)
- `highlight-attribute/tests/reftests/background-color.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/broken-code.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/child-element.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/code-text.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/color-scheme.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/css-at-rules.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/css-comments-strings.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/css-declarations.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/css-descriptors.tentative.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/css-functions-punctuation.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/css-numbers.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/css-selectors-commas.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/css-selectors.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/css.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/dynamic-attribute.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/dynamic-text.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/dynamic-tree.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/dynamic.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/editing.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/html-attributes.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/html-comments-doctype.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/html-script-javascript.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/html-script-json.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/html-script-legacy-types.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/html-script-other.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/html-script-type-case.tentative.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/html-style.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/html-tags.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/html.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/javascript.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/js-comments.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/js-keywords.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/js-names.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/js-numbers.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/js-operators.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/js-strings.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/js-word-position.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/json-values.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/json.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/language-names-unsupported.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/language-names.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/originating-element.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/other-elements.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/painting-custom-highlight-priority.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/painting-custom-highlight.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/painting-selection.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/painting-target-text.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/properties-applied.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/properties-not-applied.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/scripting-disabled.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/shadow-tree.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/token-cascade.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/token-language.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/token-names-escapes.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/token-names.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/ts-import-as.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/ts-javascript.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/ts-keywords-as-identifiers.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/ts-keywords.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/ts-types.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/typescript.html` (1/1 subtests)
- `highlight-attribute/tests/reftests/unknown-language.html` (1/1 subtests)

</details>

## Memory safety

**Passed**: No memory errors and no leaks under AddressSanitizer, in a one-off build with other patches and all their features on. 1204 of 1252 tests ran as expected; 48 didn't: 47 also fail with every proposal feature off and 1 is caused by other patches in the build. 1 crash in Chromium's debug checks is in Chromium's own list of expected crashes. 1 test was flaky.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

Ran 2026-12-26 14:00 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

48 tests: 48 known failures.

### Didn't pass or didn't run

- `external/wpt/css/css-pseudo/file-selector-button-inherit.html`: **known failure** (FAIL). Caused by the clearable-attribute patch, which was in the same build, not by this one.
- `external/wpt/html/dom/render-blocking/element-render-blocking-insert-named-anchor.html?cached`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-insert-named-anchor.html?uncached`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-top-of-document.html?empty`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-top-of-document.html?top`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/link-rel-expect-document-link-shadow-target-parser.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/link-rel-expect-document-link-shadow-target-script.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/link-rel-expect-link-moved-into-shadow.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/link-rel-expect-link-moved-out-of-shadow.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/parser-inserted-async-inline-module-with-import.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-form-stack-removal.html?nested`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/parser-inserted-async-script.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/script-inserted-inline-module-with-import.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/script-inserted-module-script.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/script-inserted-script.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/stylesheet-link-href-change-keeps-blocking.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/tentative/module-stylesheet-link-classic-to-module-keeps-blocking.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/tentative/module-stylesheet-link-disable-enable-keeps-blocking.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/tentative/module-stylesheet-link-media-toggle-keeps-blocking.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/tentative/module-stylesheet-link-module-to-classic-keeps-blocking.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/tentative/module-stylesheet-link-shared-keeps-blocking.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/parser-inserted-inline-module-with-import.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-form-stack-removal.html?misnested`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-043.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-041.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/documents/resource-metadata-management/document-promises-with-defer-script.tentative.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/documents/resource-metadata-management/document-promises-with-document-open-inside-domcontentloaded.tentative.html`: **known failure** (TIMEOUT). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/idlharness.https.html?exclude=(Document|Window|HTML.+)`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-001.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-002.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-003.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-006.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-008.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-011.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-012.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-024.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-027.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-028.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-030.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-032.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-033.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-034.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-035.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-037.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-038.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-040.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/tentative/parser-inserted-module-stylesheet-link.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/dom/render-blocking/tentative/script-inserted-module-stylesheet-link.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.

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

- New C++ parsing of page-controlled text: the tokenizers scan the code text of `<code highlight>` elements.
- They are plain index loops over a WTF::String that read only inside the range being scanned (lookahead goes through `At(i, end)`, which returns 0 past the end), with std::array tables, no recursion beyond one level of embedding (HTML into CSS/JS/JSON), and roughly linear time; code text is capped at 1 MiB.
- Token offsets are clamped to each Text node and to the painted fragment before use.
- Tokens are cached in a Document supplement keyed by WeakMember element and Text, so removed nodes are dropped by GC; no raw pointers are kept.
- No script runs during style, layout, paint or copy; nothing crosses origins or processes.
- The copied HTML holds only resolved colors and decoration values, not the token category or language, and is built with the existing attribute-value escaping.
- `::token()` keys use U+0000 as the category/language separator, which CSS cannot produce (the CSS tokenizer turns NUL into U+FFFD), so a selector can't forge a language key.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
