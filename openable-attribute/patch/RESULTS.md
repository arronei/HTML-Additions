# Openable attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 126/126 proposal tests; web_tests: All 7 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/openable-attribute`.

Ran 2026-12-29 22:56 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

15 tests: 14 passed, 1 skipped.

### Didn't pass or didn't run

- `wpt_internal/openable-attribute/manual/openable-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>14 passed</summary>

- `openable-attribute/tests/commands.html` (15/15 subtests)
- `openable-attribute/tests/events.html` (21/21 subtests)
- `openable-attribute/tests/focus.html` (16/16 subtests)
- `openable-attribute/tests/groups.html` (16/16 subtests)
- `openable-attribute/tests/idl.html` (10/10 subtests)
- `openable-attribute/tests/rendering.html` (32/32 subtests)
- `openable-attribute/tests/revealing.html` (16/16 subtests)
- `wpt_internal/openable-attribute/commands.html`
- `wpt_internal/openable-attribute/focus.html`
- `wpt_internal/openable-attribute/rendering.html`
- `wpt_internal/openable-attribute/idl.html`
- `wpt_internal/openable-attribute/groups.html`
- `wpt_internal/openable-attribute/revealing.html`
- `wpt_internal/openable-attribute/events.html`

</details>

## Memory safety

**Passed**: 612 tests ran as expected, 2 didn't: 2 of them also fail without the feature.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again.

Ran 2026-12-29 22:56 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

615 tests: 603 passed, 1 skipped, 9 expected failures, 2 known failures.

### Didn't pass or didn't run

- `external/wpt/html/semantics/popovers/popover-focus-source-contenteditable.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Focus navigation goes to popover after contenteditable source.
    assert_equals: Test with contenteditable source.: Step 4 expected Element node &lt;a href=&quot;#&quot; id=&quot;afterSource1&quot;&gt;after source1&lt;/a&gt; but got Element node &lt;div contenteditable=&quot;&quot; id=&quot;source1&quot;&gt;source1&lt;/div&gt;
  Harness: the test ran to completion.</pre>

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
- `accessibility/scroll-containers.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: CRASH PASS TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Test scroll container APIs.
    assert_true: expected true got undefined
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/notification-listeners.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  CONSOLE MESSAGE: got Focus on slider
  CONSOLE MESSAGE: got Focus on global
  CONSOLE MESSAGE: got Blur on select
  CONSOLE MESSAGE: got Blur on global
  CONSOLE MESSAGE: got Focus on slider
  This is a testharness.js-based test.
  [FAIL] This tests that a notification listener on an element only listens to that one element, and that a global notification listener listens to all notifications.
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/show-context-menu-shadowdom.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: CRASH PASS TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] can use accessibility to show context menu on element that&#39;s obscured behind another
    Cannot read properties of undefined (reading &#39;role&#39;)
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/aria-combo-box-with-delay-add.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: CRASH PASS TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] An option with an activedescendant pointing to it is selected.
    assert_true: State1 should be focusable. expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/customizable-select-option-text-replaced-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [28288:56344:1229/141358.007:FATAL:third_party\blink\renderer\modules\accessibility\ax_relation_cache.cc:465] DCHECK failed: false. Unowned child should have natural parent:
  STDERR: * Child: &quot;GenericContainer&quot; axid#2823 &lt;slot&gt; childCachedValuesNeedUpdate inUserAgentShadowRoot:&lt;option#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 missingLayout
  STDERR: * Actual parent: &quot;MenuListOption&quot; axid#2824 &lt;option#opt&gt; focusable hasShadowRoot inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 hasDirtyDescendants missingLayout
  STDERR: * Natural ax parent: &lt;AXObject nullptr&gt;
  STDERR: * Natural dom parent: null #0
  STDERR: * Owners to update:
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff79ed06f3a+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff79ed2c0db+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff79ef39803+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff79ef392f6+36] (D:\src\chromium\src\base\logging.cc:678)</pre>

  </details>
- `accessibility/customizable-select-option-hidden-text-replaced-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [9908:32888:1229/141431.533:FATAL:third_party\blink\renderer\modules\accessibility\ax_object_cache_impl.cc:4706] DCHECK failed: !ax_object-&gt;IsMissingParent(). Tree update: kChildrenChanged on &quot;GenericContainer&quot; axid#3674 &lt;slot&gt; needsToUpdateCachedValues inUserAgentShadowRoot:&lt;option.dirty#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 isMissingParent missingLayout inLabelOrDesc
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff79ed06f3a+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff79ed2c0db+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff79ef39803+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff79ef392f6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff79ef9a65c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff79ef994e8+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::AXObjectCacheImpl::FireTreeUpdatedEventForAXID [0x7ff7aae9e936+df6]
  STDERR: 	content_shell!blink::AXObjectCacheImpl::ProcessCleanLayoutCallbacks [0x7ff7aae86f04+7c4]
  STDERR: 	content_shell!blink::AXObjectCacheImpl::CommitAXUpdates [0x7ff7aae8058d+e1d]
  STDERR: 	content_shell!blink::AXObjectCacheImpl::FlushLifecycleAndCommitAXUpdates [0x7ff7aae41bec+46c]
  STDERR: 	content_shell!blink::AXObjectCacheImpl::UpdateAXForAllDocuments [0x7ff7aae4270a+2ea]
  STDERR: 	content_shell!content::AccessibilityController::AccessibleElementById [0x7ff7b2183a66+126] (D:\src\chromium\src\content\web_test\renderer\accessibility_controller.cc:289)</pre>

  </details>
- `accessibility/customizable-select-option-element-removed-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [56200:50636:1229/141618.037:FATAL:third_party\blink\renderer\modules\accessibility\ax_relation_cache.cc:465] DCHECK failed: false. Unowned child should have natural parent:
  STDERR: * Child: &quot;GenericContainer&quot; axid#7714 &lt;slot&gt; inUserAgentShadowRoot:&lt;option#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=2 missingLayout inLabelOrDesc
  STDERR: * Actual parent: &quot;MenuListOption&quot; axid#7715 &lt;option#opt&gt; focusable hasShadowRoot inMenuList isHiddenViaCSS #children=1 hasDirtyDescendants missingLayout inLabelOrDesc
  STDERR: * Natural ax parent: &lt;AXObject nullptr&gt;
  STDERR: * Natural dom parent: null #0
  STDERR: * Owners to update:
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff79ed06f3a+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff79ed2c0db+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff79ef39803+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff79ef392f6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff79ef9a65c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff79ef994e8+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::AXRelationCache::IsAriaOwned [0x7ff7aaf84b34+10b4]</pre>

  </details>
- `accessibility/slot-poison.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF4021084A0 URL: about:blank?reset-web-test</pre>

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
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/openable-attribute/manual/openable-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>603 passed</summary>

- `wpt_internal/openable-attribute/commands.html`
- `wpt_internal/openable-attribute/events.html`
- `wpt_internal/openable-attribute/rendering.html`
- `wpt_internal/openable-attribute/groups.html`
- `wpt_internal/openable-attribute/idl.html`
- `wpt_internal/openable-attribute/focus.html`
- `wpt_internal/openable-attribute/revealing.html`
- `accessibility/selection-states.html`
- `accessibility/meter-value.html`
- `accessibility/animation-policy.html`
- `accessibility/aria-owns-radio-button-group-removal.html`
- `accessibility/aria-labelledby-overrides-aria-labeledby.html`
- `accessibility/accname-recursive-combobox.html`
- `accessibility/chromium-only-roles.html`
- `accessibility/bounds-calc.html`
- `accessibility/aria-owns-hidden-owner.html`
- `accessibility/textbox-role-on-contenteditable-crash.html`
- `accessibility/input-aria-required.html`
- `accessibility/aria-labelledby-overrides-aria-label.html`
- `accessibility/name-calc-aria-owns.html`
- `accessibility/menu-list-popup-reuses-objects.html`
- `accessibility/svg-table-role-change-detach-crash.html`
- `accessibility/hidden-document-lang-change-on-removed-form-crash.html`
- `accessibility/change-to-whitespace.html`
- `accessibility/name-calc-control-in-label.html`
- `accessibility/press-works-on-control-types.html`
- `accessibility/aria-option-role.html`
- `accessibility/svg-g-not-ignored.html`
- `accessibility/accessibility-object-detached.html`
- `accessibility/aria-scrollbar-role.html`
- `accessibility/inline-text-changes.html`
- `accessibility/image-map-identifier-changed-001.html`
- `accessibility/title-ui-element-correctness.html`
- `accessibility/details-summary-crash.html`
- `accessibility/hang-in-isignored.html`
- `accessibility/image-link.html`
- `accessibility/insert-selected-option-into-select-causes-crash.html`
- `accessibility/role-change.html`
- `accessibility/contenteditable-caret-position.html`
- `accessibility/scroll-to-make-visible-nested-2.html`
- `accessibility/aria-disabled.html`
- `accessibility/scroll-to-make-visible-main-window.html`
- `accessibility/aria-presentational-role.html`
- `accessibility/list-with-selection.html`
- `accessibility/get-selection-images.html`
- `accessibility/aria-modal.html`
- `accessibility/image-loaded-crash.html`
- `accessibility/input-type-password-value-and-selection.html`
- `accessibility/scroll-to-global-point-nested.html`
- `accessibility/name-calc-ariaLabelledByElements.html`
- `accessibility/table-cell-for-column-and-row-crash.html`
- `accessibility/aria1.1-combo-box-with-delay.html`
- `accessibility/table-headers.html`
- `accessibility/focusable-div.html`
- `accessibility/name-calc-native-markup-input-buttons.html`
- `accessibility/content-visibility-auto-grid-nested-size-container.html`
- `accessibility/accname-empty-textbox-with-placeholder.html`
- `accessibility/aria-hidden-updates-alldescendants.html`
- `accessibility/continuation4.html`
- `accessibility/inline-text-bidi-bounds-for-range.html`
- `accessibility/name-calc-figure.html`
- `accessibility/aria-hidden-hides-all-elements.html`
- `accessibility/element-role-mapping-normal.html`
- `accessibility/canvas-fallback-content.html`
- `accessibility/image-map-with-indirect-area-crash.html`
- `accessibility/aria-relations-should-ignore-hidden-targets.html`
- `accessibility/table-cells-with-colspan.html`
- `accessibility/aria-owns-modal-dialog-pruning.html`
- `accessibility/scroll-window-horiz-sends-notification.html`
- `accessibility/sparse-attributes.html`
- `accessibility/element-internals-role.html`
- `accessibility/listbox-focus.html`
- `accessibility/selection-change-notification-contenteditable.html`
- `accessibility/input-type-range-value-change-event.html`
- `accessibility/image-map2.html`
- `accessibility/selection-change-notification-input.html`
- `accessibility/table-with-aria-role.html`
- `accessibility/svg-path-crash.html`
- `accessibility/table-cells.html`
- `accessibility/default-language.html`
- `accessibility/aria-multiselect-state.html`
- `accessibility/aria-list-and-listitem.html`
- `accessibility/aria-none-role.html`
- `accessibility/input-type-text-selection.html`
- `accessibility/accessibility-beforematch-marker-crash.html`
- `accessibility/document-element-display-none-crash.html`
- `accessibility/editable-anonymous-block.html`
- `accessibility/aria-owns-deferred-parent-restoration.html`
- `accessibility/inline-text-input.html`
- `accessibility/animated-image-loaded-events.html`
- `accessibility/contenteditable-hidden-div.html`
- `accessibility/show-context-menu-crash.html`
- `accessibility/svg-is-part-of-same-line.html`
- `accessibility/contenteditable-selection.html`
- `accessibility/text-CSS-generated-content-default-action.html`
- `accessibility/adjacent-continuations-cause-assertion-failure.html`
- `accessibility/image-map-identifier-changed-002.html`
- `accessibility/clickable-with-handler-on-window.html`
- `accessibility/first-letter-text-transform-causes-crash.html`
- `accessibility/aria-roles.html`
- `accessibility/aria-orientation.html`
- `accessibility/table-modification-crash.html`
- `accessibility/parent-element-of-detached-object-crash.html`
- `accessibility/dl-role.html`
- `accessibility/button-press-action.html`
- `accessibility/name-calc-svg.html`
- `accessibility/first-letter-text-transform.html`
- `accessibility/img-aria-button-alt-tag.html`
- `accessibility/name-calc-aria-hidden.html`
- `accessibility/scroll-window-sends-notification.html`
- `accessibility/aria-checkbox-sends-notification.html`
- `accessibility/interest-for.html`
- `accessibility/aria-controls-with-tabs.html`
- `accessibility/selection-dom-events.html`
- `accessibility/image-map-usemap-changed-002.html`
- `accessibility/description-calc-aria-describedby.html`
- `accessibility/computed-text-with-height-0.html`
- `accessibility/inline-text-bounds-for-range.html`
- `accessibility/spinbutton-value.html`
- `accessibility/aria-owns-deferred-restore-cycle-check.html`
- `accessibility/radio-button-title-label.html`
- `accessibility/canvas-description-and-role.html`
- `accessibility/name-calc-visibility.html`
- `accessibility/continuation2.html`
- `accessibility/aria-hidden.html`
- `accessibility/table-cell-spans.html`
- `accessibility/aria-owns-presentational-node-edge-cases.html`
- `accessibility/table-with-hidden-head-section.html`
- `accessibility/name-calc-button-inside-option.html`
- `accessibility/presentational-leaf.html`
- `accessibility/option-removed-from-shadow-dom-crash.html`
- `accessibility/image-map-usemap-removed-crash.html`
- `accessibility/adopt-node-causes-crash.html`
- `accessibility/description-calc-ariaDescribedByElements.html`
- `accessibility/other-aria-attribute-change-sends-notification.html`
- `accessibility/table-with-presentation-role.html`
- `accessibility/aria-role-menu-with-shadow-root-parent-crashes.html`
- `accessibility/image-map-usemap-removed-successive-images.html`
- `accessibility/add-to-menu-list-crashes.html`
- `accessibility/input-type-range-value-change.html`
- `accessibility/table-dynamic-properties.html`
- `accessibility/aria-describedby-on-input.html`
- `accessibility/selection-affinity.html`
- `accessibility/aria-combo-box.html`
- `accessibility/set-selection-images.html`
- `accessibility/press-works-on-text-fields.html`
- `accessibility/select-option-click.html`
- `accessibility/element-internals-aria.html`
- `accessibility/input-type-text-value-change-event.html`
- `accessibility/removed-anonymous-block-child-causes-crash.html`
- `accessibility/canvas-fallback-content-labels.html`
- `accessibility/image-map-name-changed-crash.html`
- `accessibility/display-contents.html`
- `accessibility/aria-owns-finalizing-tree-dirty-relation-cache.html`
- `accessibility/table-with-grid-roles.html`
- `accessibility/aria-grid-readonly-propagation.html`
- `accessibility/img-map-text-change-crash.html`
- `accessibility/aria-hidden-update.html`
- `accessibility/menu-list-sends-change-notification.html`
- `accessibility/nochildren-elements.html`
- `accessibility/listbox-enabled-states.html`
- `accessibility/draw-element-with-drawable-and-non-drawable.html`
- `accessibility/table-with-aria-hidden-ancestor-toggle.html`
- `accessibility/role-hidden-element.html`
- `accessibility/input-type-text-caret-position.html`
- `accessibility/set-selection-link.html`
- `accessibility/div-within-anchors-causes-crash.html`
- `accessibility/disabled-controls-not-focusable.html`
- `accessibility/table-with-th-role-gridcell-crash.html`
- `accessibility/insert-adjacent-html-causes-crash.xhtml`
- `accessibility/option-aria-checked.html`
- `accessibility/platform-name.html`
- `accessibility/animation-policy-background-image.html`
- `accessibility/name-calc-inputs.html`
- `accessibility/aria-controls.html`
- `accessibility/table-row-role-crash.html`
- `accessibility/img-fallsback-to-title.html`
- `accessibility/selection-change-notification-aria-textbox.html`
- `accessibility/aria-flowto.html`
- `accessibility/image-map1.html`
- `accessibility/ellipsis-text.html`
- `accessibility/table-detection.html`
- `accessibility/link-inside-label.html`
- `accessibility/not-ignore-landmark-roles.html`
- `accessibility/ariaActiveDescendantElement.html`
- `accessibility/name-calc-img.html`
- `accessibility/label-element-press.html`
- `accessibility/aria-labelledby-overrides-label.html`
- `accessibility/description-calc-table-caption.html`
- `accessibility/name-calc-recursive.html`
- `accessibility/display-inline-block-crash.html`
- `accessibility/contenteditable-notifications.html`
- `accessibility/no-crash-modifying-dom-in-notification-callback.html`
- `accessibility/presentational-elements-with-focus.html`
- `accessibility/draw-focus-if-needed.html`
- `accessibility/legend.html`
- `accessibility/aria-tab-roles.html`
- `accessibility/aria-owns-grid.html`
- `accessibility/br-element-has-correct-title.html`
- `accessibility/corresponding-control-deleted-crash.html`
- `accessibility/spelling-markers.html`
- `accessibility/focusable-span.html`
- `accessibility/noscript-name-contribution.html`
- `accessibility/container-node-delete-causes-crash.html`
- `accessibility/editable-root.html`
- `accessibility/textarea-selection.html`
- `accessibility/crash-determining-aria-role-when-label-present.html`
- `accessibility/selection-change-notification-textarea.html`
- `accessibility/image-map-inserted-or-removed-001.html`
- `accessibility/name-calc-native-markup-buttons.html`
- `accessibility/aria-owns-parentless-ancestor-cycle.html`
- `accessibility/idref-newlines.html`
- `accessibility/slider-crash.html`
- `accessibility/canvas-accessibilitynodeobject.html`
- `accessibility/form-role-updated-after-label-change.html`
- `accessibility/aria-labelledby-stay-within.html`
- `accessibility/aria-owns-modal-dialog-image-map.html`
- `accessibility/display-table-cell-causes-crash.html`
- `accessibility/table-caption.html`
- `accessibility/aria-owns-dynamic-changes.html`
- `accessibility/anonymous-render-block-in-continuation-causes-crash.html`
- `accessibility/press-works-on-control-types-pointer-events.html`
- `accessibility/contenteditable-selection-with-ignored-nodes.html`
- `accessibility/is-ignored-change-sends-notification.html`
- `accessibility/calling-accessibility-methods-with-pending-layout-causes-crash.html`
- `accessibility/image-map-inserted-or-removed-002.html`
- `accessibility/set-selection-child-offset.html`
- `accessibility/aria-row-name.html`
- `accessibility/selection-change-notification-on-selection-removed.html`
- `accessibility/computed-role.html`
- `accessibility/name-calc-aria-label.html`
- `accessibility/image-map-update-parent-crash.html`
- `accessibility/aria-hidden-children-not-in-text-from-content.html`
- `accessibility/font-size-with-zoom-enabled.html`
- `accessibility/show-context-menu.html`
- `accessibility/selection-change-notification-statictext.html`
- `accessibility/aria-readonly.html`
- `accessibility/link-inside-button-accessible-text.html`
- `accessibility/aria-labelledby-elements-reflection.html`
- `accessibility/reparent-crash.html`
- `accessibility/anchor-linked-anonymous-block-crash.html`
- `accessibility/scroll-to-make-visible-div-overflow.html`
- `accessibility/in-page-link-target.html`
- `accessibility/color-changed.html`
- `accessibility/img-alt-tag-only-whitespace.html`
- `accessibility/inline-continuations.html`
- `accessibility/native-select-activedescendant.html`
- `accessibility/block-in-inline.html`
- `accessibility/canvas-fallback-content-2.html`
- `accessibility/nested-layout-crash.html`
- `accessibility/table-header-column-row.html`
- `accessibility/long-text.html`
- `accessibility/aria-treeitem-checkable.html`
- `accessibility/aria-slider-increment-decrement.html`
- `accessibility/aria-owns-dynamic-changes-2.html`
- `accessibility/css-generated-content.html`
- `accessibility/aria-meter-value.html`
- `accessibility/table-with-empty-thead-causes-crash.html`
- `accessibility/name-calc-summary.html`
- `accessibility/parent-is-included-in-tree.html`
- `accessibility/disabled-not-selectable.html`
- `accessibility/text-changes-with-relations.html`
- `accessibility/appearance-affects-role.html`
- `accessibility/crash-on-accessing-properties-at-initial-state.html`
- `accessibility/image-map-inserted-or-removed-003.html`
- `accessibility/scroll-marker-pseudo-element-reparent-crash.html`
- `accessibility/image-map-title-causes-crash.html`
- `accessibility/slider-keydown-crash.html`
- `accessibility/crashing-a-tag-in-map.html`
- `accessibility/img-srcset-1x.html`
- `accessibility/selection-follows-focus.html`
- `accessibility/table-remove-cell-crash.html`
- `accessibility/aria-owns.html`
- `accessibility/table-with-rules.html`
- `accessibility/media-controls.html`
- `accessibility/font-changed.html`
- `accessibility/clickable-with-handler-on-document-element.html`
- `accessibility/aria-toggle-button-with-title.html`
- `accessibility/description-calc-summary.html`
- `accessibility/aria-tables.html`
- `accessibility/aria-activedescendant-events.html`
- `accessibility/clickable-with-handler-on-body.html`
- `accessibility/clickable-with-handler-on-document.html`
- `accessibility/inline-text-textarea.html`
- `accessibility/input-image-alt.html`
- `accessibility/contenteditable-table-check-causes-crash.html`
- `accessibility/native-slider-synthesized-events-on-action.html`
- `accessibility/svg-bounds.html`
- `accessibility/aria-checkbox-checked-mixed.html`
- `accessibility/removed-continuation-element-causes-crash.html`
- `accessibility/display-none-change.html`
- `accessibility/inline-text-box-next-on-line.html`
- `accessibility/secure-textfield-title-ui.html`
- `accessibility/svg-image.html`
- `accessibility/click-event.html`
- `accessibility/ariaControlsElements-elementInternals-with-tabs.html`
- `accessibility/aria-owns-crash.html`
- `accessibility/description-calc-inputs.html`
- `accessibility/css-styles.html`
- `accessibility/aria-combo-box-with-delay.html`
- `accessibility/table-notbody.html`
- `accessibility/scroll-to-make-visible-nested.html`
- `accessibility/aria-fallback-roles.html`
- `accessibility/aria-owns-focus-inside-aria-hidden.html`
- `accessibility/inline-text-change-style.html`
- `accessibility/reach-and-scroll-overflow-div-without-mouse.html`
- `accessibility/color-well.html`
- `accessibility/table-row-with-aria-role.html`
- `accessibility/image-map-usemap-changed-001.html`
- `accessibility/image-inside-link.html`
- `accessibility/multiple-text-nodes.html`
- `accessibility/set-selection-whitespace.html`
- `accessibility/language-attribute-and-meta-tag.html`
- `accessibility/image-map-aria-owns-001.html`
- `accessibility/element-role-mapping-focusable.html`
- `accessibility/ariaControlsElements.html`
- `accessibility/children-changed-in-canvas.html`
- `accessibility/ariaControlsElements-with-tabs.html`
- `accessibility/listitem-presentation-inherited.html`
- `accessibility/menu-list-selection-changed.html`
- `accessibility/input-file-causes-crash.html`
- `accessibility/computed-name.html`
- `accessibility/is-richly-editable.html`
- `accessibility/crash-with-noelement-selectbox.html`
- `accessibility/label-for-control-hittest.html`
- `accessibility/duplicate-child-nodes.html`
- `accessibility/main-element.html`
- `accessibility/whitespace-in-name-calc.html`
- `accessibility/continuation.html`
- `accessibility/aria-used-on-image-maps.html`
- `accessibility/image-map-inserted-or-removed-004.html`
- `accessibility/aria-label.html`
- `accessibility/name-calc-presentational.html`
- `accessibility/updating-attribute-in-table-causes-crash.html`
- `accessibility/dirty-descendants-ignored-ancestor-gap-crash.html`
- `accessibility/non-data-table-cell-title-ui-element.html`
- `accessibility/aria-owns-ignores-leafs.html`
- `accessibility/aria-setsize-posinset.html`
- `accessibility/multiselect-list-reports-active-option.html`
- `accessibility/table-nofirstbody.html`
- `accessibility/language-meta-tag-dynamically-changing.html`
- `accessibility/language-in-canvas.html`
- `accessibility/input-date-time-default-action.html`
- `accessibility/shadow-dom-detached-crash.html`
- `accessibility/crash-adopt-node-from-new-document.html`
- `accessibility/svg-g-ignored.html`
- `accessibility/aria-slider-value.html`
- `accessibility/description-calc-native-markup-input-buttons.html`
- `accessibility/non-native-image-crash.html`
- `accessibility/dimensions-include-descendants.html`
- `accessibility/element-internals-aria-activedescendant.html`
- `accessibility/css-first-letter-children.html`
- `accessibility/input-type-range-aria-value.html`
- `accessibility/image-map-aria-owns-002.html`
- `accessibility/img-srcset-2x.html`
- `accessibility/menu-item-crash.html`
- `accessibility/clickable.html`
- `accessibility/table-column-track-merging.html`
- `accessibility/aria1.1-combo-box.html`
- `accessibility/table-detection-display-flex.html`
- `accessibility/named-section-or-region.html`
- `accessibility/background-image-loaded-events.html`
- `accessibility/createAttributeNS06-crash.html`
- `accessibility/textarea-caret-position.html`
- `accessibility/image-map-bounds.html`
- `accessibility/input-mixed.html`
- `accessibility/aria-labelledby-on-input.html`
- `accessibility/name-calc-group-inside-treeitem.html`
- `accessibility/disabled-controls.html`
- `accessibility/aria-activedescendant.html`
- `accessibility/move-before-list-marker-crash.html`
- `accessibility/inline-text-word-boundary-causes-crash.html`
- `accessibility/image-link-inline-cont.html`
- `accessibility/menu-list-open.html`
- `accessibility/presentation-owned-elements.html`
- `accessibility/button-title-uses-inner-img-alt.html`
- `accessibility/table-one-cell.html`
- `accessibility/name-calc-aria-labelledby.html`
- `accessibility/image-loaded-events.html`
- `accessibility/role-attribute.html`
- `accessibility/scroll-to-global-point-main-window.html`
- `accessibility/readonly.html`
- `accessibility/scroll-to-make-visible-with-subfocus.html`
- `accessibility/text-change-notification.html`
- `accessibility/aria-hidden-with-elements.html`
- `accessibility/aria-checkbox-checked.html`
- `accessibility/content-changed-notification-causes-crash.html`
- `accessibility/aria-owns-sends-notification.html`
- `accessibility/draw-element-image-figure.html`
- `accessibility/accessibility-hit-test-crash.html`
- `accessibility/heading-level.html`
- `accessibility/inline-text-bounds-for-range-br.html`
- `accessibility/table-destroyed-crash.html`
- `external/wpt/css/selectors/open-pseudo.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-ua-stylesheet.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-2.svg`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1f.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1a.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-fragment-navigation.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1e.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1b.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-001.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-004.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-infinite-loop.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-005.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1c.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-and-details.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-scroll-to-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1d.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1g.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-007.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggleEvent.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-content-user-modify.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-window-find-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-cq-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-name-exclusivity-fragment-insertion.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-top-layer-elements-in-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-add-summary.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/closed-details-layout-apis.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-ax-slot-recalc-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source-commandfor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-details-element-fragment.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-summary-change-after-rendering.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-findstring-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-keyboard-activation.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/modified-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute-dynamic-removal-crash.html`
- `external/wpt/html/semantics/popovers/popover-textarea-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-focus-harness.html`
- `external/wpt/html/semantics/popovers/popover-removal-2.html`
- `external/wpt/html/semantics/popovers/input-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-button.html`
- `external/wpt/html/semantics/popovers/popover-focus-4.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-opening-event.html`
- `external/wpt/html/semantics/popovers/popover-checkbox-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-with-children.tentative.html`
- `external/wpt/html/semantics/popovers/popover-auto-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-manual-hide-does-not-close-auto.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-on-scroll.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-scroll-within.html`
- `external/wpt/html/semantics/popovers/popover-focus-overflow-visible.html`
- `external/wpt/html/semantics/popovers/popover-anchor-display-none.tentative.html`
- `external/wpt/html/semantics/popovers/imperative-invokers.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-touch-scroll.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-hints.html`
- `external/wpt/html/semantics/popovers/invoker-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-appearance.html`
- `external/wpt/html/semantics/popovers/popover-source-crash.html`
- `external/wpt/html/semantics/popovers/popover-anchor-multicol-display.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display-2.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test2`
- `external/wpt/html/semantics/popovers/popover-hint-crash.html`
- `external/wpt/html/semantics/popovers/popover-toggle-source.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-anchor.tentative.html`
- `external/wpt/html/semantics/popovers/popover-root-crash.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus.html`
- `external/wpt/html/semantics/popovers/popover-hidden-appearance.html`
- `external/wpt/html/semantics/popovers/popover-nested-in-button.html`
- `external/wpt/html/semantics/popovers/chrome-392042073-crash.html`
- `external/wpt/html/semantics/popovers/popover-stacking.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-change-type-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-previous-crash.html`
- `external/wpt/html/semantics/popovers/popovertarget-reflection.html`
- `external/wpt/html/semantics/popovers/popover-inside-display-none.html`
- `external/wpt/html/semantics/popovers/toggleevent-interface.html`
- `external/wpt/html/semantics/popovers/popover-manual-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-hint.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute.html`
- `external/wpt/html/semantics/popovers/popover-open-in-beforetoggle.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-combinations.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-alignment-001.html`
- `external/wpt/html/semantics/popovers/popover-minimum-role.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test3`
- `external/wpt/html/semantics/popovers/popover-close-request.html`
- `external/wpt/html/semantics/popovers/popover-hint-loseinterest-show-child.html`
- `external/wpt/html/semantics/popovers/popover-hint-hierarchy.html`
- `external/wpt/html/semantics/popovers/popover-hint-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-contextmenu.html`
- `external/wpt/html/semantics/popovers/popover-hover-active-ancestors.html`
- `external/wpt/html/semantics/popovers/light-dismiss-remove-target.html`
- `external/wpt/html/semantics/popovers/popover-focus-form-control.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-adopt-during-beforetoggle-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-blur-crash.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-interactions.html`
- `external/wpt/html/semantics/popovers/popover-types-with-hints.html`
- `external/wpt/html/semantics/popovers/popover-events.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test1`
- `external/wpt/html/semantics/popovers/popover-focus-inert-invoker.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandfor`
- `external/wpt/html/semantics/popovers/popover-invoker-reset.html`
- `external/wpt/html/semantics/popovers/hide-other-popover-side-effects.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-text.html`
- `external/wpt/html/semantics/popovers/popover-overlay.html`
- `external/wpt/html/semantics/popovers/popover-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-move-documents-during-hide.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandforelement`
- `external/wpt/html/semantics/popovers/popover-dialog-appearance.html`
- `external/wpt/html/semantics/popovers/popover-attribute-all-elements.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus-navigation.html`
- `external/wpt/html/semantics/popovers/popover-document-open.html`
- `external/wpt/html/semantics/popovers/popovertarget-disabled-fieldset.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?imperative`
- `external/wpt/html/semantics/popovers/popover-self-invoke.html`
- `external/wpt/html/semantics/popovers/button-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-backdrop-appearance.html`
- `external/wpt/html/semantics/popovers/popover-iframe-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-focus-tabindex.html`
- `external/wpt/html/semantics/popovers/popover-stacking-context.html`
- `external/wpt/html/semantics/popovers/popover-dialog-hide-events.html`
- `external/wpt/html/semantics/popovers/popover-move-documents.html`
- `external/wpt/html/semantics/popovers/popover-focus-3.html`
- `external/wpt/html/semantics/popovers/togglePopover.html`
- `external/wpt/html/semantics/popovers/popover-target-element-disabled.html`
- `external/wpt/html/semantics/popovers/popover-focus-slotted.html`
- `external/wpt/html/semantics/popovers/popover-and-svg.html`
- `external/wpt/html/semantics/popovers/popover-change-type.html`
- `external/wpt/html/semantics/popovers/popover-focus-across-slot.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nested-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?popovertargetelement`
- `external/wpt/html/semantics/popovers/popover-anchor-nesting.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-slot.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.html`
- `external/wpt/html/semantics/popovers/popover-contain-paint-dynamic-z-order.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-disabled-button.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute-hint.html`
- `external/wpt/html/semantics/popovers/popover-alignment-002.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-inside-popover.html`
- `external/wpt/html/semantics/popovers/popover-show-after-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-attribute-basic.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-removes-dialog.html`
- `external/wpt/html/semantics/popovers/popover-slotted-host-removal-crash.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting.html`
- `external/wpt/html/semantics/popovers/popover-anchor-transition.tentative.tentative.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-during-focusing-steps.html`
- `external/wpt/html/semantics/popovers/popover-progress-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-synthetic-keydown.html`
- `external/wpt/html/semantics/popovers/popover-removal.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree-nested.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree.html`
- `external/wpt/html/semantics/popovers/popover-toggle-event-reentrancy.html`
- `external/wpt/html/semantics/popovers/popover-remove-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-not-keyboard-focusable.html`
- `external/wpt/html/semantics/popovers/popover-img-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-active-document.html`
- `external/wpt/html/semantics/popovers/popover-open-display.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command-edge-cases.html`
- `external/wpt/html/semantics/popovers/popover-hidden-display.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.tentative.html`
- `external/wpt/html/semantics/popovers/popover-types.html`
- `external/wpt/html/semantics/popovers/popover-focus.html`
- `external/wpt/html/semantics/popovers/popover-undefined-remove-crash.html`
- `external/wpt/html/semantics/popovers/popover-removal-hides.html`
- `external/wpt/html/semantics/popovers/label-in-invoker.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-close-target-non-dialog-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/toggleevent-source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/generic-eventtarget-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch-content-attribute.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-dispatch-shadow.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/fullscreen-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/commandfor-shadow-host.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html`

</details>

## Regressions

**Passed**: 605 tests ran as expected, 2 didn't: 2 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-29 22:56 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

607 tests: 595 passed, 10 expected failures, 2 known failures.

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

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Focus navigation goes to popover after contenteditable source.
    assert_equals: Test with contenteditable source.: Step 4 expected Element node &lt;a href=&quot;#&quot; id=&quot;afterSource1&quot;&gt;after source1&lt;/a&gt; but got Element node &lt;div contenteditable=&quot;&quot; id=&quot;source1&quot;&gt;source1&lt;/div&gt;
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/customizable-select-option-element-removed-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [54000:16344:1229/135037.426:FATAL:third_party\blink\renderer\modules\accessibility\ax_relation_cache.cc:465] DCHECK failed: false. Unowned child should have natural parent:
  STDERR: * Child: &quot;GenericContainer&quot; axid#2653 &lt;slot&gt; inUserAgentShadowRoot:&lt;option#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=2 missingLayout inLabelOrDesc
  STDERR: * Actual parent: &quot;MenuListOption&quot; axid#2654 &lt;option#opt&gt; focusable hasShadowRoot inMenuList isHiddenViaCSS #children=1 hasDirtyDescendants missingLayout inLabelOrDesc
  STDERR: * Natural ax parent: &lt;AXObject nullptr&gt;
  STDERR: * Natural dom parent: null #0
  STDERR: * Owners to update:
  STDERR: 	base!base::debug::CollectStackTrace [0x7fff2fed6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fff2feb0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fff2fd0eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fff2fd0ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7fff2fcd956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7fff2fcd8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_modules!blink::AXRelationCache::IsAriaOwned [0x7ffe98ccab92+942]</pre>

  </details>
- `accessibility/show-context-menu-shadowdom.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: CRASH FAIL PASS TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] can use accessibility to show context menu on element that&#39;s obscured behind another
    Cannot read properties of undefined (reading &#39;role&#39;)
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/slot-poison.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003FA402110560 URL: about:blank?reset-web-test</pre>

  </details>
- `accessibility/notification-listeners.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  CONSOLE MESSAGE: got Focus on slider
  CONSOLE MESSAGE: got Focus on global
  CONSOLE MESSAGE: got Blur on select
  CONSOLE MESSAGE: got Blur on global
  CONSOLE MESSAGE: got Focus on slider
  This is a testharness.js-based test.
  [FAIL] This tests that a notification listener on an element only listens to that one element, and that a global notification listener listens to all notifications.
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/customizable-select-option-text-replaced-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [10724:38756:1229/135145.381:FATAL:third_party\blink\renderer\modules\accessibility\ax_relation_cache.cc:465] DCHECK failed: false. Unowned child should have natural parent:
  STDERR: * Child: &quot;GenericContainer&quot; axid#2110 &lt;slot&gt; childCachedValuesNeedUpdate inUserAgentShadowRoot:&lt;option#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 missingLayout
  STDERR: * Actual parent: &quot;MenuListOption&quot; axid#2111 &lt;option#opt&gt; focusable hasShadowRoot inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 hasDirtyDescendants missingLayout
  STDERR: * Natural ax parent: &lt;AXObject nullptr&gt;
  STDERR: * Natural dom parent: null #0
  STDERR: * Owners to update:
  STDERR: 	base!base::debug::CollectStackTrace [0x7fff2fed6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fff2feb0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fff2fd0eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fff2fd0ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7fff2fcd956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7fff2fcd8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_modules!blink::AXRelationCache::IsAriaOwned [0x7ffe98ccab92+942]</pre>

  </details>
- `accessibility/customizable-select-option-hidden-text-replaced-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [20820:18900:1229/135201.381:FATAL:third_party\blink\renderer\modules\accessibility\ax_object_cache_impl.cc:4706] DCHECK failed: !ax_object-&gt;IsMissingParent(). Tree update: kChildrenChanged on &quot;GenericContainer&quot; axid#1499 &lt;slot&gt; needsToUpdateCachedValues inUserAgentShadowRoot:&lt;option.dirty#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 isMissingParent missingLayout inLabelOrDesc
  STDERR: 	base!base::debug::CollectStackTrace [0x7fff2fed6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fff2feb0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fff2fd0eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fff2fd0ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7fff2fcd956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7fff2fcd8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_modules!blink::AXObjectCacheImpl::FireTreeUpdatedEventForAXID [0x7ffe98c531e9+689]
  STDERR: 	blink_modules!blink::AXObjectCacheImpl::ProcessCleanLayoutCallbacks [0x7ffe98c48740+350]
  STDERR: 	blink_modules!blink::AXObjectCacheImpl::CommitAXUpdates [0x7ffe98c456d3+4d3]
  STDERR: 	blink_modules!blink::AXObjectCacheImpl::FlushLifecycleAndCommitAXUpdates [0x7ffe98c28e98+1c8]
  STDERR: 	blink_modules!blink::AXObjectCacheImpl::UpdateAXForAllDocuments [0x7ffe98c29277+127]
  STDERR: 	content_shell!content::AccessibilityController::AccessibleElementById [0x7ff69467fa1f+3f] (o:\content\web_test\renderer\accessibility_controller.cc:290)</pre>

  </details>
- `accessibility/scroll-containers.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: CRASH FAIL PASS TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Test scroll container APIs.
    assert_true: expected true got undefined
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/aria-combo-box-with-delay-add.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: CRASH FAIL PASS TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] An option with an activedescendant pointing to it is selected.
    assert_true: Combo box should be focused. expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Unhandled rejection: The play() request was interrupted by a call to pause(). https://goo.gl/LdLk22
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
  Harness: the test ran to completion.</pre>

  </details>

<details markdown="1"><summary>595 passed</summary>

- `accessibility/readonly.html`
- `accessibility/accessibility-object-detached.html`
- `accessibility/button-press-action.html`
- `accessibility/ariaControlsElements-with-tabs.html`
- `accessibility/insert-adjacent-html-causes-crash.xhtml`
- `accessibility/disabled-controls-not-focusable.html`
- `accessibility/css-first-letter-children.html`
- `accessibility/focusable-span.html`
- `accessibility/aria-activedescendant-events.html`
- `accessibility/listitem-presentation-inherited.html`
- `accessibility/selection-states.html`
- `accessibility/name-calc-native-markup-buttons.html`
- `accessibility/click-event.html`
- `accessibility/button-title-uses-inner-img-alt.html`
- `accessibility/inline-text-bounds-for-range-br.html`
- `accessibility/background-image-loaded-events.html`
- `accessibility/menu-list-open.html`
- `accessibility/aria-used-on-image-maps.html`
- `accessibility/selection-follows-focus.html`
- `accessibility/change-to-whitespace.html`
- `accessibility/radio-button-title-label.html`
- `accessibility/get-selection-images.html`
- `accessibility/parent-is-included-in-tree.html`
- `accessibility/css-styles.html`
- `accessibility/role-change.html`
- `accessibility/name-calc-aria-owns.html`
- `accessibility/aria-hidden-hides-all-elements.html`
- `accessibility/listbox-focus.html`
- `accessibility/image-map-name-changed-crash.html`
- `accessibility/svg-image.html`
- `accessibility/input-type-text-value-change-event.html`
- `accessibility/editable-root.html`
- `accessibility/aria-modal.html`
- `accessibility/ellipsis-text.html`
- `accessibility/aria-readonly.html`
- `accessibility/image-map-inserted-or-removed-004.html`
- `accessibility/aria-labelledby-stay-within.html`
- `accessibility/image-map-identifier-changed-001.html`
- `accessibility/image-map2.html`
- `accessibility/set-selection-child-offset.html`
- `accessibility/table-headers.html`
- `accessibility/menu-list-selection-changed.html`
- `accessibility/font-size-with-zoom-enabled.html`
- `accessibility/first-letter-text-transform.html`
- `accessibility/draw-element-image-figure.html`
- `accessibility/aria-hidden-with-elements.html`
- `accessibility/aria-flowto.html`
- `accessibility/focusable-div.html`
- `accessibility/description-calc-inputs.html`
- `accessibility/svg-bounds.html`
- `accessibility/hang-in-isignored.html`
- `accessibility/animated-image-loaded-events.html`
- `accessibility/aria1.1-combo-box-with-delay.html`
- `accessibility/slider-keydown-crash.html`
- `accessibility/canvas-fallback-content.html`
- `accessibility/aria-labelledby-on-input.html`
- `accessibility/crash-determining-aria-role-when-label-present.html`
- `accessibility/aria-owns-radio-button-group-removal.html`
- `accessibility/img-srcset-2x.html`
- `accessibility/description-calc-ariaDescribedByElements.html`
- `accessibility/textbox-role-on-contenteditable-crash.html`
- `accessibility/is-richly-editable.html`
- `accessibility/element-internals-aria-activedescendant.html`
- `accessibility/img-map-text-change-crash.html`
- `accessibility/aria-labelledby-overrides-aria-labeledby.html`
- `accessibility/aria-role-menu-with-shadow-root-parent-crashes.html`
- `accessibility/svg-is-part-of-same-line.html`
- `accessibility/display-contents.html`
- `accessibility/duplicate-child-nodes.html`
- `accessibility/name-calc-presentational.html`
- `accessibility/aria-multiselect-state.html`
- `accessibility/removed-continuation-element-causes-crash.html`
- `accessibility/svg-table-role-change-detach-crash.html`
- `accessibility/description-calc-aria-describedby.html`
- `accessibility/svg-g-ignored.html`
- `accessibility/draw-element-with-drawable-and-non-drawable.html`
- `accessibility/name-calc-recursive.html`
- `accessibility/image-inside-link.html`
- `accessibility/in-page-link-target.html`
- `accessibility/clickable-with-handler-on-body.html`
- `accessibility/aria-none-role.html`
- `accessibility/canvas-description-and-role.html`
- `accessibility/color-changed.html`
- `accessibility/table-cell-spans.html`
- `accessibility/aria-owns-hidden-owner.html`
- `accessibility/table-cell-for-column-and-row-crash.html`
- `accessibility/role-attribute.html`
- `accessibility/scroll-to-global-point-main-window.html`
- `accessibility/name-calc-group-inside-treeitem.html`
- `accessibility/accname-empty-textbox-with-placeholder.html`
- `accessibility/press-works-on-control-types.html`
- `accessibility/aria-labelledby-overrides-aria-label.html`
- `accessibility/createAttributeNS06-crash.html`
- `accessibility/selection-change-notification-statictext.html`
- `accessibility/div-within-anchors-causes-crash.html`
- `accessibility/shadow-dom-detached-crash.html`
- `accessibility/crashing-a-tag-in-map.html`
- `accessibility/aria-tab-roles.html`
- `accessibility/reparent-crash.html`
- `accessibility/image-map-with-indirect-area-crash.html`
- `accessibility/corresponding-control-deleted-crash.html`
- `accessibility/role-hidden-element.html`
- `accessibility/display-inline-block-crash.html`
- `accessibility/inline-text-textarea.html`
- `accessibility/crash-with-noelement-selectbox.html`
- `accessibility/input-mixed.html`
- `accessibility/aria-slider-increment-decrement.html`
- `accessibility/element-role-mapping-focusable.html`
- `accessibility/aria-relations-should-ignore-hidden-targets.html`
- `accessibility/aria-labelledby-overrides-label.html`
- `accessibility/scroll-to-global-point-nested.html`
- `accessibility/first-letter-text-transform-causes-crash.html`
- `accessibility/table-modification-crash.html`
- `accessibility/contenteditable-hidden-div.html`
- `accessibility/secure-textfield-title-ui.html`
- `accessibility/image-map-title-causes-crash.html`
- `accessibility/selection-dom-events.html`
- `accessibility/aria-owns-dynamic-changes-2.html`
- `accessibility/aria-meter-value.html`
- `accessibility/aria-describedby-on-input.html`
- `accessibility/computed-text-with-height-0.html`
- `accessibility/input-type-range-value-change.html`
- `accessibility/img-fallsback-to-title.html`
- `accessibility/computed-role.html`
- `accessibility/contenteditable-caret-position.html`
- `accessibility/details-summary-crash.html`
- `accessibility/reach-and-scroll-overflow-div-without-mouse.html` (TIMEOUT (alone: PASS))
- `accessibility/sparse-attributes.html`
- `accessibility/aria-disabled.html`
- `accessibility/aria-slider-value.html`
- `accessibility/aria-owns-modal-dialog-image-map.html`
- `accessibility/image-link.html`
- `accessibility/name-calc-figure.html`
- `accessibility/scroll-to-make-visible-main-window.html`
- `accessibility/hidden-document-lang-change-on-removed-form-crash.html`
- `accessibility/clickable-with-handler-on-document.html`
- `accessibility/show-context-menu-crash.html`
- `accessibility/aria-list-and-listitem.html`
- `accessibility/removed-anonymous-block-child-causes-crash.html`
- `accessibility/aria-owns-deferred-restore-cycle-check.html`
- `accessibility/name-calc-visibility.html`
- `accessibility/description-calc-summary.html`
- `accessibility/parent-element-of-detached-object-crash.html`
- `accessibility/non-data-table-cell-title-ui-element.html`
- `accessibility/text-CSS-generated-content-default-action.html`
- `accessibility/clickable-with-handler-on-window.html`
- `accessibility/aria-toggle-button-with-title.html`
- `accessibility/aria-tables.html`
- `accessibility/table-dynamic-properties.html`
- `accessibility/aria-hidden-updates-alldescendants.html`
- `accessibility/language-attribute-and-meta-tag.html`
- `accessibility/scroll-to-make-visible-nested.html`
- `accessibility/inline-text-bounds-for-range.html`
- `accessibility/chromium-only-roles.html`
- `accessibility/dirty-descendants-ignored-ancestor-gap-crash.html`
- `accessibility/color-well.html`
- `accessibility/table-with-grid-roles.html`
- `accessibility/press-works-on-text-fields.html`
- `accessibility/set-selection-whitespace.html`
- `accessibility/element-internals-aria.html`
- `accessibility/image-map-inserted-or-removed-003.html`
- `accessibility/svg-path-crash.html`
- `accessibility/aria-owns-presentational-node-edge-cases.html`
- `accessibility/inline-text-bidi-bounds-for-range.html`
- `accessibility/name-calc-summary.html`
- `accessibility/press-works-on-control-types-pointer-events.html`
- `accessibility/continuation.html`
- `accessibility/aria-owns-grid.html`
- `accessibility/scroll-to-make-visible-with-subfocus.html`
- `accessibility/listbox-enabled-states.html`
- `accessibility/aria-owns-finalizing-tree-dirty-relation-cache.html`
- `accessibility/heading-level.html`
- `accessibility/image-map-inserted-or-removed-001.html`
- `accessibility/table-with-rules.html`
- `accessibility/text-change-notification.html`
- `accessibility/multiselect-list-reports-active-option.html`
- `accessibility/updating-attribute-in-table-causes-crash.html`
- `accessibility/image-map-inserted-or-removed-002.html`
- `accessibility/set-selection-images.html`
- `accessibility/set-selection-link.html`
- `accessibility/inline-text-changes.html`
- `accessibility/aria-hidden-children-not-in-text-from-content.html`
- `accessibility/continuation4.html`
- `accessibility/aria-hidden-update.html`
- `accessibility/label-for-control-hittest.html`
- `accessibility/css-generated-content.html`
- `accessibility/image-map-identifier-changed-002.html`
- `accessibility/table-destroyed-crash.html`
- `accessibility/aria-fallback-roles.html`
- `accessibility/draw-focus-if-needed.html`
- `accessibility/show-context-menu.html`
- `accessibility/select-option-click.html`
- `accessibility/table-with-empty-thead-causes-crash.html`
- `accessibility/image-link-inline-cont.html`
- `accessibility/table-with-aria-hidden-ancestor-toggle.html`
- `accessibility/title-ui-element-correctness.html`
- `accessibility/long-text.html`
- `accessibility/table-detection-display-flex.html`
- `accessibility/name-calc-img.html`
- `accessibility/aria-owns-crash.html`
- `accessibility/anonymous-render-block-in-continuation-causes-crash.html`
- `accessibility/aria-controls-with-tabs.html`
- `accessibility/aria-activedescendant.html`
- `accessibility/table-row-with-aria-role.html`
- `accessibility/aria-owns-modal-dialog-pruning.html`
- `accessibility/scroll-marker-pseudo-element-reparent-crash.html`
- `accessibility/name-calc-control-in-label.html`
- `accessibility/accessibility-hit-test-crash.html`
- `accessibility/scroll-window-horiz-sends-notification.html`
- `accessibility/input-type-text-caret-position.html`
- `accessibility/table-with-aria-role.html`
- `accessibility/bounds-calc.html`
- `accessibility/input-type-text-selection.html`
- `accessibility/contenteditable-selection.html`
- `accessibility/image-map-usemap-removed-crash.html`
- `accessibility/display-table-cell-causes-crash.html`
- `accessibility/table-detection.html`
- `accessibility/aria-orientation.html`
- `accessibility/presentational-leaf.html`
- `accessibility/accname-recursive-combobox.html`
- `accessibility/appearance-affects-role.html`
- `accessibility/block-in-inline.html`
- `accessibility/menu-list-popup-reuses-objects.html`
- `accessibility/aria-presentational-role.html`
- `accessibility/element-role-mapping-normal.html`
- `accessibility/selection-change-notification-contenteditable.html`
- `accessibility/noscript-name-contribution.html`
- `accessibility/name-calc-ariaLabelledByElements.html`
- `accessibility/inline-text-change-style.html`
- `accessibility/aria-checkbox-checked-mixed.html`
- `accessibility/continuation2.html`
- `accessibility/presentational-elements-with-focus.html`
- `accessibility/computed-name.html`
- `accessibility/selection-affinity.html`
- `accessibility/move-before-list-marker-crash.html`
- `accessibility/contenteditable-notifications.html`
- `accessibility/ariaActiveDescendantElement.html`
- `accessibility/container-node-delete-causes-crash.html`
- `accessibility/table-header-column-row.html`
- `accessibility/table-notbody.html`
- `accessibility/document-element-display-none-crash.html`
- `accessibility/name-calc-aria-label.html`
- `accessibility/table-cells.html`
- `accessibility/input-type-range-aria-value.html`
- `accessibility/named-section-or-region.html`
- `accessibility/menu-item-crash.html`
- `accessibility/content-visibility-auto-grid-nested-size-container.html`
- `accessibility/canvas-accessibilitynodeobject.html`
- `accessibility/image-map-update-parent-crash.html`
- `accessibility/link-inside-label.html`
- `accessibility/aria-combo-box-with-delay.html`
- `accessibility/disabled-controls.html`
- `accessibility/font-changed.html`
- `accessibility/multiple-text-nodes.html`
- `accessibility/name-calc-inputs.html`
- `accessibility/children-changed-in-canvas.html`
- `accessibility/element-internals-role.html`
- `accessibility/ariaControlsElements-elementInternals-with-tabs.html`
- `accessibility/nested-layout-crash.html`
- `accessibility/aria-grid-readonly-propagation.html`
- `accessibility/meter-value.html`
- `accessibility/disabled-not-selectable.html`
- `accessibility/image-map-usemap-changed-002.html`
- `accessibility/table-remove-cell-crash.html`
- `accessibility/animation-policy.html`
- `accessibility/image-loaded-crash.html`
- `accessibility/not-ignore-landmark-roles.html`
- `accessibility/no-crash-modifying-dom-in-notification-callback.html`
- `accessibility/aria-owns-focus-inside-aria-hidden.html`
- `accessibility/editable-anonymous-block.html`
- `accessibility/main-element.html`
- `accessibility/option-removed-from-shadow-dom-crash.html`
- `accessibility/img-alt-tag-only-whitespace.html`
- `accessibility/name-calc-aria-labelledby.html`
- `accessibility/language-in-canvas.html`
- `accessibility/inline-text-word-boundary-causes-crash.html`
- `accessibility/svg-g-not-ignored.html`
- `accessibility/legend.html`
- `accessibility/image-map-usemap-changed-001.html`
- `accessibility/textarea-selection.html`
- `accessibility/description-calc-native-markup-input-buttons.html`
- `accessibility/animation-policy-background-image.html`
- `accessibility/image-map1.html`
- `accessibility/insert-selected-option-into-select-causes-crash.html`
- `accessibility/calling-accessibility-methods-with-pending-layout-causes-crash.html`
- `accessibility/br-element-has-correct-title.html`
- `accessibility/non-native-image-crash.html`
- `accessibility/other-aria-attribute-change-sends-notification.html`
- `accessibility/aria-checkbox-sends-notification.html`
- `accessibility/clickable-with-handler-on-document-element.html`
- `accessibility/idref-newlines.html`
- `accessibility/aria-checkbox-checked.html`
- `accessibility/table-cells-with-colspan.html`
- `accessibility/contenteditable-table-check-causes-crash.html`
- `accessibility/image-map-bounds.html`
- `accessibility/scroll-to-make-visible-nested-2.html`
- `accessibility/aria-hidden.html`
- `accessibility/aria-owns-sends-notification.html`
- `accessibility/native-select-activedescendant.html`
- `accessibility/option-aria-checked.html`
- `accessibility/table-with-th-role-gridcell-crash.html`
- `accessibility/image-map-usemap-removed-successive-images.html`
- `accessibility/form-role-updated-after-label-change.html`
- `accessibility/canvas-fallback-content-labels.html`
- `accessibility/content-changed-notification-causes-crash.html`
- `accessibility/default-language.html`
- `accessibility/table-with-hidden-head-section.html`
- `accessibility/description-calc-table-caption.html`
- `accessibility/list-with-selection.html`
- `accessibility/spelling-markers.html`
- `accessibility/name-calc-aria-hidden.html`
- `accessibility/image-map-aria-owns-001.html`
- `accessibility/spinbutton-value.html`
- `accessibility/img-aria-button-alt-tag.html`
- `accessibility/scroll-to-make-visible-div-overflow.html`
- `accessibility/interest-for.html`
- `accessibility/display-none-change.html`
- `accessibility/dl-role.html`
- `accessibility/input-type-range-value-change-event.html`
- `accessibility/language-meta-tag-dynamically-changing.html`
- `accessibility/aria-owns-dynamic-changes.html`
- `accessibility/aria-owns-ignores-leafs.html`
- `accessibility/table-nofirstbody.html`
- `accessibility/adjacent-continuations-cause-assertion-failure.html`
- `accessibility/contenteditable-selection-with-ignored-nodes.html`
- `accessibility/media-controls.html`
- `accessibility/whitespace-in-name-calc.html`
- `accessibility/aria-roles.html`
- `accessibility/name-calc-button-inside-option.html`
- `accessibility/menu-list-sends-change-notification.html`
- `accessibility/textarea-caret-position.html`
- `accessibility/inline-text-input.html`
- `accessibility/name-calc-svg.html`
- `accessibility/aria-option-role.html`
- `accessibility/add-to-menu-list-crashes.html`
- `accessibility/selection-change-notification-aria-textbox.html`
- `accessibility/input-date-time-default-action.html`
- `accessibility/link-inside-button-accessible-text.html`
- `accessibility/aria-treeitem-checkable.html`
- `accessibility/adopt-node-causes-crash.html`
- `accessibility/scroll-window-sends-notification.html`
- `accessibility/inline-continuations.html`
- `accessibility/presentation-owned-elements.html`
- `accessibility/platform-name.html`
- `accessibility/clickable.html`
- `accessibility/aria-owns.html`
- `accessibility/nochildren-elements.html`
- `accessibility/crash-on-accessing-properties-at-initial-state.html`
- `accessibility/table-column-track-merging.html`
- `accessibility/native-slider-synthesized-events-on-action.html`
- `accessibility/slider-crash.html`
- `accessibility/aria-labelledby-elements-reflection.html`
- `accessibility/aria-owns-parentless-ancestor-cycle.html`
- `accessibility/aria1.1-combo-box.html`
- `accessibility/name-calc-native-markup-input-buttons.html`
- `accessibility/selection-change-notification-textarea.html`
- `accessibility/table-caption.html`
- `accessibility/is-ignored-change-sends-notification.html`
- `accessibility/canvas-fallback-content-2.html`
- `accessibility/table-with-presentation-role.html`
- `accessibility/aria-scrollbar-role.html`
- `accessibility/img-srcset-1x.html`
- `accessibility/aria-owns-deferred-parent-restoration.html`
- `accessibility/anchor-linked-anonymous-block-crash.html`
- `accessibility/accessibility-beforematch-marker-crash.html`
- `accessibility/selection-change-notification-input.html`
- `accessibility/text-changes-with-relations.html`
- `accessibility/input-aria-required.html`
- `accessibility/image-map-aria-owns-002.html`
- `accessibility/aria-row-name.html`
- `accessibility/label-element-press.html`
- `accessibility/selection-change-notification-on-selection-removed.html`
- `accessibility/aria-controls.html`
- `accessibility/crash-adopt-node-from-new-document.html`
- `accessibility/aria-setsize-posinset.html`
- `accessibility/table-row-role-crash.html`
- `accessibility/input-type-password-value-and-selection.html`
- `accessibility/inline-text-box-next-on-line.html`
- `accessibility/ariaControlsElements.html`
- `accessibility/input-image-alt.html`
- `accessibility/aria-combo-box.html`
- `accessibility/dimensions-include-descendants.html`
- `accessibility/table-one-cell.html`
- `accessibility/image-loaded-events.html`
- `accessibility/input-file-causes-crash.html`
- `accessibility/aria-label.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1c.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1b.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-005.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-scroll-to-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-007.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1a.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-fragment-navigation.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1g.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1e.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1d.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-001.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-004.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-infinite-loop.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-and-details.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1f.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-2.svg`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-ua-stylesheet.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-details-element-fragment.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-add-summary.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/modified-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/closed-details-layout-apis.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggleEvent.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-findstring-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-ax-slot-recalc-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-window-find-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source-commandfor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-cq-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-name-exclusivity-fragment-insertion.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-content-user-modify.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-keyboard-activation.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute-dynamic-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-summary-change-after-rendering.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-top-layer-elements-in-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details.html`
- `external/wpt/html/semantics/popovers/popover-not-keyboard-focusable.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-opening-event.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus-navigation.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree.html`
- `external/wpt/html/semantics/popovers/popover-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-removal-hides.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandforelement`
- `external/wpt/html/semantics/popovers/label-in-invoker.html`
- `external/wpt/html/semantics/popovers/popover-focus-tabindex.html`
- `external/wpt/html/semantics/popovers/popover-synthetic-keydown.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-combinations.html`
- `external/wpt/html/semantics/popovers/popover-focus-overflow-visible.html`
- `external/wpt/html/semantics/popovers/popover-progress-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-focus-blur-crash.html`
- `external/wpt/html/semantics/popovers/popover-open-in-beforetoggle.html`
- `external/wpt/html/semantics/popovers/popover-target-element-disabled.html`
- `external/wpt/html/semantics/popovers/popover-hidden-display.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-button.html`
- `external/wpt/html/semantics/popovers/popover-overlay.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-inside-popover.html`
- `external/wpt/html/semantics/popovers/popover-toggle-event-reentrancy.html`
- `external/wpt/html/semantics/popovers/popover-removal-2.html`
- `external/wpt/html/semantics/popovers/invoker-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-manual-hide-does-not-close-auto.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.html`
- `external/wpt/html/semantics/popovers/popovertarget-reflection.html`
- `external/wpt/html/semantics/popovers/popover-minimum-role.html`
- `external/wpt/html/semantics/popovers/popover-remove-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-alignment-001.html`
- `external/wpt/html/semantics/popovers/popover-hidden-appearance.html`
- `external/wpt/html/semantics/popovers/popover-open-display.html`
- `external/wpt/html/semantics/popovers/popover-active-document.html`
- `external/wpt/html/semantics/popovers/hide-other-popover-side-effects.html`
- `external/wpt/html/semantics/popovers/input-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-and-svg.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nested-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-slotted.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-interactions.html`
- `external/wpt/html/semantics/popovers/popover-document-open.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-disabled-button.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display-2.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?popovertargetelement`
- `external/wpt/html/semantics/popovers/popover-dialog-appearance.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute.html`
- `external/wpt/html/semantics/popovers/popover-focus-inert-invoker.html`
- `external/wpt/html/semantics/popovers/popover-manual-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-stacking.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree-nested.html`
- `external/wpt/html/semantics/popovers/popover-img-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-hint-loseinterest-show-child.html`
- `external/wpt/html/semantics/popovers/popover-self-invoke.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-touch-scroll.html`
- `external/wpt/html/semantics/popovers/popover-invoker-reset.html`
- `external/wpt/html/semantics/popovers/button-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute-hint.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nesting.tentative.html`
- `external/wpt/html/semantics/popovers/popovertarget-disabled-fieldset.html`
- `external/wpt/html/semantics/popovers/popover-move-documents-during-hide.html`
- `external/wpt/html/semantics/popovers/popover-hint-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-form-control.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-text.html`
- `external/wpt/html/semantics/popovers/popover-contain-paint-dynamic-z-order.html`
- `external/wpt/html/semantics/popovers/popover-toggle-source.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-anchor.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-slot.html`
- `external/wpt/html/semantics/popovers/popover-move-documents.html`
- `external/wpt/html/semantics/popovers/popover-focus-across-slot.html`
- `external/wpt/html/semantics/popovers/popover-anchor-transition.tentative.tentative.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-with-children.tentative.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-hints.html`
- `external/wpt/html/semantics/popovers/popover-focus-harness.html`
- `external/wpt/html/semantics/popovers/popover-backdrop-appearance.html`
- `external/wpt/html/semantics/popovers/popover-source-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-scroll-within.html`
- `external/wpt/html/semantics/popovers/popover-nested-in-button.html`
- `external/wpt/html/semantics/popovers/popover-close-request.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandfor`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-during-focusing-steps.html`
- `external/wpt/html/semantics/popovers/popover-slotted-host-removal-crash.html`
- `external/wpt/html/semantics/popovers/popover-iframe-backdrop.html`
- `external/wpt/html/semantics/popovers/togglePopover.html`
- `external/wpt/html/semantics/popovers/popover-checkbox-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus.html`
- `external/wpt/html/semantics/popovers/imperative-invokers.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test3`
- `external/wpt/html/semantics/popovers/popover-removal.html`
- `external/wpt/html/semantics/popovers/popover-anchor-display-none.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-3.html`
- `external/wpt/html/semantics/popovers/popover-hint-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-appearance.html`
- `external/wpt/html/semantics/popovers/popover-auto-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-previous-crash.html`
- `external/wpt/html/semantics/popovers/light-dismiss-remove-target.html`
- `external/wpt/html/semantics/popovers/popover-alignment-002.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-on-scroll.html`
- `external/wpt/html/semantics/popovers/popover-inside-display-none.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?imperative`
- `external/wpt/html/semantics/popovers/popover-focus.html`
- `external/wpt/html/semantics/popovers/popover-show-after-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-change-type.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command.html`
- `external/wpt/html/semantics/popovers/popover-undefined-remove-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-hint.html`
- `external/wpt/html/semantics/popovers/popover-hover-active-ancestors.html`
- `external/wpt/html/semantics/popovers/popover-stacking-context.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-contextmenu.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss.html`
- `external/wpt/html/semantics/popovers/popover-dialog-hide-events.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test1`
- `external/wpt/html/semantics/popovers/popover-focus-inside-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-removes-dialog.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test2`
- `external/wpt/html/semantics/popovers/popover-hint-hierarchy.html`
- `external/wpt/html/semantics/popovers/popover-types.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.tentative.html`
- `external/wpt/html/semantics/popovers/popover-events.html`
- `external/wpt/html/semantics/popovers/popover-attribute-all-elements.html`
- `external/wpt/html/semantics/popovers/popover-anchor-multicol-display.html`
- `external/wpt/html/semantics/popovers/popover-types-with-hints.html`
- `external/wpt/html/semantics/popovers/popover-focus-4.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-change-type-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command-edge-cases.html`
- `external/wpt/html/semantics/popovers/chrome-392042073-crash.html`
- `external/wpt/html/semantics/popovers/popover-root-crash.html`
- `external/wpt/html/semantics/popovers/popover-textarea-backdrop.html`
- `external/wpt/html/semantics/popovers/toggleevent-interface.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-adopt-during-beforetoggle-crash.html`
- `external/wpt/html/semantics/popovers/popover-attribute-basic.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch-content-attribute.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-close-target-non-dialog-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/toggleevent-source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-dispatch-shadow.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/generic-eventtarget-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/fullscreen-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/commandfor-shadow-host.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-invalid-behavior.tentative.html`
- `external/wpt/css/selectors/open-pseudo.html`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- Independent review of the engine code, 2026-12-25: ok.
- Checked opening, closing, groups, commands, focus return and find-in-page reveal for script that could run at an unsafe time or leave stale state.
- Changes made while nodes are inserted only remove an attribute and queue a task, so no script runs there.
- After each event the code checks again that the element is still openable and still in the expected state.
- No security problem was found.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
