# Line numbers and marked lines patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-30 rebuilt this patch on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

148/148 proposal tests; web_tests: 45 tests ran as expected, 3 didn't: New failures: wpt_internal/line-numbers/reftests/numbers-style.html, wpt_internal/line-numbers/reftests/numbers.html, wpt_internal/line-numbers/reftests/marks-text-style.html

Ran 2026-12-30 05:56 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

97 tests: 91 passed, 3 skipped, 3 failed.

#### Didn't pass or didn't run

- `wpt_internal/line-numbers/reftests/numbers-style.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000761C0210CCB8 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/line-numbers/reftests/numbers.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000761C0210F0A0 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/line-numbers/reftests/marks-text-style.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000761C0210B398 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/line-numbers/manual/links-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/line-numbers/manual/numbers-and-marks-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/line-numbers/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>91 passed</summary>

- `line-numbers/tests/accessibility.html` (2/2 subtests)
- `line-numbers/tests/contrast.html` (12/12 subtests)
- `line-numbers/tests/copy.https.html` (1/1 subtests)
- `line-numbers/tests/css.html` (13/13 subtests)
- `line-numbers/tests/dom.html` (12/12 subtests)
- `line-numbers/tests/find-in-page.tentative.html` (1/1 subtests)
- `line-numbers/tests/gutter.html` (12/12 subtests)
- `line-numbers/tests/idl.html` (15/15 subtests)
- `line-numbers/tests/interaction.html` (3/3 subtests)
- `line-numbers/tests/lines.html` (17/17 subtests)
- `line-numbers/tests/links.html` (25/25 subtests)
- `line-numbers/tests/reftests/marks-border.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-cascade.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-content-box.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-default-kind.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-dynamic.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-image.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-inline.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-kinds.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-line-boxes.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-lines.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-once.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-opacity.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-outline.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-scroll.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-shadow.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-text-style.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-tokens.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers-and-marks.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers-baseline.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers-content.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers-lines.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers-linestart.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers-nested.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers-rtl.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers-scroll.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers-style.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers-vertical.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers.html` (1/1 subtests)
- `line-numbers/tests/reftests/target-cleared.html` (1/1 subtests)
- `line-numbers/tests/reftests/target-follows.html` (1/1 subtests)
- `line-numbers/tests/reftests/target-history.html` (1/1 subtests)
- `line-numbers/tests/reftests/target-inline.html` (1/1 subtests)
- `line-numbers/tests/reftests/target-kinds.html` (1/1 subtests)
- `line-numbers/tests/reftests/target.html` (1/1 subtests)
- `wpt_internal/line-numbers/edge-cases.html`
- `wpt_internal/line-numbers/dom.html`
- `wpt_internal/line-numbers/gutter.html`
- `wpt_internal/line-numbers/reftests/marks-border.html`
- `wpt_internal/line-numbers/reftests/marks-kinds.html`
- `wpt_internal/line-numbers/reftests/marks-content-box.html`
- `wpt_internal/line-numbers/reftests/marks-once.html`
- `wpt_internal/line-numbers/reftests/numbers-baseline.html`
- `wpt_internal/line-numbers/reftests/numbers-content.html`
- `wpt_internal/line-numbers/reftests/numbers-rtl.html`
- `wpt_internal/line-numbers/reftests/target-follows.html`
- `wpt_internal/line-numbers/reftests/numbers-scroll.html`
- `wpt_internal/line-numbers/reftests/marks-dynamic.html`
- `wpt_internal/line-numbers/reftests/numbers-vertical.html`
- `wpt_internal/line-numbers/reftests/marks-cascade.html`
- `wpt_internal/line-numbers/reftests/marks-scroll.html`
- `wpt_internal/line-numbers/reftests/numbers-nested.html`
- `wpt_internal/line-numbers/reftests/marks-shadow.html`
- `wpt_internal/line-numbers/reftests/target.html`
- `wpt_internal/line-numbers/reftests/marks-opacity.html`
- `wpt_internal/line-numbers/reftests/marks-line-boxes.html`
- `wpt_internal/line-numbers/reftests/marks-lines.html`
- `wpt_internal/line-numbers/reftests/marks-tokens.html`
- `wpt_internal/line-numbers/reftests/numbers-lines.html`
- `wpt_internal/line-numbers/reftests/marks-default-kind.html`
- `wpt_internal/line-numbers/reftests/target-cleared.html`
- `wpt_internal/line-numbers/reftests/marks.html`
- `wpt_internal/line-numbers/reftests/numbers-and-marks.html`
- `wpt_internal/line-numbers/reftests/numbers-linestart.html`
- `wpt_internal/line-numbers/reftests/target-history.html`
- `wpt_internal/line-numbers/reftests/marks-outline.html`
- `wpt_internal/line-numbers/reftests/marks-image.html`
- `wpt_internal/line-numbers/reftests/marks-inline.html`
- `wpt_internal/line-numbers/reftests/target-kinds.html`
- `wpt_internal/line-numbers/reftests/target-inline.html`
- `wpt_internal/line-numbers/links.html`
- `wpt_internal/line-numbers/copy.https.html`
- `wpt_internal/line-numbers/find-in-page.tentative.html`
- `wpt_internal/line-numbers/lines.html`
- `wpt_internal/line-numbers/accessibility.html`
- `wpt_internal/line-numbers/interaction.html`
- `wpt_internal/line-numbers/idl.html`
- `wpt_internal/line-numbers/marked-text.html`
- `wpt_internal/line-numbers/contrast.html`
- `wpt_internal/line-numbers/css.html`

</details>

### Memory safety: Not passed

- 2314 tests ran as expected, 126 didn't: 104 of them also fail without the feature.
- Unsteady: external/wpt/css/css-pseudo/marker-text-combine-upright-dynamic.html.
- New failures: wpt_internal/line-numbers/reftests/numbers-style.html, wpt_internal/line-numbers/reftests/marks-text-style.html, wpt_internal/line-numbers/reftests/numbers.html

Ran 2026-12-30 05:56 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

2523 tests: 2149 passed, 83 skipped, 18 unexpected pass, 165 expected failures, 104 known failures, 1 unsteady, 3 failed.

#### Didn't pass or didn't run

- `wpt_internal/line-numbers/reftests/numbers.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000011E40210FB00 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/line-numbers/reftests/marks-text-style.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000011E40210FC68 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/line-numbers/reftests/numbers-style.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000011E40210F290 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/marker-text-combine-upright-dynamic.html`: **unsteady** (FAIL PASS). Failed, then passed when run again (FAIL PASS). Not yet compared with the feature off.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02111018 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/use-detach.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02107838 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-013a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE40210B890 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003d.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE4021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/zoom-coords-viewattr-01-b.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02107608 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/hit-test-with-br.xhtml`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC0210B2D8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-018.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402107DF8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/ems-display-none.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC0210EBA0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/js-update-stop-linked-gradient.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02112B80 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/append-text-node-to-tspan.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402110868 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/absolute-sized-content-with-resources.xhtml`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02113130 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/remove-tspan-from-text.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF40210AF90 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-015a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402113308 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/window.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402109D10 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003b.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402113620 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-018a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE40210CDA8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/remove-text-node-from-tspan.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402113050 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/text-rescale.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF40210BDD8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/text-selection-text-05-t.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF40211CFC8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/exs-display-none.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF4021070F0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/compositing/become-overlay-composited-layer.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC0210EAA0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/compositing/composited-document-element.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC0210E8B8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/compositing/text-match-highlight.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF40210EE58 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/iframe-display-none-to-display-block.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402112790 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/modify-text-node-in-tspan.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402103998 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/nested-embedded-svg-size-changes.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC021105B8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003g.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE40210F1B8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/line-flow-with-floats-3.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE4021055F0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/css/getComputedStyle/computed-style-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This test documents all computed styles on a &lt;div&gt; element.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  -webkit-border-horizontal-spacing: 0px
  -webkit-border-image: none
  -webkit-border-vertical-spacing: 0px
  -webkit-box-align: stretch
  -webkit-box-decoration-break: slice
  -webkit-box-direction: normal
  -webkit-box-flex: 0
  -webkit-box-ordinal-group: 1
  -webkit-box-orient: horizontal
  -webkit-box-pack: start
  -webkit-box-reflect: none
  -webkit-font-smoothing: auto
  -webkit-line-break: auto</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-003.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA40210D108 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-020a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA402107788 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-015.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC021077D0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003f.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02107BC0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-020.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210F1B8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-011.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210B4A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-013b.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02113548 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-015b.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210F008 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003e.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210B7B8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-013.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210B578 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-019a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402107818 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-011a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210B338 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003c.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402111570 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-003a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402107818 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-011b.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210AFD8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-019.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE4021077D0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-002.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402103710 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-property-002.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE4021131A0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/embedded-svg-size-changes.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4021122D0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/filter-width-update.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210AE90 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/foreignObject-crash-on-hover.xml`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4021037E0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/canvas-resize-no-full-invalidation.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE4021126D8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/css/getComputedStyle/computed-style-without-renderer-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This test documents all computed styles on a display: none &lt;span&gt;.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  -webkit-border-horizontal-spacing: 0px
  -webkit-border-image: none
  -webkit-border-vertical-spacing: 0px
  -webkit-box-align: stretch
  -webkit-box-decoration-break: slice
  -webkit-box-direction: normal
  -webkit-box-flex: 0
  -webkit-box-ordinal-group: 1
  -webkit-box-orient: horizontal
  -webkit-box-pack: start
  -webkit-box-reflect: none
  -webkit-font-smoothing: auto
  -webkit-line-break: auto</pre>

  </details>
- `paint/invalidation/subtree-root-skipped.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE40210B150 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/scroll/overflow-scroll-delete.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210ECD0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/scroll/resize-scrollable-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402105258 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/scroll/overflow-move-after-scroll.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  {
    &quot;layers&quot;: [
      {
        &quot;name&quot;: &quot;Scrolling background of LayoutView #document&quot;,
        &quot;bounds&quot;: [800, 600],
        &quot;contentsOpaque&quot;: true,
        &quot;backgroundColor&quot;: &quot;#FFFFFF&quot;
      },
      {
        &quot;name&quot;: &quot;LayoutBlockFlow (positioned, relayout-boundary) DIV id=&#39;scroller&#39; class=&#39;scroller&#39;&quot;,
        &quot;bounds&quot;: [700, 400],
        &quot;drawsContent&quot;: false,
        &quot;transform&quot;: 1
      },
      {</pre>

  </details>
- `paint/invalidation/scroll/caret-invalidation-in-overflow-scroll.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210EB60 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/scroll/resize-scrollable-div.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402103560 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/selection/japanese-rl-selection-clear.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  {
    &quot;layers&quot;: [
      {
        &quot;name&quot;: &quot;Scrolling background of LayoutView #document&quot;,
        &quot;bounds&quot;: [800, 600],
        &quot;contentsOpaque&quot;: true,
        &quot;backgroundColor&quot;: &quot;#FFFFFF&quot;,
        &quot;invalidations&quot;: [
          [334, 123, 439, 399],
          [393, 123, 384, 404]
        ]
      }
    ]
  }</pre>

  </details>
- `paint/invalidation/table/composited-table-background-initial-empty.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC4021137D0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/single-line-cells-repeating-thead-break-inside-on-thead-only.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC40210C7C0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/selection/selected-replaced.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402112DD8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/composited-table-background-colgroup-initial-empty.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210B4D8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/composited-table-background-section-initial-empty.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02112DF8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/overflow/flexible-box-overflow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02103D30 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/composited-table-background-colgroup.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02103B00 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/composited-table-background-section-composited-row.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02113FA0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/composited-table-background-composited-row.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02103A70 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/composited-table-background.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210F618 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/text-shadow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402103B80 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/composited-table-background-col-initial-empty.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC40210D228 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/composited-table-background-section-composited-row-initial-empty.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC402107C98 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/composited-table-background-composited-row-initial-empty.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC402107B68 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/composited-table-background-col-span-initial-empty.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC402103B90 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/composited-table-background-col-span.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC402107898 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/no-caret-repaint-in-non-content-editable-element.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC4021072B0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/composited-table-background-col.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC402110958 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/composited-table-background-section.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02103B00 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/overflow/inline-block-overflow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02103700 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/selection/text-selection-rect-in-overflow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210EC60 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/layer-outline-horizontal.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210D208 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/iframe-display-block-to-display-none.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402108FD8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/line-flow-with-floats-1.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB40210D4E8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/line-flow-with-floats-4.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB4021116B8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/line-flow-with-floats-2.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB4021055F0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/invalidation-after-opacity-change-subtree.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402110A20 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/line-flow-with-floats-9.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB40210CCC0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/line-flow-with-floats-7.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB4021055F0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/line-flow-with-floats-5.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB4021055F0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/list-marker.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402110A68 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/line-flow-with-floats-6.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402110E38 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/delete-into-nested-block.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402111080 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/text-shadow-horizontal.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB40210B130 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/forms/button-reset-focus-by-mouse-then-keydown.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC021072E0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/forms/checkbox-focus-by-mouse-then-keydown.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC021125E8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/line-flow-with-floats-10.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE4021055F0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/forms/range-focus-by-mouse-then-keydown.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC0210B110 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/line-flow-with-floats-8.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB40210AD78 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/text-match-document-change.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402105498 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/forms/radio-focus-by-mouse-then-keydown.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC0210ED50 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/forms/submit-focus-by-mouse-then-keydown.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02103730 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/layer-outline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02103C10 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/inline-outline-repaint.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210B578 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-003.html?class=text-top`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-003.html?class=baseline`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-002.html?class=middle`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-002.html?class=central`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-003.html?class=ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-inline-box-dynamic-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210F710 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-003.html?class=alphabetic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-002.html?class=mathematical`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-002.html?class=baseline`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-nested-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02103950 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-inline-box-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210B728 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-003.html?class=hanging`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-003.html?class=mathematical`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-inline-box-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C021095E0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-002.html?class=alphabetic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-002.html?class=text-top`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-inline-box-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02111958 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-003.html?class=text-top`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-002.html?class=ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-002.html?class=hanging`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-002.html?class=text-top`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-003.html?class=middle`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-003.html?class=hanging`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-003.html?class=baseline`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-atomic-inline-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02111640 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-002.html?class=text-bottom`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-002.html?class=middle`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-003.html?class=alphabetic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-002.html?class=mathematical`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/atomic-inline-intrinsic-size-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] An inline-block next to text (inlineBlock, min-content)
    assert_equals: expected 40 but got 20
  [FAIL] An inline-block next to text (inlineBlock, max-content)
    assert_equals: expected 110 but got 51
  [FAIL] An inline-flex box next to text (inlineFlex, min-content)
    assert_equals: expected 70 but got 35
  [FAIL] An inline-flex box next to text (inlineFlex, max-content)
    assert_equals: expected 130 but got 61
  [FAIL] An inline-block with min-width and max-width (inlineBlockWithMinAndMaxWidth, max-content)
    assert_equals: expected 105 but got 73
  [FAIL] An inline-block with width: min-content (inlineBlockWithMinContentWidth, min-content)
    assert_equals: expected 40 but got 20
  [FAIL] An inline-block with width: min-content (inlineBlockWithMinContentWidth, max-content)
    assert_equals: expected 80 but got 38</pre>

  </details>
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-003.html?class=mathematical`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-003.html?class=ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-002.html?class=alphabetic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-003.html?class=central`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-003.html?class=central`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-002.html?class=text-bottom`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-003.html?class=text-bottom`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-002.html?class=central`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-nested-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02113330 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-002.html?class=baseline`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=ideographic-ink`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-button-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02111568 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=vrl,ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-initial-letter-start-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC0210F998 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=vlr,ideographic-ink`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-002.html?class=ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=vlr,ideographic-ink`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=vrl,ideographic-ink`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-002.html?class=vlr,ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-002.html?class=vlr,ideographic-ink`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-line-clamp-004.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC02114238 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC0210D150 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-043.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02103830 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=vlr,ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=vrl,ideographic-ink`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `paint/invalidation/scroll/fixed-img-src-change-after-scroll.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  {
    &quot;layers&quot;: [
      {
        &quot;name&quot;: &quot;Scrolling background of LayoutView #document&quot;,
        &quot;bounds&quot;: [785, 2016],
        &quot;contentsOpaque&quot;: true,
        &quot;backgroundColor&quot;: &quot;#FFFFFF&quot;,
        &quot;transform&quot;: 1
      },
      {
        &quot;name&quot;: &quot;LayoutImage (positioned, block, relayout-boundary) IMG id=&#39;img&#39;&quot;,
        &quot;bounds&quot;: [100, 100],
        &quot;transform&quot;: 2
      },
      {</pre>

  </details>
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-007.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02103BD8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/inline-focus.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  {
    &quot;layers&quot;: [
      {
        &quot;name&quot;: &quot;Scrolling background of LayoutView #document&quot;,
        &quot;bounds&quot;: [800, 600],
        &quot;contentsOpaque&quot;: true,
        &quot;backgroundColor&quot;: &quot;#FFFFFF&quot;,
        &quot;invalidations&quot;: [
          [583, 0, 217, 235]
        ]
      }
    ]
  }</pre>

  </details>
- `paint/invalidation/filters/filter-repaint-accelerated-child-with-filter-child.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS CRASH TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  {
    &quot;layers&quot;: [
      {
        &quot;name&quot;: &quot;Scrolling background of LayoutView #document&quot;,
        &quot;bounds&quot;: [800, 600],
        &quot;contentsOpaque&quot;: true,
        &quot;backgroundColor&quot;: &quot;#FFFFFF&quot;
      },
      {
        &quot;name&quot;: &quot;LayoutBlockFlow DIV class=&#39;blur&#39;&quot;,
        &quot;position&quot;: [8, 8],
        &quot;bounds&quot;: [200, 200]
      },
      {
        &quot;name&quot;: &quot;LayoutBlockFlow DIV class=&#39;accelerated&#39;&quot;,</pre>

  </details>
- `paint/invalidation/filters/filter-repaint-on-accelerated-layer.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS CRASH TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  {
    &quot;layers&quot;: [
      {
        &quot;name&quot;: &quot;Scrolling background of LayoutView #document&quot;,
        &quot;bounds&quot;: [800, 600],
        &quot;contentsOpaque&quot;: true,
        &quot;backgroundColor&quot;: &quot;#FFFFFF&quot;
      },
      {
        &quot;name&quot;: &quot;LayoutBlockFlow DIV class=&#39;blur&#39;&quot;,
        &quot;position&quot;: [8, 8],
        &quot;bounds&quot;: [200, 200]
      },
      {
        &quot;name&quot;: &quot;LayoutBlockFlow DIV id=&#39;resize&#39; class=&#39;accelerated&#39;&quot;,</pre>

  </details>
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=vrl,ideographic-ink`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-002.html?class=ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-fieldset-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC0210B498 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=vlr,ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-003.html?class=text-bottom`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-002.html?class=hanging`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/baseline-shift/baseline-shift-length-percentage.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC021077D0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/baseline-shift/baseline-shift-bottom-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC0210F488 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/baseline-shift/baseline-shift-top-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC021078F0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/baseline-shift/baseline-shift-center-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC0210F560 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/baseline-shift/baseline-shift-center.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC02103878 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/baseline-shift/baseline-shift-length-percentage-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC0210F5A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/baseline-shift/baseline-shift-bottom.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC02103830 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=ideographic-ink`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/baseline-shift/baseline-shift-top.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC0210B410 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/initial-letter/initial-letter-float-001-vlr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC0210F7A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=vlr,ideographic-ink`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=vrl,ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-002.html?class=ideographic-ink`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-002.html?class=vrl,ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=vlr,ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=ideographic-ink`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-014.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E840210F488 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/initial-letter/initial-letter-float-001-vrl.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02107938 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=vrl,ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-pseudo/first-letter-digraph.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402113AA0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-digraph-dynamic.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210B698 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-string-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02103E58 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-upright-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02103998 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210AF90 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02107398 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-003b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC021139C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-filled-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02109BC8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-004.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02112930 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-001z.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210F990 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE40210F638 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-001b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402107668 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-inset-marked-text-gap.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02112FA8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-004a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02107620 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-color.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC021139C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-upright-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210B800 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-padding.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210F098 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-005a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02103710 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-thickness-length-rounding-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02110DD8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-012c.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402108748 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004e.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02112AE0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-003a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210D6E0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-014.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-punctuation-3.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402114088 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004g.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4021076F8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-over-left-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402107AE0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-005.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE40210F290 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-property-003a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210F4D0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-dotted-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402103AB8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-over-right-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02103EE8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-underline-position-auto-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4021039E0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210B530 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-shape-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE4021055B0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-014a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE4021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004c.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE4021071A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-014b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402112E40 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-line-opacity-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210B0F8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-003c.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210B578 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-008.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402107620 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-over-right-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02110008 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-017b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE4021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004f.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-017a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-fill-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02112940 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-track-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02107300 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-027.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402107AA0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-045.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402110EF8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/selection-overlay-and-spelling-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402113308 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-057.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE4021075D8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/spelling-error-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE4021093A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-c0.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [2584:4352:1229/205717.427:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:17] ..\..\third_party\skia\src\ports\SkTypeface_win_dw.cpp(325) : error 0x80004002: 
  [2584:4352:1229/205717.427:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:34] No such interface supported
  There are 1 documents currently alive:
  - Document 00007EE402113590 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402103A28 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-digraph-document-lang-dynamic.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE40210B2F0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/svg-text-selection-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210D468 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/grammar-spelling-errors-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02103878 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-063.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02112D68 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/grammar-error-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210F5C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-fill-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02103730 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-thumb-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC0210EC08 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-fill-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC0210B038 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-track-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02112EF0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210B410 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-thickness-vertical-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402103950 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-017.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA402112C00 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-003d.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE40210F5A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-004.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402103998 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-track-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02107300 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-shadow/svg-stroke.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC0210EEA0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004d.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402107398 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-under-right-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE4021146E8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-over-left-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402103EE8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-open-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE40210D850 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-001a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402107620 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/selection-overlay-and-grammar-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB4021078F0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/grammar-spelling-errors-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402103878 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-under-left-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE40210BC78 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-dotted-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402107A58 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-004d.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-016.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-ruby-001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-002b.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-002.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-initial-letter-start-001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-color-001.xht`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-002a.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-010.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-007.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-004a.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-punctuation-2.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-position-under-right-001.xht`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-004c.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-012.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-004b.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-position-under-left-001.xht`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-021.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-decoration-044-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-090-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-097a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-046a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-090a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-092a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-thickness-nesting-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-049-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-044-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-071-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-097a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-096-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-021-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-090a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-091-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-097-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-092-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-048a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-096a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-014.xht`: **skipped**. Chromium's NeverFixTests skips it (`external/wpt/css/css-text-decor/text-decoration-line-014.xht [ Skip ]`)
- `external/wpt/css/css-text-decor/text-underline-position-020-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-095-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-046a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-082-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-091-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-073-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-022-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-076-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-048-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-offset-nesting-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-019-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-075-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-040a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/line-numbers/manual/numbers-and-marks-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-096-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-082-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-045-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `paint/invalidation/svg/invalid-clip-path-crash.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `wpt_internal/line-numbers/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/line-numbers/manual/links-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/CSSPseudoElement-view-transitions.tentative.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-pseudo/grammar-error-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/spelling-error-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/events-on-view-transition-pseudos.tentative.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-pseudo/spelling-error-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/active-selection-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/active-selection-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/grammar-error-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/active-selection-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/CSSPseudoElement-view-transitions-scoped.tentative.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-inline/baseline-source/baseline-source-last-textarea-002.tentative.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-inline/baseline-source/baseline-source-first-textarea-002.tentative.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-text-decor/text-decoration-line-096a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-040-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `paint/invalidation/compositing/subpixel-offset-scaled-transform-composited.html`: **skipped**. Chromium's NeverFixTests skips it: direct compositing reason (for performance). Only applies to SPv1. (`paint/invalidation/compositing/subpixel-offset-scaled-transform-composited.html [ Skip ]`)
- `external/wpt/css/css-text-decor/text-underline-position-072-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-041-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-045-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-085-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-095a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-048a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-092-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-049-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-092a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-091a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-097-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-040-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-074-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-085-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-090-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-091a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-041-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-048-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-040a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-095a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>2149 passed</summary>

- `external/wpt/css/css-text-decor/text-decoration-inset-005.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-invalid.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-007.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-001.html`
- `external/wpt/css/css-text-decor/animations/discrete-no-interpolation.html`
- `external/wpt/css/css-text-decor/animations/text-decoration-thickness-interpolation.html`
- `external/wpt/css/css-text-decor/animations/text-underline-offset-interpolation.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-010.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-019.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-009.html`
- `external/wpt/css/css-text-decor/text-underline-offset-002.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-first-line-multi-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-first-line-layer-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-on-empty-first-line-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-first-line-child-display-none-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-on-pseudo-first-line-crash.html`
- `external/wpt/css/css-text-decor/crashtests/pseudo-element-text-decoration-under-pseudo-first-line-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-animation-crash.html`
- `external/wpt/css/css-text-decor/text-decoration-lines-001.html`
- `external/wpt/css/css-text-decor/text-decoration-shorthands-001.html`
- `external/wpt/css/css-text-decor/decorating-box/text-decoration-decorating-box-thickness-001.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-inset-invalidation.html`
- `external/wpt/css/css-text-decor/invalidation/selection-pseudo-with-decoration-invalidation-002.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-invalidation-dashed.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-invalidation-double.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-invalidation-solid.html`
- `external/wpt/css/css-text-decor/invalidation/selection-pseudo-with-decoration-invalidation-001.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-thickness.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-invalidation-wavy.html`
- `external/wpt/css/css-text-decor/text-decoration-line-011.xht`
- `external/wpt/css/css-text-decor/text-decoration-inset-svg-fragment-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-propagated.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-001.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-non-inherit.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-001.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-04.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-position-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-position-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-underline-position-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-inset-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-position-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-style-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-ink-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-color-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-shorthand.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-line-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-spaces-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-ink-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-style-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-spaces-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-color-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-color-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-underline-position-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-line-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-style-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-underline-position-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-spaces-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-style-computed-vertical-lr.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-ink-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-inset-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-style-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-line-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-inset-valid.html`
- `external/wpt/css/css-text-decor/text-decoration-color-selection-pseudo-01.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-016.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-013.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-021.html`
- `external/wpt/css/css-text-decor/text-emphasis-color-property-001a.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-014.html`
- `external/wpt/css/css-text-decor/text-shadow/text-shadow-emoji-transparent.html`
- `external/wpt/css/css-text-decor/text-shadow/decorations-multiple-zorder.html`
- `external/wpt/css/css-text-decor/text-shadow/multiple-noblur.html`
- `external/wpt/css/css-text-decor/text-shadow/overflow-not-scrollable-1.html`
- `external/wpt/css/css-text-decor/text-shadow/color-inherit.html`
- `external/wpt/css/css-text-decor/text-shadow/currentcolor.html`
- `external/wpt/css/css-text-decor/text-shadow/svg-fill-none.html`
- `external/wpt/css/css-text-decor/text-shadow/textindent.html`
- `external/wpt/css/css-text-decor/text-shadow/padding-decoration.html`
- `external/wpt/css/css-text-decor/text-shadow/svg-fill-opacity.html`
- `external/wpt/css/css-text-decor/text-shadow/overflow-not-scrollable-2.html`
- `external/wpt/css/css-text-decor/text-shadow/color-parserorder.html`
- `external/wpt/css/css-text-decor/text-shadow/basic-negcoord.html`
- `external/wpt/css/css-text-decor/text-shadow/svg-stroke-dasharray.html`
- `external/wpt/css/css-text-decor/text-shadow/standards-decor-noblur-2.html`
- `external/wpt/css/css-text-decor/text-shadow/dynamic-blur.html`
- `external/wpt/css/css-text-decor/text-shadow/lineoverflow.html`
- `external/wpt/css/css-text-decor/text-shadow/blur.html`
- `external/wpt/css/css-text-decor/text-shadow/basic-opacity.html`
- `external/wpt/css/css-text-decor/text-shadow/standards-decor-noblur.html`
- `external/wpt/css/css-text-decor/text-shadow/quirks-decor-noblur.html`
- `external/wpt/css/css-text-decor/text-shadow/basic-opacity-zero.html`
- `external/wpt/css/css-text-decor/text-shadow/basic-opacity-near-zero.html`
- `external/wpt/css/css-text-decor/text-shadow/basic.html`
- `external/wpt/css/css-text-decor/text-shadow/parsing/text-shadow-valid.html`
- `external/wpt/css/css-text-decor/text-shadow/parsing/text-shadow-computed.html`
- `external/wpt/css/css-text-decor/text-shadow/parsing/text-shadow-invalid.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-004.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-006.html`
- `external/wpt/css/css-text-decor/text-underline-offset-scroll-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-punctuation-1.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-equivalence.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-004.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-from-zero-sized-font.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-024.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-002.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-computed.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-none-001.xht`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-layer.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-shadow.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-002.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-descendant-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006d.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-03.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-018.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005g.html`
- `external/wpt/css/css-text-decor/text-underline-offset-negative.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-005.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006f.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-negative.html`
- `external/wpt/css/css-text-decor/text-decoration-decorating-box-001.html`
- `external/wpt/css/css-text-decor/text-decoration-decorating-box-002.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-scroll-001.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-display-contents-003.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-fixed.html`
- `external/wpt/css/css-text-decor/text-decoration-line-013.xht`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-007.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-sidewaysrl-001.html`
- `external/wpt/css/css-text-decor/line-through-vertical.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-012.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-001c.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-003.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-multiline.html`
- `external/wpt/css/css-text-decor/text-combine-emphasis.html`
- `external/wpt/css/css-text-decor/inheritance.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Cf.html`
- `external/wpt/css/css-text-decor/text-underline-offset-initial.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-line-through.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-015.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-023.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-calc.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-002.html`
- `external/wpt/css/css-text-decor/text-decoration-shorthands-002.html`
- `external/wpt/css/css-text-decor/text-underline-position-001a.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-not-inherited.html`
- `external/wpt/css/css-text-decor/text-underline-position-horizontal2.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005b.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Zs.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-004.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Cc.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-004.html`
- `external/wpt/css/css-text-decor/text-underline-offset-computed.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-length-rounding-min-val.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-002c.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-ink-skip-dilation.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-auto-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-one-value.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-001.html`
- `external/wpt/css/css-text-decor/text-underline-offset-overline.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-single2.html`
- `external/wpt/css/css-text-decor/text-emphasis-color-property-001.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-003.html`
- `external/wpt/css/css-text-decor/text-underline-offset-invalid.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-05.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-zero.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-display-contents-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-020.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-001.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-008.html`
- `external/wpt/css/css-text-decor/text-decoration-line.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-overline-block-001.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-percent-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005c.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-underline-001.html`
- `external/wpt/css/css-text-decor/text-underline-position-horizontal.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-002a.html`
- `external/wpt/css/css-text-decor/ruby-text-decoration-01.html`
- `external/wpt/css/css-text-decor/text-decoration-line-grammar-error-color-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005f.html`
- `external/wpt/css/css-text-decor/text-decoration-line-spelling-error-001-crash.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-004a.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-011.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006a.html`
- `external/wpt/css/css-text-decor/text-emphasis-unrepresentable-characters.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-027.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-incremental.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-length-rounding-001.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-slice-multiline.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-002b.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-vertical-002.html`
- `external/wpt/css/css-text-decor/text-decoration-style-multiple.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-012.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Cn.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-sidewayslr-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-orthogonal-block-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-030.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-01.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-006.html`
- `external/wpt/css/css-text-decor/text-decoration-propagated-ink-overflow.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-003.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-descendant-002.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-valid.html`
- `external/wpt/css/css-text-decor/text-underline-offset-decorating-element.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-sidewayslr-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006g.html`
- `external/wpt/css/css-text-decor/text-emphasis-color-property-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-slice.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-sidewaysrl-002.html`
- `external/wpt/css/css-text-decor/text-decoration-line-spelling-error-color-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005e.html`
- `external/wpt/css/css-text-decor/text-decoration-line-012.xht`
- `external/wpt/css/css-text-decor/text-decoration-propagation-dynamic-001.html`
- `external/wpt/css/css-text-decor/text-decoration-underline-wavy-covers-whole-line-length-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005a.html`
- `external/wpt/css/css-text-decor/text-underline-position-vertical.html`
- `external/wpt/css/css-text-decor/text-decoration-color-recalc-002.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-display-contents.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-026.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-auto.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-017.html`
- `external/wpt/css/css-text-decor/text-decoration-color-recalc.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-overline.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-016a.html`
- `external/wpt/css/css-text-decor/text-underline-offset-calc.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-descendant-003.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-grow.html`
- `external/wpt/css/css-text-decor/text-underline-position-from-font-variable.html`
- `external/wpt/css/css-text-decor/text-decoration-style-recalc.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-initial.html`
- `external/wpt/css/css-text-decor/text-decoration-line-recalc.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-016.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-vertical-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-012a.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-008.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-005.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-003.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-bidi-seam.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-repaint.html`
- `external/wpt/css/css-text-decor/text-underline-offset-vertical-003.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006c.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-atomic-inline-crash.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-009.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-from-font-variable.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-svg-fragment-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-trims-underline.html`
- `external/wpt/css/css-text-decor/text-underline-offset-vertical-002.html`
- `external/wpt/css/css-text-decor/text-underline-offset-vertical-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Zp.html`
- `external/wpt/css/css-text-decor/text-underline-offset-percentage.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005d.html`
- `external/wpt/css/css-text-decor/text-underline-position-vertical-ja.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-022.html`
- `external/wpt/css/css-text-decor/text-decoration-wavy-phase-across-elements-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006b.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-003b.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-default-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-001b.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-clone.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-028.html`
- `external/wpt/css/css-text-decor/text-underline-offset-valid.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Zl.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-auto-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-001a.html`
- `external/wpt/css/css-text-decor/text-emphasis-color-property-001b.html`
- `external/wpt/css/css-text-decor/text-underline-offset-variable.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-single.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006e.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-025.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-003.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-descendant-004.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-005.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-004.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-block-001.html`
- `external/wpt/css/css-text-decor/text-underline-offset-zero-position.html`
- `external/wpt/css/css-text-decor/text-decoration-line-010.xht`
- `external/wpt/css/css-text-decor/text-decoration-thickness-overline-001.html`
- `external/wpt/css/css-text-decor/text-underline-offset-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-012b.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-029.html`
- `external/wpt/css/css-text-decor/text-underline-position-001b.html`
- `external/wpt/css/css-text-decor/text-underline-offset-overline-vertical.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-02.html`
- `external/wpt/css/css-text-decor/text-decoration-overline-wavy-covers-whole-line-length-001.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-vertical-001.html`
- `external/wpt/css/css-text-decor/text-decoration-line-through-wavy-covers-whole-line-length-001.html`
- `external/wpt/css/css-pseudo/target-text-009.html`
- `external/wpt/css/css-pseudo/spelling-error-004-crash.html`
- `external/wpt/css/css-pseudo/target-text-dynamic-004.html`
- `external/wpt/css/css-pseudo/marker-unicode-bidi-normal.html`
- `external/wpt/css/css-pseudo/target-text-shadow-horizontal.html`
- `external/wpt/css/css-pseudo/marker-content-001c.html`
- `external/wpt/css/css-pseudo/first-line-with-inline-block.html`
- `external/wpt/css/css-pseudo/target-text-text-decoration-currentcolor.html`
- `external/wpt/css/css-pseudo/highlight-painting-soft-hyphens-001.html`
- `external/wpt/css/css-pseudo/marker-content-006.html`
- `external/wpt/css/css-pseudo/first-line-animate.html`
- `external/wpt/css/css-pseudo/crashtests/first-letter-pseudo-content-change.html`
- `external/wpt/css/css-pseudo/crashtests/chrome-536997542-crash.html`
- `external/wpt/css/css-pseudo/crashtests/first-letter-inherit-position.html`
- `external/wpt/css/css-pseudo/crashtests/placeholder-style-sharing-crash.html`
- `external/wpt/css/css-pseudo/crashtests/first-line-marquee-crash.html`
- `external/wpt/css/css-pseudo/crashtests/pseudoelement-removal-with-scroll-timeline-crash.html`
- `external/wpt/css/css-pseudo/selection-background-color-revert.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-007.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-computed-visited.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-006.xhtml`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-003.html`
- `external/wpt/css/css-pseudo/highlight-cascade/cascade-highlight-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-computed-inheritance.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-painting-properties-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-root-explicit-default-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-root-implicit-default-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-009.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-computed.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-pseudos-computed-search-text.tentative.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-pseudos-inheritance-computed-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-painting-properties-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-005.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-008.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-005.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-currentcolor-color-mix.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-painting-text-shadow-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-004.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-011.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-computed-originating-color.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-parent-style-change.html`
- `external/wpt/css/css-pseudo/highlight-cascade/cascade-highlight-004.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-pseudos-visited-computed-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-root-implicit-default-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-007.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-pseudos-computed.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-root-explicit-default-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/cascade-highlight-005.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-006.html`
- `external/wpt/css/css-pseudo/highlight-cascade/cascade-highlight-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-008.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-painting-text-shadow-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-003.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-004.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-010.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-shadow-boundary.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-001.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-003a.html`
- `external/wpt/css/css-pseudo/first-line-and-marker.html`
- `external/wpt/css/css-pseudo/marker-content-013.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-004.html`
- `external/wpt/css/css-pseudo/events-on-pseudo-element.tentative.html`
- `external/wpt/css/css-pseudo/file-selector-button-display-none-overflow-crash.html`
- `external/wpt/css/css-pseudo/target-text-011.html`
- `external/wpt/css/css-pseudo/marker-color.html`
- `external/wpt/css/css-pseudo/first-line-on-list-item-with-block-children.html`
- `external/wpt/css/css-pseudo/target-text-text-decoration-001.html`
- `external/wpt/css/css-pseudo/first-letter-of-html-root-refcrash.html`
- `external/wpt/css/css-pseudo/marker-content-001b.html`
- `external/wpt/css/css-pseudo/before-preceding-whitespace-dynamic.html`
- `external/wpt/css/css-pseudo/first-letter-opacity-001-ref.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos-search-text.tentative.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties-in-animation.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties.html`
- `external/wpt/css/css-pseudo/parsing/tree-abiding-pseudo-elements.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos.html`
- `external/wpt/css/css-pseudo/target-text-006.html`
- `external/wpt/css/css-pseudo/marker-font-properties.html`
- `external/wpt/css/css-pseudo/chrome-first-letter-container-query-crash.html`
- `external/wpt/css/css-pseudo/highlight-painting-004.html`
- `external/wpt/css/css-pseudo/marker-inherit-line-height.html`
- `external/wpt/css/css-pseudo/placeholder-input-dynamic-crash.html`
- `external/wpt/css/css-pseudo/target-text-008.html`
- `external/wpt/css/css-pseudo/svg-text-selection-transparent-background.html`
- `external/wpt/css/css-pseudo/first-line-input-image-crash.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-geometry-edge-cases.tentative.html`
- `external/wpt/css/css-pseudo/first-line-below-float.html`
- `external/wpt/css/css-pseudo/highlight-painting-005-crash.html`
- `external/wpt/css/css-pseudo/marker-and-other-pseudo-elements.html`
- `external/wpt/css/css-pseudo/selection-link-003.html`
- `external/wpt/css/css-pseudo/marker-content-023.html`
- `external/wpt/css/css-pseudo/marker-not-matched-by-other-pseudo-selectors.html`
- `external/wpt/css/css-pseudo/pseudo-replaced-elements.html`
- `external/wpt/css/css-pseudo/placeholder-as-multicol-crash.html`
- `external/wpt/css/css-pseudo/first-letter-text-and-display-change.html`
- `external/wpt/css/css-pseudo/marker-overflow-wrap.html`
- `external/wpt/css/css-pseudo/marker-content-002.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-convertPoint.tentative.html`
- `external/wpt/css/css-pseudo/input-element-pseudo-open.optional.html`
- `external/wpt/css/css-pseudo/selection-link-001.html`
- `external/wpt/css/css-pseudo/first-line-replaced-001.html`
- `external/wpt/css/css-pseudo/marker-reverted-styles.html`
- `external/wpt/css/css-pseudo/marker-line-height.html`
- `external/wpt/css/css-pseudo/marker-content-012.html`
- `external/wpt/css/css-pseudo/marker-intrinsic-contribution-001.html`
- `external/wpt/css/css-pseudo/before-as-flex-container.html`
- `external/wpt/css/css-pseudo/first-letter-skip-empty-span-nested.html`
- `external/wpt/css/css-pseudo/active-selection-041.html`
- `external/wpt/css/css-pseudo/relative-box-order-of-pseudo-elements.html`
- `external/wpt/css/css-pseudo/highlight-styling-003.html`
- `external/wpt/css/css-pseudo/highlight-fill-color-ignores-stroke-color.html`
- `external/wpt/css/css-pseudo/first-letter-animate.html`
- `external/wpt/css/css-pseudo/target-text-dynamic-001.html`
- `external/wpt/css/css-pseudo/svg-text-selection-fill-only.html`
- `external/wpt/css/css-pseudo/first-line-inherited-with-transition.html`
- `external/wpt/css/css-pseudo/selection-transparent-text-ua-background.html`
- `external/wpt/css/css-pseudo/marker-computed-size.html`
- `external/wpt/css/css-pseudo/first-line-inherited-transition-crash.html`
- `external/wpt/css/css-pseudo/first-letter-before-dynamic.html`
- `external/wpt/css/css-pseudo/highlight-custom-properties-dynamic-001.html`
- `external/wpt/css/css-pseudo/file-selector-button-001.html`
- `external/wpt/css/css-pseudo/hit-testing-active-pseudo-layout-on-mouseup.html`
- `external/wpt/css/css-pseudo/marker-text-combine-upright-002.html`
- `external/wpt/css/css-pseudo/selection-intercharacter-011.html`
- `external/wpt/css/css-pseudo/highlight-styling-005.html`
- `external/wpt/css/css-pseudo/active-selection-054.html`
- `external/wpt/css/css-pseudo/active-selection-053.html`
- `external/wpt/css/css-pseudo/spelling-error-005-crash.html`
- `external/wpt/css/css-pseudo/before-in-display-none-thcrash.html`
- `external/wpt/css/css-pseudo/text-selection.html`
- `external/wpt/css/css-pseudo/marker-font-variant-numeric-normal.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-001.html`
- `external/wpt/css/css-pseudo/selection-intercharacter-012.html`
- `external/wpt/css/css-pseudo/active-selection-014.html`
- `external/wpt/css/css-pseudo/idlharness.html`
- `external/wpt/css/css-pseudo/selection-background-color-001.html`
- `external/wpt/css/css-pseudo/highlight-painting-002.html`
- `external/wpt/css/css-pseudo/highlight-painting-shadows-vertical.html`
- `external/wpt/css/css-pseudo/placeholder-inherit.html`
- `external/wpt/css/css-pseudo/first-letter-with-quote.html`
- `external/wpt/css/css-pseudo/marker-unicode-bidi-default.html`
- `external/wpt/css/css-pseudo/first-line-with-out-of-flow-and-nested-div.html`
- `external/wpt/css/css-pseudo/first-letter-exclude-block-child-marker.html`
- `external/wpt/css/css-pseudo/firefox-bug-1907238-crash.html`
- `external/wpt/css/css-pseudo/first-letter-hi-002.html`
- `external/wpt/css/css-pseudo/marker-content-022.html`
- `external/wpt/css/css-pseudo/first-line-inherited.html`
- `external/wpt/css/css-pseudo/marker-content-008.tentative.html`
- `external/wpt/css/css-pseudo/marker-content-024.html`
- `external/wpt/css/css-pseudo/highlight-styling-001.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-002a.html`
- `external/wpt/css/css-pseudo/first-letter-insert-text-node-dynamic.html`
- `external/wpt/css/css-pseudo/marker-content-001.html`
- `external/wpt/css/css-pseudo/marker-inherit-values.html`
- `external/wpt/css/css-pseudo/selection-originating-underline-order.html`
- `external/wpt/css/css-pseudo/first-letter-before-dynamic-punctuation.html`
- `external/wpt/css/css-pseudo/marker-line-break.html`
- `external/wpt/css/css-pseudo/first-letter-float-insert-text-before.html`
- `external/wpt/css/css-pseudo/active-selection-025.html`
- `external/wpt/css/css-pseudo/chrome-486467574.html`
- `external/wpt/css/css-pseudo/first-line-opacity-001-ref.html`
- `external/wpt/css/css-pseudo/first-letter-block-to-inline.html`
- `external/wpt/css/css-pseudo/chrome-first-letter-inside-replaced-crash.html`
- `external/wpt/css/css-pseudo/selection-underline-position.html`
- `external/wpt/css/css-pseudo/selection-transparent-text-author-background.html`
- `external/wpt/css/css-pseudo/marker-word-spacing.html`
- `external/wpt/css/css-pseudo/target-text-001.html`
- `external/wpt/css/css-pseudo/selection-background-painting-order.html`
- `external/wpt/css/css-pseudo/file-selector-button-inherit.html`
- `external/wpt/css/css-pseudo/highlight-painting-soft-hyphens-002-crash.html`
- `external/wpt/css/css-pseudo/before-after-marker-sheet-dynamic.html`
- `external/wpt/css/css-pseudo/highlight-painting-001.html`
- `external/wpt/css/css-pseudo/first-letter-width-2.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-005.html`
- `external/wpt/css/css-pseudo/first-line-select-crash.html`
- `external/wpt/css/css-pseudo/marker-content-018.html`
- `external/wpt/css/css-pseudo/selection-text-decoration-currentcolor.html`
- `external/wpt/css/css-pseudo/first-letter-opacity-001.html`
- `external/wpt/css/css-pseudo/before-dynamic-display-none.html`
- `external/wpt/css/css-pseudo/first-letter-punctuation-and-space.html`
- `external/wpt/css/css-pseudo/first-letter-capitalize-supplementary-char.html`
- `external/wpt/css/css-pseudo/first-letter-background-image-dynamic.html`
- `external/wpt/css/css-pseudo/marker-content-019.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-selectorText.html`
- `external/wpt/css/css-pseudo/target-text-007.html`
- `external/wpt/css/css-pseudo/first-line-insert-text-node-dynamic.html`
- `external/wpt/css/css-pseudo/before-after-dynamic-custom-property-001.html`
- `external/wpt/css/css-pseudo/active-selection-016.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-002.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-004a.html`
- `external/wpt/css/css-pseudo/marker-default-styles.html`
- `external/wpt/css/css-pseudo/hover-on-pseudo-elements.tentative.html`
- `external/wpt/css/css-pseudo/highlight-styling-004.html`
- `external/wpt/css/css-pseudo/active-selection-021.html`
- `external/wpt/css/css-pseudo/marker-hit-testing.html`
- `external/wpt/css/css-pseudo/first-letter-input-textarea.tentative.html`
- `external/wpt/css/css-pseudo/target-text-003.html`
- `external/wpt/css/css-pseudo/first-letter-allowed-properties.html`
- `external/wpt/css/css-pseudo/highlight-styling-002.html`
- `external/wpt/css/css-pseudo/scroll-button-pseudo-element-click.html`
- `external/wpt/css/css-pseudo/selection-paint-image.html`
- `external/wpt/css/css-pseudo/selection-link-002.html`
- `external/wpt/css/css-pseudo/target-text-002.html`
- `external/wpt/css/css-pseudo/file-selector-button-float.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-002b.html`
- `external/wpt/css/css-pseudo/file-selector-button-after-part.html`
- `external/wpt/css/css-pseudo/events-on-pseudo-element-shadow-dom.html`
- `external/wpt/css/css-pseudo/first-letter-002.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-003.html`
- `external/wpt/css/css-pseudo/first-line-with-before-after.html`
- `external/wpt/css/css-pseudo/marker-tab-size.html`
- `external/wpt/css/css-pseudo/marker-content-015.html`
- `external/wpt/css/css-pseudo/first-letter-bidi-pre-crash.html`
- `external/wpt/css/css-pseudo/target-text-dynamic-002.html`
- `external/wpt/css/css-pseudo/target-text-dynamic-003.html`
- `external/wpt/css/css-pseudo/pseudo-element-removal.html`
- `external/wpt/css/css-pseudo/first-line-float-mapped-attribute-crash.html`
- `external/wpt/css/css-pseudo/marker-text-transform-dynamic.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-scroll-button.html`
- `external/wpt/css/css-pseudo/marker-font-variant-numeric-normal-ref.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-004b.html`
- `external/wpt/css/css-pseudo/get-computed-style-crash.html`
- `external/wpt/css/css-pseudo/target-text-005.html`
- `external/wpt/css/css-pseudo/marker-text-align-001.html`
- `external/wpt/css/css-pseudo/active-selection-011.html`
- `external/wpt/css/css-pseudo/marker-font-variant-numeric-default-ref.html`
- `external/wpt/css/css-pseudo/events-on-after-before-marker.tentative.html`
- `external/wpt/css/css-pseudo/marker-list-style-position.html`
- `external/wpt/css/css-pseudo/marker-text-transform-default.html`
- `external/wpt/css/css-pseudo/marker-text-decoration-skip-ink.html`
- `external/wpt/css/css-pseudo/marker-word-break.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-001a.html`
- `external/wpt/css/css-pseudo/target-text-shadow-vertical.html`
- `external/wpt/css/css-pseudo/first-line-change-inline-color.html`
- `external/wpt/css/css-pseudo/first-letter-skip-empty-span.html`
- `external/wpt/css/css-pseudo/active-selection-012.html`
- `external/wpt/css/css-pseudo/first-letter-hi-001.html`
- `external/wpt/css/css-pseudo/first-letter-with-span.html`
- `external/wpt/css/css-pseudo/first-line-change-inline-color-nested.html`
- `external/wpt/css/css-pseudo/outside-marker-paint-order.html`
- `external/wpt/css/css-pseudo/first-letter-005.html`
- `external/wpt/css/css-pseudo/selection-originating-strikethrough-order.html`
- `external/wpt/css/css-pseudo/first-letter-opacity-float-001.html`
- `external/wpt/css/css-pseudo/selection-over-highlight-001.html`
- `external/wpt/css/css-pseudo/marker-display-dynamic-001.html`
- `external/wpt/css/css-pseudo/marker-animate.html`
- `external/wpt/css/css-pseudo/first-letter-before-dynamic-on-block.html`
- `external/wpt/css/css-pseudo/first-letter-skip-marker.html`
- `external/wpt/css/css-pseudo/marker-variable.html`
- `external/wpt/css/css-pseudo/first-line-nested-gcs.html`
- `external/wpt/css/css-pseudo/marker-content-003b.html`
- `external/wpt/css/css-pseudo/marker-hyphens.html`
- `external/wpt/css/css-pseudo/marker-font-variant-numeric-default.html`
- `external/wpt/css/css-pseudo/first-letter-and-sibling-display-change.html`
- `external/wpt/css/css-pseudo/marker-intrinsic-contribution-002.html`
- `external/wpt/css/css-pseudo/first-letter-004.html`
- `external/wpt/css/css-pseudo/marker-text-align-002.html`
- `external/wpt/css/css-pseudo/first-line-single-character-font-size.html`
- `external/wpt/css/css-pseudo/selection-contenteditable-011.html`
- `external/wpt/css/css-pseudo/placeholder-excluded-properties.html`
- `external/wpt/css/css-pseudo/marker-unicode-bidi-normal-ref.html`
- `external/wpt/css/css-pseudo/highlight-painting-003.html`
- `external/wpt/css/css-pseudo/file-selector-button-display-toggle-crash.html`
- `external/wpt/css/css-pseudo/spelling-error-006.html`
- `external/wpt/css/css-pseudo/marker-text-align-003.html`
- `external/wpt/css/css-pseudo/events-on-pseudo-element-mutation.tentative.html`
- `external/wpt/css/css-pseudo/first-line-remove-focused-input-crash.html`
- `external/wpt/css/css-pseudo/first-letter-list-item-dynamic-001.html`
- `external/wpt/css/css-pseudo/first-line-with-out-of-flow.html`
- `external/wpt/css/css-pseudo/marker-text-transform-uppercase.html`
- `external/wpt/css/css-pseudo/marker-content-014.html`
- `external/wpt/css/css-pseudo/first-line-inherited-no-transition.html`
- `external/wpt/css/css-pseudo/selection-universal-shadow-dom.html`
- `external/wpt/css/css-pseudo/first-line-and-placeholder.html`
- `external/wpt/css/css-pseudo/marker-content-021.html`
- `external/wpt/css/css-pseudo/first-letter-003.html`
- `external/wpt/css/css-pseudo/first-line-font-relative-units-001.html`
- `external/wpt/css/css-pseudo/input-element-pseudo-open-click.optional.html`
- `external/wpt/css/css-pseudo/marker-display-computed.html`
- `external/wpt/css/css-pseudo/target-text-004.html`
- `external/wpt/css/css-pseudo/first-line-with-out-of-flow-and-nested-span.html`
- `external/wpt/css/css-pseudo/first-letter-exclude-inline-marker.html`
- `external/wpt/css/css-pseudo/first-letter-with-preceding-new-line.html`
- `external/wpt/css/css-pseudo/marker-animate-002.html`
- `external/wpt/css/css-pseudo/marker-content-020.html`
- `external/wpt/css/css-pseudo/active-selection-018.html`
- `external/wpt/css/css-pseudo/marker-content-010.html`
- `external/wpt/css/css-pseudo/first-line-allowed-properties.html`
- `external/wpt/css/css-pseudo/marker-content-017.html`
- `external/wpt/css/css-pseudo/chrome-bug-1299142-crash.html`
- `external/wpt/css/css-pseudo/first-letter-punctuation-dynamic.html`
- `external/wpt/css/css-pseudo/first-letter-background-image.html`
- `external/wpt/css/css-pseudo/selection-textarea-011.html`
- `external/wpt/css/css-pseudo/first-line-input-textarea.tentative.html`
- `external/wpt/css/css-pseudo/first-line-with-inline-block-before.html`
- `external/wpt/css/css-pseudo/marker-content-003.html`
- `external/wpt/css/css-pseudo/svg-text-selection-stroke-only.html`
- `external/wpt/css/css-pseudo/active-selection-031.html`
- `external/wpt/css/css-pseudo/highlight-z-index-002.html`
- `external/wpt/css/css-pseudo/first-line-on-ancestor-block.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-identity.html`
- `external/wpt/css/css-pseudo/target-text-010.html`
- `external/wpt/css/css-pseudo/first-letter-exclude-inline-child-marker.html`
- `external/wpt/css/css-pseudo/selection-input-011.html`
- `external/wpt/css/css-pseudo/marker-text-combine-upright.html`
- `external/wpt/css/css-pseudo/first-letter-width.html`
- `external/wpt/css/css-pseudo/marker-variable-computed-style.html`
- `external/wpt/css/css-pseudo/highlight-z-index-001.html`
- `external/wpt/css/css-pseudo/marker-text-emphasis.html`
- `external/wpt/css/css-pseudo/marker-content-004.html`
- `external/wpt/css/css-pseudo/first-line-with-quote.html`
- `external/wpt/css/css-pseudo/textpath-selection-011.html`
- `external/wpt/css/css-pseudo/highlight-painting-shadows-horizontal.html`
- `external/wpt/css/css-pseudo/focus-visible-originating-element.html`
- `external/wpt/css/css-pseudo/backdrop-animate.html`
- `external/wpt/css/css-pseudo/first-line-line-height-001.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-getBoxQuads.tentative.html`
- `external/wpt/css/css-pseudo/placeholder-input-number.html`
- `external/wpt/css/css-pseudo/first-line-first-letter-insert-crash.html`
- `external/wpt/css/css-pseudo/first-letter-before-dynamic-multi.html`
- `external/wpt/css/css-pseudo/marker-text-shadow.html`
- `external/wpt/css/css-pseudo/placeholder-vertical-align.html`
- `external/wpt/css/css-pseudo/marker-content-005.html`
- `external/wpt/css/css-pseudo/active-selection-051.html`
- `external/wpt/css/css-pseudo/marker-unicode-bidi-default-ref.html`
- `external/wpt/css/css-pseudo/selection-background-color-non-applicable-properties.html`
- `external/wpt/css/css-pseudo/active-selection-052.html`
- `external/wpt/css/css-pseudo/first-letter-and-whitespace.html`
- `external/wpt/css/css-pseudo/first-letter-require-first-formatted-line.html`
- `external/wpt/css/css-pseudo/backdrop-pseudo-element-click.html`
- `external/wpt/css/css-pseudo/first-line-line-height-002.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-003b.html`
- `external/wpt/css/css-pseudo/backdrop-animate-002.html`
- `external/wpt/css/css-pseudo/first-letter-with-before-after.html`
- `external/wpt/css/css-pseudo/marker-content-016.html`
- `external/wpt/css/css-pseudo/marker-computed-content.html`
- `external/wpt/css/css-pseudo/selection-background-color-transparent.html`
- `external/wpt/css/css-pseudo/first-letter-crash.html`
- `external/wpt/css/css-pseudo/marker-letter-spacing.html`
- `external/wpt/css/css-pseudo/first-letter-first-line-dynamic-001-crash.html`
- `external/wpt/css/css-pseudo/active-selection-056.html`
- `external/wpt/css/css-pseudo/selection-originating-decoration-color.html`
- `external/wpt/css/css-pseudo/svg-text-selection-shadow.html`
- `external/wpt/css/css-pseudo/first-letter-trailing-punctuation.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-last-003.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-last-004.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-first-textarea-003.tentative.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-no-interpolation.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-valid.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-last-textarea-003.tentative.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-first-002.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-last-textarea-001.tentative.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-first-001.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-computed.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-last-001.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-invalid.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-first-textarea-001.tentative.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-vertical-align.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-inline-box.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-last-002.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-first-003.html`
- `external/wpt/css/css-inline/empty-span-size-001.html`
- `external/wpt/css/css-inline/inline-002-crash.html`
- `external/wpt/css/css-inline/empty-span-scroll.html`
- `external/wpt/css/css-inline/empty-span-size-002.html`
- `external/wpt/css/css-inline/br-line-height-shrink.html`
- `external/wpt/css/css-inline/inline-crash-chrome-001.html`
- `external/wpt/css/css-inline/br-line-height-zero-quirks.html`
- `external/wpt/css/css-inline/inline-crash.html`
- `external/wpt/css/css-inline/br-line-height-stretch-quirks.html`
- `external/wpt/css/css-inline/br-font-size.html`
- `external/wpt/css/css-inline/br-line-height.html`
- `external/wpt/css/css-inline/empty-text-node-001.html`
- `external/wpt/css/css-inline/br-line-height-zero.html`
- `external/wpt/css/css-inline/firefox-bug-2073465.html`
- `external/wpt/css/css-inline/float-becomes-inflow-crash.html`
- `external/wpt/css/css-inline/firefox-bug-1901624-crash.html`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-001.html?class=middle`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-flex-item-export-001.html?class=hanging`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-001.html?class=alphabetic`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-001.html?class=hanging`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-001.html?class=ideographic`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-flex-item-export-001.html?class=ideographic`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-001.html?class=mathematical`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-001.html?class=hanging`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-001.html?class=central`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-flex-item-export-001.html?class=mathematical`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-001.html?class=mathematical`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-flex-item-export-001.html?class=middle`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-001.html?class=ideographic`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-001.html?class=baseline`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-flex-item-export-001.html?class=baseline`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-001.html?class=text-top`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-flex-item-export-001.html?class=text-bottom`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-001.html?class=text-top`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-flex-item-export-001.html?class=central`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-001.html?class=alphabetic`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-flex-item-export-001.html?class=text-top`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-001.html?class=text-bottom`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-button-002.html`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-001.html?class=middle`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-003.html?class=middle`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-button-001.html`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-001.html?class=text-bottom`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-001.html?class=baseline`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-flex-item-export-001.html?class=alphabetic`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-001.html?class=central`
- `external/wpt/css/css-inline/inline-block-baseline-with-block-in-inline.html`
- `external/wpt/css/css-inline/change-inline-change-abspos-crash.html`
- `external/wpt/css/css-inline/inline-block-last-baseline-skips-non-contributing-block-in-inline.html`
- `external/wpt/css/css-inline/br-line-height-inherited-quirks.html`
- `external/wpt/css/css-inline/inheritance.html`
- `external/wpt/css/css-inline/too-big-line-height-crash.html`
- `external/wpt/css/css-inline/br-line-height-shrink-quirks.html`
- `external/wpt/css/css-inline/empty-span-height.html`
- `external/wpt/css/css-inline/animation/dominant-baseline-no-interpolation.html`
- `external/wpt/css/css-inline/animation/baseline-shift-composition.html`
- `external/wpt/css/css-inline/animation/alignment-baseline-no-interpolation.html`
- `external/wpt/css/css-inline/animation/initial-letter-no-interpolation.html`
- `external/wpt/css/css-inline/baseline-shift/baseline-shift-sub-super.html`
- `external/wpt/css/css-inline/baseline-shift/baseline-shift-sub-super-svg.html`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-alignment-baseline.html?class=text-top`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-alignment-baseline.html?class=middle`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-alignment-baseline.html?class=auto`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-alignment-baseline.html?class=alphabetic`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-mixed-writing-modes-001.html?class=text-top`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-mixed-writing-modes-001.html?class=hanging`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-alignment-baseline.html?class=mathematical`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-mixed-writing-modes-001.html?class=central`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-alignment-baseline.html?class=ideographic`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-mixed-writing-modes-001.html?class=text-bottom`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-mixed-writing-modes-001.html?class=auto`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-mixed-writing-modes-001.html?class=alphabetic`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-alignment-baseline.html?class=text-bottom`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-mixed-writing-modes-001.html?class=ideographic`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-mixed-writing-modes-002.html`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-auto.html?class=vertical-rl,text-mixed,expect-central`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-mixed-writing-modes-001.html?class=mathematical`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-auto.html?class=vertical-rl,text-sideways,expect-alphabetic`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-alignment-baseline.html?class=central`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-mixed-writing-modes-001.html?class=middle`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-alignment-baseline.html?class=hanging`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-auto.html?class=vertical-rl,text-upright,expect-central`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-auto.html?class=horizontal-tb,expect-alphabetic`
- `external/wpt/css/css-inline/initial-letter/initial-letter-drop-initial.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-raise-initial-srl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-fractional-size.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-drop-initial-rtl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-with-tab-rtl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-raise-over-ruby-tall.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-float-005.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-fractional-size-vlr.html`
- `external/wpt/css/css-inline/initial-letter/Initial-letter-breaking-vlr.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-layout-text-decoration-underline.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-float-003.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-drop-initial-slr.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-fractional-drop-vrl.html`
- `external/wpt/css/css-inline/initial-letter/Initial-letter-breaking.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-raised-sunken-caps-sunken.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-float-002.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-raise-initial.html?class=`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-over-sunk-vrl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-short-para-initial-letter-wraps.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-raise-under-ruby-tall.html`
- `external/wpt/css/css-inline/initial-letter/crashtests/initial-letter-dynamic-crash.html`
- `external/wpt/css/css-inline/initial-letter/crashtests/initial-letter-in-float-container-query-crash.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-invalid.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-margins.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-short-para-initial-letter-clears.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-raise-initial-vlr.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-raise-initial-slr.html`
- `external/wpt/css/css-inline/initial-letter/Initial-letter-breaking-vrl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-margins-srl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-over-sunk-vlr.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-drop-under-ruby.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-with-first-line.html`
- `external/wpt/css/css-inline/initial-letter/Initial-letter-breaking-rtl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-margins-vlr.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-sunk-initial-vlr.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-margins-rtl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-over-sunk.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-raise-over-ruby.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-raise-initial-vrl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-sunk-initial.html?class=`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-fractional-drop.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-raise-under-ruby.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-margins-vrl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-float-001.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-drop-over-ruby.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-float-004.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-drop-initial-srl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-margins-slr.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-valid.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-sunk-initial.html?class=rtl`
- `external/wpt/css/css-inline/initial-letter/initial-letter-sunk-initial-srl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-raise-initial.html?class=no-descent`
- `external/wpt/css/css-inline/initial-letter/initial-letter-with-tab.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-drop-initial-vlr.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-sunk-initial-slr.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-float-001-rtl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-sign-function.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-float-001-srl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-indentation-rtl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-raise-initial.html?class=rtl`
- `external/wpt/css/css-inline/initial-letter/initial-letter-float-001-slr.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-popover.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-raised-sunken-caps-raise.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-drop-under-ruby-tall.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-drop-initial-vrl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-breaking-slr.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-raise-initial.html?class=no-ascent`
- `external/wpt/css/css-inline/initial-letter/initial-letter-computed.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-sunk-initial.html?class=no-descent`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-drop-over-ruby-tall.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-sunk-initial-vrl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-fractional-size-vrl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-indentation.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-fractional-drop-vlr.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-sunk-initial.html?class=no-ascent`
- `external/wpt/css/css-inline/initial-letter/initial-letter-breaking-srl.html`
- `external/wpt/css/css-inline/model/phantom-line-boxes-001.html`
- `external/wpt/css/css-inline/model/phantom-line-boxes-002.html`
- `external/wpt/css/css-inline/model/phantom-line-boxes-003.html`
- `external/wpt/css/css-inline/model/phantom-line-boxes-005.html`
- `external/wpt/css/css-inline/model/phantom-line-boxes-004.html`
- `external/wpt/css/css-inline/model/phantom-line-boxes-006.html`
- `external/wpt/css/css-inline/parsing/alignment-baseline-valid.html`
- `external/wpt/css/css-inline/parsing/line-height-invalid.html`
- `external/wpt/css/css-inline/parsing/baseline-shift-invalid.html`
- `external/wpt/css/css-inline/parsing/alignment-baseline-invalid.html`
- `external/wpt/css/css-inline/parsing/vertical-align-computed.html`
- `external/wpt/css/css-inline/parsing/baseline-shift-valid.html`
- `external/wpt/css/css-inline/parsing/line-height-valid.html`
- `external/wpt/css/css-inline/parsing/dominant-baseline-invalid.html`
- `external/wpt/css/css-inline/parsing/baseline-shift-computed.html`
- `external/wpt/css/css-inline/parsing/dominant-baseline-computed.html`
- `external/wpt/css/css-inline/parsing/vertical-align-valid.html`
- `external/wpt/css/css-inline/parsing/line-height-computed.html`
- `external/wpt/css/css-inline/parsing/alignment-baseline-computed.html`
- `external/wpt/css/css-inline/parsing/dominant-baseline-valid.html`
- `external/wpt/css/css-inline/parsing/vertical-align-invalid.html`
- `external/wpt/css/css-inline/text-box-trim/parsing/text-box-trim-computed.html`
- `external/wpt/css/css-inline/text-box-trim/parsing/text-box-computed.html`
- `external/wpt/css/css-inline/text-box-trim/parsing/text-box-invalid.html`
- `external/wpt/css/css-inline/text-box-trim/parsing/text-box-edge-valid.html`
- `external/wpt/css/css-inline/text-box-trim/parsing/text-box-edge-computed.html`
- `external/wpt/css/css-inline/text-box-trim/parsing/text-box-trim-invalid.html`
- `external/wpt/css/css-inline/text-box-trim/parsing/inheritance.html`
- `external/wpt/css/css-inline/text-box-trim/parsing/text-box-shorthand.html`
- `external/wpt/css/css-inline/text-box-trim/parsing/text-box-valid.html`
- `external/wpt/css/css-inline/text-box-trim/parsing/text-box-edge-invalid.html`
- `external/wpt/css/css-inline/text-box-trim/parsing/text-box-trim-valid.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-004.html?class=vrl,ex`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-004.html?class=vlr,text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-002.html?class=vrl,alphabetic`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-both-with-bottom-aligned-box.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-accumulation-004.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-002.html?class=vlr,cap`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-005.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-dynamic-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=vrl,cap`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-001.html?class=auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-002.html?class=cap`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-012.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-om-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-007.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-half-leading-block-box-003.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-002.html?class=vlr,alphabetic`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=vlr,text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-005.html?class=vlr,auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-001.html?class=ex`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-half-leading-block-box-005.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-006.html`
- `external/wpt/css/css-inline/text-box-trim/border-padding-004.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=vrl,auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-float-start-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-005.html?class=vlr,cap`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-scroll-container-003.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=alphabetic`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=vrl,auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-tall-line-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-001.html?class=vlr,auto`
- `external/wpt/css/css-inline/text-box-trim/border-padding-003.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-first-line-pseudo-005.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-005.html?class=text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-accumulation-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-011.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-003.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=vlr,auto`
- `external/wpt/css/css-inline/text-box-trim/border-padding-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=vrl,text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-001.html?class=vrl,cap`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-005.html?class=vlr,ex`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-accumulation-003.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=vrl,text`
- `external/wpt/css/css-inline/text-box-trim/not-at-page-edges-001-print.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-line-clamp-auto-003.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-001.html?class=vrl,auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-004.html?class=vrl,text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-004.html?class=text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-004.html?class=vrl,auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-001.html?class=vrl,text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-001.html?class=text`
- `external/wpt/css/css-inline/text-box-trim/new-fc-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=vlr,cap`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-set-dynamically.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-009.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-on-button.html`
- `external/wpt/css/css-inline/text-box-trim/out-of-flow-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-005.html?class=vlr,text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-accumulation-002.html`
- `external/wpt/css/css-inline/text-box-trim/out-of-flow-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-002.html?class=vrl,cap`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-block-in-inline-start-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-001.html?class=vlr,text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-005.html?class=vrl,alphabetic`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-002.html?class=text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-005.html?class=auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-fragmented-last-inline-box-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-scroll-container-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-first-line-pseudo-003.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-empty-line-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-002.html?class=vlr,text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-line-clamp-auto-block-in-inline-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-initial-letter-end-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-002.html?class=vlr,auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-line-clamp-auto-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=ex`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-002.html?class=vrl,auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-float-clear-br-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-004.html?class=auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-005.html?class=vrl,auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-005.html?class=alphabetic`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-first-line-pseudo-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=vlr,alphabetic`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-scroll-container-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-text-emphasis-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-line-clamp-auto-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-half-leading-block-box-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-002.html?class=vlr,ex`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-block-in-inline-end-004.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-first-line-pseudo-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-atomic-inline-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-ruby-start-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=vlr,ex`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-block-in-inline-end-003.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=vlr,alphabetic`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-002.html?class=ex`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-on-non-root-inline-box.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-scroll-container-004.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-004.html?class=vrl,cap`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-fragmented-last-inline-box-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-004.html?class=ex`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=vrl,text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-float-clear-br-003.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-line-clamp-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-004.html?class=cap`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-first-line-pseudo-004.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-block-in-inline-start-003.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-004.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-pseudo-before-after-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-ruby-end-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=vlr,auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-002.html?class=alphabetic`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-block-in-inline-end-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-001.html?class=vlr,alphabetic`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-002.html?class=text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=ex`
- `external/wpt/css/css-inline/text-box-trim/not-at-page-edges-003-print.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=vrl,cap`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-block-in-inline-start-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-line-clamp-003.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=vrl,ex`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-001.html?class=cap`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-ruby-start-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-001.html?class=vrl,ex`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-006.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-004.html?class=vlr,alphabetic`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-half-leading-block-box-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-dynamic-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-003.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-008.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-block-in-inline-end-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-height-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-line-clamp-auto-004.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=vlr,text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-not-ignore-nested-text-box-edge.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-half-leading-block-box-004.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-pseudo-before-after-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=cap`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-float-clear-br-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-on-input.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-002.html?class=vrl,text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-list-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-003.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-005.html?class=vrl,text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-line-clamp-auto-block-in-inline-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=vrl,ex`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-010.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-004.html?class=vlr,auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=vlr,text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-013.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-002.html?class=auto`
- `external/wpt/css/css-inline/text-box-trim/not-at-page-edges-002-print.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=vrl,alphabetic`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-line-clamp-002.html`
- `external/wpt/css/css-inline/text-box-trim/border-padding-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=cap`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-height-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-half-leading-block-box-006.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/embedded-svg-document-fragment-does-not-scroll-svg-document.tentative.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-frag-percent-encoded.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-position-vertical-lr.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-restore-on-reload-non-ascii-fragment.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/fragment-and-encoding.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-anchor-name-quirks-case.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-position-inline-nearest.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/target-pseudo-after-adoption.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/embedded-svg-document-fragment-does-not-scroll-parent.tentative.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/fragment-and-encoding-2.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/006.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/002.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-fragid-from-link-is-synchronous.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-position-vertical-rl.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-top.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/005.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/forward-triggers-hashchange.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-position.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/html-fragment-in-svg-foreign-object-scrolls-ancestors.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/replacement-enabled.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/004.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/fragment-should-decode-invalid-utf-8-to-replacement-characters.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/target-pseudo-after-reinsertion.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-anchor-name.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-id-top.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-frag-non-utf8-encoded-document.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/focus-changes-after-scroll-to-fragment.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/001.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/003.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/007.html`
- `external/wpt/html/semantics/grouping-content/the-dd-element/grouping-dd.html`
- `external/wpt/html/semantics/grouping-content/the-div-element/grouping-div.html`
- `external/wpt/html/semantics/grouping-content/the-dl-element/grouping-dl.html`
- `external/wpt/html/semantics/grouping-content/the-dt-element/grouping-dt.html`
- `external/wpt/html/semantics/grouping-content/the-figcaption-element/grouping-figcaption.html`
- `external/wpt/html/semantics/grouping-content/the-figure-element/grouping-figure.html`
- `external/wpt/html/semantics/grouping-content/the-hr-element/grouping-hr.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-006.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-002.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-skip-no-boxes.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-not-being-rendered.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-not-dir.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-menu.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-ol.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-003.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-display-list-item.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-mixed.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-001.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-parent.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-ul.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-004.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-005.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/reversed-1b.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol-type-reftest-003.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/reversed-1e.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/reversed-1d.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/ol.start-reflection-2.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/ol.start-reflection-1.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/reversed-1a.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol-start-reftest-002.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/reversed-2.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol-rev-reftest-001.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/reversed-1c.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol-type-reftest-002.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol-type-reftest-001.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol-start-reftest-001.html`
- `external/wpt/html/semantics/grouping-content/the-p-element/grouping-p.html`
- `external/wpt/html/semantics/grouping-content/the-pre-element/grouping-pre.html`
- `external/wpt/html/semantics/grouping-content/the-pre-element/grouping-pre-reftest-001.html`
- `external/wpt/html/semantics/grouping-content/the-pre-element/pre-newline-bidi.html`
- `external/wpt/html/semantics/grouping-content/the-ul-element/grouping-ul.html`
- `wpt_internal/line-numbers/gutter.html`
- `wpt_internal/line-numbers/copy.https.html`
- `wpt_internal/line-numbers/find-in-page.tentative.html`
- `wpt_internal/line-numbers/interaction.html`
- `wpt_internal/line-numbers/accessibility.html`
- `wpt_internal/line-numbers/css.html`
- `wpt_internal/line-numbers/marked-text.html`
- `wpt_internal/line-numbers/edge-cases.html`
- `wpt_internal/line-numbers/dom.html`
- `wpt_internal/line-numbers/reftests/marks-once.html`
- `wpt_internal/line-numbers/reftests/target.html`
- `wpt_internal/line-numbers/reftests/target-follows.html`
- `wpt_internal/line-numbers/reftests/marks-content-box.html`
- `wpt_internal/line-numbers/reftests/marks-cascade.html`
- `wpt_internal/line-numbers/reftests/marks-image.html`
- `wpt_internal/line-numbers/reftests/marks-border.html`
- `wpt_internal/line-numbers/reftests/target-history.html`
- `wpt_internal/line-numbers/reftests/numbers-vertical.html`
- `wpt_internal/line-numbers/reftests/numbers-and-marks.html`
- `wpt_internal/line-numbers/reftests/marks.html`
- `wpt_internal/line-numbers/reftests/marks-shadow.html`
- `wpt_internal/line-numbers/reftests/numbers-rtl.html`
- `wpt_internal/line-numbers/reftests/marks-default-kind.html`
- `wpt_internal/line-numbers/reftests/marks-dynamic.html`
- `wpt_internal/line-numbers/reftests/target-inline.html`
- `wpt_internal/line-numbers/reftests/marks-line-boxes.html`
- `wpt_internal/line-numbers/reftests/marks-kinds.html`
- `wpt_internal/line-numbers/reftests/numbers-linestart.html`
- `wpt_internal/line-numbers/reftests/numbers-baseline.html`
- `wpt_internal/line-numbers/reftests/marks-tokens.html`
- `wpt_internal/line-numbers/reftests/numbers-content.html`
- `wpt_internal/line-numbers/reftests/target-kinds.html`
- `wpt_internal/line-numbers/reftests/numbers-lines.html`
- `wpt_internal/line-numbers/reftests/marks-scroll.html`
- `wpt_internal/line-numbers/reftests/marks-lines.html`
- `wpt_internal/line-numbers/reftests/marks-inline.html`
- `wpt_internal/line-numbers/reftests/numbers-nested.html`
- `wpt_internal/line-numbers/reftests/marks-opacity.html`
- `wpt_internal/line-numbers/reftests/marks-outline.html`
- `wpt_internal/line-numbers/reftests/numbers-scroll.html`
- `wpt_internal/line-numbers/reftests/target-cleared.html`
- `wpt_internal/line-numbers/links.html`
- `wpt_internal/line-numbers/idl.html`
- `wpt_internal/line-numbers/lines.html`
- `wpt_internal/line-numbers/contrast.html`
- `paint/invalidation/svg/animate-viewport-overflow-2.html`
- `paint/invalidation/svg/nested-embedded-svg-size-changes-no-layout-triggers-1.html`
- `paint/invalidation/svg/js-update-style.svg`
- `paint/invalidation/svg/marker-strokeWidth-changes.svg`
- `paint/invalidation/svg/svg-length-rem-unit-font-size-change.html`
- `paint/invalidation/svg/js-update-pattern.svg`
- `paint/invalidation/svg/tabgroup.svg`
- `paint/invalidation/svg/js-update-polygon-changes.svg`
- `paint/invalidation/svg/mask-clip-target-transform.svg`
- `paint/invalidation/svg/animate-target-removed-from-document.svg`
- `paint/invalidation/svg/animated-svg-as-image-offscreen.html`
- `paint/invalidation/svg/filter-reference-change.html`
- `paint/invalidation/svg/feImage-reference-invalidation.svg`
- `paint/invalidation/svg/rect-modify-rx.svg`
- `paint/invalidation/svg/use-setAttribute-crash.svg`
- `paint/invalidation/svg/js-update-container2.svg`
- `paint/invalidation/svg/transform-foreign-object.html`
- `paint/invalidation/svg/viewport-mask-update.html`
- `paint/invalidation/svg/text-mask-update.svg`
- `paint/invalidation/svg/invalidate-on-child-layout.svg`
- `paint/invalidation/svg/text-pattern-update.html`
- `paint/invalidation/svg/repaint-on-constant-size-change.svg`
- `paint/invalidation/svg/filter-refresh.svg`
- `paint/invalidation/svg/svg-absolute-children.svg`
- `paint/invalidation/svg/add-border-property-on-root.html`
- `paint/invalidation/svg/tspan-dynamic-positioning.svg`
- `paint/invalidation/svg/relative-sized-shadow-tree-content-with-symbol.xhtml`
- `paint/invalidation/svg/js-update-bounce.svg`
- `paint/invalidation/svg/svgsvgelement-repaint-children.html`
- `paint/invalidation/svg/relative-sized-document-scrollbars.svg`
- `paint/invalidation/svg/absolute-sized-document-scrollbars.svg`
- `paint/invalidation/svg/animate-path-morphing.svg`
- `paint/invalidation/svg/js-late-pattern-creation.svg`
- `paint/invalidation/svg/repaint-svg-after-style-change.html`
- `paint/invalidation/svg/deep-nested-embedded-svg-size-changes-no-layout-triggers-2.html`
- `paint/invalidation/svg/remove-outline-property-on-root.html`
- `paint/invalidation/svg/feImage-target-remove-from-document.svg`
- `paint/invalidation/svg/marker-text-decoration-change.html`
- `paint/invalidation/svg/relative-sized-shadow-tree-content.xhtml`
- `paint/invalidation/svg/svg-percent-scale-vonly.html`
- `paint/invalidation/svg/feImage-remove-target.svg`
- `paint/invalidation/svg/js-late-mask-creation.svg`
- `paint/invalidation/svg/paintorder-filtered.svg`
- `paint/invalidation/svg/object-sizing-no-width-height-change-content-box-size.xhtml`
- `paint/invalidation/svg/stroke-opacity-update.svg`
- `paint/invalidation/svg/gradient-add-stops.svg`
- `paint/invalidation/svg/scroll-hit-test.xhtml`
- `paint/invalidation/svg/feImage-target-id-change.svg`
- `paint/invalidation/svg/feImage-target-attribute-change-with-use-indirection.svg`
- `paint/invalidation/svg/relative-sized-image.xhtml`
- `paint/invalidation/svg/absolute-sized-document-no-scrollbars-text-zoom.svg`
- `paint/invalidation/svg/modify-inserted-listitem.html`
- `paint/invalidation/svg/rounded-rect-height-change.html`
- `paint/invalidation/svg/clip-path-child-changes.svg`
- `paint/invalidation/svg/resize-svg-invalidate-children.html`
- `paint/invalidation/svg/repaint-in-scrolled-view.html`
- `paint/invalidation/svg/animated-svg-as-image-transformed-offscreen.html`
- `paint/invalidation/svg/text-pattern-update-2.html`
- `paint/invalidation/svg/text-match-svg.html`
- `paint/invalidation/svg/non-scaling-stroke-change-container-transform.html`
- `paint/invalidation/svg/svg-filter-with-clip-path-move.html`
- `paint/invalidation/svg/filter-child-repaint.svg`
- `paint/invalidation/svg/pending-resource-after-removal.xhtml`
- `paint/invalidation/svg/clip-path-id-changes.svg`
- `paint/invalidation/svg/marker-child-changes-css.svg`
- `paint/invalidation/svg/svg-resize-from-near-zero.html`
- `paint/invalidation/svg/change-background-color.html`
- `paint/invalidation/svg/mask-invalidation.svg`
- `paint/invalidation/svg/feImage-target-attribute-change-with-use-indirection-2.svg`
- `paint/invalidation/svg/overflow-repaint.html`
- `paint/invalidation/svg/js-late-gradient-and-object-creation.svg`
- `paint/invalidation/svg/repaint-shadow.svg`
- `paint/invalidation/svg/repaint-non-scaling-stroke-text-decoration.html`
- `paint/invalidation/svg/prevent-default.svg`
- `paint/invalidation/svg/mask-child-changes.svg`
- `paint/invalidation/svg/add-background-property-on-root.html`
- `paint/invalidation/svg/animate-target-id-changed.svg`
- `paint/invalidation/svg/hairline-stroke-squarecap.svg`
- `paint/invalidation/svg/color-fill-currentColor-and-css.html`
- `paint/invalidation/svg/js-late-marker-and-object-creation.svg`
- `paint/invalidation/svg/tspan-pattern-update.html`
- `paint/invalidation/svg/clip-path-href-changes.svg`
- `paint/invalidation/svg/use-disappears-after-style-update.svg`
- `paint/invalidation/svg/hit-test-unclosed-subpaths.svg`
- `paint/invalidation/svg/svg-percent-scale.html`
- `paint/invalidation/svg/text-viewbox-rescale.html`
- `paint/invalidation/svg/nested-embedded-svg-size-changes-no-layout-triggers-2.html`
- `paint/invalidation/svg/image-animation-with-zoom.html`
- `paint/invalidation/svg/animated-svg-as-image-same-image.html`
- `paint/invalidation/svg/outline-offset-text.html`
- `paint/invalidation/svg/feImage-target-style-change.svg`
- `paint/invalidation/svg/scale-change-huge-geometry.html`
- `paint/invalidation/svg/remove-background-property-on-root.html`
- `paint/invalidation/svg/deep-nested-embedded-svg-size-changes-no-layout-triggers-1.html`
- `paint/invalidation/svg/animate-fill.svg`
- `paint/invalidation/svg/repaint-stroke-width-changes.svg`
- `paint/invalidation/svg/remove-border-property-on-root.html`
- `paint/invalidation/svg/js-update-pattern-child.svg`
- `paint/invalidation/svg/use-instanceRoot-event-bubbling.xhtml`
- `paint/invalidation/svg/transform-text-element.html`
- `paint/invalidation/svg/relative-sized-content-with-resources.xhtml`
- `paint/invalidation/svg/marker-viewBox-changes.svg`
- `paint/invalidation/svg/svg-layout-root-style-attr-update.html`
- `paint/invalidation/svg/foreign-object-repaint.svg`
- `paint/invalidation/svg/composited-svg.html`
- `paint/invalidation/svg/use-event-handler-on-use-element.svg`
- `paint/invalidation/svg/js-update-image.svg`
- `paint/invalidation/svg/shape-transform-change.html`
- `paint/invalidation/svg/animated-svg-as-image-background-offscreen.html`
- `paint/invalidation/svg/animated-svg-as-image-no-fixed-intrinsic-size.html`
- `paint/invalidation/svg/modify-transferred-listitem.html`
- `paint/invalidation/svg/marker-child-changes.svg`
- `paint/invalidation/svg/animated-path-inside-transformed-html.xhtml`
- `paint/invalidation/svg/inner-svg-change-viewPort-relative.svg`
- `paint/invalidation/svg/svg-background-partial-redraw.html`
- `paint/invalidation/svg/text-dom-removal.svg`
- `paint/invalidation/svg/feImage-change-target-id.svg`
- `paint/invalidation/svg/repaint-moving-svg-and-div.xhtml`
- `paint/invalidation/svg/svg-length-ch-unit-font-size-change.html`
- `paint/invalidation/svg/inner-svg-change-viewBox-contract.svg`
- `paint/invalidation/svg/gradient-stop-style-change.svg`
- `paint/invalidation/svg/set-img-height.html`
- `paint/invalidation/svg/relative-sized-document-scrollbars-text-zoom.svg`
- `paint/invalidation/svg/svg-percent-scale-block.html`
- `paint/invalidation/svg/feImage-target-attribute-change.svg`
- `paint/invalidation/svg/js-late-gradient-creation.svg`
- `paint/invalidation/svg/use-clipped-hit.svg`
- `paint/invalidation/svg/feImage-target-property-change.svg`
- `paint/invalidation/svg/repaint-paintorder.svg`
- `paint/invalidation/svg/clip-path-units-changes.svg`
- `paint/invalidation/svg/circle-move-invalidation.svg`
- `paint/invalidation/svg/fill-opacity-update.svg`
- `paint/invalidation/svg/repaint-on-image-bounds-change.svg`
- `paint/invalidation/svg/outline-offset-shape.html`
- `paint/invalidation/svg/text-selection-update.svg`
- `paint/invalidation/svg/resize-svg-invalidate-children-2.html`
- `paint/invalidation/svg/text-repaint-including-stroke.svg`
- `paint/invalidation/svg/repaint-non-scaling-stroke-text.html`
- `paint/invalidation/svg/container-repaint.svg`
- `paint/invalidation/svg/js-late-pattern-and-object-creation.svg`
- `paint/invalidation/svg/js-late-clipPath-creation.svg`
- `paint/invalidation/svg/zoom-foreignObject.svg`
- `paint/invalidation/svg/svg-image-change-content-size.xhtml`
- `paint/invalidation/svg/relative-sized-content.xhtml`
- `paint/invalidation/svg/js-update-container.svg`
- `paint/invalidation/svg/color-stop-properties.html`
- `paint/invalidation/svg/js-late-marker-creation.svg`
- `paint/invalidation/svg/image-href-change.svg`
- `paint/invalidation/svg/js-late-mask-and-object-creation.svg`
- `paint/invalidation/svg/feImage-target-inline-style-change.svg`
- `paint/invalidation/svg/feImage-target-add-to-document.svg`
- `paint/invalidation/svg/filter-repaint.svg`
- `paint/invalidation/svg/resize-svg-root-with-child-stroke.html`
- `paint/invalidation/svg/image-with-clip-path.svg`
- `paint/invalidation/svg/inner-svg-change-viewBox.svg`
- `paint/invalidation/svg/focus-element.html`
- `paint/invalidation/svg/buffered-rendering-static-image.html`
- `paint/invalidation/svg/animated-svg-as-image.html`
- `paint/invalidation/svg/js-update-transform-addition.svg`
- `paint/invalidation/svg/js-repaint-rect-on-path-with-stroke.svg`
- `paint/invalidation/svg/resource-client-removal.svg`
- `paint/invalidation/svg/embedded-svg-size-changes-no-layout-triggers.html`
- `paint/invalidation/svg/feImage-target-reappend-to-document.svg`
- `paint/invalidation/svg/animate-viewport-overflow.html`
- `paint/invalidation/svg/feImage-animated-transform-on-target-rect.svg`
- `paint/invalidation/svg/js-update-stop.svg`
- `paint/invalidation/svg/js-update-transform-changes.svg`
- `paint/invalidation/svg/js-update-gradient.svg`
- `paint/invalidation/svg/feImage-multiple-targets-id-change.svg`
- `paint/invalidation/svg/relative-sized-use-without-attributes-on-symbol.xhtml`
- `paint/invalidation/svg/modify-transferred-listitem-different-attr.html`
- `paint/invalidation/svg/deep-dynamic-updates.svg`
- `paint/invalidation/svg/use-inherit-style.svg`
- `paint/invalidation/svg/relative-sized-deep-shadow-tree-content.xhtml`
- `paint/invalidation/svg/svg-clip-crash.svg`
- `paint/invalidation/svg/add-outline-property-on-root.html`
- `paint/invalidation/svg/resize-image-subpixel.html`
- `paint/invalidation/svg/svg-image-resize.html`
- `paint/invalidation/svg/js-update-polygon-removal.svg`
- `paint/invalidation/svg/relative-sized-use-on-symbol.xhtml`
- `paint/invalidation/svg/fecomponenttransfer-in1-change.svg`
- `paint/invalidation/svg/path-pathlength-change.html`
- `paint/invalidation/svg/scrolling-embedded-svg-file-image-repaint-problem.html`
- `paint/invalidation/svg/js-late-clipPath-and-object-creation.svg`
- `paint/invalidation/svg/feImage-target-changes-id.svg`
- `paint/invalidation/svg/animate-path-discrete.svg`
- `paint/invalidation/svg/svg-image-par-resize.html`
- `paint/invalidation/svg/relative-sized-inner-svg.xhtml`
- `paint/invalidation/svg/resize-shape-subpixel.html`
- `paint/invalidation/svg/resource-invalidate-on-target-update.svg`
- `paint/invalidation/svg/text-xy-updates-SVGList.xhtml`
- `paint/invalidation/svg/buffered-rendering-dynamic-image.html`
- `paint/invalidation/svg/shape-with-nested-outline.html`
- `paint/invalidation/svg/transform-changed-state.html`
- `paint/invalidation/svg/absolute-sized-document-no-scrollbars.svg`
- `paint/invalidation/compositing/compositing-reason-removed.html`
- `paint/invalidation/compositing/subpixel-offset-scaled-will-change-transform.html`
- `paint/invalidation/compositing/same-size-invalidation.html`
- `paint/invalidation/compositing/should-not-repaint-move-backface-hidden.html`
- `paint/invalidation/compositing/resize-repaint.html`
- `paint/invalidation/compositing/float-under-composited-inline.html`
- `paint/invalidation/compositing/frame-child-clipping-mask-resize-crash.html`
- `paint/invalidation/compositing/composited-view-background-descendant-background-change.html`
- `paint/invalidation/compositing/should-not-paint-outline-on-foreground-layer.html`
- `paint/invalidation/compositing/new-stacking-context.html`
- `paint/invalidation/compositing/clip-change.html`
- `paint/invalidation/compositing/should-not-clip-composited-overflow-scrolling-layer.html`
- `paint/invalidation/compositing/opacity-between-absolute2.html`
- `paint/invalidation/compositing/multi-subsequence-composited.html`
- `paint/invalidation/compositing/containing-block-removed-individual.html`
- `paint/invalidation/compositing/should-not-repaint-composited-descendants.html`
- `paint/invalidation/compositing/transform-style-change.html`
- `paint/invalidation/compositing/invalidations-on-composited-layers.html`
- `paint/invalidation/compositing/iframe-clip-removed.html`
- `paint/invalidation/compositing/opacity-between-absolute.html`
- `paint/invalidation/compositing/should-not-repaint-composited-opacity.html`
- `paint/invalidation/compositing/squash-partial-repaint-inside-squashed-layer.html`
- `paint/invalidation/compositing/should-not-repaint-scrolling-contents-outline-change.html`
- `paint/invalidation/compositing/invalidations-with-large-negative-margin.html`
- `paint/invalidation/compositing/composited-inline-change-text-data-keep-geometry.html`
- `paint/invalidation/compositing/remove-squashed-layer-plus-move.html`
- `paint/invalidation/compositing/fixed-pos-inside-composited-intermediate-layer.html`
- `paint/invalidation/compositing/scrolling-without-painting.html`
- `paint/invalidation/compositing/static-to-absolute-with-clip.html`
- `paint/invalidation/compositing/newly-composited-repaint-rect.html`
- `paint/invalidation/compositing/containing-block-added-individual.html`
- `paint/invalidation/compositing/composited-non-stacking-context-descendant-change-color.html`
- `paint/invalidation/compositing/containing-block-added.html`
- `paint/invalidation/compositing/invalidation-for-subpixel-offset-of-squashed-layer.html`
- `paint/invalidation/compositing/stacked-float-under-composited-inline.html`
- `paint/invalidation/compositing/should-not-repaint-composited-descendants-on-overflow-change.html`
- `paint/invalidation/compositing/tricky-element-removal-crash.html`
- `paint/invalidation/compositing/composited-float-under-composited-inline.html`
- `paint/invalidation/compositing/stop-painting-onto-scrolling-contents.html`
- `paint/invalidation/compositing/background-attachment-local-equivalent.html`
- `paint/invalidation/compositing/should-not-repaint-composited-filter.html`
- `paint/invalidation/compositing/end-of-opacity-transition.html`
- `paint/invalidation/compositing/should-not-repaint-composited-z-index.html`
- `paint/invalidation/compositing/composited-overlay-scrollbars-scrollbar-color-repaint.html`
- `paint/invalidation/compositing/page-scale-repaint.html`
- `paint/invalidation/compositing/updating-scrolling-container-and-content.html`
- `paint/invalidation/compositing/remove-subframe-composited-nonstacking-ancestor.html`
- `paint/invalidation/compositing/updating-scrolling-container.html`
- `paint/invalidation/compositing/composited-iframe-resizer.html`
- `paint/invalidation/compositing/overflow-into-content.html`
- `paint/invalidation/compositing/overlap-test-with-filter.html`
- `paint/invalidation/compositing/scroll-fixed-layer-out-of-view.html`
- `paint/invalidation/compositing/shrink-layer.html`
- `paint/invalidation/compositing/opacity-from-zero-to-non-zero-composited.html`
- `paint/invalidation/compositing/absolute-to-static-with-clip.html`
- `paint/invalidation/compositing/layer-repaint-rects.html`
- `paint/invalidation/compositing/scroll-fixed-layer-no-content.html`
- `paint/invalidation/compositing/updating-scrolling-content.html`
- `paint/invalidation/compositing/inline-repaint-container.html`
- `paint/invalidation/compositing/scroll-fixed-squahed-layer.html`
- `paint/invalidation/compositing/invalidate-when-leaving-squashed-layer.html`
- `paint/invalidation/compositing/repaint-squashed-layer-in-rect.html`
- `paint/invalidation/compositing/squashing-inside-preserve-3d-element.html`
- `paint/invalidation/compositing/child-of-sub-pixel-offset-composited-layer.html`
- `paint/invalidation/compositing/clipped-layer-size-change.html`
- `paint/invalidation/compositing/layer-repaint.html`
- `paint/invalidation/compositing/repaint-via-layout-offset.html`
- `paint/invalidation/compositing/fixed-pos-with-abs-pos-child-scroll.html`
- `paint/invalidation/compositing/should-not-clip-composited-viewport-scrolling-layer.html`
- `paint/invalidation/compositing/background-attachment-local-composited.html`
- `paint/invalidation/compositing/dont-invalidate-root-layer-when-composited-layer-becomes-visible.html`
- `paint/invalidation/compositing/become-composited-zero-offset.html`
- `paint/invalidation/compositing/composited-layer-move-in-subpixels-contents.html`
- `paint/invalidation/compositing/child-clipping-mask-layer-resize.html`
- `paint/invalidation/compositing/clipping-should-not-repaint-composited-descendants.html`
- `paint/invalidation/compositing/resize-squashing-layer-that-needs-full-repaint.html`
- `paint/invalidation/compositing/content-into-overflow.html`
- `paint/invalidation/compositing/invalidate-paint-in-iframe-in-composited-layer.html`
- `paint/invalidation/compositing/composited-layers-move-in-subpixels.html`
- `paint/invalidation/compositing/chunk-reorder.html`
- `paint/invalidation/compositing/newly-composited-on-scroll.html`
- `paint/invalidation/compositing/fixed-scroll-in-empty-root-layer.html`
- `paint/invalidation/compositing/containing-block-removed.html`
- `paint/invalidation/compositing/should-not-repaint-composited-transform.html`
- `paint/invalidation/compositing/text-color-change.html`
- `paint/invalidation/compositing/requires-backing-repaint.html`
- `paint/invalidation/compositing/composited-non-stacking-context-not-invalidation-container.html`
- `paint/invalidation/compositing/composited-non-stacking-context-descendant-move.html`
- `paint/invalidation/compositing/column-span-under-composited-column-child.html`
- `paint/invalidation/compositing/iframe-inside-squashed-layer.html`
- `paint/invalidation/compositing/composited-layer-move.html`
- `paint/invalidation/compositing/composited-layer-contents-move-in-subpixels.html`
- `paint/invalidation/compositing/composited-float-under-composited-inline-individual.html`
- `paint/invalidation/compositing/pointer-events-composited-scrolling.html`
- `paint/invalidation/compositing/should-invoke-deferred-compositing.html`
- `paint/invalidation/compositing/repaint-overflow-scrolled-squashed-content.html`
- `paint/invalidation/compositing/scrolling-neg-z-index-descendants.html`
- `paint/invalidation/sub-frame-svg-background.html`
- `paint/invalidation/text-match-transparent-text.html`
- `paint/invalidation/remove-anonymous-block-crash.html`
- `paint/invalidation/gradients-em-stops-repaint.html`
- `paint/invalidation/document-canvas-remove-document-element.html`
- `paint/invalidation/percent-minheight-resize.html`
- `paint/invalidation/video-paint-invalidation.html`
- `paint/invalidation/subpixel-shadow-move.html`
- `paint/invalidation/remove-block-after-layout.html`
- `paint/invalidation/background-obscured-change-invalidate.html`
- `paint/invalidation/mask-box-image.html`
- `paint/invalidation/absolute-with-transform-move.html`
- `paint/invalidation/in-scaled-iframe.html`
- `paint/invalidation/invalidate-when-receiving-paint-layer.html`
- `paint/invalidation/animation/transform-animation.html`
- `paint/invalidation/animation/opacity-animation.html`
- `paint/invalidation/search-field-cancel.html`
- `paint/invalidation/insert-frame.html`
- `paint/invalidation/background/html-background-image-change-size.html`
- `paint/invalidation/background/gradient-currentcolor.html`
- `paint/invalidation/background/obscured-background-no-repaint.html`
- `paint/invalidation/background/change-text-content-and-background-color.html`
- `paint/invalidation/background/full-viewport-repaint-for-background-attachment-fixed.html`
- `paint/invalidation/background/background-attachment-fixed-scrolled.html`
- `paint/invalidation/background/composited-background-on-both-layers.html`
- `paint/invalidation/background/background-resize-width.html`
- `paint/invalidation/background/background-blend-mode-image-color-dynamic.html`
- `paint/invalidation/background/body-background-image.html`
- `paint/invalidation/background/no-repaint-for-composited-background-attachment-fixed.html`
- `paint/invalidation/background/background-image-paint-invalidation-small-document.html`
- `paint/invalidation/background/background-shorthand-with-gradient-and-height-changes.html`
- `paint/invalidation/background/background-generated.html`
- `paint/invalidation/background/background-resize-height.html`
- `paint/invalidation/background/backgroundSizeRepaint.html`
- `paint/invalidation/background/background-image-paint-invalidation.html`
- `paint/invalidation/background/viewport-gradient-background-html-move-overflow.html`
- `paint/invalidation/background/background-currentColor-repaint.html`
- `paint/invalidation/background/viewport-gradient-background-html-resize.html`
- `paint/invalidation/background/viewport-gradient-background-html-resize-overflow.html`
- `paint/invalidation/background/background-no-longer-obscured-after-loading.html`
- `paint/invalidation/background/html-background-image-content-box.html`
- `paint/invalidation/background/background-attachment-local-repaint.html`
- `paint/invalidation/background/multiple-backgrounds-style-change.html`
- `paint/invalidation/background/background-image-paint-invalidation-large-abspos-div.html`
- `paint/invalidation/background/local-attachment-background-li-crash.html`
- `paint/invalidation/background/background-misaligned.html`
- `paint/invalidation/background/animated-svg-background-offscreen-firstline.html`
- `paint/invalidation/background/background-size-auto-with-gradient-and-height-changes.html`
- `paint/invalidation/background/no-repaint-for-solid-color-background-attachment-fixed.html`
- `paint/invalidation/background/background-scaling.html`
- `paint/invalidation/caret-color-inline.html`
- `paint/invalidation/canvas-resize.html`
- `paint/invalidation/ruby-flipped-blocks.html`
- `paint/invalidation/caret-scrolled.html`
- `paint/invalidation/inline-block-resize.html`
- `paint/invalidation/crbug-371640-2.html`
- `paint/invalidation/bugzilla-5699.html`
- `paint/invalidation/offset-change-wrong-invalidation-with-float.html`
- `paint/invalidation/first-line-inline-child.html`
- `paint/invalidation/paint-invalidation-with-reparent-across-frame-boundaries.html`
- `paint/invalidation/float-in-new-block-with-layout-delta.html`
- `paint/invalidation/set-text-content-same.html`
- `paint/invalidation/4776765.html`
- `paint/invalidation/quotes.html`
- `paint/invalidation/vertical-rl-as-paint-container.html`
- `paint/invalidation/resize-mask.html`
- `paint/invalidation/invalidation-on-foreground-graphics-layer.html`
- `paint/invalidation/text-emphasis-h.html`
- `paint/invalidation/inline-color-change.html`
- `paint/invalidation/invalidate-invisible-element.html`
- `paint/invalidation/text-line-clamp-truncation.html`
- `paint/invalidation/crbug-371640-4.html`
- `paint/invalidation/details-open-repaint.html`
- `paint/invalidation/repaint-subrect-grid.html`
- `paint/invalidation/invalidate-when-removing-paint-layer.html`
- `paint/invalidation/bugzilla-7235.html`
- `paint/invalidation/text-emphasis-v.html`
- `paint/invalidation/subpixel-shadow-zero-size-box-crash.html`
- `paint/invalidation/requestAnimation-translation-leave-traces.html`
- `paint/invalidation/text-match-pre-wrapped-text.html`
- `paint/invalidation/layer-full-repaint.html`
- `paint/invalidation/vertical-align-length2.html`
- `paint/invalidation/list-marker-move.html`
- `paint/invalidation/empty-object-move-and-resize.html`
- `paint/invalidation/text-match.html`
- `paint/invalidation/caret-outside-block.html`
- `paint/invalidation/box/padding-border-keeping-border-box-and-content-box.html`
- `paint/invalidation/box/box-shadow-inset-repaint.html`
- `paint/invalidation/box/box-sizing.html`
- `paint/invalidation/box/invalidate-box-shadow-currentColor.html`
- `paint/invalidation/box/hover-pseudo-borders.html`
- `paint/invalidation/box/border-image-outset-add-repaint.html`
- `paint/invalidation/box/border-box-sizing-invalidation.html`
- `paint/invalidation/box/margin.html`
- `paint/invalidation/box/border-radius-repaint-2.html`
- `paint/invalidation/box/shadow-box-resize.html`
- `paint/invalidation/box/resize-with-border.html`
- `paint/invalidation/box/border-image-outset-change-repaint.html`
- `paint/invalidation/box/box-shadow-dynamic.html`
- `paint/invalidation/box/box-sizing-padding-keeping-size.html`
- `paint/invalidation/box/negative-shadow-box-expand.html`
- `paint/invalidation/box/border-repaint-glitch.html`
- `paint/invalidation/box/box-sizing-border-keeping-size.html`
- `paint/invalidation/box/padding-keeping-content-size.html`
- `paint/invalidation/box/box-shadow-add-repaint.html`
- `paint/invalidation/box/negative-shadow-box-shrink.html`
- `paint/invalidation/box/box-shadow-change-repaint.html`
- `paint/invalidation/box/hover-pseudo-borders-whitespace.html`
- `paint/invalidation/box/box-inline-resize.html`
- `paint/invalidation/box/border-radius-without-border.html`
- `paint/invalidation/box/padding-keeping-visual-size.html`
- `paint/invalidation/box/border-current-color.html`
- `paint/invalidation/box/shadow-box-resize-writing-mode.html`
- `paint/invalidation/box/border-radius-repaint.html`
- `paint/invalidation/move-caret-in-container-change-paint-offset-keep-visual.html`
- `paint/invalidation/block-no-inflow-children.html`
- `paint/invalidation/stacked-diacritics.html`
- `paint/invalidation/force-dark-mode.html`
- `paint/invalidation/video-play-no-source-under-invalidation.html`
- `paint/invalidation/multi-layout-one-frame.html`
- `paint/invalidation/scale-page-shrink.html`
- `paint/invalidation/cull-rect-change-crash.html`
- `paint/invalidation/vertical-align-length1.html`
- `paint/invalidation/frame-move-keep-content-location.html`
- `paint/invalidation/vertical-align1.html`
- `paint/invalidation/renderer-destruction-by-invalidateSelection-crash.html`
- `paint/invalidation/bugzilla-6473.html`
- `paint/invalidation/caret-composited-scrolled.html`
- `paint/invalidation/repaint-on-style-change.html`
- `paint/invalidation/button-inner-no-repaint.html`
- `paint/invalidation/repaint-in-iframe.html`
- `paint/invalidation/layer-hide-when-needs-layout.html`
- `paint/invalidation/crbug-371640-3.html`
- `paint/invalidation/resize-iframe-text.html`
- `paint/invalidation/crbug-371640.html`
- `paint/invalidation/clip/clip-path-resize.html`
- `paint/invalidation/clip/repaint-tile-clipped.html`
- `paint/invalidation/clip/clip-unclip-and-change.html`
- `paint/invalidation/clip/background-clip-text.html`
- `paint/invalidation/clip/intermediate-layout-position-clip.html`
- `paint/invalidation/clip/clipped-relative.html`
- `paint/invalidation/clip/repaint-subsequence-on-ancestor-clip-change-complex.html`
- `paint/invalidation/clip/clip-between-changed-transforms.html`
- `paint/invalidation/clip/clip-path-constant-repaint.html`
- `paint/invalidation/clip/outline-clip-change.html`
- `paint/invalidation/clip/background-clip-content-box-repaint.html`
- `paint/invalidation/clip/clip-with-transform-resize.html`
- `paint/invalidation/clip/subtree-root-clip-2.html`
- `paint/invalidation/clip/clip-path-in-mask-layer.html`
- `paint/invalidation/clip/subtree-root-clip.html`
- `paint/invalidation/clip/resize-with-border-clipped.html`
- `paint/invalidation/clip/subtree-root-clip-3.html`
- `paint/invalidation/clip/repaint-subsequence-on-ancestor-clip-change.html`
- `paint/invalidation/clip/caret-ancestor-clip-change.html`
- `paint/invalidation/clip/mask-clip-change-stacking-child.html`
- `paint/invalidation/clip/control-clip.html`
- `paint/invalidation/clip/clip-with-layout-delta.html`
- `paint/invalidation/clip/replaced-clipped-positioned-not-wrong-incremental-repainting.html`
- `paint/invalidation/clip/clip-flex-text.html`
- `paint/invalidation/clip/css-clip-change-stacking-child.html`
- `paint/invalidation/list-marker-2.html`
- `paint/invalidation/remove-inline-after-layout.html`
- `paint/invalidation/non-text-link-invalidation-optimization.html`
- `paint/invalidation/bugzilla-3509.html`
- `paint/invalidation/bugzilla-6278.html`
- `paint/invalidation/repaint-descandant-on-ancestor-layer-move.html`
- `paint/invalidation/block-layout-inline-children-replaced.html`
- `paint/invalidation/4774354.html`
- `paint/invalidation/under-invalidation-checking-oom.html`
- `paint/invalidation/collapse-anonymous-block-child.html`
- `paint/invalidation/invalidations-in-iframe.html`
- `paint/invalidation/change-clip-composited-layer.html`
- `paint/invalidation/paint-caret-in-div-with-negative-indent.html`
- `paint/invalidation/invalidate-descendants-when-receiving-paint-layer.html`
- `paint/invalidation/caret-change-paint-offset-keep-visual.html`
- `paint/invalidation/block-shift-repaint.html`
- `paint/invalidation/create-layer-repaint.html`
- `paint/invalidation/overhanging-float-detach-repaint.html`
- `paint/invalidation/button-spurious-layout-hint.html`
- `paint/invalidation/subpixel-shadow-included-in-invalidation.html`
- `paint/invalidation/vertical-align2.html`
- `paint/invalidation/shadow-multiple.html`
- `paint/invalidation/float-offscreen.html`
- `paint/invalidation/float-new-in-block.html`
- `paint/invalidation/caret-subpixel.html`
- `paint/invalidation/raster-under-invalidation-checking.html`
- `paint/invalidation/repaint-across-writing-mode-boundary.html`
- `paint/invalidation/canvas-putImageData.html`
- `paint/invalidation/update-visual-rects-after-compositing-change.html`
- `paint/invalidation/paint-invalidation-with-opacity.html`
- `paint/invalidation/float-move-during-layout.html`
- `paint/invalidation/caret-color.html`
- `paint/invalidation/iframe-rounding.html`
- `paint/invalidation/push-block-with-first-line.html`
- `paint/invalidation/lines-with-layout-delta.html`
- `paint/invalidation/make-children-non-inline.html`
- `paint/invalidation/bugzilla-6388.html`
- `paint/invalidation/invalidate-caret-before-text-node-update.html`
- `paint/invalidation/remove-inline-layer-after-layout.html`
- `paint/invalidation/display-contents-custom-highlight-click.html`
- `paint/invalidation/layer-visibility.html`
- `paint/invalidation/css-grid-layout/grid-element-change-columns-repaint.html`
- `paint/invalidation/css-grid-layout/grid-item-change-column-repaint.html`
- `paint/invalidation/css-grid-layout/align-items-change-to-baseline.html`
- `paint/invalidation/css-grid-layout/align-self-change-to-baseline.html`
- `paint/invalidation/css-grid-layout/grid-item-change-row-repaint.html`
- `paint/invalidation/css-grid-layout/scrollable-grid-gap-rule-resize.html`
- `paint/invalidation/css-grid-layout/grid-item-z-index-change-repaint.html`
- `paint/invalidation/css-grid-layout/grid-element-change-rows-repaint.html`
- `paint/invalidation/css-grid-layout/align-self-change-from-baseline.html`
- `paint/invalidation/css-grid-layout/align-items-change-from-baseline.html`
- `paint/invalidation/stacking-context-lost.html`
- `paint/invalidation/invisible-objects.html`
- `paint/invalidation/inline-reflow.html`
- `paint/invalidation/unavailable-plugin-crash.html`
- `paint/invalidation/overlay-scrollbars-scrollbar-color-repaint.html`
- `paint/invalidation/invalidation-with-zero-size-object.html`
- `paint/invalidation/mix-blend-mode-separate-stacking-context.html`
- `paint/invalidation/first-line-with-first-letter.html`
- `paint/invalidation/filters/effect-reference-repaint-primitive-removed.html`
- `paint/invalidation/filters/effect-reference-repaint-morphology-xonly.html`
- `paint/invalidation/filters/effect-reference-repaint-composite-3.html`
- `paint/invalidation/filters/effect-reference-repaint-gaussianblur.html`
- `paint/invalidation/filters/effect-reference-repaint-composite-5.html`
- `paint/invalidation/filters/effect-reference-repaint-gaussianblur-xonly.html`
- `paint/invalidation/filters/effect-reference-repaint-primitive-attr-mutation.html`
- `paint/invalidation/filters/effect-reference-repaint-primitive-attr-removal.html`
- `paint/invalidation/filters/filter-on-html-element-with-fixed-position-child.html`
- `paint/invalidation/filters/effect-reference-repaint-composite-1.html`
- `paint/invalidation/filters/effect-reference-repaint-merge.html`
- `paint/invalidation/filters/filter-invalidation-positioned-child.html`
- `paint/invalidation/filters/filter-invalidation-with-composited-container-change.html`
- `paint/invalidation/filters/effect-reference-repaint-morphology-yonly.html`
- `paint/invalidation/filters/effect-reference-repaint-offset.html`
- `paint/invalidation/filters/effect-reference-repaint-composite-4.html`
- `paint/invalidation/filters/filter-repaint-accelerated-on-accelerated-filter.html`
- `paint/invalidation/filters/effect-reference-repaint-lighting.html`
- `paint/invalidation/filters/effect-reference-repaint-displacement.html`
- `paint/invalidation/filters/effect-reference-repaint-composite-2.html`
- `paint/invalidation/filters/effect-reference-repaint-morphology.html`
- `paint/invalidation/filters/effect-reference-repaint-composite-6.html`
- `paint/invalidation/filters/effect-reference-repaint-gaussianblur-yonly.html`
- `paint/invalidation/filters/filter-invalidation-after-display.html`
- `paint/invalidation/mask-image.html`
- `paint/invalidation/opacity-from-zero-to-non-zero.html`
- `paint/invalidation/text-append-dirty-lines.html`
- `paint/invalidation/flexbox/align-self-change-keeping-geometry.html`
- `paint/invalidation/flexbox/align-self-change-grid.html`
- `paint/invalidation/flexbox/justify-content-distribution-change-grid.html`
- `paint/invalidation/flexbox/align-self-change-no-flex.html`
- `paint/invalidation/flexbox/align-content-change.html`
- `paint/invalidation/flexbox/repaint-on-margin-change.html`
- `paint/invalidation/flexbox/justify-self-change.html`
- `paint/invalidation/flexbox/justify-self-change-keeping-geometry.html`
- `paint/invalidation/flexbox/align-content-change-keeping-geometry.html`
- `paint/invalidation/flexbox/align-self-change.html`
- `paint/invalidation/flexbox/justify-content-change.html`
- `paint/invalidation/flexbox/align-self-change-keeping-geometry-grid.html`
- `paint/invalidation/flexbox/scrollable-flex-gap-rule-resize.html`
- `paint/invalidation/flexbox/justify-items-legacy-change.html`
- `paint/invalidation/flexbox/scrollbars-changed.html`
- `paint/invalidation/flexbox/repaint-rtl-column.html`
- `paint/invalidation/flexbox/repaint-on-layout.html`
- `paint/invalidation/flexbox/align-items-change.html`
- `paint/invalidation/flexbox/align-content-change-no-flex.html`
- `paint/invalidation/flexbox/align-content-distribution-change-grid.html`
- `paint/invalidation/flexbox/remove-inline-block-descendant-of-flex.html`
- `paint/invalidation/flexbox/repaint.html`
- `paint/invalidation/flexbox/repaint-column-reverse.html`
- `paint/invalidation/flexbox/justify-items-change.html`
- `paint/invalidation/flexbox/repaint-during-resize-no-flex.html`
- `paint/invalidation/flexbox/repaint-opacity-change.html`
- `paint/invalidation/forms/slider-thumb-drag-release.html`
- `paint/invalidation/forms/textarea-resize-property-change.html`
- `paint/invalidation/forms/textarea-caret.html`
- `paint/invalidation/forms/textarea-appearance-none-resize-handle.html`
- `paint/invalidation/forms/textarea-custom-resizer.html`
- `paint/invalidation/forms/select-option-background-color.html`
- `paint/invalidation/forms/slider-thumb-float.html`
- `paint/invalidation/forms/details-marker-color-change.html`
- `paint/invalidation/forms/button-checkbox-click-method-repaint.html`
- `paint/invalidation/forms/textarea-set-disabled.html`
- `paint/invalidation/image/image-resize.html`
- `paint/invalidation/image/canvas-composite-repaint-by-all-imagesource.html`
- `paint/invalidation/image/do-not-paint-below-image-baseline.html`
- `paint/invalidation/image/percent-size-image-resize-container.html`
- `paint/invalidation/multicol/multicol-nested.html`
- `paint/invalidation/multicol/column-rules-fixed-height.html`
- `paint/invalidation/multicol/multicol-with-block.html`
- `paint/invalidation/multicol/column-rule-change.html`
- `paint/invalidation/multicol/multicol-with-text.html`
- `paint/invalidation/multicol/multicol-with-inline.html`
- `paint/invalidation/multicol/multicol-with-abspos-in-relpos.html`
- `paint/invalidation/multicol/multicol-relpos-with-abspos.html`
- `paint/invalidation/multicol/multicol-repaint.html`
- `paint/invalidation/multicol/multicol-as-paint-container.html`
- `paint/invalidation/multicol/multicol-rule-actual-columns-change.html`
- `paint/invalidation/multicol/multicol-spanner-background-color.html`
- `paint/invalidation/multicol/scrollable-multicol-column-rule-resize.html`
- `paint/invalidation/multicol/multicol-with-relpos.html`
- `paint/invalidation/multicol/column-float-under-stacked-inline.html`
- `paint/invalidation/multicol/multicol-with-overflowing-block-rl.html`
- `paint/invalidation/multicol/multicol-with-abspos.html`
- `paint/invalidation/multicol/multicol-resize-with-rule.html`
- `paint/invalidation/outline/focus-ring-for-anchor1.html`
- `paint/invalidation/outline/outline-change-invalidation.html`
- `paint/invalidation/outline/outline-current-color.html`
- `paint/invalidation/outline/focus-ring-for-anchor.html`
- `paint/invalidation/outline/outline-become-affected-by-descendant.html`
- `paint/invalidation/outline/layer-child-outline.html`
- `paint/invalidation/outline/continuation-after-outline.html`
- `paint/invalidation/outline/outline-repaint-glitch.html`
- `paint/invalidation/outline/focus-enable-continuations.html`
- `paint/invalidation/outline/focus-ring-on-inline-continuation-move.html`
- `paint/invalidation/outline/outline-change-repaint.html`
- `paint/invalidation/outline/inline-outline-repaint-2.html`
- `paint/invalidation/outline/outline-inset.html`
- `paint/invalidation/outline/border-outline-0.html`
- `paint/invalidation/outline/outline-continuations.html`
- `paint/invalidation/outline/outline-add-repaint.html`
- `paint/invalidation/outline/focus-ring-continuation-move-crash.html`
- `paint/invalidation/outline/outline-change-offset.html`
- `paint/invalidation/outline/focus-ring-on-continuation-move.html`
- `paint/invalidation/outline/focus-layers.html`
- `paint/invalidation/outline/outline-containing-image-in-non-standard-mode.html`
- `paint/invalidation/outline/outline-change-vertical-rl.html`
- `paint/invalidation/outline/outline-not-affected-by-descendant.html`
- `paint/invalidation/outline/outline-become-not-affected-by-descendant.html`
- `paint/invalidation/outline/focus-ring-on-child-move.html`
- `paint/invalidation/outline/outline-shrinking.html`
- `paint/invalidation/outline/outline-child-repaint.html`
- `paint/invalidation/outline/outline-change-continuations.html`
- `paint/invalidation/outline/outline-auto-descendant-transform.html`
- `paint/invalidation/outline/border-radius-with-outline.html`
- `paint/invalidation/outline/focus-continuations.html`
- `paint/invalidation/outline/focus-ring.html`
- `paint/invalidation/overflow/fixed-position-transparency-with-overflow.html`
- `paint/invalidation/overflow/repaint-resized-overflow.html`
- `paint/invalidation/overflow/line-overflow.html`
- `paint/invalidation/overflow/float-overflow.html`
- `paint/invalidation/overflow/vertical-rl-overflow.html`
- `paint/invalidation/overflow/composited-overflow-with-negative-offset-outline.html`
- `paint/invalidation/overflow/align-self-overflow-change.html`
- `paint/invalidation/overflow/inline-block-overflow-repaint.html`
- `paint/invalidation/overflow/justify-items-overflow-change.html`
- `paint/invalidation/overflow/inline-overflow.html`
- `paint/invalidation/overflow/erase-overflow.html`
- `paint/invalidation/overflow/justify-self-overflow-change.html`
- `paint/invalidation/overflow/composited-overflow-local-background-removed.html`
- `paint/invalidation/overflow/overflow-hide.html`
- `paint/invalidation/overflow/vertical-overflow-parent.html`
- `paint/invalidation/overflow/content-into-overflow.html`
- `paint/invalidation/overflow/composited-vertical-rl-overflow.html`
- `paint/invalidation/overflow/composited-overflow-with-local-background.html`
- `paint/invalidation/overflow/vertical-overflow-same.html`
- `paint/invalidation/overflow/inline-box-overflow-repaint.html`
- `paint/invalidation/overflow/overflow-hidden-to-visible.html`
- `paint/invalidation/overflow/negative-text-indent-with-overflow-hidden.html`
- `paint/invalidation/overflow/overflow-clip-subtree-layout.html`
- `paint/invalidation/overflow/inline-vertical-rl-overflow.html`
- `paint/invalidation/overflow/composited-overflow-with-borderbox-background.html`
- `paint/invalidation/overflow/trailing-floats-root-line-box-overflow.html`
- `paint/invalidation/overflow/clipped-overflow-visible-subtree.html`
- `paint/invalidation/overflow/overflow-show.html`
- `paint/invalidation/overflow/resize-child-within-overflow.html`
- `paint/invalidation/overflow/align-items-overflow-change.html`
- `paint/invalidation/overflow/float-overflow-right.html`
- `paint/invalidation/overflow/overflow-into-content.html`
- `paint/invalidation/overflow/vertical-overflow-child.html`
- `paint/invalidation/overflow/overflow-changed-on-child-of-composited-layer.html`
- `paint/invalidation/overflow/overflow-visible-to-hidden.html`
- `paint/invalidation/overflow/rel-positioned-inline-with-overflow.html`
- `paint/invalidation/overflow/overflow-changed-on-child-of-squashed-layer.html`
- `paint/invalidation/overflow/inline-vertical-lr-overflow.html`
- `paint/invalidation/overflow/opacity-change-on-overflow-float.html`
- `paint/invalidation/overflow/overflow-delete-line.html`
- `paint/invalidation/overflow/overflow-outline-repaint.html`
- `paint/invalidation/position/absolute-layer-specified-left-or-right-auto-width-moved-vertically.html`
- `paint/invalidation/position/absolute-position-changed.html`
- `paint/invalidation/position/positioned-document-element.html`
- `paint/invalidation/position/positioned-great-grandparent-change-location.html`
- `paint/invalidation/position/fixed-position-layer-moved.html`
- `paint/invalidation/position/transform-absolute-in-positioned-container.html`
- `paint/invalidation/position/absolute-position-moved.html`
- `paint/invalidation/position/justify-content-position-change.html`
- `paint/invalidation/position/fixed-element-repaint-after-compositing-update.html`
- `paint/invalidation/position/relative-margin-change-repaint.html`
- `paint/invalidation/position/fixed-to-relative-position-with-absolute-child.html`
- `paint/invalidation/position/absolute-position-change-containing-block.html`
- `paint/invalidation/position/fixed-position-descendant-paint-offset.html`
- `paint/invalidation/position/absolute-position-and-opacity-changed.html`
- `paint/invalidation/position/transform-relative-position.html`
- `paint/invalidation/position/shift-relative-positioned-container-with-image-addition.html`
- `paint/invalidation/position/inline-relative-positioned.html`
- `paint/invalidation/position/relative-positioned-movement-repaint.html`
- `paint/invalidation/position/text-in-relative-positioned-inline.html`
- `paint/invalidation/position/layout-state-relative.html`
- `paint/invalidation/position/fixed.html`
- `paint/invalidation/position/containing-block-position-change.html`
- `paint/invalidation/position/fixed-tranformed.html`
- `paint/invalidation/position/absolute-margin-change-repaint.html`
- `paint/invalidation/position/position-change-keeping-geometry.html`
- `paint/invalidation/position/invalidate-paint-for-fixed-pos-inside-iframe.html`
- `paint/invalidation/position/shift-relative-positioned-container-with-image-removal.html`
- `paint/invalidation/position/transform-absolute-child.html`
- `paint/invalidation/position/fixed-position-descendant-paint-offset-indirect.html`
- `paint/invalidation/position/justify-content-position-change-grid.html`
- `paint/invalidation/position/fixed-scale.html`
- `paint/invalidation/position/fixed-position-descendant-paint-offset-right-aligned.html`
- `paint/invalidation/position/absolute-display-block-to-none.html`
- `paint/invalidation/position/fixed-in-page-scale.html`
- `paint/invalidation/position/fixed-margin-change-repaint.html`
- `paint/invalidation/position/block-layout-inline-children-float-positioned.html`
- `paint/invalidation/position/relative-inline-positioned-movement-repaint.html`
- `paint/invalidation/position/abspos-shift-image-incorrect-repaint.html`
- `paint/invalidation/position/fixed-right-in-page-scale.html`
- `paint/invalidation/position/relayout-fixed-position-after-scale.html`
- `paint/invalidation/position/positioned-list-offset-change-repaint.html`
- `paint/invalidation/position/static-to-positioned.html`
- `paint/invalidation/position/fixed-right-bottom-in-page-scale.html`
- `paint/invalidation/position/background-position-no-image.html`
- `paint/invalidation/position/fixed-position-with-text.html`
- `paint/invalidation/position/intermediate-layout-position.html`
- `paint/invalidation/position/align-content-position-change-grid.html`
- `paint/invalidation/position/layoutstate-invalid-invalidation-inline-relative-positioned.html`
- `paint/invalidation/reflection/scroll-absolute-layer-with-reflection.html`
- `paint/invalidation/reflection/reflection-redraw.html`
- `paint/invalidation/reflection/scroll-fixed-reflected-layer.html`
- `paint/invalidation/reflection/reflection-with-rotation.html`
- `paint/invalidation/reflection/scroll-fixed-layer-with-reflection.html`
- `paint/invalidation/reflection/reflection-invalidation-positioned-child.html`
- `paint/invalidation/reflection/reflection-invalidation-after-display.html`
- `paint/invalidation/reflection/reflection-resize.html`
- `paint/invalidation/repaint-overlay/layers-overlay.html`
- `paint/invalidation/repaint-overlay/layers.html`
- `paint/invalidation/scroll/repaint-composited-child-in-scrolled-container.html`
- `paint/invalidation/scroll/composited-add-resizer.html`
- `paint/invalidation/scroll/vertical-scrollbar-shrink-container-width.html`
- `paint/invalidation/scroll/non-stacking-scroller-with-abspos-descendant-indirect.html`
- `paint/invalidation/scroll/fixed-move-after-scroll.html`
- `paint/invalidation/scroll/scrollbar-invalidation-on-resize-with-border.html`
- `paint/invalidation/scroll/fixed-with-border-under-composited-absolute-scrolled.html`
- `paint/invalidation/scroll/scroll-in-transformed-layer.html`
- `paint/invalidation/scroll/fixed-scroll-viewport-scroll-hidden.html`
- `paint/invalidation/scroll/invalidate-caret-in-non-composited-scrolling-container.html`
- `paint/invalidation/scroll/scroll-fixed-layer-with-transformed-parent-layer.html`
- `paint/invalidation/scroll/vertical-scrollbar-grow-container-width.html`
- `paint/invalidation/scroll/sticky/invalidate-after-composited-scroll-with-sticky.html`
- `paint/invalidation/scroll/fixed-after-scroll.html`
- `paint/invalidation/scroll/invalidate-caret-in-composited-scrolling-container.html`
- `paint/invalidation/scroll/overflow-scroll-after-move.html`
- `paint/invalidation/scroll/scrollbar-damage-and-full-viewport-repaint.html`
- `paint/invalidation/scroll/horizontal-scrollbar-shrink-container-height.html`
- `paint/invalidation/scroll/fixed-descendant-of-transformed-scrolled.html`
- `paint/invalidation/scroll/overflow-scroll-local-background-text-color-change.html`
- `paint/invalidation/scroll/nested-fixed-iframe-scrolled.html`
- `paint/invalidation/scroll/scroll-descendant-with-cached-cliprects.html`
- `paint/invalidation/scroll/iframe-scrollbar-hover.html`
- `paint/invalidation/scroll/scroll-fixed-layer-with-no-visible-content.html`
- `paint/invalidation/scroll/iframe-gradient-background-scroll-repaint.html`
- `paint/invalidation/scroll/fixed-and-absolute-position-scrolled.html`
- `paint/invalidation/scroll/non-stacking-scroller-with-abspos-descendant.html`
- `paint/invalidation/scroll/composited-iframe-scroll-repaint.html`
- `paint/invalidation/scroll/overflow-hidden-in-overflow-hidden-scrolled.html`
- `paint/invalidation/scroll/destroy-overlay-scrollbar.html`
- `paint/invalidation/scroll/overflow-scroll-body-appear.html`
- `paint/invalidation/scroll/overflow-scroll-in-overflow-scroll-scrolled.html`
- `paint/invalidation/scroll/scrolled-iframe-scrollbar-change.html`
- `paint/invalidation/scroll/fixed-scroll-simple.html`
- `paint/invalidation/scroll/scroll-in-clipped-layer.html`
- `paint/invalidation/scroll/destroy-scrollbar.html`
- `paint/invalidation/scroll/horizontal-scrollbar-grow-container-height.html`
- `paint/invalidation/scroll/fixed-child-move-after-scroll.html`
- `paint/invalidation/scroll/repaint-during-scroll-with-zoom.html`
- `paint/invalidation/scroll/overflow-auto-in-overflow-auto-scrolled.html`
- `paint/invalidation/scroll/outline-change-in-scrollers.html`
- `paint/invalidation/scroll/fixed-move-after-keyboard-scroll.html`
- `paint/invalidation/scroll/hover-create-scrollbar-part.html`
- `paint/invalidation/scroll/nested-iframe-scroll-outer.html`
- `paint/invalidation/scroll/fixed-under-composited-fixed-scrolled.html`
- `paint/invalidation/scroll/scrollbar-parts.html`
- `paint/invalidation/scroll/outline-change-scrollable.html`
- `paint/invalidation/scroll/repaint-during-scroll.html`
- `paint/invalidation/scroll/invalidate-after-composited-scroll-of-window.html`
- `paint/invalidation/scroll/invalidate-after-composited-scroll.html`
- `paint/invalidation/scroll/fixed-child-of-fixed-move-after-scroll.html`
- `paint/invalidation/scroll/document-flipped-blocks-writing-mode-scroll.html`
- `paint/invalidation/scroll/relative-position-under-composited-scroll.html`
- `paint/invalidation/scroll/fixed-child-of-transformed-scrolled.html`
- `paint/invalidation/scroll/scroll-with-transformed-parent-layer.html`
- `paint/invalidation/scroll/iframe-scroll-repaint.html`
- `paint/invalidation/scroll/scrollbar-ancestor-clip-change.html`
- `paint/invalidation/scroll/flipped-blocks-writing-mode-scroll.html`
- `paint/invalidation/scroll/inline-style-change-in-scrolled-view.html`
- `paint/invalidation/scroll/destroy-composited-scrollbar.html`
- `paint/invalidation/scroll/layout-state-scrolloffset.html`
- `paint/invalidation/scroll/overflow-hidden-yet-scrolled.html`
- `paint/invalidation/scroll/scrollbar-invalidation-on-resize.html`
- `paint/invalidation/scroll/overflow-hidden-yet-scrolled-with-custom-scrollbar.html`
- `paint/invalidation/scroll/fixed-under-composited-absolute-scrolled.html`
- `paint/invalidation/scroll/layout-state-scrolloffset3.html`
- `paint/invalidation/scroll/line-in-scrolled-clipped-block.html`
- `paint/invalidation/scroll/multi-subsequence-scrolled.html`
- `paint/invalidation/scroll/fixed-child-of-transformed-move-after-scroll.html`
- `paint/invalidation/scroll/scroll-stacking-context-backface-visiblity-leaves-traces.html`
- `paint/invalidation/scroll/layout-state-scrolloffset2.html`
- `paint/invalidation/scroll/scroll-in-fixed-layer.html`
- `paint/invalidation/scroll/nested-iframe-scroll-inner.html`
- `paint/invalidation/scroll/hover-destroy-scrollbar-part.html`
- `paint/invalidation/scroll/caret-with-composited-scroll.html`
- `paint/invalidation/scroll/overflow-scroll-composited-non-stacking-child.html`
- `paint/invalidation/selection/invalidation-rect-includes-newline-for-rtl.html`
- `paint/invalidation/selection/invalidation-rect-includes-newline-for-vertical-rl.html`
- `paint/invalidation/selection/invalidation-rect-includes-newline-for-vertical-lr.html`
- `paint/invalidation/selection/text-selection-rect-in-overflow-2.html`
- `paint/invalidation/selection/invalidation-rect-includes-newline.html`
- `paint/invalidation/selection/block-selection-gap-stale-cache-2.html`
- `paint/invalidation/selection/selection-after-delete.html`
- `paint/invalidation/selection/selection-in-non-composited-scrolling-container.html`
- `paint/invalidation/selection/multiple-body-remove-selection-crash.html`
- `paint/invalidation/selection/selection-repaint.html`
- `paint/invalidation/selection/japanese-rl-selection-repaint.html`
- `paint/invalidation/selection/selection-partial-invalidation-between-blocks.html`
- `paint/invalidation/selection/selection-rl.html`
- `paint/invalidation/selection/repaint-rect-for-vertical-writing-mode-with-positioned-root.html`
- `paint/invalidation/selection/selection-in-composited-scrolling-container.html`
- `paint/invalidation/selection/selection-clear-after-move.html`
- `paint/invalidation/selection/selection-after-remove.html`
- `paint/invalidation/selection/invalidation-rect-with-br-includes-newline.html`
- `paint/invalidation/selection/selection-clear.html`
- `paint/invalidation/selection/block-selection-gap-stale-cache.html`
- `paint/invalidation/selection/selection-and-text-repaint.html`
- `paint/invalidation/selection/selection-within-composited-scroller.html`
- `paint/invalidation/selection/selection-change-in-iframe-with-relative-parent.html`
- `paint/invalidation/table/animated-row-background.html`
- `paint/invalidation/table/cached-change-colgroup-border-color.html`
- `paint/invalidation/table/fixed-table-overflow.html`
- `paint/invalidation/table/add-table-overpaint.html`
- `paint/invalidation/table/collapsed-border-current-color.html`
- `paint/invalidation/table/replace-col.html`
- `paint/invalidation/table/cached-change-col-border-color.html`
- `paint/invalidation/table/block-selection-gap-in-table-cell.html`
- `paint/invalidation/table/cached-change-cell-border-width.html`
- `paint/invalidation/table/table-two-pass-layout-overpaint.html`
- `paint/invalidation/table/resize-table-repaint-percent-size-cell.html`
- `paint/invalidation/table/resize-table-repaint-vertical-align-cell.html`
- `paint/invalidation/table/collapsed-border-cell-change-width-composited-cell.html`
- `paint/invalidation/table/display-table-row-crash.html`
- `paint/invalidation/table/composited-table-cell-container-background.html`
- `paint/invalidation/table/table-cell-become-visible-using-row-background.html`
- `paint/invalidation/table/table-overflow-hidden-in-overflow-hidden-scrolled.html`
- `paint/invalidation/table/cached-change-colgroup-border-width.html`
- `paint/invalidation/table/table-section-visual-overflow.html`
- `paint/invalidation/table/fixed-table-overflow-zindex.html`
- `paint/invalidation/table/table-cell-collapsed-border.html`
- `paint/invalidation/table/cached-change-table-border-width.html`
- `paint/invalidation/table/invalidate-cell-in-row-with-offset.html`
- `paint/invalidation/table/cached-change-cell-sl-border-color.html`
- `paint/invalidation/table/collapsed-border-cell-resize.html`
- `paint/invalidation/table/cached-change-tbody-border-width.html`
- `paint/invalidation/table/table-outer-border.html`
- `paint/invalidation/table/collapsed-border-cell-visibility.html`
- `paint/invalidation/table/table-writing-modes-v.html`
- `paint/invalidation/table/collapsed-border-change-rowspan.html`
- `paint/invalidation/table/border-collapse-change-separate-to-collapse.html`
- `paint/invalidation/table/table-cell-vertical-overflow.html`
- `paint/invalidation/table/table-extra-bottom-grow.html`
- `paint/invalidation/table/cached-cell-append.html`
- `paint/invalidation/table/row-change-background-rowspan-cell.html`
- `paint/invalidation/table/resize-table-row-repaint.html`
- `paint/invalidation/table/cached-change-table-border-color.html`
- `paint/invalidation/table/table-cell-move.html`
- `paint/invalidation/table/cached-cell-remove.html`
- `paint/invalidation/table/cached-change-col-border-width.html`
- `paint/invalidation/table/composited-cell-collapsed-border-add-anonymous.html`
- `paint/invalidation/table/invisible-tr-visible-td.html`
- `paint/invalidation/table/table-collapsed-border.html`
- `paint/invalidation/table/table-overflow-scroll-in-overflow-scroll-scrolled.html`
- `paint/invalidation/table/container-backgrounds-on-cell-resize.html`
- `paint/invalidation/table/table-cell-overflow.html`
- `paint/invalidation/table/dynamic-table-vertical-alignment-change.html`
- `paint/invalidation/table/caret-contenteditable-content-after.html`
- `paint/invalidation/table/table-col-background-offset.html`
- `paint/invalidation/table/invisible-tbody-visible-td.html`
- `paint/invalidation/table/table-with-padding-row-invalidation.html`
- `paint/invalidation/table/cached-change-tbody-border-color.html`
- `paint/invalidation/table/table-row.html`
- `paint/invalidation/table/border-collapse-change-collapse-to-separate.html`
- `paint/invalidation/table/cached-69296.html`
- `paint/invalidation/table/cached-change-row-border-color.html`
- `paint/invalidation/table/table-overflow-auto-in-overflow-auto-scrolled.html`
- `paint/invalidation/table/table-section-repaint.html`
- `paint/invalidation/table/collapsed-border-cell-change-width-composited-row.html`
- `paint/invalidation/table/table-hover-on-link.html`
- `paint/invalidation/table/invisible-col-visible-td.html`
- `paint/invalidation/table/table-row-bg-change.html`
- `paint/invalidation/table/table-shrink-row-repaint.html`
- `paint/invalidation/table/input-overflow-in-table.html`
- `paint/invalidation/table/scroll-relative-table-inside-table-cell.html`
- `paint/invalidation/table/repaint-table-row-in-composited-document.html`
- `paint/invalidation/table/composited-table-row.html`
- `paint/invalidation/table/cached-change-row-border-width.html`
- `paint/invalidation/table/table-writing-modes-h.html`
- `paint/invalidation/table/table-section-overflow.html`
- `paint/invalidation/table/table-col-background.html`
- `paint/invalidation/table/scroll-inside-table-cell.html`
- `paint/invalidation/table/collapsed-border-cell-change-width-composited-section.html`
- `paint/invalidation/table/collapsed-border-cell-change-width.html`
- `paint/invalidation/table/fixed-table-cell.html`
- `paint/invalidation/table/cached-change-cell-border-color.html`
- `paint/invalidation/transform/caret-with-transformation.html`
- `paint/invalidation/transform/scale-zero-to-non-zero.html`
- `paint/invalidation/transform/percentage-transform-paint-offset.html`
- `paint/invalidation/transform/transform-layout-repaint.html`
- `paint/invalidation/transform/subpixel-offset-scaled-transform.html`
- `paint/invalidation/transform/transform-repaint-descendants.html`
- `paint/invalidation/transform/transform-translate.html`
- `paint/invalidation/transform/change-transform.html`
- `paint/invalidation/transform/add-transform-repaint-descendants.html`
- `paint/invalidation/transform/resize-skewed.html`
- `paint/invalidation/transform/invalidation-with-scale-transform.html`
- `paint/invalidation/transform/subtree-layoutstate-transform.html`
- `paint/invalidation/transform/transform-inline-layered-child.html`
- `paint/invalidation/transform/transform-disable-layoutstate.html`
- `paint/invalidation/transform/rotated-subpixel.html`
- `paint/invalidation/transform/transform-replaced-shadows.html`
- `paint/invalidation/transform/transform-rotate-and-remove.html`
- `paint/invalidation/window-resize/window-resize-centered-inline-under-fixed-pos.html`
- `paint/invalidation/window-resize/window-resize-viewport-percent.html`
- `paint/invalidation/window-resize/window-resize-background-image-non-fixed.html`
- `paint/invalidation/window-resize/window-resize-positioned-bottom.html`
- `paint/invalidation/window-resize/window-resize-background-image-fixed-scrolling-contents.html`
- `paint/invalidation/window-resize/window-resize-percent-html.html`
- `paint/invalidation/window-resize/window-resize-positioned-percent-top.html`
- `paint/invalidation/window-resize/window-resize-background-image-fixed-centered-composited.html`
- `paint/invalidation/window-resize/window-resize-vertical-writing-mode.html`
- `paint/invalidation/window-resize/window-resize-child-background-image-fixed-centered.html`
- `paint/invalidation/window-resize/window-resize-background-image-fixed-generated.html`
- `paint/invalidation/window-resize/window-resize-background-image-fixed-centered.html`
- `paint/invalidation/window-resize/window-resize-frameset.html`
- `paint/invalidation/window-resize/window-resize-percent-width-height.html`
- `paint/invalidation/window-resize/window-resize-child-background-image-fixed-tiled.html`
- `paint/invalidation/window-resize/window-resize-media-query.html`
- `paint/invalidation/window-resize/window-resize-no-layout-change1.html`
- `paint/invalidation/window-resize/window-resize-no-layout-change2.html`
- `fast/css/getComputedStyle/getComputedStyle-with-pseudo-element-without-renderer.html`
- `fast/css/getComputedStyle/getComputedStyle-with-pseudo-element.html`
- `fast/css/getComputedStyle/computed-style-redistribution.html`
- `fast/css/getComputedStyle/computed-style-percentage-top-with-position-inline.html`
- `fast/css/getComputedStyle/getComputedStyle-background-position.html`
- `fast/css/getComputedStyle/getComputedStyle-border-spacing.html`
- `fast/css/getComputedStyle/getComputedStyle-outline-offset.html`
- `fast/css/getComputedStyle/computed-style-font.html`
- `fast/css/getComputedStyle/computed-style-with-zoom.html`
- `fast/css/getComputedStyle/getComputedStyle-list-style-shorthand.html`
- `fast/css/getComputedStyle/computed-style-properties.html`
- `fast/css/getComputedStyle/getComputedStyle-border-box.html`
- `fast/css/getComputedStyle/getComputedStyle-use-computedFontSize-lineHeight.html`
- `fast/css/getComputedStyle/getComputedStyle-zIndex-non-auto.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-background-position-calc.html`
- `fast/css/getComputedStyle/getComputedStyle-first-letter-first-line-hover.html`
- `fast/css/getComputedStyle/computed-style-mask-box-image.html`
- `fast/css/getComputedStyle/getComputedStyle-text-decoration.html`
- `fast/css/getComputedStyle/computed-style-display-none.html`
- `fast/css/getComputedStyle/getComputedStyle-absolute-child-with-percent-left-inside-relative-parent.html`
- `fast/css/getComputedStyle/counter-reset-with-initial.html`
- `fast/css/getComputedStyle/getComputedStyle-length-unit.html`
- `fast/css/getComputedStyle/getComputedStyle-border-image.html`
- `fast/css/getComputedStyle/getComputedStyle-background-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-auto.html`
- `fast/css/getComputedStyle/getComputedStyle-borderRadius.html`
- `fast/css/getComputedStyle/zoom-on-display-none.html`
- `fast/css/getComputedStyle/counter-reset-with-none.html`
- `fast/css/getComputedStyle/getComputedStyle-borderRadius-2.html`
- `fast/css/getComputedStyle/getComputedStyle-border-width.html`
- `fast/css/getComputedStyle/getComputedStyle-zoom-and-background-size.html`
- `fast/css/getComputedStyle/computed-style-clip.html`
- `fast/css/getComputedStyle/getComputedStyle-relayout.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-percentage.html`
- `fast/css/getComputedStyle/getComputedStyle-backgroundColor-serialization.html`
- `fast/css/getComputedStyle/pending-stylesheet.html`
- `fast/css/getComputedStyle/getComputedStyle-border-style-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-outline-shorthand.html`
- `fast/css/getComputedStyle/invalid-url-double-recalc-serialization.html`
- `fast/css/getComputedStyle/getComputedStyle-border-color-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-transform.html`
- `fast/css/getComputedStyle/computed-style-select-overflow.html`
- `fast/css/getComputedStyle/computed-style-font-family-monospace.html`
- `fast/css/getComputedStyle/getComputedStyle-border-image-slice.html`
- `fast/css/getComputedStyle/computed-style-font-family.html`
- `fast/css/getComputedStyle/computed-style-transform-value.html`
- `fast/css/getComputedStyle/computed-style-border-image.html`
- `fast/css/getComputedStyle/getComputedStyle-height.html`
- `fast/css/getComputedStyle/computed-style-recalc.html`
- `fast/css/getComputedStyle/font-family-fallback-reset.html`
- `fast/css/getComputedStyle/getComputedStyle-all.html`
- `fast/css/getComputedStyle/computed-style-negative-top.html`
- `fast/css/getComputedStyle/computed-style-grid-layout.html`
- `fast/css/getComputedStyle/getComputedStyle-z-index-inherit.html`
- `fast/css/getComputedStyle/computed-style-page-break-inside.html`
- `fast/css/getComputedStyle/computed-style-percentage-top-with-position.html`
- `fast/css/getComputedStyle/computed-style-non-element-parameter.html`
- `fast/css/getComputedStyle/getComputedStyle-text-overflow.html`
- `fast/css/getComputedStyle/getComputedStyle-padding-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-resolved-values.html`
- `fast/css/getComputedStyle/getComputedStyle-overscrollBehavior-serialization.html`
- `fast/css/getComputedStyle/getComputedStyle-column-rule.html`
- `fast/css/getComputedStyle/computed-style-cursor.html`
- `fast/css/getComputedStyle/getComputedStyle-border-radius-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-webkit-columns-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-with-before-element.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-length.html`
- `fast/css/getComputedStyle/getComputedStyle-background-size.html`
- `fast/css/getComputedStyle/getComputedStyle-backgroundImage.html`
- `fast/css/getComputedStyle/computed-style-cross-fade.html`
- `fast/css/getComputedStyle/getComputedStyle-exceptions.html`
- `fast/css/getComputedStyle/computed-style-empty-font-family.html`
- `fast/css/getComputedStyle/getComputedStyle-border-shorthand.html`
- `fast/css/getComputedStyle/counterIncrement-without-counter.html`

</details>

### Regressions: Not passed

2268 tests ran as expected, 124 didn't: 105 of them also fail without the feature. Unsteady: external/wpt/css/css-pseudo/marker-text-combine-upright-dynamic.html.

Ran 2026-12-30 05:56 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

2472 tests: 2103 passed, 80 skipped, 18 unexpected pass, 165 expected failures, 105 known failures, 1 unsteady.

#### Didn't pass or didn't run

- `external/wpt/css/css-pseudo/marker-text-combine-upright-dynamic.html`: **unsteady** (FAIL PASS). Failed, then passed when run again (FAIL PASS). Not yet compared with the feature off.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000041EC02108190 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/css/getComputedStyle/computed-style-without-renderer-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This test documents all computed styles on a display: none &lt;span&gt;.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  -webkit-border-horizontal-spacing: 0px
  -webkit-border-image: none
  -webkit-border-vertical-spacing: 0px
  -webkit-box-align: stretch
  -webkit-box-decoration-break: slice
  -webkit-box-direction: normal
  -webkit-box-flex: 0
  -webkit-box-ordinal-group: 1
  -webkit-box-orient: horizontal
  -webkit-box-pack: start
  -webkit-box-reflect: none
  -webkit-font-smoothing: auto
  -webkit-line-break: auto</pre>

  </details>
- `paint/invalidation/svg/use-detach.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006CDC02103CA0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/exs-display-none.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006CDC0210B880 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/filter-width-update.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006CDC0210EF00 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002CFC02112FD8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-002.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002CFC0210B398 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-013b.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002CFC021076E0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-011b.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [47220:29188:1229/202639.134:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:17] ..\..\third_party\skia\src\ports\SkTypeface_win_dw.cpp(325) : error 0x80004002: 
  [47220:29188:1229/202639.135:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:34] No such interface supported
  There are 1 documents currently alive:
  - Document 00002CFC021129A8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/text-selection-text-05-t.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006CDC0211BFA8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/modify-text-node-in-tspan.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006CDC02103950 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/absolute-sized-content-with-resources.xhtml`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006CDC0210F810 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/embedded-svg-size-changes.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006CDC02106B80 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-020a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000078D40210F320 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-property-002.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000078D4021036C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003f.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000078D40210EE58 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/hit-test-with-br.xhtml`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000DAC021053C0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/window.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000DAC02111000 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/remove-text-node-from-tspan.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000DAC0210F128 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/zoom-coords-viewattr-01-b.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000DAC0210B300 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/compositing/composited-document-element.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001B240210E990 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/compositing/become-overlay-composited-layer.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001B2402112758 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/compositing/text-match-highlight.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001B240210BC08 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/canvas-resize-no-full-invalidation.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000259C02103560 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/line-flow-with-floats-6.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000259C0210CD58 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/ems-display-none.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006CDC02107168 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/append-text-node-to-tspan.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006CDC0210B440 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/remove-tspan-from-text.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006CDC0210B0C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003e.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002CFC02103758 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/text-selection.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Selection ending in ::before
    assert_equals: toString expected &quot;hello&quot; but got &quot;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `fast/css/getComputedStyle/computed-style-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This test documents all computed styles on a &lt;div&gt; element.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  -webkit-border-horizontal-spacing: 0px
  -webkit-border-image: none
  -webkit-border-vertical-spacing: 0px
  -webkit-box-align: stretch
  -webkit-box-decoration-break: slice
  -webkit-box-direction: normal
  -webkit-box-flex: 0
  -webkit-box-ordinal-group: 1
  -webkit-box-orient: horizontal
  -webkit-box-pack: start
  -webkit-box-reflect: none
  -webkit-font-smoothing: auto
  -webkit-line-break: auto</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-018a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [43312:37840:1229/202839.728:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:17] ..\..\third_party\skia\src\ports\SkTypeface_win_dw.cpp(325) : error 0x80004002: 
  [43312:37840:1229/202839.728:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:34] No such interface supported
  There are 1 documents currently alive:
  - Document 000026740210CD00 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-019.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C021076E0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-011.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C02112C50 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003d.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C02113D90 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-015b.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C0210F5A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-003a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C02107848 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-019a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C02112888 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-013a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C0210F290 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-018.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C0210B548 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/line-flow-with-floats-4.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000259C02105578 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-015a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000678402103758 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003b.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000678402103758 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-020.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000067840210F1B8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003g.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [37792:8260:1229/202731.027:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:17] ..\..\third_party\skia\src\ports\SkTypeface_win_dw.cpp(325) : error 0x80004002: 
  [37792:8260:1229/202731.029:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:34] No such interface supported
  There are 1 documents currently alive:
  - Document 0000678402103758 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-013.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002CFC02113400 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003c.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002CFC02107728 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/foreignObject-crash-on-hover.xml`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005D5402107370 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/text-rescale.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005D540210BBB0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/nested-embedded-svg-size-changes.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005D540210C5F0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002CFC0210B398 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-015.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002CFC02107770 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/svg/js-update-stop-linked-gradient.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005D5402107490 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-003.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000678402107848 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/forms/button-reset-focus-by-mouse-then-keydown.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000022A4021127A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-011a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002CFC021074E8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/forms/checkbox-focus-by-mouse-then-keydown.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000022A40210AEB8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/no-caret-repaint-in-non-content-editable-element.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001DE40210AE78 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/composited-table-background-composited-row.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004B4C0210BD50 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/composited-table-background-composited-row-initial-empty.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004B4C0210FD68 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/composited-table-background-colgroup.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004B4C02113E10 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/composited-table-background-section-composited-row-initial-empty.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004B4C02107920 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/composited-table-background-colgroup-initial-empty.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004B4C02113188 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/composited-table-background-section-initial-empty.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004B4C021080F0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/line-flow-with-floats-9.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003E3C0210CEA0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/line-flow-with-floats-10.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003C0C02114B70 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/line-flow-with-floats-5.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003C0C02105578 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/composited-table-background-col-span.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004B4C02103B48 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/composited-table-background-col.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004B4C021076E0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/composited-table-background.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004B4C02103A28 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/text-shadow-horizontal.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003C0C0210B1D8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/line-flow-with-floats-8.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003C0C02110D40 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/line-flow-with-floats-2.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003C0C021144A0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/forms/submit-focus-by-mouse-then-keydown.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000022A4021072D8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/subtree-root-skipped.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003C0C0210B1D8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/text-match-document-change.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003C0C02116160 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/line-flow-with-floats-7.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003C0C02116120 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/iframe-display-block-to-display-none.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003C0C02105228 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/list-marker.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003C0C021079E8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/line-flow-with-floats-1.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003C0C02108FA8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/single-line-cells-repeating-thead-break-inside-on-thead-only.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001DE4021147E8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/composited-table-background-initial-empty.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001DE4021079B0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/line-flow-with-floats-3.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003C0C021091A0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/composited-table-background-section.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001DE402103AB8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/forms/range-focus-by-mouse-then-keydown.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000022A4021126E0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/forms/radio-focus-by-mouse-then-keydown.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000022A402112D58 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/iframe-display-none-to-display-block.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003E3C021124F8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/layer-outline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003B8C021078C8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/inline-outline-repaint.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003B8C0210B7D0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/layer-outline-horizontal.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003B8C02103BC8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/overflow/inline-block-overflow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000BD402112608 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/composited-table-background-col-initial-empty.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001DE40210F8F8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/delete-into-nested-block.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003C0C02107550 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/scroll/overflow-scroll-delete.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000159C021077A8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/scroll/caret-invalidation-in-overflow-scroll.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000159C021035C8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/scroll/resize-scrollable-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000159C0210C958 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/scroll/overflow-move-after-scroll.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  {
    &quot;layers&quot;: [
      {
        &quot;name&quot;: &quot;Scrolling background of LayoutView #document&quot;,
        &quot;bounds&quot;: [800, 600],
        &quot;contentsOpaque&quot;: true,
        &quot;backgroundColor&quot;: &quot;#FFFFFF&quot;
      },
      {
        &quot;name&quot;: &quot;LayoutBlockFlow (positioned, relayout-boundary) DIV id=&#39;scroller&#39; class=&#39;scroller&#39;&quot;,
        &quot;bounds&quot;: [700, 400],
        &quot;drawsContent&quot;: false,
        &quot;transform&quot;: 1
      },
      {</pre>

  </details>
- `paint/invalidation/overflow/flexible-box-overflow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000BD40210A610 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/selection/text-selection-rect-in-overflow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000313C02110F90 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/scroll/resize-scrollable-div.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000159C02103518 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/selection/japanese-rl-selection-clear.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  {
    &quot;layers&quot;: [
      {
        &quot;name&quot;: &quot;Scrolling background of LayoutView #document&quot;,
        &quot;bounds&quot;: [800, 600],
        &quot;contentsOpaque&quot;: true,
        &quot;backgroundColor&quot;: &quot;#FFFFFF&quot;,
        &quot;invalidations&quot;: [
          [334, 123, 439, 399],
          [393, 123, 384, 404]
        ]
      }
    ]
  }</pre>

  </details>
- `paint/invalidation/table/composited-table-background-section-composited-row.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001DE40210F098 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/table/composited-table-background-col-span-initial-empty.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001DE402107728 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/invalidation-after-opacity-change-subtree.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003C0C02112AC8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/selection/selected-replaced.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000313C0210D098 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/text-shadow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003C0C02103B38 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-002.html?class=central`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-003.html?class=mathematical`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-003.html?class=central`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-002.html?class=central`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-002.html?class=text-top`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-003.html?class=middle`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-pseudo/spelling-error-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000442402103710 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-002.html?class=middle`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-button-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003DB4021134A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-002.html?class=hanging`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-003.html?class=mathematical`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-nested-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000673C02105540 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-inline-box-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000673C0210D258 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-002.html?class=text-bottom`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/atomic-inline-intrinsic-size-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] An inline-block next to text (inlineBlock, min-content)
    assert_equals: expected 40 but got 20
  [FAIL] An inline-block next to text (inlineBlock, max-content)
    assert_equals: expected 110 but got 51
  [FAIL] An inline-flex box next to text (inlineFlex, min-content)
    assert_equals: expected 70 but got 35
  [FAIL] An inline-flex box next to text (inlineFlex, max-content)
    assert_equals: expected 130 but got 61
  [FAIL] An inline-block with min-width and max-width (inlineBlockWithMinAndMaxWidth, max-content)
    assert_equals: expected 105 but got 73
  [FAIL] An inline-block with width: min-content (inlineBlockWithMinContentWidth, min-content)
    assert_equals: expected 40 but got 20
  [FAIL] An inline-block with width: min-content (inlineBlockWithMinContentWidth, max-content)
    assert_equals: expected 80 but got 38</pre>

  </details>
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-002.html?class=middle`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-atomic-inline-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003DB4021039E0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-003.html?class=baseline`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-002.html?class=text-bottom`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-003.html?class=hanging`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-002.html?class=hanging`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-003.html?class=hanging`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-003.html?class=alphabetic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-003.html?class=text-top`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-nested-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003DB40210B590 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-003.html?class=text-bottom`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-003.html?class=ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-inline-box-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003DB402103950 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-002.html?class=mathematical`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-inline-box-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003DB4021133A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-002.html?class=ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-002.html?class=alphabetic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-002.html?class=baseline`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-002.html?class=baseline`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-003.html?class=text-bottom`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-003.html?class=ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-002.html?class=ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-003.html?class=baseline`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-002.html?class=alphabetic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-003.html?class=text-top`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-line-clamp-004.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000049940210F3F0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-inline-box-dynamic-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000673C0210F368 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-002.html?class=vrl,ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=vlr,ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-002.html?class=ideographic-ink`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=vrl,ideographic-ink`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=ideographic-ink`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=vrl,ideographic-ink`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=vlr,ideographic-ink`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=vrl,ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=vrl,ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=ideographic-ink`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=vrl,ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-pseudo/active-selection-043.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000044240210AFA8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-014.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000022D40210FCF8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-002.html?class=vlr,ideographic-ink`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=vlr,ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-007.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000097C021081D8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/scroll/fixed-img-src-change-after-scroll.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  {
    &quot;layers&quot;: [
      {
        &quot;name&quot;: &quot;Scrolling background of LayoutView #document&quot;,
        &quot;bounds&quot;: [785, 2016],
        &quot;contentsOpaque&quot;: true,
        &quot;backgroundColor&quot;: &quot;#FFFFFF&quot;,
        &quot;transform&quot;: 1
      },
      {
        &quot;name&quot;: &quot;LayoutImage (positioned, block, relayout-boundary) IMG id=&#39;img&#39;&quot;,
        &quot;bounds&quot;: [100, 100],
        &quot;transform&quot;: 2
      },
      {</pre>

  </details>
- `paint/invalidation/outline/inline-focus.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  {
    &quot;layers&quot;: [
      {
        &quot;name&quot;: &quot;Scrolling background of LayoutView #document&quot;,
        &quot;bounds&quot;: [800, 600],
        &quot;contentsOpaque&quot;: true,
        &quot;backgroundColor&quot;: &quot;#FFFFFF&quot;,
        &quot;invalidations&quot;: [
          [583, 0, 217, 235]
        ]
      }
    ]
  }</pre>

  </details>
- `paint/invalidation/filters/filter-repaint-on-accelerated-layer.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS TIMEOUT CRASH FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  {
    &quot;layers&quot;: [
      {
        &quot;name&quot;: &quot;Scrolling background of LayoutView #document&quot;,
        &quot;bounds&quot;: [800, 600],
        &quot;contentsOpaque&quot;: true,
        &quot;backgroundColor&quot;: &quot;#FFFFFF&quot;
      },
      {
        &quot;name&quot;: &quot;LayoutBlockFlow DIV class=&#39;blur&#39;&quot;,
        &quot;position&quot;: [8, 8],
        &quot;bounds&quot;: [200, 200]
      },
      {
        &quot;name&quot;: &quot;LayoutBlockFlow DIV id=&#39;resize&#39; class=&#39;accelerated&#39;&quot;,</pre>

  </details>
- `paint/invalidation/filters/filter-repaint-accelerated-child-with-filter-child.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS TIMEOUT CRASH FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  {
    &quot;layers&quot;: [
      {
        &quot;name&quot;: &quot;Scrolling background of LayoutView #document&quot;,
        &quot;bounds&quot;: [800, 600],
        &quot;contentsOpaque&quot;: true,
        &quot;backgroundColor&quot;: &quot;#FFFFFF&quot;
      },
      {
        &quot;name&quot;: &quot;LayoutBlockFlow DIV class=&#39;blur&#39;&quot;,
        &quot;position&quot;: [8, 8],
        &quot;bounds&quot;: [200, 200]
      },
      {
        &quot;name&quot;: &quot;LayoutBlockFlow DIV class=&#39;accelerated&#39;&quot;,</pre>

  </details>
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=vrl,ideographic-ink`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-002.html?class=text-top`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=vlr,ideographic-ink`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-002.html?class=vlr,ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-003.html?class=central`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-003.html?class=alphabetic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-002.html?class=mathematical`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/baseline-shift/baseline-shift-bottom-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000529C02105540 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/baseline-shift/baseline-shift-top-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000529C0210D0F0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/baseline-shift/baseline-shift-bottom.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000529C02107770 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/baseline-shift/baseline-shift-length-percentage.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000529C0210F320 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/baseline-shift/baseline-shift-top.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000529C02103830 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/baseline-shift/baseline-shift-center-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000529C0210F3F8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/baseline-shift/baseline-shift-center.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000529C02103830 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/baseline-shift/baseline-shift-length-percentage-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000529C0210B428 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/initial-letter/initial-letter-float-001-vrl.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004B8C02107890 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/initial-letter/initial-letter-float-001-vlr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001A1C0210B818 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-fieldset-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000049940210EE58 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=vlr,ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=vlr,ideographic-ink`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-002.html?class=ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=ideographic-ink`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=ideographic`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000066440210ED38 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-initial-letter-start-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000664402107218 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/selection-overlay-and-grammar-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000358402103A70 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/grammar-error-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000041EC02103710 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-027.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000358402107650 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-001a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000067840210FD88 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-003b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C02113650 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-017a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C0210B3E0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-upright-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C021132A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-003a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C0210B230 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004c.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C02107768 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-008.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C02103908 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C02113BA0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-open-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000067840210A148 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-017.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C02112E70 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-padding.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C02103758 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C02114418 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C02107650 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C0210B548 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-dotted-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C0210F200 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004f.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C0210EAB0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004g.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C0210B230 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-003d.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C0210AF18 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-014a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C02113218 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-under-right-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000678402113408 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004e.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000067840210F638 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-thickness-vertical-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000678402107BA8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-shadow/svg-stroke.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000028440210AA98 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-over-right-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000078D40210BAE0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-filled-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002CFC0210EF00 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-014.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002CFC02107650 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-thickness-length-rounding-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002CFC02104AC0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-004.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002CFC021036C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-017b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002CFC0210B308 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002CFC02112F48 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-003c.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002CFC0210F200 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-dotted-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002CFC0210B668 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-005a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002CFC021036C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/grammar-spelling-errors-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000035840210EDC8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-012c.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002CFC02113298 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-property-003a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002CFC0210F128 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-over-left-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000678402105B20 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-004.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006784021076E0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-004a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000067840210EF78 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004d.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000678402112C30 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-inset-marked-text-gap.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000067840210EF30 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-string-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C021132E8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-punctuation-3.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C02108BF0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-over-right-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002CFC02113CC0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-color.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C021040A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-track-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000028440210AF30 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-track-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000284402112778 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-track-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000284402107258 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-fill-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000028440210EAA0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-thumb-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002844021036E8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-digraph.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000041EC02105D68 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/svg-text-selection-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000041EC021076E0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-fill-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002844021036E8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/selection-overlay-and-spelling-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000041EC021077B0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-line-opacity-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003D6C0210B5D8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-057.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003D6C02103950 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003D6C02107608 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-063.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000035840210F0E0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-digraph-dynamic.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000358402103CB0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-digraph-document-lang-dynamic.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000358402103950 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/first-letter-c0.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [5492:21664:1229/202816.956:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:17] ..\..\third_party\skia\src\ports\SkTypeface_win_dw.cpp(325) : error 0x80004002: 
  [5492:21664:1229/202816.956:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:34] No such interface supported
  There are 1 documents currently alive:
  - Document 000035840210B2C0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/active-selection-045.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003D6C0210EF30 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/slider/slider-fill-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000028440210F070 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-pseudo/grammar-spelling-errors-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000041EC0210EFC0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-001b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C0210CB38 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-014b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C02107650 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-001z.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C02103898 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-upright-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C02107698 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-underline-position-auto-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C0210F368 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-shape-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C02109070 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-under-left-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C0210BA50 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-over-left-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C0210C860 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-005.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000633C021036C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-004d.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-002.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-016.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-ruby-001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-position-under-right-001.xht`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-007.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-002a.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-021.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-004b.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-002b.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-004c.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-position-under-left-001.xht`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-004a.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-012.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-color-001.xht`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-punctuation-2.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-initial-letter-start-001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-010.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-decoration-line-041-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-049-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-085-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-082-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-085-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-048-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-offset-nesting-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-044-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-096a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-041-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-048-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-044-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-091-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-090a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-040-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-092-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-096-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-091a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-073-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-040a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-097a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-048a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-092a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-090a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-040-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-097-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-075-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-048a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-045-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-097a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-046a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-090-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-040a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-095a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-097-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `paint/invalidation/compositing/subpixel-offset-scaled-transform-composited.html`: **skipped**. Chromium's NeverFixTests skips it: direct compositing reason (for performance). Only applies to SPv1. (`paint/invalidation/compositing/subpixel-offset-scaled-transform-composited.html [ Skip ]`)
- `external/wpt/css/css-text-decor/text-underline-position-021-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-049-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-020-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-046a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-inline/baseline-source/baseline-source-first-textarea-002.tentative.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-inline/baseline-source/baseline-source-last-textarea-002.tentative.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `paint/invalidation/svg/invalid-clip-path-crash.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-pseudo/events-on-view-transition-pseudos.tentative.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-text-decor/text-decoration-095a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/active-selection-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/active-selection-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/active-selection-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/CSSPseudoElement-view-transitions.tentative.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-pseudo/spelling-error-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/CSSPseudoElement-view-transitions-scoped.tentative.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-pseudo/grammar-error-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/spelling-error-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-pseudo/grammar-error-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-thickness-nesting-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-090-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-095-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-022-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-091a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-092-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-076-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-091-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-045-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-074-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-071-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-014.xht`: **skipped**. Chromium's NeverFixTests skips it (`external/wpt/css/css-text-decor/text-decoration-line-014.xht [ Skip ]`)
- `external/wpt/css/css-text-decor/text-decoration-096-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-096a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-019-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-072-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-082-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-092a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>2103 passed</summary>

- `external/wpt/css/css-text-decor/text-underline-position-vertical-ja.html`
- `external/wpt/css/css-text-decor/animations/text-decoration-thickness-interpolation.html`
- `external/wpt/css/css-text-decor/animations/text-underline-offset-interpolation.html`
- `external/wpt/css/css-text-decor/animations/discrete-no-interpolation.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-length-rounding-min-val.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-underline-001.html`
- `external/wpt/css/css-text-decor/decorating-box/text-decoration-decorating-box-thickness-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-001.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-line-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-spaces-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-underline-position-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-style-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-inset-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-style-computed-vertical-lr.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-color-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-spaces-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-spaces-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-style-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-underline-position-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-color-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-style-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-underline-position-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-position-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-style-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-ink-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-line-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-position-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-line-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-inset-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-shorthand.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-position-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-ink-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-inset-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-ink-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-color-invalid.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-invalidation-solid.html`
- `external/wpt/css/css-text-decor/invalidation/selection-pseudo-with-decoration-invalidation-002.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-inset-invalidation.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-thickness.html`
- `external/wpt/css/css-text-decor/invalidation/selection-pseudo-with-decoration-invalidation-001.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-invalidation-dashed.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-invalidation-double.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-invalidation-wavy.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative.html`
- `external/wpt/css/css-text-decor/text-emphasis-punctuation-1.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-009.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-first-line-multi-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-on-pseudo-first-line-crash.html`
- `external/wpt/css/css-text-decor/crashtests/pseudo-element-text-decoration-under-pseudo-first-line-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-animation-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-on-empty-first-line-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-first-line-child-display-none-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-first-line-layer-crash.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-003.html`
- `external/wpt/css/css-text-decor/text-shadow/standards-decor-noblur-2.html`
- `external/wpt/css/css-text-decor/text-shadow/parsing/text-shadow-valid.html`
- `external/wpt/css/css-text-decor/text-shadow/parsing/text-shadow-invalid.html`
- `external/wpt/css/css-text-decor/text-shadow/parsing/text-shadow-computed.html`
- `external/wpt/css/css-text-decor/text-shadow/currentcolor.html`
- `external/wpt/css/css-text-decor/text-shadow/svg-stroke-dasharray.html`
- `external/wpt/css/css-text-decor/text-shadow/blur.html`
- `external/wpt/css/css-text-decor/text-shadow/overflow-not-scrollable-1.html`
- `external/wpt/css/css-text-decor/text-shadow/overflow-not-scrollable-2.html`
- `external/wpt/css/css-text-decor/text-shadow/standards-decor-noblur.html`
- `external/wpt/css/css-text-decor/text-shadow/lineoverflow.html`
- `external/wpt/css/css-text-decor/text-shadow/quirks-decor-noblur.html`
- `external/wpt/css/css-text-decor/text-shadow/decorations-multiple-zorder.html`
- `external/wpt/css/css-text-decor/text-shadow/multiple-noblur.html`
- `external/wpt/css/css-text-decor/text-shadow/basic-opacity.html`
- `external/wpt/css/css-text-decor/text-shadow/basic-opacity-near-zero.html`
- `external/wpt/css/css-text-decor/text-shadow/color-parserorder.html`
- `external/wpt/css/css-text-decor/text-shadow/text-shadow-emoji-transparent.html`
- `external/wpt/css/css-text-decor/text-shadow/basic-opacity-zero.html`
- `external/wpt/css/css-text-decor/text-shadow/color-inherit.html`
- `external/wpt/css/css-text-decor/text-shadow/basic-negcoord.html`
- `external/wpt/css/css-text-decor/text-shadow/svg-fill-none.html`
- `external/wpt/css/css-text-decor/text-shadow/dynamic-blur.html`
- `external/wpt/css/css-text-decor/text-shadow/textindent.html`
- `external/wpt/css/css-text-decor/text-shadow/padding-decoration.html`
- `external/wpt/css/css-text-decor/text-shadow/svg-fill-opacity.html`
- `external/wpt/css/css-text-decor/text-shadow/basic.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Cf.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-025.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-single.html`
- `external/wpt/css/css-text-decor/text-decoration-color-recalc.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-single2.html`
- `external/wpt/css/css-text-decor/text-underline-offset-negative.html`
- `external/wpt/css/css-text-decor/text-decoration-style-recalc.html`
- `external/wpt/css/css-text-decor/text-emphasis-color-property-001a.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-02.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-004.html`
- `external/wpt/css/css-text-decor/text-emphasis-color-property-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-016.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-004a.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-005.html`
- `external/wpt/css/css-text-decor/line-through-vertical.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-scroll-001.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-calc.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-030.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-descendant-002.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-vertical-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-color-property-001b.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-012.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-002b.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006e.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-008.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-005.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-bidi-seam.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-012b.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-propagated.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-009.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005c.html`
- `external/wpt/css/css-text-decor/text-decoration-propagated-ink-overflow.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-clone.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-022.html`
- `external/wpt/css/css-text-decor/text-underline-position-001a.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-010.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-percent-001.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-014.html`
- `external/wpt/css/css-text-decor/text-underline-position-from-font-variable.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-012.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-026.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-001.html`
- `external/wpt/css/css-text-decor/text-underline-offset-vertical-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-unrepresentable-characters.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-one-value.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-vertical-001.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-007.html`
- `external/wpt/css/css-text-decor/text-decoration-line-011.xht`
- `external/wpt/css/css-text-decor/text-decoration-subelements-004.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-sidewayslr-001.html`
- `external/wpt/css/css-text-decor/text-underline-offset-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-004.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-display-contents-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-none-001.xht`
- `external/wpt/css/css-text-decor/text-underline-offset-vertical-003.html`
- `external/wpt/css/css-text-decor/text-decoration-wavy-phase-across-elements-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-016a.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-display-contents-003.html`
- `external/wpt/css/css-text-decor/text-decoration-decorating-box-002.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-descendant-003.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-012a.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-trims-underline.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-overline.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-slice-multiline.html`
- `external/wpt/css/css-text-decor/text-combine-emphasis.html`
- `external/wpt/css/css-text-decor/text-underline-position-001b.html`
- `external/wpt/css/css-text-decor/text-emphasis-color-property-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-002c.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-orthogonal-block-001.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-029.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-028.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005g.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-002.html`
- `external/wpt/css/css-text-decor/text-underline-offset-calc.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-017.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Zp.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-fixed.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-013.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-descendant-004.html`
- `external/wpt/css/css-text-decor/text-decoration-line-012.xht`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-003.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006d.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-auto-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-grow.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-003.html`
- `external/wpt/css/css-text-decor/ruby-text-decoration-01.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-slice.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-display-contents.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-sidewayslr-002.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-vertical-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005f.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Cn.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-non-inherit.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-002a.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-027.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-overline-block-001.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-valid.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-block-001.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-03.html`
- `external/wpt/css/css-text-decor/text-decoration-shorthands-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-024.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-007.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-004.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-zero.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006a.html`
- `external/wpt/css/css-text-decor/text-underline-offset-overline-vertical.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-from-font-variable.html`
- `external/wpt/css/css-text-decor/text-underline-offset-variable.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-008.html`
- `external/wpt/css/css-text-decor/text-underline-offset-zero-position.html`
- `external/wpt/css/css-text-decor/text-underline-offset-invalid.html`
- `external/wpt/css/css-text-decor/text-underline-offset-percentage.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-001.html`
- `external/wpt/css/css-text-decor/text-underline-position-horizontal2.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-equivalence.html`
- `external/wpt/css/css-text-decor/text-decoration-shorthands-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-layer.html`
- `external/wpt/css/css-text-decor/text-decoration-underline-wavy-covers-whole-line-length-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-003b.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-invalid.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005a.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-auto.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-auto-001.html`
- `external/wpt/css/css-text-decor/text-underline-offset-computed.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-011.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-005.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006f.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-001a.html`
- `external/wpt/css/css-text-decor/inheritance.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-computed.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005e.html`
- `external/wpt/css/css-text-decor/text-underline-position-vertical.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-003.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-svg-fragment-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-004.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-initial.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006c.html`
- `external/wpt/css/css-text-decor/text-underline-offset-scroll-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-006.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-from-zero-sized-font.html`
- `external/wpt/css/css-text-decor/text-decoration-line-spelling-error-001-crash.html`
- `external/wpt/css/css-text-decor/text-decoration-overline-wavy-covers-whole-line-length-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-003.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-04.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005d.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-repaint.html`
- `external/wpt/css/css-text-decor/text-decoration-lines-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-negative.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006b.html`
- `external/wpt/css/css-text-decor/text-underline-offset-002.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink.html`
- `external/wpt/css/css-text-decor/text-decoration-line-013.xht`
- `external/wpt/css/css-text-decor/text-underline-position-horizontal.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-overline-001.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-sidewaysrl-001.html`
- `external/wpt/css/css-text-decor/text-underline-offset-overline.html`
- `external/wpt/css/css-text-decor/text-decoration-line.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-descendant-001.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-006.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-016.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-svg-fragment-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-default-001.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-shadow.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005b.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-020.html`
- `external/wpt/css/css-text-decor/text-decoration-line-grammar-error-color-001.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-01.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Cc.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-05.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-not-inherited.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Zl.html`
- `external/wpt/css/css-text-decor/text-decoration-color-selection-pseudo-01.html`
- `external/wpt/css/css-text-decor/text-underline-offset-decorating-element.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-multiline.html`
- `external/wpt/css/css-text-decor/text-decoration-color-recalc-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-015.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-dynamic-001.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-atomic-inline-crash.html`
- `external/wpt/css/css-text-decor/text-underline-offset-valid.html`
- `external/wpt/css/css-text-decor/text-decoration-line-recalc.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-001c.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-023.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Zs.html`
- `external/wpt/css/css-text-decor/text-decoration-style-multiple.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-001.html`
- `external/wpt/css/css-text-decor/text-decoration-line-010.xht`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-sidewaysrl-002.html`
- `external/wpt/css/css-text-decor/text-decoration-line-spelling-error-color-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006g.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-incremental.html`
- `external/wpt/css/css-text-decor/text-decoration-decorating-box-001.html`
- `external/wpt/css/css-text-decor/text-underline-offset-vertical-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-001.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-length-rounding-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-018.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-005.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-001b.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-021.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-line-through.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-ink-skip-dilation.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-019.html`
- `external/wpt/css/css-text-decor/text-underline-offset-initial.html`
- `external/wpt/css/css-text-decor/text-decoration-line-through-wavy-covers-whole-line-length-001.html`
- `external/wpt/css/css-pseudo/crashtests/first-letter-pseudo-content-change.html`
- `external/wpt/css/css-pseudo/crashtests/first-letter-inherit-position.html`
- `external/wpt/css/css-pseudo/crashtests/chrome-536997542-crash.html`
- `external/wpt/css/css-pseudo/crashtests/placeholder-style-sharing-crash.html`
- `external/wpt/css/css-pseudo/crashtests/first-line-marquee-crash.html`
- `external/wpt/css/css-pseudo/crashtests/pseudoelement-removal-with-scroll-timeline-crash.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-008.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-pseudos-visited-computed-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-currentcolor-color-mix.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-computed-originating-color.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-009.html`
- `external/wpt/css/css-pseudo/highlight-cascade/cascade-highlight-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-root-implicit-default-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-painting-properties-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-root-implicit-default-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-006.xhtml`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/cascade-highlight-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-root-explicit-default-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-computed.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-003.html`
- `external/wpt/css/css-pseudo/highlight-cascade/cascade-highlight-004.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-010.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-006.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-003.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-004.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-pseudos-inheritance-computed-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-005.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-011.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-005.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-004.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-parent-style-change.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-computed-inheritance.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-root-explicit-default-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-007.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-008.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-pseudos-computed-search-text.tentative.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-007.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-painting-properties-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-pseudos-computed.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-painting-text-shadow-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-cascade-shadow-boundary.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-painting-text-shadow-002.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-currentcolor-computed-visited.html`
- `external/wpt/css/css-pseudo/highlight-cascade/highlight-paired-cascade-001.html`
- `external/wpt/css/css-pseudo/highlight-cascade/cascade-highlight-005.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties-in-animation.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties.html`
- `external/wpt/css/css-pseudo/parsing/tree-abiding-pseudo-elements.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos-search-text.tentative.html`
- `external/wpt/css/css-pseudo/marker-variable.html`
- `external/wpt/css/css-pseudo/highlight-fill-color-ignores-stroke-color.html`
- `external/wpt/css/css-pseudo/marker-color.html`
- `external/wpt/css/css-pseudo/selection-background-color-revert.html`
- `external/wpt/css/css-pseudo/marker-word-break.html`
- `external/wpt/css/css-pseudo/spelling-error-004-crash.html`
- `external/wpt/css/css-pseudo/marker-animate-002.html`
- `external/wpt/css/css-pseudo/highlight-z-index-001.html`
- `external/wpt/css/css-pseudo/first-line-remove-focused-input-crash.html`
- `external/wpt/css/css-pseudo/target-text-shadow-vertical.html`
- `external/wpt/css/css-pseudo/first-letter-background-image-dynamic.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-geometry-edge-cases.tentative.html`
- `external/wpt/css/css-pseudo/file-selector-button-display-none-overflow-crash.html`
- `external/wpt/css/css-pseudo/pseudo-element-removal.html`
- `external/wpt/css/css-pseudo/input-element-pseudo-open.optional.html`
- `external/wpt/css/css-pseudo/placeholder-excluded-properties.html`
- `external/wpt/css/css-pseudo/file-selector-button-after-part.html`
- `external/wpt/css/css-pseudo/first-letter-exclude-inline-marker.html`
- `external/wpt/css/css-pseudo/marker-content-024.html`
- `external/wpt/css/css-pseudo/highlight-painting-002.html`
- `external/wpt/css/css-pseudo/first-line-change-inline-color.html`
- `external/wpt/css/css-pseudo/marker-text-decoration-skip-ink.html`
- `external/wpt/css/css-pseudo/first-line-with-inline-block.html`
- `external/wpt/css/css-pseudo/marker-unicode-bidi-default.html`
- `external/wpt/css/css-pseudo/first-line-input-textarea.tentative.html`
- `external/wpt/css/css-pseudo/active-selection-041.html`
- `external/wpt/css/css-pseudo/active-selection-021.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-selectorText.html`
- `external/wpt/css/css-pseudo/svg-text-selection-shadow.html`
- `external/wpt/css/css-pseudo/before-after-marker-sheet-dynamic.html`
- `external/wpt/css/css-pseudo/marker-intrinsic-contribution-002.html`
- `external/wpt/css/css-pseudo/file-selector-button-display-toggle-crash.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-004.html`
- `external/wpt/css/css-pseudo/first-letter-trailing-punctuation.html`
- `external/wpt/css/css-pseudo/selection-underline-position.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-004a.html`
- `external/wpt/css/css-pseudo/first-line-replaced-001.html`
- `external/wpt/css/css-pseudo/target-text-007.html`
- `external/wpt/css/css-pseudo/first-letter-005.html`
- `external/wpt/css/css-pseudo/selection-originating-strikethrough-order.html`
- `external/wpt/css/css-pseudo/marker-content-023.html`
- `external/wpt/css/css-pseudo/first-line-with-inline-block-before.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-002a.html`
- `external/wpt/css/css-pseudo/active-selection-051.html`
- `external/wpt/css/css-pseudo/file-selector-button-inherit.html`
- `external/wpt/css/css-pseudo/selection-paint-image.html`
- `external/wpt/css/css-pseudo/marker-overflow-wrap.html`
- `external/wpt/css/css-pseudo/first-line-below-float.html`
- `external/wpt/css/css-pseudo/marker-word-spacing.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-scroll-button.html`
- `external/wpt/css/css-pseudo/first-letter-with-span.html`
- `external/wpt/css/css-pseudo/highlight-painting-shadows-vertical.html`
- `external/wpt/css/css-pseudo/first-letter-before-dynamic-on-block.html`
- `external/wpt/css/css-pseudo/active-selection-052.html`
- `external/wpt/css/css-pseudo/marker-font-properties.html`
- `external/wpt/css/css-pseudo/marker-text-align-003.html`
- `external/wpt/css/css-pseudo/marker-hit-testing.html`
- `external/wpt/css/css-pseudo/first-line-on-list-item-with-block-children.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-004b.html`
- `external/wpt/css/css-pseudo/selection-universal-shadow-dom.html`
- `external/wpt/css/css-pseudo/first-line-inherited-no-transition.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-002b.html`
- `external/wpt/css/css-pseudo/active-selection-053.html`
- `external/wpt/css/css-pseudo/placeholder-input-dynamic-crash.html`
- `external/wpt/css/css-pseudo/target-text-002.html`
- `external/wpt/css/css-pseudo/first-letter-and-sibling-display-change.html`
- `external/wpt/css/css-pseudo/first-letter-exclude-inline-child-marker.html`
- `external/wpt/css/css-pseudo/first-letter-punctuation-dynamic.html`
- `external/wpt/css/css-pseudo/marker-content-019.html`
- `external/wpt/css/css-pseudo/svg-text-selection-fill-only.html`
- `external/wpt/css/css-pseudo/events-on-pseudo-element.tentative.html`
- `external/wpt/css/css-pseudo/first-letter-animate.html`
- `external/wpt/css/css-pseudo/marker-text-emphasis.html`
- `external/wpt/css/css-pseudo/target-text-006.html`
- `external/wpt/css/css-pseudo/target-text-text-decoration-001.html`
- `external/wpt/css/css-pseudo/marker-font-variant-numeric-normal.html`
- `external/wpt/css/css-pseudo/marker-content-021.html`
- `external/wpt/css/css-pseudo/chrome-first-letter-container-query-crash.html`
- `external/wpt/css/css-pseudo/first-line-float-mapped-attribute-crash.html`
- `external/wpt/css/css-pseudo/first-letter-list-item-dynamic-001.html`
- `external/wpt/css/css-pseudo/active-selection-054.html`
- `external/wpt/css/css-pseudo/selection-over-highlight-001.html`
- `external/wpt/css/css-pseudo/first-letter-exclude-block-child-marker.html`
- `external/wpt/css/css-pseudo/get-computed-style-crash.html`
- `external/wpt/css/css-pseudo/backdrop-animate.html`
- `external/wpt/css/css-pseudo/first-line-line-height-001.html`
- `external/wpt/css/css-pseudo/first-letter-float-insert-text-before.html`
- `external/wpt/css/css-pseudo/events-on-pseudo-element-shadow-dom.html`
- `external/wpt/css/css-pseudo/marker-font-variant-numeric-default.html`
- `external/wpt/css/css-pseudo/first-line-inherited.html`
- `external/wpt/css/css-pseudo/marker-content-001c.html`
- `external/wpt/css/css-pseudo/target-text-dynamic-003.html`
- `external/wpt/css/css-pseudo/spelling-error-005-crash.html`
- `external/wpt/css/css-pseudo/marker-hyphens.html`
- `external/wpt/css/css-pseudo/first-line-change-inline-color-nested.html`
- `external/wpt/css/css-pseudo/first-letter-punctuation-and-space.html`
- `external/wpt/css/css-pseudo/target-text-shadow-horizontal.html`
- `external/wpt/css/css-pseudo/hit-testing-active-pseudo-layout-on-mouseup.html`
- `external/wpt/css/css-pseudo/first-letter-003.html`
- `external/wpt/css/css-pseudo/relative-box-order-of-pseudo-elements.html`
- `external/wpt/css/css-pseudo/marker-inherit-values.html`
- `external/wpt/css/css-pseudo/first-letter-and-whitespace.html`
- `external/wpt/css/css-pseudo/first-line-inherited-with-transition.html`
- `external/wpt/css/css-pseudo/marker-line-height.html`
- `external/wpt/css/css-pseudo/first-letter-hi-001.html`
- `external/wpt/css/css-pseudo/highlight-painting-003.html`
- `external/wpt/css/css-pseudo/first-letter-opacity-float-001.html`
- `external/wpt/css/css-pseudo/selection-transparent-text-author-background.html`
- `external/wpt/css/css-pseudo/selection-contenteditable-011.html`
- `external/wpt/css/css-pseudo/first-letter-width-2.html`
- `external/wpt/css/css-pseudo/first-line-and-placeholder.html`
- `external/wpt/css/css-pseudo/first-letter-before-dynamic-punctuation.html`
- `external/wpt/css/css-pseudo/highlight-painting-005-crash.html`
- `external/wpt/css/css-pseudo/active-selection-012.html`
- `external/wpt/css/css-pseudo/selection-textarea-011.html`
- `external/wpt/css/css-pseudo/marker-computed-size.html`
- `external/wpt/css/css-pseudo/target-text-dynamic-001.html`
- `external/wpt/css/css-pseudo/first-letter-hi-002.html`
- `external/wpt/css/css-pseudo/first-letter-with-before-after.html`
- `external/wpt/css/css-pseudo/marker-unicode-bidi-normal-ref.html`
- `external/wpt/css/css-pseudo/marker-content-005.html`
- `external/wpt/css/css-pseudo/marker-content-015.html`
- `external/wpt/css/css-pseudo/first-line-and-marker.html`
- `external/wpt/css/css-pseudo/highlight-painting-001.html`
- `external/wpt/css/css-pseudo/first-letter-crash.html`
- `external/wpt/css/css-pseudo/marker-text-shadow.html`
- `external/wpt/css/css-pseudo/svg-text-selection-transparent-background.html`
- `external/wpt/css/css-pseudo/first-letter-text-and-display-change.html`
- `external/wpt/css/css-pseudo/active-selection-031.html`
- `external/wpt/css/css-pseudo/file-selector-button-001.html`
- `external/wpt/css/css-pseudo/first-line-on-ancestor-block.html`
- `external/wpt/css/css-pseudo/target-text-009.html`
- `external/wpt/css/css-pseudo/first-line-with-before-after.html`
- `external/wpt/css/css-pseudo/marker-animate.html`
- `external/wpt/css/css-pseudo/selection-intercharacter-012.html`
- `external/wpt/css/css-pseudo/first-letter-block-to-inline.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-convertPoint.tentative.html`
- `external/wpt/css/css-pseudo/selection-originating-underline-order.html`
- `external/wpt/css/css-pseudo/first-line-font-relative-units-001.html`
- `external/wpt/css/css-pseudo/target-text-dynamic-002.html`
- `external/wpt/css/css-pseudo/backdrop-animate-002.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-identity.html`
- `external/wpt/css/css-pseudo/first-line-with-quote.html`
- `external/wpt/css/css-pseudo/highlight-custom-properties-dynamic-001.html`
- `external/wpt/css/css-pseudo/marker-content-003.html`
- `external/wpt/css/css-pseudo/hover-on-pseudo-elements.tentative.html`
- `external/wpt/css/css-pseudo/first-line-opacity-001-ref.html`
- `external/wpt/css/css-pseudo/marker-line-break.html`
- `external/wpt/css/css-pseudo/highlight-styling-001.html`
- `external/wpt/css/css-pseudo/marker-font-variant-numeric-default-ref.html`
- `external/wpt/css/css-pseudo/first-letter-of-html-root-refcrash.html`
- `external/wpt/css/css-pseudo/spelling-error-006.html`
- `external/wpt/css/css-pseudo/active-selection-014.html`
- `external/wpt/css/css-pseudo/before-after-dynamic-custom-property-001.html`
- `external/wpt/css/css-pseudo/marker-content-014.html`
- `external/wpt/css/css-pseudo/marker-content-003b.html`
- `external/wpt/css/css-pseudo/svg-text-selection-stroke-only.html`
- `external/wpt/css/css-pseudo/active-selection-056.html`
- `external/wpt/css/css-pseudo/focus-visible-originating-element.html`
- `external/wpt/css/css-pseudo/outside-marker-paint-order.html`
- `external/wpt/css/css-pseudo/selection-background-color-non-applicable-properties.html`
- `external/wpt/css/css-pseudo/target-text-008.html`
- `external/wpt/css/css-pseudo/marker-content-017.html`
- `external/wpt/css/css-pseudo/marker-content-006.html`
- `external/wpt/css/css-pseudo/first-letter-background-image.html`
- `external/wpt/css/css-pseudo/first-line-with-out-of-flow-and-nested-span.html`
- `external/wpt/css/css-pseudo/first-line-animate.html`
- `external/wpt/css/css-pseudo/first-letter-allowed-properties.html`
- `external/wpt/css/css-pseudo/marker-text-align-002.html`
- `external/wpt/css/css-pseudo/highlight-styling-005.html`
- `external/wpt/css/css-pseudo/input-element-pseudo-open-click.optional.html`
- `external/wpt/css/css-pseudo/first-line-allowed-properties.html`
- `external/wpt/css/css-pseudo/first-letter-skip-marker.html`
- `external/wpt/css/css-pseudo/placeholder-as-multicol-crash.html`
- `external/wpt/css/css-pseudo/first-letter-before-dynamic-multi.html`
- `external/wpt/css/css-pseudo/first-letter-004.html`
- `external/wpt/css/css-pseudo/selection-originating-decoration-color.html`
- `external/wpt/css/css-pseudo/first-line-single-character-font-size.html`
- `external/wpt/css/css-pseudo/idlharness.html`
- `external/wpt/css/css-pseudo/first-line-with-out-of-flow.html`
- `external/wpt/css/css-pseudo/CSSPseudoElement-getBoxQuads.tentative.html`
- `external/wpt/css/css-pseudo/marker-text-transform-uppercase.html`
- `external/wpt/css/css-pseudo/marker-text-combine-upright.html`
- `external/wpt/css/css-pseudo/first-line-line-height-002.html`
- `external/wpt/css/css-pseudo/selection-transparent-text-ua-background.html`
- `external/wpt/css/css-pseudo/marker-content-004.html`
- `external/wpt/css/css-pseudo/marker-computed-content.html`
- `external/wpt/css/css-pseudo/first-letter-002.html`
- `external/wpt/css/css-pseudo/before-dynamic-display-none.html`
- `external/wpt/css/css-pseudo/marker-content-018.html`
- `external/wpt/css/css-pseudo/first-letter-opacity-001-ref.html`
- `external/wpt/css/css-pseudo/marker-letter-spacing.html`
- `external/wpt/css/css-pseudo/first-letter-require-first-formatted-line.html`
- `external/wpt/css/css-pseudo/chrome-bug-1299142-crash.html`
- `external/wpt/css/css-pseudo/first-line-nested-gcs.html`
- `external/wpt/css/css-pseudo/target-text-003.html`
- `external/wpt/css/css-pseudo/before-as-flex-container.html`
- `external/wpt/css/css-pseudo/first-letter-with-preceding-new-line.html`
- `external/wpt/css/css-pseudo/placeholder-vertical-align.html`
- `external/wpt/css/css-pseudo/marker-variable-computed-style.html`
- `external/wpt/css/css-pseudo/active-selection-011.html`
- `external/wpt/css/css-pseudo/selection-background-painting-order.html`
- `external/wpt/css/css-pseudo/marker-content-001.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-002.html`
- `external/wpt/css/css-pseudo/marker-reverted-styles.html`
- `external/wpt/css/css-pseudo/file-selector-button-float.html`
- `external/wpt/css/css-pseudo/chrome-486467574.html`
- `external/wpt/css/css-pseudo/active-selection-018.html`
- `external/wpt/css/css-pseudo/selection-background-color-001.html`
- `external/wpt/css/css-pseudo/target-text-001.html`
- `external/wpt/css/css-pseudo/highlight-z-index-002.html`
- `external/wpt/css/css-pseudo/marker-content-012.html`
- `external/wpt/css/css-pseudo/selection-link-003.html`
- `external/wpt/css/css-pseudo/first-letter-input-textarea.tentative.html`
- `external/wpt/css/css-pseudo/first-letter-opacity-001.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-003.html`
- `external/wpt/css/css-pseudo/marker-and-other-pseudo-elements.html`
- `external/wpt/css/css-pseudo/selection-link-002.html`
- `external/wpt/css/css-pseudo/first-line-inherited-transition-crash.html`
- `external/wpt/css/css-pseudo/marker-tab-size.html`
- `external/wpt/css/css-pseudo/first-line-input-image-crash.html`
- `external/wpt/css/css-pseudo/placeholder-input-number.html`
- `external/wpt/css/css-pseudo/first-letter-skip-empty-span.html`
- `external/wpt/css/css-pseudo/highlight-painting-004.html`
- `external/wpt/css/css-pseudo/backdrop-pseudo-element-click.html`
- `external/wpt/css/css-pseudo/target-text-011.html`
- `external/wpt/css/css-pseudo/selection-text-decoration-currentcolor.html`
- `external/wpt/css/css-pseudo/marker-default-styles.html`
- `external/wpt/css/css-pseudo/selection-input-011.html`
- `external/wpt/css/css-pseudo/highlight-painting-soft-hyphens-002-crash.html`
- `external/wpt/css/css-pseudo/marker-display-dynamic-001.html`
- `external/wpt/css/css-pseudo/first-letter-before-dynamic.html`
- `external/wpt/css/css-pseudo/first-line-first-letter-insert-crash.html`
- `external/wpt/css/css-pseudo/highlight-styling-004.html`
- `external/wpt/css/css-pseudo/marker-unicode-bidi-default-ref.html`
- `external/wpt/css/css-pseudo/target-text-004.html`
- `external/wpt/css/css-pseudo/first-letter-capitalize-supplementary-char.html`
- `external/wpt/css/css-pseudo/before-preceding-whitespace-dynamic.html`
- `external/wpt/css/css-pseudo/first-line-select-crash.html`
- `external/wpt/css/css-pseudo/target-text-010.html`
- `external/wpt/css/css-pseudo/highlight-styling-003.html`
- `external/wpt/css/css-pseudo/marker-content-020.html`
- `external/wpt/css/css-pseudo/marker-content-002.html`
- `external/wpt/css/css-pseudo/marker-content-013.html`
- `external/wpt/css/css-pseudo/marker-content-016.html`
- `external/wpt/css/css-pseudo/highlight-painting-shadows-horizontal.html`
- `external/wpt/css/css-pseudo/selection-intercharacter-011.html`
- `external/wpt/css/css-pseudo/first-letter-bidi-pre-crash.html`
- `external/wpt/css/css-pseudo/marker-content-010.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-005.html`
- `external/wpt/css/css-pseudo/first-letter-width.html`
- `external/wpt/css/css-pseudo/selection-background-color-transparent.html`
- `external/wpt/css/css-pseudo/marker-text-combine-upright-002.html`
- `external/wpt/css/css-pseudo/marker-content-008.tentative.html`
- `external/wpt/css/css-pseudo/selection-link-001.html`
- `external/wpt/css/css-pseudo/marker-text-transform-dynamic.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-001a.html`
- `external/wpt/css/css-pseudo/marker-list-style-position.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-003a.html`
- `external/wpt/css/css-pseudo/marker-text-transform-default.html`
- `external/wpt/css/css-pseudo/highlight-styling-002.html`
- `external/wpt/css/css-pseudo/placeholder-inherit.html`
- `external/wpt/css/css-pseudo/target-text-text-decoration-currentcolor.html`
- `external/wpt/css/css-pseudo/marker-text-align-001.html`
- `external/wpt/css/css-pseudo/marker-unicode-bidi-normal.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-003b.html`
- `external/wpt/css/css-pseudo/pseudo-replaced-elements.html`
- `external/wpt/css/css-pseudo/first-line-insert-text-node-dynamic.html`
- `external/wpt/css/css-pseudo/marker-display-computed.html`
- `external/wpt/css/css-pseudo/marker-not-matched-by-other-pseudo-selectors.html`
- `external/wpt/css/css-pseudo/before-in-display-none-thcrash.html`
- `external/wpt/css/css-pseudo/target-text-005.html`
- `external/wpt/css/css-pseudo/first-letter-skip-empty-span-nested.html`
- `external/wpt/css/css-pseudo/marker-font-variant-numeric-normal-ref.html`
- `external/wpt/css/css-pseudo/first-letter-with-quote.html`
- `external/wpt/css/css-pseudo/active-selection-025.html`
- `external/wpt/css/css-pseudo/marker-intrinsic-contribution-001.html`
- `external/wpt/css/css-pseudo/highlight-painting-currentcolor-001.html`
- `external/wpt/css/css-pseudo/textpath-selection-011.html`
- `external/wpt/css/css-pseudo/highlight-painting-soft-hyphens-001.html`
- `external/wpt/css/css-pseudo/chrome-first-letter-inside-replaced-crash.html`
- `external/wpt/css/css-pseudo/active-selection-016.html`
- `external/wpt/css/css-pseudo/events-on-pseudo-element-mutation.tentative.html`
- `external/wpt/css/css-pseudo/firefox-bug-1907238-crash.html`
- `external/wpt/css/css-pseudo/first-letter-insert-text-node-dynamic.html`
- `external/wpt/css/css-pseudo/events-on-after-before-marker.tentative.html`
- `external/wpt/css/css-pseudo/marker-content-022.html`
- `external/wpt/css/css-pseudo/first-letter-first-line-dynamic-001-crash.html`
- `external/wpt/css/css-pseudo/marker-content-001b.html`
- `external/wpt/css/css-pseudo/target-text-dynamic-004.html`
- `external/wpt/css/css-pseudo/scroll-button-pseudo-element-click.html`
- `external/wpt/css/css-pseudo/marker-inherit-line-height.html`
- `external/wpt/css/css-pseudo/first-line-with-out-of-flow-and-nested-div.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-valid.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-last-003.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-last-001.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-first-textarea-001.tentative.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-no-interpolation.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-last-004.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-first-002.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-inline-box.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-last-textarea-001.tentative.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-computed.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-first-001.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-last-textarea-003.tentative.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-last-002.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-invalid.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-vertical-align.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-first-003.html`
- `external/wpt/css/css-inline/baseline-source/baseline-source-first-textarea-003.tentative.html`
- `external/wpt/css/css-inline/br-font-size.html`
- `external/wpt/css/css-inline/br-line-height-shrink-quirks.html`
- `external/wpt/css/css-inline/change-inline-change-abspos-crash.html`
- `external/wpt/css/css-inline/empty-text-node-001.html`
- `external/wpt/css/css-inline/firefox-bug-2073465.html`
- `external/wpt/css/css-inline/inline-crash.html`
- `external/wpt/css/css-inline/inline-block-last-baseline-skips-non-contributing-block-in-inline.html`
- `external/wpt/css/css-inline/inline-crash-chrome-001.html`
- `external/wpt/css/css-inline/br-line-height-inherited-quirks.html`
- `external/wpt/css/css-inline/br-line-height-stretch-quirks.html`
- `external/wpt/css/css-inline/firefox-bug-1901624-crash.html`
- `external/wpt/css/css-inline/float-becomes-inflow-crash.html`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-flex-item-export-001.html?class=central`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-001.html?class=text-bottom`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-flex-item-export-001.html?class=baseline`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-001.html?class=text-bottom`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-001.html?class=baseline`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-001.html?class=central`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-flex-item-export-001.html?class=mathematical`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-001.html?class=baseline`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-flex-item-export-001.html?class=text-bottom`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-001.html?class=central`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-001.html?class=ideographic`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-button-002.html`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-003.html?class=middle`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-001.html?class=mathematical`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-001.html?class=ideographic`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-flex-item-export-001.html?class=text-top`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-flex-item-export-001.html?class=hanging`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-001.html?class=alphabetic`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-001.html?class=text-top`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-flex-item-export-001.html?class=middle`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-flex-item-export-001.html?class=ideographic`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-001.html?class=text-top`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-001.html?class=hanging`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-button-001.html`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-flex-item-export-001.html?class=alphabetic`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-001.html?class=middle`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-001.html?class=mathematical`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-horizontal-001.html?class=middle`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-001.html?class=hanging`
- `external/wpt/css/css-inline/alignment-baseline/alignment-baseline-vertical-rl-001.html?class=alphabetic`
- `external/wpt/css/css-inline/br-line-height-zero-quirks.html`
- `external/wpt/css/css-inline/inheritance.html`
- `external/wpt/css/css-inline/br-line-height-zero.html`
- `external/wpt/css/css-inline/inline-002-crash.html`
- `external/wpt/css/css-inline/animation/initial-letter-no-interpolation.html`
- `external/wpt/css/css-inline/animation/dominant-baseline-no-interpolation.html`
- `external/wpt/css/css-inline/animation/alignment-baseline-no-interpolation.html`
- `external/wpt/css/css-inline/animation/baseline-shift-composition.html`
- `external/wpt/css/css-inline/inline-block-baseline-with-block-in-inline.html`
- `external/wpt/css/css-inline/too-big-line-height-crash.html`
- `external/wpt/css/css-inline/empty-span-size-001.html`
- `external/wpt/css/css-inline/br-line-height-shrink.html`
- `external/wpt/css/css-inline/empty-span-size-002.html`
- `external/wpt/css/css-inline/baseline-shift/baseline-shift-sub-super.html`
- `external/wpt/css/css-inline/baseline-shift/baseline-shift-sub-super-svg.html`
- `external/wpt/css/css-inline/br-line-height.html`
- `external/wpt/css/css-inline/empty-span-scroll.html`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-mixed-writing-modes-002.html`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-alignment-baseline.html?class=auto`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-alignment-baseline.html?class=alphabetic`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-mixed-writing-modes-001.html?class=text-top`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-mixed-writing-modes-001.html?class=ideographic`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-auto.html?class=vertical-rl,text-upright,expect-central`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-alignment-baseline.html?class=text-top`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-mixed-writing-modes-001.html?class=mathematical`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-alignment-baseline.html?class=hanging`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-auto.html?class=vertical-rl,text-mixed,expect-central`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-alignment-baseline.html?class=text-bottom`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-mixed-writing-modes-001.html?class=hanging`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-alignment-baseline.html?class=ideographic`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-mixed-writing-modes-001.html?class=auto`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-alignment-baseline.html?class=central`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-alignment-baseline.html?class=middle`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-mixed-writing-modes-001.html?class=central`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-alignment-baseline.html?class=mathematical`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-auto.html?class=horizontal-tb,expect-alphabetic`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-mixed-writing-modes-001.html?class=alphabetic`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-mixed-writing-modes-001.html?class=middle`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-auto.html?class=vertical-rl,text-sideways,expect-alphabetic`
- `external/wpt/css/css-inline/dominant-baseline/dominant-baseline-mixed-writing-modes-001.html?class=text-bottom`
- `external/wpt/css/css-inline/empty-span-height.html`
- `external/wpt/css/css-inline/initial-letter/crashtests/initial-letter-dynamic-crash.html`
- `external/wpt/css/css-inline/initial-letter/crashtests/initial-letter-in-float-container-query-crash.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-fractional-drop-vrl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-drop-initial-rtl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-raise-initial-vrl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-fractional-size-vlr.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-drop-over-ruby-tall.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-raise-over-ruby-tall.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-indentation.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-sunk-initial-vrl.html`
- `external/wpt/css/css-inline/initial-letter/Initial-letter-breaking-vlr.html`
- `external/wpt/css/css-inline/initial-letter/Initial-letter-breaking-vrl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-fractional-drop.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-float-004.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-over-sunk.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-drop-initial-vlr.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-computed.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-sunk-initial.html?class=rtl`
- `external/wpt/css/css-inline/initial-letter/initial-letter-raise-initial-slr.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-float-001.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-over-sunk-vlr.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-raise-initial.html?class=rtl`
- `external/wpt/css/css-inline/initial-letter/initial-letter-raise-initial.html?class=no-ascent`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-raise-under-ruby.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-raise-over-ruby.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-drop-initial-slr.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-short-para-initial-letter-wraps.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-sunk-initial.html?class=no-descent`
- `external/wpt/css/css-inline/initial-letter/initial-letter-breaking-srl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-raise-under-ruby-tall.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-float-001-srl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-drop-under-ruby-tall.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-popover.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-margins-slr.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-drop-initial.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-float-001-slr.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-with-tab.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-margins-srl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-sign-function.html`
- `external/wpt/css/css-inline/initial-letter/Initial-letter-breaking.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-sunk-initial-slr.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-valid.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-raise-initial.html?class=no-descent`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-margins-vlr.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-margins-rtl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-drop-under-ruby.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-float-005.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-raise-initial-vlr.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-drop-initial-srl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-drop-over-ruby.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-margins.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-breaking-slr.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-float-001-rtl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-raised-sunken-caps-sunken.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-indentation-rtl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-layout-text-decoration-underline.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-raised-sunken-caps-raise.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-sunk-initial.html?class=no-ascent`
- `external/wpt/css/css-inline/initial-letter/initial-letter-drop-initial-vrl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-fractional-size.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-raise-initial-srl.html`
- `external/wpt/css/css-inline/initial-letter/Initial-letter-breaking-rtl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-float-003.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-sunk-initial-vlr.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-with-tab-rtl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-sunk-initial-srl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-fractional-drop-vlr.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-margins-vrl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-float-002.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-invalid.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-over-sunk-vrl.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-raise-initial.html?class=`
- `external/wpt/css/css-inline/initial-letter/initial-letter-short-para-initial-letter-clears.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-with-first-line.html`
- `external/wpt/css/css-inline/initial-letter/initial-letter-sunk-initial.html?class=`
- `external/wpt/css/css-inline/initial-letter/initial-letter-block-position-fractional-size-vrl.html`
- `external/wpt/css/css-inline/parsing/vertical-align-computed.html`
- `external/wpt/css/css-inline/parsing/alignment-baseline-computed.html`
- `external/wpt/css/css-inline/parsing/baseline-shift-valid.html`
- `external/wpt/css/css-inline/parsing/baseline-shift-invalid.html`
- `external/wpt/css/css-inline/parsing/alignment-baseline-invalid.html`
- `external/wpt/css/css-inline/parsing/dominant-baseline-invalid.html`
- `external/wpt/css/css-inline/parsing/line-height-computed.html`
- `external/wpt/css/css-inline/parsing/dominant-baseline-computed.html`
- `external/wpt/css/css-inline/parsing/line-height-valid.html`
- `external/wpt/css/css-inline/parsing/dominant-baseline-valid.html`
- `external/wpt/css/css-inline/parsing/baseline-shift-computed.html`
- `external/wpt/css/css-inline/parsing/alignment-baseline-valid.html`
- `external/wpt/css/css-inline/parsing/vertical-align-valid.html`
- `external/wpt/css/css-inline/parsing/vertical-align-invalid.html`
- `external/wpt/css/css-inline/parsing/line-height-invalid.html`
- `external/wpt/css/css-inline/text-box-trim/parsing/text-box-computed.html`
- `external/wpt/css/css-inline/text-box-trim/parsing/text-box-trim-invalid.html`
- `external/wpt/css/css-inline/text-box-trim/parsing/text-box-valid.html`
- `external/wpt/css/css-inline/text-box-trim/parsing/text-box-edge-valid.html`
- `external/wpt/css/css-inline/text-box-trim/parsing/text-box-trim-valid.html`
- `external/wpt/css/css-inline/text-box-trim/parsing/text-box-edge-computed.html`
- `external/wpt/css/css-inline/text-box-trim/parsing/inheritance.html`
- `external/wpt/css/css-inline/text-box-trim/parsing/text-box-trim-computed.html`
- `external/wpt/css/css-inline/text-box-trim/parsing/text-box-shorthand.html`
- `external/wpt/css/css-inline/text-box-trim/parsing/text-box-edge-invalid.html`
- `external/wpt/css/css-inline/text-box-trim/parsing/text-box-invalid.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-002.html?class=vlr,ex`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-005.html?class=alphabetic`
- `external/wpt/css/css-inline/text-box-trim/border-padding-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-005.html?class=vrl,text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-float-clear-br-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-line-clamp-auto-003.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-004.html?class=vrl,cap`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=vlr,text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-scroll-container-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-012.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-011.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-half-leading-block-box-003.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-block-in-inline-end-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-om-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-006.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-002.html?class=auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=vlr,cap`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-atomic-inline-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-003.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-first-line-pseudo-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-line-clamp-auto-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-002.html?class=text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=ex`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=vrl,cap`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-004.html?class=auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-height-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-initial-letter-end-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=vrl,auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-half-leading-block-box-002.html`
- `external/wpt/css/css-inline/text-box-trim/out-of-flow-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=vrl,text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-013.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=vlr,alphabetic`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-002.html?class=cap`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-on-button.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=vlr,auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-009.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-list-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-ruby-start-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-001.html?class=auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-accumulation-003.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=vlr,text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-float-clear-br-003.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-line-clamp-auto-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-001.html?class=vrl,text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-004.html?class=vrl,text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=vrl,auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-fragmented-last-inline-box-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-003.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=ex`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-first-line-pseudo-003.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-tall-line-001.html`
- `external/wpt/css/css-inline/text-box-trim/not-at-page-edges-002-print.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-002.html`
- `external/wpt/css/css-inline/text-box-trim/not-at-page-edges-001-print.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-scroll-container-003.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-line-clamp-003.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=vrl,ex`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-008.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-set-dynamically.html`
- `external/wpt/css/css-inline/text-box-trim/out-of-flow-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-accumulation-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=vlr,ex`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-line-clamp-auto-004.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-002.html?class=text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-not-ignore-nested-text-box-edge.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-float-clear-br-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=vrl,text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-ruby-end-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-scroll-container-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-001.html?class=vrl,auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=cap`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-001.html?class=vlr,text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-empty-line-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=vlr,alphabetic`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-dynamic-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-006.html`
- `external/wpt/css/css-inline/text-box-trim/border-padding-004.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=vlr,text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-on-input.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-002.html?class=alphabetic`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-ruby-start-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-block-in-inline-start-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-005.html?class=vlr,auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-line-clamp-auto-block-in-inline-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-005.html?class=vrl,auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-002.html?class=vlr,auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-text-emphasis-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-block-in-inline-end-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-accumulation-004.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=vrl,cap`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-first-line-pseudo-004.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-on-non-root-inline-box.html`
- `external/wpt/css/css-inline/text-box-trim/border-padding-003.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-half-leading-block-box-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-001.html?class=vlr,auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-004.html?class=vlr,text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-first-line-pseudo-005.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-005.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-accumulation-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-002.html?class=vlr,cap`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-004.html?class=vrl,auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-half-leading-block-box-004.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-002.html?class=vlr,alphabetic`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-half-leading-block-box-006.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-005.html?class=vlr,text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-fragmented-last-inline-box-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-005.html?class=auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-007.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-float-start-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-line-clamp-auto-block-in-inline-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-line-clamp-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-height-001.html`
- `external/wpt/css/css-inline/text-box-trim/not-at-page-edges-003-print.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-half-leading-block-box-005.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-003.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-001.html?class=vrl,ex`
- `external/wpt/css/css-inline/text-box-trim/new-fc-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-001.html?class=vrl,cap`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-005.html?class=vlr,cap`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-004.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-004.html?class=text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=vrl,text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-001.html?class=text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-004.html?class=vrl,ex`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-002.html?class=vlr,text`
- `external/wpt/css/css-inline/text-box-trim/border-padding-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-001.html?class=vlr,alphabetic`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-002.html?class=vrl,auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-block-in-inline-end-003.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-004.html?class=cap`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-001.html?class=ex`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-pseudo-before-after-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=vlr,auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-dynamic-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-002.html?class=vrl,text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-005.html?class=vlr,ex`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-005.html?class=vrl,alphabetic`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-001.html?class=vrl,ex`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-block-in-inline-start-003.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-001.html?class=cap`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-004.html?class=vlr,alphabetic`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=alphabetic`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-block-in-inline-end-004.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-004.html?class=vlr,auto`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-002.html?class=vrl,cap`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-005.html?class=text`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-pseudo-before-after-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-block-in-inline-start-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-002.html?class=vrl,alphabetic`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-start-001.html?class=cap`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-scroll-container-004.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-004.html?class=ex`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-line-clamp-002.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-inline-box-text-decoration-002.html?class=ex`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-end-001.html?class=vrl,alphabetic`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-first-line-pseudo-001.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-both-with-bottom-aligned-box.html`
- `external/wpt/css/css-inline/text-box-trim/text-box-trim-multicol-010.html`
- `external/wpt/css/css-inline/model/phantom-line-boxes-003.html`
- `external/wpt/css/css-inline/model/phantom-line-boxes-001.html`
- `external/wpt/css/css-inline/model/phantom-line-boxes-004.html`
- `external/wpt/css/css-inline/model/phantom-line-boxes-005.html`
- `external/wpt/css/css-inline/model/phantom-line-boxes-006.html`
- `external/wpt/css/css-inline/model/phantom-line-boxes-002.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-position-inline-nearest.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/004.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/forward-triggers-hashchange.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-position-vertical-rl.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-restore-on-reload-non-ascii-fragment.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-id-top.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/003.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-top.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/fragment-and-encoding-2.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-fragid-from-link-is-synchronous.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/001.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/005.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/007.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/target-pseudo-after-adoption.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/replacement-enabled.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/html-fragment-in-svg-foreign-object-scrolls-ancestors.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/fragment-should-decode-invalid-utf-8-to-replacement-characters.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-frag-non-utf8-encoded-document.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-anchor-name-quirks-case.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/target-pseudo-after-reinsertion.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/focus-changes-after-scroll-to-fragment.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/fragment-and-encoding.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/006.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-frag-percent-encoded.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-position-vertical-lr.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/embedded-svg-document-fragment-does-not-scroll-svg-document.tentative.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/embedded-svg-document-fragment-does-not-scroll-parent.tentative.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-position.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-anchor-name.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/002.html`
- `external/wpt/html/semantics/grouping-content/the-div-element/grouping-div.html`
- `external/wpt/html/semantics/grouping-content/the-dl-element/grouping-dl.html`
- `external/wpt/html/semantics/grouping-content/the-dt-element/grouping-dt.html`
- `external/wpt/html/semantics/grouping-content/the-figcaption-element/grouping-figcaption.html`
- `external/wpt/html/semantics/grouping-content/the-figure-element/grouping-figure.html`
- `external/wpt/html/semantics/grouping-content/the-hr-element/grouping-hr.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-not-dir.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-ul.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-ol.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-skip-no-boxes.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-004.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-not-being-rendered.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-002.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-001.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-parent.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-005.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-mixed.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-display-list-item.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-006.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-003.html`
- `external/wpt/html/semantics/grouping-content/the-li-element/grouping-li-reftest-list-owner-menu.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/reversed-1c.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol-type-reftest-002.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/reversed-1e.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/reversed-1a.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/ol.start-reflection-1.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol-type-reftest-001.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/ol.start-reflection-2.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol-type-reftest-003.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/reversed-1d.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol-start-reftest-001.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol-start-reftest-002.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/grouping-ol-rev-reftest-001.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/reversed-1b.html`
- `external/wpt/html/semantics/grouping-content/the-ol-element/reversed-2.html`
- `external/wpt/html/semantics/grouping-content/the-p-element/grouping-p.html`
- `external/wpt/html/semantics/grouping-content/the-ul-element/grouping-ul.html`
- `external/wpt/html/semantics/grouping-content/the-pre-element/grouping-pre-reftest-001.html`
- `external/wpt/html/semantics/grouping-content/the-pre-element/pre-newline-bidi.html`
- `external/wpt/html/semantics/grouping-content/the-pre-element/grouping-pre.html`
- `external/wpt/html/semantics/grouping-content/the-dd-element/grouping-dd.html`
- `paint/invalidation/svg/js-late-clipPath-and-object-creation.svg`
- `paint/invalidation/svg/transform-foreign-object.html`
- `paint/invalidation/svg/svg-image-change-content-size.xhtml`
- `paint/invalidation/svg/inner-svg-change-viewBox.svg`
- `paint/invalidation/svg/color-fill-currentColor-and-css.html`
- `paint/invalidation/svg/feImage-target-inline-style-change.svg`
- `paint/invalidation/svg/mask-child-changes.svg`
- `paint/invalidation/svg/text-selection-update.svg`
- `paint/invalidation/svg/js-update-container2.svg`
- `paint/invalidation/svg/rounded-rect-height-change.html`
- `paint/invalidation/svg/feImage-target-property-change.svg`
- `paint/invalidation/svg/resize-svg-root-with-child-stroke.html`
- `paint/invalidation/svg/prevent-default.svg`
- `paint/invalidation/svg/fecomponenttransfer-in1-change.svg`
- `paint/invalidation/svg/resize-shape-subpixel.html`
- `paint/invalidation/svg/transform-changed-state.html`
- `paint/invalidation/svg/js-update-gradient.svg`
- `paint/invalidation/svg/relative-sized-content.xhtml`
- `paint/invalidation/svg/mask-invalidation.svg`
- `paint/invalidation/svg/outline-offset-shape.html`
- `paint/invalidation/svg/relative-sized-content-with-resources.xhtml`
- `paint/invalidation/svg/animate-path-morphing.svg`
- `paint/invalidation/svg/use-inherit-style.svg`
- `paint/invalidation/svg/svg-length-rem-unit-font-size-change.html`
- `paint/invalidation/svg/repaint-moving-svg-and-div.xhtml`
- `paint/invalidation/svg/svg-resize-from-near-zero.html`
- `paint/invalidation/svg/js-late-pattern-and-object-creation.svg`
- `paint/invalidation/svg/invalidate-on-child-layout.svg`
- `paint/invalidation/svg/relative-sized-document-scrollbars-text-zoom.svg`
- `paint/invalidation/svg/gradient-stop-style-change.svg`
- `paint/invalidation/svg/text-repaint-including-stroke.svg`
- `paint/invalidation/svg/remove-border-property-on-root.html`
- `paint/invalidation/svg/repaint-non-scaling-stroke-text.html`
- `paint/invalidation/svg/feImage-remove-target.svg`
- `paint/invalidation/svg/text-dom-removal.svg`
- `paint/invalidation/svg/animated-svg-as-image-background-offscreen.html`
- `paint/invalidation/svg/feImage-target-attribute-change-with-use-indirection-2.svg`
- `paint/invalidation/svg/scale-change-huge-geometry.html`
- `paint/invalidation/svg/resize-svg-invalidate-children-2.html`
- `paint/invalidation/svg/text-pattern-update.html`
- `paint/invalidation/svg/remove-background-property-on-root.html`
- `paint/invalidation/svg/focus-element.html`
- `paint/invalidation/svg/modify-transferred-listitem.html`
- `paint/invalidation/svg/mask-clip-target-transform.svg`
- `paint/invalidation/svg/tspan-dynamic-positioning.svg`
- `paint/invalidation/svg/scroll-hit-test.xhtml`
- `paint/invalidation/svg/use-disappears-after-style-update.svg`
- `paint/invalidation/svg/absolute-sized-document-scrollbars.svg`
- `paint/invalidation/svg/scrolling-embedded-svg-file-image-repaint-problem.html`
- `paint/invalidation/svg/feImage-change-target-id.svg`
- `paint/invalidation/svg/image-href-change.svg`
- `paint/invalidation/svg/transform-text-element.html`
- `paint/invalidation/svg/shape-with-nested-outline.html`
- `paint/invalidation/svg/js-late-mask-and-object-creation.svg`
- `paint/invalidation/svg/js-update-polygon-changes.svg`
- `paint/invalidation/svg/repaint-on-image-bounds-change.svg`
- `paint/invalidation/svg/resource-client-removal.svg`
- `paint/invalidation/svg/use-event-handler-on-use-element.svg`
- `paint/invalidation/svg/shape-transform-change.html`
- `paint/invalidation/svg/buffered-rendering-dynamic-image.html`
- `paint/invalidation/svg/relative-sized-deep-shadow-tree-content.xhtml`
- `paint/invalidation/svg/object-sizing-no-width-height-change-content-box-size.xhtml`
- `paint/invalidation/svg/animate-target-removed-from-document.svg`
- `paint/invalidation/svg/resource-invalidate-on-target-update.svg`
- `paint/invalidation/svg/nested-embedded-svg-size-changes-no-layout-triggers-2.html`
- `paint/invalidation/svg/viewport-mask-update.html`
- `paint/invalidation/svg/overflow-repaint.html`
- `paint/invalidation/svg/buffered-rendering-static-image.html`
- `paint/invalidation/svg/relative-sized-use-on-symbol.xhtml`
- `paint/invalidation/svg/feImage-target-attribute-change.svg`
- `paint/invalidation/svg/js-late-mask-creation.svg`
- `paint/invalidation/svg/absolute-sized-document-no-scrollbars-text-zoom.svg`
- `paint/invalidation/svg/outline-offset-text.html`
- `paint/invalidation/svg/use-instanceRoot-event-bubbling.xhtml`
- `paint/invalidation/svg/feImage-target-attribute-change-with-use-indirection.svg`
- `paint/invalidation/svg/deep-nested-embedded-svg-size-changes-no-layout-triggers-2.html`
- `paint/invalidation/svg/relative-sized-inner-svg.xhtml`
- `paint/invalidation/svg/image-with-clip-path.svg`
- `paint/invalidation/svg/add-background-property-on-root.html`
- `paint/invalidation/svg/composited-svg.html`
- `paint/invalidation/svg/js-late-gradient-and-object-creation.svg`
- `paint/invalidation/svg/js-late-clipPath-creation.svg`
- `paint/invalidation/svg/foreign-object-repaint.svg`
- `paint/invalidation/svg/circle-move-invalidation.svg`
- `paint/invalidation/svg/text-viewbox-rescale.html`
- `paint/invalidation/svg/svg-image-par-resize.html`
- `paint/invalidation/svg/js-update-image.svg`
- `paint/invalidation/svg/deep-nested-embedded-svg-size-changes-no-layout-triggers-1.html`
- `paint/invalidation/svg/filter-refresh.svg`
- `paint/invalidation/svg/color-stop-properties.html`
- `paint/invalidation/svg/svg-filter-with-clip-path-move.html`
- `paint/invalidation/svg/js-late-gradient-creation.svg`
- `paint/invalidation/svg/animated-svg-as-image.html`
- `paint/invalidation/svg/clip-path-child-changes.svg`
- `paint/invalidation/svg/deep-dynamic-updates.svg`
- `paint/invalidation/svg/feImage-target-style-change.svg`
- `paint/invalidation/svg/repaint-non-scaling-stroke-text-decoration.html`
- `paint/invalidation/svg/animated-svg-as-image-offscreen.html`
- `paint/invalidation/svg/zoom-foreignObject.svg`
- `paint/invalidation/svg/clip-path-href-changes.svg`
- `paint/invalidation/svg/marker-child-changes-css.svg`
- `paint/invalidation/svg/repaint-on-constant-size-change.svg`
- `paint/invalidation/svg/filter-repaint.svg`
- `paint/invalidation/svg/svg-clip-crash.svg`
- `paint/invalidation/svg/js-update-stop.svg`
- `paint/invalidation/svg/animate-path-discrete.svg`
- `paint/invalidation/svg/svg-length-ch-unit-font-size-change.html`
- `paint/invalidation/svg/text-match-svg.html`
- `paint/invalidation/svg/repaint-stroke-width-changes.svg`
- `paint/invalidation/svg/animate-viewport-overflow.html`
- `paint/invalidation/svg/repaint-paintorder.svg`
- `paint/invalidation/svg/js-update-pattern-child.svg`
- `paint/invalidation/svg/tspan-pattern-update.html`
- `paint/invalidation/svg/svg-layout-root-style-attr-update.html`
- `paint/invalidation/svg/feImage-target-id-change.svg`
- `paint/invalidation/svg/fill-opacity-update.svg`
- `paint/invalidation/svg/use-clipped-hit.svg`
- `paint/invalidation/svg/svg-absolute-children.svg`
- `paint/invalidation/svg/js-update-style.svg`
- `paint/invalidation/svg/animate-fill.svg`
- `paint/invalidation/svg/svg-percent-scale-vonly.html`
- `paint/invalidation/svg/text-mask-update.svg`
- `paint/invalidation/svg/modify-inserted-listitem.html`
- `paint/invalidation/svg/js-late-pattern-creation.svg`
- `paint/invalidation/svg/js-late-marker-and-object-creation.svg`
- `paint/invalidation/svg/hairline-stroke-squarecap.svg`
- `paint/invalidation/svg/filter-child-repaint.svg`
- `paint/invalidation/svg/feImage-target-reappend-to-document.svg`
- `paint/invalidation/svg/marker-strokeWidth-changes.svg`
- `paint/invalidation/svg/animate-target-id-changed.svg`
- `paint/invalidation/svg/repaint-svg-after-style-change.html`
- `paint/invalidation/svg/stroke-opacity-update.svg`
- `paint/invalidation/svg/js-update-pattern.svg`
- `paint/invalidation/svg/clip-path-units-changes.svg`
- `paint/invalidation/svg/marker-child-changes.svg`
- `paint/invalidation/svg/hit-test-unclosed-subpaths.svg`
- `paint/invalidation/svg/add-border-property-on-root.html`
- `paint/invalidation/svg/nested-embedded-svg-size-changes-no-layout-triggers-1.html`
- `paint/invalidation/svg/relative-sized-document-scrollbars.svg`
- `paint/invalidation/svg/repaint-shadow.svg`
- `paint/invalidation/svg/repaint-in-scrolled-view.html`
- `paint/invalidation/svg/relative-sized-shadow-tree-content.xhtml`
- `paint/invalidation/svg/js-update-bounce.svg`
- `paint/invalidation/svg/svg-background-partial-redraw.html`
- `paint/invalidation/svg/paintorder-filtered.svg`
- `paint/invalidation/svg/path-pathlength-change.html`
- `paint/invalidation/svg/change-background-color.html`
- `paint/invalidation/svg/js-repaint-rect-on-path-with-stroke.svg`
- `paint/invalidation/svg/add-outline-property-on-root.html`
- `paint/invalidation/svg/feImage-target-add-to-document.svg`
- `paint/invalidation/svg/feImage-animated-transform-on-target-rect.svg`
- `paint/invalidation/svg/marker-viewBox-changes.svg`
- `paint/invalidation/svg/js-update-transform-addition.svg`
- `paint/invalidation/svg/svgsvgelement-repaint-children.html`
- `paint/invalidation/svg/feImage-reference-invalidation.svg`
- `paint/invalidation/svg/animated-svg-as-image-same-image.html`
- `paint/invalidation/svg/animated-path-inside-transformed-html.xhtml`
- `paint/invalidation/svg/filter-reference-change.html`
- `paint/invalidation/svg/clip-path-id-changes.svg`
- `paint/invalidation/svg/container-repaint.svg`
- `paint/invalidation/svg/feImage-target-changes-id.svg`
- `paint/invalidation/svg/marker-text-decoration-change.html`
- `paint/invalidation/svg/js-update-container.svg`
- `paint/invalidation/svg/modify-transferred-listitem-different-attr.html`
- `paint/invalidation/svg/svg-image-resize.html`
- `paint/invalidation/svg/gradient-add-stops.svg`
- `paint/invalidation/svg/tabgroup.svg`
- `paint/invalidation/svg/resize-image-subpixel.html`
- `paint/invalidation/svg/inner-svg-change-viewBox-contract.svg`
- `paint/invalidation/svg/animated-svg-as-image-no-fixed-intrinsic-size.html`
- `paint/invalidation/svg/js-late-marker-creation.svg`
- `paint/invalidation/svg/set-img-height.html`
- `paint/invalidation/svg/text-xy-updates-SVGList.xhtml`
- `paint/invalidation/svg/feImage-target-remove-from-document.svg`
- `paint/invalidation/svg/animated-svg-as-image-transformed-offscreen.html`
- `paint/invalidation/svg/remove-outline-property-on-root.html`
- `paint/invalidation/svg/js-update-transform-changes.svg`
- `paint/invalidation/svg/svg-percent-scale-block.html`
- `paint/invalidation/svg/pending-resource-after-removal.xhtml`
- `paint/invalidation/svg/js-update-polygon-removal.svg`
- `paint/invalidation/svg/embedded-svg-size-changes-no-layout-triggers.html`
- `paint/invalidation/svg/relative-sized-use-without-attributes-on-symbol.xhtml`
- `paint/invalidation/svg/non-scaling-stroke-change-container-transform.html`
- `paint/invalidation/svg/animate-viewport-overflow-2.html`
- `paint/invalidation/svg/image-animation-with-zoom.html`
- `paint/invalidation/svg/relative-sized-image.xhtml`
- `paint/invalidation/svg/use-setAttribute-crash.svg`
- `paint/invalidation/svg/text-pattern-update-2.html`
- `paint/invalidation/svg/absolute-sized-document-no-scrollbars.svg`
- `paint/invalidation/svg/relative-sized-shadow-tree-content-with-symbol.xhtml`
- `paint/invalidation/svg/svg-percent-scale.html`
- `paint/invalidation/svg/feImage-multiple-targets-id-change.svg`
- `paint/invalidation/svg/inner-svg-change-viewPort-relative.svg`
- `paint/invalidation/svg/rect-modify-rx.svg`
- `paint/invalidation/svg/resize-svg-invalidate-children.html`
- `paint/invalidation/compositing/layer-repaint-rects.html`
- `paint/invalidation/compositing/invalidations-with-large-negative-margin.html`
- `paint/invalidation/compositing/overlap-test-with-filter.html`
- `paint/invalidation/compositing/repaint-via-layout-offset.html`
- `paint/invalidation/compositing/child-of-sub-pixel-offset-composited-layer.html`
- `paint/invalidation/compositing/composited-layer-move-in-subpixels-contents.html`
- `paint/invalidation/compositing/containing-block-removed-individual.html`
- `paint/invalidation/compositing/updating-scrolling-content.html`
- `paint/invalidation/compositing/new-stacking-context.html`
- `paint/invalidation/compositing/should-not-repaint-composited-filter.html`
- `paint/invalidation/compositing/frame-child-clipping-mask-resize-crash.html`
- `paint/invalidation/compositing/scroll-fixed-layer-out-of-view.html`
- `paint/invalidation/compositing/composited-view-background-descendant-background-change.html`
- `paint/invalidation/compositing/composited-layer-contents-move-in-subpixels.html`
- `paint/invalidation/compositing/opacity-from-zero-to-non-zero-composited.html`
- `paint/invalidation/compositing/scroll-fixed-squahed-layer.html`
- `paint/invalidation/compositing/clipping-should-not-repaint-composited-descendants.html`
- `paint/invalidation/compositing/subpixel-offset-scaled-will-change-transform.html`
- `paint/invalidation/compositing/composited-overlay-scrollbars-scrollbar-color-repaint.html`
- `paint/invalidation/compositing/absolute-to-static-with-clip.html`
- `paint/invalidation/compositing/squashing-inside-preserve-3d-element.html`
- `paint/invalidation/compositing/composited-layers-move-in-subpixels.html`
- `paint/invalidation/compositing/background-attachment-local-composited.html`
- `paint/invalidation/compositing/repaint-squashed-layer-in-rect.html`
- `paint/invalidation/compositing/column-span-under-composited-column-child.html`
- `paint/invalidation/compositing/pointer-events-composited-scrolling.html`
- `paint/invalidation/compositing/composited-non-stacking-context-descendant-change-color.html`
- `paint/invalidation/compositing/composited-inline-change-text-data-keep-geometry.html`
- `paint/invalidation/compositing/requires-backing-repaint.html`
- `paint/invalidation/compositing/dont-invalidate-root-layer-when-composited-layer-becomes-visible.html`
- `paint/invalidation/compositing/invalidate-paint-in-iframe-in-composited-layer.html`
- `paint/invalidation/compositing/text-color-change.html`
- `paint/invalidation/compositing/float-under-composited-inline.html`
- `paint/invalidation/compositing/become-composited-zero-offset.html`
- `paint/invalidation/compositing/scrolling-neg-z-index-descendants.html`
- `paint/invalidation/compositing/opacity-between-absolute2.html`
- `paint/invalidation/compositing/iframe-inside-squashed-layer.html`
- `paint/invalidation/compositing/inline-repaint-container.html`
- `paint/invalidation/compositing/multi-subsequence-composited.html`
- `paint/invalidation/compositing/stacked-float-under-composited-inline.html`
- `paint/invalidation/compositing/composited-layer-move.html`
- `paint/invalidation/compositing/fixed-pos-with-abs-pos-child-scroll.html`
- `paint/invalidation/compositing/compositing-reason-removed.html`
- `paint/invalidation/compositing/invalidate-when-leaving-squashed-layer.html`
- `paint/invalidation/compositing/should-not-repaint-composited-descendants-on-overflow-change.html`
- `paint/invalidation/compositing/static-to-absolute-with-clip.html`
- `paint/invalidation/compositing/invalidation-for-subpixel-offset-of-squashed-layer.html`
- `paint/invalidation/compositing/transform-style-change.html`
- `paint/invalidation/compositing/child-clipping-mask-layer-resize.html`
- `paint/invalidation/compositing/should-not-repaint-composited-z-index.html`
- `paint/invalidation/compositing/opacity-between-absolute.html`
- `paint/invalidation/compositing/composited-non-stacking-context-not-invalidation-container.html`
- `paint/invalidation/compositing/should-not-clip-composited-overflow-scrolling-layer.html`
- `paint/invalidation/compositing/invalidations-on-composited-layers.html`
- `paint/invalidation/compositing/composited-float-under-composited-inline.html`
- `paint/invalidation/compositing/should-invoke-deferred-compositing.html`
- `paint/invalidation/compositing/should-not-repaint-move-backface-hidden.html`
- `paint/invalidation/compositing/background-attachment-local-equivalent.html`
- `paint/invalidation/compositing/fixed-scroll-in-empty-root-layer.html`
- `paint/invalidation/compositing/fixed-pos-inside-composited-intermediate-layer.html`
- `paint/invalidation/compositing/containing-block-added.html`
- `paint/invalidation/compositing/remove-subframe-composited-nonstacking-ancestor.html`
- `paint/invalidation/compositing/should-not-repaint-scrolling-contents-outline-change.html`
- `paint/invalidation/compositing/iframe-clip-removed.html`
- `paint/invalidation/compositing/newly-composited-on-scroll.html`
- `paint/invalidation/compositing/newly-composited-repaint-rect.html`
- `paint/invalidation/compositing/squash-partial-repaint-inside-squashed-layer.html`
- `paint/invalidation/compositing/shrink-layer.html`
- `paint/invalidation/compositing/content-into-overflow.html`
- `paint/invalidation/compositing/containing-block-added-individual.html`
- `paint/invalidation/compositing/composited-float-under-composited-inline-individual.html`
- `paint/invalidation/compositing/scrolling-without-painting.html`
- `paint/invalidation/compositing/resize-repaint.html`
- `paint/invalidation/compositing/containing-block-removed.html`
- `paint/invalidation/compositing/overflow-into-content.html`
- `paint/invalidation/compositing/updating-scrolling-container.html`
- `paint/invalidation/compositing/should-not-clip-composited-viewport-scrolling-layer.html`
- `paint/invalidation/compositing/should-not-paint-outline-on-foreground-layer.html`
- `paint/invalidation/compositing/resize-squashing-layer-that-needs-full-repaint.html`
- `paint/invalidation/compositing/page-scale-repaint.html`
- `paint/invalidation/compositing/tricky-element-removal-crash.html`
- `paint/invalidation/compositing/remove-squashed-layer-plus-move.html`
- `paint/invalidation/compositing/scroll-fixed-layer-no-content.html`
- `paint/invalidation/compositing/should-not-repaint-composited-opacity.html`
- `paint/invalidation/compositing/repaint-overflow-scrolled-squashed-content.html`
- `paint/invalidation/compositing/composited-iframe-resizer.html`
- `paint/invalidation/compositing/should-not-repaint-composited-transform.html`
- `paint/invalidation/compositing/same-size-invalidation.html`
- `paint/invalidation/compositing/end-of-opacity-transition.html`
- `paint/invalidation/compositing/clipped-layer-size-change.html`
- `paint/invalidation/compositing/clip-change.html`
- `paint/invalidation/compositing/stop-painting-onto-scrolling-contents.html`
- `paint/invalidation/compositing/layer-repaint.html`
- `paint/invalidation/compositing/composited-non-stacking-context-descendant-move.html`
- `paint/invalidation/compositing/chunk-reorder.html`
- `paint/invalidation/compositing/updating-scrolling-container-and-content.html`
- `paint/invalidation/compositing/should-not-repaint-composited-descendants.html`
- `paint/invalidation/unavailable-plugin-crash.html`
- `paint/invalidation/background/local-attachment-background-li-crash.html`
- `paint/invalidation/background/viewport-gradient-background-html-move-overflow.html`
- `paint/invalidation/background/background-currentColor-repaint.html`
- `paint/invalidation/background/no-repaint-for-composited-background-attachment-fixed.html`
- `paint/invalidation/background/html-background-image-content-box.html`
- `paint/invalidation/background/background-resize-width.html`
- `paint/invalidation/background/background-image-paint-invalidation-large-abspos-div.html`
- `paint/invalidation/background/composited-background-on-both-layers.html`
- `paint/invalidation/background/body-background-image.html`
- `paint/invalidation/background/viewport-gradient-background-html-resize.html`
- `paint/invalidation/background/background-no-longer-obscured-after-loading.html`
- `paint/invalidation/background/no-repaint-for-solid-color-background-attachment-fixed.html`
- `paint/invalidation/background/background-size-auto-with-gradient-and-height-changes.html`
- `paint/invalidation/background/background-attachment-fixed-scrolled.html`
- `paint/invalidation/background/gradient-currentcolor.html`
- `paint/invalidation/background/background-shorthand-with-gradient-and-height-changes.html`
- `paint/invalidation/background/background-scaling.html`
- `paint/invalidation/background/background-image-paint-invalidation.html`
- `paint/invalidation/background/backgroundSizeRepaint.html`
- `paint/invalidation/background/multiple-backgrounds-style-change.html`
- `paint/invalidation/background/animated-svg-background-offscreen-firstline.html`
- `paint/invalidation/background/viewport-gradient-background-html-resize-overflow.html`
- `paint/invalidation/background/background-resize-height.html`
- `paint/invalidation/background/background-image-paint-invalidation-small-document.html`
- `paint/invalidation/background/background-attachment-local-repaint.html`
- `paint/invalidation/background/html-background-image-change-size.html`
- `paint/invalidation/background/background-blend-mode-image-color-dynamic.html`
- `paint/invalidation/background/background-misaligned.html`
- `paint/invalidation/background/change-text-content-and-background-color.html`
- `paint/invalidation/background/full-viewport-repaint-for-background-attachment-fixed.html`
- `paint/invalidation/background/background-generated.html`
- `paint/invalidation/background/obscured-background-no-repaint.html`
- `paint/invalidation/ruby-flipped-blocks.html`
- `paint/invalidation/under-invalidation-checking-oom.html`
- `paint/invalidation/bugzilla-6473.html`
- `paint/invalidation/clip/replaced-clipped-positioned-not-wrong-incremental-repainting.html`
- `paint/invalidation/clip/intermediate-layout-position-clip.html`
- `paint/invalidation/clip/background-clip-text.html`
- `paint/invalidation/clip/repaint-subsequence-on-ancestor-clip-change.html`
- `paint/invalidation/clip/mask-clip-change-stacking-child.html`
- `paint/invalidation/clip/subtree-root-clip-3.html`
- `paint/invalidation/clip/clip-flex-text.html`
- `paint/invalidation/clip/css-clip-change-stacking-child.html`
- `paint/invalidation/clip/subtree-root-clip.html`
- `paint/invalidation/clip/repaint-subsequence-on-ancestor-clip-change-complex.html`
- `paint/invalidation/clip/clip-path-resize.html`
- `paint/invalidation/clip/clip-path-in-mask-layer.html`
- `paint/invalidation/clip/outline-clip-change.html`
- `paint/invalidation/clip/clipped-relative.html`
- `paint/invalidation/clip/clip-with-transform-resize.html`
- `paint/invalidation/clip/repaint-tile-clipped.html`
- `paint/invalidation/clip/background-clip-content-box-repaint.html`
- `paint/invalidation/clip/clip-with-layout-delta.html`
- `paint/invalidation/clip/clip-path-constant-repaint.html`
- `paint/invalidation/clip/control-clip.html`
- `paint/invalidation/clip/caret-ancestor-clip-change.html`
- `paint/invalidation/clip/resize-with-border-clipped.html`
- `paint/invalidation/clip/subtree-root-clip-2.html`
- `paint/invalidation/clip/clip-unclip-and-change.html`
- `paint/invalidation/clip/clip-between-changed-transforms.html`
- `paint/invalidation/invalidate-invisible-element.html`
- `paint/invalidation/frame-move-keep-content-location.html`
- `paint/invalidation/gradients-em-stops-repaint.html`
- `paint/invalidation/insert-frame.html`
- `paint/invalidation/css-grid-layout/grid-item-z-index-change-repaint.html`
- `paint/invalidation/css-grid-layout/grid-item-change-column-repaint.html`
- `paint/invalidation/css-grid-layout/align-self-change-from-baseline.html`
- `paint/invalidation/css-grid-layout/grid-element-change-columns-repaint.html`
- `paint/invalidation/css-grid-layout/grid-element-change-rows-repaint.html`
- `paint/invalidation/css-grid-layout/align-items-change-from-baseline.html`
- `paint/invalidation/css-grid-layout/align-self-change-to-baseline.html`
- `paint/invalidation/css-grid-layout/scrollable-grid-gap-rule-resize.html`
- `paint/invalidation/css-grid-layout/align-items-change-to-baseline.html`
- `paint/invalidation/css-grid-layout/grid-item-change-row-repaint.html`
- `paint/invalidation/first-line-inline-child.html`
- `paint/invalidation/quotes.html`
- `paint/invalidation/float-in-new-block-with-layout-delta.html`
- `paint/invalidation/subpixel-shadow-included-in-invalidation.html`
- `paint/invalidation/push-block-with-first-line.html`
- `paint/invalidation/make-children-non-inline.html`
- `paint/invalidation/animation/opacity-animation.html`
- `paint/invalidation/animation/transform-animation.html`
- `paint/invalidation/video-play-no-source-under-invalidation.html`
- `paint/invalidation/box/border-radius-repaint.html`
- `paint/invalidation/box/border-image-outset-add-repaint.html`
- `paint/invalidation/box/margin.html`
- `paint/invalidation/box/border-repaint-glitch.html`
- `paint/invalidation/box/box-shadow-change-repaint.html`
- `paint/invalidation/box/negative-shadow-box-expand.html`
- `paint/invalidation/box/border-box-sizing-invalidation.html`
- `paint/invalidation/box/border-image-outset-change-repaint.html`
- `paint/invalidation/box/box-sizing-border-keeping-size.html`
- `paint/invalidation/box/invalidate-box-shadow-currentColor.html`
- `paint/invalidation/box/negative-shadow-box-shrink.html`
- `paint/invalidation/box/box-inline-resize.html`
- `paint/invalidation/box/border-current-color.html`
- `paint/invalidation/box/box-sizing-padding-keeping-size.html`
- `paint/invalidation/box/border-radius-without-border.html`
- `paint/invalidation/box/border-radius-repaint-2.html`
- `paint/invalidation/box/shadow-box-resize-writing-mode.html`
- `paint/invalidation/box/box-shadow-dynamic.html`
- `paint/invalidation/box/shadow-box-resize.html`
- `paint/invalidation/box/padding-border-keeping-border-box-and-content-box.html`
- `paint/invalidation/box/hover-pseudo-borders.html`
- `paint/invalidation/box/box-sizing.html`
- `paint/invalidation/box/resize-with-border.html`
- `paint/invalidation/box/hover-pseudo-borders-whitespace.html`
- `paint/invalidation/box/padding-keeping-visual-size.html`
- `paint/invalidation/box/box-shadow-add-repaint.html`
- `paint/invalidation/box/box-shadow-inset-repaint.html`
- `paint/invalidation/box/padding-keeping-content-size.html`
- `paint/invalidation/percent-minheight-resize.html`
- `paint/invalidation/forms/textarea-set-disabled.html`
- `paint/invalidation/forms/details-marker-color-change.html`
- `paint/invalidation/forms/textarea-caret.html`
- `paint/invalidation/forms/slider-thumb-drag-release.html`
- `paint/invalidation/forms/button-checkbox-click-method-repaint.html`
- `paint/invalidation/forms/select-option-background-color.html`
- `paint/invalidation/forms/textarea-custom-resizer.html`
- `paint/invalidation/forms/slider-thumb-float.html`
- `paint/invalidation/forms/textarea-resize-property-change.html`
- `paint/invalidation/forms/textarea-appearance-none-resize-handle.html`
- `paint/invalidation/flexbox/repaint-rtl-column.html`
- `paint/invalidation/flexbox/align-content-distribution-change-grid.html`
- `paint/invalidation/flexbox/justify-self-change.html`
- `paint/invalidation/flexbox/align-self-change-keeping-geometry-grid.html`
- `paint/invalidation/flexbox/justify-self-change-keeping-geometry.html`
- `paint/invalidation/flexbox/align-self-change-grid.html`
- `paint/invalidation/flexbox/align-content-change.html`
- `paint/invalidation/flexbox/repaint-during-resize-no-flex.html`
- `paint/invalidation/flexbox/align-self-change.html`
- `paint/invalidation/flexbox/justify-items-legacy-change.html`
- `paint/invalidation/flexbox/remove-inline-block-descendant-of-flex.html`
- `paint/invalidation/flexbox/repaint-on-margin-change.html`
- `paint/invalidation/flexbox/repaint-column-reverse.html`
- `paint/invalidation/flexbox/align-items-change.html`
- `paint/invalidation/flexbox/repaint-on-layout.html`
- `paint/invalidation/flexbox/align-self-change-keeping-geometry.html`
- `paint/invalidation/flexbox/scrollable-flex-gap-rule-resize.html`
- `paint/invalidation/flexbox/justify-content-distribution-change-grid.html`
- `paint/invalidation/flexbox/align-content-change-keeping-geometry.html`
- `paint/invalidation/flexbox/align-content-change-no-flex.html`
- `paint/invalidation/flexbox/repaint-opacity-change.html`
- `paint/invalidation/flexbox/align-self-change-no-flex.html`
- `paint/invalidation/flexbox/scrollbars-changed.html`
- `paint/invalidation/flexbox/repaint.html`
- `paint/invalidation/flexbox/justify-content-change.html`
- `paint/invalidation/flexbox/justify-items-change.html`
- `paint/invalidation/multicol/column-float-under-stacked-inline.html`
- `paint/invalidation/multicol/multicol-resize-with-rule.html`
- `paint/invalidation/multicol/multicol-as-paint-container.html`
- `paint/invalidation/multicol/multicol-spanner-background-color.html`
- `paint/invalidation/multicol/multicol-with-block.html`
- `paint/invalidation/multicol/scrollable-multicol-column-rule-resize.html`
- `paint/invalidation/multicol/multicol-relpos-with-abspos.html`
- `paint/invalidation/multicol/multicol-nested.html`
- `paint/invalidation/multicol/multicol-with-text.html`
- `paint/invalidation/multicol/multicol-with-abspos.html`
- `paint/invalidation/multicol/multicol-with-inline.html`
- `paint/invalidation/multicol/multicol-repaint.html`
- `paint/invalidation/multicol/multicol-with-overflowing-block-rl.html`
- `paint/invalidation/multicol/multicol-with-abspos-in-relpos.html`
- `paint/invalidation/multicol/column-rule-change.html`
- `paint/invalidation/multicol/multicol-with-relpos.html`
- `paint/invalidation/multicol/column-rules-fixed-height.html`
- `paint/invalidation/multicol/multicol-rule-actual-columns-change.html`
- `paint/invalidation/filters/effect-reference-repaint-displacement.html`
- `paint/invalidation/filters/effect-reference-repaint-morphology.html`
- `paint/invalidation/filters/filter-invalidation-with-composited-container-change.html`
- `paint/invalidation/filters/effect-reference-repaint-primitive-attr-removal.html`
- `paint/invalidation/filters/filter-repaint-accelerated-on-accelerated-filter.html`
- `paint/invalidation/filters/effect-reference-repaint-morphology-xonly.html`
- `paint/invalidation/filters/filter-on-html-element-with-fixed-position-child.html`
- `paint/invalidation/filters/effect-reference-repaint-morphology-yonly.html`
- `paint/invalidation/filters/filter-invalidation-after-display.html`
- `paint/invalidation/filters/effect-reference-repaint-composite-1.html`
- `paint/invalidation/filters/effect-reference-repaint-composite-3.html`
- `paint/invalidation/filters/effect-reference-repaint-composite-5.html`
- `paint/invalidation/filters/effect-reference-repaint-composite-6.html`
- `paint/invalidation/filters/effect-reference-repaint-primitive-attr-mutation.html`
- `paint/invalidation/filters/effect-reference-repaint-offset.html`
- `paint/invalidation/filters/effect-reference-repaint-composite-2.html`
- `paint/invalidation/filters/effect-reference-repaint-gaussianblur-yonly.html`
- `paint/invalidation/filters/effect-reference-repaint-gaussianblur.html`
- `paint/invalidation/filters/effect-reference-repaint-lighting.html`
- `paint/invalidation/filters/effect-reference-repaint-primitive-removed.html`
- `paint/invalidation/filters/filter-invalidation-positioned-child.html`
- `paint/invalidation/filters/effect-reference-repaint-gaussianblur-xonly.html`
- `paint/invalidation/filters/effect-reference-repaint-composite-4.html`
- `paint/invalidation/filters/effect-reference-repaint-merge.html`
- `paint/invalidation/outline/outline-repaint-glitch.html`
- `paint/invalidation/outline/outline-containing-image-in-non-standard-mode.html`
- `paint/invalidation/outline/outline-current-color.html`
- `paint/invalidation/outline/outline-become-not-affected-by-descendant.html`
- `paint/invalidation/outline/focus-ring-on-inline-continuation-move.html`
- `paint/invalidation/outline/outline-change-invalidation.html`
- `paint/invalidation/outline/inline-outline-repaint-2.html`
- `paint/invalidation/outline/continuation-after-outline.html`
- `paint/invalidation/outline/focus-ring.html`
- `paint/invalidation/outline/outline-change-repaint.html`
- `paint/invalidation/outline/focus-ring-continuation-move-crash.html`
- `paint/invalidation/outline/focus-ring-for-anchor.html`
- `paint/invalidation/outline/outline-change-offset.html`
- `paint/invalidation/outline/focus-ring-on-continuation-move.html`
- `paint/invalidation/outline/outline-change-continuations.html`
- `paint/invalidation/outline/outline-child-repaint.html`
- `paint/invalidation/outline/outline-not-affected-by-descendant.html`
- `paint/invalidation/outline/outline-change-vertical-rl.html`
- `paint/invalidation/outline/focus-layers.html`
- `paint/invalidation/outline/outline-auto-descendant-transform.html`
- `paint/invalidation/outline/focus-ring-on-child-move.html`
- `paint/invalidation/outline/focus-continuations.html`
- `paint/invalidation/outline/outline-inset.html`
- `paint/invalidation/outline/border-outline-0.html`
- `paint/invalidation/outline/layer-child-outline.html`
- `paint/invalidation/outline/focus-enable-continuations.html`
- `paint/invalidation/outline/focus-ring-for-anchor1.html`
- `paint/invalidation/outline/outline-add-repaint.html`
- `paint/invalidation/outline/outline-shrinking.html`
- `paint/invalidation/outline/outline-become-affected-by-descendant.html`
- `paint/invalidation/outline/outline-continuations.html`
- `paint/invalidation/outline/border-radius-with-outline.html`
- `paint/invalidation/overflow/clipped-overflow-visible-subtree.html`
- `paint/invalidation/overflow/overflow-show.html`
- `paint/invalidation/overflow/resize-child-within-overflow.html`
- `paint/invalidation/overflow/align-self-overflow-change.html`
- `paint/invalidation/overflow/rel-positioned-inline-with-overflow.html`
- `paint/invalidation/overflow/vertical-overflow-same.html`
- `paint/invalidation/overflow/composited-overflow-with-local-background.html`
- `paint/invalidation/overflow/content-into-overflow.html`
- `paint/invalidation/overflow/justify-self-overflow-change.html`
- `paint/invalidation/overflow/opacity-change-on-overflow-float.html`
- `paint/invalidation/overflow/vertical-overflow-parent.html`
- `paint/invalidation/overflow/overflow-clip-subtree-layout.html`
- `paint/invalidation/overflow/overflow-outline-repaint.html`
- `paint/invalidation/overflow/fixed-position-transparency-with-overflow.html`
- `paint/invalidation/overflow/overflow-changed-on-child-of-composited-layer.html`
- `paint/invalidation/overflow/line-overflow.html`
- `paint/invalidation/overflow/float-overflow-right.html`
- `paint/invalidation/overflow/overflow-changed-on-child-of-squashed-layer.html`
- `paint/invalidation/overflow/overflow-into-content.html`
- `paint/invalidation/overflow/inline-vertical-lr-overflow.html`
- `paint/invalidation/overflow/float-overflow.html`
- `paint/invalidation/overflow/repaint-resized-overflow.html`
- `paint/invalidation/overflow/overflow-delete-line.html`
- `paint/invalidation/overflow/inline-overflow.html`
- `paint/invalidation/overflow/vertical-rl-overflow.html`
- `paint/invalidation/overflow/justify-items-overflow-change.html`
- `paint/invalidation/overflow/inline-block-overflow-repaint.html`
- `paint/invalidation/overflow/inline-vertical-rl-overflow.html`
- `paint/invalidation/overflow/vertical-overflow-child.html`
- `paint/invalidation/overflow/composited-overflow-with-negative-offset-outline.html`
- `paint/invalidation/overflow/composited-vertical-rl-overflow.html`
- `paint/invalidation/overflow/erase-overflow.html`
- `paint/invalidation/overflow/overflow-hidden-to-visible.html`
- `paint/invalidation/overflow/inline-box-overflow-repaint.html`
- `paint/invalidation/overflow/composited-overflow-with-borderbox-background.html`
- `paint/invalidation/overflow/overflow-visible-to-hidden.html`
- `paint/invalidation/overflow/trailing-floats-root-line-box-overflow.html`
- `paint/invalidation/overflow/negative-text-indent-with-overflow-hidden.html`
- `paint/invalidation/overflow/overflow-hide.html`
- `paint/invalidation/overflow/align-items-overflow-change.html`
- `paint/invalidation/overflow/composited-overflow-local-background-removed.html`
- `paint/invalidation/image/percent-size-image-resize-container.html`
- `paint/invalidation/image/do-not-paint-below-image-baseline.html`
- `paint/invalidation/image/image-resize.html`
- `paint/invalidation/image/canvas-composite-repaint-by-all-imagesource.html`
- `paint/invalidation/button-spurious-layout-hint.html`
- `paint/invalidation/lines-with-layout-delta.html`
- `paint/invalidation/position/intermediate-layout-position.html`
- `paint/invalidation/position/position-change-keeping-geometry.html`
- `paint/invalidation/position/positioned-list-offset-change-repaint.html`
- `paint/invalidation/position/relative-margin-change-repaint.html`
- `paint/invalidation/position/invalidate-paint-for-fixed-pos-inside-iframe.html`
- `paint/invalidation/position/static-to-positioned.html`
- `paint/invalidation/position/shift-relative-positioned-container-with-image-addition.html`
- `paint/invalidation/position/absolute-position-moved.html`
- `paint/invalidation/position/fixed-to-relative-position-with-absolute-child.html`
- `paint/invalidation/position/fixed-in-page-scale.html`
- `paint/invalidation/position/fixed-position-layer-moved.html`
- `paint/invalidation/position/text-in-relative-positioned-inline.html`
- `paint/invalidation/position/background-position-no-image.html`
- `paint/invalidation/position/shift-relative-positioned-container-with-image-removal.html`
- `paint/invalidation/position/relative-inline-positioned-movement-repaint.html`
- `paint/invalidation/position/positioned-document-element.html`
- `paint/invalidation/position/fixed.html`
- `paint/invalidation/position/absolute-margin-change-repaint.html`
- `paint/invalidation/position/positioned-great-grandparent-change-location.html`
- `paint/invalidation/position/transform-absolute-in-positioned-container.html`
- `paint/invalidation/position/fixed-position-descendant-paint-offset-right-aligned.html`
- `paint/invalidation/position/fixed-tranformed.html`
- `paint/invalidation/position/layoutstate-invalid-invalidation-inline-relative-positioned.html`
- `paint/invalidation/position/fixed-element-repaint-after-compositing-update.html`
- `paint/invalidation/position/fixed-scale.html`
- `paint/invalidation/position/justify-content-position-change-grid.html`
- `paint/invalidation/position/containing-block-position-change.html`
- `paint/invalidation/position/justify-content-position-change.html`
- `paint/invalidation/position/absolute-position-change-containing-block.html`
- `paint/invalidation/position/abspos-shift-image-incorrect-repaint.html`
- `paint/invalidation/position/absolute-position-and-opacity-changed.html`
- `paint/invalidation/position/fixed-right-bottom-in-page-scale.html`
- `paint/invalidation/position/transform-absolute-child.html`
- `paint/invalidation/position/absolute-display-block-to-none.html`
- `paint/invalidation/position/relative-positioned-movement-repaint.html`
- `paint/invalidation/position/inline-relative-positioned.html`
- `paint/invalidation/position/align-content-position-change-grid.html`
- `paint/invalidation/position/fixed-right-in-page-scale.html`
- `paint/invalidation/position/absolute-position-changed.html`
- `paint/invalidation/position/layout-state-relative.html`
- `paint/invalidation/position/fixed-position-descendant-paint-offset.html`
- `paint/invalidation/position/relayout-fixed-position-after-scale.html`
- `paint/invalidation/position/fixed-position-with-text.html`
- `paint/invalidation/position/fixed-margin-change-repaint.html`
- `paint/invalidation/position/transform-relative-position.html`
- `paint/invalidation/position/block-layout-inline-children-float-positioned.html`
- `paint/invalidation/position/fixed-position-descendant-paint-offset-indirect.html`
- `paint/invalidation/position/absolute-layer-specified-left-or-right-auto-width-moved-vertically.html`
- `paint/invalidation/vertical-align-length2.html`
- `paint/invalidation/crbug-371640.html`
- `paint/invalidation/repaint-overlay/layers-overlay.html`
- `paint/invalidation/repaint-overlay/layers.html`
- `paint/invalidation/bugzilla-5699.html`
- `paint/invalidation/scroll/caret-with-composited-scroll.html`
- `paint/invalidation/scroll/composited-add-resizer.html`
- `paint/invalidation/scroll/invalidate-caret-in-composited-scrolling-container.html`
- `paint/invalidation/scroll/scroll-fixed-layer-with-transformed-parent-layer.html`
- `paint/invalidation/scroll/hover-create-scrollbar-part.html`
- `paint/invalidation/scroll/sticky/invalidate-after-composited-scroll-with-sticky.html`
- `paint/invalidation/scroll/layout-state-scrolloffset3.html`
- `paint/invalidation/scroll/scrollbar-invalidation-on-resize.html`
- `paint/invalidation/scroll/overflow-scroll-after-move.html`
- `paint/invalidation/scroll/repaint-during-scroll-with-zoom.html`
- `paint/invalidation/scroll/scroll-with-transformed-parent-layer.html`
- `paint/invalidation/scroll/overflow-scroll-local-background-text-color-change.html`
- `paint/invalidation/scroll/layout-state-scrolloffset.html`
- `paint/invalidation/scroll/fixed-child-of-transformed-move-after-scroll.html`
- `paint/invalidation/scroll/vertical-scrollbar-shrink-container-width.html`
- `paint/invalidation/scroll/invalidate-after-composited-scroll.html`
- `paint/invalidation/scroll/multi-subsequence-scrolled.html`
- `paint/invalidation/scroll/scrollbar-ancestor-clip-change.html`
- `paint/invalidation/scroll/scrollbar-invalidation-on-resize-with-border.html`
- `paint/invalidation/scroll/scroll-in-transformed-layer.html`
- `paint/invalidation/scroll/fixed-descendant-of-transformed-scrolled.html`
- `paint/invalidation/scroll/vertical-scrollbar-grow-container-width.html`
- `paint/invalidation/scroll/fixed-child-of-transformed-scrolled.html`
- `paint/invalidation/scroll/destroy-overlay-scrollbar.html`
- `paint/invalidation/scroll/overflow-scroll-composited-non-stacking-child.html`
- `paint/invalidation/scroll/composited-iframe-scroll-repaint.html`
- `paint/invalidation/scroll/destroy-composited-scrollbar.html`
- `paint/invalidation/scroll/overflow-hidden-yet-scrolled.html`
- `paint/invalidation/scroll/fixed-with-border-under-composited-absolute-scrolled.html`
- `paint/invalidation/scroll/nested-iframe-scroll-outer.html`
- `paint/invalidation/scroll/overflow-scroll-in-overflow-scroll-scrolled.html`
- `paint/invalidation/scroll/scroll-descendant-with-cached-cliprects.html`
- `paint/invalidation/scroll/fixed-under-composited-absolute-scrolled.html`
- `paint/invalidation/scroll/scrollbar-parts.html`
- `paint/invalidation/scroll/outline-change-scrollable.html`
- `paint/invalidation/scroll/repaint-composited-child-in-scrolled-container.html`
- `paint/invalidation/scroll/outline-change-in-scrollers.html`
- `paint/invalidation/scroll/fixed-and-absolute-position-scrolled.html`
- `paint/invalidation/scroll/fixed-scroll-simple.html`
- `paint/invalidation/scroll/horizontal-scrollbar-grow-container-height.html`
- `paint/invalidation/scroll/inline-style-change-in-scrolled-view.html`
- `paint/invalidation/scroll/scroll-in-clipped-layer.html`
- `paint/invalidation/scroll/nested-fixed-iframe-scrolled.html`
- `paint/invalidation/scroll/overflow-hidden-yet-scrolled-with-custom-scrollbar.html`
- `paint/invalidation/scroll/horizontal-scrollbar-shrink-container-height.html`
- `paint/invalidation/scroll/destroy-scrollbar.html`
- `paint/invalidation/scroll/nested-iframe-scroll-inner.html`
- `paint/invalidation/scroll/fixed-child-of-fixed-move-after-scroll.html`
- `paint/invalidation/scroll/scroll-stacking-context-backface-visiblity-leaves-traces.html`
- `paint/invalidation/scroll/flipped-blocks-writing-mode-scroll.html`
- `paint/invalidation/scroll/iframe-gradient-background-scroll-repaint.html`
- `paint/invalidation/scroll/non-stacking-scroller-with-abspos-descendant.html`
- `paint/invalidation/scroll/layout-state-scrolloffset2.html`
- `paint/invalidation/scroll/scrollbar-damage-and-full-viewport-repaint.html`
- `paint/invalidation/scroll/scroll-fixed-layer-with-no-visible-content.html`
- `paint/invalidation/scroll/iframe-scroll-repaint.html`
- `paint/invalidation/scroll/fixed-under-composited-fixed-scrolled.html`
- `paint/invalidation/scroll/hover-destroy-scrollbar-part.html`
- `paint/invalidation/scroll/fixed-move-after-keyboard-scroll.html`
- `paint/invalidation/scroll/repaint-during-scroll.html`
- `paint/invalidation/scroll/overflow-scroll-body-appear.html`
- `paint/invalidation/scroll/non-stacking-scroller-with-abspos-descendant-indirect.html`
- `paint/invalidation/scroll/fixed-after-scroll.html`
- `paint/invalidation/scroll/fixed-move-after-scroll.html`
- `paint/invalidation/scroll/scrolled-iframe-scrollbar-change.html`
- `paint/invalidation/scroll/iframe-scrollbar-hover.html`
- `paint/invalidation/scroll/document-flipped-blocks-writing-mode-scroll.html`
- `paint/invalidation/scroll/invalidate-after-composited-scroll-of-window.html`
- `paint/invalidation/scroll/scroll-in-fixed-layer.html`
- `paint/invalidation/scroll/line-in-scrolled-clipped-block.html`
- `paint/invalidation/scroll/overflow-auto-in-overflow-auto-scrolled.html`
- `paint/invalidation/scroll/relative-position-under-composited-scroll.html`
- `paint/invalidation/scroll/invalidate-caret-in-non-composited-scrolling-container.html`
- `paint/invalidation/scroll/fixed-scroll-viewport-scroll-hidden.html`
- `paint/invalidation/scroll/overflow-hidden-in-overflow-hidden-scrolled.html`
- `paint/invalidation/scroll/fixed-child-move-after-scroll.html`
- `paint/invalidation/remove-block-after-layout.html`
- `paint/invalidation/text-match-pre-wrapped-text.html`
- `paint/invalidation/paint-invalidation-with-opacity.html`
- `paint/invalidation/subpixel-shadow-zero-size-box-crash.html`
- `paint/invalidation/selection/selection-rl.html`
- `paint/invalidation/selection/block-selection-gap-stale-cache.html`
- `paint/invalidation/selection/invalidation-rect-includes-newline-for-rtl.html`
- `paint/invalidation/selection/selection-change-in-iframe-with-relative-parent.html`
- `paint/invalidation/selection/invalidation-rect-includes-newline-for-vertical-rl.html`
- `paint/invalidation/selection/invalidation-rect-includes-newline.html`
- `paint/invalidation/selection/block-selection-gap-stale-cache-2.html`
- `paint/invalidation/selection/japanese-rl-selection-repaint.html`
- `paint/invalidation/selection/invalidation-rect-includes-newline-for-vertical-lr.html`
- `paint/invalidation/selection/selection-in-composited-scrolling-container.html`
- `paint/invalidation/selection/multiple-body-remove-selection-crash.html`
- `paint/invalidation/selection/selection-within-composited-scroller.html`
- `paint/invalidation/selection/selection-clear-after-move.html`
- `paint/invalidation/selection/repaint-rect-for-vertical-writing-mode-with-positioned-root.html`
- `paint/invalidation/selection/invalidation-rect-with-br-includes-newline.html`
- `paint/invalidation/selection/selection-clear.html`
- `paint/invalidation/selection/text-selection-rect-in-overflow-2.html`
- `paint/invalidation/selection/selection-after-remove.html`
- `paint/invalidation/selection/selection-repaint.html`
- `paint/invalidation/selection/selection-in-non-composited-scrolling-container.html`
- `paint/invalidation/selection/selection-and-text-repaint.html`
- `paint/invalidation/selection/selection-partial-invalidation-between-blocks.html`
- `paint/invalidation/selection/selection-after-delete.html`
- `paint/invalidation/force-dark-mode.html`
- `paint/invalidation/update-visual-rects-after-compositing-change.html`
- `paint/invalidation/subpixel-shadow-move.html`
- `paint/invalidation/caret-outside-block.html`
- `paint/invalidation/table/cached-change-cell-border-color.html`
- `paint/invalidation/table/collapsed-border-cell-change-width-composited-cell.html`
- `paint/invalidation/table/invisible-col-visible-td.html`
- `paint/invalidation/table/cached-change-col-border-width.html`
- `paint/invalidation/table/table-outer-border.html`
- `paint/invalidation/table/scroll-relative-table-inside-table-cell.html`
- `paint/invalidation/table/composited-table-cell-container-background.html`
- `paint/invalidation/table/table-overflow-auto-in-overflow-auto-scrolled.html`
- `paint/invalidation/table/repaint-table-row-in-composited-document.html`
- `paint/invalidation/table/collapsed-border-cell-change-width-composited-row.html`
- `paint/invalidation/table/table-col-background.html`
- `paint/invalidation/table/border-collapse-change-collapse-to-separate.html`
- `paint/invalidation/table/composited-table-row.html`
- `paint/invalidation/table/table-cell-collapsed-border.html`
- `paint/invalidation/table/collapsed-border-cell-change-width-composited-section.html`
- `paint/invalidation/table/table-extra-bottom-grow.html`
- `paint/invalidation/table/cached-change-cell-sl-border-color.html`
- `paint/invalidation/table/cached-change-cell-border-width.html`
- `paint/invalidation/table/table-section-overflow.html`
- `paint/invalidation/table/table-cell-become-visible-using-row-background.html`
- `paint/invalidation/table/cached-change-colgroup-border-color.html`
- `paint/invalidation/table/cached-change-col-border-color.html`
- `paint/invalidation/table/cached-change-row-border-color.html`
- `paint/invalidation/table/resize-table-repaint-vertical-align-cell.html`
- `paint/invalidation/table/table-collapsed-border.html`
- `paint/invalidation/table/container-backgrounds-on-cell-resize.html`
- `paint/invalidation/table/display-table-row-crash.html`
- `paint/invalidation/table/cached-69296.html`
- `paint/invalidation/table/collapsed-border-cell-resize.html`
- `paint/invalidation/table/resize-table-row-repaint.html`
- `paint/invalidation/table/caret-contenteditable-content-after.html`
- `paint/invalidation/table/table-overflow-scroll-in-overflow-scroll-scrolled.html`
- `paint/invalidation/table/row-change-background-rowspan-cell.html`
- `paint/invalidation/table/table-cell-overflow.html`
- `paint/invalidation/table/block-selection-gap-in-table-cell.html`
- `paint/invalidation/table/border-collapse-change-separate-to-collapse.html`
- `paint/invalidation/table/collapsed-border-cell-change-width.html`
- `paint/invalidation/table/table-col-background-offset.html`
- `paint/invalidation/table/table-writing-modes-v.html`
- `paint/invalidation/table/cached-change-tbody-border-color.html`
- `paint/invalidation/table/table-row.html`
- `paint/invalidation/table/collapsed-border-change-rowspan.html`
- `paint/invalidation/table/dynamic-table-vertical-alignment-change.html`
- `paint/invalidation/table/cached-change-colgroup-border-width.html`
- `paint/invalidation/table/animated-row-background.html`
- `paint/invalidation/table/scroll-inside-table-cell.html`
- `paint/invalidation/table/table-row-bg-change.html`
- `paint/invalidation/table/replace-col.html`
- `paint/invalidation/table/table-hover-on-link.html`
- `paint/invalidation/table/add-table-overpaint.html`
- `paint/invalidation/table/table-with-padding-row-invalidation.html`
- `paint/invalidation/table/table-cell-vertical-overflow.html`
- `paint/invalidation/table/input-overflow-in-table.html`
- `paint/invalidation/table/cached-cell-append.html`
- `paint/invalidation/table/cached-change-table-border-color.html`
- `paint/invalidation/table/fixed-table-overflow-zindex.html`
- `paint/invalidation/table/cached-change-table-border-width.html`
- `paint/invalidation/table/fixed-table-overflow.html`
- `paint/invalidation/table/fixed-table-cell.html`
- `paint/invalidation/table/table-overflow-hidden-in-overflow-hidden-scrolled.html`
- `paint/invalidation/table/composited-cell-collapsed-border-add-anonymous.html`
- `paint/invalidation/table/invisible-tr-visible-td.html`
- `paint/invalidation/table/cached-change-row-border-width.html`
- `paint/invalidation/table/table-section-visual-overflow.html`
- `paint/invalidation/table/resize-table-repaint-percent-size-cell.html`
- `paint/invalidation/table/invisible-tbody-visible-td.html`
- `paint/invalidation/table/table-cell-move.html`
- `paint/invalidation/table/cached-cell-remove.html`
- `paint/invalidation/table/table-shrink-row-repaint.html`
- `paint/invalidation/table/collapsed-border-current-color.html`
- `paint/invalidation/table/table-section-repaint.html`
- `paint/invalidation/table/cached-change-tbody-border-width.html`
- `paint/invalidation/table/invalidate-cell-in-row-with-offset.html`
- `paint/invalidation/table/table-writing-modes-h.html`
- `paint/invalidation/table/table-two-pass-layout-overpaint.html`
- `paint/invalidation/table/collapsed-border-cell-visibility.html`
- `paint/invalidation/create-layer-repaint.html`
- `paint/invalidation/reflection/scroll-fixed-layer-with-reflection.html`
- `paint/invalidation/reflection/reflection-resize.html`
- `paint/invalidation/reflection/reflection-redraw.html`
- `paint/invalidation/reflection/reflection-invalidation-positioned-child.html`
- `paint/invalidation/reflection/scroll-fixed-reflected-layer.html`
- `paint/invalidation/reflection/reflection-invalidation-after-display.html`
- `paint/invalidation/reflection/reflection-with-rotation.html`
- `paint/invalidation/reflection/scroll-absolute-layer-with-reflection.html`
- `paint/invalidation/caret-color-inline.html`
- `paint/invalidation/transform/subtree-layoutstate-transform.html`
- `paint/invalidation/transform/transform-disable-layoutstate.html`
- `paint/invalidation/transform/percentage-transform-paint-offset.html`
- `paint/invalidation/transform/scale-zero-to-non-zero.html`
- `paint/invalidation/transform/resize-skewed.html`
- `paint/invalidation/transform/rotated-subpixel.html`
- `paint/invalidation/transform/transform-replaced-shadows.html`
- `paint/invalidation/transform/caret-with-transformation.html`
- `paint/invalidation/transform/transform-inline-layered-child.html`
- `paint/invalidation/transform/invalidation-with-scale-transform.html`
- `paint/invalidation/transform/subpixel-offset-scaled-transform.html`
- `paint/invalidation/transform/transform-layout-repaint.html`
- `paint/invalidation/transform/add-transform-repaint-descendants.html`
- `paint/invalidation/transform/transform-translate.html`
- `paint/invalidation/transform/transform-rotate-and-remove.html`
- `paint/invalidation/transform/transform-repaint-descendants.html`
- `paint/invalidation/transform/change-transform.html`
- `paint/invalidation/window-resize/window-resize-no-layout-change2.html`
- `paint/invalidation/window-resize/window-resize-background-image-fixed-centered-composited.html`
- `paint/invalidation/window-resize/window-resize-positioned-bottom.html`
- `paint/invalidation/window-resize/window-resize-background-image-non-fixed.html`
- `paint/invalidation/window-resize/window-resize-child-background-image-fixed-tiled.html`
- `paint/invalidation/window-resize/window-resize-background-image-fixed-centered.html`
- `paint/invalidation/window-resize/window-resize-child-background-image-fixed-centered.html`
- `paint/invalidation/window-resize/window-resize-centered-inline-under-fixed-pos.html`
- `paint/invalidation/window-resize/window-resize-positioned-percent-top.html`
- `paint/invalidation/window-resize/window-resize-media-query.html`
- `paint/invalidation/window-resize/window-resize-no-layout-change1.html`
- `paint/invalidation/window-resize/window-resize-viewport-percent.html`
- `paint/invalidation/window-resize/window-resize-frameset.html`
- `paint/invalidation/window-resize/window-resize-background-image-fixed-scrolling-contents.html`
- `paint/invalidation/window-resize/window-resize-vertical-writing-mode.html`
- `paint/invalidation/window-resize/window-resize-percent-width-height.html`
- `paint/invalidation/window-resize/window-resize-background-image-fixed-generated.html`
- `paint/invalidation/window-resize/window-resize-percent-html.html`
- `paint/invalidation/caret-color.html`
- `paint/invalidation/caret-change-paint-offset-keep-visual.html`
- `paint/invalidation/move-caret-in-container-change-paint-offset-keep-visual.html`
- `paint/invalidation/bugzilla-6278.html`
- `paint/invalidation/opacity-from-zero-to-non-zero.html`
- `paint/invalidation/repaint-subrect-grid.html`
- `paint/invalidation/4776765.html`
- `paint/invalidation/invisible-objects.html`
- `paint/invalidation/inline-block-resize.html`
- `paint/invalidation/remove-inline-layer-after-layout.html`
- `paint/invalidation/invalidation-on-foreground-graphics-layer.html`
- `paint/invalidation/background-obscured-change-invalidate.html`
- `paint/invalidation/text-emphasis-h.html`
- `paint/invalidation/overlay-scrollbars-scrollbar-color-repaint.html`
- `paint/invalidation/repaint-in-iframe.html`
- `paint/invalidation/text-emphasis-v.html`
- `paint/invalidation/vertical-align1.html`
- `paint/invalidation/block-layout-inline-children-replaced.html`
- `paint/invalidation/layer-full-repaint.html`
- `paint/invalidation/shadow-multiple.html`
- `paint/invalidation/document-canvas-remove-document-element.html`
- `paint/invalidation/layer-hide-when-needs-layout.html`
- `paint/invalidation/resize-mask.html`
- `paint/invalidation/crbug-371640-2.html`
- `paint/invalidation/search-field-cancel.html`
- `paint/invalidation/non-text-link-invalidation-optimization.html`
- `paint/invalidation/block-shift-repaint.html`
- `paint/invalidation/crbug-371640-3.html`
- `paint/invalidation/empty-object-move-and-resize.html`
- `paint/invalidation/offset-change-wrong-invalidation-with-float.html`
- `paint/invalidation/stacking-context-lost.html`
- `paint/invalidation/stacked-diacritics.html`
- `paint/invalidation/invalidations-in-iframe.html`
- `paint/invalidation/sub-frame-svg-background.html`
- `paint/invalidation/layer-visibility.html`
- `paint/invalidation/list-marker-move.html`
- `paint/invalidation/crbug-371640-4.html`
- `paint/invalidation/repaint-descandant-on-ancestor-layer-move.html`
- `paint/invalidation/requestAnimation-translation-leave-traces.html`
- `paint/invalidation/paint-caret-in-div-with-negative-indent.html`
- `paint/invalidation/remove-anonymous-block-crash.html`
- `paint/invalidation/text-match.html`
- `paint/invalidation/mask-image.html`
- `paint/invalidation/absolute-with-transform-move.html`
- `paint/invalidation/video-paint-invalidation.html`
- `paint/invalidation/caret-scrolled.html`
- `paint/invalidation/repaint-on-style-change.html`
- `paint/invalidation/block-no-inflow-children.html`
- `paint/invalidation/text-match-transparent-text.html`
- `paint/invalidation/canvas-resize.html`
- `paint/invalidation/caret-composited-scrolled.html`
- `paint/invalidation/vertical-align-length1.html`
- `paint/invalidation/change-clip-composited-layer.html`
- `paint/invalidation/text-line-clamp-truncation.html`
- `paint/invalidation/resize-iframe-text.html`
- `paint/invalidation/renderer-destruction-by-invalidateSelection-crash.html`
- `paint/invalidation/repaint-across-writing-mode-boundary.html`
- `paint/invalidation/in-scaled-iframe.html`
- `paint/invalidation/scale-page-shrink.html`
- `paint/invalidation/remove-inline-after-layout.html`
- `paint/invalidation/bugzilla-7235.html`
- `paint/invalidation/list-marker-2.html`
- `paint/invalidation/canvas-putImageData.html`
- `paint/invalidation/caret-subpixel.html`
- `paint/invalidation/invalidate-when-removing-paint-layer.html`
- `paint/invalidation/invalidate-caret-before-text-node-update.html`
- `paint/invalidation/mix-blend-mode-separate-stacking-context.html`
- `paint/invalidation/raster-under-invalidation-checking.html`
- `paint/invalidation/first-line-with-first-letter.html`
- `paint/invalidation/bugzilla-6388.html`
- `paint/invalidation/inline-reflow.html`
- `paint/invalidation/float-offscreen.html`
- `paint/invalidation/cull-rect-change-crash.html`
- `paint/invalidation/multi-layout-one-frame.html`
- `paint/invalidation/paint-invalidation-with-reparent-across-frame-boundaries.html`
- `paint/invalidation/bugzilla-3509.html`
- `paint/invalidation/button-inner-no-repaint.html`
- `paint/invalidation/collapse-anonymous-block-child.html`
- `paint/invalidation/display-contents-custom-highlight-click.html`
- `paint/invalidation/inline-color-change.html`
- `paint/invalidation/text-append-dirty-lines.html`
- `paint/invalidation/invalidate-descendants-when-receiving-paint-layer.html`
- `paint/invalidation/invalidation-with-zero-size-object.html`
- `paint/invalidation/details-open-repaint.html`
- `paint/invalidation/4774354.html`
- `paint/invalidation/invalidate-when-receiving-paint-layer.html`
- `paint/invalidation/set-text-content-same.html`
- `paint/invalidation/float-new-in-block.html`
- `paint/invalidation/vertical-rl-as-paint-container.html`
- `paint/invalidation/mask-box-image.html`
- `paint/invalidation/overhanging-float-detach-repaint.html`
- `paint/invalidation/iframe-rounding.html`
- `paint/invalidation/float-move-during-layout.html`
- `paint/invalidation/vertical-align2.html`
- `fast/css/getComputedStyle/computed-style-transform-value.html`
- `fast/css/getComputedStyle/computed-style-percentage-top-with-position.html`
- `fast/css/getComputedStyle/getComputedStyle-length-unit.html`
- `fast/css/getComputedStyle/getComputedStyle-border-style-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-background-position.html`
- `fast/css/getComputedStyle/getComputedStyle-padding-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-first-letter-first-line-hover.html`
- `fast/css/getComputedStyle/computed-style-mask-box-image.html`
- `fast/css/getComputedStyle/getComputedStyle-background-shorthand.html`
- `fast/css/getComputedStyle/computed-style-cross-fade.html`
- `fast/css/getComputedStyle/getComputedStyle-text-decoration.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-length.html`
- `fast/css/getComputedStyle/getComputedStyle-backgroundImage.html`
- `fast/css/getComputedStyle/font-family-fallback-reset.html`
- `fast/css/getComputedStyle/getComputedStyle-border-spacing.html`
- `fast/css/getComputedStyle/zoom-on-display-none.html`
- `fast/css/getComputedStyle/getComputedStyle-all.html`
- `fast/css/getComputedStyle/getComputedStyle-with-pseudo-element-without-renderer.html`
- `fast/css/getComputedStyle/computed-style-non-element-parameter.html`
- `fast/css/getComputedStyle/getComputedStyle-transform.html`
- `fast/css/getComputedStyle/getComputedStyle-background-size.html`
- `fast/css/getComputedStyle/getComputedStyle-zoom-and-background-size.html`
- `fast/css/getComputedStyle/pending-stylesheet.html`
- `fast/css/getComputedStyle/getComputedStyle-overscrollBehavior-serialization.html`
- `fast/css/getComputedStyle/getComputedStyle-outline-offset.html`
- `fast/css/getComputedStyle/computed-style-font-family.html`
- `fast/css/getComputedStyle/getComputedStyle-zIndex-non-auto.html`
- `fast/css/getComputedStyle/counter-reset-with-initial.html`
- `fast/css/getComputedStyle/getComputedStyle-border-width.html`
- `fast/css/getComputedStyle/getComputedStyle-exceptions.html`
- `fast/css/getComputedStyle/computed-style-percentage-top-with-position-inline.html`
- `fast/css/getComputedStyle/computed-style-negative-top.html`
- `fast/css/getComputedStyle/computed-style-border-image.html`
- `fast/css/getComputedStyle/computed-style-font-family-monospace.html`
- `fast/css/getComputedStyle/getComputedStyle-with-before-element.html`
- `fast/css/getComputedStyle/getComputedStyle-resolved-values.html`
- `fast/css/getComputedStyle/getComputedStyle-borderRadius-2.html`
- `fast/css/getComputedStyle/computed-style-grid-layout.html`
- `fast/css/getComputedStyle/getComputedStyle-text-overflow.html`
- `fast/css/getComputedStyle/computed-style-cursor.html`
- `fast/css/getComputedStyle/getComputedStyle-border-color-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-auto.html`
- `fast/css/getComputedStyle/computed-style-redistribution.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-percentage.html`
- `fast/css/getComputedStyle/getComputedStyle-use-computedFontSize-lineHeight.html`
- `fast/css/getComputedStyle/computed-style-empty-font-family.html`
- `fast/css/getComputedStyle/computed-style-font.html`
- `fast/css/getComputedStyle/getComputedStyle-background-position-calc.html`
- `fast/css/getComputedStyle/getComputedStyle-with-pseudo-element.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-shorthand.html`
- `fast/css/getComputedStyle/computed-style-with-zoom.html`
- `fast/css/getComputedStyle/getComputedStyle-border-box.html`
- `fast/css/getComputedStyle/getComputedStyle-list-style-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-border-image-slice.html`
- `fast/css/getComputedStyle/getComputedStyle-outline-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-backgroundColor-serialization.html`
- `fast/css/getComputedStyle/getComputedStyle-z-index-inherit.html`
- `fast/css/getComputedStyle/getComputedStyle-webkit-columns-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-column-rule.html`
- `fast/css/getComputedStyle/getComputedStyle-relayout.html`
- `fast/css/getComputedStyle/getComputedStyle-height.html`
- `fast/css/getComputedStyle/computed-style-recalc.html`
- `fast/css/getComputedStyle/invalid-url-double-recalc-serialization.html`
- `fast/css/getComputedStyle/getComputedStyle-border-shorthand.html`
- `fast/css/getComputedStyle/computed-style-properties.html`
- `fast/css/getComputedStyle/getComputedStyle-border-radius-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-border-image.html`
- `fast/css/getComputedStyle/computed-style-select-overflow.html`
- `fast/css/getComputedStyle/counterIncrement-without-counter.html`
- `fast/css/getComputedStyle/computed-style-page-break-inside.html`
- `fast/css/getComputedStyle/computed-style-clip.html`
- `fast/css/getComputedStyle/getComputedStyle-borderRadius.html`
- `fast/css/getComputedStyle/getComputedStyle-absolute-child-with-percent-left-inside-relative-parent.html`
- `fast/css/getComputedStyle/computed-style-display-none.html`
- `fast/css/getComputedStyle/counter-reset-with-none.html`

</details>

### Security review: Passed

- The new parsers (marklines tokens, linestart, and the line fragment) use WTF String find/rfind/substr and bounded index loops over the string's own length, with digit runs capped at 18 so int64 arithmetic can't overflow; the fragment is decoded with the existing DecodeUrlEscapeSequences.
- The only new state is a GarbageCollected `Supplement<Document>` holding a traced `Member<Element>` and two integers.
- Painting and layout only read the DOM and styles; style is resolved through the existing pseudo-element style cache, and nothing runs script.
- Scrolling uses the existing ScrollRectToVisible with cross_origin_boundaries off, so a line link never scrolls ancestor frames across origins.
- No IPC, no fetching.
- Every hook is behind RuntimeEnabledFeatures::LineNumbersEnabled(), and the selectors don't parse with it off.

Ran 2026-12-30 05:56 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Not passed**: 141/148 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: New failures: wpt_internal/line-numbers/edge-cases.html, wpt_internal/line-numbers/reftests/marks-cascade.html, wpt_internal/line-numbers/reftests/marks-image.html, wpt_internal/line-numbers/reftests/marks-inline.html, wpt_internal/line-numbers/reftests/marks-text-style.html, wpt_internal/line-numbers/reftests/numbers-scroll.html, wpt_internal/line-numbers/reftests/numbers-style.html, wpt_internal/line-numbers/reftests/numbers-vertical.html, wpt_internal/line-numbers/reftests/numbers.html, wpt_internal/line-numbers/reftests/target-inline.html. 37 of the patch's 47 own web test files pass.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/line-numbers`.

Ran 2026-12-26 05:35 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

56 tests: 39 passed, 17 failed.

### Didn't pass or didn't run

- `line-numbers/tests/reftests/marks-cascade.html`: **failed** (0/1 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like marks-cascade-ref.html
  The screenshots differ in 190 places.</pre>

  </details>
- `wpt_internal/line-numbers/reftests/numbers-vertical.html`: **failed** (FAIL). The picture didn't match its reference.
- `wpt_internal/line-numbers/reftests/numbers-style.html`: **failed** (FAIL). The picture didn't match its reference.
- `wpt_internal/line-numbers/reftests/numbers-scroll.html`: **failed** (FAIL). The picture didn't match its reference.
- `wpt_internal/line-numbers/reftests/marks-text-style.html`: **failed** (FAIL). The picture didn't match its reference.
- `wpt_internal/line-numbers/reftests/marks-inline.html`: **failed** (FAIL). The picture didn't match its reference.
- `wpt_internal/line-numbers/reftests/marks-image.html`: **failed** (FAIL). The picture didn't match its reference.
- `wpt_internal/line-numbers/reftests/numbers.html`: **failed** (FAIL). The picture didn't match its reference.
- `wpt_internal/line-numbers/reftests/marks-cascade.html`: **failed** (FAIL). The picture didn't match its reference.
- `line-numbers/tests/reftests/target-inline.html`: **failed** (0/1 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like target-inline-ref.html
  The screenshots differ in 580 places.</pre>

  </details>
- `line-numbers/tests/reftests/numbers-vertical.html`: **failed** (0/1 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like numbers-vertical-ref.html
  The screenshots differ in 702 places.</pre>

  </details>
- `line-numbers/tests/reftests/numbers-scroll.html`: **failed** (0/1 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like numbers-scroll-ref.html
  The screenshots differ in 721 places.</pre>

  </details>
- `line-numbers/tests/reftests/marks-text-style.html`: **failed** (0/1 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like marks-text-style-ref.html
  The screenshots differ in 1355 places.</pre>

  </details>
- `line-numbers/tests/reftests/marks-inline.html`: **failed** (0/1 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like marks-inline-ref.html
  The screenshots differ in 2079 places.</pre>

  </details>
- `line-numbers/tests/reftests/marks-image.html`: **failed** (0/1 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like marks-image-ref.html
  The screenshots differ in 6040 places.</pre>

  </details>
- `wpt_internal/line-numbers/edge-cases.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] The gutter follows text added and removed by script
    assert_greater_than: the gutter is wider when a tenth line makes the last number two digits (#rendering-numbers) expected a number greater than 24 but got 20</pre>

  </details>
- `wpt_internal/line-numbers/reftests/target-inline.html`: **failed** (FAIL). The picture didn't match its reference.

<details markdown="1"><summary>39 passed</summary>

- `line-numbers/tests/accessibility.html` (2/2 subtests)
- `line-numbers/tests/contrast.html` (12/12 subtests)
- `line-numbers/tests/copy.https.html` (1/1 subtests)
- `line-numbers/tests/css.html` (13/13 subtests)
- `line-numbers/tests/dom.html` (12/12 subtests)
- `line-numbers/tests/find-in-page.tentative.html` (1/1 subtests)
- `line-numbers/tests/gutter.html` (12/12 subtests)
- `line-numbers/tests/idl.html` (15/15 subtests)
- `line-numbers/tests/interaction.html` (3/3 subtests)
- `line-numbers/tests/lines.html` (17/17 subtests)
- `line-numbers/tests/links.html` (25/25 subtests)
- `line-numbers/tests/reftests/marks-border.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-content-box.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-default-kind.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-dynamic.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-kinds.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-line-boxes.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-lines.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-once.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-opacity.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-outline.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-scroll.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-shadow.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks-tokens.html` (1/1 subtests)
- `line-numbers/tests/reftests/marks.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers-and-marks.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers-baseline.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers-content.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers-lines.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers-linestart.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers-nested.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers-rtl.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers-style.html` (1/1 subtests)
- `line-numbers/tests/reftests/numbers.html` (1/1 subtests)
- `line-numbers/tests/reftests/target-cleared.html` (1/1 subtests)
- `line-numbers/tests/reftests/target-follows.html` (1/1 subtests)
- `line-numbers/tests/reftests/target-history.html` (1/1 subtests)
- `line-numbers/tests/reftests/target-kinds.html` (1/1 subtests)
- `line-numbers/tests/reftests/target.html` (1/1 subtests)

</details>

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Pending**

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

This check is still running, or hasn't run yet for this version of the patch.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- The new parsers (marklines tokens, linestart, and the line fragment) use WTF String find/rfind/substr and bounded index loops over the string's own length, with digit runs capped at 18 so int64 arithmetic can't overflow; the fragment is decoded with the existing DecodeUrlEscapeSequences.
- The only new state is a GarbageCollected `Supplement<Document>` holding a traced `Member<Element>` and two integers.
- Painting and layout only read the DOM and styles; style is resolved through the existing pseudo-element style cache, and nothing runs script.
- Scrolling uses the existing ScrollRectToVisible with cross_origin_boundaries off, so a line link never scrolls ancestor frames across origins.
- No IPC, no fetching.
- Every hook is behind RuntimeEnabledFeatures::LineNumbersEnabled(), and the selectors don't parse with it off.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
