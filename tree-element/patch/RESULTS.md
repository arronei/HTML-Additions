# The `tree` element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 173/173 proposal tests; web_tests: All 18 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/tree-element`.

Ran 2027-01-01 23:09 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 0.9 minutes.

38 tests: 35 passed, 3 skipped.

### Didn't pass or didn't run

- `wpt_internal/tree-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/tree-element/manual/rendering-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/tree-element/manual/find-in-page-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>35 passed</summary>

- `tree-element/tests/accessibility.html` (6/6 subtests)
- `tree-element/tests/events.html` (25/25 subtests)
- `tree-element/tests/examples.html` (11/11 subtests)
- `tree-element/tests/focus.html` (13/13 subtests)
- `tree-element/tests/idl.html` (16/16 subtests)
- `tree-element/tests/keyboard.html` (20/20 subtests)
- `tree-element/tests/pointer.html` (15/15 subtests)
- `tree-element/tests/pseudo-elements.html` (8/8 subtests)
- `tree-element/tests/rendering.html` (16/16 subtests)
- `tree-element/tests/revealing.html` (7/7 subtests)
- `tree-element/tests/rows.html` (7/7 subtests)
- `tree-element/tests/stray.html` (9/9 subtests)
- `tree-element/tests/type-ahead.html` (16/16 subtests)
- `tree-element/tests/reftests/default-tree.html` (1/1 subtests)
- `tree-element/tests/reftests/stray-items.html` (1/1 subtests)
- `tree-element/tests/reftests/styling-example.html` (1/1 subtests)
- `tree-element/tests/reftests/tree-group.html` (1/1 subtests)
- `wpt_internal/tree-element/reftests/tree-group.html`
- `wpt_internal/tree-element/reftests/stray-items.html`
- `wpt_internal/tree-element/reftests/styling-example.html`
- `wpt_internal/tree-element/reftests/default-tree.html`
- `wpt_internal/tree-element/keyboard.html`
- `wpt_internal/tree-element/rows.html`
- `wpt_internal/tree-element/events.html`
- `wpt_internal/tree-element/edge-cases.html`
- `wpt_internal/tree-element/pointer.html`
- `wpt_internal/tree-element/rendering.html`
- `wpt_internal/tree-element/focus.html`
- `wpt_internal/tree-element/examples.html`
- `wpt_internal/tree-element/type-ahead.html`
- `wpt_internal/tree-element/accessibility.html`
- `wpt_internal/tree-element/idl.html`
- `wpt_internal/tree-element/stray.html`
- `wpt_internal/tree-element/pseudo-elements.html`
- `wpt_internal/tree-element/revealing.html`

</details>

## Memory safety

**Passed**: 329 tests ran as expected, 4 didn't: 4 of them also fail without the feature.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2027-01-01 23:09 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 2.9 minutes.

336 tests: 329 passed, 3 skipped, 4 known failures.

### Didn't pass or didn't run

- `fast/css/invalidation/range-pseudo.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  -PASS internals.updateStyleAndReturnAffectedElementCount() is 2
  +FAIL internals.updateStyleAndReturnAffectedElementCount() should be 2. Was 4.</pre>

  </details>
- `fast/css/invalidation/nth-pseudo.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Prepending an element sibling causing :nth-child class invalidation.
  +  assert_equals: expected 2 but got 5
  +[FAIL] Removing nth-sibling affecting targeted descendant with sibling invalidation.
  +  assert_equals: expected 2 but got 18
  +[FAIL] Inserting nth-sibling affecting targeted descendant with sibling invalidation.
  +  assert_equals: expected 3 but got 19
  +Harness: the test ran to completion.</pre>

  </details>
- `fast/css/invalidation/fieldset-disabled.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Use descendant invalidation set for :disabled fieldset.
  +  assert_equals: expected 3 but got 10
  +Harness: the test ran to completion.</pre>

  </details>
- `fast/css/invalidation/rule-change.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Removed style rules should not cause invalidation
  +  assert_equals: expected 1 but got 4
  +Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tree-element/manual/rendering-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/tree-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/tree-element/manual/find-in-page-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>329 passed</summary>

- `wpt_internal/tree-element/focus.html`
- `wpt_internal/tree-element/reftests/stray-items.html`
- `wpt_internal/tree-element/reftests/default-tree.html`
- `wpt_internal/tree-element/reftests/styling-example.html`
- `wpt_internal/tree-element/reftests/tree-group.html`
- `wpt_internal/tree-element/idl.html`
- `wpt_internal/tree-element/examples.html`
- `wpt_internal/tree-element/pseudo-elements.html`
- `wpt_internal/tree-element/keyboard.html`
- `wpt_internal/tree-element/accessibility.html`
- `wpt_internal/tree-element/rendering.html`
- `wpt_internal/tree-element/revealing.html`
- `wpt_internal/tree-element/events.html`
- `wpt_internal/tree-element/type-ahead.html`
- `wpt_internal/tree-element/stray.html`
- `wpt_internal/tree-element/rows.html`
- `wpt_internal/tree-element/edge-cases.html`
- `wpt_internal/tree-element/pointer.html`
- `fast/forms/label/label-click-by-script.html`
- `fast/forms/label/hover-on-moving-mouse-checkbox-to-parent-label.html`
- `fast/forms/label/label-control.html`
- `fast/forms/label/labels-add-htmlFor-label.html`
- `fast/forms/label/labelable-elements.html`
- `fast/forms/label/labels-set-htmlFor-attribute.html`
- `fast/forms/label/label-selection-by-textSelection-and-click.html`
- `fast/forms/label/contenteditable-label-focus.html`
- `fast/forms/label/labels-add-parent-label.html`
- `fast/forms/label/label-selection.html`
- `fast/forms/label/label-assertion-with-active-style.html`
- `fast/forms/label/detached-document.html`
- `fast/forms/label/labels-parent-and-sibling-labels.html`
- `fast/forms/label/selection-disabled-label.html`
- `fast/forms/label/labels-item-index.html`
- `fast/forms/label/labels-multiple-sibling-labels.html`
- `fast/forms/label/label-click.html`
- `fast/forms/label/labels-change-htmlFor-attribute.html`
- `fast/forms/label/label-event-order.html`
- `fast/forms/label/label-selection-by-dragging.html`
- `fast/forms/label/labels-custom-property.html`
- `fast/forms/label/contenteditable-label-focus-tab.html`
- `fast/forms/label/label-focus.html`
- `fast/forms/label/labels-remove-htmlFor-label.html`
- `fast/forms/label/labels-contenteditable.html`
- `fast/forms/label/labels-remove-parent-label.html`
- `fast/forms/label/continous-click-on-label.html`
- `fast/forms/label/label-contains-other-interactive-content.html`
- `fast/forms/label/labels-remove-htmlFor-attribute.html`
- `fast/forms/label/labels-owner-node-adopted.html`
- `fast/css/invalidation/sibling-inserted.html`
- `fast/css/invalidation/webkit-any-universal.html`
- `fast/css/invalidation/scrollbar-pseudo.html`
- `fast/css/invalidation/required-optional-pseudo.html`
- `fast/css/invalidation/add-first-line-style.html`
- `fast/css/invalidation/independent-inheritance-fast-path-inherit-keyword.html`
- `fast/css/invalidation/sheet-loaded-before-invalidation.html`
- `fast/css/invalidation/slotted.html`
- `fast/css/invalidation/empty-pseudo.html`
- `fast/css/invalidation/sibling-mutation-min-direct.html`
- `fast/css/invalidation/sub-selector-adjacent-cancellation.html`
- `fast/css/invalidation/content-attr-style-mutation.html`
- `fast/css/invalidation/valid-invalid-pseudo.html`
- `fast/css/invalidation/universal-sibling-before.html`
- `fast/css/invalidation/shadow-add-sheet-host.html`
- `fast/css/invalidation/targeted-hover-invalidation.html`
- `fast/css/invalidation/subtree-with-sibling.html`
- `fast/css/invalidation/targeted-class-any-pseudo.html`
- `fast/css/invalidation/targeted-class-host-context.html`
- `fast/css/invalidation/webkit-autofill-pseudo.html`
- `fast/css/invalidation/fullscreen.html`
- `fast/css/invalidation/in-and-out-of-range-pseudo.html`
- `fast/css/invalidation/explicit-inheritance-flag.html`
- `fast/css/invalidation/sibling-mutation-assert.html`
- `fast/css/invalidation/targeted-class-custom-pseudo.html`
- `fast/css/invalidation/reschedule-for-removed-sibling.html`
- `fast/css/invalidation/style-invalidation-before-attach.html`
- `fast/css/invalidation/targeted-attribute-scope.html`
- `fast/css/invalidation/in-range-pseudo.html`
- `fast/css/invalidation/scrollbar-pseudo-classes.html`
- `fast/css/invalidation/non-independent-inheritance-identical-computed-styles.html`
- `fast/css/invalidation/style-update-with-added-stylesheet.html`
- `fast/css/invalidation/clears-invalidation-whole-tree.html`
- `fast/css/invalidation/autofill-pseudo.html`
- `fast/css/invalidation/explicit-inheritance-non-inherited-hover.html`
- `fast/css/invalidation/indeterminate-pseudo.html`
- `fast/css/invalidation/remove-multiple-siblings.html`
- `fast/css/invalidation/invalidation-set-with-adjacent-combinators.html`
- `fast/css/invalidation/sibling-inserted-removed-shadow.html`
- `fast/css/invalidation/shadow-root-sibling-invalidation-crash-2.html`
- `fast/css/invalidation/detach-reattach.html`
- `fast/css/invalidation/first-last-only-child.html`
- `fast/css/invalidation/recalc-direct-adjacent-002.html`
- `fast/css/invalidation/explicit-inheritance-non-inherited.html`
- `fast/css/invalidation/invalidation-set-compound.html`
- `fast/css/invalidation/sheet-ruleset-invalidation.html`
- `fast/css/invalidation/webkit-any.html`
- `fast/css/invalidation/class-invalidation-after-adding-sheet.html`
- `fast/css/invalidation/explicit-inheritance-propagation.html`
- `fast/css/invalidation/recalc-direct-adjacent-001.html`
- `fast/css/invalidation/shadow-add-sheet-slot.html`
- `fast/css/invalidation/font-face-shape-together-crash.html`
- `fast/css/invalidation/input-search-incremental.html`
- `fast/css/invalidation/class-sibling-universal.html`
- `fast/css/invalidation/targeted-class-type-selectors.html`
- `fast/css/invalidation/font-feature-settings.html`
- `fast/css/invalidation/any-link-pseudo.html`
- `fast/css/invalidation/reattach-with-sibling-invalidation.html`
- `fast/css/invalidation/full-page-media.html`
- `fast/css/invalidation/target-pseudo.html`
- `fast/css/invalidation/targeted-class-id.html`
- `fast/css/invalidation/no-invalidation-set-local-style.html`
- `fast/css/invalidation/read-only-write-pseudo.html`
- `fast/css/invalidation/independent-inheritance-fast-path.html`
- `fast/css/invalidation/targeted-class-style-invalidation.html`
- `fast/css/invalidation/content-attr.html`
- `fast/css/invalidation/link-pseudo.html`
- `fast/css/invalidation/targeted-attribute-style-invalidation.html`
- `fast/css/invalidation/defined-pseudo.html`
- `fast/css/invalidation/targeted-class-whole-subtree.html`
- `fast/css/invalidation/visited-pseudo.html`
- `fast/css/invalidation/attribute-change-affect-siblings.html`
- `fast/css/invalidation/enabled-pseudo.html`
- `fast/css/invalidation/shadow-host-toggle.html`
- `fast/css/invalidation/font-face-load.html`
- `fast/css/invalidation/namespaced-attribute.html`
- `fast/css/invalidation/independent-inheritance-fast-path-slots.html`
- `fast/css/invalidation/inherit-through-insertion-point-v0.html`
- `fast/css/invalidation/targeted-id-style-invalidation.html`
- `fast/css/invalidation/lazy-reattach-object.html`
- `fast/css/invalidation/webkit-any-link-pseudo.html`
- `fast/css/invalidation/selection-pseudo.html`
- `fast/css/invalidation/empty-pseudo-sibling.html`
- `fast/css/invalidation/reschedule-on-document-crash.html`
- `fast/css/invalidation/content-attr-style-addition.html`
- `fast/css/invalidation/checked-pseudo.html`
- `fast/css/invalidation/dynamic-selector-list-pseudo.html`
- `fast/css/invalidation/mixed-case-tag-selector.html`
- `fast/css/invalidation/hover-first-letter-sibling.html`
- `fast/css/invalidation/remove-first-line-style.html`
- `fast/css/invalidation/invalidation-set-not.html`
- `fast/css/invalidation/removed-hover-shadow-rule.html`
- `fast/css/invalidation/independent-inheritance-fast-path-initial-keyword.html`
- `fast/css/invalidation/toggle-style-inside-shadow-root.html`
- `fast/css/invalidation/shadow-root-sibling-invalidation-crash.html`
- `fast/css/invalidation/disabled-pseudo.html`
- `fast/css/invalidation/detach-reattach-shadow.html`
- `fast/css/invalidation/lang-pseudo.html`
- `fast/css/invalidation/targeted-class-host-pseudo.html`
- `fast/css/invalidation/compound.html`
- `fast/css/invalidation/independent-inheritance-fast-path-multiple-properties.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-linear-gradient-gcs.html`
- `external/wpt/css/css-values/tree-counting/calc-sibling-function.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-percent-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-if-style-query.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-font-weight-dynamic.html`
- `external/wpt/css/css-values/tree-counting/tree-scoped-sibling-function.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-value-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-font-style-dynamic.html`
- `external/wpt/css/css-values/tree-counting/calc-sibling-function-in-shadow-dom.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-invalidation.html`
- `external/wpt/css/css-values/tree-counting/sibling-count-rule-cache.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-length-value-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-container-query-invalidation.html`
- `external/wpt/css/css-values/tree-counting/trig-functions-with-runtime-angle-arguments.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-transform-dynamic.html`
- `external/wpt/css/css-values/tree-counting/trig-functions-in-gradient-position.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-rotate-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-descriptors.tentative.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-media-query.tentative.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-scale-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-font-variation-settings-dynamic.html`
- `external/wpt/css/css-values/tree-counting/calc-sibling-function-parsing.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-registered-properties-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-container-query.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-palette-mix-dynamic.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-scroller-layout-update.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-navigation-scroller-interactive-child.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-navigation-scroller-delegatesFocus.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-navigation-scroller-tabindex.html`
- `external/wpt/shadow-dom/focus-navigation/focus-unassignable-slot.html`
- `external/wpt/shadow-dom/focus-navigation/menu/tentative/focus-menu-elements.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slots-in-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-with-tabindex.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-fixed-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-across-scopes.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-visual-wrapped-fragmentation.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-fixed-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-rows.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-focusable-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-iframe.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-visual-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-006.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-013.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-008.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-004.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-visual-fragmentation.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-absolute-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-position-absolute.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-auto-flow-reading-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dense-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-position-fixed.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-absolute-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column-fill-reverse-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-slots.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-001.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-full-width-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-display-contents.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-017.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-owning-seed-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/simplified-layout.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/carousel-grid-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-popover.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-009.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-absolute-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-reading-order-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row-fill-reverse-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-018.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-columns-fragmentation.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-019.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-fixed-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/source-order-invalid.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-003.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-015.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-010.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-negative-margin-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-016.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/source-order-valid.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dense-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-011.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-fragmented-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-008.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-absolute-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-on-shadow-host.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-001.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-014.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-column-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-flow.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-fragmented-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-004.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-003.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-012.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-full-width-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-owning-seed-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/normal.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-descendants-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-column-vertical-rl-rtl.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-row-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-row-vertical-rl-rtl.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-negative-margin-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-columns.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-020.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-fixed-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-nested-grids.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-007.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-002.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-021.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-row-vertical-rl-rtl.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-007.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-002.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-column-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-011.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-006.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-overlapping-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-010.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-focusable-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-pseudo-elements.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-overlapping-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-005.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested.html`
- `external/wpt/shadow-dom/focus-navigation/focus-with-negative-index.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-shadow-in-fallback.html`
- `external/wpt/shadow-dom/focus-navigation/focus-reverse-unassignable-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-reverse-unassigned-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested-delegatesFocus.html`
- `external/wpt/shadow-dom/focus-navigation/focus-nested-slots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-negative-tabindex-at-end-of-shadow-tree.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-with-delegatesFocus.html`
- `external/wpt/shadow-dom/focus-navigation/focus-nested-unassignable-slots.html`
- `external/wpt/shadow-dom/focus-navigation/delegatesFocus-highlight-sibling.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-web-component-radio.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-fallback.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-radio-group-shadow-roots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested-fallback.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-shadow-in-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested-2levels.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-fallback-default-tabindex.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-findstring-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-details-element-fragment.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-keyboard-activation.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-content-user-modify.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-name-exclusivity-fragment-insertion.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-summary-change-after-rendering.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-cq-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-top-layer-elements-in-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/modified-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/closed-details-layout-apis.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-add-summary.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source-commandfor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-window-find-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute-dynamic-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggleEvent.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-ax-slot-recalc-crash.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-zero.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-default-value.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-positive.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter-frame.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-negative.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-order.html`

</details>

## Regressions

**Passed**: 311 tests ran as expected, 4 didn't: 4 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2027-01-01 23:09 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 1.8 minutes.

315 tests: 311 passed, 4 known failures.

### Didn't pass or didn't run

- `fast/css/invalidation/range-pseudo.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  -PASS internals.updateStyleAndReturnAffectedElementCount() is 2
  +FAIL internals.updateStyleAndReturnAffectedElementCount() should be 2. Was 4.</pre>

  </details>
- `fast/css/invalidation/nth-pseudo.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Prepending an element sibling causing :nth-child class invalidation.
  +  assert_equals: expected 2 but got 5
  +[FAIL] Removing nth-sibling affecting targeted descendant with sibling invalidation.
  +  assert_equals: expected 2 but got 18
  +[FAIL] Inserting nth-sibling affecting targeted descendant with sibling invalidation.
  +  assert_equals: expected 3 but got 19
  +Harness: the test ran to completion.</pre>

  </details>
- `fast/css/invalidation/fieldset-disabled.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Use descendant invalidation set for :disabled fieldset.
  +  assert_equals: expected 3 but got 10
  +Harness: the test ran to completion.</pre>

  </details>
- `fast/css/invalidation/rule-change.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Removed style rules should not cause invalidation
  +  assert_equals: expected 1 but got 4
  +Harness: the test ran to completion.</pre>

  </details>

<details markdown="1"><summary>311 passed</summary>

- `fast/css/invalidation/required-optional-pseudo.html`
- `fast/css/invalidation/removed-hover-shadow-rule.html`
- `fast/css/invalidation/recalc-direct-adjacent-002.html`
- `fast/css/invalidation/empty-pseudo-sibling.html`
- `fast/css/invalidation/independent-inheritance-fast-path-inherit-keyword.html`
- `fast/css/invalidation/sub-selector-adjacent-cancellation.html`
- `fast/css/invalidation/indeterminate-pseudo.html`
- `fast/css/invalidation/targeted-attribute-style-invalidation.html`
- `fast/css/invalidation/shadow-root-sibling-invalidation-crash.html`
- `fast/css/invalidation/targeted-attribute-scope.html`
- `fast/css/invalidation/webkit-any.html`
- `fast/css/invalidation/explicit-inheritance-flag.html`
- `fast/css/invalidation/shadow-add-sheet-host.html`
- `fast/css/invalidation/empty-pseudo.html`
- `fast/css/invalidation/autofill-pseudo.html`
- `fast/css/invalidation/sibling-mutation-assert.html`
- `fast/css/invalidation/lazy-reattach-object.html`
- `fast/css/invalidation/targeted-class-custom-pseudo.html`
- `fast/css/invalidation/non-independent-inheritance-identical-computed-styles.html`
- `fast/css/invalidation/targeted-class-type-selectors.html`
- `fast/css/invalidation/invalidation-set-with-adjacent-combinators.html`
- `fast/css/invalidation/targeted-class-any-pseudo.html`
- `fast/css/invalidation/independent-inheritance-fast-path-slots.html`
- `fast/css/invalidation/attribute-change-affect-siblings.html`
- `fast/css/invalidation/compound.html`
- `fast/css/invalidation/invalidation-set-compound.html`
- `fast/css/invalidation/remove-first-line-style.html`
- `fast/css/invalidation/shadow-root-sibling-invalidation-crash-2.html`
- `fast/css/invalidation/mixed-case-tag-selector.html`
- `fast/css/invalidation/link-pseudo.html`
- `fast/css/invalidation/webkit-any-universal.html`
- `fast/css/invalidation/fullscreen.html`
- `fast/css/invalidation/clears-invalidation-whole-tree.html`
- `fast/css/invalidation/shadow-add-sheet-slot.html`
- `fast/css/invalidation/explicit-inheritance-non-inherited.html`
- `fast/css/invalidation/sibling-inserted-removed-shadow.html`
- `fast/css/invalidation/recalc-direct-adjacent-001.html`
- `fast/css/invalidation/targeted-class-style-invalidation.html`
- `fast/css/invalidation/no-invalidation-set-local-style.html`
- `fast/css/invalidation/reattach-with-sibling-invalidation.html`
- `fast/css/invalidation/in-and-out-of-range-pseudo.html`
- `fast/css/invalidation/checked-pseudo.html`
- `fast/css/invalidation/content-attr.html`
- `fast/css/invalidation/lang-pseudo.html`
- `fast/css/invalidation/targeted-class-host-context.html`
- `fast/css/invalidation/font-feature-settings.html`
- `fast/css/invalidation/scrollbar-pseudo.html`
- `fast/css/invalidation/inherit-through-insertion-point-v0.html`
- `fast/css/invalidation/scrollbar-pseudo-classes.html`
- `fast/css/invalidation/style-update-with-added-stylesheet.html`
- `fast/css/invalidation/style-invalidation-before-attach.html`
- `fast/css/invalidation/disabled-pseudo.html`
- `fast/css/invalidation/valid-invalid-pseudo.html`
- `fast/css/invalidation/independent-inheritance-fast-path-multiple-properties.html`
- `fast/css/invalidation/detach-reattach.html`
- `fast/css/invalidation/hover-first-letter-sibling.html`
- `fast/css/invalidation/remove-multiple-siblings.html`
- `fast/css/invalidation/read-only-write-pseudo.html`
- `fast/css/invalidation/content-attr-style-addition.html`
- `fast/css/invalidation/invalidation-set-not.html`
- `fast/css/invalidation/explicit-inheritance-non-inherited-hover.html`
- `fast/css/invalidation/sheet-ruleset-invalidation.html`
- `fast/css/invalidation/universal-sibling-before.html`
- `fast/css/invalidation/webkit-any-link-pseudo.html`
- `fast/css/invalidation/in-range-pseudo.html`
- `fast/css/invalidation/targeted-hover-invalidation.html`
- `fast/css/invalidation/sheet-loaded-before-invalidation.html`
- `fast/css/invalidation/reschedule-on-document-crash.html`
- `fast/css/invalidation/content-attr-style-mutation.html`
- `fast/css/invalidation/defined-pseudo.html`
- `fast/css/invalidation/dynamic-selector-list-pseudo.html`
- `fast/css/invalidation/namespaced-attribute.html`
- `fast/css/invalidation/font-face-load.html`
- `fast/css/invalidation/shadow-host-toggle.html`
- `fast/css/invalidation/visited-pseudo.html`
- `fast/css/invalidation/explicit-inheritance-propagation.html`
- `fast/css/invalidation/targeted-id-style-invalidation.html`
- `fast/css/invalidation/class-invalidation-after-adding-sheet.html`
- `fast/css/invalidation/any-link-pseudo.html`
- `fast/css/invalidation/targeted-class-host-pseudo.html`
- `fast/css/invalidation/targeted-class-id.html`
- `fast/css/invalidation/independent-inheritance-fast-path.html`
- `fast/css/invalidation/sibling-inserted.html`
- `fast/css/invalidation/enabled-pseudo.html`
- `fast/css/invalidation/subtree-with-sibling.html`
- `fast/css/invalidation/target-pseudo.html`
- `fast/css/invalidation/independent-inheritance-fast-path-initial-keyword.html`
- `fast/css/invalidation/first-last-only-child.html`
- `fast/css/invalidation/input-search-incremental.html`
- `fast/css/invalidation/webkit-autofill-pseudo.html`
- `fast/css/invalidation/class-sibling-universal.html`
- `fast/css/invalidation/sibling-mutation-min-direct.html`
- `fast/css/invalidation/add-first-line-style.html`
- `fast/css/invalidation/slotted.html`
- `fast/css/invalidation/reschedule-for-removed-sibling.html`
- `fast/css/invalidation/selection-pseudo.html`
- `fast/css/invalidation/targeted-class-whole-subtree.html`
- `fast/css/invalidation/font-face-shape-together-crash.html`
- `fast/css/invalidation/detach-reattach-shadow.html`
- `fast/css/invalidation/full-page-media.html`
- `fast/css/invalidation/toggle-style-inside-shadow-root.html`
- `fast/forms/label/hover-on-moving-mouse-checkbox-to-parent-label.html`
- `fast/forms/label/labelable-elements.html`
- `fast/forms/label/labels-parent-and-sibling-labels.html`
- `fast/forms/label/label-selection.html`
- `fast/forms/label/label-event-order.html`
- `fast/forms/label/label-click.html`
- `fast/forms/label/continous-click-on-label.html`
- `fast/forms/label/labels-remove-parent-label.html`
- `fast/forms/label/labels-item-index.html`
- `fast/forms/label/labels-custom-property.html`
- `fast/forms/label/labels-remove-htmlFor-label.html`
- `fast/forms/label/labels-remove-htmlFor-attribute.html`
- `fast/forms/label/labels-add-htmlFor-label.html`
- `fast/forms/label/labels-add-parent-label.html`
- `fast/forms/label/labels-owner-node-adopted.html`
- `fast/forms/label/label-selection-by-dragging.html`
- `fast/forms/label/contenteditable-label-focus-tab.html`
- `fast/forms/label/label-control.html`
- `fast/forms/label/detached-document.html`
- `fast/forms/label/labels-contenteditable.html`
- `fast/forms/label/label-assertion-with-active-style.html`
- `fast/forms/label/contenteditable-label-focus.html`
- `fast/forms/label/labels-multiple-sibling-labels.html`
- `fast/forms/label/selection-disabled-label.html`
- `fast/forms/label/labels-change-htmlFor-attribute.html`
- `fast/forms/label/label-selection-by-textSelection-and-click.html`
- `fast/forms/label/label-click-by-script.html`
- `fast/forms/label/label-focus.html`
- `fast/forms/label/labels-set-htmlFor-attribute.html`
- `fast/forms/label/label-contains-other-interactive-content.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-navigation-scroller-tabindex.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-navigation-scroller-delegatesFocus.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-navigation-scroller-interactive-child.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-scroller-layout-update.html`
- `external/wpt/shadow-dom/focus-navigation/menu/tentative/focus-menu-elements.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-020.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-focusable-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-008.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-row-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row-fill-reverse-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-003.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/simplified-layout.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-overlapping-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-010.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-absolute-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-visual-wrapped-fragmentation.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-descendants-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-016.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dense-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-columns.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-fragmented-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-018.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-iframe.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/source-order-valid.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-fixed-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-owning-seed-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-pseudo-elements.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-fixed-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-display-contents.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-006.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-columns-fragmentation.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-013.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/normal.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-row-vertical-rl-rtl.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-006.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-column-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/carousel-grid-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-column-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-row-vertical-rl-rtl.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dense-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-visual-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-002.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-focusable-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-001.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-011.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-017.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-014.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-fixed-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-reading-order-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-slots.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-007.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-full-width-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-003.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-position-fixed.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-popover.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-across-scopes.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-019.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-001.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-rows.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-negative-margin-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-absolute-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-overlapping-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-column-vertical-rl-rtl.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-full-width-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-fragmented-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-position-absolute.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-flow.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-012.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/source-order-invalid.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-008.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-021.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-010.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-009.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-absolute-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-011.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-owning-seed-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-auto-flow-reading-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-015.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-fixed-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-005.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-002.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-absolute-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-004.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-nested-grids.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column-fill-reverse-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-004.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-negative-margin-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-visual-fragmentation.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-on-shadow-host.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-007.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-fallback-default-tabindex.html`
- `external/wpt/shadow-dom/focus-navigation/focus-unassignable-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-with-tabindex.html`
- `external/wpt/shadow-dom/focus-navigation/focus-nested-slots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-with-negative-index.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested-delegatesFocus.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested-fallback.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slots-in-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-web-component-radio.html`
- `external/wpt/shadow-dom/focus-navigation/delegatesFocus-highlight-sibling.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-shadow-in-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-reverse-unassignable-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-with-delegatesFocus.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation.html`
- `external/wpt/shadow-dom/focus-navigation/focus-reverse-unassigned-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-fallback.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-shadow-in-fallback.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-radio-group-shadow-roots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-negative-tabindex-at-end-of-shadow-tree.html`
- `external/wpt/shadow-dom/focus-navigation/focus-nested-unassignable-slots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested-2levels.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-media-query.tentative.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-value-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-if-style-query.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-scale-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-registered-properties-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-font-variation-settings-dynamic.html`
- `external/wpt/css/css-values/tree-counting/calc-sibling-function.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-font-weight-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-container-query-invalidation.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-invalidation.html`
- `external/wpt/css/css-values/tree-counting/calc-sibling-function-in-shadow-dom.html`
- `external/wpt/css/css-values/tree-counting/trig-functions-with-runtime-angle-arguments.html`
- `external/wpt/css/css-values/tree-counting/calc-sibling-function-parsing.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-palette-mix-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-font-style-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-transform-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-count-rule-cache.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-length-value-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-rotate-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-percent-dynamic.html`
- `external/wpt/css/css-values/tree-counting/trig-functions-in-gradient-position.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-linear-gradient-gcs.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-descriptors.tentative.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-container-query.html`
- `external/wpt/css/css-values/tree-counting/tree-scoped-sibling-function.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter-frame.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-positive.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-zero.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-order.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-default-value.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-negative.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-summary-change-after-rendering.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-details-element-fragment.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-keyboard-activation.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-name-exclusivity-fragment-insertion.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-findstring-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-cq-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source-commandfor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/closed-details-layout-apis.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-top-layer-elements-in-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/modified-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-window-find-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-content-user-modify.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute-dynamic-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggleEvent.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-ax-slot-recalc-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-add-summary.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/display-table-with-rt-crash.html`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy. A story that gives a number only with the feature off fails its suite.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No IPC, no new storage and nothing cross-origin.
- Script runs only where the spec fires events: beforetoggle and activate from user actions and the open setter, toggle from a cancellable DOM-manipulation task holding the branch with WrapPersistent (as `<details>` does), and the focus fix-up task holds the branch with WrapWeakPersistent and rechecks the tree and focus before acting.
- After each event the code rechecks state (the open attribute, the tree) instead of trusting values read before it.
- Nothing runs script during style, layout or slot assignment: ManuallyAssignSlots only reads children, and tree-level() only walks parents.
- GC objects are held in Member, WeakMember and HeapVector; type-ahead indexes a String only within its length.
- The row's UA shadow root and the item's slots are created by the engine, never from page input.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `tree-element/tests/pointer.html`: The list box in the row has `appearance: base-select`. No assertion changed.
  - Why: Chromium's own test runner sends no click event for a list box with the native appearance.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
