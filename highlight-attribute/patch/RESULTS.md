# The `highlight` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

132/133 proposal tests; web_tests: 68 tests ran as expected, 1 didn't: New failures: wpt_internal/highlight-attribute/reftests/dynamic-attribute.html

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

139 tests: 135 passed, 2 skipped, 2 failed.

#### Didn't pass or didn't run

- `highlight-attribute/tests/reftests/dynamic-attribute.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like dynamic-attribute-ref.html
  The screenshots differ in 726 places.</pre>

  </details>
- `wpt_internal/highlight-attribute/reftests/dynamic-attribute.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002A5C02103A10 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/highlight-attribute/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/highlight-attribute/manual/painting-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>135 passed</summary>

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
- `wpt_internal/highlight-attribute/dom.html`
- `wpt_internal/highlight-attribute/find-in-page.tentative.html`
- `wpt_internal/highlight-attribute/reftests/other-elements.html`
- `wpt_internal/highlight-attribute/reftests/css-declarations.html`
- `wpt_internal/highlight-attribute/reftests/json-values.html`
- `wpt_internal/highlight-attribute/reftests/css.html`
- `wpt_internal/highlight-attribute/reftests/painting-target-text.html`
- `wpt_internal/highlight-attribute/reftests/scripting-disabled.html`
- `wpt_internal/highlight-attribute/reftests/html-comments-doctype.html`
- `wpt_internal/highlight-attribute/reftests/html-attributes.html`
- `wpt_internal/highlight-attribute/reftests/css-at-rules.html`
- `wpt_internal/highlight-attribute/reftests/css-selectors-commas.html`
- `wpt_internal/highlight-attribute/reftests/ts-import-as.html`
- `wpt_internal/highlight-attribute/reftests/html-script-legacy-types.html`
- `wpt_internal/highlight-attribute/reftests/css-comments-strings.html`
- `wpt_internal/highlight-attribute/reftests/code-text.html`
- `wpt_internal/highlight-attribute/reftests/css-selectors.html`
- `wpt_internal/highlight-attribute/reftests/html-script-json.html`
- `wpt_internal/highlight-attribute/reftests/ts-javascript.html`
- `wpt_internal/highlight-attribute/reftests/css-descriptors.tentative.html`
- `wpt_internal/highlight-attribute/reftests/painting-selection.html`
- `wpt_internal/highlight-attribute/reftests/shadow-tree.html`
- `wpt_internal/highlight-attribute/reftests/originating-element.html`
- `wpt_internal/highlight-attribute/reftests/background-color.html`
- `wpt_internal/highlight-attribute/reftests/token-names-escapes.html`
- `wpt_internal/highlight-attribute/reftests/broken-code.html`
- `wpt_internal/highlight-attribute/reftests/dynamic.html`
- `wpt_internal/highlight-attribute/reftests/json.html`
- `wpt_internal/highlight-attribute/reftests/painting-custom-highlight-priority.html`
- `wpt_internal/highlight-attribute/reftests/color-scheme.html`
- `wpt_internal/highlight-attribute/reftests/ts-types.html`
- `wpt_internal/highlight-attribute/reftests/js-names.html`
- `wpt_internal/highlight-attribute/reftests/painting-custom-highlight.html`
- `wpt_internal/highlight-attribute/reftests/child-element.html`
- `wpt_internal/highlight-attribute/reftests/token-cascade.html`
- `wpt_internal/highlight-attribute/reftests/properties-not-applied.html`
- `wpt_internal/highlight-attribute/reftests/html-script-javascript.html`
- `wpt_internal/highlight-attribute/reftests/editing.html`
- `wpt_internal/highlight-attribute/reftests/html-style.html`
- `wpt_internal/highlight-attribute/reftests/language-names-unsupported.html`
- `wpt_internal/highlight-attribute/reftests/dynamic-text.html`
- `wpt_internal/highlight-attribute/reftests/properties-applied.html`
- `wpt_internal/highlight-attribute/reftests/js-operators.html`
- `wpt_internal/highlight-attribute/reftests/js-numbers.html`
- `wpt_internal/highlight-attribute/reftests/token-names.html`
- `wpt_internal/highlight-attribute/reftests/js-word-position.html`
- `wpt_internal/highlight-attribute/reftests/js-keywords.html`
- `wpt_internal/highlight-attribute/reftests/js-strings.html`
- `wpt_internal/highlight-attribute/reftests/css-numbers.html`
- `wpt_internal/highlight-attribute/reftests/html-script-type-case.tentative.html`
- `wpt_internal/highlight-attribute/reftests/js-comments.html`
- `wpt_internal/highlight-attribute/reftests/unknown-language.html`
- `wpt_internal/highlight-attribute/reftests/token-language.html`
- `wpt_internal/highlight-attribute/reftests/html-script-other.html`
- `wpt_internal/highlight-attribute/reftests/ts-keywords-as-identifiers.html`
- `wpt_internal/highlight-attribute/reftests/typescript.html`
- `wpt_internal/highlight-attribute/reftests/language-names.html`
- `wpt_internal/highlight-attribute/reftests/javascript.html`
- `wpt_internal/highlight-attribute/reftests/html-tags.html`
- `wpt_internal/highlight-attribute/reftests/dynamic-tree.html`
- `wpt_internal/highlight-attribute/reftests/html.html`
- `wpt_internal/highlight-attribute/reftests/ts-keywords.html`
- `wpt_internal/highlight-attribute/reftests/css-functions-punctuation.html`
- `wpt_internal/highlight-attribute/copy.https.html`
- `wpt_internal/highlight-attribute/idl.html`
- `wpt_internal/highlight-attribute/drag.html`
- `wpt_internal/highlight-attribute/edge-cases.html`
- `wpt_internal/highlight-attribute/token-pseudo-element.html`

</details>

### Memory safety: Not passed

1196 tests ran as expected, 56 didn't: 55 of them also fail without the feature. New failures: wpt_internal/highlight-attribute/reftests/dynamic-attribute.html

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

1269 tests: 1165 passed, 17 skipped, 29 expected failures, 55 known failures, 2 flaky, 1 failed.

#### Didn't pass or didn't run

- `wpt_internal/highlight-attribute/reftests/dynamic-attribute.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA402114428 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/marker-text-combine-upright-dynamic.html`: **flaky** (FAIL PASS). Passed on a retry: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC40210F458 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/dom/render-blocking/tentative/module-stylesheet-link-error-blocks-until-response.html`: **flaky** (FAIL PASS). Passed on a retry: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Rendering waits for the failing module stylesheet response and then unblocks
    assert_equals: First rendering update waits for the 404 module response expected 1 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-035.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] relative URLs that match this document are OK, regarless of &lt;base&gt;
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/link-rel-expect-link-moved-into-shadow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] link moved into a shadow root is unblocked by a script-inserted target in the document
    assert_true: Rendering waits for the target expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/script-inserted-script.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Rendering is blocked before render-blocking resources are loaded
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-030.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] blocking defers frames until full parsing
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-insert-named-anchor.html?uncached`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/html/dom/render-blocking/tentative/parser-inserted-module-stylesheet-link.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Render-blocking module stylesheet is applied
    assert_equals: expected &quot;rgb(0, 128, 0)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-top-of-document.html?top`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-037.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] relative URLs that match this document are OK, regarless of &lt;base&gt;
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-008.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] changing media to matching causes link to have an effect
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/tentative/module-stylesheet-link-module-to-classic-keeps-blocking.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Rendering is blocked before render-blocking resources are loaded
    assert_true: expected true got false
  [FAIL] Render-blocking classic stylesheet applies after transitioning from module
    assert_equals: Classic stylesheet applies in the first rendering update expected &quot;rgb(0, 128, 0)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-033.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] blocking defers frames until full parsing
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-027.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] unknown href causes the whole document to be blocked (with href changes!)
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-028.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] removing some links but not all keeps at least the matching link blocking
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/parser-inserted-async-script.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Rendering is blocked before render-blocking resources are loaded
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-form-stack-removal.html?misnested`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-011.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] changing rel to expect in the head causes it to be blocking
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-form-stack-removal.html?nested`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-002.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] blocking defers until needed element is parsed
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/parser-inserted-inline-module-with-import.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Parser-inserted module script elements with &quot;blocking=render&quot; are render-blocking
    assert_true: Parser-inserted render-blocking inline module script should execute before rAF callback expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-034.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] relative URLs that match this document are OK
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-006.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] adding &#39;blocking=render&#39; in the head makes it blocking
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/link-rel-expect-document-link-shadow-target-parser.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] link in the document is not unblocked by a parsed target in a shadow root
    assert_true: A target in a shadow tree does not unblock rendering expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-024.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] unknown href causes the whole document to be blocked
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `editing/pasteboard/copy-image-with-alt-text.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This tests that image alt text makes it to the clipboard. This test requires DRT or WTR. The first two dumps should not include alt text and the third and forth dumps should include alt text.
  Dump of markup 1:
  |   &lt;shadow:root&gt;
  |     &lt;div&gt;
  |       aria-hidden=&quot;true&quot;
  |       id=&quot;clear-button&quot;
  |       pseudo=&quot;-internal-clear-icon&quot;
  |       shadow:pseudoId=&quot;-internal-clear-icon&quot;
  |     &lt;div&gt;
  |       &quot;Here is an emoticon [], some more text [], an empty alt tag [], no alt tag [] and two consecutive images [].&quot;
  |       &lt;br&gt;
  |       &lt;br&gt;
  |         id=&quot;textarea-placeholder-break&quot;
  Dump of markup 2:
  | &lt;div&gt;</pre>

  </details>
- `editing/pasteboard/copy-standalone-oriented-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC0210C080 URL: about:blank?reset-web-test</pre>

  </details>
- `editing/pasteboard/drag-image-to-contenteditable-in-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC02107500 URL: about:blank?reset-web-test</pre>

  </details>
- `editing/pasteboard/paste-blockquote-after-blockquote.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC021052B0 URL: about:blank?reset-web-test</pre>

  </details>
- `editing/pasteboard/5071074-2.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC402E682C0 URL: about:blank?reset-web-test</pre>

  </details>
- `editing/pasteboard/paste-when-over-link.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This test passes if middle mouse clicking on a link where the event handler
  focuses a textarea does not paste into the textarea.
  After middle click on link:
  |   &lt;shadow:root&gt;
  |     &lt;div&gt;
  |       aria-hidden=&quot;true&quot;
  |       id=&quot;clear-button&quot;
  |       pseudo=&quot;-internal-clear-icon&quot;
  |       shadow:pseudoId=&quot;-internal-clear-icon&quot;
  |     &lt;div&gt;
  |       &quot;Content&quot;</pre>

  </details>
- `editing/pasteboard/copy-standalone-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC402538268 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-top-of-document.html?empty`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/html/dom/render-blocking/script-inserted-module-script.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Rendering is blocked before render-blocking resources are loaded
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-003.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] adding link in the head defers frames
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-032.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] blocking defers frames until full parsing
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/link-rel-expect-link-moved-out-of-shadow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] link moved out of a shadow root is unblocked by a script-inserted target in the document
    assert_true: Rendering waits for the target expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/stylesheet-link-href-change-keeps-blocking.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] The stylesheet with the new href applies in the first rendering update
    assert_equals: expected &quot;rgb(255, 0, 0)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/script-inserted-inline-module-with-import.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Script-inserted module script elements with &quot;blocking=render&quot; are render-blocking
    assert_true: Script-inserted render-blocking inline module script should execute before rAF callback expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-043.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a target nested in a script-inserted subtree unblocks rendering
    assert_true: The target element should be present when rendering is unblocked expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-insert-named-anchor.html?cached`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/html/dom/render-blocking/link-rel-expect-document-link-shadow-target-script.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] link in the document is not unblocked by a script-inserted target in a shadow root
    assert_true: A target in a shadow tree does not unblock rendering expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-040.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] blocking defers frames until full parsing
    assert_true: The target element should be present when rendering is unblocked expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-012.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] adding href in the head makes it blocking
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/parser-inserted-async-inline-module-with-import.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Parser-inserted async inline module script elements with &quot;blocking=render&quot; are render-blocking
    assert_true: Parser-inserted async render-blocking inline module script should execute before rAF callback expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-001.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] blocking defers frames until full parsing
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-041.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] blocking defers frames until full parsing
    assert_equals: The target element should be present when rendering is unblocked expected 1 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/tentative/module-stylesheet-link-shared-keeps-blocking.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] The remaining module stylesheet applies in the first rendering update
    assert_equals: expected &quot;rgb(0, 128, 0)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/tentative/module-stylesheet-link-media-toggle-keeps-blocking.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] The module stylesheet applies in the first rendering update after toggling media
    assert_equals: expected &quot;rgb(0, 128, 0)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/tentative/module-stylesheet-link-classic-to-module-keeps-blocking.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Rendering is blocked before render-blocking resources are loaded
    assert_true: expected true got false
  [FAIL] Render-blocking module stylesheet applies after transitioning from classic
    assert_equals: Module stylesheet applies in the first rendering update expected &quot;rgb(0, 128, 0)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/tentative/script-inserted-module-stylesheet-link.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Rendering is blocked before render-blocking resources are loaded
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/documents/resource-metadata-management/document-promises-with-document-open-inside-domcontentloaded.tentative.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/html/dom/documents/resource-metadata-management/document-promises-with-defer-script.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Uncaught TypeError: Cannot read properties of undefined (reading &#39;then&#39;)
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-pseudo/file-selector-button-inherit.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] ::file-selector-button should inherit from its originating element
    assert_equals: ::file-selector-button inheriting background-color expected &quot;rgb(0, 128, 0)&quot; but got &quot;rgba(0, 0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-038.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] link rel=expect: only connected elements are eligible
    assert_true: The second element should be there expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/tentative/module-stylesheet-link-disable-enable-keeps-blocking.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] The re-enabled module stylesheet applies in the first rendering update
    assert_equals: expected &quot;rgb(0, 128, 0)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/idlharness.https.html?exclude=(Document|Window|HTML.+)`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/css/css-pseudo/selection-overlay-and-grammar-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC402112E80 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/grammar-spelling-errors-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02107510 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-digraph-dynamic.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC021135D0 URL: about:blank?reset-web-test</pre>

  </details>
- `editing/pasteboard/drag-files-to-editable-element.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  If we drag files onto an editable area, then the filenames should be inserted into the editable area.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  FAIL result should be &lt;div&gt;web_tests/editing/pasteboard/resources/drag-files-to-editable-element-fails&lt;/div&gt;&lt;div&gt;web_tests/editing/pasteboard/resources/foo&lt;/div&gt;&lt;div&gt;web_tests/editing/pasteboard/resources/bar&lt;/div&gt;. Was .
  PASS successfullyParsed is true
  TEST COMPLETE</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC402103A10 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-track-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210AFE0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-fill-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210EB90 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-thumb-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4021072C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-fill-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402114548 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/svg-text-selection-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210F338 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-track-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4021053B8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/grammar-error-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC402103740 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-fill-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402103718 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-track-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210CC80 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/grammar-spelling-errors-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02103860 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/spelling-error-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC40210E460 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-digraph.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02113CD8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/dom/documents/resource-metadata-management/document-promises-with-document-open-inside-domcontentloaded-of-parsed-document.tentative.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught TypeError: Cannot read properties of undefined (reading &#39;then&#39;)</pre>

  </details>
- `external/wpt/html/dom/elements/global-attributes/dir-auto-form-associated.window.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: FAIL CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [17448:40432:1224/225325.230:FATAL:third_party\blink\renderer\core\dom\text_diff_range.cc:18] DCHECK failed: StringView(old_text, 0, offset) == StringView(new_text, 0, offset) (&quot;&quot; vs. &lt;null&gt;). &quot;\u05D0&quot; =&gt; &lt;null&gt;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::TextDiffRange::CheckValid [0x7ff681565240+6e0]
  STDERR: 	content_shell!blink::CharacterData::SetDataAndUpdate [0x7ff67a4d37a0+270]
  STDERR: 	content_shell!blink::CharacterData::setData [0x7ff67a4d343a+1fa]</pre>

  </details>
- `external/wpt/css/css-pseudo/selection-overlay-and-spelling-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402112EA0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-digraph-document-lang-dynamic.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF4021146F8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-043.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC40210F2A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-below-grammar.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000135402103740 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-027.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC402112A00 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-045.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC402107F30 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-c0.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [43616:43540:1224/225607.990:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:17] ..\..\third_party\skia\src\ports\SkTypeface_win_dw.cpp(325) : error 0x80004002: 
  [43616:43540:1224/225607.990:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:34] No such interface supported
  There are 1 documents currently alive:
  - Document 00007EC402107828 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-057.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC40210F358 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-line-opacity-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC40210B2E0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-063.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC40210B9A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/spelling-error-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/highlight-attribute/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/CSSPseudoElement-view-transitions.tentative.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-pseudo/CSSPseudoElement-view-transitions-scoped.tentative.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-pseudo/events-on-view-transition-pseudos.tentative.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-pseudo/active-selection-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/highlight-attribute/manual/painting-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/active-selection-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/grammar-error-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `editing/pasteboard/emacs-ctrl-k-y-001.html`: **skipped**. Chromium's NeverFixTests skips it: Chrome Win/Linux/iOS doesn't support emacs key-bindings. (`[ Win ] editing/pasteboard/emacs-ctrl-k-y-001.html [ Skip ]`)
- `editing/pasteboard/emacs-ctrl-k-with-move.html`: **skipped**. Chromium's NeverFixTests skips it: Chrome Win/Linux/iOS doesn't support emacs key-bindings. (`[ Win ] editing/pasteboard/emacs-ctrl-k-with-move.html [ Skip ]`)
- `editing/pasteboard/emacs-cntl-y-001.html`: **skipped**. Chromium's NeverFixTests skips it: Chrome Win/Linux/iOS doesn't support emacs key-bindings. (`[ Win ] editing/pasteboard/emacs-cntl-y-001.html [ Skip ]`)
- `editing/pasteboard/emacs-ctrl-a-k-y.html`: **skipped**. Chromium's NeverFixTests skips it: Chrome Win/Linux/iOS doesn't support emacs key-bindings. (`[ Win ] editing/pasteboard/emacs-ctrl-a-k-y.html [ Skip ]`)
- `external/wpt/css/css-pseudo/grammar-error-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/dom/elements/global-attributes/title-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/spelling-error-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/active-selection-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>1165 passed</summary>

- `external/wpt/css/css-pseudo/selection-text-decoration-currentcolor.html`
- `external/wpt/css/css-pseudo/first-letter-block-to-inline.html`
- `external/wpt/css/css-pseudo/target-text-shadow-horizontal.html`
- `external/wpt/css/css-pseudo/selection-background-painting-order.html`
- `external/wpt/css/css-pseudo/first-letter-opacity-float-001.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-getBoxQuads.tentative.html`
- `external/wpt/css/css-pseudo/crashtests/first-letter-inherit-position.html`
- `external/wpt/css/css-pseudo/crashtests/chrome-536997542-crash.html`
- `external/wpt/css/css-pseudo/crashtests/pseudoelement-removal-with-scroll-timeline-crash.html`
- `external/wpt/css/css-pseudo/crashtests/first-letter-pseudo-content-change.html`
- `external/wpt/css/css-pseudo/crashtests/placeholder-style-sharing-crash.html`
- `external/wpt/css/css-pseudo/crashtests/first-line-marquee-crash.html`
- `external/wpt/css/css-pseudo/first-line-on-ancestor-block.html`
- `external/wpt/css/css-pseudo/first-line-first-letter-insert-crash.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-002a.html`
- `external/wpt/css/css-pseudo/marker-unicode-bidi-default.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-root-explicit-default-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-currentcolor-color-mix.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-009.html`
- `external/wpt/css/css-pseudo/highlight-cascade/cascade-highlight-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-computed-originating-color.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-005.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-006.xhtml`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-008.html`
- `external/wpt/css/css-pseudo/highlight-cascade/cascade-highlight-005.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-painting-text-shadow-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/cascade-highlight-004.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-computed-visited.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-003.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-pseudos-computed-search-text.tentative.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-root-implicit-default-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-005.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-parent-style-change.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-pseudos-visited-computed-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-painting-properties-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-root-implicit-default-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-painting-properties-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-004.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-painting-text-shadow-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-shadow-boundary.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-computed-inheritance.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-003.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-007.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-010.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-008.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-004.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-006.html`
- `external/wpt/css/css-pseudo/highlight-cascade/cascade-highlight-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-computed.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-pseudos-inheritance-computed-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-007.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-011.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-pseudos-computed.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-root-explicit-default-001.html`
- `external/wpt/css/css-pseudo/marker-content-001c.html`
- `external/wpt/css/css-pseudo/marker-font-variant-numeric-default.html`
- `external/wpt/css/css-pseudo/chrome-first-letter-container-query-crash.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-003a.html`
- `external/wpt/css/css-pseudo/selection-contenteditable-011.html`
- `external/wpt/css/css-pseudo/marker-not-matched-by-other-pseudo-selectors.html`
- `external/wpt/css/css-pseudo/first-letter-background-image.html`
- `external/wpt/css/css-pseudo/backdrop-animate-002.html`
- `external/wpt/css/css-pseudo/first-letter-background-image-dynamic.html`
- `external/wpt/css/css-pseudo/marker-letter-spacing.html`
- `external/wpt/css/css-pseudo/selection-intercharacter-012.html`
- `external/wpt/css/css-pseudo/marker-computed-content.html`
- `external/wpt/css/css-pseudo/first-letter-of-html-root-refcrash.html`
- `external/wpt/css/css-pseudo/marker-content-018.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-identity.html`
- `external/wpt/css/css-pseudo/marker-content-013.html`
- `external/wpt/css/css-pseudo/first-line-insert-text-node-dynamic.html`
- `external/wpt/css/css-pseudo/first-line-input-textarea.tentative.html`
- `external/wpt/css/css-pseudo/first-letter-punctuation-dynamic.html`
- `external/wpt/css/css-pseudo/highlight-painting-soft-hyphens-002-crash.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties-in-animation.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos.html`
- `external/wpt/css/css-pseudo/parsing/tree-abiding-pseudo-elements.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos-search-text.tentative.html`
- `external/wpt/css/css-pseudo/placeholder-input-number.html`
- `external/wpt/css/css-pseudo/hit-testing-active-pseudo-layout-on-mouseup.html`
- `external/wpt/css/css-pseudo/active-selection-014.html`
- `external/wpt/css/css-pseudo/selection-background-color-transparent.html`
- `external/wpt/css/css-pseudo/idlharness.html`
- `external/wpt/css/css-pseudo/marker-text-combine-upright.html`
- `external/wpt/css/css-pseudo/marker-text-transform-dynamic.html`
- `external/wpt/css/css-pseudo/marker-unicode-bidi-normal.html`
- `external/wpt/css/css-pseudo/highlight-painting-001.html`
- `external/wpt/css/css-pseudo/first-line-and-placeholder.html`
- `external/wpt/css/css-pseudo/marker-reverted-styles.html`
- `external/wpt/css/css-pseudo/first-line-inherited-with-transition.html`
- `external/wpt/css/css-pseudo/first-letter-opacity-001-ref.html`
- `external/wpt/css/css-pseudo/first-letter-with-span.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-004b.html`
- `external/wpt/css/css-pseudo/first-line-change-inline-color-nested.html`
- `external/wpt/css/css-pseudo/marker-text-transform-uppercase.html`
- `external/wpt/css/css-pseudo/active-selection-056.html`
- `external/wpt/css/css-pseudo/marker-intrinsic-contribution-002.html`
- `external/wpt/css/css-pseudo/first-line-line-height-002.html`
- `external/wpt/css/css-pseudo/marker-default-styles.html`
- `external/wpt/css/css-pseudo/target-text-008.html`
- `external/wpt/css/css-pseudo/file-selector-button-display-toggle-crash.html`
- `external/wpt/css/css-pseudo/first-letter-with-quote.html`
- `external/wpt/css/css-pseudo/marker-unicode-bidi-default-ref.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-005.html`
- `external/wpt/css/css-pseudo/first-letter-with-before-after.html`
- `external/wpt/css/css-pseudo/first-letter-animate.html`
- `external/wpt/css/css-pseudo/marker-content-001b.html`
- `external/wpt/css/css-pseudo/marker-content-014.html`
- `external/wpt/css/css-pseudo/selection-textarea-011.html`
- `external/wpt/css/css-pseudo/selection-paint-image.html`
- `external/wpt/css/css-pseudo/selection-intercharacter-011.html`
- `external/wpt/css/css-pseudo/active-selection-021.html`
- `external/wpt/css/css-pseudo/marker-animate.html`
- `external/wpt/css/css-pseudo/target-text-006.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-003b.html`
- `external/wpt/css/css-pseudo/input-element-pseudo-open.optional.html`
- `external/wpt/css/css-pseudo/marker-word-break.html`
- `external/wpt/css/css-pseudo/target-text-dynamic-004.html`
- `external/wpt/css/css-pseudo/first-letter-004.html`
- `external/wpt/css/css-pseudo/file-selector-button-float.html`
- `external/wpt/css/css-pseudo/marker-content-004.html`
- `external/wpt/css/css-pseudo/first-letter-before-dynamic-multi.html`
- `external/wpt/css/css-pseudo/focus-visible-originating-element.html`
- `external/wpt/css/css-pseudo/marker-text-combine-upright-002.html`
- `external/wpt/css/css-pseudo/first-letter-with-preceding-new-line.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-003.html`
- `external/wpt/css/css-pseudo/target-text-001.html`
- `external/wpt/css/css-pseudo/highlight-z-index-002.html`
- `external/wpt/css/css-pseudo/first-letter-width-2.html`
- `external/wpt/css/css-pseudo/placeholder-inherit.html`
- `external/wpt/css/css-pseudo/first-line-and-marker.html`
- `external/wpt/css/css-pseudo/highlight-custom-properties-dynamic-001.html`
- `external/wpt/css/css-pseudo/marker-inherit-line-height.html`
- `external/wpt/css/css-pseudo/hover-on-pseudo-elements.tentative.html`
- `external/wpt/css/css-pseudo/first-line-nested-gcs.html`
- `external/wpt/css/css-pseudo/marker-content-019.html`
- `external/wpt/css/css-pseudo/marker-animate-002.html`
- `external/wpt/css/css-pseudo/marker-content-012.html`
- `external/wpt/css/css-pseudo/first-letter-before-dynamic.html`
- `external/wpt/css/css-pseudo/first-line-with-quote.html`
- `external/wpt/css/css-pseudo/selection-input-011.html`
- `external/wpt/css/css-pseudo/highlight-fill-color-ignores-stroke-color.html`
- `external/wpt/css/css-pseudo/first-line-float-mapped-attribute-crash.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-002b.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-004a.html`
- `external/wpt/css/css-pseudo/marker-text-align-003.html`
- `external/wpt/css/css-pseudo/events-on-after-before-marker.tentative.html`
- `external/wpt/css/css-pseudo/first-letter-exclude-block-child-marker.html`
- `external/wpt/css/css-pseudo/marker-unicode-bidi-normal-ref.html`
- `external/wpt/css/css-pseudo/file-selector-button-001.html`
- `external/wpt/css/css-pseudo/selection-originating-decoration-color.html`
- `external/wpt/css/css-pseudo/highlight-painting-003.html`
- `external/wpt/css/css-pseudo/marker-font-properties.html`
- `external/wpt/css/css-pseudo/active-selection-025.html`
- `external/wpt/css/css-pseudo/target-text-003.html`
- `external/wpt/css/css-pseudo/active-selection-041.html`
- `external/wpt/css/css-pseudo/first-line-inherited-transition-crash.html`
- `external/wpt/css/css-pseudo/file-selector-button-display-none-overflow-crash.html`
- `external/wpt/css/css-pseudo/svg-text-selection-shadow.html`
- `external/wpt/css/css-pseudo/text-selection.html`
- `external/wpt/css/css-pseudo/selection-link-001.html`
- `external/wpt/css/css-pseudo/spelling-error-005-crash.html`
- `external/wpt/css/css-pseudo/pseudo-replaced-elements.html`
- `external/wpt/css/css-pseudo/svg-text-selection-fill-only.html`
- `external/wpt/css/css-pseudo/marker-content-001.html`
- `external/wpt/css/css-pseudo/selection-background-color-001.html`
- `external/wpt/css/css-pseudo/first-letter-capitalize-supplementary-char.html`
- `external/wpt/css/css-pseudo/first-letter-before-dynamic-on-block.html`
- `external/wpt/css/css-pseudo/first-line-line-height-001.html`
- `external/wpt/css/css-pseudo/firefox-bug-1907238-crash.html`
- `external/wpt/css/css-pseudo/first-letter-bidi-pre-crash.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-scroll-button.html`
- `external/wpt/css/css-pseudo/marker-word-spacing.html`
- `external/wpt/css/css-pseudo/first-letter-003.html`
- `external/wpt/css/css-pseudo/first-line-with-out-of-flow-and-nested-div.html`
- `external/wpt/css/css-pseudo/highlight-styling-005.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-001a.html`
- `external/wpt/css/css-pseudo/highlight-painting-005-crash.html`
- `external/wpt/css/css-pseudo/active-selection-012.html`
- `external/wpt/css/css-pseudo/marker-variable.html`
- `external/wpt/css/css-pseudo/marker-text-align-001.html`
- `external/wpt/css/css-pseudo/before-in-display-none-thcrash.html`
- `external/wpt/css/css-pseudo/selection-originating-strikethrough-order.html`
- `external/wpt/css/css-pseudo/first-line-remove-focused-input-crash.html`
- `external/wpt/css/css-pseudo/target-text-text-decoration-001.html`
- `external/wpt/css/css-pseudo/selection-underline-position.html`
- `external/wpt/css/css-pseudo/marker-intrinsic-contribution-001.html`
- `external/wpt/css/css-pseudo/marker-list-style-position.html`
- `external/wpt/css/css-pseudo/marker-content-005.html`
- `external/wpt/css/css-pseudo/first-letter-crash.html`
- `external/wpt/css/css-pseudo/marker-content-003b.html`
- `external/wpt/css/css-pseudo/relative-box-order-of-pseudo-elements.html`
- `external/wpt/css/css-pseudo/before-after-dynamic-custom-property-001.html`
- `external/wpt/css/css-pseudo/active-selection-011.html`
- `external/wpt/css/css-pseudo/marker-font-variant-numeric-normal-ref.html`
- `external/wpt/css/css-pseudo/selection-over-highlight-001.html`
- `external/wpt/css/css-pseudo/target-text-004.html`
- `external/wpt/css/css-pseudo/svg-text-selection-stroke-only.html`
- `external/wpt/css/css-pseudo/marker-text-transform-default.html`
- `external/wpt/css/css-pseudo/first-letter-text-and-display-change.html`
- `external/wpt/css/css-pseudo/first-letter-skip-marker.html`
- `external/wpt/css/css-pseudo/marker-content-010.html`
- `external/wpt/css/css-pseudo/events-on-pseudo-element-mutation.tentative.html`
- `external/wpt/css/css-pseudo/active-selection-051.html`
- `external/wpt/css/css-pseudo/first-line-select-crash.html`
- `external/wpt/css/css-pseudo/chrome-bug-1299142-crash.html`
- `external/wpt/css/css-pseudo/first-line-animate.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-004.html`
- `external/wpt/css/css-pseudo/get-computed-style-crash.html`
- `external/wpt/css/css-pseudo/highlight-styling-002.html`
- `external/wpt/css/css-pseudo/marker-inherit-values.html`
- `external/wpt/css/css-pseudo/textpath-selection-011.html`
- `external/wpt/css/css-pseudo/first-letter-punctuation-and-space.html`
- `external/wpt/css/css-pseudo/backdrop-pseudo-element-click.html`
- `external/wpt/css/css-pseudo/scroll-button-pseudo-element-click.html`
- `external/wpt/css/css-pseudo/svg-text-selection-transparent-background.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-geometry-edge-cases.tentative.html`
- `external/wpt/css/css-pseudo/first-line-with-before-after.html`
- `external/wpt/css/css-pseudo/marker-content-003.html`
- `external/wpt/css/css-pseudo/marker-font-variant-numeric-default-ref.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-001.html`
- `external/wpt/css/css-pseudo/first-line-below-float.html`
- `external/wpt/css/css-pseudo/marker-content-023.html`
- `external/wpt/css/css-pseudo/input-element-pseudo-open-click.optional.html`
- `external/wpt/css/css-pseudo/first-letter-hi-002.html`
- `external/wpt/css/css-pseudo/spelling-error-006.html`
- `external/wpt/css/css-pseudo/active-selection-031.html`
- `external/wpt/css/css-pseudo/active-selection-054.html`
- `external/wpt/css/css-pseudo/target-text-dynamic-003.html`
- `external/wpt/css/css-pseudo/selection-universal-shadow-dom.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-convertPoint.tentative.html`
- `external/wpt/css/css-pseudo/events-on-pseudo-element-shadow-dom.html`
- `external/wpt/css/css-pseudo/selection-originating-underline-order.html`
- `external/wpt/css/css-pseudo/target-text-dynamic-001.html`
- `external/wpt/css/css-pseudo/target-text-text-decoration-currentcolor.html`
- `external/wpt/css/css-pseudo/marker-overflow-wrap.html`
- `external/wpt/css/css-pseudo/first-letter-and-whitespace.html`
- `external/wpt/css/css-pseudo/selection-transparent-text-ua-background.html`
- `external/wpt/css/css-pseudo/marker-content-008.tentative.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-selectorText.html`
- `external/wpt/css/css-pseudo/first-line-change-inline-color.html`
- `external/wpt/css/css-pseudo/target-text-009.html`
- `external/wpt/css/css-pseudo/marker-display-dynamic-001.html`
- `external/wpt/css/css-pseudo/first-letter-exclude-inline-child-marker.html`
- `external/wpt/css/css-pseudo/marker-content-020.html`
- `external/wpt/css/css-pseudo/target-text-shadow-vertical.html`
- `external/wpt/css/css-pseudo/first-line-inherited.html`
- `external/wpt/css/css-pseudo/before-after-marker-sheet-dynamic.html`
- `external/wpt/css/css-pseudo/marker-font-variant-numeric-normal.html`
- `external/wpt/css/css-pseudo/first-line-replaced-001.html`
- `external/wpt/css/css-pseudo/placeholder-as-multicol-crash.html`
- `external/wpt/css/css-pseudo/first-line-on-list-item-with-block-children.html`
- `external/wpt/css/css-pseudo/outside-marker-paint-order.html`
- `external/wpt/css/css-pseudo/placeholder-vertical-align.html`
- `external/wpt/css/css-pseudo/highlight-painting-shadows-horizontal.html`
- `external/wpt/css/css-pseudo/first-line-font-relative-units-001.html`
- `external/wpt/css/css-pseudo/selection-background-color-non-applicable-properties.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-002.html`
- `external/wpt/css/css-pseudo/first-letter-input-textarea.tentative.html`
- `external/wpt/css/css-pseudo/first-line-allowed-properties.html`
- `external/wpt/css/css-pseudo/highlight-painting-soft-hyphens-001.html`
- `external/wpt/css/css-pseudo/before-dynamic-display-none.html`
- `external/wpt/css/css-pseudo/marker-tab-size.html`
- `external/wpt/css/css-pseudo/selection-background-color-revert.html`
- `external/wpt/css/css-pseudo/first-letter-list-item-dynamic-001.html`
- `external/wpt/css/css-pseudo/first-line-with-inline-block-before.html`
- `external/wpt/css/css-pseudo/marker-color.html`
- `external/wpt/css/css-pseudo/placeholder-input-dynamic-crash.html`
- `external/wpt/css/css-pseudo/marker-text-decoration-skip-ink.html`
- `external/wpt/css/css-pseudo/marker-line-height.html`
- `external/wpt/css/css-pseudo/marker-content-016.html`
- `external/wpt/css/css-pseudo/active-selection-016.html`
- `external/wpt/css/css-pseudo/selection-transparent-text-author-background.html`
- `external/wpt/css/css-pseudo/marker-display-computed.html`
- `external/wpt/css/css-pseudo/highlight-styling-001.html`
- `external/wpt/css/css-pseudo/before-as-flex-container.html`
- `external/wpt/css/css-pseudo/target-text-010.html`
- `external/wpt/css/css-pseudo/file-selector-button-after-part.html`
- `external/wpt/css/css-pseudo/selection-link-002.html`
- `external/wpt/css/css-pseudo/placeholder-excluded-properties.html`
- `external/wpt/css/css-pseudo/marker-content-024.html`
- `external/wpt/css/css-pseudo/first-line-with-out-of-flow-and-nested-span.html`
- `external/wpt/css/css-pseudo/marker-variable-computed-style.html`
- `external/wpt/css/css-pseudo/marker-content-015.html`
- `external/wpt/css/css-pseudo/chrome-486467574.html`
- `external/wpt/css/css-pseudo/highlight-painting-004.html`
- `external/wpt/css/css-pseudo/highlight-styling-003.html`
- `external/wpt/css/css-pseudo/backdrop-animate.html`
- `external/wpt/css/css-pseudo/first-line-inherited-no-transition.html`
- `external/wpt/css/css-pseudo/marker-text-emphasis.html`
- `external/wpt/css/css-pseudo/marker-line-break.html`
- `external/wpt/css/css-pseudo/spelling-error-004-crash.html`
- `external/wpt/css/css-pseudo/first-letter-first-line-dynamic-001-crash.html`
- `external/wpt/css/css-pseudo/first-letter-float-insert-text-before.html`
- `external/wpt/css/css-pseudo/marker-hyphens.html`
- `external/wpt/css/css-pseudo/marker-content-002.html`
- `external/wpt/css/css-pseudo/first-letter-hi-001.html`
- `external/wpt/css/css-pseudo/target-text-002.html`
- `external/wpt/css/css-pseudo/events-on-pseudo-element.tentative.html`
- `external/wpt/css/css-pseudo/chrome-first-letter-inside-replaced-crash.html`
- `external/wpt/css/css-pseudo/first-letter-and-sibling-display-change.html`
- `external/wpt/css/css-pseudo/marker-and-other-pseudo-elements.html`
- `external/wpt/css/css-pseudo/target-text-011.html`
- `external/wpt/css/css-pseudo/first-letter-before-dynamic-punctuation.html`
- `external/wpt/css/css-pseudo/first-letter-require-first-formatted-line.html`
- `external/wpt/css/css-pseudo/first-line-with-inline-block.html`
- `external/wpt/css/css-pseudo/first-letter-002.html`
- `external/wpt/css/css-pseudo/selection-link-003.html`
- `external/wpt/css/css-pseudo/highlight-painting-002.html`
- `external/wpt/css/css-pseudo/first-line-with-out-of-flow.html`
- `external/wpt/css/css-pseudo/first-letter-exclude-inline-marker.html`
- `external/wpt/css/css-pseudo/first-line-opacity-001-ref.html`
- `external/wpt/css/css-pseudo/first-letter-005.html`
- `external/wpt/css/css-pseudo/highlight-painting-shadows-vertical.html`
- `external/wpt/css/css-pseudo/active-selection-052.html`
- `external/wpt/css/css-pseudo/marker-text-shadow.html`
- `external/wpt/css/css-pseudo/marker-content-022.html`
- `external/wpt/css/css-pseudo/first-letter-skip-empty-span-nested.html`
- `external/wpt/css/css-pseudo/first-line-input-image-crash.html`
- `external/wpt/css/css-pseudo/highlight-z-index-001.html`
- `external/wpt/css/css-pseudo/target-text-007.html`
- `external/wpt/css/css-pseudo/marker-computed-size.html`
- `external/wpt/css/css-pseudo/active-selection-018.html`
- `external/wpt/css/css-pseudo/first-letter-width.html`
- `external/wpt/css/css-pseudo/target-text-dynamic-002.html`
- `external/wpt/css/css-pseudo/marker-content-021.html`
- `external/wpt/css/css-pseudo/before-preceding-whitespace-dynamic.html`
- `external/wpt/css/css-pseudo/first-line-single-character-font-size.html`
- `external/wpt/css/css-pseudo/marker-text-align-002.html`
- `external/wpt/css/css-pseudo/first-letter-opacity-001.html`
- `external/wpt/css/css-pseudo/highlight-styling-004.html`
- `external/wpt/css/css-pseudo/pseudo-element-removal.html`
- `external/wpt/css/css-pseudo/marker-content-006.html`
- `external/wpt/css/css-pseudo/first-letter-insert-text-node-dynamic.html`
- `external/wpt/css/css-pseudo/marker-content-017.html`
- `external/wpt/css/css-pseudo/marker-hit-testing.html`
- `external/wpt/css/css-pseudo/first-letter-allowed-properties.html`
- `external/wpt/css/css-pseudo/active-selection-053.html`
- `external/wpt/css/css-pseudo/first-letter-skip-empty-span.html`
- `external/wpt/css/css-pseudo/target-text-005.html`
- `external/wpt/css/css-pseudo/first-letter-trailing-punctuation.html`
- `external/wpt/css/css-highlight-api/highlight-text-across-elements.html`
- `external/wpt/css/css-highlight-api/highlight-text.html`
- `external/wpt/css/css-highlight-api/custom-highlight-universal-painting-001.html`
- `external/wpt/css/css-highlight-api/highlight-image.html`
- `external/wpt/css/css-highlight-api/highlight-text-replace.html`
- `external/wpt/css/css-highlight-api/custom-highlight-universal-inheritance-computed.html`
- `external/wpt/css/css-highlight-api/Highlight-invalid-static-range-crash.html`
- `external/wpt/css/css-highlight-api/Highlight-iteration.html`
- `external/wpt/css/css-highlight-api/idlharness.window.html`
- `external/wpt/css/css-highlight-api/highlight-fallback-not-tinted.html`
- `external/wpt/css/css-highlight-api/range-index-typed-om.tentative.html`
- `external/wpt/css/css-highlight-api/highlight-text-dynamic.html`
- `external/wpt/css/css-highlight-api/custom-highlight-escaped-star-001.html`
- `external/wpt/css/css-highlight-api/highlight-image-currentcolor.html`
- `external/wpt/css/css-highlight-api/custom-highlight-universal-parsing-and-computed-style.html`
- `external/wpt/css/css-highlight-api/highlight-image-stacked.html`
- `external/wpt/css/css-highlight-api/custom-highlight-universal-inheritance-001.html`
- `external/wpt/css/css-highlight-api/HighlightRegistry-maplike-tampered-Map-prototype.html`
- `external/wpt/css/css-highlight-api/historical.window.html`
- `external/wpt/css/css-highlight-api/custom-highlight-universal-painting-002.html`
- `external/wpt/css/css-highlight-api/highlight-pseudo-computed.html`
- `external/wpt/css/css-highlight-api/HighlightRegistry-highlightsFromPoint.html`
- `external/wpt/css/css-highlight-api/Highlight-setlike-tampered-Set-prototype.html`
- `external/wpt/css/css-highlight-api/HighlightRegistry-iteration.html`
- `external/wpt/css/css-highlight-api/custom-highlight-universal-painting-003.html`
- `external/wpt/css/css-highlight-api/custom-highlight-animation-properties.tentative.html`
- `external/wpt/css/css-highlight-api/custom-highlight-universal-no-named-rule-001.html`
- `external/wpt/css/css-highlight-api/Highlight-setlike.html`
- `external/wpt/css/css-highlight-api/custom-highlight-universal-deep-chain-001.html`
- `external/wpt/css/css-highlight-api/highlight-pseudo-from-font-computed.html`
- `external/wpt/css/css-highlight-api/highlight-text-decorations.html`
- `external/wpt/css/css-highlight-api/HighlightRegistry-maplike.html`
- `external/wpt/css/css-highlight-api/crashtests/highlight-first-letter-float-crash.html`
- `external/wpt/css/css-highlight-api/crashtests/highlight-image-multiple-crash.html`
- `external/wpt/css/css-highlight-api/crashtests/firefox-bug-2088486.html`
- `external/wpt/css/css-highlight-api/crashtests/highlight-overlap-with-aria-invalid-crash.html`
- `external/wpt/css/css-highlight-api/custom-highlight-universal-no-named-rule-002.html`
- `external/wpt/css/css-highlight-api/custom-highlight-universal-escaped-star.html`
- `external/wpt/css/css-highlight-api/highlight-priority-painting.html`
- `external/wpt/css/css-highlight-api/HighlightRegistry-iteration-with-modifications.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-010.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-container-metrics-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-021.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-two-highlights-same-range-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-font-metrics-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-text-decoration-fractional-001.html`
- `external/wpt/css/css-highlight-api/painting/invalidation/css-highlight-invalidation-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-016.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-selection-text-decoration-currentcolor.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-003.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-dynamic-logical-metrics-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-dynamic-container-metrics-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-invalidation-007.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-two-highlights-same-range-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-iframe-006.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-inheritance-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-user-select-none.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-iframe-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-priority-text-decoration-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-container-metrics-004.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-014.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-020.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-below-selection-transparency.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-008.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-insert-node-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-004.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-prioritization-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-staticrange-005.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-container-metrics-005.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-006.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-container-metrics-006.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-invalidation-006.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-invalidation-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-text-shadow-invalidation.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-prioritization-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-text-decoration-fractional-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-inheritance-003.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-005.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-text-decoration-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-insert-node-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-019.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-text-shadow.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-logical-metrics-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-017.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-staticrange-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-invalidation-004.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-iframe-003.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-overlapping-highlights-003.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-below-target-text.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-prioritization-004.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-text-decoration-dynamic-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-dynamic-container-metrics-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-anonymous-block-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-dynamic-container-metrics-005.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-009.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-invalidation-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-dynamic-container-metrics-004.html`
- `external/wpt/css/css-highlight-api/painting/css-target-text-decoration-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-invalidation-003.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-inheritance-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-font-metrics-004.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-dynamic-container-metrics-003.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-iframe-004.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-overlapping-highlights-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-staticrange-006.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-prioritization-003.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-font-metrics-005.html`
- `external/wpt/css/css-highlight-api/painting/css-highlight-painting-underline-offset-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-018.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-container-metrics-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-staticrange-003.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-below-selection.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-overlapping-highlights-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-dynamic-viewport-metrics-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-dynamic-font-metrics-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-container-metrics-003.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-iframe-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-015.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-004-2.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-011.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-display-types.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-staticrange-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-012.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-staticrange-004.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-invalidation-005.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-dynamic-viewport-metrics-first-line-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-007.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-logical-metrics-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-line-wrap-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-font-metrics-003.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-font-metrics-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-glyph-overhang-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-iframe-005.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-013.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-vertical-writing-mode-001.html`
- `external/wpt/css/css-highlight-api/Highlight-iteration-with-modifications.html`
- `external/wpt/css/css-highlight-api/range-index-parsing.tentative.html`
- `external/wpt/css/css-highlight-api/Highlight-multiple-type-attribute.html`
- `external/wpt/css/css-highlight-api/HighlightRegistry-highlightsFromPoint-ranges.html`
- `external/wpt/css/css-highlight-api/highlight-text-cascade.html`
- `external/wpt/css/css-highlight-api/highlight-priority.html`
- `external/wpt/css/css-highlight-api/highlight-pseudo-parsing.html`
- `external/wpt/css/css-highlight-api/Highlight-type-attribute.tentative.html`
- `external/wpt/css/css-highlight-api/highlight-opacity-computed.tentative.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-08.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-36.html`
- `external/wpt/html/dom/elements/global-attributes/id-name-specialcase.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-33.html`
- `external/wpt/html/dom/elements/global-attributes/translate-inherit-no-parent-element.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-isolate.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-set.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-19.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-26.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute-document-element-replacement.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute-shadow.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-39.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-34.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-23.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-bdi-L.html`
- `external/wpt/html/dom/elements/global-attributes/lang-xyzzy.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-004.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-011.html`
- `external/wpt/html/dom/elements/global-attributes/id-attribute.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-18.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-bdi-R.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-get.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-09.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-binding.window.html`
- `external/wpt/html/dom/elements/global-attributes/lang-xmllang-01.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-008.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-007.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-13.html`
- `external/wpt/html/dom/elements/global-attributes/dir-assorted.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-41.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-03.html`
- `external/wpt/html/dom/elements/global-attributes/dataset.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-006.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-27.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-21.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-07.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-42.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-28.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/custom-attrs.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-002.html`
- `external/wpt/html/dom/elements/global-attributes/data_unicode_attr.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-010.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-04.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-32.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-17.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-20.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-replace.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-011.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-35.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir_auto-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-007.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-style-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-008.html`
- `external/wpt/html/dom/elements/global-attributes/translate-non-html-translation-mode.html`
- `external/wpt/html/dom/elements/global-attributes/document-dir.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-textarea-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-30.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-15.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-012.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-enumeration.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-get-invalid-names.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-31.html`
- `external/wpt/html/dom/elements/global-attributes/id-name.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-script-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/translate-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-textContent.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-16.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-001.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-style-L.html`
- `external/wpt/html/dom/elements/global-attributes/classlist-nonstring.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-38.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-R.html`
- `external/wpt/html/dom/elements/global-attributes/mapped-attribute-adopt-001.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-40.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-02.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-10.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-not-changed-text-input-typing.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-delete.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-div-append-child.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-009.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-14.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-script-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-003.html`
- `external/wpt/html/dom/elements/global-attributes/dir-bdi-script.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir_auto-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-24.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-11.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-12.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-05.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-01.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-changes.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-010.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-25.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-29.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-06.html`
- `external/wpt/html/dom/elements/global-attributes/style-01.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-009.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-005.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-22.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-37.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-dataChange.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-slots-directionality.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-prototype.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-textarea-L.html`
- `external/wpt/html/dom/elements/global-attributes/cdata-dir_auto.html`
- `external/wpt/html/dom/elements/name-content-attribute-and-property.html`
- `external/wpt/html/dom/elements/elements-in-the-dom/click-in-progress-flag.html`
- `external/wpt/html/dom/elements/elements-in-the-dom/historical.html`
- `external/wpt/html/dom/elements/images/bypass-cache-revalidation.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-zero-size-svg.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/getter-first-letter-marker-multicol.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-setter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/dynamic-getter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/getter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-whitespace-pre-line.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/outertext-setter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/multiple-text-nodes.window.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-domnoderemoved-crash.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-optgroup-document-child-crash.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-svg-never-rendered.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-006b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-006c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-008a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-007c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-003c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-007b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-009a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-009b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-007a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-001c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-006a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-005b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-004b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-001b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-001a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-003b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-002b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-004a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-002c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-008c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-005c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-004c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-005a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-009c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-002a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-003a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-008b.html`
- `external/wpt/html/dom/aria-attribute-reflection.html`
- `external/wpt/html/dom/reflection-forms-weekmonth.html`
- `external/wpt/html/dom/self-origin.any.html`
- `external/wpt/html/dom/self-origin.any.worker.html`
- `external/wpt/html/dom/access-key-label.html`
- `external/wpt/html/dom/aria-element-reflection-disconnected.html`
- `external/wpt/html/dom/reflection-metadata.html`
- `external/wpt/html/dom/historical.html`
- `external/wpt/html/dom/reflection-embedded.html`
- `external/wpt/html/dom/idlharness.any.worker.html`
- `external/wpt/html/dom/directionality/bdi-element-invalid-dir.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-img-name-removed.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-null-undef-xhtml.xhtml`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-null-undef.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-case-xhtml.xhtml`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-same.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-interface.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-namespace.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-case.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-newelements.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-namespace-xhtml.xhtml`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-liveness.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-id.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-newelements-xhtml.xhtml`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-param-xhtml.xhtml`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-id-xhtml.xhtml`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-param.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-02.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.embeds-document.plugins-01.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-supported-property-names-order.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-08.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.title-08.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.head-01.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/Document.body.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.links.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.title-07.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-sandboxed-iframe.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.title-01.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-names.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-empty-name-dynamic-crash.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-setattribute-attr-mutation.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.head-02.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.title-04.xhtml`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-03.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-insertion-attr-mutation.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-adoption.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/Document.getElementsByClassName-null-undef.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-01.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.title-05.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/Element.getElementsByClassName-null-undef.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.title-not-in-html-svg.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/Document.currentScript.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-tree-order.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-img-name-added-cached-list.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-img-name-added.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-06.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.title-06.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-img-name-dynamic.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-07.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.forms.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-tree-transitions.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-04.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.scripts.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.title-09.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.title-03.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByClassName-same.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.images.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-no-shadowing.tentative.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-05.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.title-02.xhtml`
- `external/wpt/html/dom/documents/resource-metadata-management/document-readyState.html`
- `external/wpt/html/dom/documents/resource-metadata-management/document-compatmode-04.xhtml`
- `external/wpt/html/dom/documents/resource-metadata-management/document-compatmode-01.html`
- `external/wpt/html/dom/documents/resource-metadata-management/document-lastModified.html`
- `external/wpt/html/dom/documents/resource-metadata-management/document-compatmode-05.xhtml`
- `external/wpt/html/dom/documents/resource-metadata-management/document-compatmode-02.html`
- `external/wpt/html/dom/documents/resource-metadata-management/document-promises-with-document-open.tentative.html`
- `external/wpt/html/dom/documents/resource-metadata-management/document-compatmode-06.xhtml`
- `external/wpt/html/dom/documents/resource-metadata-management/document-compatmode-03.html`
- `external/wpt/html/dom/documents/resource-metadata-management/load-event-after-readystatechange-starts-load.html`
- `external/wpt/html/dom/documents/resource-metadata-management/document-promises.tentative.html`
- `external/wpt/html/dom/documents/resource-metadata-management/document-cookie.html`
- `external/wpt/html/dom/documents/resource-metadata-management/document-lastModified-01.html`
- `external/wpt/html/dom/aria-element-reflection.html`
- `external/wpt/html/dom/reflection-tabular.html`
- `external/wpt/html/dom/reflection-forms.html`
- `external/wpt/html/dom/idlharness.https.html?include=(Document|Window)`
- `external/wpt/html/dom/reflection-grouping.html`
- `external/wpt/html/dom/usvstring-reflection.https.html`
- `external/wpt/html/dom/aria-attribute-reflection-enumerated.tentative.html`
- `external/wpt/html/dom/reflection-misc.html`
- `external/wpt/html/dom/idlharness.https.html?include=HTML.+`
- `external/wpt/html/dom/aria-attribute-reflection.tentative.html`
- `external/wpt/html/dom/reflection-text.html`
- `external/wpt/html/dom/aria-element-reflection-labelledby.html`
- `external/wpt/html/dom/reflection-overridden-methods.html`
- `external/wpt/html/dom/self-origin.sub.html`
- `external/wpt/html/dom/reflection-obsolete.html`
- `external/wpt/html/dom/reflection-sections.html`
- `external/wpt/html/dom/partial-updates/tentative/template-for-case-sensitive.html`
- `external/wpt/html/dom/partial-updates/tentative/template-for-mutation-observer.html`
- `external/wpt/html/dom/partial-updates/tentative/template-for-case-sensitive-dom-inserted.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/src-csp.sub.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/src-sri.sub.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/src-parser-blocking.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/src-csp-cors.sub.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/sanitize-default.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/src-nonce.sub.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/src-streaming.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/src-referrerpolicy.sub.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/src-mime-type.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/src-non-html-target.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/sanitize-unsafe.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/sanitize-regular.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/src-cancel.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/streaming-target-marker-removed.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/sanitize-nested.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-014.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-018.html`
- `external/wpt/html/dom/render-blocking/tentative/module-stylesheet-parser-ordering.html`
- `external/wpt/html/dom/render-blocking/tentative/module-stylesheet-link-unblocks-rendering.optional.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-022.html`
- `external/wpt/html/dom/render-blocking/parser-inserted-module-script.html`
- `external/wpt/html/dom/render-blocking/parser-inserted-style-element.html`
- `external/wpt/html/dom/render-blocking/remove-element-unblocks-rendering.optional.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-025.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-013.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-023.html`
- `external/wpt/html/dom/render-blocking/render-blocking-during-update-the-rendering-crash.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-005.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-009.html`
- `external/wpt/html/dom/render-blocking/parser-blocking-script.html`
- `external/wpt/html/dom/render-blocking/blocking-idl-attr.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-021.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-004.html`
- `external/wpt/html/dom/render-blocking/expect-parser-associated-form.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-015.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-044.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-031.html`
- `external/wpt/html/dom/render-blocking/link-rel-expect-shadow-link-document-target-parser.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-017.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-029.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-016.html`
- `external/wpt/html/dom/render-blocking/script-inserted-stylesheet-link.html`
- `external/wpt/html/dom/render-blocking/parser-inserted-defer-script.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-042.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-007.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-019.html`
- `external/wpt/html/dom/render-blocking/remove-attr-unblocks-rendering.optional.html`
- `external/wpt/html/dom/render-blocking/link-rel-expect-shadow-link-shadow-target-script.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-039.html`
- `external/wpt/html/dom/render-blocking/remove-attr-script-keeps-blocking.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-026.html`
- `external/wpt/html/dom/render-blocking/non-render-blocking-scripts.optional.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-010.html`
- `external/wpt/html/dom/render-blocking/link-rel-expect-supported.html`
- `external/wpt/html/dom/render-blocking/link-rel-expect-shadow-link-document-target-script.html`
- `external/wpt/html/dom/render-blocking/script-inserted-style-element.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-036.html`
- `external/wpt/html/dom/render-blocking/remove-attr-stylesheet-link-keeps-blocking.html`
- `external/wpt/html/dom/render-blocking/remove-pending-async-render-blocking-script.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-020.html`
- `external/wpt/html/dom/render-blocking/parser-inserted-stylesheet-link.html`
- `external/wpt/html/dom/render-blocking/remove-attr-style-keeps-blocking.html`
- `editing/pasteboard/copy-null-characters.html`
- `editing/pasteboard/drag-list-item.html`
- `editing/pasteboard/smart_paste.html`
- `editing/pasteboard/4840662.html`
- `editing/pasteboard/paste_select_element.html`
- `editing/pasteboard/paste-xml.xhtml`
- `editing/pasteboard/pasting-tabs.html`
- `editing/pasteboard/drag-and-drop-inputimage-contenteditable.html`
- `editing/pasteboard/drag-drop-input-textarea.html`
- `editing/pasteboard/paste-list-004.html`
- `editing/pasteboard/cut-copy-contenteditable-false-boundary.html`
- `editing/pasteboard/paste-image-twice.html`
- `editing/pasteboard/drag-selected-image-to-contenteditable.html`
- `editing/pasteboard/contenteditable-pre-2.html`
- `editing/pasteboard/paste-event-only-once.html`
- `editing/pasteboard/paste-at-end-of-node-followed-by-inline-element.html`
- `editing/pasteboard/data-transfer-items.html`
- `editing/pasteboard/paste-without-nesting.html`
- `editing/pasteboard/drag-and-drop-objectimage-contenteditable.html`
- `editing/pasteboard/dataTransfer-setData-getData.html`
- `editing/pasteboard/drag-drop-modifies-page.html`
- `editing/pasteboard/paste-blockquote-into-blockquote.html`
- `editing/pasteboard/copy-paste-first-line-in-textarea.html`
- `editing/pasteboard/insert-font-with-size-and-css.html`
- `editing/pasteboard/clipboard-event-targets-noneditable-focused-elements.html`
- `editing/pasteboard/paste_text.html`
- `editing/pasteboard/drag-drop-url-text.html`
- `editing/pasteboard/pasting-empty-html-falls-back-to-text.html`
- `editing/pasteboard/paste-text-010.html`
- `editing/pasteboard/paste-event-target-outside-textarea.html`
- `editing/pasteboard/extended_table_selection.html`
- `editing/pasteboard/get-data-text-plain-drop.html`
- `editing/pasteboard/do-not-copy-unnecessary-styles.html`
- `editing/pasteboard/paste_with_spaces.html`
- `editing/pasteboard/block-wrappers-necessary.html`
- `editing/pasteboard/drag-drop-to-data-url.html`
- `editing/pasteboard/5078739.html`
- `editing/pasteboard/paste-table-cells.html`
- `editing/pasteboard/drag-drop-url-to-textonly-editable-div.html`
- `editing/pasteboard/pasting-word-in-div-extra-line.html`
- `editing/pasteboard/paste-into-blockquote-with-document-font-color.html`
- `editing/pasteboard/paste_plain_text_to_newlines.html`
- `editing/pasteboard/select-element-1.html`
- `editing/pasteboard/paste-before-tab-span.html`
- `editing/pasteboard/style-from-rules.html`
- `editing/pasteboard/can-read-in-copy-and-cut-events.html`
- `editing/pasteboard/newlines-around-floating-or-positioned.html`
- `editing/pasteboard/do-not-copy-unnecessary-styles-2.html`
- `editing/pasteboard/5665299.html`
- `editing/pasteboard/onpaste-text-html.html`
- `editing/pasteboard/innerText-inline-table.html`
- `editing/pasteboard/selectall-copy-list-with-block.html`
- `editing/pasteboard/paste_match_style.html`
- `editing/pasteboard/cut-paste-formatting-tag.html`
- `editing/pasteboard/text-selection.html`
- `editing/pasteboard/4242293.html`
- `editing/pasteboard/cut-text-001.html`
- `editing/pasteboard/drag-and-drop-svg-use-sanitize.html`
- `editing/pasteboard/paste-text-at-tabspan-001.html`
- `editing/pasteboard/paste-text-016.html`
- `editing/pasteboard/copy-paste-pre-line-content.html`
- `editing/pasteboard/6018653.html`
- `editing/pasteboard/copy_crossing_editing_boundary.html`
- `editing/pasteboard/paste-multiline-plain-text-into-table-cell.html`
- `editing/pasteboard/paste-table-003.html`
- `editing/pasteboard/paste-sanitize-crash-1.html`
- `editing/pasteboard/set_data_typeof_return.html`
- `editing/pasteboard/paste-unrendered-select.html`
- `editing/pasteboard/pasting-object.html`
- `editing/pasteboard/smart-paste-003-trailing-whitespace.html`
- `editing/pasteboard/styled-element-markup.html`
- `editing/pasteboard/drop-link.html`
- `editing/pasteboard/paste-text-with-style-2.html`
- `editing/pasteboard/smart-drag-drop.html`
- `editing/pasteboard/clipboard-customData.html`
- `editing/pasteboard/5480736.html`
- `editing/pasteboard/drop-text-without-selection.html`
- `editing/pasteboard/copy_ending_at_end_of_block.html`
- `editing/pasteboard/paste_line_endings.html`
- `editing/pasteboard/drag-drop-dead-frame.html`
- `editing/pasteboard/replacement-fragment-remove-unrendered-node-crash.html`
- `editing/pasteboard/paste-table-001.html`
- `editing/pasteboard/copy-crash-with-extraneous-attribute.html`
- `editing/pasteboard/bad-placeholder.html`
- `editing/pasteboard/copy-display-none.html`
- `editing/pasteboard/paste-drop-linebreak-into-text-input.html`
- `editing/pasteboard/drop-text-events-sideeffect.html`
- `editing/pasteboard/copy-cut-paste-supported.html`
- `editing/pasteboard/5521237.html`
- `editing/pasteboard/copy_and_paste_with_link.html`
- `editing/pasteboard/clipboard-image-paste-types.html`
- `editing/pasteboard/copy_image_and_select.html`
- `editing/pasteboard/paste-visible-script.html`
- `editing/pasteboard/merge-end-blockquote.html`
- `editing/pasteboard/clipboard-event-targets-visible-unfocused-selection.html`
- `editing/pasteboard/drag-drop-iframe-refresh-crash.html`
- `editing/pasteboard/insert-font-weight2.html`
- `editing/pasteboard/paste-pre-001.html`
- `editing/pasteboard/paste-and-sanitize.html`
- `editing/pasteboard/drag-drop-copy-text.html`
- `editing/pasteboard/paste-pre-002.html`
- `editing/pasteboard/paste-noscript.html`
- `editing/pasteboard/paste-list-001.html`
- `editing/pasteboard/drag-drop-input-in-svg.svg`
- `editing/pasteboard/4947130.html`
- `editing/pasteboard/paste-delete-insertion-position-skip-paragraph.html`
- `editing/pasteboard/5780697-1.html`
- `editing/pasteboard/copy-text-with-backgroundcolor.html`
- `editing/pasteboard/paste-noplugin.html`
- `editing/pasteboard/copy-in-password-field.html`
- `editing/pasteboard/paste-list-003.html`
- `editing/pasteboard/paste-text-at-tabspan-003.html`
- `editing/pasteboard/paste-list-002.html`
- `editing/pasteboard/contenteditable-pre.html`
- `editing/pasteboard/insert-u-with-text-decoration-none.html`
- `editing/pasteboard/drag-drop-list.html`
- `editing/pasteboard/copy-cut-paste-keyevent.html`
- `editing/pasteboard/copy-without-common-block-crash.html`
- `editing/pasteboard/copy_and_paste_with_block_style.html`
- `editing/pasteboard/copy_and_paste_with_colored_text.html`
- `editing/pasteboard/onpaste-text-html-types.html`
- `editing/pasteboard/paste-after-inline-style-element.html`
- `editing/pasteboard/paste-text-at-tabspan-002.html`
- `editing/pasteboard/data-transfer-items-drag-drop-string.html`
- `editing/pasteboard/paste-text-with-style-4.html`
- `editing/pasteboard/input-with-visibility-hidden.html`
- `editing/pasteboard/selection-paste-crash.html`
- `editing/pasteboard/paste-newline-in-all-selected-textarea.html`
- `editing/pasteboard/paste-text-with-style-6.html`
- `editing/pasteboard/drop-text-events.html`
- `editing/pasteboard/paste-table-with-empty-last-cell.html`
- `editing/pasteboard/paste-code-in-pre.html`
- `editing/pasteboard/crash-accessing-clipboardData-types.html`
- `editing/pasteboard/copy-backslash-with-euc.html`
- `editing/pasteboard/copy-two-pasteboard-types-both-work.html`
- `editing/pasteboard/7955.html`
- `editing/pasteboard/drop-file-svg.html`
- `editing/pasteboard/drag-drop-url-with-style.html`
- `editing/pasteboard/subframe-dragndrop-1.html`
- `editing/pasteboard/get-data-text-plain-paste.html`
- `editing/pasteboard/can-read-in-dragstart-event.html`
- `editing/pasteboard/copy_and_paste_with_anchor_text.html`
- `editing/pasteboard/smart-paste-in-text-control.html`
- `editing/pasteboard/dragstart-contains-default-content.html`
- `editing/pasteboard/copy-paste-white-space.html`
- `editing/pasteboard/paste-link-stylesheet.html`
- `editing/pasteboard/paste-4039777-fix.html`
- `editing/pasteboard/paste_line_endings_2.html`
- `editing/pasteboard/copy-paste-float.html`
- `editing/pasteboard/paste-with-display-inline-style.html`
- `editing/pasteboard/undoable-fragment-removes.html`
- `editing/pasteboard/merge-start-blockquote.html`
- `editing/pasteboard/no-clipboard-event-to-hidden-selection.html`
- `editing/pasteboard/clipboardData-empty-types-is-not-null.html`
- `editing/pasteboard/drop-inputtext-acquires-style.html`
- `editing/pasteboard/paste-removing-iframe.html`
- `editing/pasteboard/paste-blockquote-into-blockquote-4.html`
- `editing/pasteboard/copy-resolves-urls.html`
- `editing/pasteboard/copy-paste-ruby-text.html`
- `editing/pasteboard/display-block-on-spans.html`
- `editing/pasteboard/paste-sanitize-crash-2.html`
- `editing/pasteboard/drag-prioritizes-draggable-container-over-image.html`
- `editing/pasteboard/file-drag-to-editable.html`
- `editing/pasteboard/5780697-2.html`
- `editing/pasteboard/copy-paste-bidi.html`
- `editing/pasteboard/paste-blockquote-before-blockquote.html`
- `editing/pasteboard/paste-head-contents.html`
- `editing/pasteboard/19644-1.html`
- `editing/pasteboard/paste-text-015.html`
- `editing/pasteboard/paste-text-013.html`
- `editing/pasteboard/5761530-1.html`
- `editing/pasteboard/paste-plaintext-nowrap.html`
- `editing/pasteboard/mathml-sanitizer-bypass.html`
- `editing/pasteboard/pasteboard_with_unfocused_selection.html`
- `editing/pasteboard/input-with-display-none-div.html`
- `editing/pasteboard/block-stylesheet-import-rules.html`
- `editing/pasteboard/drop-text-events-sideeffect-crash.html`
- `editing/pasteboard/paste-blockquote-1.html`
- `editing/pasteboard/copy-paste-ruby-text-with-block.html`
- `editing/pasteboard/data-transfer-items-drag-drop-entry.html`
- `editing/pasteboard/copy-element-with-conflicting-background-color-from-rule.html`
- `editing/pasteboard/paste_plain_text_in_list.html`
- `editing/pasteboard/data-transfer-items-image-png-details.html`
- `editing/pasteboard/paste-text-with-style-5.html`
- `editing/pasteboard/paste-into-table-cell-2.html`
- `editing/pasteboard/file-input-files-access.html`
- `editing/pasteboard/paste-text-with-style-3.html`
- `editing/pasteboard/5761530-2.html`
- `editing/pasteboard/paste-text-with-style.html`
- `editing/pasteboard/mixed_editability.html`
- `editing/pasteboard/paste-noscript-svg.html`
- `editing/pasteboard/merge-start-list.html`
- `editing/pasteboard/page-zoom.html`
- `editing/pasteboard/paste-placeholder-input.html`
- `editing/pasteboard/paste-as-plaintext-only-has-text.html`
- `editing/pasteboard/paste-blockquote-and-paragraph-break.html`
- `editing/pasteboard/files-during-page-drags.html`
- `editing/pasteboard/paste-text-014.html`
- `editing/pasteboard/paste-blockquote-3.html`
- `editing/pasteboard/preserve-line-break-at-end-of-pasted-content.html`
- `editing/pasteboard/paste-into-table-cell.html`
- `editing/pasteboard/5006779.html`
- `editing/pasteboard/line-feed-between-br-and-b-should-not-reorder-pasted-content.html`
- `editing/pasteboard/data-transfer-items-drag-drop-file.html`
- `editing/pasteboard/19644-2.html`
- `editing/pasteboard/quirks-mode-br-1.html`
- `editing/pasteboard/paste-svg-use.html`
- `editing/pasteboard/drag-image-in-about-blank-frame.html`
- `editing/pasteboard/paste-text-events.html`
- `editing/pasteboard/cut-paste-entire-li-content.html`
- `editing/pasteboard/copy_and_paste_unselectable_elements.html`
- `editing/pasteboard/paste_before_placeholder.html`
- `editing/pasteboard/pasting-into-p-should-not-nest-p.html`
- `editing/pasteboard/paste-unstyled-link.html`
- `editing/pasteboard/restore-collapsed-space-for-copy.html`
- `editing/pasteboard/paste-from-excel.html`
- `editing/pasteboard/copy-summary-crash.html`
- `editing/pasteboard/paste-text-017.html`
- `editing/pasteboard/drag-and-drop-image-contenteditable.html`
- `editing/pasteboard/insert-font-weight.html`
- `editing/pasteboard/smart-paste-008.html`
- `editing/pasteboard/extend_table_selection_crash_test.html`
- `editing/pasteboard/paste-blockquote-2.html`
- `editing/pasteboard/paste_text_with_text_transform.html`
- `editing/pasteboard/paste-blockquote-into-blockquote-2.html`
- `editing/pasteboard/copy-paste-underlined.html`
- `editing/pasteboard/paste-blockquote-into-blockquote-3.html`
- `editing/pasteboard/paste-double-nested-blockquote-before-blockquote.html`
- `editing/pasteboard/paste-wrapped-blockquote-into-nonblockquote.html`
- `editing/pasteboard/4744008.html`
- `editing/pasteboard/preserve-underline-color.html`
- `editing/pasteboard/data-transfer-items-image-png.html`
- `editing/pasteboard/copy-standalone-image-escaping.html`
- `editing/pasteboard/4922709.html`
- `editing/pasteboard/copy-crash.html`
- `editing/pasteboard/paste-table-002.html`
- `editing/pasteboard/paste-text-011.html`
- `editing/pasteboard/normalize-nbsp-paste-and-match-style-crash.html`
- `editing/pasteboard/input-field-1.html`
- `editing/pasteboard/avoid-copying-body-with-background.html`
- `editing/pasteboard/paste_div_with_style.html`
- `editing/pasteboard/paste-plaintext-user-select-none.html`
- `editing/pasteboard/paste-text-012.html`
- `wpt_internal/highlight-attribute/edge-cases.html`
- `wpt_internal/highlight-attribute/token-pseudo-element.html`
- `wpt_internal/highlight-attribute/drag.html`
- `wpt_internal/highlight-attribute/find-in-page.tentative.html`
- `wpt_internal/highlight-attribute/reftests/html-script-other.html`
- `wpt_internal/highlight-attribute/reftests/dynamic-tree.html`
- `wpt_internal/highlight-attribute/reftests/js-names.html`
- `wpt_internal/highlight-attribute/reftests/shadow-tree.html`
- `wpt_internal/highlight-attribute/reftests/html-script-json.html`
- `wpt_internal/highlight-attribute/reftests/js-operators.html`
- `wpt_internal/highlight-attribute/reftests/css-declarations.html`
- `wpt_internal/highlight-attribute/reftests/child-element.html`
- `wpt_internal/highlight-attribute/reftests/html.html`
- `wpt_internal/highlight-attribute/reftests/token-language.html`
- `wpt_internal/highlight-attribute/reftests/js-numbers.html`
- `wpt_internal/highlight-attribute/reftests/javascript.html`
- `wpt_internal/highlight-attribute/reftests/js-comments.html`
- `wpt_internal/highlight-attribute/reftests/html-tags.html`
- `wpt_internal/highlight-attribute/reftests/css-numbers.html`
- `wpt_internal/highlight-attribute/reftests/other-elements.html`
- `wpt_internal/highlight-attribute/reftests/css.html`
- `wpt_internal/highlight-attribute/reftests/painting-custom-highlight-priority.html`
- `wpt_internal/highlight-attribute/reftests/html-style.html`
- `wpt_internal/highlight-attribute/reftests/ts-keywords-as-identifiers.html`
- `wpt_internal/highlight-attribute/reftests/css-functions-punctuation.html`
- `wpt_internal/highlight-attribute/reftests/css-comments-strings.html`
- `wpt_internal/highlight-attribute/reftests/properties-not-applied.html`
- `wpt_internal/highlight-attribute/reftests/background-color.html`
- `wpt_internal/highlight-attribute/reftests/color-scheme.html`
- `wpt_internal/highlight-attribute/reftests/painting-selection.html`
- `wpt_internal/highlight-attribute/reftests/editing.html`
- `wpt_internal/highlight-attribute/reftests/painting-target-text.html`
- `wpt_internal/highlight-attribute/reftests/token-cascade.html`
- `wpt_internal/highlight-attribute/reftests/properties-applied.html`
- `wpt_internal/highlight-attribute/reftests/ts-javascript.html`
- `wpt_internal/highlight-attribute/reftests/css-descriptors.tentative.html`
- `wpt_internal/highlight-attribute/reftests/dynamic.html`
- `wpt_internal/highlight-attribute/reftests/css-selectors.html`
- `wpt_internal/highlight-attribute/reftests/js-keywords.html`
- `wpt_internal/highlight-attribute/reftests/js-word-position.html`
- `wpt_internal/highlight-attribute/reftests/typescript.html`
- `wpt_internal/highlight-attribute/reftests/html-script-legacy-types.html`
- `wpt_internal/highlight-attribute/reftests/token-names.html`
- `wpt_internal/highlight-attribute/reftests/html-attributes.html`
- `wpt_internal/highlight-attribute/reftests/originating-element.html`
- `wpt_internal/highlight-attribute/reftests/css-selectors-commas.html`
- `wpt_internal/highlight-attribute/reftests/json.html`
- `wpt_internal/highlight-attribute/reftests/broken-code.html`
- `wpt_internal/highlight-attribute/reftests/scripting-disabled.html`
- `wpt_internal/highlight-attribute/reftests/html-script-type-case.tentative.html`
- `wpt_internal/highlight-attribute/reftests/ts-import-as.html`
- `wpt_internal/highlight-attribute/reftests/json-values.html`
- `wpt_internal/highlight-attribute/reftests/language-names-unsupported.html`
- `wpt_internal/highlight-attribute/reftests/unknown-language.html`
- `wpt_internal/highlight-attribute/reftests/dynamic-text.html`
- `wpt_internal/highlight-attribute/reftests/js-strings.html`
- `wpt_internal/highlight-attribute/reftests/html-comments-doctype.html`
- `wpt_internal/highlight-attribute/reftests/html-script-javascript.html`
- `wpt_internal/highlight-attribute/reftests/token-names-escapes.html`
- `wpt_internal/highlight-attribute/reftests/code-text.html`
- `wpt_internal/highlight-attribute/reftests/ts-types.html`
- `wpt_internal/highlight-attribute/reftests/language-names.html`
- `wpt_internal/highlight-attribute/reftests/css-at-rules.html`
- `wpt_internal/highlight-attribute/reftests/painting-custom-highlight.html`
- `wpt_internal/highlight-attribute/reftests/ts-keywords.html`
- `wpt_internal/highlight-attribute/copy.https.html`
- `wpt_internal/highlight-attribute/dom.html`
- `wpt_internal/highlight-attribute/idl.html`

</details>

### Regressions: Passed

1128 tests ran as expected, 55 didn't: 55 of them also fail without the feature.

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

1198 tests: 1097 passed, 15 skipped, 29 expected failures, 55 known failures, 2 flaky.

#### Didn't pass or didn't run

- `external/wpt/html/dom/render-blocking/tentative/module-stylesheet-link-error-blocks-until-response.html`: **flaky** (FAIL FAIL PASS). Passed on a retry: FAIL FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Rendering waits for the failing module stylesheet response and then unblocks
    assert_equals: First rendering update waits for the 404 module response expected 1 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-pseudo/marker-text-combine-upright-dynamic.html`: **flaky** (FAIL PASS). Passed on a retry: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000283C02103818 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-011.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] changing rel to expect in the head causes it to be blocking
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-008.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] changing media to matching causes link to have an effect
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-001.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] blocking defers frames until full parsing
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/script-inserted-inline-module-with-import.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Script-inserted module script elements with &quot;blocking=render&quot; are render-blocking
    assert_true: Script-inserted render-blocking inline module script should execute before rAF callback expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-006.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] adding &#39;blocking=render&#39; in the head makes it blocking
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-033.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] blocking defers frames until full parsing
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-040.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] blocking defers frames until full parsing
    assert_true: The target element should be present when rendering is unblocked expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-037.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] relative URLs that match this document are OK, regarless of &lt;base&gt;
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-top-of-document.html?top`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-003.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] adding link in the head defers frames
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/parser-inserted-async-script.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Rendering is blocked before render-blocking resources are loaded
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-form-stack-removal.html?nested`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/html/dom/render-blocking/link-rel-expect-link-moved-out-of-shadow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] link moved out of a shadow root is unblocked by a script-inserted target in the document
    assert_true: Rendering waits for the target expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/link-rel-expect-link-moved-into-shadow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] link moved into a shadow root is unblocked by a script-inserted target in the document
    assert_true: Rendering waits for the target expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-insert-named-anchor.html?uncached`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-027.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] unknown href causes the whole document to be blocked (with href changes!)
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/tentative/module-stylesheet-link-classic-to-module-keeps-blocking.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Rendering is blocked before render-blocking resources are loaded
    assert_true: expected true got false
  [FAIL] Render-blocking module stylesheet applies after transitioning from classic
    assert_equals: Module stylesheet applies in the first rendering update expected &quot;rgb(0, 128, 0)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/tentative/script-inserted-module-stylesheet-link.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Rendering is blocked before render-blocking resources are loaded
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `editing/pasteboard/5071074-2.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007DA402E45428 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/dom/render-blocking/parser-inserted-async-inline-module-with-import.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Parser-inserted async inline module script elements with &quot;blocking=render&quot; are render-blocking
    assert_true: Parser-inserted async render-blocking inline module script should execute before rAF callback expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/script-inserted-module-script.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Rendering is blocked before render-blocking resources are loaded
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-034.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] relative URLs that match this document are OK
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/stylesheet-link-href-change-keeps-blocking.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] The stylesheet with the new href applies in the first rendering update
    assert_equals: expected &quot;rgb(255, 0, 0)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `editing/pasteboard/copy-standalone-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007DA40210FBA8 URL: about:blank?reset-web-test</pre>

  </details>
- `editing/pasteboard/copy-image-with-alt-text.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This tests that image alt text makes it to the clipboard. This test requires DRT or WTR. The first two dumps should not include alt text and the third and forth dumps should include alt text.
  Dump of markup 1:
  |   &lt;shadow:root&gt;
  |     &lt;div&gt;
  |       aria-hidden=&quot;true&quot;
  |       id=&quot;clear-button&quot;
  |       pseudo=&quot;-internal-clear-icon&quot;
  |       shadow:pseudoId=&quot;-internal-clear-icon&quot;
  |     &lt;div&gt;
  |       &quot;Here is an emoticon [], some more text [], an empty alt tag [], no alt tag [] and two consecutive images [].&quot;
  |       &lt;br&gt;
  |       &lt;br&gt;
  |         id=&quot;textarea-placeholder-break&quot;
  Dump of markup 2:
  | &lt;div&gt;</pre>

  </details>
- `editing/pasteboard/drag-image-to-contenteditable-in-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004F140210F180 URL: about:blank?reset-web-test</pre>

  </details>
- `editing/pasteboard/paste-when-over-link.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This test passes if middle mouse clicking on a link where the event handler
  focuses a textarea does not paste into the textarea.
  After middle click on link:
  |   &lt;shadow:root&gt;
  |     &lt;div&gt;
  |       aria-hidden=&quot;true&quot;
  |       id=&quot;clear-button&quot;
  |       pseudo=&quot;-internal-clear-icon&quot;
  |       shadow:pseudoId=&quot;-internal-clear-icon&quot;
  |     &lt;div&gt;
  |       &quot;Content&quot;</pre>

  </details>
- `editing/pasteboard/copy-standalone-oriented-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000159C02109DD0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-030.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] blocking defers frames until full parsing
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/script-inserted-script.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Rendering is blocked before render-blocking resources are loaded
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-035.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] relative URLs that match this document are OK, regarless of &lt;base&gt;
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-024.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] unknown href causes the whole document to be blocked
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/parser-inserted-inline-module-with-import.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Parser-inserted module script elements with &quot;blocking=render&quot; are render-blocking
    assert_true: Parser-inserted render-blocking inline module script should execute before rAF callback expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-002.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] blocking defers until needed element is parsed
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/link-rel-expect-document-link-shadow-target-script.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] link in the document is not unblocked by a script-inserted target in a shadow root
    assert_true: A target in a shadow tree does not unblock rendering expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/link-rel-expect-document-link-shadow-target-parser.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] link in the document is not unblocked by a parsed target in a shadow root
    assert_true: A target in a shadow tree does not unblock rendering expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-form-stack-removal.html?misnested`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-041.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] blocking defers frames until full parsing
    assert_equals: The target element should be present when rendering is unblocked expected 1 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-insert-named-anchor.html?cached`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/html/dom/render-blocking/element-render-blocking-043.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a target nested in a script-inserted subtree unblocks rendering
    assert_true: The target element should be present when rendering is unblocked expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-038.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] link rel=expect: only connected elements are eligible
    assert_true: The second element should be there expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-032.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] blocking defers frames until full parsing
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-012.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] adding href in the head makes it blocking
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-028.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] removing some links but not all keeps at least the matching link blocking
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/tentative/module-stylesheet-link-module-to-classic-keeps-blocking.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Rendering is blocked before render-blocking resources are loaded
    assert_true: expected true got false
  [FAIL] Render-blocking classic stylesheet applies after transitioning from module
    assert_equals: Classic stylesheet applies in the first rendering update expected &quot;rgb(0, 128, 0)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/tentative/module-stylesheet-link-shared-keeps-blocking.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] The remaining module stylesheet applies in the first rendering update
    assert_equals: expected &quot;rgb(0, 128, 0)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `editing/pasteboard/paste-blockquote-after-blockquote.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007DA402EE35C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/dom/render-blocking/tentative/module-stylesheet-link-disable-enable-keeps-blocking.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] The re-enabled module stylesheet applies in the first rendering update
    assert_equals: expected &quot;rgb(0, 128, 0)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/tentative/parser-inserted-module-stylesheet-link.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Render-blocking module stylesheet is applied
    assert_equals: expected &quot;rgb(0, 128, 0)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/render-blocking/element-render-blocking-top-of-document.html?empty`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/html/dom/idlharness.https.html?exclude=(Document|Window|HTML.+)`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/html/dom/documents/resource-metadata-management/document-promises-with-defer-script.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Uncaught TypeError: Cannot read properties of undefined (reading &#39;then&#39;)
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/dom/documents/resource-metadata-management/document-promises-with-document-open-inside-domcontentloaded.tentative.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/html/dom/render-blocking/tentative/module-stylesheet-link-media-toggle-keeps-blocking.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] The module stylesheet applies in the first rendering update after toggling media
    assert_equals: expected &quot;rgb(0, 128, 0)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-pseudo/file-selector-button-inherit.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] ::file-selector-button should inherit from its originating element
    assert_equals: ::file-selector-button inheriting background-color expected &quot;rgb(0, 128, 0)&quot; but got &quot;rgba(0, 0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-pseudo/selection-overlay-and-spelling-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003B2C02103A58 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/svg-text-selection-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000CCC02107660 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-057.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000CCC02103938 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-fill-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000443C0210AED8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-thumb-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000443C021036D0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-fill-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000443C02114350 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-track-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000443C02107220 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/grammar-spelling-errors-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003B2C0210ECC0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-track-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000443C0210CB48 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-fill-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000443C02105340 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000CCC0210C078 URL: about:blank?reset-web-test</pre>

  </details>
- `editing/pasteboard/drag-files-to-editable-element.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  If we drag files onto an editable area, then the filenames should be inserted into the editable area.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  FAIL result should be &lt;div&gt;web_tests/editing/pasteboard/resources/drag-files-to-editable-element-fails&lt;/div&gt;&lt;div&gt;web_tests/editing/pasteboard/resources/foo&lt;/div&gt;&lt;div&gt;web_tests/editing/pasteboard/resources/bar&lt;/div&gt;. Was .
  PASS successfullyParsed is true
  TEST COMPLETE</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-track-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000443C0210EA28 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-line-opacity-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003B2C021128C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/spelling-error-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003B2C0210B028 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-digraph.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003B2C0210BF58 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/grammar-error-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003B2C0210B580 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/dom/documents/resource-metadata-management/document-promises-with-document-open-inside-domcontentloaded-of-parsed-document.tentative.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught TypeError: Cannot read properties of undefined (reading &#39;then&#39;)</pre>

  </details>
- `external/wpt/html/dom/elements/global-attributes/dir-auto-form-associated.window.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [49624:33308:1224/222601.801:FATAL:third_party\blink\renderer\core\dom\text_diff_range.cc:18] DCHECK failed: StringView(old_text, 0, offset) == StringView(new_text, 0, offset) (&quot;&quot; vs. &lt;null&gt;). &quot;\u05D0&quot; =&gt; &lt;null&gt;
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff82f4e6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff82f4c0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff82f31eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff82f31ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff82f2e956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff82f2e8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::TextDiffRange::CheckValid [0x7fffca71656f+19f]
  STDERR: 	blink_core!blink::CharacterData::SetDataAndUpdate [0x7fffca4fbfa7+f7]
  STDERR: 	blink_core!blink::CharacterData::setData [0x7fffca4fbe5f+9f]
  STDERR: 	blink_core!blink::BaseButtonInputType::ValueAttributeChanged [0x7fffcb061d9d+6d]
  STDERR: 	blink_core!blink::HTMLInputElement::ParseAttribute [0x7fffcd0d1ea5+995]
  STDERR: 	blink_core!blink::Element::AttributeChanged [0x7fffcd03d6eb+3b]</pre>

  </details>
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-below-grammar.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001FDC0210AF08 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-045.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000030240210B6A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/grammar-spelling-errors-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000302402110BB0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-c0.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [53504:46584:1224/222719.936:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:17] ..\..\third_party\skia\src\ports\SkTypeface_win_dw.cpp(325) : error 0x80004002: 
  [53504:46584:1224/222719.936:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:34] No such interface supported
  There are 1 documents currently alive:
  - Document 00003024021038A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-027.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000283C02112BC8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-digraph-dynamic.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000283C0210B610 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-063.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000283C021074F8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-043.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000283C021037D0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/selection-overlay-and-grammar-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003B2C02114770 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-digraph-document-lang-dynamic.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000302402103938 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/grammar-error-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/grammar-error-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/CSSPseudoElement-view-transitions.tentative.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-pseudo/spelling-error-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `editing/pasteboard/emacs-ctrl-k-y-001.html`: **skipped**. Chromium's NeverFixTests skips it: Chrome Win/Linux/iOS doesn't support emacs key-bindings. (`[ Win ] editing/pasteboard/emacs-ctrl-k-y-001.html [ Skip ]`)
- `external/wpt/css/css-pseudo/spelling-error-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `editing/pasteboard/emacs-ctrl-k-with-move.html`: **skipped**. Chromium's NeverFixTests skips it: Chrome Win/Linux/iOS doesn't support emacs key-bindings. (`[ Win ] editing/pasteboard/emacs-ctrl-k-with-move.html [ Skip ]`)
- `editing/pasteboard/emacs-cntl-y-001.html`: **skipped**. Chromium's NeverFixTests skips it: Chrome Win/Linux/iOS doesn't support emacs key-bindings. (`[ Win ] editing/pasteboard/emacs-cntl-y-001.html [ Skip ]`)
- `external/wpt/css/css-pseudo/CSSPseudoElement-view-transitions-scoped.tentative.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-pseudo/events-on-view-transition-pseudos.tentative.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-pseudo/active-selection-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/dom/elements/global-attributes/title-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `editing/pasteboard/emacs-ctrl-a-k-y.html`: **skipped**. Chromium's NeverFixTests skips it: Chrome Win/Linux/iOS doesn't support emacs key-bindings. (`[ Win ] editing/pasteboard/emacs-ctrl-a-k-y.html [ Skip ]`)
- `external/wpt/css/css-pseudo/active-selection-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>1097 passed</summary>

- `external/wpt/css/css-pseudo/marker-text-transform-default.html`
- `external/wpt/css/css-pseudo/marker-color.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-identity.html`
- `external/wpt/css/css-pseudo/first-letter-skip-marker.html`
- `external/wpt/css/css-pseudo/scroll-button-pseudo-element-click.html`
- `external/wpt/css/css-pseudo/first-letter-first-line-dynamic-001-crash.html`
- `external/wpt/css/css-pseudo/target-text-003.html`
- `external/wpt/css/css-pseudo/highlight-fill-color-ignores-stroke-color.html`
- `external/wpt/css/css-pseudo/active-selection-012.html`
- `external/wpt/css/css-pseudo/placeholder-input-dynamic-crash.html`
- `external/wpt/css/css-pseudo/crashtests/first-line-marquee-crash.html`
- `external/wpt/css/css-pseudo/crashtests/chrome-536997542-crash.html`
- `external/wpt/css/css-pseudo/crashtests/placeholder-style-sharing-crash.html`
- `external/wpt/css/css-pseudo/crashtests/first-letter-pseudo-content-change.html`
- `external/wpt/css/css-pseudo/crashtests/first-letter-inherit-position.html`
- `external/wpt/css/css-pseudo/crashtests/pseudoelement-removal-with-scroll-timeline-crash.html`
- `external/wpt/css/css-pseudo/first-letter-with-before-after.html`
- `external/wpt/css/css-pseudo/first-letter-exclude-inline-child-marker.html`
- `external/wpt/css/css-pseudo/pseudo-element-removal.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos-search-text.tentative.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties-in-animation.html`
- `external/wpt/css/css-pseudo/parsing/tree-abiding-pseudo-elements.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties.html`
- `external/wpt/css/css-pseudo/highlight-painting-shadows-horizontal.html`
- `external/wpt/css/css-pseudo/selection-intercharacter-012.html`
- `external/wpt/css/css-pseudo/first-letter-opacity-float-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-006.xhtml`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-pseudos-inheritance-computed-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-currentcolor-color-mix.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-007.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-010.html`
- `external/wpt/css/css-pseudo/highlight-cascade/cascade-highlight-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-computed.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-computed-originating-color.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-003.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-parent-style-change.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-011.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-shadow-boundary.html`
- `external/wpt/css/css-pseudo/highlight-cascade/cascade-highlight-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/cascade-highlight-004.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-005.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-computed-visited.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-004.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-root-implicit-default-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-pseudos-computed-search-text.tentative.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-painting-properties-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-009.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-root-explicit-default-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-008.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-root-explicit-default-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-005.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-painting-properties-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-007.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-pseudos-computed.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-painting-text-shadow-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-004.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-pseudos-visited-computed-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-006.html`
- `external/wpt/css/css-pseudo/highlight-cascade/cascade-highlight-005.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-008.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-painting-text-shadow-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-root-implicit-default-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-003.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-computed-inheritance.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-001.html`
- `external/wpt/css/css-pseudo/first-letter-list-item-dynamic-001.html`
- `external/wpt/css/css-pseudo/target-text-dynamic-001.html`
- `external/wpt/css/css-pseudo/first-line-input-image-crash.html`
- `external/wpt/css/css-pseudo/target-text-007.html`
- `external/wpt/css/css-pseudo/marker-content-003.html`
- `external/wpt/css/css-pseudo/first-line-select-crash.html`
- `external/wpt/css/css-pseudo/first-letter-require-first-formatted-line.html`
- `external/wpt/css/css-pseudo/first-line-on-list-item-with-block-children.html`
- `external/wpt/css/css-pseudo/first-line-inherited-transition-crash.html`
- `external/wpt/css/css-pseudo/selection-background-color-revert.html`
- `external/wpt/css/css-pseudo/first-letter-text-and-display-change.html`
- `external/wpt/css/css-pseudo/svg-text-selection-fill-only.html`
- `external/wpt/css/css-pseudo/active-selection-018.html`
- `external/wpt/css/css-pseudo/target-text-001.html`
- `external/wpt/css/css-pseudo/first-letter-and-whitespace.html`
- `external/wpt/css/css-pseudo/first-letter-and-sibling-display-change.html`
- `external/wpt/css/css-pseudo/target-text-009.html`
- `external/wpt/css/css-pseudo/marker-content-002.html`
- `external/wpt/css/css-pseudo/chrome-486467574.html`
- `external/wpt/css/css-pseudo/before-preceding-whitespace-dynamic.html`
- `external/wpt/css/css-pseudo/selection-underline-position.html`
- `external/wpt/css/css-pseudo/selection-originating-underline-order.html`
- `external/wpt/css/css-pseudo/selection-originating-decoration-color.html`
- `external/wpt/css/css-pseudo/before-in-display-none-thcrash.html`
- `external/wpt/css/css-pseudo/selection-paint-image.html`
- `external/wpt/css/css-pseudo/marker-intrinsic-contribution-002.html`
- `external/wpt/css/css-pseudo/active-selection-041.html`
- `external/wpt/css/css-pseudo/target-text-dynamic-003.html`
- `external/wpt/css/css-pseudo/active-selection-021.html`
- `external/wpt/css/css-pseudo/marker-text-combine-upright.html`
- `external/wpt/css/css-pseudo/marker-line-height.html`
- `external/wpt/css/css-pseudo/first-letter-width.html`
- `external/wpt/css/css-pseudo/active-selection-014.html`
- `external/wpt/css/css-pseudo/marker-text-align-001.html`
- `external/wpt/css/css-pseudo/pseudo-replaced-elements.html`
- `external/wpt/css/css-pseudo/hover-on-pseudo-elements.tentative.html`
- `external/wpt/css/css-pseudo/first-letter-trailing-punctuation.html`
- `external/wpt/css/css-pseudo/chrome-bug-1299142-crash.html`
- `external/wpt/css/css-pseudo/marker-text-transform-dynamic.html`
- `external/wpt/css/css-pseudo/highlight-z-index-001.html`
- `external/wpt/css/css-pseudo/first-letter-004.html`
- `external/wpt/css/css-pseudo/marker-text-combine-upright-002.html`
- `external/wpt/css/css-pseudo/file-selector-button-float.html`
- `external/wpt/css/css-pseudo/marker-variable.html`
- `external/wpt/css/css-pseudo/first-line-inherited.html`
- `external/wpt/css/css-pseudo/active-selection-056.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-004a.html`
- `external/wpt/css/css-pseudo/text-selection.html`
- `external/wpt/css/css-pseudo/svg-text-selection-shadow.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-002.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-convertPoint.tentative.html`
- `external/wpt/css/css-pseudo/marker-content-016.html`
- `external/wpt/css/css-pseudo/marker-overflow-wrap.html`
- `external/wpt/css/css-pseudo/placeholder-inherit.html`
- `external/wpt/css/css-pseudo/selection-over-highlight-001.html`
- `external/wpt/css/css-pseudo/target-text-text-decoration-001.html`
- `external/wpt/css/css-pseudo/highlight-painting-shadows-vertical.html`
- `external/wpt/css/css-pseudo/first-letter-punctuation-and-space.html`
- `external/wpt/css/css-pseudo/marker-letter-spacing.html`
- `external/wpt/css/css-pseudo/marker-font-variant-numeric-default-ref.html`
- `external/wpt/css/css-pseudo/marker-intrinsic-contribution-001.html`
- `external/wpt/css/css-pseudo/before-after-dynamic-custom-property-001.html`
- `external/wpt/css/css-pseudo/highlight-painting-soft-hyphens-002-crash.html`
- `external/wpt/css/css-pseudo/selection-background-color-non-applicable-properties.html`
- `external/wpt/css/css-pseudo/first-line-allowed-properties.html`
- `external/wpt/css/css-pseudo/selection-universal-shadow-dom.html`
- `external/wpt/css/css-pseudo/active-selection-025.html`
- `external/wpt/css/css-pseudo/target-text-text-decoration-currentcolor.html`
- `external/wpt/css/css-pseudo/first-line-with-out-of-flow-and-nested-span.html`
- `external/wpt/css/css-pseudo/first-letter-animate.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-getBoxQuads.tentative.html`
- `external/wpt/css/css-pseudo/first-line-and-placeholder.html`
- `external/wpt/css/css-pseudo/first-line-line-height-001.html`
- `external/wpt/css/css-pseudo/marker-and-other-pseudo-elements.html`
- `external/wpt/css/css-pseudo/marker-variable-computed-style.html`
- `external/wpt/css/css-pseudo/first-letter-with-preceding-new-line.html`
- `external/wpt/css/css-pseudo/marker-content-012.html`
- `external/wpt/css/css-pseudo/active-selection-016.html`
- `external/wpt/css/css-pseudo/marker-unicode-bidi-default-ref.html`
- `external/wpt/css/css-pseudo/selection-transparent-text-author-background.html`
- `external/wpt/css/css-pseudo/first-letter-allowed-properties.html`
- `external/wpt/css/css-pseudo/first-letter-before-dynamic.html`
- `external/wpt/css/css-pseudo/first-letter-002.html`
- `external/wpt/css/css-pseudo/first-line-animate.html`
- `external/wpt/css/css-pseudo/before-dynamic-display-none.html`
- `external/wpt/css/css-pseudo/marker-font-variant-numeric-normal.html`
- `external/wpt/css/css-pseudo/first-line-single-character-font-size.html`
- `external/wpt/css/css-pseudo/first-letter-before-dynamic-punctuation.html`
- `external/wpt/css/css-pseudo/selection-intercharacter-011.html`
- `external/wpt/css/css-pseudo/first-line-below-float.html`
- `external/wpt/css/css-pseudo/active-selection-054.html`
- `external/wpt/css/css-pseudo/chrome-first-letter-inside-replaced-crash.html`
- `external/wpt/css/css-pseudo/highlight-painting-005-crash.html`
- `external/wpt/css/css-pseudo/target-text-008.html`
- `external/wpt/css/css-pseudo/first-line-replaced-001.html`
- `external/wpt/css/css-pseudo/first-letter-opacity-001.html`
- `external/wpt/css/css-pseudo/highlight-styling-002.html`
- `external/wpt/css/css-pseudo/first-letter-003.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-004b.html`
- `external/wpt/css/css-pseudo/marker-reverted-styles.html`
- `external/wpt/css/css-pseudo/marker-text-align-003.html`
- `external/wpt/css/css-pseudo/target-text-011.html`
- `external/wpt/css/css-pseudo/events-on-pseudo-element.tentative.html`
- `external/wpt/css/css-pseudo/first-letter-before-dynamic-multi.html`
- `external/wpt/css/css-pseudo/first-letter-hi-002.html`
- `external/wpt/css/css-pseudo/backdrop-pseudo-element-click.html`
- `external/wpt/css/css-pseudo/selection-transparent-text-ua-background.html`
- `external/wpt/css/css-pseudo/first-letter-with-quote.html`
- `external/wpt/css/css-pseudo/marker-content-014.html`
- `external/wpt/css/css-pseudo/placeholder-excluded-properties.html`
- `external/wpt/css/css-pseudo/first-letter-with-span.html`
- `external/wpt/css/css-pseudo/marker-content-015.html`
- `external/wpt/css/css-pseudo/spelling-error-004-crash.html`
- `external/wpt/css/css-pseudo/marker-content-021.html`
- `external/wpt/css/css-pseudo/marker-tab-size.html`
- `external/wpt/css/css-pseudo/first-line-on-ancestor-block.html`
- `external/wpt/css/css-pseudo/relative-box-order-of-pseudo-elements.html`
- `external/wpt/css/css-pseudo/highlight-styling-004.html`
- `external/wpt/css/css-pseudo/placeholder-input-number.html`
- `external/wpt/css/css-pseudo/svg-text-selection-transparent-background.html`
- `external/wpt/css/css-pseudo/first-line-first-letter-insert-crash.html`
- `external/wpt/css/css-pseudo/marker-content-020.html`
- `external/wpt/css/css-pseudo/marker-hit-testing.html`
- `external/wpt/css/css-pseudo/first-letter-punctuation-dynamic.html`
- `external/wpt/css/css-pseudo/first-line-line-height-002.html`
- `external/wpt/css/css-pseudo/idlharness.html`
- `external/wpt/css/css-pseudo/outside-marker-paint-order.html`
- `external/wpt/css/css-pseudo/marker-word-spacing.html`
- `external/wpt/css/css-pseudo/highlight-styling-005.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-003.html`
- `external/wpt/css/css-pseudo/marker-content-024.html`
- `external/wpt/css/css-pseudo/input-element-pseudo-open-click.optional.html`
- `external/wpt/css/css-pseudo/marker-line-break.html`
- `external/wpt/css/css-pseudo/marker-text-transform-uppercase.html`
- `external/wpt/css/css-pseudo/marker-text-emphasis.html`
- `external/wpt/css/css-pseudo/first-letter-exclude-inline-marker.html`
- `external/wpt/css/css-pseudo/marker-content-017.html`
- `external/wpt/css/css-pseudo/marker-default-styles.html`
- `external/wpt/css/css-pseudo/marker-content-001.html`
- `external/wpt/css/css-pseudo/selection-link-002.html`
- `external/wpt/css/css-pseudo/marker-text-shadow.html`
- `external/wpt/css/css-pseudo/first-letter-before-dynamic-on-block.html`
- `external/wpt/css/css-pseudo/first-letter-background-image.html`
- `external/wpt/css/css-pseudo/first-line-inherited-no-transition.html`
- `external/wpt/css/css-pseudo/marker-content-006.html`
- `external/wpt/css/css-pseudo/highlight-custom-properties-dynamic-001.html`
- `external/wpt/css/css-pseudo/first-line-input-textarea.tentative.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-005.html`
- `external/wpt/css/css-pseudo/first-line-with-inline-block-before.html`
- `external/wpt/css/css-pseudo/marker-list-style-position.html`
- `external/wpt/css/css-pseudo/marker-unicode-bidi-normal.html`
- `external/wpt/css/css-pseudo/active-selection-031.html`
- `external/wpt/css/css-pseudo/marker-inherit-values.html`
- `external/wpt/css/css-pseudo/marker-content-003b.html`
- `external/wpt/css/css-pseudo/first-line-with-out-of-flow.html`
- `external/wpt/css/css-pseudo/first-line-float-mapped-attribute-crash.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-003b.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-scroll-button.html`
- `external/wpt/css/css-pseudo/active-selection-053.html`
- `external/wpt/css/css-pseudo/first-letter-bidi-pre-crash.html`
- `external/wpt/css/css-pseudo/marker-word-break.html`
- `external/wpt/css/css-pseudo/marker-display-dynamic-001.html`
- `external/wpt/css/css-pseudo/marker-content-001c.html`
- `external/wpt/css/css-pseudo/before-after-marker-sheet-dynamic.html`
- `external/wpt/css/css-pseudo/file-selector-button-display-none-overflow-crash.html`
- `external/wpt/css/css-pseudo/selection-originating-strikethrough-order.html`
- `external/wpt/css/css-pseudo/selection-link-003.html`
- `external/wpt/css/css-pseudo/events-on-pseudo-element-mutation.tentative.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-004.html`
- `external/wpt/css/css-pseudo/highlight-painting-soft-hyphens-001.html`
- `external/wpt/css/css-pseudo/first-letter-background-image-dynamic.html`
- `external/wpt/css/css-pseudo/target-text-shadow-horizontal.html`
- `external/wpt/css/css-pseudo/marker-content-004.html`
- `external/wpt/css/css-pseudo/target-text-005.html`
- `external/wpt/css/css-pseudo/highlight-painting-004.html`
- `external/wpt/css/css-pseudo/hit-testing-active-pseudo-layout-on-mouseup.html`
- `external/wpt/css/css-pseudo/chrome-first-letter-container-query-crash.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-003a.html`
- `external/wpt/css/css-pseudo/firefox-bug-1907238-crash.html`
- `external/wpt/css/css-pseudo/marker-animate.html`
- `external/wpt/css/css-pseudo/target-text-shadow-vertical.html`
- `external/wpt/css/css-pseudo/marker-content-005.html`
- `external/wpt/css/css-pseudo/first-letter-skip-empty-span-nested.html`
- `external/wpt/css/css-pseudo/get-computed-style-crash.html`
- `external/wpt/css/css-pseudo/first-line-and-marker.html`
- `external/wpt/css/css-pseudo/marker-unicode-bidi-normal-ref.html`
- `external/wpt/css/css-pseudo/selection-textarea-011.html`
- `external/wpt/css/css-pseudo/selection-text-decoration-currentcolor.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-geometry-edge-cases.tentative.html`
- `external/wpt/css/css-pseudo/first-line-change-inline-color.html`
- `external/wpt/css/css-pseudo/marker-text-decoration-skip-ink.html`
- `external/wpt/css/css-pseudo/marker-computed-content.html`
- `external/wpt/css/css-pseudo/events-on-pseudo-element-shadow-dom.html`
- `external/wpt/css/css-pseudo/marker-content-010.html`
- `external/wpt/css/css-pseudo/marker-font-variant-numeric-default.html`
- `external/wpt/css/css-pseudo/first-letter-exclude-block-child-marker.html`
- `external/wpt/css/css-pseudo/target-text-002.html`
- `external/wpt/css/css-pseudo/first-letter-opacity-001-ref.html`
- `external/wpt/css/css-pseudo/first-line-change-inline-color-nested.html`
- `external/wpt/css/css-pseudo/marker-font-variant-numeric-normal-ref.html`
- `external/wpt/css/css-pseudo/first-letter-float-insert-text-before.html`
- `external/wpt/css/css-pseudo/file-selector-button-display-toggle-crash.html`
- `external/wpt/css/css-pseudo/file-selector-button-after-part.html`
- `external/wpt/css/css-pseudo/first-line-insert-text-node-dynamic.html`
- `external/wpt/css/css-pseudo/marker-computed-size.html`
- `external/wpt/css/css-pseudo/before-as-flex-container.html`
- `external/wpt/css/css-pseudo/first-letter-width-2.html`
- `external/wpt/css/css-pseudo/first-line-with-inline-block.html`
- `external/wpt/css/css-pseudo/backdrop-animate.html`
- `external/wpt/css/css-pseudo/textpath-selection-011.html`
- `external/wpt/css/css-pseudo/first-letter-of-html-root-refcrash.html`
- `external/wpt/css/css-pseudo/input-element-pseudo-open.optional.html`
- `external/wpt/css/css-pseudo/first-letter-crash.html`
- `external/wpt/css/css-pseudo/first-line-opacity-001-ref.html`
- `external/wpt/css/css-pseudo/first-letter-skip-empty-span.html`
- `external/wpt/css/css-pseudo/active-selection-011.html`
- `external/wpt/css/css-pseudo/first-line-font-relative-units-001.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-002b.html`
- `external/wpt/css/css-pseudo/target-text-010.html`
- `external/wpt/css/css-pseudo/first-letter-capitalize-supplementary-char.html`
- `external/wpt/css/css-pseudo/placeholder-as-multicol-crash.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-001a.html`
- `external/wpt/css/css-pseudo/highlight-painting-003.html`
- `external/wpt/css/css-pseudo/target-text-dynamic-002.html`
- `external/wpt/css/css-pseudo/active-selection-052.html`
- `external/wpt/css/css-pseudo/first-line-remove-focused-input-crash.html`
- `external/wpt/css/css-pseudo/highlight-styling-001.html`
- `external/wpt/css/css-pseudo/first-line-with-before-after.html`
- `external/wpt/css/css-pseudo/spelling-error-006.html`
- `external/wpt/css/css-pseudo/marker-not-matched-by-other-pseudo-selectors.html`
- `external/wpt/css/css-pseudo/marker-content-019.html`
- `external/wpt/css/css-pseudo/marker-unicode-bidi-default.html`
- `external/wpt/css/css-pseudo/target-text-006.html`
- `external/wpt/css/css-pseudo/file-selector-button-001.html`
- `external/wpt/css/css-pseudo/first-letter-insert-text-node-dynamic.html`
- `external/wpt/css/css-pseudo/highlight-z-index-002.html`
- `external/wpt/css/css-pseudo/selection-input-011.html`
- `external/wpt/css/css-pseudo/backdrop-animate-002.html`
- `external/wpt/css/css-pseudo/first-letter-hi-001.html`
- `external/wpt/css/css-pseudo/marker-content-001b.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-001.html`
- `external/wpt/css/css-pseudo/marker-content-008.tentative.html`
- `external/wpt/css/css-pseudo/placeholder-vertical-align.html`
- `external/wpt/css/css-pseudo/first-line-inherited-with-transition.html`
- `external/wpt/css/css-pseudo/marker-hyphens.html`
- `external/wpt/css/css-pseudo/marker-text-align-002.html`
- `external/wpt/css/css-pseudo/selection-background-painting-order.html`
- `external/wpt/css/css-pseudo/spelling-error-005-crash.html`
- `external/wpt/css/css-pseudo/selection-background-color-001.html`
- `external/wpt/css/css-pseudo/marker-content-013.html`
- `external/wpt/css/css-pseudo/selection-contenteditable-011.html`
- `external/wpt/css/css-pseudo/marker-font-properties.html`
- `external/wpt/css/css-pseudo/marker-content-023.html`
- `external/wpt/css/css-pseudo/first-letter-input-textarea.tentative.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-002a.html`
- `external/wpt/css/css-pseudo/events-on-after-before-marker.tentative.html`
- `external/wpt/css/css-pseudo/first-letter-block-to-inline.html`
- `external/wpt/css/css-pseudo/marker-inherit-line-height.html`
- `external/wpt/css/css-pseudo/target-text-dynamic-004.html`
- `external/wpt/css/css-pseudo/first-line-with-quote.html`
- `external/wpt/css/css-pseudo/first-line-nested-gcs.html`
- `external/wpt/css/css-pseudo/highlight-styling-003.html`
- `external/wpt/css/css-pseudo/focus-visible-originating-element.html`
- `external/wpt/css/css-pseudo/marker-content-018.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-selectorText.html`
- `external/wpt/css/css-pseudo/selection-background-color-transparent.html`
- `external/wpt/css/css-pseudo/active-selection-051.html`
- `external/wpt/css/css-pseudo/target-text-004.html`
- `external/wpt/css/css-pseudo/marker-display-computed.html`
- `external/wpt/css/css-pseudo/highlight-painting-001.html`
- `external/wpt/css/css-pseudo/marker-content-022.html`
- `external/wpt/css/css-pseudo/highlight-painting-002.html`
- `external/wpt/css/css-pseudo/first-letter-005.html`
- `external/wpt/css/css-pseudo/marker-animate-002.html`
- `external/wpt/css/css-pseudo/svg-text-selection-stroke-only.html`
- `external/wpt/css/css-pseudo/selection-link-001.html`
- `external/wpt/css/css-pseudo/first-line-with-out-of-flow-and-nested-div.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-staticrange-005.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-dynamic-container-metrics-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-019.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-insert-node-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-container-metrics-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-005.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-prioritization-002.html`
- `external/wpt/css/css-highlight-api/painting/invalidation/css-highlight-invalidation-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-invalidation-006.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-user-select-none.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-dynamic-logical-metrics-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-container-metrics-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-invalidation-004.html`
- `external/wpt/css/css-highlight-api/painting/css-highlight-painting-underline-offset-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-020.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-text-decoration-dynamic-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-text-decoration-fractional-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-text-decoration-fractional-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-container-metrics-006.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-vertical-writing-mode-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-021.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-iframe-006.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-inheritance-003.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-013.html`
- `external/wpt/css/css-highlight-api/painting/css-target-text-decoration-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-dynamic-viewport-metrics-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-overlapping-highlights-003.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-009.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-017.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-prioritization-004.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-two-highlights-same-range-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-text-shadow-invalidation.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-invalidation-005.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-overlapping-highlights-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-selection-text-decoration-currentcolor.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-font-metrics-003.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-glyph-overhang-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-overlapping-highlights-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-below-target-text.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-font-metrics-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-priority-text-decoration-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-018.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-inheritance-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-container-metrics-004.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-staticrange-003.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-dynamic-container-metrics-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-015.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-016.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-logical-metrics-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-iframe-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-below-selection.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-iframe-003.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-dynamic-container-metrics-003.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-dynamic-container-metrics-004.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-below-selection-transparency.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-logical-metrics-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-008.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-display-types.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-003.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-iframe-004.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-insert-node-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-iframe-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-dynamic-viewport-metrics-first-line-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-invalidation-007.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-invalidation-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-010.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-staticrange-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-007.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-invalidation-003.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-004.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-staticrange-004.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-inheritance-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-staticrange-006.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-text-decoration-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-container-metrics-005.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-invalidation-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-prioritization-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-text-shadow.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-font-metrics-004.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-011.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-staticrange-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-dynamic-font-metrics-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-006.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-dynamic-container-metrics-005.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-anonymous-block-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-004-2.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-font-metrics-005.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-iframe-005.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-font-metrics-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-line-wrap-001.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-two-highlights-same-range-002.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-prioritization-003.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-012.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-painting-014.html`
- `external/wpt/css/css-highlight-api/painting/custom-highlight-container-metrics-003.html`
- `external/wpt/css/css-highlight-api/HighlightRegistry-iteration-with-modifications.html`
- `external/wpt/css/css-highlight-api/HighlightRegistry-iteration.html`
- `external/wpt/css/css-highlight-api/crashtests/firefox-bug-2088486.html`
- `external/wpt/css/css-highlight-api/crashtests/highlight-first-letter-float-crash.html`
- `external/wpt/css/css-highlight-api/crashtests/highlight-overlap-with-aria-invalid-crash.html`
- `external/wpt/css/css-highlight-api/crashtests/highlight-image-multiple-crash.html`
- `external/wpt/css/css-highlight-api/highlight-image.html`
- `external/wpt/css/css-highlight-api/custom-highlight-universal-painting-003.html`
- `external/wpt/css/css-highlight-api/Highlight-type-attribute.tentative.html`
- `external/wpt/css/css-highlight-api/highlight-pseudo-from-font-computed.html`
- `external/wpt/css/css-highlight-api/highlight-opacity-computed.tentative.html`
- `external/wpt/css/css-highlight-api/highlight-pseudo-parsing.html`
- `external/wpt/css/css-highlight-api/custom-highlight-universal-no-named-rule-002.html`
- `external/wpt/css/css-highlight-api/highlight-image-stacked.html`
- `external/wpt/css/css-highlight-api/custom-highlight-universal-escaped-star.html`
- `external/wpt/css/css-highlight-api/historical.window.html`
- `external/wpt/css/css-highlight-api/Highlight-multiple-type-attribute.html`
- `external/wpt/css/css-highlight-api/custom-highlight-universal-inheritance-001.html`
- `external/wpt/css/css-highlight-api/highlight-image-currentcolor.html`
- `external/wpt/css/css-highlight-api/Highlight-iteration-with-modifications.html`
- `external/wpt/css/css-highlight-api/custom-highlight-universal-painting-001.html`
- `external/wpt/css/css-highlight-api/highlight-text-dynamic.html`
- `external/wpt/css/css-highlight-api/HighlightRegistry-highlightsFromPoint-ranges.html`
- `external/wpt/css/css-highlight-api/HighlightRegistry-highlightsFromPoint.html`
- `external/wpt/css/css-highlight-api/highlight-priority.html`
- `external/wpt/css/css-highlight-api/Highlight-invalid-static-range-crash.html`
- `external/wpt/css/css-highlight-api/HighlightRegistry-maplike-tampered-Map-prototype.html`
- `external/wpt/css/css-highlight-api/custom-highlight-universal-deep-chain-001.html`
- `external/wpt/css/css-highlight-api/Highlight-iteration.html`
- `external/wpt/css/css-highlight-api/custom-highlight-universal-inheritance-computed.html`
- `external/wpt/css/css-highlight-api/idlharness.window.html`
- `external/wpt/css/css-highlight-api/highlight-pseudo-computed.html`
- `external/wpt/css/css-highlight-api/Highlight-setlike.html`
- `external/wpt/css/css-highlight-api/highlight-text-decorations.html`
- `external/wpt/css/css-highlight-api/highlight-text-cascade.html`
- `external/wpt/css/css-highlight-api/range-index-typed-om.tentative.html`
- `external/wpt/css/css-highlight-api/custom-highlight-universal-painting-002.html`
- `external/wpt/css/css-highlight-api/custom-highlight-animation-properties.tentative.html`
- `external/wpt/css/css-highlight-api/custom-highlight-universal-no-named-rule-001.html`
- `external/wpt/css/css-highlight-api/highlight-fallback-not-tinted.html`
- `external/wpt/css/css-highlight-api/highlight-text-replace.html`
- `external/wpt/css/css-highlight-api/range-index-parsing.tentative.html`
- `external/wpt/css/css-highlight-api/Highlight-setlike-tampered-Set-prototype.html`
- `external/wpt/css/css-highlight-api/custom-highlight-escaped-star-001.html`
- `external/wpt/css/css-highlight-api/custom-highlight-universal-parsing-and-computed-style.html`
- `external/wpt/css/css-highlight-api/highlight-text.html`
- `external/wpt/css/css-highlight-api/highlight-priority-painting.html`
- `external/wpt/css/css-highlight-api/highlight-text-across-elements.html`
- `external/wpt/css/css-highlight-api/HighlightRegistry-maplike.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-009.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-style-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-011.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-delete.html`
- `external/wpt/html/dom/elements/global-attributes/dir-slots-directionality.html`
- `external/wpt/html/dom/elements/global-attributes/translate-non-html-translation-mode.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-19.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-dataChange.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-005.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-006.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-42.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-10.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-28.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-03.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-002.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-011.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-22.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/custom-attrs.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-010.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-40.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-09.html`
- `external/wpt/html/dom/elements/global-attributes/dir-not-changed-text-input-typing.html`
- `external/wpt/html/dom/elements/global-attributes/translate-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute-shadow.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-41.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-11.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir-L.html`
- `external/wpt/html/dom/elements/global-attributes/lang-xyzzy.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-02.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-bdi-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-32.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-15.html`
- `external/wpt/html/dom/elements/global-attributes/lang-xmllang-01.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-012.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-prototype.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-textarea-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-20.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-textContent.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-25.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-12.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir_auto-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-31.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-17.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-34.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-R.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute-document-element-replacement.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir_auto-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-bdi-script.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-08.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-35.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-binding.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-26.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-get.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-36.html`
- `external/wpt/html/dom/elements/global-attributes/id-attribute.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-get-invalid-names.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-18.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-set.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-style-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-13.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-008.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-27.html`
- `external/wpt/html/dom/elements/global-attributes/id-name-specialcase.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-16.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-39.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-37.html`
- `external/wpt/html/dom/elements/global-attributes/translate-inherit-no-parent-element.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-010.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-21.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-008.html`
- `external/wpt/html/dom/elements/global-attributes/cdata-dir_auto.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-14.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-004.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-05.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-007.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-29.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-div-append-child.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-003.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-001.html`
- `external/wpt/html/dom/elements/global-attributes/classlist-nonstring.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-replace.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-06.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-01.html`
- `external/wpt/html/dom/elements/global-attributes/dir-assorted.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-009.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-30.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-textarea-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/id-name.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-script-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-changes.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-33.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-38.html`
- `external/wpt/html/dom/elements/global-attributes/data_unicode_attr.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-isolate.html`
- `external/wpt/html/dom/elements/global-attributes/style-01.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-07.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-04.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-L.html`
- `external/wpt/html/dom/elements/global-attributes/dataset.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-script-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-23.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-bdi-L.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-enumeration.html`
- `external/wpt/html/dom/elements/global-attributes/document-dir.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-007.html`
- `external/wpt/html/dom/elements/global-attributes/mapped-attribute-adopt-001.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-24.html`
- `external/wpt/html/dom/elements/name-content-attribute-and-property.html`
- `external/wpt/html/dom/elements/elements-in-the-dom/click-in-progress-flag.html`
- `external/wpt/html/dom/elements/elements-in-the-dom/historical.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-007a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-008a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-005b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-004c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-008b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-006b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-004b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-008c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-001c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-005c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-009a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-004a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-003b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-003a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-003c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-009b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-001b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-009c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-002c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-006c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-007b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-002a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-002b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-006a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-007c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-005a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-001a.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/getter-first-letter-marker-multicol.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-optgroup-document-child-crash.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/getter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-whitespace-pre-line.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/multiple-text-nodes.window.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/dynamic-getter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-domnoderemoved-crash.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/outertext-setter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-zero-size-svg.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-svg-never-rendered.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-setter.html`
- `external/wpt/html/dom/elements/images/bypass-cache-revalidation.html`
- `external/wpt/html/dom/aria-attribute-reflection-enumerated.tentative.html`
- `external/wpt/html/dom/directionality/bdi-element-invalid-dir.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.title-not-in-html-svg.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-setattribute-attr-mutation.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.title-05.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-img-name-dynamic.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-01.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-names.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-sandboxed-iframe.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.images.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.title-08.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-empty-name-dynamic-crash.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-06.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-img-name-removed.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.links.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.scripts.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/Document.currentScript.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/Document.getElementsByClassName-null-undef.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-07.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByClassName-same.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.title-04.xhtml`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-interface.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-case.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-id.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-newelements-xhtml.xhtml`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-liveness.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-null-undef-xhtml.xhtml`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-param.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-namespace.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-case-xhtml.xhtml`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-same.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-newelements.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-namespace-xhtml.xhtml`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-param-xhtml.xhtml`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-null-undef.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.getElementsByName/document.getElementsByName-id-xhtml.xhtml`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-no-shadowing.tentative.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.title-03.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-04.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.title-09.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-02.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.title-01.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-img-name-added.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-03.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/Element.getElementsByClassName-null-undef.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-adoption.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.embeds-document.plugins-01.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.forms.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.title-07.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-img-name-added-cached-list.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-05.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-tree-order.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-insertion-attr-mutation.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.head-01.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.title-06.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/Document.body.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-08.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.title-02.xhtml`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-tree-transitions.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/nameditem-supported-property-names-order.html`
- `external/wpt/html/dom/documents/dom-tree-accessors/document.head-02.html`
- `external/wpt/html/dom/documents/resource-metadata-management/document-lastModified-01.html`
- `external/wpt/html/dom/documents/resource-metadata-management/document-compatmode-03.html`
- `external/wpt/html/dom/documents/resource-metadata-management/load-event-after-readystatechange-starts-load.html`
- `external/wpt/html/dom/documents/resource-metadata-management/document-promises-with-document-open.tentative.html`
- `external/wpt/html/dom/documents/resource-metadata-management/document-compatmode-02.html`
- `external/wpt/html/dom/documents/resource-metadata-management/document-readyState.html`
- `external/wpt/html/dom/documents/resource-metadata-management/document-compatmode-06.xhtml`
- `external/wpt/html/dom/documents/resource-metadata-management/document-compatmode-05.xhtml`
- `external/wpt/html/dom/documents/resource-metadata-management/document-compatmode-04.xhtml`
- `external/wpt/html/dom/documents/resource-metadata-management/document-cookie.html`
- `external/wpt/html/dom/documents/resource-metadata-management/document-promises.tentative.html`
- `external/wpt/html/dom/documents/resource-metadata-management/document-compatmode-01.html`
- `external/wpt/html/dom/documents/resource-metadata-management/document-lastModified.html`
- `external/wpt/html/dom/self-origin.sub.html`
- `external/wpt/html/dom/reflection-misc.html`
- `external/wpt/html/dom/self-origin.any.worker.html`
- `external/wpt/html/dom/aria-attribute-reflection.html`
- `external/wpt/html/dom/reflection-tabular.html`
- `external/wpt/html/dom/aria-element-reflection.html`
- `external/wpt/html/dom/usvstring-reflection.https.html`
- `external/wpt/html/dom/reflection-obsolete.html`
- `external/wpt/html/dom/aria-attribute-reflection.tentative.html`
- `external/wpt/html/dom/historical.html`
- `external/wpt/html/dom/aria-element-reflection-disconnected.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/src-csp.sub.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/sanitize-unsafe.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/sanitize-nested.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/src-referrerpolicy.sub.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/src-non-html-target.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/sanitize-default.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/src-mime-type.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/src-cancel.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/src-parser-blocking.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/sanitize-regular.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/src-streaming.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/src-csp-cors.sub.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/streaming-target-marker-removed.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/src-nonce.sub.html`
- `external/wpt/html/dom/partial-updates/tentative/fragment/src-sri.sub.html`
- `external/wpt/html/dom/partial-updates/tentative/template-for-case-sensitive-dom-inserted.html`
- `external/wpt/html/dom/partial-updates/tentative/template-for-case-sensitive.html`
- `external/wpt/html/dom/partial-updates/tentative/template-for-mutation-observer.html`
- `external/wpt/html/dom/reflection-embedded.html`
- `external/wpt/html/dom/reflection-metadata.html`
- `external/wpt/html/dom/reflection-overridden-methods.html`
- `external/wpt/html/dom/reflection-text.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-004.html`
- `external/wpt/html/dom/render-blocking/remove-element-unblocks-rendering.optional.html`
- `external/wpt/html/dom/render-blocking/remove-attr-unblocks-rendering.optional.html`
- `external/wpt/html/dom/render-blocking/tentative/module-stylesheet-parser-ordering.html`
- `external/wpt/html/dom/render-blocking/tentative/module-stylesheet-link-unblocks-rendering.optional.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-017.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-025.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-007.html`
- `external/wpt/html/dom/render-blocking/parser-inserted-stylesheet-link.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-014.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-016.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-022.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-009.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-019.html`
- `external/wpt/html/dom/render-blocking/link-rel-expect-shadow-link-document-target-script.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-026.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-020.html`
- `external/wpt/html/dom/render-blocking/parser-inserted-style-element.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-015.html`
- `external/wpt/html/dom/render-blocking/link-rel-expect-shadow-link-document-target-parser.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-039.html`
- `external/wpt/html/dom/render-blocking/parser-inserted-defer-script.html`
- `external/wpt/html/dom/render-blocking/blocking-idl-attr.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-044.html`
- `external/wpt/html/dom/render-blocking/script-inserted-style-element.html`
- `external/wpt/html/dom/render-blocking/remove-attr-script-keeps-blocking.html`
- `external/wpt/html/dom/render-blocking/script-inserted-stylesheet-link.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-005.html`
- `external/wpt/html/dom/render-blocking/link-rel-expect-shadow-link-shadow-target-script.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-018.html`
- `external/wpt/html/dom/render-blocking/remove-pending-async-render-blocking-script.html`
- `external/wpt/html/dom/render-blocking/remove-attr-stylesheet-link-keeps-blocking.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-036.html`
- `external/wpt/html/dom/render-blocking/expect-parser-associated-form.html`
- `external/wpt/html/dom/render-blocking/remove-attr-style-keeps-blocking.html`
- `external/wpt/html/dom/render-blocking/parser-inserted-module-script.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-013.html`
- `external/wpt/html/dom/render-blocking/link-rel-expect-supported.html`
- `external/wpt/html/dom/render-blocking/non-render-blocking-scripts.optional.html`
- `external/wpt/html/dom/render-blocking/parser-blocking-script.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-023.html`
- `external/wpt/html/dom/render-blocking/render-blocking-during-update-the-rendering-crash.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-029.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-042.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-021.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-031.html`
- `external/wpt/html/dom/render-blocking/element-render-blocking-010.html`
- `external/wpt/html/dom/idlharness.https.html?include=(Document|Window)`
- `external/wpt/html/dom/reflection-sections.html`
- `external/wpt/html/dom/self-origin.any.html`
- `external/wpt/html/dom/reflection-forms.html`
- `external/wpt/html/dom/aria-element-reflection-labelledby.html`
- `external/wpt/html/dom/reflection-grouping.html`
- `external/wpt/html/dom/idlharness.any.worker.html`
- `external/wpt/html/dom/idlharness.https.html?include=HTML.+`
- `external/wpt/html/dom/access-key-label.html`
- `external/wpt/html/dom/reflection-forms-weekmonth.html`
- `editing/pasteboard/subframe-dragndrop-1.html`
- `editing/pasteboard/no-clipboard-event-to-hidden-selection.html`
- `editing/pasteboard/drop-text-events-sideeffect.html`
- `editing/pasteboard/paste-blockquote-into-blockquote-4.html`
- `editing/pasteboard/smart-paste-008.html`
- `editing/pasteboard/page-zoom.html`
- `editing/pasteboard/smart_paste.html`
- `editing/pasteboard/copy-cut-paste-keyevent.html`
- `editing/pasteboard/drop-link.html`
- `editing/pasteboard/paste-table-with-empty-last-cell.html`
- `editing/pasteboard/do-not-copy-unnecessary-styles-2.html`
- `editing/pasteboard/styled-element-markup.html`
- `editing/pasteboard/copy_and_paste_with_block_style.html`
- `editing/pasteboard/copy-paste-bidi.html`
- `editing/pasteboard/paste-newline-in-all-selected-textarea.html`
- `editing/pasteboard/5761530-2.html`
- `editing/pasteboard/drop-file-svg.html`
- `editing/pasteboard/get-data-text-plain-paste.html`
- `editing/pasteboard/paste-drop-linebreak-into-text-input.html`
- `editing/pasteboard/contenteditable-pre-2.html`
- `editing/pasteboard/selectall-copy-list-with-block.html`
- `editing/pasteboard/4922709.html`
- `editing/pasteboard/input-field-1.html`
- `editing/pasteboard/paste-text-with-style-3.html`
- `editing/pasteboard/paste-noscript-svg.html`
- `editing/pasteboard/data-transfer-items-drag-drop-string.html`
- `editing/pasteboard/data-transfer-items-drag-drop-file.html`
- `editing/pasteboard/smart-paste-in-text-control.html`
- `editing/pasteboard/paste-after-inline-style-element.html`
- `editing/pasteboard/paste-placeholder-input.html`
- `editing/pasteboard/drag-and-drop-inputimage-contenteditable.html`
- `editing/pasteboard/paste-svg-use.html`
- `editing/pasteboard/innerText-inline-table.html`
- `editing/pasteboard/paste-from-excel.html`
- `editing/pasteboard/19644-1.html`
- `editing/pasteboard/paste-text-at-tabspan-003.html`
- `editing/pasteboard/clipboard-image-paste-types.html`
- `editing/pasteboard/insert-font-with-size-and-css.html`
- `editing/pasteboard/cut-copy-contenteditable-false-boundary.html`
- `editing/pasteboard/insert-font-weight2.html`
- `editing/pasteboard/data-transfer-items-image-png-details.html`
- `editing/pasteboard/copy-paste-ruby-text.html`
- `editing/pasteboard/paste-into-table-cell.html`
- `editing/pasteboard/paste-text-events.html`
- `editing/pasteboard/data-transfer-items.html`
- `editing/pasteboard/paste-image-twice.html`
- `editing/pasteboard/can-read-in-dragstart-event.html`
- `editing/pasteboard/smart-paste-003-trailing-whitespace.html`
- `editing/pasteboard/copy_image_and_select.html`
- `editing/pasteboard/drag-and-drop-objectimage-contenteditable.html`
- `editing/pasteboard/paste-link-stylesheet.html`
- `editing/pasteboard/paste-into-blockquote-with-document-font-color.html`
- `editing/pasteboard/drop-text-without-selection.html`
- `editing/pasteboard/bad-placeholder.html`
- `editing/pasteboard/drag-drop-to-data-url.html`
- `editing/pasteboard/paste-blockquote-into-blockquote.html`
- `editing/pasteboard/drag-drop-copy-text.html`
- `editing/pasteboard/4744008.html`
- `editing/pasteboard/drag-list-item.html`
- `editing/pasteboard/copy-text-with-backgroundcolor.html`
- `editing/pasteboard/paste_text.html`
- `editing/pasteboard/drag-drop-url-to-textonly-editable-div.html`
- `editing/pasteboard/paste-list-001.html`
- `editing/pasteboard/copy-paste-first-line-in-textarea.html`
- `editing/pasteboard/paste-text-with-style.html`
- `editing/pasteboard/can-read-in-copy-and-cut-events.html`
- `editing/pasteboard/crash-accessing-clipboardData-types.html`
- `editing/pasteboard/paste_div_with_style.html`
- `editing/pasteboard/drag-image-in-about-blank-frame.html`
- `editing/pasteboard/drag-drop-modifies-page.html`
- `editing/pasteboard/paste_plain_text_to_newlines.html`
- `editing/pasteboard/paste-event-only-once.html`
- `editing/pasteboard/paste-text-at-tabspan-002.html`
- `editing/pasteboard/input-with-display-none-div.html`
- `editing/pasteboard/file-input-files-access.html`
- `editing/pasteboard/copy-without-common-block-crash.html`
- `editing/pasteboard/extend_table_selection_crash_test.html`
- `editing/pasteboard/paste-plaintext-user-select-none.html`
- `editing/pasteboard/paste-pre-001.html`
- `editing/pasteboard/style-from-rules.html`
- `editing/pasteboard/smart-drag-drop.html`
- `editing/pasteboard/paste-table-002.html`
- `editing/pasteboard/paste-text-with-style-2.html`
- `editing/pasteboard/paste-without-nesting.html`
- `editing/pasteboard/copy-paste-white-space.html`
- `editing/pasteboard/preserve-underline-color.html`
- `editing/pasteboard/paste-text-012.html`
- `editing/pasteboard/paste-pre-002.html`
- `editing/pasteboard/paste-sanitize-crash-2.html`
- `editing/pasteboard/5006779.html`
- `editing/pasteboard/paste_line_endings.html`
- `editing/pasteboard/5665299.html`
- `editing/pasteboard/5078739.html`
- `editing/pasteboard/paste-unrendered-select.html`
- `editing/pasteboard/paste-blockquote-3.html`
- `editing/pasteboard/drop-inputtext-acquires-style.html`
- `editing/pasteboard/onpaste-text-html-types.html`
- `editing/pasteboard/4840662.html`
- `editing/pasteboard/paste-text-at-tabspan-001.html`
- `editing/pasteboard/newlines-around-floating-or-positioned.html`
- `editing/pasteboard/clipboard-customData.html`
- `editing/pasteboard/input-with-visibility-hidden.html`
- `editing/pasteboard/text-selection.html`
- `editing/pasteboard/paste-unstyled-link.html`
- `editing/pasteboard/paste-list-002.html`
- `editing/pasteboard/restore-collapsed-space-for-copy.html`
- `editing/pasteboard/paste-text-010.html`
- `editing/pasteboard/paste-text-with-style-5.html`
- `editing/pasteboard/paste_text_with_text_transform.html`
- `editing/pasteboard/paste_before_placeholder.html`
- `editing/pasteboard/paste-text-015.html`
- `editing/pasteboard/paste-text-017.html`
- `editing/pasteboard/drop-text-events.html`
- `editing/pasteboard/4242293.html`
- `editing/pasteboard/paste-list-004.html`
- `editing/pasteboard/paste-text-with-style-6.html`
- `editing/pasteboard/paste-table-cells.html`
- `editing/pasteboard/paste-into-table-cell-2.html`
- `editing/pasteboard/paste-as-plaintext-only-has-text.html`
- `editing/pasteboard/copy-backslash-with-euc.html`
- `editing/pasteboard/mathml-sanitizer-bypass.html`
- `editing/pasteboard/line-feed-between-br-and-b-should-not-reorder-pasted-content.html`
- `editing/pasteboard/5480736.html`
- `editing/pasteboard/set_data_typeof_return.html`
- `editing/pasteboard/avoid-copying-body-with-background.html`
- `editing/pasteboard/drag-drop-input-textarea.html`
- `editing/pasteboard/paste-before-tab-span.html`
- `editing/pasteboard/copy-paste-ruby-text-with-block.html`
- `editing/pasteboard/drop-text-events-sideeffect-crash.html`
- `editing/pasteboard/paste-text-014.html`
- `editing/pasteboard/drag-and-drop-image-contenteditable.html`
- `editing/pasteboard/paste_line_endings_2.html`
- `editing/pasteboard/selection-paste-crash.html`
- `editing/pasteboard/paste-blockquote-2.html`
- `editing/pasteboard/paste-removing-iframe.html`
- `editing/pasteboard/copy-paste-float.html`
- `editing/pasteboard/paste-sanitize-crash-1.html`
- `editing/pasteboard/undoable-fragment-removes.html`
- `editing/pasteboard/paste-wrapped-blockquote-into-nonblockquote.html`
- `editing/pasteboard/pasting-tabs.html`
- `editing/pasteboard/replacement-fragment-remove-unrendered-node-crash.html`
- `editing/pasteboard/files-during-page-drags.html`
- `editing/pasteboard/dataTransfer-setData-getData.html`
- `editing/pasteboard/paste-text-013.html`
- `editing/pasteboard/drag-drop-dead-frame.html`
- `editing/pasteboard/paste-text-016.html`
- `editing/pasteboard/clipboard-event-targets-noneditable-focused-elements.html`
- `editing/pasteboard/copy-display-none.html`
- `editing/pasteboard/paste-text-with-style-4.html`
- `editing/pasteboard/paste-head-contents.html`
- `editing/pasteboard/copy-summary-crash.html`
- `editing/pasteboard/data-transfer-items-drag-drop-entry.html`
- `editing/pasteboard/copy-two-pasteboard-types-both-work.html`
- `editing/pasteboard/onpaste-text-html.html`
- `editing/pasteboard/paste-at-end-of-node-followed-by-inline-element.html`
- `editing/pasteboard/normalize-nbsp-paste-and-match-style-crash.html`
- `editing/pasteboard/mixed_editability.html`
- `editing/pasteboard/block-wrappers-necessary.html`
- `editing/pasteboard/dragstart-contains-default-content.html`
- `editing/pasteboard/copy_and_paste_with_anchor_text.html`
- `editing/pasteboard/paste-list-003.html`
- `editing/pasteboard/drag-drop-url-with-style.html`
- `editing/pasteboard/paste-event-target-outside-textarea.html`
- `editing/pasteboard/copy-standalone-image-escaping.html`
- `editing/pasteboard/paste-blockquote-into-blockquote-3.html`
- `editing/pasteboard/quirks-mode-br-1.html`
- `editing/pasteboard/paste-noscript.html`
- `editing/pasteboard/pasteboard_with_unfocused_selection.html`
- `editing/pasteboard/5780697-1.html`
- `editing/pasteboard/paste-visible-script.html`
- `editing/pasteboard/copy_and_paste_with_link.html`
- `editing/pasteboard/paste-double-nested-blockquote-before-blockquote.html`
- `editing/pasteboard/merge-start-blockquote.html`
- `editing/pasteboard/copy-null-characters.html`
- `editing/pasteboard/preserve-line-break-at-end-of-pasted-content.html`
- `editing/pasteboard/merge-end-blockquote.html`
- `editing/pasteboard/paste-4039777-fix.html`
- `editing/pasteboard/select-element-1.html`
- `editing/pasteboard/get-data-text-plain-drop.html`
- `editing/pasteboard/pasting-empty-html-falls-back-to-text.html`
- `editing/pasteboard/do-not-copy-unnecessary-styles.html`
- `editing/pasteboard/clipboard-event-targets-visible-unfocused-selection.html`
- `editing/pasteboard/7955.html`
- `editing/pasteboard/5521237.html`
- `editing/pasteboard/data-transfer-items-image-png.html`
- `editing/pasteboard/copy-crash-with-extraneous-attribute.html`
- `editing/pasteboard/copy_and_paste_unselectable_elements.html`
- `editing/pasteboard/clipboardData-empty-types-is-not-null.html`
- `editing/pasteboard/pasting-into-p-should-not-nest-p.html`
- `editing/pasteboard/drag-drop-list.html`
- `editing/pasteboard/paste-xml.xhtml`
- `editing/pasteboard/copy-cut-paste-supported.html`
- `editing/pasteboard/insert-u-with-text-decoration-none.html`
- `editing/pasteboard/copy_and_paste_with_colored_text.html`
- `editing/pasteboard/paste-plaintext-nowrap.html`
- `editing/pasteboard/paste_select_element.html`
- `editing/pasteboard/drag-drop-input-in-svg.svg`
- `editing/pasteboard/paste-multiline-plain-text-into-table-cell.html`
- `editing/pasteboard/5780697-2.html`
- `editing/pasteboard/paste-blockquote-1.html`
- `editing/pasteboard/copy_ending_at_end_of_block.html`
- `editing/pasteboard/paste-blockquote-before-blockquote.html`
- `editing/pasteboard/cut-paste-entire-li-content.html`
- `editing/pasteboard/paste-table-001.html`
- `editing/pasteboard/19644-2.html`
- `editing/pasteboard/paste_with_spaces.html`
- `editing/pasteboard/6018653.html`
- `editing/pasteboard/copy-crash.html`
- `editing/pasteboard/paste-with-display-inline-style.html`
- `editing/pasteboard/paste-code-in-pre.html`
- `editing/pasteboard/drag-drop-iframe-refresh-crash.html`
- `editing/pasteboard/copy-in-password-field.html`
- `editing/pasteboard/copy-paste-underlined.html`
- `editing/pasteboard/cut-text-001.html`
- `editing/pasteboard/pasting-object.html`
- `editing/pasteboard/copy-paste-pre-line-content.html`
- `editing/pasteboard/paste_match_style.html`
- `editing/pasteboard/5761530-1.html`
- `editing/pasteboard/contenteditable-pre.html`
- `editing/pasteboard/4947130.html`
- `editing/pasteboard/display-block-on-spans.html`
- `editing/pasteboard/paste-delete-insertion-position-skip-paragraph.html`
- `editing/pasteboard/insert-font-weight.html`
- `editing/pasteboard/paste-and-sanitize.html`
- `editing/pasteboard/paste-blockquote-into-blockquote-2.html`
- `editing/pasteboard/file-drag-to-editable.html`
- `editing/pasteboard/extended_table_selection.html`
- `editing/pasteboard/paste_plain_text_in_list.html`
- `editing/pasteboard/drag-drop-url-text.html`
- `editing/pasteboard/paste-noplugin.html`
- `editing/pasteboard/copy-resolves-urls.html`
- `editing/pasteboard/drag-and-drop-svg-use-sanitize.html`
- `editing/pasteboard/drag-prioritizes-draggable-container-over-image.html`
- `editing/pasteboard/merge-start-list.html`
- `editing/pasteboard/paste-text-011.html`
- `editing/pasteboard/copy_crossing_editing_boundary.html`
- `editing/pasteboard/drag-selected-image-to-contenteditable.html`
- `editing/pasteboard/copy-element-with-conflicting-background-color-from-rule.html`
- `editing/pasteboard/paste-blockquote-and-paragraph-break.html`
- `editing/pasteboard/cut-paste-formatting-tag.html`
- `editing/pasteboard/paste-table-003.html`
- `editing/pasteboard/block-stylesheet-import-rules.html`
- `editing/pasteboard/pasting-word-in-div-extra-line.html`

</details>

### Security review: Passed

- New C++ parsing of page-controlled text: the tokenizers scan the code text of `<code highlight>` elements.
- They are plain index loops over a WTF::String that read only inside the range being scanned (lookahead goes through `At(i, end)`, which returns 0 past the end), with std::array tables, no recursion beyond one level of embedding (HTML into CSS/JS/JSON), and roughly linear time; code text is capped at 1 MiB.
- Token offsets are clamped to each Text node and to the painted fragment before use.
- Tokens are cached in a Document supplement keyed by WeakMember element and Text, so removed nodes are dropped by GC; no raw pointers are kept.
- No script runs during style, layout, paint or copy; nothing crosses origins or processes.
- The copied HTML holds only resolved colors and decoration values, not the token category or language, and is built with the existing attribute-value escaping.
- `::token()` keys use U+0000 as the category/language separator, which CSS cannot produce (the CSS tokenizer turns NUL into U+FFFD), so a selector can't forge a language key.

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Not passed**: 12/27 proposal tests; web_tests: 3 tests ran as expected, 8 didn't: New failures: wpt_internal/highlight-attribute/token-pseudo-element.html, wpt_internal/highlight-attribute/reftests/dynamic.html, wpt_internal/highlight-attribute/reftests/unknown-language.html, wpt_internal/highlight-attribute/reftests/javascript.html, wpt_internal/highlight-attribute/reftests/css.html, wpt_internal/highlight-attribute/reftests/json.html, wpt_internal/highlight-attribute/reftests/html.html, wpt_internal/highlight-attribute/reftests/typescript.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/highlight-attribute`.

Ran 2026-12-18 05:19 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.9 minutes.

21 tests: 5 passed, 16 failed.

### Didn't pass or didn't run

- `highlight-attribute/tests/token-pseudo-element.html`: **failed** (2/10 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  ::token() is a valid selector for every token category
  assert_true: comment expected true got false
  FAIL  ::token() with a name that is not a token category is still valid
  assert_true: unknown name expected true got false
  FAIL  ::token() takes an optional language, and an unknown language is still valid
  assert_true: ::token(keyword, js) expected true got false
  FAIL  ::token() with a language matches every name of the language
  assert_equals: js expected &quot;rgb(13, 14, 15)&quot; but got &quot;&quot;
  FAIL  an author rule styles ::token()
  assert_equals: expected &quot;rgb(1, 2, 3)&quot; but got &quot;&quot;
  FAIL  ::token() properties that nothing else sets are inherited from the parent element (highlight inheritance)
  assert_equals: expected &quot;rgb(4, 5, 6)&quot; but got &quot;&quot;
  FAIL  the default theme applies to every element, so its color is not inherited from an ancestor&#39;s ::token()
  assert_equals: a descendant selector reaches the code expected &quot;rgb(10, 11, 12)&quot; but got &quot;&quot;
  FAIL  the default theme follows color-scheme
  assert_not_equals: comment got disallowed value &quot;&quot;</pre>

  </details>
- `highlight-attribute/tests/reftests/css.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like css-ref.html
  The screenshots differ in 2470 places.</pre>

  </details>
- `highlight-attribute/tests/reftests/dynamic.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like dynamic-ref.html
  The screenshots differ in 381 places.</pre>

  </details>
- `highlight-attribute/tests/reftests/html.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like html-ref.html
  The screenshots differ in 2641 places.</pre>

  </details>
- `highlight-attribute/tests/reftests/javascript.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like javascript-ref.html
  The screenshots differ in 1950 places.</pre>

  </details>
- `highlight-attribute/tests/reftests/json.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like json-ref.html
  The screenshots differ in 730 places.</pre>

  </details>
- `highlight-attribute/tests/reftests/typescript.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like typescript-ref.html
  The screenshots differ in 1176 places.</pre>

  </details>
- `highlight-attribute/tests/reftests/unknown-language.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like unknown-language-ref.html
  The screenshots differ in 176 places.</pre>

  </details>
- `wpt_internal/highlight-attribute/token-pseudo-element.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] ::token() is a valid selector for every token category
    assert_true: comment expected true got false
  [FAIL] ::token() with a name that is not a token category is still valid
    assert_true: unknown name expected true got false
  [FAIL] ::token() takes an optional language, and an unknown language is still valid
    assert_true: ::token(keyword, js) expected true got false
  [FAIL] ::token() with a language matches every name of the language
    assert_equals: js expected &quot;rgb(13, 14, 15)&quot; but got &quot;&quot;
  [FAIL] an author rule styles ::token()
    assert_equals: expected &quot;rgb(1, 2, 3)&quot; but got &quot;&quot;
  [FAIL] ::token() properties that nothing else sets are inherited from the parent element (highlight inheritance)
    assert_equals: expected &quot;rgb(4, 5, 6)&quot; but got &quot;&quot;
  [FAIL] the default theme applies to every element, so its color is not inherited from an ancestor&#39;s ::token()
    assert_equals: a descendant selector reaches the code expected &quot;rgb(10, 11, 12)&quot; but got &quot;&quot;</pre>

  </details>
- `wpt_internal/highlight-attribute/reftests/dynamic.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000525C021053A8 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/highlight-attribute/reftests/unknown-language.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000525C0210CE50 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/highlight-attribute/reftests/javascript.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000525C021035A8 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/highlight-attribute/reftests/css.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000525C0210BA28 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/highlight-attribute/reftests/json.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000525C02113B90 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/highlight-attribute/reftests/html.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000525C021075F0 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/highlight-attribute/reftests/typescript.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000525C0210F7E8 URL: about:blank?reset-web-test</pre>

  </details>

<details markdown="1"><summary>5 passed</summary>

- `highlight-attribute/tests/dom.html` (4/4 subtests)
- `highlight-attribute/tests/idl.html` (6/6 subtests)
- `wpt_internal/highlight-attribute/edge-cases.html`
- `wpt_internal/highlight-attribute/dom.html`
- `wpt_internal/highlight-attribute/idl.html`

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

Only a reflected DOMString attribute (generated bindings, no C++ parsing) and a getter that returns a constant list of strings. No untrusted input parsed in C++, no new pointers or GC members, no IPC, no script during style or layout, nothing cross-origin; the frozen array is cached per CSS namespace object, so per window.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
