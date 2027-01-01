# More built-in commands patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 207/207 proposal tests; web_tests: All 11 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/builtin-commands`.

Ran 2027-01-01 05:43 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

23 tests: 21 passed, 2 skipped.

### Didn't pass or didn't run

- `wpt_internal/builtin-commands/manual/accessibility-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/builtin-commands/manual/share-print-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>21 passed</summary>

- `builtin-commands/tests/copy.https.html` (34/34 subtests)
- `builtin-commands/tests/details.html` (14/14 subtests)
- `builtin-commands/tests/events.html` (35/35 subtests)
- `builtin-commands/tests/fullscreen.html` (21/21 subtests)
- `builtin-commands/tests/idl.html` (22/22 subtests)
- `builtin-commands/tests/media.html` (9/9 subtests)
- `builtin-commands/tests/pickers.html` (16/16 subtests)
- `builtin-commands/tests/print.html` (10/10 subtests)
- `builtin-commands/tests/share.optional.https.html` (14/14 subtests)
- `builtin-commands/tests/steps.html` (32/32 subtests)
- `wpt_internal/builtin-commands/pickers.html`
- `wpt_internal/builtin-commands/events.html`
- `wpt_internal/builtin-commands/share.optional.https.html`
- `wpt_internal/builtin-commands/idl.html`
- `wpt_internal/builtin-commands/edge-cases.https.html`
- `wpt_internal/builtin-commands/copy.https.html`
- `wpt_internal/builtin-commands/steps.html`
- `wpt_internal/builtin-commands/media.html`
- `wpt_internal/builtin-commands/print.html`
- `wpt_internal/builtin-commands/details.html`
- `wpt_internal/builtin-commands/fullscreen.html`

</details>

## Memory safety

**Passed**: 208 tests ran as expected, 10 didn't: 10 of them also fail without the feature.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2026-12-30 05:56 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

222 tests: 204 passed, 4 skipped, 4 expected failures, 10 known failures.

### Didn't pass or didn't run

- `printing/absolute-position-headers-and-footers.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210E938 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/fullscreen-behavior.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] invoking div with toggle-fullscreen action makes div fullscreen
    assert_true: expected true got false
  [FAIL] invoking fullscreen div with toggle-fullscreen action exits fullscreen
    assert_false: expected false got true
  [FAIL] invoking fullscreen div with toggle-fullscreen (case-insensitive) action exits fullscreen
    assert_false: expected false got true
  [FAIL] invoking div with request-fullscreen action makes div fullscreen
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `printing/list-item-with-empty-first-line.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402103638 URL: about:blank?reset-web-test</pre>

  </details>
- `printing/single-line-must-not-be-split-into-two-pages.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210DFA8 URL: about:blank?reset-web-test</pre>

  </details>
- `printing/page-orientation-propagated.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4021088F8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] page-up command scrolls up
    assert_less_than: Scroll position should decrease expected a number less than 400 but got 400
  [FAIL] page-down command scrolls down
    assert_greater_than: Scroll position should increase expected a number greater than 0 but got 0
  [FAIL] page-left command scrolls left
    assert_less_than: Scroll position should decrease expected a number less than 400 but got 400
  [FAIL] page-right command scrolls right
    assert_greater_than: Scroll position should increase expected a number greater than 0 but got 0
  [FAIL] page-right works on horizontal-only container
    assert_greater_than: Horizontal scroll should increase expected a number greater than 0 but got 0
  [FAIL] page-down works on vertical-only container
    assert_greater_than: Vertical scroll should increase expected a number greater than 0 but got 0
  [FAIL] page-block-end scrolls down in horizontal writing mode
    assert_greater_than: Scroll position should increase expected a number greater than 0 but got 0</pre>

  </details>
- `printing/fixed-positioned-headers-and-footers-inside-transform.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA40210C5B8 URL: about:blank?reset-web-test</pre>

  </details>
- `printing/thead-under-multicol.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA402110288 URL: about:blank?reset-web-test</pre>

  </details>
- `printing/page-orientation.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA402103710 URL: about:blank?reset-web-test</pre>

  </details>
- `printing/width-overflow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA40210CC00 URL: about:blank?reset-web-test</pre>

  </details>
- `printing/fixed-positioned-but-static-headers-and-footers.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4021036C8 URL: about:blank?reset-web-test</pre>

  </details>
- `printing/fixed-positioned-headers-and-footers-clipped.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210AF00 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] invoking audio with toggle-muted action mutes it
    assert_true: expected true got false
  [FAIL] invoking muted audio with toggle-muted action unmutes it
    assert_false: expected false got true
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-video-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Unhandled rejection: The element has no supported sources.
  [FAIL] invoking video with play-pause action makes video play
    assert_false: expected false got true
  [FAIL] invoking playing video with play-pause action pauses it
    assert_false: expected false got true
  [FAIL] invoking video with play action makes video play
    assert_false: expected false got true
  [FAIL] invoking playing video with play action is a no-op
    assert_false: expected false got true
  [FAIL] invoking playing video with pause action makes it pause
    assert_false: expected false got true
  [FAIL] invoking video with toggle-muted action mutes it
    assert_true: expected true got false
  [FAIL] invoking muted video with toggle-muted action unmutes it</pre>

  </details>
- `wpt_internal/builtin-commands/manual/accessibility-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/builtin-commands/manual/share-print-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `printing/webgl-oversized-printing.html`: **skipped**. Chromium's NeverFixTests skips it: version. (`crbug.com/1393294 printing/webgl-oversized-printing.html [ Skip ]`)
- `printing/manual/canvas2d-vector-text.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>204 passed</summary>

- `printing/page-overflow-inside-overflow-hidden.html`
- `printing/multi-page-background.html`
- `printing/numberOfPages.html`
- `printing/absolute-positioned-page-header.html`
- `printing/stretch-to-view-height.html`
- `printing/thead-tfoot-in-one-page.html`
- `printing/fragmented-oof-in-initial-cb.html`
- `printing/scrolled-vertical-rl.html`
- `printing/oof-in-clipped-container-001.html`
- `printing/avoid-setting-header-offset-on-header.html`
- `printing/iso-page-in-points.html`
- `printing/page-and-element-geometry-match.html`
- `printing/fixed-positioned-composited.html`
- `printing/oof-in-clipped-container-008.html`
- `printing/remove-iframe-beforeprint-crash.html`
- `printing/viewport-size-dependant-iframe-with-multicol-crash.html`
- `printing/thead-tfoot-repeat-scrolled.html`
- `printing/safe-printable-inset-003.html`
- `printing/page-count-with-one-word.html`
- `printing/simultaneous-position-float-change.html`
- `printing/printing-transition-ignore-media-print.html`
- `printing/composited-thead-tfoot-repeat.html`
- `printing/setPrinting.html`
- `printing/page-break-avoid.html`
- `printing/overflow-auto.html`
- `printing/thead-repeat-in-nested-table.html`
- `printing/print-subframe.html`
- `printing/fixed-position-composited-crash.html`
- `printing/block-with-overflow-in-bottom-aligned-fixedpos.html`
- `printing/scrolled-vertical-lr.html`
- `printing/page-count-subpixel-001.html`
- `printing/thead-tfoot-repeat-in-relative-table.html`
- `printing/oof-in-clipped-container-009.html`
- `printing/body-height-quirk-paginated.html`
- `printing/page-break-inside-avoid.html`
- `printing/abspos-in-abspos.html`
- `printing/abspos-inside-overflow-clip-001.html`
- `printing/fixed-positioned-child-repeats-even-when-html-and-body-are-zero-height.html`
- `printing/css2.1/page-break-after-002.html`
- `printing/css2.1/page-break-after-003.html`
- `printing/css2.1/page-break-after-004.html`
- `printing/css2.1/page-break-after-000.html`
- `printing/css2.1/page-break-inside-000.html`
- `printing/css2.1/page-break-before-001.html`
- `printing/css2.1/page-break-before-002.html`
- `printing/css2.1/page-break-after-001.html`
- `printing/css2.1/page-break-before-000.html`
- `printing/tfoot-repeats-at-bottom-of-each-page-multiple-tables.html`
- `printing/pseudo-class-outside-page.html`
- `printing/empty-thead-crash.html`
- `printing/quirks-percentage-height-body.html`
- `printing/offscreencanvas-2d-printing.html`
- `printing/page-break-always.html`
- `printing/offscreencanvas-webgl-printing.html`
- `printing/fixedpos-in-multicol.html`
- `printing/page-break-orphans.html`
- `printing/block-width-relayout-shrink.html`
- `printing/oof-in-clipped-container-005.html`
- `printing/iframe-svg-in-object-print.html`
- `printing/page-break-orphans-and-widows.html`
- `printing/print-microtask-after-navigate.html`
- `printing/print-color-adjust-003.html`
- `printing/no-overlay-scrollbars.html`
- `printing/oof-in-clipped-container-011.html`
- `printing/tfoot-repeats-at-bottom-of-each-page.html`
- `printing/viewport-units-in-vertical.html`
- `printing/fixed-positioned-headers-and-footers-larger-than-page.html`
- `printing/3d-rotate-under-perspective.html`
- `printing/abspos-multicol-with-abspos.html`
- `printing/page-count-subpixel-002.html`
- `printing/oof-in-clipped-container-003.html`
- `printing/print-no-background.html`
- `printing/printing-resize-starts-transition.html`
- `printing/page-break-margin-collapsed.html`
- `printing/page-break-display-none.html`
- `printing/page-break-after-avoid.html`
- `printing/multicol.html`
- `printing/fixedpos-with-inline-block.html`
- `printing/allowed-page-breaks.html`
- `printing/multicol-2-pages.html`
- `printing/quirks-percentage-height.html`
- `printing/page-height-zero.html`
- `printing/no-content-empty-pages.html`
- `printing/fixedpos-and-tall-abspos.html`
- `printing/standards-percentage-heights.html`
- `printing/fixedpos-in-transform-in-fixedpos.html`
- `printing/webgl-repeated-printing-preservedrawingbuffer.html`
- `printing/monolithic-at-page-block-end-vertical-lr.html`
- `printing/monolithic-at-page-block-end-horizontal-tb.html`
- `printing/oof-in-clipped-container-010.html`
- `printing/ellipsis-printing-style.html`
- `printing/fixedpos-and-abspos-on-later-page.html`
- `printing/respect-layout-overflow-from-pagination.html`
- `printing/named-page-breaks.html`
- `printing/fixed-positioned-scrolled.html`
- `printing/fixedpos-in-abspos.html`
- `printing/webgl-repeated-printing.html`
- `printing/oof-in-clipped-container-002.html`
- `printing/fixedpos-in-fixedpos.html`
- `printing/flexbox-with-overflow-in-bottom-aligned-fixedpos.html`
- `printing/abspos-inside-overflow-clip-002.html`
- `printing/text-color-adjust.html`
- `printing/oof-in-clipped-container-006.html`
- `printing/iframe-with-overflow.html`
- `printing/frameset.html`
- `printing/page-break-before-avoid.html`
- `printing/thead-tfoot-containing-svg-repeat.html`
- `printing/page-break-widows.html`
- `printing/fixed-positioned-child-shouldnt-print.html`
- `printing/print-color-adjust-002.html`
- `printing/fixed-positioned-headers-and-footers-transformed.html`
- `printing/scrolled-horizontal-tb.html`
- `printing/fixedpos-in-transform-in-multicol.html`
- `printing/page-count-layout-overflow.html`
- `printing/return-from-printing-mode.html`
- `printing/overflow-to-next-page.html`
- `printing/thead-repeats-at-top-of-each-page-multiple-tables.html`
- `printing/absolute-positioned.html`
- `printing/zoomed-document.html`
- `printing/body-height-quirk-single-page.html`
- `printing/fixedpos-in-fixedpos-in-fixedpos.html`
- `printing/page-count-percentage-height.html`
- `printing/page-count-relayout-shrink.html`
- `printing/fixed-positioned.html`
- `printing/monolithic-at-page-block-end-vertical-rl.html`
- `printing/print-media-recalc.html`
- `printing/thead-tfoot-containing-svg-repeat-extra-pages.html`
- `printing/oof-in-clipped-container-004.html`
- `printing/print-color-adjust-001.html`
- `printing/subframes-percentage-height.html`
- `printing/iso-page-in-inches.html`
- `printing/print-close-crash.html`
- `printing/forced-break-tree-dump-only.html`
- `printing/fixed-positioned-headers-and-footers-absolute-covering-some-pages.html`
- `printing/fragmented-oof-in-relpos.html`
- `printing/pageNumerForElementById.html`
- `printing/thead-repeats-with-translucent-text-and-borders.html`
- `printing/oof-in-clipped-container-007.html`
- `printing/fixed-positioned-overflow-scroll.html`
- `printing/thead-repeats-at-top-of-each-page.html`
- `printing/iframe-print.html`
- `printing/fixed-positioned-headers-and-footers.html`
- `wpt_internal/builtin-commands/idl.html`
- `wpt_internal/builtin-commands/print.html`
- `wpt_internal/builtin-commands/copy.https.html`
- `wpt_internal/builtin-commands/share.optional.https.html`
- `wpt_internal/builtin-commands/steps.html`
- `wpt_internal/builtin-commands/pickers.html`
- `wpt_internal/builtin-commands/fullscreen.html`
- `wpt_internal/builtin-commands/details.html`
- `wpt_internal/builtin-commands/edge-cases.https.html`
- `wpt_internal/builtin-commands/media.html`
- `wpt_internal/builtin-commands/events.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-cq-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-content-user-modify.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-name-exclusivity-fragment-insertion.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-details-element-fragment.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/modified-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggleEvent.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-summary-change-after-rendering.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-top-layer-elements-in-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-add-summary.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-window-find-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source-commandfor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute-dynamic-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-keyboard-activation.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-ax-slot-recalc-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/closed-details-layout-apis.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-findstring-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-close-target-non-dialog-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/generic-eventtarget-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/commandfor-shadow-host.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-dispatch-shadow.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/toggleevent-source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch-content-attribute.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-behavior.html`

</details>

## Regressions

**Passed**: 197 tests ran as expected, 10 didn't: 10 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-30 05:56 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

209 tests: 193 passed, 2 skipped, 4 expected failures, 10 known failures.

### Didn't pass or didn't run

- `printing/list-item-with-empty-first-line.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000044D4021128D0 URL: about:blank?reset-web-test</pre>

  </details>
- `printing/single-line-must-not-be-split-into-two-pages.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000044D40210CFB8 URL: about:blank?reset-web-test</pre>

  </details>
- `printing/fixed-positioned-headers-and-footers-inside-transform.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000044D402115C48 URL: about:blank?reset-web-test</pre>

  </details>
- `printing/absolute-position-headers-and-footers.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000044D4021060F8 URL: about:blank?reset-web-test</pre>

  </details>
- `printing/thead-under-multicol.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000044D4021142B8 URL: about:blank?reset-web-test</pre>

  </details>
- `printing/page-orientation-propagated.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000044D402109D20 URL: about:blank?reset-web-test</pre>

  </details>
- `printing/width-overflow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000044D4021110A8 URL: about:blank?reset-web-test</pre>

  </details>
- `printing/page-orientation.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000044D40210C438 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/fullscreen-behavior.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] invoking div with toggle-fullscreen action makes div fullscreen
    assert_true: expected true got false
  [FAIL] invoking fullscreen div with toggle-fullscreen action exits fullscreen
    assert_false: expected false got true
  [FAIL] invoking fullscreen div with toggle-fullscreen (case-insensitive) action exits fullscreen
    assert_false: expected false got true
  [FAIL] invoking div with request-fullscreen action makes div fullscreen
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] page-up command scrolls up
    assert_less_than: Scroll position should decrease expected a number less than 400 but got 400
  [FAIL] page-down command scrolls down
    assert_greater_than: Scroll position should increase expected a number greater than 0 but got 0
  [FAIL] page-left command scrolls left
    assert_less_than: Scroll position should decrease expected a number less than 400 but got 400
  [FAIL] page-right command scrolls right
    assert_greater_than: Scroll position should increase expected a number greater than 0 but got 0
  [FAIL] page-right works on horizontal-only container
    assert_greater_than: Horizontal scroll should increase expected a number greater than 0 but got 0
  [FAIL] page-down works on vertical-only container
    assert_greater_than: Vertical scroll should increase expected a number greater than 0 but got 0
  [FAIL] page-block-end scrolls down in horizontal writing mode
    assert_greater_than: Scroll position should increase expected a number greater than 0 but got 0</pre>

  </details>
- `printing/fixed-positioned-headers-and-footers-clipped.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000044D4021118D0 URL: about:blank?reset-web-test</pre>

  </details>
- `printing/fixed-positioned-but-static-headers-and-footers.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000E44021071D0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Unhandled rejection: The play() request was interrupted by a call to pause(). https://goo.gl/LdLk22
  [FAIL] invoking audio with toggle-muted action mutes it
    assert_true: expected true got false
  [FAIL] invoking muted audio with toggle-muted action unmutes it
    assert_false: expected false got true
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-video-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Unhandled rejection: The element has no supported sources.
  [FAIL] invoking video with play-pause action makes video play
    assert_false: expected false got true
  [FAIL] invoking playing video with play-pause action pauses it
    assert_false: expected false got true
  [FAIL] invoking video with play action makes video play
    assert_false: expected false got true
  [FAIL] invoking playing video with play action is a no-op
    assert_false: expected false got true
  [FAIL] invoking playing video with pause action makes it pause
    assert_false: expected false got true
  [FAIL] invoking video with toggle-muted action mutes it
    assert_true: expected true got false
  [FAIL] invoking muted video with toggle-muted action unmutes it</pre>

  </details>
- `printing/webgl-oversized-printing.html`: **skipped**. Chromium's NeverFixTests skips it: version. (`crbug.com/1393294 printing/webgl-oversized-printing.html [ Skip ]`)
- `printing/manual/canvas2d-vector-text.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>193 passed</summary>

- `printing/css2.1/page-break-after-001.html`
- `printing/css2.1/page-break-before-000.html`
- `printing/css2.1/page-break-inside-000.html`
- `printing/css2.1/page-break-before-002.html`
- `printing/css2.1/page-break-after-000.html`
- `printing/css2.1/page-break-after-004.html`
- `printing/css2.1/page-break-after-003.html`
- `printing/css2.1/page-break-after-002.html`
- `printing/css2.1/page-break-before-001.html`
- `printing/oof-in-clipped-container-008.html`
- `printing/fixedpos-in-fixedpos-in-fixedpos.html`
- `printing/body-height-quirk-paginated.html`
- `printing/abspos-in-abspos.html`
- `printing/oof-in-clipped-container-003.html`
- `printing/print-microtask-after-navigate.html`
- `printing/fixedpos-and-abspos-on-later-page.html`
- `printing/monolithic-at-page-block-end-vertical-lr.html`
- `printing/oof-in-clipped-container-010.html`
- `printing/block-width-relayout-shrink.html`
- `printing/webgl-repeated-printing-preservedrawingbuffer.html`
- `printing/no-overlay-scrollbars.html`
- `printing/empty-thead-crash.html`
- `printing/forced-break-tree-dump-only.html`
- `printing/page-count-subpixel-002.html`
- `printing/fragmented-oof-in-relpos.html`
- `printing/viewport-size-dependant-iframe-with-multicol-crash.html`
- `printing/monolithic-at-page-block-end-horizontal-tb.html`
- `printing/safe-printable-inset-003.html`
- `printing/webgl-repeated-printing.html`
- `printing/allowed-page-breaks.html`
- `printing/body-height-quirk-single-page.html`
- `printing/viewport-units-in-vertical.html`
- `printing/page-overflow-inside-overflow-hidden.html`
- `printing/oof-in-clipped-container-001.html`
- `printing/page-count-percentage-height.html`
- `printing/fixed-positioned-headers-and-footers.html`
- `printing/tfoot-repeats-at-bottom-of-each-page.html`
- `printing/absolute-positioned.html`
- `printing/fixedpos-in-transform-in-multicol.html`
- `printing/thead-tfoot-containing-svg-repeat-extra-pages.html`
- `printing/thead-repeats-with-translucent-text-and-borders.html`
- `printing/abspos-inside-overflow-clip-001.html`
- `printing/print-color-adjust-002.html`
- `printing/tfoot-repeats-at-bottom-of-each-page-multiple-tables.html`
- `printing/named-page-breaks.html`
- `printing/oof-in-clipped-container-007.html`
- `printing/fixedpos-in-fixedpos.html`
- `printing/setPrinting.html`
- `printing/fixedpos-in-multicol.html`
- `printing/3d-rotate-under-perspective.html`
- `printing/scrolled-vertical-rl.html`
- `printing/zoomed-document.html`
- `printing/print-no-background.html`
- `printing/frameset.html`
- `printing/overflow-auto.html`
- `printing/fixed-positioned-headers-and-footers-larger-than-page.html`
- `printing/oof-in-clipped-container-005.html`
- `printing/page-break-inside-avoid.html`
- `printing/offscreencanvas-webgl-printing.html`
- `printing/page-break-display-none.html`
- `printing/standards-percentage-heights.html`
- `printing/page-count-with-one-word.html`
- `printing/page-break-after-avoid.html`
- `printing/monolithic-at-page-block-end-vertical-rl.html`
- `printing/page-break-margin-collapsed.html`
- `printing/print-subframe.html`
- `printing/page-break-always.html`
- `printing/abspos-inside-overflow-clip-002.html`
- `printing/quirks-percentage-height.html`
- `printing/thead-tfoot-repeat-in-relative-table.html`
- `printing/fixed-position-composited-crash.html`
- `printing/fixed-positioned-scrolled.html`
- `printing/composited-thead-tfoot-repeat.html`
- `printing/iso-page-in-inches.html`
- `printing/text-color-adjust.html`
- `printing/page-count-subpixel-001.html`
- `printing/iso-page-in-points.html`
- `printing/thead-repeats-at-top-of-each-page.html`
- `printing/fixed-positioned.html`
- `printing/offscreencanvas-2d-printing.html`
- `printing/print-color-adjust-003.html`
- `printing/multi-page-background.html`
- `printing/page-and-element-geometry-match.html`
- `printing/multicol-2-pages.html`
- `printing/oof-in-clipped-container-009.html`
- `printing/page-count-layout-overflow.html`
- `printing/fixed-positioned-headers-and-footers-absolute-covering-some-pages.html`
- `printing/respect-layout-overflow-from-pagination.html`
- `printing/thead-repeat-in-nested-table.html`
- `printing/fixedpos-with-inline-block.html`
- `printing/fixed-positioned-composited.html`
- `printing/fragmented-oof-in-initial-cb.html`
- `printing/thead-tfoot-containing-svg-repeat.html`
- `printing/stretch-to-view-height.html`
- `printing/page-break-orphans.html`
- `printing/page-count-relayout-shrink.html`
- `printing/thead-repeats-at-top-of-each-page-multiple-tables.html`
- `printing/iframe-print.html`
- `printing/multicol.html`
- `printing/thead-tfoot-in-one-page.html`
- `printing/fixed-positioned-overflow-scroll.html`
- `printing/numberOfPages.html`
- `printing/print-close-crash.html`
- `printing/print-media-recalc.html`
- `printing/page-break-orphans-and-widows.html`
- `printing/scrolled-vertical-lr.html`
- `printing/simultaneous-position-float-change.html`
- `printing/page-height-zero.html`
- `printing/return-from-printing-mode.html`
- `printing/printing-transition-ignore-media-print.html`
- `printing/flexbox-with-overflow-in-bottom-aligned-fixedpos.html`
- `printing/fixedpos-in-abspos.html`
- `printing/quirks-percentage-height-body.html`
- `printing/oof-in-clipped-container-004.html`
- `printing/ellipsis-printing-style.html`
- `printing/iframe-svg-in-object-print.html`
- `printing/fixedpos-and-tall-abspos.html`
- `printing/fixed-positioned-child-repeats-even-when-html-and-body-are-zero-height.html`
- `printing/page-break-widows.html`
- `printing/page-break-avoid.html`
- `printing/oof-in-clipped-container-002.html`
- `printing/scrolled-horizontal-tb.html`
- `printing/block-with-overflow-in-bottom-aligned-fixedpos.html`
- `printing/avoid-setting-header-offset-on-header.html`
- `printing/subframes-percentage-height.html`
- `printing/no-content-empty-pages.html`
- `printing/page-break-before-avoid.html`
- `printing/pageNumerForElementById.html`
- `printing/printing-resize-starts-transition.html`
- `printing/print-color-adjust-001.html`
- `printing/thead-tfoot-repeat-scrolled.html`
- `printing/fixed-positioned-headers-and-footers-transformed.html`
- `printing/pseudo-class-outside-page.html`
- `printing/absolute-positioned-page-header.html`
- `printing/oof-in-clipped-container-011.html`
- `printing/remove-iframe-beforeprint-crash.html`
- `printing/abspos-multicol-with-abspos.html`
- `printing/oof-in-clipped-container-006.html`
- `printing/overflow-to-next-page.html`
- `printing/fixed-positioned-child-shouldnt-print.html`
- `printing/fixedpos-in-transform-in-fixedpos.html`
- `printing/iframe-with-overflow.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-dispatch-shadow.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/generic-eventtarget-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-close-target-non-dialog-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/toggleevent-source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch-content-attribute.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/commandfor-shadow-host.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-reflection.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-content-user-modify.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/modified-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-details-element-fragment.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/closed-details-layout-apis.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source-commandfor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-name-exclusivity-fragment-insertion.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggleEvent.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-cq-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-top-layer-elements-in-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute-dynamic-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-ax-slot-recalc-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-window-find-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-keyboard-activation.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-findstring-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-add-summary.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-summary-change-after-rendering.html`

</details>

## Performance

**Passed**: blink_perf.dom -0% overall (slowest story long_sibling_list_html_1 0.9%). Medians of 3 rounds on a shared PC; fails above 10%.

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy.

Ran 2026-12-31 06:10 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), in 44.1 minutes.

21 stories: 21 passed.

<details markdown="1"><summary>21 passed</summary>

- `blink_perf.dom/child_list_mutation_with_unrelated_observer_connected_html_1 (child-list-mutation-with-unrelated-observer-connected)` (-0.3%)
- `blink_perf.dom/modify_element_classname_html_1 (modify-element-classname)` (-0.3%)
- `blink_perf.dom/select_single_remove_html_1 (select-single-remove)` (0.6%)
- `blink_perf.dom/customizable_select_single_add_html_1 (customizable-select-single-add)` (-0.4%)
- `blink_perf.dom/clone_node_containing_form_elements_inserted_into_collection_html_1 (clone-node-containing-form-elements-inserted-into-collection)` (-0.1%)
- `blink_perf.dom/custom_element_default_style_with_shadow_html_1 (custom-element-default-style-with-shadow)` (-0.9%)
- `blink_perf.dom/insert_text_with_dir_auto_html_1 (insert-text-with-dir-auto)` (0.1%)
- `blink_perf.dom/modify_element_id_html_1 (modify-element-id)` (0.2%)
- `blink_perf.dom/select_multiple_add_html_1 (select-multiple-add)` (0.4%)
- `blink_perf.dom/deep_tree_clonenode_html_1 (deep-tree-clonenode)` (-1%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_html_1 (child-list-mutation-with-unrelated-observer)` (-0%)
- `blink_perf.dom/range_select_node_html_1 (range-select-node)` (-0.3%)
- `blink_perf.dom/customizable_select_single_remove_html_1 (customizable-select-single-remove)` (-0.1%)
- `blink_perf.dom/replace_text_with_dir_auto_html_1 (replace-text-with-dir-auto)` (0.3%)
- `blink_perf.dom/long_sibling_list_html_1 (long-sibling-list)` (0.9%)
- `blink_perf.dom/custom_element_default_style_html_1 (custom-element-default-style)` (0.2%)
- `blink_perf.dom/remove_text_nodes_under_subtree_observer_html_1 (remove-text-nodes-under-subtree-observer)` (0.7%)
- `blink_perf.dom/select_single_add_html_1 (select-single-add)` (0.1%)
- `blink_perf.dom/modify_element_title_html_1 (modify-element-title)` (0.1%)
- `blink_perf.dom/select_open_picker_html_1 (select-open-picker)` (-1%)
- `blink_perf.dom/range_get_client_rects_deep_tree_html_1 (range-get-client-rects-deep-tree)` (0.3%)

</details>

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- Independent review of this update: ok after fixes (header line join, trailing newline, a DCHECK, a comment on the user-validity order).
- Checked: integer overflow in step-up and step-down, an empty date, CHECK(IsValidBuiltinCommand), GC of the command targets, the feature turned off, the pickers, readonly ranges, and event dispatch.
- No new parsing beyond ASCII case-insensitive matching of fixed keywords, and no new IPC.
- Update (printing an iframe in another process): one new message without parameters, RemoteFrameHost::PrintForCommand(), forwarded as LocalFrame::PrintForCommand().
- The browser checks that the frame is in a related browsing instance, that its parent document is in the sending process, and that it is active, so windows, fenced frames, guests, prerendered and cached pages are left out.
- The spec lets a page print its iframes whatever their origin; the page learns nothing about the frame's content.
- Independent review: no security problem found.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/builtin-commands/idl.html`: No change. The patch's tests run with --disable-blink-features=HTMLCommandActionsV2 (patch.json driver_flags).
  - Why: The web test runner turns on HTMLCommandActionsV2, a Chromium test-only feature that Chrome doesn't ship; it makes show-picker, toggle-fullscreen and toggle-muted commands, which idl.html expects to read as "".
  - Spec: builtin-commands spec #keywords and #alt-names: Open UI's longer names are only an alternative.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
