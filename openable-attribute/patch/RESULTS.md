# Openable attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 127/127 proposal tests; web_tests: All 7 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/openable-attribute`.

Ran 2027-01-01 22:52 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 0.3 minutes.

15 tests: 14 passed, 1 skipped.

### Didn't pass or didn't run

- `wpt_internal/openable-attribute/manual/openable-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>14 passed</summary>

- `openable-attribute/tests/commands.html` (15/15 subtests)
- `openable-attribute/tests/events.html` (21/21 subtests)
- `openable-attribute/tests/focus.html` (16/16 subtests)
- `openable-attribute/tests/groups.html` (16/16 subtests)
- `openable-attribute/tests/idl.html` (10/10 subtests)
- `openable-attribute/tests/rendering.html` (33/33 subtests)
- `openable-attribute/tests/revealing.html` (16/16 subtests)
- `wpt_internal/openable-attribute/commands.html`
- `wpt_internal/openable-attribute/focus.html`
- `wpt_internal/openable-attribute/events.html`
- `wpt_internal/openable-attribute/groups.html`
- `wpt_internal/openable-attribute/revealing.html`
- `wpt_internal/openable-attribute/idl.html`
- `wpt_internal/openable-attribute/rendering.html`

</details>

## Memory safety

**Passed**: 610 tests ran as expected (603 passed, 7 didn't), 5 didn't: 2 of them also fail without the feature.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2027-01-01 22:52 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 6.2 minutes.

616 tests: 603 passed, 1 skipped, 3 unexpected pass, 7 expected failures, 2 known failures.

### Didn't pass or didn't run

- `external/wpt/html/semantics/popovers/popover-focus-source-contenteditable.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Focus navigation goes to popover after contenteditable source.
  +  assert_equals: Test with contenteditable source.: Step 4 expected Element node &lt;a href=&quot;#&quot; id=&quot;afterSource1&quot;&gt;after source1&lt;/a&gt; but got Element node &lt;div contenteditable=&quot;&quot; id=&quot;source1&quot;&gt;source1&lt;/div&gt;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/popovers/popover-hide-inactive-document.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] hidePopover() hides a showing popover=auto once its iframe is removed
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  [FAIL] hidePopover() hides a showing popover=auto once its iframe navigates away
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  [FAIL] hidePopover() hides a showing popover=manual once its iframe is removed
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  [FAIL] hidePopover() hides a showing popover=manual once its iframe navigates away
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/aria-combo-box-with-delay-add.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS CRASH TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] An option with an activedescendant pointing to it is selected.
  +  assert_true: State1 should be focusable. expected true got false
  +Harness: the test ran to completion.</pre>

  </details>
- `accessibility/slot-poison.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7efc0212aa78 URL: about:blank?reset-web-test</pre>

  </details>
- `accessibility/notification-listeners.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS CRASH TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +CONSOLE MESSAGE: got Focus on slider
  +CONSOLE MESSAGE: got Focus on global
  +CONSOLE MESSAGE: got Blur on select
  +CONSOLE MESSAGE: got Blur on global
  +CONSOLE MESSAGE: got Focus on slider
  +This is a testharness.js-based test.
  +[FAIL] This tests that a notification listener on an element only listens to that one element, and that a global notification listener listens to all notifications.
  +  assert_true: expected true got false
  +Harness: the test ran to completion.</pre>

  </details>
- `accessibility/scroll-containers.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS CRASH TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Test scroll container APIs.
  +  assert_true: expected true got undefined
  +Harness: the test ran to completion.</pre>

  </details>
- `accessibility/show-context-menu-shadowdom.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS CRASH TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] can use accessibility to show context menu on element that&#39;s obscured behind another
  +  Cannot read properties of undefined (reading &#39;role&#39;)
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +Harness Error. harness_status.status = 1 , harness_status.message = Unhandled rejection: The play() request was interrupted by a call to pause(). https://goo.gl/LdLk22
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-video-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +Harness Error. harness_status.status = 1 , harness_status.message = Unhandled rejection: The element has no supported sources.
  +[FAIL] invoking video with play-pause action makes video play
  +  assert_false: expected false got true
  +[FAIL] invoking playing video with play-pause action pauses it
  +  assert_false: expected false got true
  +[FAIL] invoking video with play action makes video play
  +  assert_false: expected false got true
  +[FAIL] invoking playing video with play action is a no-op
  +  assert_false: expected false got true
  +[FAIL] invoking playing video with pause action makes it pause
  +  assert_false: expected false got true
  +Harness: the test ran to completion.</pre>

  </details>
- `accessibility/customizable-select-option-text-replaced-crash.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (CRASH).
- `accessibility/customizable-select-option-element-removed-crash.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL CRASH).
- `accessibility/customizable-select-option-hidden-text-replaced-crash.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (CRASH).
- `wpt_internal/openable-attribute/manual/openable-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>603 passed</summary>

- `wpt_internal/openable-attribute/groups.html`
- `wpt_internal/openable-attribute/idl.html`
- `wpt_internal/openable-attribute/revealing.html`
- `wpt_internal/openable-attribute/rendering.html`
- `wpt_internal/openable-attribute/focus.html`
- `wpt_internal/openable-attribute/commands.html`
- `wpt_internal/openable-attribute/events.html`
- `accessibility/long-text.html`
- `accessibility/contenteditable-selection-with-ignored-nodes.html`
- `accessibility/scroll-to-global-point-nested.html`
- `accessibility/presentational-leaf.html`
- `accessibility/text-CSS-generated-content-default-action.html`
- `accessibility/aria-orientation.html`
- `accessibility/disabled-not-selectable.html`
- `accessibility/aria-checkbox-checked.html`
- `accessibility/aria-hidden-update.html`
- `accessibility/option-aria-checked.html`
- `accessibility/image-loaded-crash.html`
- `accessibility/inline-text-change-style.html`
- `accessibility/radio-button-title-label.html`
- `accessibility/svg-bounds.html`
- `accessibility/table-nofirstbody.html`
- `accessibility/canvas-description-and-role.html`
- `accessibility/link-inside-label.html`
- `accessibility/aria-tab-roles.html`
- `accessibility/platform-name.html`
- `accessibility/table-with-aria-hidden-ancestor-toggle.html`
- `accessibility/continuation4.html`
- `accessibility/document-element-display-none-crash.html`
- `accessibility/chromium-only-roles.html`
- `accessibility/selection-change-notification-textarea.html`
- `accessibility/contenteditable-hidden-div.html`
- `accessibility/press-works-on-control-types-pointer-events.html`
- `accessibility/menu-list-sends-change-notification.html`
- `accessibility/show-context-menu.html`
- `accessibility/nested-layout-crash.html`
- `accessibility/multiselect-list-reports-active-option.html`
- `accessibility/computed-role.html`
- `accessibility/is-richly-editable.html`
- `accessibility/image-map-update-parent-crash.html`
- `accessibility/main-element.html`
- `accessibility/name-calc-aria-hidden.html`
- `accessibility/element-role-mapping-normal.html`
- `accessibility/textarea-caret-position.html`
- `accessibility/table-detection.html`
- `accessibility/dimensions-include-descendants.html`
- `accessibility/display-none-change.html`
- `accessibility/scroll-window-horiz-sends-notification.html`
- `accessibility/table-detection-display-flex.html`
- `accessibility/editable-root.html`
- `accessibility/scroll-marker-pseudo-element-reparent-crash.html`
- `accessibility/input-type-text-selection.html`
- `accessibility/element-role-mapping-focusable.html`
- `accessibility/aria-owns-hidden-owner.html`
- `accessibility/aria-combo-box.html`
- `accessibility/aria-owns-dynamic-changes.html`
- `accessibility/display-inline-block-crash.html`
- `accessibility/language-attribute-and-meta-tag.html`
- `accessibility/name-calc-inputs.html`
- `accessibility/listbox-focus.html`
- `accessibility/ariaControlsElements-with-tabs.html`
- `accessibility/aria-owns-presentational-node-edge-cases.html`
- `accessibility/selection-change-notification-contenteditable.html`
- `accessibility/aria-labelledby-stay-within.html`
- `accessibility/aria-treeitem-checkable.html`
- `accessibility/image-map-identifier-changed-002.html`
- `accessibility/font-changed.html`
- `accessibility/title-ui-element-correctness.html`
- `accessibility/aria-label.html`
- `accessibility/table-dynamic-properties.html`
- `accessibility/description-calc-ariaDescribedByElements.html`
- `accessibility/adopt-node-causes-crash.html`
- `accessibility/other-aria-attribute-change-sends-notification.html`
- `accessibility/name-calc-native-markup-input-buttons.html`
- `accessibility/aria1.1-combo-box-with-delay.html`
- `accessibility/anonymous-render-block-in-continuation-causes-crash.html`
- `accessibility/table-header-column-row.html`
- `accessibility/children-changed-in-canvas.html`
- `accessibility/selection-follows-focus.html`
- `accessibility/crash-determining-aria-role-when-label-present.html`
- `accessibility/aria-labelledby-overrides-aria-labeledby.html`
- `accessibility/aria-hidden-with-elements.html`
- `accessibility/adjacent-continuations-cause-assertion-failure.html`
- `accessibility/createAttributeNS06-crash.html`
- `accessibility/aria-owns-grid.html`
- `accessibility/crashing-a-tag-in-map.html`
- `accessibility/crash-with-noelement-selectbox.html`
- `accessibility/click-event.html`
- `accessibility/aria-row-name.html`
- `accessibility/scroll-window-sends-notification.html`
- `accessibility/input-file-causes-crash.html`
- `accessibility/background-image-loaded-events.html`
- `accessibility/textarea-selection.html`
- `accessibility/inline-text-bidi-bounds-for-range.html`
- `accessibility/menu-list-open.html`
- `accessibility/aria-used-on-image-maps.html`
- `accessibility/multiple-text-nodes.html`
- `accessibility/table-notbody.html`
- `accessibility/table-with-rules.html`
- `accessibility/aria-labelledby-overrides-aria-label.html`
- `accessibility/scroll-to-make-visible-div-overflow.html`
- `accessibility/selection-affinity.html`
- `accessibility/textbox-role-on-contenteditable-crash.html`
- `accessibility/name-calc-aria-owns.html`
- `accessibility/table-remove-cell-crash.html`
- `accessibility/accname-empty-textbox-with-placeholder.html`
- `accessibility/is-ignored-change-sends-notification.html`
- `accessibility/scroll-to-make-visible-with-subfocus.html`
- `accessibility/hang-in-isignored.html`
- `accessibility/heading-level.html`
- `accessibility/table-cell-spans.html`
- `accessibility/name-calc-presentational.html`
- `accessibility/inline-text-box-next-on-line.html`
- `accessibility/image-map-with-indirect-area-crash.html`
- `accessibility/accname-recursive-combobox.html`
- `accessibility/aria-labelledby-on-input.html`
- `accessibility/corresponding-control-deleted-crash.html`
- `accessibility/selection-change-notification-input.html`
- `accessibility/css-styles.html`
- `accessibility/display-table-cell-causes-crash.html`
- `accessibility/image-link-inline-cont.html`
- `accessibility/name-calc-button-inside-option.html`
- `accessibility/name-calc-recursive.html`
- `accessibility/set-selection-images.html`
- `accessibility/table-with-th-role-gridcell-crash.html`
- `accessibility/listitem-presentation-inherited.html`
- `accessibility/table-cells-with-colspan.html`
- `accessibility/aria-owns-focus-inside-aria-hidden.html`
- `accessibility/css-first-letter-children.html`
- `accessibility/draw-element-with-drawable-and-non-drawable.html`
- `accessibility/svg-g-ignored.html`
- `accessibility/aria-role-menu-with-shadow-root-parent-crashes.html`
- `accessibility/aria-hidden-hides-all-elements.html`
- `accessibility/press-works-on-text-fields.html`
- `accessibility/draw-element-image-figure.html`
- `accessibility/image-loaded-events.html`
- `accessibility/animation-policy-background-image.html`
- `accessibility/language-in-canvas.html`
- `accessibility/noscript-name-contribution.html`
- `accessibility/image-map-usemap-changed-001.html`
- `accessibility/image-map2.html`
- `accessibility/role-change.html`
- `accessibility/select-option-click.html`
- `accessibility/svg-image.html`
- `accessibility/name-calc-group-inside-treeitem.html`
- `accessibility/add-to-menu-list-crashes.html`
- `accessibility/element-internals-role.html`
- `accessibility/named-section-or-region.html`
- `accessibility/idref-newlines.html`
- `accessibility/aria-owns-modal-dialog-pruning.html`
- `accessibility/animation-policy.html`
- `accessibility/aria-none-role.html`
- `accessibility/aria-toggle-button-with-title.html`
- `accessibility/table-row-role-crash.html`
- `accessibility/contenteditable-notifications.html`
- `accessibility/img-fallsback-to-title.html`
- `accessibility/show-context-menu-crash.html`
- `accessibility/aria-owns-modal-dialog-image-map.html`
- `accessibility/image-map-inserted-or-removed-004.html`
- `accessibility/selection-change-notification-on-selection-removed.html`
- `accessibility/contenteditable-caret-position.html`
- `accessibility/img-map-text-change-crash.html`
- `accessibility/aria-hidden-updates-alldescendants.html`
- `accessibility/language-meta-tag-dynamically-changing.html`
- `accessibility/first-letter-text-transform.html`
- `accessibility/text-changes-with-relations.html`
- `accessibility/secure-textfield-title-ui.html`
- `accessibility/input-type-text-caret-position.html`
- `accessibility/disabled-controls-not-focusable.html`
- `accessibility/not-ignore-landmark-roles.html`
- `accessibility/svg-table-role-change-detach-crash.html`
- `accessibility/scroll-to-make-visible-nested-2.html`
- `accessibility/input-date-time-default-action.html`
- `accessibility/aria-disabled.html`
- `accessibility/image-map-title-causes-crash.html`
- `accessibility/clickable-with-handler-on-window.html`
- `accessibility/clickable-with-handler-on-document.html`
- `accessibility/focusable-span.html`
- `accessibility/input-image-alt.html`
- `accessibility/native-slider-synthesized-events-on-action.html`
- `accessibility/dirty-descendants-ignored-ancestor-gap-crash.html`
- `accessibility/aria-activedescendant.html`
- `accessibility/selection-states.html`
- `accessibility/aria-multiselect-state.html`
- `accessibility/aria-owns-crash.html`
- `accessibility/spinbutton-value.html`
- `accessibility/removed-continuation-element-causes-crash.html`
- `accessibility/listbox-enabled-states.html`
- `accessibility/aria-hidden-children-not-in-text-from-content.html`
- `accessibility/img-srcset-2x.html`
- `accessibility/accessibility-hit-test-crash.html`
- `accessibility/text-change-notification.html`
- `accessibility/bounds-calc.html`
- `accessibility/presentational-elements-with-focus.html`
- `accessibility/aria-scrollbar-role.html`
- `accessibility/name-calc-control-in-label.html`
- `accessibility/menu-list-popup-reuses-objects.html`
- `accessibility/image-map-name-changed-crash.html`
- `accessibility/table-with-empty-thead-causes-crash.html`
- `accessibility/aria-owns-ignores-leafs.html`
- `accessibility/content-changed-notification-causes-crash.html`
- `accessibility/aria-grid-readonly-propagation.html`
- `accessibility/selection-change-notification-statictext.html`
- `accessibility/image-map-inserted-or-removed-003.html`
- `accessibility/non-native-image-crash.html`
- `accessibility/canvas-fallback-content.html`
- `accessibility/scroll-to-make-visible-main-window.html`
- `accessibility/menu-item-crash.html`
- `accessibility/table-caption.html`
- `accessibility/aria-fallback-roles.html`
- `accessibility/slider-keydown-crash.html`
- `accessibility/first-letter-text-transform-causes-crash.html`
- `accessibility/non-data-table-cell-title-ui-element.html`
- `accessibility/aria-flowto.html`
- `accessibility/computed-text-with-height-0.html`
- `accessibility/description-calc-native-markup-input-buttons.html`
- `accessibility/parent-is-included-in-tree.html`
- `accessibility/table-with-grid-roles.html`
- `accessibility/ariaControlsElements-elementInternals-with-tabs.html`
- `accessibility/whitespace-in-name-calc.html`
- `accessibility/parent-element-of-detached-object-crash.html`
- `accessibility/selection-dom-events.html`
- `accessibility/option-removed-from-shadow-dom-crash.html`
- `accessibility/continuation.html`
- `accessibility/aria-owns-radio-button-group-removal.html`
- `accessibility/name-calc-aria-label.html`
- `accessibility/description-calc-inputs.html`
- `accessibility/input-mixed.html`
- `accessibility/container-node-delete-causes-crash.html`
- `accessibility/move-before-list-marker-crash.html`
- `accessibility/nochildren-elements.html`
- `accessibility/slider-crash.html`
- `accessibility/legend.html`
- `accessibility/contenteditable-selection.html`
- `accessibility/scroll-to-make-visible-nested.html`
- `accessibility/set-selection-link.html`
- `accessibility/menu-list-selection-changed.html`
- `accessibility/calling-accessibility-methods-with-pending-layout-causes-crash.html`
- `accessibility/aria-labelledby-overrides-label.html`
- `accessibility/selection-change-notification-aria-textbox.html`
- `accessibility/canvas-fallback-content-2.html`
- `accessibility/list-with-selection.html`
- `accessibility/aria-slider-value.html`
- `accessibility/clickable-with-handler-on-body.html`
- `accessibility/table-with-hidden-head-section.html`
- `accessibility/description-calc-aria-describedby.html`
- `accessibility/div-within-anchors-causes-crash.html`
- `accessibility/role-attribute.html`
- `accessibility/form-role-updated-after-label-change.html`
- `accessibility/element-internals-aria-activedescendant.html`
- `accessibility/inline-text-changes.html`
- `accessibility/img-srcset-1x.html`
- `accessibility/aria-describedby-on-input.html`
- `accessibility/table-column-track-merging.html`
- `accessibility/table-modification-crash.html`
- `accessibility/aria-slider-increment-decrement.html`
- `accessibility/css-generated-content.html`
- `accessibility/get-selection-images.html`
- `accessibility/crash-adopt-node-from-new-document.html`
- `accessibility/image-map-usemap-removed-crash.html`
- `accessibility/updating-attribute-in-table-causes-crash.html`
- `accessibility/ariaControlsElements.html`
- `accessibility/description-calc-table-caption.html`
- `accessibility/editable-anonymous-block.html`
- `accessibility/input-type-text-value-change-event.html`
- `accessibility/aria-presentational-role.html`
- `accessibility/insert-selected-option-into-select-causes-crash.html`
- `accessibility/aria-readonly.html`
- `accessibility/image-link.html`
- `accessibility/aria-owns.html`
- `accessibility/inline-text-word-boundary-causes-crash.html`
- `accessibility/block-in-inline.html`
- `accessibility/media-controls.html`
- `accessibility/scroll-to-global-point-main-window.html`
- `accessibility/no-crash-modifying-dom-in-notification-callback.html`
- `accessibility/aria-activedescendant-events.html`
- `accessibility/default-language.html`
- `accessibility/description-calc-summary.html`
- `accessibility/table-with-aria-role.html`
- `accessibility/appearance-affects-role.html`
- `accessibility/content-visibility-auto-grid-nested-size-container.html`
- `accessibility/hidden-document-lang-change-on-removed-form-crash.html`
- `accessibility/image-map-inserted-or-removed-001.html`
- `accessibility/table-with-presentation-role.html`
- `accessibility/br-element-has-correct-title.html`
- `accessibility/name-calc-ariaLabelledByElements.html`
- `accessibility/button-title-uses-inner-img-alt.html`
- `accessibility/aria-labelledby-elements-reflection.html`
- `accessibility/shadow-dom-detached-crash.html`
- `accessibility/aria-option-role.html`
- `accessibility/image-map-identifier-changed-001.html`
- `accessibility/aria-relations-should-ignore-hidden-targets.html`
- `accessibility/aria-hidden.html`
- `accessibility/img-alt-tag-only-whitespace.html`
- `accessibility/inline-text-bounds-for-range.html`
- `accessibility/crash-on-accessing-properties-at-initial-state.html`
- `accessibility/input-aria-required.html`
- `accessibility/set-selection-child-offset.html`
- `accessibility/table-cell-for-column-and-row-crash.html`
- `accessibility/color-changed.html`
- `accessibility/display-contents.html`
- `accessibility/name-calc-figure.html`
- `accessibility/interest-for.html`
- `accessibility/aria-combo-box-with-delay.html`
- `accessibility/presentation-owned-elements.html`
- `accessibility/native-select-activedescendant.html`
- `accessibility/aria-controls.html`
- `accessibility/ariaActiveDescendantElement.html`
- `accessibility/name-calc-visibility.html`
- `accessibility/button-press-action.html`
- `accessibility/image-map-aria-owns-002.html`
- `accessibility/clickable-with-handler-on-document-element.html`
- `accessibility/name-calc-summary.html`
- `accessibility/image-map-usemap-changed-002.html`
- `accessibility/image-map-inserted-or-removed-002.html`
- `accessibility/svg-g-not-ignored.html`
- `accessibility/set-selection-whitespace.html`
- `accessibility/image-inside-link.html`
- `accessibility/inline-continuations.html`
- `accessibility/inline-text-input.html`
- `accessibility/dl-role.html`
- `accessibility/duplicate-child-nodes.html`
- `accessibility/contenteditable-table-check-causes-crash.html`
- `accessibility/svg-is-part-of-same-line.html`
- `accessibility/aria-tables.html`
- `accessibility/change-to-whitespace.html`
- `accessibility/draw-focus-if-needed.html`
- `accessibility/table-row-with-aria-role.html`
- `accessibility/svg-path-crash.html`
- `accessibility/aria-meter-value.html`
- `accessibility/canvas-accessibilitynodeobject.html`
- `accessibility/image-map-usemap-removed-successive-images.html`
- `accessibility/ellipsis-text.html`
- `accessibility/accessibility-object-detached.html`
- `accessibility/insert-adjacent-html-causes-crash.xhtml`
- `accessibility/aria-owns-deferred-parent-restoration.html`
- `accessibility/meter-value.html`
- `accessibility/font-size-with-zoom-enabled.html`
- `accessibility/table-cells.html`
- `accessibility/anchor-linked-anonymous-block-crash.html`
- `accessibility/table-headers.html`
- `accessibility/img-aria-button-alt-tag.html`
- `accessibility/input-type-range-value-change-event.html`
- `accessibility/canvas-fallback-content-labels.html`
- `accessibility/color-well.html`
- `accessibility/name-calc-native-markup-buttons.html`
- `accessibility/link-inside-button-accessible-text.html`
- `accessibility/aria-checkbox-sends-notification.html`
- `accessibility/continuation2.html`
- `accessibility/reparent-crash.html`
- `accessibility/name-calc-svg.html`
- `accessibility/reach-and-scroll-overflow-div-without-mouse.html`
- `accessibility/aria-modal.html`
- `accessibility/name-calc-aria-labelledby.html`
- `accessibility/input-type-range-value-change.html`
- `accessibility/aria-checkbox-checked-mixed.html`
- `accessibility/computed-name.html`
- `accessibility/animated-image-loaded-events.html`
- `accessibility/details-summary-crash.html`
- `accessibility/aria-owns-sends-notification.html`
- `accessibility/inline-text-bounds-for-range-br.html`
- `accessibility/element-internals-aria.html`
- `accessibility/disabled-controls.html`
- `accessibility/aria-owns-deferred-restore-cycle-check.html`
- `accessibility/accessibility-beforematch-marker-crash.html`
- `accessibility/focusable-div.html`
- `accessibility/inline-text-textarea.html`
- `accessibility/sparse-attributes.html`
- `accessibility/aria-roles.html`
- `accessibility/image-map-aria-owns-001.html`
- `accessibility/press-works-on-control-types.html`
- `accessibility/table-one-cell.html`
- `accessibility/clickable.html`
- `accessibility/readonly.html`
- `accessibility/removed-anonymous-block-child-causes-crash.html`
- `accessibility/aria1.1-combo-box.html`
- `accessibility/aria-controls-with-tabs.html`
- `accessibility/aria-setsize-posinset.html`
- `accessibility/spelling-markers.html`
- `accessibility/aria-list-and-listitem.html`
- `accessibility/aria-owns-parentless-ancestor-cycle.html`
- `accessibility/name-calc-img.html`
- `accessibility/aria-owns-dynamic-changes-2.html`
- `accessibility/in-page-link-target.html`
- `accessibility/label-for-control-hittest.html`
- `accessibility/role-hidden-element.html`
- `accessibility/input-type-range-aria-value.html`
- `accessibility/input-type-password-value-and-selection.html`
- `accessibility/aria-owns-finalizing-tree-dirty-relation-cache.html`
- `accessibility/table-destroyed-crash.html`
- `accessibility/image-map1.html`
- `accessibility/image-map-bounds.html`
- `accessibility/label-element-press.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-cq-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-add-summary.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source-commandfor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-summary-change-after-rendering.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-window-find-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-details-element-fragment.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-name-exclusivity-fragment-insertion.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggleEvent.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-content-user-modify.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-findstring-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-keyboard-activation.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute-dynamic-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-ax-slot-recalc-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/closed-details-layout-apis.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-top-layer-elements-in-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/modified-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?popovertargetelement`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-contextmenu.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command.html`
- `external/wpt/html/semantics/popovers/toggleevent-interface.html`
- `external/wpt/html/semantics/popovers/popover-move-documents-during-hide.html`
- `external/wpt/html/semantics/popovers/popover-progress-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-contain-paint-dynamic-z-order.html`
- `external/wpt/html/semantics/popovers/popover-removal.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-hint.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nesting.tentative.html`
- `external/wpt/html/semantics/popovers/popover-textarea-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-removes-dialog.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-manual-hide-does-not-close-auto.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nested-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-hidden-display.html`
- `external/wpt/html/semantics/popovers/popover-target-element-disabled.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandforelement`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-touch-scroll.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display-2.html`
- `external/wpt/html/semantics/popovers/popover-hidden-appearance.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-disabled-button.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-text.html`
- `external/wpt/html/semantics/popovers/popover-focus-blur-crash.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus.html`
- `external/wpt/html/semantics/popovers/popover-stacking.html`
- `external/wpt/html/semantics/popovers/popover-self-invoke.html`
- `external/wpt/html/semantics/popovers/label-in-invoker.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-inside-popover.html`
- `external/wpt/html/semantics/popovers/popover-focus-overflow-visible.html`
- `external/wpt/html/semantics/popovers/popover-undefined-remove-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-button.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-hints.html`
- `external/wpt/html/semantics/popovers/light-dismiss-remove-target.html`
- `external/wpt/html/semantics/popovers/popover-focus-inert-invoker.html`
- `external/wpt/html/semantics/popovers/popover-overlay.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-scroll-within.html`
- `external/wpt/html/semantics/popovers/popover-types.html`
- `external/wpt/html/semantics/popovers/popover-alignment-002.html`
- `external/wpt/html/semantics/popovers/popover-synthetic-keydown.html`
- `external/wpt/html/semantics/popovers/popover-not-keyboard-focusable.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus-navigation.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.tentative.html`
- `external/wpt/html/semantics/popovers/popover-hint-loseinterest-show-child.html`
- `external/wpt/html/semantics/popovers/popover-removal-hides.html`
- `external/wpt/html/semantics/popovers/popover-open-in-beforetoggle.html`
- `external/wpt/html/semantics/popovers/popover-hover-active-ancestors.html`
- `external/wpt/html/semantics/popovers/popover-invoker-reset.html`
- `external/wpt/html/semantics/popovers/togglePopover.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-with-children.tentative.html`
- `external/wpt/html/semantics/popovers/popover-anchor-multicol-display.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?imperative`
- `external/wpt/html/semantics/popovers/popover-stacking-context.html`
- `external/wpt/html/semantics/popovers/popover-focus-across-slot.html`
- `external/wpt/html/semantics/popovers/popover-focus.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree.html`
- `external/wpt/html/semantics/popovers/hide-other-popover-side-effects.html`
- `external/wpt/html/semantics/popovers/popover-dialog-hide-events.html`
- `external/wpt/html/semantics/popovers/popover-events.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandfor`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command-edge-cases.html`
- `external/wpt/html/semantics/popovers/popover-focus-4.html`
- `external/wpt/html/semantics/popovers/imperative-invokers.html`
- `external/wpt/html/semantics/popovers/popover-remove-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/input-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-focus-previous-crash.html`
- `external/wpt/html/semantics/popovers/popover-auto-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/button-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-on-scroll.html`
- `external/wpt/html/semantics/popovers/popover-removal-2.html`
- `external/wpt/html/semantics/popovers/popover-active-document.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute-hint.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test3`
- `external/wpt/html/semantics/popovers/popover-focus-tabindex.html`
- `external/wpt/html/semantics/popovers/popover-backdrop-appearance.html`
- `external/wpt/html/semantics/popovers/popover-types-with-hints.html`
- `external/wpt/html/semantics/popovers/popover-anchor-display-none.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-3.html`
- `external/wpt/html/semantics/popovers/popover-focus-harness.html`
- `external/wpt/html/semantics/popovers/popover-checkbox-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-document-open.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-opening-event.html`
- `external/wpt/html/semantics/popovers/popover-hint-crash.html`
- `external/wpt/html/semantics/popovers/popover-slotted-host-removal-crash.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-during-focusing-steps.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test1`
- `external/wpt/html/semantics/popovers/popover-alignment-001.html`
- `external/wpt/html/semantics/popovers/popover-nested-in-button.html`
- `external/wpt/html/semantics/popovers/popover-open-display.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-change-type-crash.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-interactions.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-combinations.html`
- `external/wpt/html/semantics/popovers/popover-change-type.html`
- `external/wpt/html/semantics/popovers/popover-iframe-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-and-svg.html`
- `external/wpt/html/semantics/popovers/popover-attribute-basic.html`
- `external/wpt/html/semantics/popovers/popovertarget-reflection.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting.html`
- `external/wpt/html/semantics/popovers/invoker-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-adopt-during-beforetoggle-crash.html`
- `external/wpt/html/semantics/popovers/popover-inside-display-none.html`
- `external/wpt/html/semantics/popovers/popover-toggle-source.html`
- `external/wpt/html/semantics/popovers/popover-img-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-manual-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-slot.html`
- `external/wpt/html/semantics/popovers/popover-minimum-role.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree-nested.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test2`
- `external/wpt/html/semantics/popovers/popover-focus-slotted.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-root-crash.html`
- `external/wpt/html/semantics/popovers/popover-close-request.html`
- `external/wpt/html/semantics/popovers/popover-toggle-event-reentrancy.html`
- `external/wpt/html/semantics/popovers/popover-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-move-documents.html`
- `external/wpt/html/semantics/popovers/popover-hint-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-dialog-appearance.html`
- `external/wpt/html/semantics/popovers/popover-show-after-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-hint-hierarchy.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss.html`
- `external/wpt/html/semantics/popovers/chrome-392042073-crash.html`
- `external/wpt/html/semantics/popovers/popover-fullscreen-stack.html`
- `external/wpt/html/semantics/popovers/popover-focus-form-control.html`
- `external/wpt/html/semantics/popovers/popover-anchor-transition.tentative.tentative.html`
- `external/wpt/html/semantics/popovers/popovertarget-disabled-fieldset.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-anchor.tentative.html`
- `external/wpt/html/semantics/popovers/popover-appearance.html`
- `external/wpt/html/semantics/popovers/popover-source-crash.html`
- `external/wpt/html/semantics/popovers/popover-attribute-all-elements.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/commandfor-shadow-host.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/generic-eventtarget-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch-content-attribute.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/fullscreen-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-dispatch-shadow.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-close-target-non-dialog-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/toggleevent-source-attribute-retargeting.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-infinite-loop.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1a.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1c.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1f.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-and-details.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1d.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-004.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1b.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-005.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1e.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-001.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-ua-stylesheet.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1g.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-2.svg`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-fragment-navigation.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-scroll-to-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-007.html`
- `external/wpt/css/selectors/open-pseudo.html`

</details>

## Regressions

**Passed**: 603 tests ran as expected (596 passed, 7 didn't), 5 didn't: 2 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2027-01-01 22:52 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 2.4 minutes.

608 tests: 596 passed, 3 unexpected pass, 7 expected failures, 2 known failures.

### Didn't pass or didn't run

- `external/wpt/html/semantics/popovers/popover-hide-inactive-document.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] hidePopover() hides a showing popover=auto once its iframe is removed
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  [FAIL] hidePopover() hides a showing popover=auto once its iframe navigates away
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  [FAIL] hidePopover() hides a showing popover=manual once its iframe is removed
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  [FAIL] hidePopover() hides a showing popover=manual once its iframe navigates away
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/popovers/popover-focus-source-contenteditable.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Focus navigation goes to popover after contenteditable source.
  +  assert_equals: Test with contenteditable source.: Step 4 expected Element node &lt;a href=&quot;#&quot; id=&quot;afterSource1&quot;&gt;after source1&lt;/a&gt; but got Element node &lt;div contenteditable=&quot;&quot; id=&quot;source1&quot;&gt;source1&lt;/div&gt;
  +Harness: the test ran to completion.</pre>

  </details>
- `accessibility/notification-listeners.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS TIMEOUT CRASH FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +CONSOLE MESSAGE: got Focus on slider
  +CONSOLE MESSAGE: got Focus on global
  +CONSOLE MESSAGE: Got unexpected LoadComplete notification on AXRole: AXRootWebArea
  +CONSOLE MESSAGE: got Blur on select
  +CONSOLE MESSAGE: got Blur on global
  +CONSOLE MESSAGE: got Focus on slider
  +This is a testharness.js-based test.
  +[FAIL] This tests that a notification listener on an element only listens to that one element, and that a global notification listener listens to all notifications.
  +  assert_true: expected true got false
  +Harness: the test ran to completion.</pre>

  </details>
- `accessibility/slot-poison.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x388402108458 URL: about:blank?reset-web-test</pre>

  </details>
- `accessibility/scroll-containers.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS TIMEOUT CRASH FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Test scroll container APIs.
  +  assert_true: expected true got undefined
  +Harness: the test ran to completion.</pre>

  </details>
- `accessibility/aria-combo-box-with-delay-add.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS TIMEOUT CRASH FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] An option with an activedescendant pointing to it is selected.
  +  assert_true: Combo box should be focused. expected true got false
  +Harness: the test ran to completion.</pre>

  </details>
- `accessibility/show-context-menu-shadowdom.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS TIMEOUT CRASH FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] can use accessibility to show context menu on element that&#39;s obscured behind another
  +  Cannot read properties of undefined (reading &#39;role&#39;)
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +Harness Error. harness_status.status = 1 , harness_status.message = Unhandled rejection: The play() request was interrupted by a call to pause(). https://goo.gl/LdLk22
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-video-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +Harness Error. harness_status.status = 1 , harness_status.message = Unhandled rejection: The element has no supported sources.
  +[FAIL] invoking video with play-pause action makes video play
  +  assert_false: expected false got true
  +[FAIL] invoking playing video with play-pause action pauses it
  +  assert_false: expected false got true
  +[FAIL] invoking video with play action makes video play
  +  assert_false: expected false got true
  +[FAIL] invoking playing video with play action is a no-op
  +  assert_false: expected false got true
  +[FAIL] invoking playing video with pause action makes it pause
  +  assert_false: expected false got true
  +Harness: the test ran to completion.</pre>

  </details>
- `accessibility/customizable-select-option-text-replaced-crash.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (CRASH).
- `accessibility/customizable-select-option-element-removed-crash.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (CRASH FAIL).
- `accessibility/customizable-select-option-hidden-text-replaced-crash.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (CRASH).

<details markdown="1"><summary>596 passed</summary>

- `accessibility/display-inline-block-crash.html`
- `accessibility/contenteditable-notifications.html`
- `accessibility/input-type-range-value-change.html`
- `accessibility/idref-newlines.html`
- `accessibility/menu-list-sends-change-notification.html`
- `accessibility/button-press-action.html`
- `accessibility/clickable.html`
- `accessibility/image-map-aria-owns-001.html`
- `accessibility/input-type-range-aria-value.html`
- `accessibility/img-srcset-2x.html`
- `accessibility/aria-labelledby-overrides-aria-labeledby.html`
- `accessibility/other-aria-attribute-change-sends-notification.html`
- `accessibility/scroll-window-sends-notification.html`
- `accessibility/accessibility-object-detached.html`
- `accessibility/input-type-text-caret-position.html`
- `accessibility/corresponding-control-deleted-crash.html`
- `accessibility/legend.html`
- `accessibility/aria-owns-modal-dialog-pruning.html`
- `accessibility/aria-combo-box-with-delay.html`
- `accessibility/animation-policy-background-image.html`
- `accessibility/aria-meter-value.html`
- `accessibility/duplicate-child-nodes.html`
- `accessibility/table-notbody.html`
- `accessibility/listitem-presentation-inherited.html`
- `accessibility/document-element-display-none-crash.html`
- `accessibility/aria-owns-presentational-node-edge-cases.html`
- `accessibility/aria-scrollbar-role.html`
- `accessibility/table-with-empty-thead-causes-crash.html`
- `accessibility/aria-used-on-image-maps.html`
- `accessibility/press-works-on-control-types.html`
- `accessibility/aria-controls-with-tabs.html`
- `accessibility/animation-policy.html`
- `accessibility/press-works-on-control-types-pointer-events.html`
- `accessibility/anonymous-render-block-in-continuation-causes-crash.html`
- `accessibility/name-calc-figure.html`
- `accessibility/slider-keydown-crash.html`
- `accessibility/table-with-grid-roles.html`
- `accessibility/aria-owns.html`
- `accessibility/contenteditable-table-check-causes-crash.html`
- `accessibility/table-caption.html`
- `accessibility/scroll-to-make-visible-main-window.html`
- `accessibility/aria-relations-should-ignore-hidden-targets.html`
- `accessibility/menu-list-selection-changed.html`
- `accessibility/scroll-to-make-visible-nested.html`
- `accessibility/image-map-inserted-or-removed-002.html`
- `accessibility/createAttributeNS06-crash.html`
- `accessibility/aria-owns-modal-dialog-image-map.html`
- `accessibility/focusable-div.html`
- `accessibility/aria-multiselect-state.html`
- `accessibility/table-detection.html`
- `accessibility/adjacent-continuations-cause-assertion-failure.html`
- `accessibility/canvas-fallback-content.html`
- `accessibility/aria-fallback-roles.html`
- `accessibility/inline-text-box-next-on-line.html`
- `accessibility/meter-value.html`
- `accessibility/name-calc-presentational.html`
- `accessibility/aria-treeitem-checkable.html`
- `accessibility/table-dynamic-properties.html`
- `accessibility/table-with-aria-hidden-ancestor-toggle.html`
- `accessibility/image-map-with-indirect-area-crash.html`
- `accessibility/long-text.html`
- `accessibility/menu-item-crash.html`
- `accessibility/input-type-text-value-change-event.html`
- `accessibility/img-alt-tag-only-whitespace.html`
- `accessibility/presentational-elements-with-focus.html`
- `accessibility/platform-name.html`
- `accessibility/select-option-click.html`
- `accessibility/readonly.html`
- `accessibility/table-one-cell.html`
- `accessibility/aria-activedescendant.html`
- `accessibility/aria-modal.html`
- `accessibility/non-data-table-cell-title-ui-element.html`
- `accessibility/parent-element-of-detached-object-crash.html`
- `accessibility/font-changed.html`
- `accessibility/element-role-mapping-normal.html`
- `accessibility/aria1.1-combo-box-with-delay.html`
- `accessibility/interest-for.html`
- `accessibility/calling-accessibility-methods-with-pending-layout-causes-crash.html`
- `accessibility/image-map-usemap-removed-crash.html`
- `accessibility/table-cell-for-column-and-row-crash.html`
- `accessibility/text-change-notification.html`
- `accessibility/accessibility-beforematch-marker-crash.html`
- `accessibility/image-map-usemap-removed-successive-images.html`
- `accessibility/main-element.html`
- `accessibility/aria-roles.html`
- `accessibility/show-context-menu-crash.html`
- `accessibility/details-summary-crash.html`
- `accessibility/continuation.html`
- `accessibility/name-calc-summary.html`
- `accessibility/textbox-role-on-contenteditable-crash.html`
- `accessibility/table-detection-display-flex.html`
- `accessibility/block-in-inline.html`
- `accessibility/table-cells.html`
- `accessibility/title-ui-element-correctness.html`
- `accessibility/image-map-inserted-or-removed-001.html`
- `accessibility/color-changed.html`
- `accessibility/canvas-fallback-content-2.html`
- `accessibility/menu-list-popup-reuses-objects.html`
- `accessibility/name-calc-button-inside-option.html`
- `accessibility/click-event.html`
- `accessibility/content-visibility-auto-grid-nested-size-container.html`
- `accessibility/description-calc-aria-describedby.html`
- `accessibility/crash-determining-aria-role-when-label-present.html`
- `accessibility/presentational-leaf.html`
- `accessibility/table-column-track-merging.html`
- `accessibility/svg-image.html`
- `accessibility/scroll-to-make-visible-with-subfocus.html`
- `accessibility/hang-in-isignored.html`
- `accessibility/role-hidden-element.html`
- `accessibility/ariaActiveDescendantElement.html`
- `accessibility/crashing-a-tag-in-map.html`
- `accessibility/scroll-marker-pseudo-element-reparent-crash.html`
- `accessibility/option-removed-from-shadow-dom-crash.html`
- `accessibility/aria-none-role.html`
- `accessibility/named-section-or-region.html`
- `accessibility/crash-on-accessing-properties-at-initial-state.html`
- `accessibility/media-controls.html`
- `accessibility/aria-owns-crash.html`
- `accessibility/list-with-selection.html`
- `accessibility/text-changes-with-relations.html`
- `accessibility/children-changed-in-canvas.html`
- `accessibility/secure-textfield-title-ui.html`
- `accessibility/appearance-affects-role.html`
- `accessibility/name-calc-aria-label.html`
- `accessibility/table-header-column-row.html`
- `accessibility/selection-change-notification-input.html`
- `accessibility/insert-adjacent-html-causes-crash.xhtml`
- `accessibility/aria-hidden-update.html`
- `accessibility/table-with-th-role-gridcell-crash.html`
- `accessibility/accessibility-hit-test-crash.html`
- `accessibility/ariaControlsElements-elementInternals-with-tabs.html`
- `accessibility/input-image-alt.html`
- `accessibility/first-letter-text-transform.html`
- `accessibility/name-calc-recursive.html`
- `accessibility/aria-grid-readonly-propagation.html`
- `accessibility/get-selection-images.html`
- `accessibility/crash-adopt-node-from-new-document.html`
- `accessibility/img-srcset-1x.html`
- `accessibility/language-attribute-and-meta-tag.html`
- `accessibility/focusable-span.html`
- `accessibility/font-size-with-zoom-enabled.html`
- `accessibility/img-map-text-change-crash.html`
- `accessibility/text-CSS-generated-content-default-action.html`
- `accessibility/background-image-loaded-events.html`
- `accessibility/editable-anonymous-block.html`
- `accessibility/table-nofirstbody.html`
- `accessibility/table-with-aria-role.html`
- `accessibility/aria-presentational-role.html`
- `accessibility/name-calc-aria-owns.html`
- `accessibility/heading-level.html`
- `accessibility/nochildren-elements.html`
- `accessibility/spelling-markers.html`
- `accessibility/description-calc-native-markup-input-buttons.html`
- `accessibility/selection-states.html`
- `accessibility/language-in-canvas.html`
- `accessibility/aria-hidden-hides-all-elements.html`
- `accessibility/display-none-change.html`
- `accessibility/selection-dom-events.html`
- `accessibility/editable-root.html`
- `accessibility/reparent-crash.html`
- `accessibility/aria-hidden-with-elements.html`
- `accessibility/aria-owns-dynamic-changes.html`
- `accessibility/image-loaded-events.html`
- `accessibility/image-map-usemap-changed-002.html`
- `accessibility/computed-role.html`
- `accessibility/form-role-updated-after-label-change.html`
- `accessibility/scroll-to-global-point-main-window.html`
- `accessibility/clickable-with-handler-on-document.html`
- `accessibility/svg-g-not-ignored.html`
- `accessibility/accname-recursive-combobox.html`
- `accessibility/link-inside-button-accessible-text.html`
- `accessibility/ariaControlsElements.html`
- `accessibility/role-change.html`
- `accessibility/aria-readonly.html`
- `accessibility/image-map-bounds.html`
- `accessibility/aria-disabled.html`
- `accessibility/input-type-range-value-change-event.html`
- `accessibility/press-works-on-text-fields.html`
- `accessibility/aria-labelledby-on-input.html`
- `accessibility/add-to-menu-list-crashes.html`
- `accessibility/insert-selected-option-into-select-causes-crash.html`
- `accessibility/set-selection-link.html`
- `accessibility/name-calc-aria-hidden.html`
- `accessibility/aria-owns-parentless-ancestor-cycle.html`
- `accessibility/aria-labelledby-overrides-aria-label.html`
- `accessibility/dl-role.html`
- `accessibility/aria-row-name.html`
- `accessibility/listbox-focus.html`
- `accessibility/image-map-inserted-or-removed-003.html`
- `accessibility/svg-path-crash.html`
- `accessibility/canvas-description-and-role.html`
- `accessibility/disabled-controls.html`
- `accessibility/aria-hidden.html`
- `accessibility/name-calc-img.html`
- `accessibility/inline-text-input.html`
- `accessibility/css-styles.html`
- `accessibility/in-page-link-target.html`
- `accessibility/image-map1.html`
- `accessibility/anchor-linked-anonymous-block-crash.html`
- `accessibility/aria-owns-dynamic-changes-2.html`
- `accessibility/show-context-menu.html`
- `accessibility/name-calc-visibility.html`
- `accessibility/noscript-name-contribution.html`
- `accessibility/table-with-rules.html`
- `accessibility/draw-focus-if-needed.html`
- `accessibility/accname-empty-textbox-with-placeholder.html`
- `accessibility/button-title-uses-inner-img-alt.html`
- `accessibility/aria-owns-ignores-leafs.html`
- `accessibility/aria-owns-radio-button-group-removal.html`
- `accessibility/display-table-cell-causes-crash.html`
- `accessibility/contenteditable-caret-position.html`
- `accessibility/description-calc-table-caption.html`
- `accessibility/selection-change-notification-contenteditable.html`
- `accessibility/no-crash-modifying-dom-in-notification-callback.html`
- `accessibility/move-before-list-marker-crash.html`
- `accessibility/listbox-enabled-states.html`
- `accessibility/image-link-inline-cont.html`
- `accessibility/aria-owns-grid.html`
- `accessibility/input-aria-required.html`
- `accessibility/inline-text-bounds-for-range-br.html`
- `accessibility/image-map2.html`
- `accessibility/aria-tables.html`
- `accessibility/name-calc-control-in-label.html`
- `accessibility/image-map-identifier-changed-001.html`
- `accessibility/non-native-image-crash.html`
- `accessibility/removed-continuation-element-causes-crash.html`
- `accessibility/option-aria-checked.html`
- `accessibility/contenteditable-hidden-div.html`
- `accessibility/aria-owns-finalizing-tree-dirty-relation-cache.html`
- `accessibility/scroll-to-make-visible-div-overflow.html`
- `accessibility/aria-slider-value.html`
- `accessibility/clickable-with-handler-on-body.html`
- `accessibility/link-inside-label.html`
- `accessibility/aria-toggle-button-with-title.html`
- `accessibility/aria-owns-focus-inside-aria-hidden.html`
- `accessibility/aria-hidden-updates-alldescendants.html`
- `accessibility/aria-combo-box.html`
- `accessibility/draw-element-image-figure.html`
- `accessibility/display-contents.html`
- `accessibility/textarea-selection.html`
- `accessibility/selection-follows-focus.html`
- `accessibility/svg-table-role-change-detach-crash.html`
- `accessibility/disabled-not-selectable.html`
- `accessibility/clickable-with-handler-on-window.html`
- `accessibility/scroll-window-horiz-sends-notification.html`
- `accessibility/selection-affinity.html`
- `accessibility/native-select-activedescendant.html`
- `accessibility/table-row-with-aria-role.html`
- `accessibility/description-calc-inputs.html`
- `accessibility/content-changed-notification-causes-crash.html`
- `accessibility/aria-owns-sends-notification.html`
- `accessibility/animated-image-loaded-events.html`
- `accessibility/table-cells-with-colspan.html`
- `accessibility/scroll-to-global-point-nested.html`
- `accessibility/name-calc-native-markup-buttons.html`
- `accessibility/aria-owns-deferred-parent-restoration.html`
- `accessibility/table-headers.html`
- `accessibility/set-selection-images.html`
- `accessibility/inline-text-bounds-for-range.html`
- `accessibility/nested-layout-crash.html`
- `accessibility/adopt-node-causes-crash.html`
- `accessibility/table-cell-spans.html`
- `accessibility/native-slider-synthesized-events-on-action.html`
- `accessibility/description-calc-ariaDescribedByElements.html`
- `accessibility/chromium-only-roles.html`
- `accessibility/image-loaded-crash.html`
- `accessibility/set-selection-whitespace.html`
- `accessibility/element-role-mapping-focusable.html`
- `accessibility/table-row-role-crash.html`
- `accessibility/removed-anonymous-block-child-causes-crash.html`
- `accessibility/input-type-text-selection.html`
- `accessibility/aria-checkbox-sends-notification.html`
- `accessibility/css-generated-content.html`
- `accessibility/textarea-caret-position.html`
- `accessibility/multiple-text-nodes.html`
- `accessibility/shadow-dom-detached-crash.html`
- `accessibility/role-attribute.html`
- `accessibility/aria-owns-hidden-owner.html`
- `accessibility/menu-list-open.html`
- `accessibility/image-map-name-changed-crash.html`
- `accessibility/table-remove-cell-crash.html`
- `accessibility/aria-labelledby-overrides-label.html`
- `accessibility/element-internals-aria-activedescendant.html`
- `accessibility/sparse-attributes.html`
- `accessibility/table-destroyed-crash.html`
- `accessibility/dimensions-include-descendants.html`
- `accessibility/aria-option-role.html`
- `accessibility/canvas-accessibilitynodeobject.html`
- `accessibility/element-internals-aria.html`
- `accessibility/aria-checkbox-checked-mixed.html`
- `accessibility/selection-change-notification-statictext.html`
- `accessibility/aria-labelledby-elements-reflection.html`
- `accessibility/container-node-delete-causes-crash.html`
- `accessibility/inline-text-change-style.html`
- `accessibility/element-internals-role.html`
- `accessibility/hidden-document-lang-change-on-removed-form-crash.html`
- `accessibility/bounds-calc.html`
- `accessibility/image-map-update-parent-crash.html`
- `accessibility/multiselect-list-reports-active-option.html`
- `accessibility/svg-bounds.html`
- `accessibility/name-calc-svg.html`
- `accessibility/div-within-anchors-causes-crash.html`
- `accessibility/br-element-has-correct-title.html`
- `accessibility/scroll-to-make-visible-nested-2.html`
- `accessibility/parent-is-included-in-tree.html`
- `accessibility/aria-flowto.html`
- `accessibility/input-mixed.html`
- `accessibility/is-richly-editable.html`
- `accessibility/computed-name.html`
- `accessibility/table-with-presentation-role.html`
- `accessibility/selection-change-notification-aria-textbox.html`
- `accessibility/table-with-hidden-head-section.html`
- `accessibility/spinbutton-value.html`
- `accessibility/input-file-causes-crash.html`
- `accessibility/aria-hidden-children-not-in-text-from-content.html`
- `accessibility/img-fallsback-to-title.html`
- `accessibility/aria-activedescendant-events.html`
- `accessibility/ariaControlsElements-with-tabs.html`
- `accessibility/inline-text-bidi-bounds-for-range.html`
- `accessibility/ellipsis-text.html`
- `accessibility/not-ignore-landmark-roles.html`
- `accessibility/image-map-title-causes-crash.html`
- `accessibility/aria-describedby-on-input.html`
- `accessibility/aria-label.html`
- `accessibility/first-letter-text-transform-causes-crash.html`
- `accessibility/input-date-time-default-action.html`
- `accessibility/img-aria-button-alt-tag.html`
- `accessibility/aria-checkbox-checked.html`
- `accessibility/aria-setsize-posinset.html`
- `accessibility/whitespace-in-name-calc.html`
- `accessibility/name-calc-group-inside-treeitem.html`
- `accessibility/inline-text-changes.html`
- `accessibility/aria1.1-combo-box.html`
- `accessibility/image-map-inserted-or-removed-004.html`
- `accessibility/aria-tab-roles.html`
- `accessibility/css-first-letter-children.html`
- `accessibility/inline-text-word-boundary-causes-crash.html`
- `accessibility/is-ignored-change-sends-notification.html`
- `accessibility/crash-with-noelement-selectbox.html`
- `accessibility/svg-is-part-of-same-line.html`
- `accessibility/aria-controls.html`
- `accessibility/svg-g-ignored.html`
- `accessibility/aria-slider-increment-decrement.html`
- `accessibility/disabled-controls-not-focusable.html`
- `accessibility/continuation2.html`
- `accessibility/draw-element-with-drawable-and-non-drawable.html`
- `accessibility/image-map-identifier-changed-002.html`
- `accessibility/contenteditable-selection.html`
- `accessibility/set-selection-child-offset.html`
- `accessibility/name-calc-native-markup-input-buttons.html`
- `accessibility/presentation-owned-elements.html`
- `accessibility/aria-orientation.html`
- `accessibility/name-calc-ariaLabelledByElements.html`
- `accessibility/inline-text-textarea.html`
- `accessibility/label-element-press.html`
- `accessibility/label-for-control-hittest.html`
- `accessibility/image-map-aria-owns-002.html`
- `accessibility/radio-button-title-label.html`
- `accessibility/inline-continuations.html`
- `accessibility/change-to-whitespace.html`
- `accessibility/name-calc-inputs.html`
- `accessibility/canvas-fallback-content-labels.html`
- `accessibility/selection-change-notification-textarea.html`
- `accessibility/language-meta-tag-dynamically-changing.html`
- `accessibility/dirty-descendants-ignored-ancestor-gap-crash.html`
- `accessibility/aria-list-and-listitem.html`
- `accessibility/slider-crash.html`
- `accessibility/description-calc-summary.html`
- `accessibility/aria-role-menu-with-shadow-root-parent-crashes.html`
- `accessibility/image-inside-link.html`
- `accessibility/reach-and-scroll-overflow-div-without-mouse.html`
- `accessibility/updating-attribute-in-table-causes-crash.html`
- `accessibility/continuation4.html`
- `accessibility/computed-text-with-height-0.html`
- `accessibility/input-type-password-value-and-selection.html`
- `accessibility/default-language.html`
- `accessibility/image-link.html`
- `accessibility/selection-change-notification-on-selection-removed.html`
- `accessibility/image-map-usemap-changed-001.html`
- `accessibility/table-modification-crash.html`
- `accessibility/contenteditable-selection-with-ignored-nodes.html`
- `accessibility/clickable-with-handler-on-document-element.html`
- `accessibility/name-calc-aria-labelledby.html`
- `accessibility/color-well.html`
- `accessibility/aria-owns-deferred-restore-cycle-check.html`
- `accessibility/aria-labelledby-stay-within.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-ua-stylesheet.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1d.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-005.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-infinite-loop.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-004.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1c.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1a.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-2.svg`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1f.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-and-details.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-007.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1b.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1g.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-fragment-navigation.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-scroll-to-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1e.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch-content-attribute.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/fullscreen-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/generic-eventtarget-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/toggleevent-source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-dispatch-shadow.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-close-target-non-dialog-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/commandfor-shadow-host.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-summary-change-after-rendering.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggleEvent.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-keyboard-activation.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-content-user-modify.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-details-element-fragment.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/modified-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-findstring-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/closed-details-layout-apis.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-top-layer-elements-in-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-add-summary.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-ax-slot-recalc-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source-commandfor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute-dynamic-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-cq-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-window-find-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-name-exclusivity-fragment-insertion.html`
- `external/wpt/html/semantics/popovers/popover-focus-form-control.html`
- `external/wpt/html/semantics/popovers/popover-focus-overflow-visible.html`
- `external/wpt/html/semantics/popovers/popover-types-with-hints.html`
- `external/wpt/html/semantics/popovers/popover-contain-paint-dynamic-z-order.html`
- `external/wpt/html/semantics/popovers/popover-attribute-basic.html`
- `external/wpt/html/semantics/popovers/chrome-392042073-crash.html`
- `external/wpt/html/semantics/popovers/popover-document-open.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command.html`
- `external/wpt/html/semantics/popovers/popover-checkbox-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-undefined-remove-crash.html`
- `external/wpt/html/semantics/popovers/popovertarget-disabled-fieldset.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-with-children.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-slot.html`
- `external/wpt/html/semantics/popovers/popover-nested-in-button.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-on-scroll.html`
- `external/wpt/html/semantics/popovers/popover-hidden-appearance.html`
- `external/wpt/html/semantics/popovers/popover-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-alignment-001.html`
- `external/wpt/html/semantics/popovers/imperative-invokers.html`
- `external/wpt/html/semantics/popovers/popover-move-documents.html`
- `external/wpt/html/semantics/popovers/popover-stacking.html`
- `external/wpt/html/semantics/popovers/popover-invoker-reset.html`
- `external/wpt/html/semantics/popovers/popover-appearance.html`
- `external/wpt/html/semantics/popovers/popover-img-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test1`
- `external/wpt/html/semantics/popovers/popover-attribute-all-elements.html`
- `external/wpt/html/semantics/popovers/popover-source-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-text.html`
- `external/wpt/html/semantics/popovers/popover-dialog-appearance.html`
- `external/wpt/html/semantics/popovers/popover-slotted-host-removal-crash.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-opening-event.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandforelement`
- `external/wpt/html/semantics/popovers/popover-show-after-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree-nested.html`
- `external/wpt/html/semantics/popovers/popover-anchor-display-none.tentative.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-combinations.html`
- `external/wpt/html/semantics/popovers/popover-synthetic-keydown.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-removes-dialog.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.tentative.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nesting.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-progress-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test3`
- `external/wpt/html/semantics/popovers/popover-focus-4.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-events.html`
- `external/wpt/html/semantics/popovers/invoker-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-stacking-context.html`
- `external/wpt/html/semantics/popovers/toggleevent-interface.html`
- `external/wpt/html/semantics/popovers/popover-focus-slotted.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-scroll-within.html`
- `external/wpt/html/semantics/popovers/input-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-hidden-display.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-hint.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?imperative`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-button.html`
- `external/wpt/html/semantics/popovers/popover-auto-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-types.html`
- `external/wpt/html/semantics/popovers/hide-other-popover-side-effects.html`
- `external/wpt/html/semantics/popovers/light-dismiss-remove-target.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-during-focusing-steps.html`
- `external/wpt/html/semantics/popovers/popover-anchor-multicol-display.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandfor`
- `external/wpt/html/semantics/popovers/popover-self-invoke.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-change-type-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-across-slot.html`
- `external/wpt/html/semantics/popovers/popover-active-document.html`
- `external/wpt/html/semantics/popovers/popover-focus-previous-crash.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nested-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-manual-hide-does-not-close-auto.html`
- `external/wpt/html/semantics/popovers/popover-hover-active-ancestors.html`
- `external/wpt/html/semantics/popovers/popover-open-display.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test2`
- `external/wpt/html/semantics/popovers/popover-removal-2.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-contextmenu.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-inside-popover.html`
- `external/wpt/html/semantics/popovers/popover-focus-inert-invoker.html`
- `external/wpt/html/semantics/popovers/popover-move-documents-during-hide.html`
- `external/wpt/html/semantics/popovers/popover-fullscreen-stack.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-anchor.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-3.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?popovertargetelement`
- `external/wpt/html/semantics/popovers/popover-hint-loseinterest-show-child.html`
- `external/wpt/html/semantics/popovers/popover-backdrop-appearance.html`
- `external/wpt/html/semantics/popovers/popovertarget-reflection.html`
- `external/wpt/html/semantics/popovers/popover-hint-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-touch-scroll.html`
- `external/wpt/html/semantics/popovers/popover-textarea-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-focus.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss.html`
- `external/wpt/html/semantics/popovers/popover-and-svg.html`
- `external/wpt/html/semantics/popovers/popover-anchor-transition.tentative.tentative.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-interactions.html`
- `external/wpt/html/semantics/popovers/popover-minimum-role.html`
- `external/wpt/html/semantics/popovers/popover-hint-hierarchy.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus-navigation.html`
- `external/wpt/html/semantics/popovers/popover-hint-crash.html`
- `external/wpt/html/semantics/popovers/popover-removal-hides.html`
- `external/wpt/html/semantics/popovers/popover-open-in-beforetoggle.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute.html`
- `external/wpt/html/semantics/popovers/popover-alignment-002.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus.html`
- `external/wpt/html/semantics/popovers/popover-focus-blur-crash.html`
- `external/wpt/html/semantics/popovers/popover-iframe-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-toggle-source.html`
- `external/wpt/html/semantics/popovers/popover-dialog-hide-events.html`
- `external/wpt/html/semantics/popovers/popover-overlay.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display-2.html`
- `external/wpt/html/semantics/popovers/popover-root-crash.html`
- `external/wpt/html/semantics/popovers/popover-change-type.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-adopt-during-beforetoggle-crash.html`
- `external/wpt/html/semantics/popovers/togglePopover.html`
- `external/wpt/html/semantics/popovers/popover-focus-harness.html`
- `external/wpt/html/semantics/popovers/popover-inside-display-none.html`
- `external/wpt/html/semantics/popovers/popover-manual-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/label-in-invoker.html`
- `external/wpt/html/semantics/popovers/popover-target-element-disabled.html`
- `external/wpt/html/semantics/popovers/popover-remove-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-removal.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-hints.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute-hint.html`
- `external/wpt/html/semantics/popovers/popover-focus-tabindex.html`
- `external/wpt/html/semantics/popovers/popover-not-keyboard-focusable.html`
- `external/wpt/html/semantics/popovers/popover-toggle-event-reentrancy.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-disabled-button.html`
- `external/wpt/html/semantics/popovers/popover-close-request.html`
- `external/wpt/html/semantics/popovers/button-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command-edge-cases.html`
- `external/wpt/css/selectors/open-pseudo.html`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy. A story that gives a number only with the feature off fails its suite.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

Independent review of the engine code, 2026-12-25: ok. Checked opening, closing, groups, commands, focus return and find-in-page reveal for script that could run at an unsafe time or leave stale state. Changes made while nodes are inserted only remove an attribute and queue a task, so no script runs there. After each event the code checks again that the element is still openable and still in the expected state. No security problem was found.

The last change only adds rules to the user agent style sheet. It had an independent review, and what that found is fixed.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
