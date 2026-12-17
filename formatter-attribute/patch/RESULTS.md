# The `formatter` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 49/49 proposal tests; web_tests: All 4 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/formatter-attribute`.

Ran 2026-12-17 23:19 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 2.2 minutes.

7 tests: 7 passed.

<details><summary>7 passed</summary>

- `formatter-attribute/tests/form-submission.html` (23/23 subtests)
- `formatter-attribute/tests/idl.html` (5/5 subtests)
- `formatter-attribute/tests/template-parsing.html` (21/21 subtests)
- `wpt_internal/formatter-attribute/idl.html`
- `wpt_internal/formatter-attribute/form-submission.html`
- `wpt_internal/formatter-attribute/template-parsing.html`
- `wpt_internal/formatter-attribute/edge-cases.html`

</details>

## Memory safety

**Not passed**: 289 tests ran as expected (286 passed, 3 didn't), 23 didn't: New failures: fast/forms/select/option-strip-whitespace.html, fast/forms/select/menulist-deselect-update.html, fast/forms/select/select-item-background-clip.html, fast/forms/select/select-writing-direction-natural.html, fast/forms/select/basic-selects.html, fast/forms/select/select-style.html, fast/forms/select/select-change-listbox-size.html, fast/forms/select/select-visual-hebrew.html, fast/forms/select/menulist-popup-type-ahead-style-change.html, fast/forms/select/select-autofilled.html, fast/forms/select/menulist-clip.html, fast/forms/select/select-display-none-style-resolve.html, fast/forms/select/option-index.html, fast/forms/select/option-text-clip.html, fast/forms/select/disabled-select-change-index.html, fast/forms/select/select-multiple-rtl.html, fast/forms/select/listbox-scrollbar-incremental-load.html, fast/forms/select/select-text-autospace.html, fast/forms/select/listbox-bidi-align.html, fast/forms/select/select-block-background.html, fast/forms/select/select-disabled-appearance.html, fast/forms/select/menulist-appearance-none.html, fast/forms/select/menulist-option-wrap.html

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

Ran 2026-12-17 23:19 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 5.5 minutes.

312 tests: 286 passed, 3 expected failures, 23 failed.

### Didn't pass or didn't run

- `fast/forms/select/option-strip-whitespace.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007E9402104080 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/select-disabled-appearance.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007E940210ACE8 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/select-block-background.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007ED4025F0568 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/listbox-bidi-align.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007ED4025F3FF8 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/select-text-autospace.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007ED4023D2F98 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/listbox-scrollbar-incremental-load.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007ED4023C7D40 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/select-multiple-rtl.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007ED4023C8A58 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/disabled-select-change-index.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007ED4023D3420 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/option-text-clip.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007ED4023CACB8 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/menulist-appearance-none.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007E9402112C20 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/select-display-none-style-resolve.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007E94021134B8 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/option-index.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007E9402110B70 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/select-autofilled.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007E940210B6F0 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/menulist-popup-type-ahead-style-change.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007E94021127F0 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/select-visual-hebrew.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007E940210B218 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/select-change-listbox-size.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007E9402112F20 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/select-style.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007E9402104A08 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/basic-selects.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007E9402114BB0 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/select-writing-direction-natural.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007E94021061E8 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/select-item-background-clip.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007E94021149E8 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/menulist-deselect-update.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007E9402110680 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/menulist-clip.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007E9402103710 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/menulist-option-wrap.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007E940210C3D8 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/listbox-tap.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  Tapping on listbox items should toggle selection.
  On success, you will see a series of "PASS" messages, followed by "TEST COMPLETE".
  PASS getSelectedValues(select) is ""
  PASS getSelectedValues(select) is "1"
  PASS getSelectedValues(select) is "1,2"
  PASS getSelectedValues(select) is "1,2,3"
  FAIL getSelectedValues(select) should be 1,2,3. Was 1,2.
  FAIL getSelectedValues(select) should be 1,3. Was 1.
  FAIL getSelectedValues(select) should be 3. Was .
  FAIL getSelectedValues(select) should be . Was 3.
  PASS successfullyParsed is true
  TEST COMPLETE
  1
  2
  3
  ```
  </details>
- `fast/forms/select/input-select-after-resize.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT PASS CRASH.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007ED4023CE838 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/menulist-appearance-rtl.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007ED4025E8570 URL: about:blank?reset-web-test
  ```
  </details>

<details><summary>286 passed</summary>

- `fast/forms/select/menulist-no-renderer-for-unexpected-children.html`
- `fast/forms/select/optgroup-disabled.html`
- `fast/forms/select/customizable-select/appearance-base-select-usecounter.html`
- `fast/forms/select/customizable-select/button-or-datalist-in-select-usecounter.html`
- `fast/forms/select/customizable-select/nested-select-console-message.html`
- `fast/forms/select/customizable-select/input-in-select-usecounter.html`
- `fast/forms/select/customizable-select/allowed-select-descendants-console-message.html`
- `fast/forms/select/customizable-select/new-structure-in-appearance-auto.html`
- `fast/forms/select/options-collection-detached.html`
- `fast/forms/select/select-list-box-with-height.html`
- `fast/forms/select/option-change-single-selected.html`
- `fast/forms/select/listbox-tap-input-change-event.html`
- `fast/forms/select/HTMLOptionElement_label04.html`
- `fast/forms/select/select-popup-close-no-crash.html`
- `fast/forms/select/listbox-disabled-no-autoscroll.html`
- `fast/forms/select/select-overflow-baseline.html`
- `fast/forms/select/menulist-no-renderer-onmousedown.html`
- `fast/forms/select/listbox-select-all.html`
- `fast/forms/select/listbox-intrinsic-min-width-applies-with-fixed-width.html`
- `fast/forms/select/select-change-listbox-to-popup.html`
- `fast/forms/select/option-relayout-modified-text.html`
- `fast/forms/select/select-selectedIndex-noAnchorIndex-crash.html`
- `fast/forms/select/select-selectedIndex-multiple.html`
- `fast/forms/select/selected-index-value.html`
- `fast/forms/select/popup-closes-on-blur.html`
- `fast/forms/select/multiple-selected-options-innerHTML.html`
- `fast/forms/select/select-empty-optgroup-crash.html`
- `fast/forms/select/select-remove-option-single.html`
- `fast/forms/select/select-change-layout-object-crash.html`
- `fast/forms/select/listbox-oninput-fired.html`
- `fast/forms/select/menulist-style-color.html`
- `fast/forms/select/options-indexed-properties.html`
- `fast/forms/select/select-overflow-scroll-inherited.html`
- `fast/forms/select/select-add-assertion.html`
- `fast/forms/select/collection-setter-getter.html`
- `fast/forms/select/select-accesskey-change-event.html`
- `fast/forms/select/menulist-type-ahead-find.html`
- `fast/forms/select/menulist-change-event-with-reset-blur.html`
- `fast/forms/select/select-with-display-none-options.html`
- `fast/forms/select/listbox-selection.html`
- `fast/forms/select/003.html`
- `fast/forms/select/option-innertext.html`
- `fast/forms/select/styling-option-checked.html`
- `fast/forms/select/select-reset.html`
- `fast/forms/select/listbox-overlay-scrollbar.html`
- `fast/forms/select/listbox-hit-test-zoomed.html`
- `fast/forms/select/option-value-trim-html-spaces.html`
- `fast/forms/select/listbox-disabled-scroll-no-onchange.html`
- `fast/forms/select/select-namedItem.html`
- `fast/forms/select/select-change-type-on-mousedown-focus.html`
- `fast/forms/select/popup-with-display-none-optgroup.html`
- `fast/forms/select/select-appearance-none-usecounter.html`
- `fast/forms/select/listbox-typeahead-empty.html`
- `fast/forms/select/menulist-update-text-popup.html`
- `fast/forms/select/option-mouseevents.html`
- `fast/forms/select/listbox-focusable-items.html`
- `fast/forms/select/selectlist-minsize.html`
- `fast/forms/select/menulist-baseline-with-emoji.html`
- `fast/forms/select/menulist-disabled-option.html`
- `fast/forms/select/select-index-setter.html`
- `fast/forms/select/option-label-trim-html-spaces.html`
- `fast/forms/select/HTMLOptionElement_label02.html`
- `fast/forms/select/select-dirty-parent-pref-widths.html`
- `fast/forms/select/listbox-with-display-none-option.html`
- `fast/forms/select/select-listbox-multiple-no-focusring.html`
- `fast/forms/select/select-autofill-popover-preview.html`
- `fast/forms/select/select-clientheight-large-size.html`
- `fast/forms/select/select-set-length.html`
- `fast/forms/select/optgroup-rendering.html`
- `fast/forms/select/select-type-ahead-non-latin.html`
- `fast/forms/select/menulist-submit-without-selection.html`
- `fast/forms/select/listbox-typeahead-greek.html`
- `fast/forms/select/select-change-type-on-focus.html`
- `fast/forms/select/select-selection-reset-by-option-text.html`
- `fast/forms/select/select-set-inner.html`
- `fast/forms/select/menulist-restrict-line-height.html`
- `fast/forms/select/selected-index-preserved-when-option-text-changes.html`
- `fast/forms/select/select-double-onchange.html`
- `fast/forms/select/select-size.html`
- `fast/forms/select/select-background-none.html`
- `fast/forms/select/select-accesskey.html`
- `fast/forms/select/menulist-popup-crash.html`
- `fast/forms/select/HTMLOptionElement_selected2.html`
- `fast/forms/select/menulist-focusable-items.html`
- `fast/forms/select/listbox-typeahead-scroll.html`
- `fast/forms/select/select-set-length-optgroup.html`
- `fast/forms/select/select-popover-usecounter.html`
- `fast/forms/select/select-change-popup-to-listbox.html`
- `fast/forms/select/menulist-popup-outside-viewport.html`
- `fast/forms/select/listbox-line-height.html`
- `fast/forms/select/menulist-oninput-fired.html`
- `fast/forms/select/select-list-box-mouse-focus.html`
- `fast/forms/select/select-selectedIndex.html`
- `fast/forms/select/menulist-appearance-basic.html`
- `fast/forms/select/option-dirtiness.html`
- `fast/forms/select/select-user-valid.html`
- `fast/forms/select/setting-to-invalid-value.html`
- `fast/forms/select/listbox-typeahead-cyrillic.html`
- `fast/forms/select/options-default-white-space.html`
- `fast/forms/select/select-empty-optgroup.html`
- `fast/forms/select/select-align.html`
- `fast/forms/select/listbox-scroll-to-selection.html`
- `fast/forms/select/select-typeahead-crash.html`
- `fast/forms/select/option-display-none-computed-style.html`
- `fast/forms/select/menulist-width-change.html`
- `fast/forms/select/select-appearance-content-model-issues-usecounter.html`
- `fast/forms/select/select-generated-content.html`
- `fast/forms/select/change-multiple-preserve-selection.html`
- `fast/forms/select/select-empty-option-height.html`
- `fast/forms/select/remove-option.html`
- `fast/forms/select/select-type-ahead-list-box-no-selection.html`
- `fast/forms/select/select-multiple-elements-with-mouse-drag-with-options-less-than-size.html`
- `fast/forms/select/listbox-appearance-separator.html`
- `fast/forms/select/select-out-of-bounds-index.html`
- `fast/forms/select/select-popup-pagekeys.html`
- `fast/forms/select/set-option-index-text.html`
- `fast/forms/select/select-no-name.html`
- `fast/forms/select/select-change-popup-to-listbox-roundtrip.html`
- `fast/forms/select/select-reset-multiple-selections-4-single-selection.html`
- `fast/forms/select/menulist-onchange-fired-with-key-up-down.html`
- `fast/forms/select/remove-element-from-within-focus-handler-crash.html`
- `fast/forms/select/select-empty-list.html`
- `fast/forms/select/add-selected-option.html`
- `fast/forms/select/menulist-no-overflow.html`
- `fast/forms/select/menulist-popup-item-style.html`
- `fast/forms/select/select-cache-desynchronization.html`
- `fast/forms/select/option-in-optgroup-removal.html`
- `fast/forms/select/select-listbox-focus-displaynone.html`
- `fast/forms/select/option-script.html`
- `fast/forms/select/ignore-keydown-with-modifiers.html`
- `fast/forms/select/menulist-contenteditable.html`
- `fast/forms/select/menulist-field-sizing-autofill.html`
- `fast/forms/select/select-change-listbox-to-popup-roundtrip.html`
- `fast/forms/select/listbox-scroll-after-options-removed.html`
- `fast/forms/select/length-not-overridden.html`
- `fast/forms/select/select-selectedIndex-bug-12942.html`
- `fast/forms/select/appearance-menulist-crash.html`
- `fast/forms/select/select-multiple-keyoperation.html`
- `fast/forms/select/option-value-and-label.html`
- `fast/forms/select/select-text-transform.html`
- `fast/forms/select/selected-index-assert.html`
- `fast/forms/select/select-clientheight-with-multiple-attr.html`
- `fast/forms/select/menulist-popup-mutation-crash.html`
- `fast/forms/select/listbox-select-reset.html`
- `fast/forms/select/listbox-width-change.html`
- `fast/forms/select/listbox-deselect-scroll.html`
- `fast/forms/select/select-change-popup-to-listbox-in-event-handler.html`
- `fast/forms/select/select-remove-option.html`
- `fast/forms/select/select-replace-option.html`
- `fast/forms/select/select-value-null.html`
- `fast/forms/select/select-open-pseudo.html`
- `fast/forms/select/listbox-in-multi-column.html`
- `fast/forms/select/click-size-zero-no-crash.html`
- `fast/forms/select/select-initial-position.html`
- `fast/forms/select/multiselect-in-listbox-mouse-release-outside.html`
- `fast/forms/select/menulist-selection-reset.html`
- `fast/forms/select/select-max-length.html`
- `fast/forms/select/select-size-invalid.html`
- `fast/forms/select/selected-false.html`
- `fast/forms/select/select-disabled.html`
- `fast/forms/select/select-overflow-scroll.html`
- `fast/forms/select/multiselect-in-listbox-via-keyboard.html`
- `fast/forms/select/select-appearance.html`
- `fast/forms/select/004.html`
- `fast/forms/select/select-width-font-change.html`
- `fast/forms/select/HTMLOptionElement_selected3.html`
- `fast/forms/select/hidden-listbox.html`
- `fast/forms/select/option-prototype.html`
- `fast/forms/select/option-strip-unicode-spaces.html`
- `fast/forms/select/menulist-disabled-selected-option.html`
- `fast/forms/select/select-state-restore.html`
- `fast/forms/select/listbox-clear-restore.html`
- `fast/forms/select/options-collection-set-string-length.html`
- `fast/forms/select/listbox-selection-2.html`
- `fast/forms/select/select-baseline.html`
- `fast/forms/select/select-live-pseudo-selectors.html`
- `fast/forms/select/listbox-clip.html`
- `fast/forms/select/listbox-drag-in-from-outside.html`
- `fast/forms/select/select-selectedOptions.html`
- `fast/forms/select/listbox-drag-in-non-multiple.html`
- `fast/forms/select/menulist-narrow-width.html`
- `fast/forms/select/select-typeahead-with-spacekey.html`
- `fast/forms/select/select-multiple-elements-with-mouse-drag.html`
- `fast/forms/select/listbox-height-with-before.html`
- `fast/forms/select/menulist-type-ahead-find-original-item.html`
- `fast/forms/select/select-option-accesskey-crash.html`
- `fast/forms/select/HTMLOptionElement_selected.html`
- `fast/forms/select/menulist-emptify-option.html`
- `fast/forms/select/listbox-click-on-scrollbar.html`
- `fast/forms/select/listbox-nooverlay-scrollbar.html`
- `fast/forms/select/option-defaultselected.html`
- `fast/forms/select/option-constructor-selected.html`
- `fast/forms/select/menulist-separator-painting.html`
- `fast/forms/select/select-autofill-scroll-oracle.html`
- `fast/forms/select/select-assign-null.html`
- `fast/forms/select/listbox-onchange.html`
- `fast/forms/select/listbox-appearance-basic.html`
- `fast/forms/select/select-appearance-multiple.html`
- `fast/forms/select/select-percent-width.html`
- `fast/forms/select/select-validation-assertion.html`
- `fast/forms/select/exceptions.html`
- `fast/forms/select/select-show-picker.html`
- `fast/forms/select/select-script-onchange.html`
- `fast/forms/select/select-add.html`
- `fast/forms/select/select-element-item-argument.html`
- `fast/forms/select/menulist-remove-option-onchange.html`
- `fast/forms/select/select-selected.html`
- `fast/forms/select/listbox-group-indent.html`
- `fast/forms/select/option-selecting.html`
- `fast/forms/select/multiselect-in-listbox-keyboard-focusring.html`
- `fast/forms/select/optgroup-clicking.html`
- `fast/forms/select/menulist-dynamic-style-change.html`
- `fast/forms/select/option-value-and-label-changed-by-js.html`
- `fast/forms/select/select-ask-for-reset.html`
- `fast/forms/select/intrinsic-min-width-applies-with-fixed-width.html`
- `external/wpt/xhr/formdata/set-blob.any.html`
- `external/wpt/xhr/formdata/set-formelement.html`
- `external/wpt/xhr/formdata/foreach.any.html`
- `external/wpt/xhr/formdata/get-formelement.html`
- `external/wpt/xhr/formdata/constructor.any.worker.html`
- `external/wpt/xhr/formdata/append.any.worker.html`
- `external/wpt/xhr/formdata/set.any.html`
- `external/wpt/xhr/formdata/delete.any.worker.html`
- `external/wpt/xhr/formdata/get.any.html`
- `external/wpt/xhr/formdata/constructor-formelement.html`
- `external/wpt/xhr/formdata/has.any.worker.html`
- `external/wpt/xhr/formdata/foreach.any.worker.html`
- `external/wpt/xhr/formdata/has-formelement.html`
- `external/wpt/xhr/formdata/set-blob.any.worker.html`
- `external/wpt/xhr/formdata/set.any.worker.html`
- `external/wpt/xhr/formdata/constructor-submitter-coordinate.html`
- `external/wpt/xhr/formdata/submitter-coordinate-value.html`
- `external/wpt/xhr/formdata/constructor-submitter.html`
- `external/wpt/xhr/formdata/iteration.any.worker.html`
- `external/wpt/xhr/formdata/constructor.any.html`
- `external/wpt/xhr/formdata/append-formelement.html`
- `external/wpt/xhr/formdata/append.any.html`
- `external/wpt/xhr/formdata/delete-formelement.html`
- `external/wpt/xhr/formdata/delete.any.html`
- `external/wpt/xhr/formdata/has.any.html`
- `external/wpt/xhr/formdata/get.any.worker.html`
- `external/wpt/xhr/formdata/iteration.any.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `wpt_internal/formatter-attribute/form-submission.html`
- `wpt_internal/formatter-attribute/template-parsing.html`
- `wpt_internal/formatter-attribute/edge-cases.html`
- `wpt_internal/formatter-attribute/idl.html`

</details>

## Regressions

**Passed**: 285 tests ran as expected (282 passed, 3 didn't), 23 didn't: 23 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

Ran 2026-12-17 23:19 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 5.8 minutes.

308 tests: 282 passed, 3 expected failures, 23 known failures.

### Didn't pass or didn't run

- `fast/forms/select/select-visual-hebrew.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000411C02105478 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/menulist-clip.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 000027440210A490 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/select-style.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00002744021049C0 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/select-display-none-style-resolve.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000274402111408 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/listbox-scrollbar-incremental-load.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 000027440210C698 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/select-change-listbox-size.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000274402104140 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/listbox-bidi-align.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000783C0248F2B0 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/menulist-option-wrap.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000783C02494830 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/option-text-clip.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000783C0248CE90 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/menulist-popup-type-ahead-style-change.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000783C02106260 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/select-item-background-clip.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000783C02107B90 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/disabled-select-change-index.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000274402110420 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/basic-selects.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000783C02110818 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/menulist-appearance-none.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000783C02107100 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/option-strip-whitespace.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000783C02105C38 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/select-block-background.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000411C023D4228 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/select-disabled-appearance.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000411C02107788 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/menulist-deselect-update.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000411C02113A20 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/select-writing-direction-natural.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000411C0210C250 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/select-multiple-rtl.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000411C021137A8 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/select-autofilled.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000411C0210D430 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/option-index.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000783C021131D0 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/select-text-autospace.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000274402103600 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/listbox-tap.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  Tapping on listbox items should toggle selection.
  On success, you will see a series of "PASS" messages, followed by "TEST COMPLETE".
  PASS getSelectedValues(select) is ""
  PASS getSelectedValues(select) is "1"
  PASS getSelectedValues(select) is "1,2"
  PASS getSelectedValues(select) is "1,2,3"
  FAIL getSelectedValues(select) should be 1,2,3. Was 1,2.
  FAIL getSelectedValues(select) should be 1,3. Was 1.
  FAIL getSelectedValues(select) should be 3. Was .
  FAIL getSelectedValues(select) should be . Was 3.
  PASS successfullyParsed is true
  TEST COMPLETE
  1
  2
  3
  ```
  </details>
- `fast/forms/select/menulist-appearance-rtl.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000411C02108528 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/forms/select/input-select-after-resize.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: CRASH FAIL TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000411C021092F8 URL: about:blank?reset-web-test
  ```
  </details>

<details><summary>282 passed</summary>

- `fast/forms/select/customizable-select/appearance-base-select-usecounter.html`
- `fast/forms/select/customizable-select/new-structure-in-appearance-auto.html`
- `fast/forms/select/customizable-select/input-in-select-usecounter.html`
- `fast/forms/select/customizable-select/allowed-select-descendants-console-message.html`
- `fast/forms/select/customizable-select/nested-select-console-message.html`
- `fast/forms/select/customizable-select/button-or-datalist-in-select-usecounter.html`
- `fast/forms/select/options-collection-detached.html`
- `fast/forms/select/menulist-popup-crash.html`
- `fast/forms/select/select-listbox-focus-displaynone.html`
- `fast/forms/select/select-autofill-scroll-oracle.html`
- `fast/forms/select/options-indexed-properties.html`
- `fast/forms/select/listbox-in-multi-column.html`
- `fast/forms/select/listbox-overlay-scrollbar.html`
- `fast/forms/select/select-popup-pagekeys.html`
- `fast/forms/select/menulist-disabled-option.html`
- `fast/forms/select/menulist-no-renderer-for-unexpected-children.html`
- `fast/forms/select/select-change-type-on-mousedown-focus.html`
- `fast/forms/select/select-with-display-none-options.html`
- `fast/forms/select/select-multiple-elements-with-mouse-drag.html`
- `fast/forms/select/listbox-width-change.html`
- `fast/forms/select/select-align.html`
- `fast/forms/select/select-empty-optgroup.html`
- `fast/forms/select/listbox-intrinsic-min-width-applies-with-fixed-width.html`
- `fast/forms/select/select-clientheight-large-size.html`
- `fast/forms/select/select-autofill-popover-preview.html`
- `fast/forms/select/menulist-popup-item-style.html`
- `fast/forms/select/hidden-listbox.html`
- `fast/forms/select/listbox-typeahead-scroll.html`
- `fast/forms/select/select-accesskey.html`
- `fast/forms/select/select-max-length.html`
- `fast/forms/select/option-display-none-computed-style.html`
- `fast/forms/select/select-overflow-scroll-inherited.html`
- `fast/forms/select/listbox-scroll-to-selection.html`
- `fast/forms/select/popup-closes-on-blur.html`
- `fast/forms/select/select-empty-list.html`
- `fast/forms/select/select-multiple-elements-with-mouse-drag-with-options-less-than-size.html`
- `fast/forms/select/select-remove-option.html`
- `fast/forms/select/listbox-select-all.html`
- `fast/forms/select/listbox-disabled-scroll-no-onchange.html`
- `fast/forms/select/option-change-single-selected.html`
- `fast/forms/select/option-innertext.html`
- `fast/forms/select/menulist-width-change.html`
- `fast/forms/select/menulist-update-text-popup.html`
- `fast/forms/select/multiselect-in-listbox-keyboard-focusring.html`
- `fast/forms/select/menulist-submit-without-selection.html`
- `fast/forms/select/select-selectedIndex-noAnchorIndex-crash.html`
- `fast/forms/select/select-live-pseudo-selectors.html`
- `fast/forms/select/select-open-pseudo.html`
- `fast/forms/select/option-value-and-label-changed-by-js.html`
- `fast/forms/select/select-selectedIndex-multiple.html`
- `fast/forms/select/listbox-onchange.html`
- `fast/forms/select/change-multiple-preserve-selection.html`
- `fast/forms/select/HTMLOptionElement_selected2.html`
- `fast/forms/select/select-multiple-keyoperation.html`
- `fast/forms/select/selected-index-assert.html`
- `fast/forms/select/select-change-layout-object-crash.html`
- `fast/forms/select/menulist-change-event-with-reset-blur.html`
- `fast/forms/select/menulist-remove-option-onchange.html`
- `fast/forms/select/004.html`
- `fast/forms/select/select-script-onchange.html`
- `fast/forms/select/listbox-clear-restore.html`
- `fast/forms/select/menulist-oninput-fired.html`
- `fast/forms/select/listbox-select-reset.html`
- `fast/forms/select/select-ask-for-reset.html`
- `fast/forms/select/selected-index-preserved-when-option-text-changes.html`
- `fast/forms/select/click-size-zero-no-crash.html`
- `fast/forms/select/select-list-box-with-height.html`
- `fast/forms/select/select-add.html`
- `fast/forms/select/select-popover-usecounter.html`
- `fast/forms/select/option-mouseevents.html`
- `fast/forms/select/collection-setter-getter.html`
- `fast/forms/select/HTMLOptionElement_selected3.html`
- `fast/forms/select/select-type-ahead-list-box-no-selection.html`
- `fast/forms/select/select-appearance-none-usecounter.html`
- `fast/forms/select/menulist-focusable-items.html`
- `fast/forms/select/menulist-style-color.html`
- `fast/forms/select/select-no-name.html`
- `fast/forms/select/listbox-tap-input-change-event.html`
- `fast/forms/select/option-label-trim-html-spaces.html`
- `fast/forms/select/listbox-nooverlay-scrollbar.html`
- `fast/forms/select/menulist-emptify-option.html`
- `fast/forms/select/select-change-type-on-focus.html`
- `fast/forms/select/listbox-hit-test-zoomed.html`
- `fast/forms/select/menulist-appearance-basic.html`
- `fast/forms/select/option-relayout-modified-text.html`
- `fast/forms/select/003.html`
- `fast/forms/select/select-popup-close-no-crash.html`
- `fast/forms/select/menulist-contenteditable.html`
- `fast/forms/select/listbox-appearance-separator.html`
- `fast/forms/select/select-typeahead-with-spacekey.html`
- `fast/forms/select/listbox-deselect-scroll.html`
- `fast/forms/select/menulist-narrow-width.html`
- `fast/forms/select/optgroup-clicking.html`
- `fast/forms/select/select-listbox-multiple-no-focusring.html`
- `fast/forms/select/option-defaultselected.html`
- `fast/forms/select/listbox-typeahead-cyrillic.html`
- `fast/forms/select/menulist-type-ahead-find-original-item.html`
- `fast/forms/select/select-double-onchange.html`
- `fast/forms/select/popup-with-display-none-optgroup.html`
- `fast/forms/select/select-add-assertion.html`
- `fast/forms/select/options-default-white-space.html`
- `fast/forms/select/listbox-clip.html`
- `fast/forms/select/select-type-ahead-non-latin.html`
- `fast/forms/select/option-value-and-label.html`
- `fast/forms/select/remove-option.html`
- `fast/forms/select/menulist-popup-outside-viewport.html`
- `fast/forms/select/selectlist-minsize.html`
- `fast/forms/select/select-out-of-bounds-index.html`
- `fast/forms/select/select-generated-content.html`
- `fast/forms/select/select-cache-desynchronization.html`
- `fast/forms/select/select-selectedOptions.html`
- `fast/forms/select/selected-false.html`
- `fast/forms/select/select-set-inner.html`
- `fast/forms/select/listbox-focusable-items.html`
- `fast/forms/select/select-change-popup-to-listbox-roundtrip.html`
- `fast/forms/select/listbox-click-on-scrollbar.html`
- `fast/forms/select/menulist-separator-painting.html`
- `fast/forms/select/menulist-type-ahead-find.html`
- `fast/forms/select/option-script.html`
- `fast/forms/select/select-user-valid.html`
- `fast/forms/select/HTMLOptionElement_label02.html`
- `fast/forms/select/select-initial-position.html`
- `fast/forms/select/options-collection-set-string-length.html`
- `fast/forms/select/menulist-no-overflow.html`
- `fast/forms/select/select-appearance.html`
- `fast/forms/select/listbox-oninput-fired.html`
- `fast/forms/select/length-not-overridden.html`
- `fast/forms/select/menulist-no-renderer-onmousedown.html`
- `fast/forms/select/select-selectedIndex-bug-12942.html`
- `fast/forms/select/select-show-picker.html`
- `fast/forms/select/select-percent-width.html`
- `fast/forms/select/select-appearance-multiple.html`
- `fast/forms/select/select-dirty-parent-pref-widths.html`
- `fast/forms/select/select-size.html`
- `fast/forms/select/appearance-menulist-crash.html`
- `fast/forms/select/select-overflow-scroll.html`
- `fast/forms/select/ignore-keydown-with-modifiers.html`
- `fast/forms/select/listbox-selection.html`
- `fast/forms/select/menulist-onchange-fired-with-key-up-down.html`
- `fast/forms/select/menulist-baseline-with-emoji.html`
- `fast/forms/select/selected-index-value.html`
- `fast/forms/select/listbox-group-indent.html`
- `fast/forms/select/select-overflow-baseline.html`
- `fast/forms/select/select-validation-assertion.html`
- `fast/forms/select/option-strip-unicode-spaces.html`
- `fast/forms/select/select-state-restore.html`
- `fast/forms/select/select-element-item-argument.html`
- `fast/forms/select/select-change-popup-to-listbox-in-event-handler.html`
- `fast/forms/select/intrinsic-min-width-applies-with-fixed-width.html`
- `fast/forms/select/listbox-disabled-no-autoscroll.html`
- `fast/forms/select/listbox-selection-2.html`
- `fast/forms/select/menulist-disabled-selected-option.html`
- `fast/forms/select/select-empty-optgroup-crash.html`
- `fast/forms/select/multiselect-in-listbox-via-keyboard.html`
- `fast/forms/select/listbox-line-height.html`
- `fast/forms/select/select-clientheight-with-multiple-attr.html`
- `fast/forms/select/select-remove-option-single.html`
- `fast/forms/select/select-size-invalid.html`
- `fast/forms/select/setting-to-invalid-value.html`
- `fast/forms/select/option-selecting.html`
- `fast/forms/select/listbox-height-with-before.html`
- `fast/forms/select/menulist-popup-mutation-crash.html`
- `fast/forms/select/select-reset-multiple-selections-4-single-selection.html`
- `fast/forms/select/select-set-length-optgroup.html`
- `fast/forms/select/select-set-length.html`
- `fast/forms/select/option-prototype.html`
- `fast/forms/select/select-baseline.html`
- `fast/forms/select/option-constructor-selected.html`
- `fast/forms/select/listbox-typeahead-greek.html`
- `fast/forms/select/HTMLOptionElement_label04.html`
- `fast/forms/select/menulist-field-sizing-autofill.html`
- `fast/forms/select/select-width-font-change.html`
- `fast/forms/select/option-value-trim-html-spaces.html`
- `fast/forms/select/select-index-setter.html`
- `fast/forms/select/menulist-restrict-line-height.html`
- `fast/forms/select/exceptions.html`
- `fast/forms/select/select-accesskey-change-event.html`
- `fast/forms/select/select-reset.html`
- `fast/forms/select/listbox-with-display-none-option.html`
- `fast/forms/select/listbox-drag-in-from-outside.html`
- `fast/forms/select/HTMLOptionElement_selected.html`
- `fast/forms/select/select-background-none.html`
- `fast/forms/select/set-option-index-text.html`
- `fast/forms/select/select-option-accesskey-crash.html`
- `fast/forms/select/multiselect-in-listbox-mouse-release-outside.html`
- `fast/forms/select/listbox-typeahead-empty.html`
- `fast/forms/select/menulist-dynamic-style-change.html`
- `fast/forms/select/select-change-listbox-to-popup.html`
- `fast/forms/select/select-appearance-content-model-issues-usecounter.html`
- `fast/forms/select/select-assign-null.html`
- `fast/forms/select/option-in-optgroup-removal.html`
- `fast/forms/select/select-empty-option-height.html`
- `fast/forms/select/select-typeahead-crash.html`
- `fast/forms/select/remove-element-from-within-focus-handler-crash.html`
- `fast/forms/select/add-selected-option.html`
- `fast/forms/select/listbox-appearance-basic.html`
- `fast/forms/select/select-value-null.html`
- `fast/forms/select/menulist-selection-reset.html`
- `fast/forms/select/listbox-drag-in-non-multiple.html`
- `fast/forms/select/select-namedItem.html`
- `fast/forms/select/multiple-selected-options-innerHTML.html`
- `fast/forms/select/select-disabled.html`
- `fast/forms/select/listbox-scroll-after-options-removed.html`
- `fast/forms/select/select-selected.html`
- `fast/forms/select/select-text-transform.html`
- `fast/forms/select/select-selectedIndex.html`
- `fast/forms/select/option-dirtiness.html`
- `fast/forms/select/select-selection-reset-by-option-text.html`
- `fast/forms/select/select-change-listbox-to-popup-roundtrip.html`
- `fast/forms/select/optgroup-rendering.html`
- `fast/forms/select/styling-option-checked.html`
- `fast/forms/select/select-change-popup-to-listbox.html`
- `fast/forms/select/optgroup-disabled.html`
- `fast/forms/select/select-list-box-mouse-focus.html`
- `fast/forms/select/select-replace-option.html`
- `external/wpt/xhr/formdata/constructor.any.html`
- `external/wpt/xhr/formdata/iteration.any.worker.html`
- `external/wpt/xhr/formdata/set.any.worker.html`
- `external/wpt/xhr/formdata/constructor-submitter.html`
- `external/wpt/xhr/formdata/set-blob.any.html`
- `external/wpt/xhr/formdata/append.any.html`
- `external/wpt/xhr/formdata/delete.any.html`
- `external/wpt/xhr/formdata/has-formelement.html`
- `external/wpt/xhr/formdata/constructor.any.worker.html`
- `external/wpt/xhr/formdata/has.any.worker.html`
- `external/wpt/xhr/formdata/constructor-formelement.html`
- `external/wpt/xhr/formdata/get.any.html`
- `external/wpt/xhr/formdata/delete.any.worker.html`
- `external/wpt/xhr/formdata/delete-formelement.html`
- `external/wpt/xhr/formdata/append.any.worker.html`
- `external/wpt/xhr/formdata/get-formelement.html`
- `external/wpt/xhr/formdata/iteration.any.html`
- `external/wpt/xhr/formdata/get.any.worker.html`
- `external/wpt/xhr/formdata/has.any.html`
- `external/wpt/xhr/formdata/append-formelement.html`
- `external/wpt/xhr/formdata/constructor-submitter-coordinate.html`
- `external/wpt/xhr/formdata/set-formelement.html`
- `external/wpt/xhr/formdata/set.any.html`
- `external/wpt/xhr/formdata/submitter-coordinate-value.html`
- `external/wpt/xhr/formdata/foreach.any.html`
- `external/wpt/xhr/formdata/foreach.any.worker.html`
- `external/wpt/xhr/formdata/set-blob.any.worker.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`

</details>

## Performance

**Passed**: blink_perf.dom 0.1% overall (slowest story deep_tree_clonenode_html_1 6.8%). Medians of 3 rounds on a shared PC; fails above 10%.

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

Ran 2026-12-17 23:19 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 51.3 minutes.

21 stories: 21 passed.

<details><summary>21 passed</summary>

- `blink_perf.dom/select_single_remove_html_1 (select-single-remove)` (-0.4%)
- `blink_perf.dom/select_multiple_add_html_1 (select-multiple-add)` (0%)
- `blink_perf.dom/remove_text_nodes_under_subtree_observer_html_1 (remove-text-nodes-under-subtree-observer)` (0%)
- `blink_perf.dom/select_open_picker_html_1 (select-open-picker)` (-1.7%)
- `blink_perf.dom/custom_element_default_style_html_1 (custom-element-default-style)` (-0.5%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_html_1 (child-list-mutation-with-unrelated-observer)` (-0.4%)
- `blink_perf.dom/insert_text_with_dir_auto_html_1 (insert-text-with-dir-auto)` (0.2%)
- `blink_perf.dom/select_single_add_html_1 (select-single-add)` (-0.3%)
- `blink_perf.dom/clone_node_containing_form_elements_inserted_into_collection_html_1 (clone-node-containing-form-elements-inserted-into-collection)` (-0.2%)
- `blink_perf.dom/customizable_select_single_remove_html_1 (customizable-select-single-remove)` (-0.5%)
- `blink_perf.dom/customizable_select_single_add_html_1 (customizable-select-single-add)` (-0.8%)
- `blink_perf.dom/custom_element_default_style_with_shadow_html_1 (custom-element-default-style-with-shadow)` (-0.4%)
- `blink_perf.dom/deep_tree_clonenode_html_1 (deep-tree-clonenode)` (6.8%)
- `blink_perf.dom/replace_text_with_dir_auto_html_1 (replace-text-with-dir-auto)` (0.3%)
- `blink_perf.dom/range_get_client_rects_deep_tree_html_1 (range-get-client-rects-deep-tree)` (0.6%)
- `blink_perf.dom/modify_element_title_html_1 (modify-element-title)` (-0.1%)
- `blink_perf.dom/modify_element_id_html_1 (modify-element-id)` (-0.3%)
- `blink_perf.dom/modify_element_classname_html_1 (modify-element-classname)` (-0.1%)
- `blink_perf.dom/long_sibling_list_html_1 (long-sibling-list)` (-0.4%)
- `blink_perf.dom/range_select_node_html_1 (range-select-node)` (0.1%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_connected_html_1 (child-list-mutation-with-unrelated-observer-connected)` (-0.2%)

</details>

## Security review

**Passed**: The template is parsed in C++ from an author-controlled attribute. The parser is a bounded index loop over WTF::String code units (every read is checked against length; String::operator[] is bounds-checked), builds the output with StringBuilder, and never evaluates anything. The output length is about the template length plus the value length times the number of placeholders, so it is limited by attribute size: no integer overflow in practice, and StringBuilder checks its own capacity. No script runs while the entry list is built (the formdata event fires afterwards, as before), no new IPC, nothing cross-origin. Only the submitted string changes, and the page could already set that string with script.

The patch writer's review against Chromium's security guidelines.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
