# Openable attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 126/126 proposal tests; web_tests: All 7 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/openable-attribute`.

Ran 2026-12-27 00:39 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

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
- `wpt_internal/openable-attribute/events.html`
- `wpt_internal/openable-attribute/commands.html`
- `wpt_internal/openable-attribute/rendering.html`
- `wpt_internal/openable-attribute/idl.html`
- `wpt_internal/openable-attribute/revealing.html`
- `wpt_internal/openable-attribute/groups.html`
- `wpt_internal/openable-attribute/focus.html`

</details>

## Memory safety

**Passed**: 612 tests ran as expected, 2 didn't: 2 of them also fail without the feature.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again.

Ran 2026-12-27 00:39 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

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
- `accessibility/customizable-select-option-element-removed-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: FAIL CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [4128:47672:1226/160431.742:FATAL:third_party\blink\renderer\modules\accessibility\ax_relation_cache.cc:465] DCHECK failed: false. Unowned child should have natural parent:
  STDERR: * Child: &quot;GenericContainer&quot; axid#24 &lt;slot&gt; inUserAgentShadowRoot:&lt;option#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=2 missingLayout inLabelOrDesc
  STDERR: * Actual parent: &quot;MenuListOption&quot; axid#25 &lt;option#opt&gt; focusable hasShadowRoot inMenuList isHiddenViaCSS #children=1 hasDirtyDescendants missingLayout inLabelOrDesc
  STDERR: * Natural ax parent: &lt;AXObject nullptr&gt;
  STDERR: * Natural dom parent: null #0
  STDERR: * Owners to update:
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6753297ca+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff67534e96b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff67555c093+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff67555bb86+36] (D:\src\chromium\src\base\logging.cc:678)</pre>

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
  STDERR: [10376:15040:1226/160507.512:FATAL:third_party\blink\renderer\modules\accessibility\ax_relation_cache.cc:465] DCHECK failed: false. Unowned child should have natural parent:
  STDERR: * Child: &quot;GenericContainer&quot; axid#3631 &lt;slot&gt; childCachedValuesNeedUpdate inUserAgentShadowRoot:&lt;option#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 missingLayout
  STDERR: * Actual parent: &quot;MenuListOption&quot; axid#3632 &lt;option#opt&gt; focusable hasShadowRoot inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 hasDirtyDescendants missingLayout
  STDERR: * Natural ax parent: &lt;AXObject nullptr&gt;
  STDERR: * Natural dom parent: null #0
  STDERR: * Owners to update:
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6753297ca+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff67534e96b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff67555c093+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff67555bb86+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6755bceec+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6755bbd78+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::AXRelationCache::IsAriaOwned [0x7ff68155dfe4+10b4]</pre>

  </details>
- `accessibility/show-context-menu-shadowdom.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT CRASH PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] can use accessibility to show context menu on element that&#39;s obscured behind another
    Cannot read properties of undefined (reading &#39;role&#39;)
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/scroll-containers.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT CRASH PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Test scroll container APIs.
    assert_true: expected true got undefined
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/customizable-select-option-hidden-text-replaced-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [4252:38520:1226/160726.856:FATAL:third_party\blink\renderer\modules\accessibility\ax_object_cache_impl.cc:4706] DCHECK failed: !ax_object-&gt;IsMissingParent(). Tree update: kChildrenChanged on &quot;GenericContainer&quot; axid#6252 &lt;slot&gt; needsToUpdateCachedValues inUserAgentShadowRoot:&lt;option.dirty#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 isMissingParent missingLayout inLabelOrDesc
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6753297ca+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff67534e96b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff67555c093+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff67555bb86+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6755bceec+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6755bbd78+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::AXObjectCacheImpl::FireTreeUpdatedEventForAXID [0x7ff681477de6+df6]
  STDERR: 	content_shell!blink::AXObjectCacheImpl::ProcessCleanLayoutCallbacks [0x7ff6814603b4+7c4]
  STDERR: 	content_shell!blink::AXObjectCacheImpl::CommitAXUpdates [0x7ff681459a3d+e1d]</pre>

  </details>
- `accessibility/aria-combo-box-with-delay-add.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT CRASH PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] An option with an activedescendant pointing to it is selected.
    assert_true: State1 should be focusable. expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/slot-poison.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02111C18 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-video-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT PASS.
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

- `wpt_internal/openable-attribute/events.html`
- `wpt_internal/openable-attribute/revealing.html`
- `wpt_internal/openable-attribute/commands.html`
- `wpt_internal/openable-attribute/rendering.html`
- `wpt_internal/openable-attribute/idl.html`
- `wpt_internal/openable-attribute/groups.html`
- `wpt_internal/openable-attribute/focus.html`
- `accessibility/table-destroyed-crash.html`
- `accessibility/aria-hidden-children-not-in-text-from-content.html`
- `accessibility/name-calc-img.html`
- `accessibility/table-with-aria-role.html`
- `accessibility/table-row-with-aria-role.html`
- `accessibility/aria-owns-modal-dialog-image-map.html`
- `accessibility/scroll-to-global-point-main-window.html`
- `accessibility/css-generated-content.html`
- `accessibility/aria-combo-box-with-delay.html`
- `accessibility/aria-fallback-roles.html`
- `accessibility/input-type-text-selection.html`
- `accessibility/selection-change-notification-on-selection-removed.html`
- `accessibility/canvas-fallback-content-2.html`
- `accessibility/image-map-bounds.html`
- `accessibility/table-with-th-role-gridcell-crash.html`
- `accessibility/continuation2.html`
- `accessibility/legend.html`
- `accessibility/display-none-change.html`
- `accessibility/svg-g-not-ignored.html`
- `accessibility/aria-multiselect-state.html`
- `accessibility/is-ignored-change-sends-notification.html`
- `accessibility/ariaControlsElements.html`
- `accessibility/default-language.html`
- `accessibility/aria-hidden-updates-alldescendants.html`
- `accessibility/aria-checkbox-checked-mixed.html`
- `accessibility/aria-disabled.html`
- `accessibility/focusable-div.html`
- `accessibility/aria-owns-deferred-parent-restoration.html`
- `accessibility/input-type-password-value-and-selection.html`
- `accessibility/table-with-rules.html`
- `accessibility/img-srcset-1x.html`
- `accessibility/chromium-only-roles.html`
- `accessibility/inline-text-changes.html`
- `accessibility/aria-option-role.html`
- `accessibility/image-map2.html`
- `accessibility/table-headers.html`
- `accessibility/hang-in-isignored.html`
- `accessibility/image-map-inserted-or-removed-002.html`
- `accessibility/first-letter-text-transform.html`
- `accessibility/no-crash-modifying-dom-in-notification-callback.html`
- `accessibility/inline-text-box-next-on-line.html`
- `accessibility/input-mixed.html`
- `accessibility/table-remove-cell-crash.html`
- `accessibility/listbox-enabled-states.html`
- `accessibility/font-size-with-zoom-enabled.html`
- `accessibility/animation-policy-background-image.html`
- `accessibility/svg-table-role-change-detach-crash.html`
- `accessibility/table-cells.html`
- `accessibility/aria-treeitem-checkable.html`
- `accessibility/crash-on-accessing-properties-at-initial-state.html`
- `accessibility/dimensions-include-descendants.html`
- `accessibility/spelling-markers.html`
- `accessibility/name-calc-summary.html`
- `accessibility/aria-tables.html`
- `accessibility/selection-affinity.html`
- `accessibility/aria-hidden-update.html`
- `accessibility/image-map-usemap-removed-crash.html`
- `accessibility/main-element.html`
- `accessibility/description-calc-native-markup-input-buttons.html`
- `accessibility/image-link.html`
- `accessibility/scroll-to-global-point-nested.html`
- `accessibility/title-ui-element-correctness.html`
- `accessibility/hidden-document-lang-change-on-removed-form-crash.html`
- `accessibility/table-detection-display-flex.html`
- `accessibility/input-type-range-aria-value.html`
- `accessibility/aria-owns-sends-notification.html`
- `accessibility/image-map-identifier-changed-002.html`
- `accessibility/multiple-text-nodes.html`
- `accessibility/image-map-update-parent-crash.html`
- `accessibility/continuation4.html`
- `accessibility/contenteditable-selection.html`
- `accessibility/contenteditable-selection-with-ignored-nodes.html`
- `accessibility/non-native-image-crash.html`
- `accessibility/input-aria-required.html`
- `accessibility/name-calc-figure.html`
- `accessibility/img-srcset-2x.html`
- `accessibility/change-to-whitespace.html`
- `accessibility/heading-level.html`
- `accessibility/aria-checkbox-checked.html`
- `accessibility/textarea-caret-position.html`
- `accessibility/ariaControlsElements-with-tabs.html`
- `accessibility/ariaControlsElements-elementInternals-with-tabs.html`
- `accessibility/selection-change-notification-statictext.html`
- `accessibility/not-ignore-landmark-roles.html`
- `accessibility/image-loaded-crash.html`
- `accessibility/is-richly-editable.html`
- `accessibility/language-in-canvas.html`
- `accessibility/aria-labelledby-overrides-aria-label.html`
- `accessibility/image-map-with-indirect-area-crash.html`
- `accessibility/aria-role-menu-with-shadow-root-parent-crashes.html`
- `accessibility/aria-controls.html`
- `accessibility/name-calc-button-inside-option.html`
- `accessibility/image-map-usemap-changed-001.html`
- `accessibility/name-calc-visibility.html`
- `accessibility/crash-determining-aria-role-when-label-present.html`
- `accessibility/listbox-focus.html`
- `accessibility/css-first-letter-children.html`
- `accessibility/menu-list-selection-changed.html`
- `accessibility/name-calc-native-markup-buttons.html`
- `accessibility/clickable.html`
- `accessibility/accessibility-beforematch-marker-crash.html`
- `accessibility/non-data-table-cell-title-ui-element.html`
- `accessibility/canvas-description-and-role.html`
- `accessibility/parent-element-of-detached-object-crash.html`
- `accessibility/table-column-track-merging.html`
- `accessibility/name-calc-aria-labelledby.html`
- `accessibility/crash-with-noelement-selectbox.html`
- `accessibility/anonymous-render-block-in-continuation-causes-crash.html`
- `accessibility/reach-and-scroll-overflow-div-without-mouse.html`
- `accessibility/description-calc-ariaDescribedByElements.html`
- `accessibility/option-removed-from-shadow-dom-crash.html`
- `accessibility/aria-describedby-on-input.html`
- `accessibility/press-works-on-control-types-pointer-events.html`
- `accessibility/clickable-with-handler-on-document-element.html`
- `accessibility/image-inside-link.html`
- `accessibility/display-contents.html`
- `accessibility/children-changed-in-canvas.html`
- `accessibility/aria-readonly.html`
- `accessibility/platform-name.html`
- `accessibility/name-calc-native-markup-input-buttons.html`
- `accessibility/aria-orientation.html`
- `accessibility/input-type-text-caret-position.html`
- `accessibility/parent-is-included-in-tree.html`
- `accessibility/table-dynamic-properties.html`
- `accessibility/duplicate-child-nodes.html`
- `accessibility/scroll-window-sends-notification.html`
- `accessibility/name-calc-aria-label.html`
- `accessibility/animated-image-loaded-events.html`
- `accessibility/svg-is-part-of-same-line.html`
- `accessibility/textbox-role-on-contenteditable-crash.html`
- `accessibility/long-text.html`
- `accessibility/continuation.html`
- `accessibility/scroll-to-make-visible-main-window.html`
- `accessibility/aria-row-name.html`
- `accessibility/editable-anonymous-block.html`
- `accessibility/show-context-menu.html`
- `accessibility/adjacent-continuations-cause-assertion-failure.html`
- `accessibility/removed-anonymous-block-child-causes-crash.html`
- `accessibility/inline-text-bidi-bounds-for-range.html`
- `accessibility/anchor-linked-anonymous-block-crash.html`
- `accessibility/first-letter-text-transform-causes-crash.html`
- `accessibility/element-internals-role.html`
- `accessibility/aria-flowto.html`
- `accessibility/table-cell-spans.html`
- `accessibility/table-with-grid-roles.html`
- `accessibility/get-selection-images.html`
- `accessibility/label-for-control-hittest.html`
- `accessibility/in-page-link-target.html`
- `accessibility/display-inline-block-crash.html`
- `accessibility/show-context-menu-crash.html`
- `accessibility/aria-slider-increment-decrement.html`
- `accessibility/menu-list-open.html`
- `accessibility/contenteditable-hidden-div.html`
- `accessibility/aria-hidden-with-elements.html`
- `accessibility/image-map-aria-owns-001.html`
- `accessibility/aria-label.html`
- `accessibility/calling-accessibility-methods-with-pending-layout-causes-crash.html`
- `accessibility/input-file-causes-crash.html`
- `accessibility/img-aria-button-alt-tag.html`
- `accessibility/aria-meter-value.html`
- `accessibility/menu-item-crash.html`
- `accessibility/aria-owns-presentational-node-edge-cases.html`
- `accessibility/media-controls.html`
- `accessibility/name-calc-group-inside-treeitem.html`
- `accessibility/scroll-to-make-visible-with-subfocus.html`
- `accessibility/aria-roles.html`
- `accessibility/click-event.html`
- `accessibility/img-fallsback-to-title.html`
- `accessibility/aria-controls-with-tabs.html`
- `accessibility/native-slider-synthesized-events-on-action.html`
- `accessibility/element-role-mapping-focusable.html`
- `accessibility/selection-change-notification-input.html`
- `accessibility/aria1.1-combo-box-with-delay.html`
- `accessibility/table-with-hidden-head-section.html`
- `accessibility/disabled-controls.html`
- `accessibility/corresponding-control-deleted-crash.html`
- `accessibility/dl-role.html`
- `accessibility/aria-activedescendant.html`
- `accessibility/name-calc-recursive.html`
- `accessibility/select-option-click.html`
- `accessibility/image-map1.html`
- `accessibility/aria-none-role.html`
- `accessibility/scroll-window-horiz-sends-notification.html`
- `accessibility/insert-adjacent-html-causes-crash.xhtml`
- `accessibility/insert-selected-option-into-select-causes-crash.html`
- `accessibility/table-with-presentation-role.html`
- `accessibility/element-internals-aria.html`
- `accessibility/presentation-owned-elements.html`
- `accessibility/description-calc-summary.html`
- `accessibility/editable-root.html`
- `accessibility/image-map-usemap-removed-successive-images.html`
- `accessibility/draw-focus-if-needed.html`
- `accessibility/color-well.html`
- `accessibility/adopt-node-causes-crash.html`
- `accessibility/image-map-usemap-changed-002.html`
- `accessibility/aria-labelledby-stay-within.html`
- `accessibility/computed-role.html`
- `accessibility/aria-owns.html`
- `accessibility/container-node-delete-causes-crash.html`
- `accessibility/aria-owns-radio-button-group-removal.html`
- `accessibility/presentational-leaf.html`
- `accessibility/language-attribute-and-meta-tag.html`
- `accessibility/clickable-with-handler-on-document.html`
- `accessibility/aria-toggle-button-with-title.html`
- `accessibility/aria-labelledby-overrides-aria-labeledby.html`
- `accessibility/name-calc-inputs.html`
- `accessibility/clickable-with-handler-on-body.html`
- `accessibility/link-inside-label.html`
- `accessibility/native-select-activedescendant.html`
- `accessibility/listitem-presentation-inherited.html`
- `accessibility/aria-labelledby-on-input.html`
- `accessibility/table-cell-for-column-and-row-crash.html`
- `accessibility/set-selection-whitespace.html`
- `accessibility/button-title-uses-inner-img-alt.html`
- `accessibility/inline-text-textarea.html`
- `accessibility/set-selection-images.html`
- `accessibility/role-change.html`
- `accessibility/selection-change-notification-aria-textbox.html`
- `accessibility/computed-text-with-height-0.html`
- `accessibility/updating-attribute-in-table-causes-crash.html`
- `accessibility/aria-owns-modal-dialog-pruning.html`
- `accessibility/inline-text-input.html`
- `accessibility/language-meta-tag-dynamically-changing.html`
- `accessibility/selection-dom-events.html`
- `accessibility/other-aria-attribute-change-sends-notification.html`
- `accessibility/ariaActiveDescendantElement.html`
- `accessibility/aria-modal.html`
- `accessibility/removed-continuation-element-causes-crash.html`
- `accessibility/form-role-updated-after-label-change.html`
- `accessibility/details-summary-crash.html`
- `accessibility/link-inside-button-accessible-text.html`
- `accessibility/ellipsis-text.html`
- `accessibility/element-role-mapping-normal.html`
- `accessibility/scroll-to-make-visible-nested-2.html`
- `accessibility/accname-empty-textbox-with-placeholder.html`
- `accessibility/aria-scrollbar-role.html`
- `accessibility/table-modification-crash.html`
- `accessibility/nested-layout-crash.html`
- `accessibility/image-map-inserted-or-removed-001.html`
- `accessibility/menu-list-popup-reuses-objects.html`
- `accessibility/radio-button-title-label.html`
- `accessibility/option-aria-checked.html`
- `accessibility/div-within-anchors-causes-crash.html`
- `accessibility/role-attribute.html`
- `accessibility/aria-hidden-hides-all-elements.html`
- `accessibility/aria-grid-readonly-propagation.html`
- `accessibility/aria1.1-combo-box.html`
- `accessibility/accname-recursive-combobox.html`
- `accessibility/aria-checkbox-sends-notification.html`
- `accessibility/image-link-inline-cont.html`
- `accessibility/table-notbody.html`
- `accessibility/shadow-dom-detached-crash.html`
- `accessibility/description-calc-table-caption.html`
- `accessibility/createAttributeNS06-crash.html`
- `accessibility/idref-newlines.html`
- `accessibility/image-map-inserted-or-removed-004.html`
- `accessibility/crash-adopt-node-from-new-document.html`
- `accessibility/selection-follows-focus.html`
- `accessibility/image-map-identifier-changed-001.html`
- `accessibility/table-header-column-row.html`
- `accessibility/description-calc-aria-describedby.html`
- `accessibility/canvas-accessibilitynodeobject.html`
- `accessibility/appearance-affects-role.html`
- `accessibility/aria-slider-value.html`
- `accessibility/inline-text-change-style.html`
- `accessibility/name-calc-presentational.html`
- `accessibility/whitespace-in-name-calc.html`
- `accessibility/reparent-crash.html`
- `accessibility/img-alt-tag-only-whitespace.html`
- `accessibility/name-calc-svg.html`
- `accessibility/noscript-name-contribution.html`
- `accessibility/label-element-press.html`
- `accessibility/set-selection-child-offset.html`
- `accessibility/selection-change-notification-contenteditable.html`
- `accessibility/table-row-role-crash.html`
- `accessibility/inline-text-bounds-for-range-br.html`
- `accessibility/image-map-inserted-or-removed-003.html`
- `accessibility/scroll-marker-pseudo-element-reparent-crash.html`
- `accessibility/aria-owns-crash.html`
- `accessibility/aria-activedescendant-events.html`
- `accessibility/scroll-to-make-visible-div-overflow.html`
- `accessibility/aria-owns-finalizing-tree-dirty-relation-cache.html`
- `accessibility/list-with-selection.html`
- `accessibility/multiselect-list-reports-active-option.html`
- `accessibility/disabled-not-selectable.html`
- `accessibility/contenteditable-notifications.html`
- `accessibility/aria-labelledby-overrides-label.html`
- `accessibility/table-with-empty-thead-causes-crash.html`
- `accessibility/svg-image.html`
- `accessibility/accessibility-object-detached.html`
- `accessibility/canvas-fallback-content.html`
- `accessibility/aria-owns-grid.html`
- `accessibility/readonly.html`
- `accessibility/input-date-time-default-action.html`
- `accessibility/name-calc-aria-hidden.html`
- `accessibility/bounds-calc.html`
- `accessibility/content-changed-notification-causes-crash.html`
- `accessibility/slider-crash.html`
- `accessibility/description-calc-inputs.html`
- `accessibility/set-selection-link.html`
- `accessibility/image-map-name-changed-crash.html`
- `accessibility/accessibility-hit-test-crash.html`
- `accessibility/menu-list-sends-change-notification.html`
- `accessibility/meter-value.html`
- `accessibility/dirty-descendants-ignored-ancestor-gap-crash.html`
- `accessibility/table-cells-with-colspan.html`
- `accessibility/aria-owns-focus-inside-aria-hidden.html`
- `accessibility/nochildren-elements.html`
- `accessibility/inline-continuations.html`
- `accessibility/sparse-attributes.html`
- `accessibility/block-in-inline.html`
- `accessibility/canvas-fallback-content-labels.html`
- `accessibility/aria-setsize-posinset.html`
- `accessibility/button-press-action.html`
- `accessibility/interest-for.html`
- `accessibility/disabled-controls-not-focusable.html`
- `accessibility/image-map-aria-owns-002.html`
- `accessibility/input-type-text-value-change-event.html`
- `accessibility/svg-path-crash.html`
- `accessibility/aria-list-and-listitem.html`
- `accessibility/add-to-menu-list-crashes.html`
- `accessibility/slider-keydown-crash.html`
- `accessibility/input-image-alt.html`
- `accessibility/computed-name.html`
- `accessibility/name-calc-ariaLabelledByElements.html`
- `accessibility/aria-labelledby-elements-reflection.html`
- `accessibility/input-type-range-value-change.html`
- `accessibility/role-hidden-element.html`
- `accessibility/named-section-or-region.html`
- `accessibility/table-nofirstbody.html`
- `accessibility/clickable-with-handler-on-window.html`
- `accessibility/aria-owns-ignores-leafs.html`
- `accessibility/contenteditable-table-check-causes-crash.html`
- `accessibility/text-change-notification.html`
- `accessibility/draw-element-image-figure.html`
- `accessibility/content-visibility-auto-grid-nested-size-container.html`
- `accessibility/inline-text-word-boundary-causes-crash.html`
- `accessibility/focusable-span.html`
- `accessibility/spinbutton-value.html`
- `accessibility/svg-g-ignored.html`
- `accessibility/color-changed.html`
- `accessibility/aria-combo-box.html`
- `accessibility/aria-tab-roles.html`
- `accessibility/text-CSS-generated-content-default-action.html`
- `accessibility/table-with-aria-hidden-ancestor-toggle.html`
- `accessibility/textarea-selection.html`
- `accessibility/aria-owns-dynamic-changes.html`
- `accessibility/press-works-on-control-types.html`
- `accessibility/presentational-elements-with-focus.html`
- `accessibility/image-map-title-causes-crash.html`
- `accessibility/svg-bounds.html`
- `accessibility/font-changed.html`
- `accessibility/draw-element-with-drawable-and-non-drawable.html`
- `accessibility/aria-presentational-role.html`
- `accessibility/name-calc-control-in-label.html`
- `accessibility/css-styles.html`
- `accessibility/aria-owns-hidden-owner.html`
- `accessibility/move-before-list-marker-crash.html`
- `accessibility/selection-change-notification-textarea.html`
- `accessibility/br-element-has-correct-title.html`
- `accessibility/aria-owns-parentless-ancestor-cycle.html`
- `accessibility/text-changes-with-relations.html`
- `accessibility/element-internals-aria-activedescendant.html`
- `accessibility/document-element-display-none-crash.html`
- `accessibility/secure-textfield-title-ui.html`
- `accessibility/table-one-cell.html`
- `accessibility/crashing-a-tag-in-map.html`
- `accessibility/aria-hidden.html`
- `accessibility/table-caption.html`
- `accessibility/image-loaded-events.html`
- `accessibility/animation-policy.html`
- `accessibility/aria-relations-should-ignore-hidden-targets.html`
- `accessibility/selection-states.html`
- `accessibility/aria-owns-dynamic-changes-2.html`
- `accessibility/contenteditable-caret-position.html`
- `accessibility/aria-used-on-image-maps.html`
- `accessibility/name-calc-aria-owns.html`
- `accessibility/table-detection.html`
- `accessibility/background-image-loaded-events.html`
- `accessibility/aria-owns-deferred-restore-cycle-check.html`
- `accessibility/img-map-text-change-crash.html`
- `accessibility/display-table-cell-causes-crash.html`
- `accessibility/scroll-to-make-visible-nested.html`
- `accessibility/inline-text-bounds-for-range.html`
- `accessibility/input-type-range-value-change-event.html`
- `accessibility/press-works-on-text-fields.html`
- `external/wpt/css/selectors/open-pseudo.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-004.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-007.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1a.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-ua-stylesheet.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1c.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-002.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-2.svg`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-fragment-navigation.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1g.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-infinite-loop.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1f.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-and-details.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1b.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-scroll-to-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1d.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-005.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1e.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-content-user-modify.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-findstring-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-cq-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-top-layer-elements-in-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-details-element-fragment.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-window-find-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/closed-details-layout-apis.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source-commandfor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-summary-change-after-rendering.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/modified-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-name-exclusivity-fragment-insertion.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-add-summary.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-keyboard-activation.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-ax-slot-recalc-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute-dynamic-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggleEvent.html`
- `external/wpt/html/semantics/popovers/popover-anchor-display-none.tentative.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nested-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-hint-loseinterest-show-child.html`
- `external/wpt/html/semantics/popovers/popovertarget-disabled-fieldset.html`
- `external/wpt/html/semantics/popovers/popover-nested-in-button.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?imperative`
- `external/wpt/html/semantics/popovers/popover-overlay.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-during-focusing-steps.html`
- `external/wpt/html/semantics/popovers/popover-hint-hierarchy.html`
- `external/wpt/html/semantics/popovers/popover-contain-paint-dynamic-z-order.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandforelement`
- `external/wpt/html/semantics/popovers/popover-invoker-reset.html`
- `external/wpt/html/semantics/popovers/popover-slotted-host-removal-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree.html`
- `external/wpt/html/semantics/popovers/toggleevent-interface.html`
- `external/wpt/html/semantics/popovers/popovertarget-reflection.html`
- `external/wpt/html/semantics/popovers/popover-alignment-001.html`
- `external/wpt/html/semantics/popovers/popover-move-documents-during-hide.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.tentative.html`
- `external/wpt/html/semantics/popovers/popover-document-open.html`
- `external/wpt/html/semantics/popovers/popover-and-svg.html`
- `external/wpt/html/semantics/popovers/popover-focus-tabindex.html`
- `external/wpt/html/semantics/popovers/popover-focus-blur-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-text.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-with-children.tentative.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command-edge-cases.html`
- `external/wpt/html/semantics/popovers/popover-focus-3.html`
- `external/wpt/html/semantics/popovers/popover-focus-harness.html`
- `external/wpt/html/semantics/popovers/light-dismiss-remove-target.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-removes-dialog.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-inside-popover.html`
- `external/wpt/html/semantics/popovers/chrome-392042073-crash.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.html`
- `external/wpt/html/semantics/popovers/popover-close-request.html`
- `external/wpt/html/semantics/popovers/popover-toggle-source.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-textarea-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-alignment-002.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?popovertargetelement`
- `external/wpt/html/semantics/popovers/popover-checkbox-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-manual-hide-does-not-close-auto.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus-navigation.html`
- `external/wpt/html/semantics/popovers/input-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-attribute-all-elements.html`
- `external/wpt/html/semantics/popovers/popover-toggle-event-reentrancy.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test2`
- `external/wpt/html/semantics/popovers/togglePopover.html`
- `external/wpt/html/semantics/popovers/popover-move-documents.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-combinations.html`
- `external/wpt/html/semantics/popovers/popover-events.html`
- `external/wpt/html/semantics/popovers/popover-stacking-context.html`
- `external/wpt/html/semantics/popovers/popover-dialog-appearance.html`
- `external/wpt/html/semantics/popovers/popover-hint-crash.html`
- `external/wpt/html/semantics/popovers/popover-source-crash.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-hints.html`
- `external/wpt/html/semantics/popovers/popover-hint-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-iframe-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-open-in-beforetoggle.html`
- `external/wpt/html/semantics/popovers/popover-anchor-transition.tentative.tentative.html`
- `external/wpt/html/semantics/popovers/popover-attribute-basic.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-on-scroll.html`
- `external/wpt/html/semantics/popovers/popover-removal-2.html`
- `external/wpt/html/semantics/popovers/popover-removal-hides.html`
- `external/wpt/html/semantics/popovers/popover-focus-across-slot.html`
- `external/wpt/html/semantics/popovers/popover-stacking.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus.html`
- `external/wpt/html/semantics/popovers/popover-remove-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command.html`
- `external/wpt/html/semantics/popovers/popover-self-invoke.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-anchor.tentative.html`
- `external/wpt/html/semantics/popovers/popover-types-with-hints.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandfor`
- `external/wpt/html/semantics/popovers/popover-focus-form-control.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-button.html`
- `external/wpt/html/semantics/popovers/imperative-invokers.html`
- `external/wpt/html/semantics/popovers/popover-undefined-remove-crash.html`
- `external/wpt/html/semantics/popovers/popover-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-hover-active-ancestors.html`
- `external/wpt/html/semantics/popovers/popover-appearance.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-opening-event.html`
- `external/wpt/html/semantics/popovers/popover-minimum-role.html`
- `external/wpt/html/semantics/popovers/popover-removal.html`
- `external/wpt/html/semantics/popovers/popover-auto-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/invoker-show-crash.html`
- `external/wpt/html/semantics/popovers/hide-other-popover-side-effects.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-disabled-button.html`
- `external/wpt/html/semantics/popovers/popover-open-display.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-slot.html`
- `external/wpt/html/semantics/popovers/popover-synthetic-keydown.html`
- `external/wpt/html/semantics/popovers/popover-target-element-disabled.html`
- `external/wpt/html/semantics/popovers/popover-show-after-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nesting.tentative.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-touch-scroll.html`
- `external/wpt/html/semantics/popovers/popover-focus-overflow-visible.html`
- `external/wpt/html/semantics/popovers/popover-manual-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-hint.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-adopt-during-beforetoggle-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-scroll-within.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-contextmenu.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test3`
- `external/wpt/html/semantics/popovers/popover-light-dismiss.html`
- `external/wpt/html/semantics/popovers/popover-img-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display-2.html`
- `external/wpt/html/semantics/popovers/label-in-invoker.html`
- `external/wpt/html/semantics/popovers/popover-inside-display-none.html`
- `external/wpt/html/semantics/popovers/popover-progress-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-backdrop-appearance.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-interactions.html`
- `external/wpt/html/semantics/popovers/popover-types.html`
- `external/wpt/html/semantics/popovers/popover-dialog-hide-events.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test1`
- `external/wpt/html/semantics/popovers/popover-focus-inert-invoker.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute-hint.html`
- `external/wpt/html/semantics/popovers/popover-hidden-display.html`
- `external/wpt/html/semantics/popovers/popover-anchor-multicol-display.html`
- `external/wpt/html/semantics/popovers/popover-not-keyboard-focusable.html`
- `external/wpt/html/semantics/popovers/button-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree-nested.html`
- `external/wpt/html/semantics/popovers/popover-hidden-appearance.html`
- `external/wpt/html/semantics/popovers/popover-change-type.html`
- `external/wpt/html/semantics/popovers/popover-focus-slotted.html`
- `external/wpt/html/semantics/popovers/popover-focus-previous-crash.html`
- `external/wpt/html/semantics/popovers/popover-root-crash.html`
- `external/wpt/html/semantics/popovers/popover-active-document.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-change-type-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-4.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/commandfor-shadow-host.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-close-target-non-dialog-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/toggleevent-source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch-content-attribute.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-dispatch-shadow.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/generic-eventtarget-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/fullscreen-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-reflection.html`

</details>

## Regressions

**Passed**: 605 tests ran as expected, 2 didn't: 2 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-27 00:39 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

607 tests: 595 passed, 10 expected failures, 2 known failures.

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
- `accessibility/scroll-containers.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT CRASH FAIL PASS.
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
- `accessibility/aria-combo-box-with-delay-add.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT CRASH FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] An option with an activedescendant pointing to it is selected.
    assert_true: Combo box should be focused. expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/customizable-select-option-text-replaced-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [46464:57856:1226/154723.571:FATAL:third_party\blink\renderer\modules\accessibility\ax_relation_cache.cc:465] DCHECK failed: false. Unowned child should have natural parent:
  STDERR: * Child: &quot;GenericContainer&quot; axid#4962 &lt;slot&gt; childCachedValuesNeedUpdate inUserAgentShadowRoot:&lt;option#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 missingLayout
  STDERR: * Actual parent: &quot;MenuListOption&quot; axid#4963 &lt;option#opt&gt; focusable hasShadowRoot inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 hasDirtyDescendants missingLayout
  STDERR: * Natural ax parent: &lt;AXObject nullptr&gt;
  STDERR: * Natural dom parent: null #0
  STDERR: * Owners to update:
  STDERR: 	base!base::debug::CollectStackTrace [0x7fff46086195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fff46060e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fff45ebeb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fff45ebea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7fff45e8956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7fff45e88bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_modules!blink::AXRelationCache::IsAriaOwned [0x7ffed0d0ab42+942]</pre>

  </details>
- `accessibility/slot-poison.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000019A402113C50 URL: about:blank?reset-web-test</pre>

  </details>
- `accessibility/customizable-select-option-hidden-text-replaced-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [39052:57488:1226/154815.387:FATAL:third_party\blink\renderer\modules\accessibility\ax_object_cache_impl.cc:4706] DCHECK failed: !ax_object-&gt;IsMissingParent(). Tree update: kChildrenChanged on &quot;GenericContainer&quot; axid#4078 &lt;slot&gt; needsToUpdateCachedValues inUserAgentShadowRoot:&lt;option.dirty#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 isMissingParent missingLayout inLabelOrDesc
  STDERR: 	base!base::debug::CollectStackTrace [0x7fff46086195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fff46060e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fff45ebeb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fff45ebea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7fff45e8956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7fff45e88bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_modules!blink::AXObjectCacheImpl::FireTreeUpdatedEventForAXID [0x7ffed0c93199+689]
  STDERR: 	blink_modules!blink::AXObjectCacheImpl::ProcessCleanLayoutCallbacks [0x7ffed0c886f0+350]
  STDERR: 	blink_modules!blink::AXObjectCacheImpl::CommitAXUpdates [0x7ffed0c85683+4d3]
  STDERR: 	blink_modules!blink::AXObjectCacheImpl::FlushLifecycleAndCommitAXUpdates [0x7ffed0c68e48+1c8]
  STDERR: 	blink_modules!blink::AXObjectCacheImpl::UpdateAXForAllDocuments [0x7ffed0c69227+127]
  STDERR: 	content_shell!content::AccessibilityController::AccessibleElementById [0x7ff7b44ffa1f+3f] (o:\content\web_test\renderer\accessibility_controller.cc:290)</pre>

  </details>
- `accessibility/show-context-menu-shadowdom.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT CRASH FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] can use accessibility to show context menu on element that&#39;s obscured behind another
    Cannot read properties of undefined (reading &#39;role&#39;)
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/customizable-select-option-element-removed-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [46256:44904:1226/154830.304:FATAL:third_party\blink\renderer\modules\accessibility\ax_relation_cache.cc:465] DCHECK failed: false. Unowned child should have natural parent:
  STDERR: * Child: &quot;GenericContainer&quot; axid#2962 &lt;slot&gt; inUserAgentShadowRoot:&lt;option#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=2 missingLayout inLabelOrDesc
  STDERR: * Actual parent: &quot;MenuListOption&quot; axid#2963 &lt;option#opt&gt; focusable hasShadowRoot inMenuList isHiddenViaCSS #children=1 hasDirtyDescendants missingLayout inLabelOrDesc
  STDERR: * Natural ax parent: &lt;AXObject nullptr&gt;
  STDERR: * Natural dom parent: null #0
  STDERR: * Owners to update:
  STDERR: 	base!base::debug::CollectStackTrace [0x7fff46086195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fff46060e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fff45ebeb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fff45ebea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7fff45e8956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7fff45e88bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_modules!blink::AXRelationCache::IsAriaOwned [0x7ffed0d0ab42+942]</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-video-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL PASS.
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
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Unhandled rejection: The play() request was interrupted by a call to pause(). https://goo.gl/LdLk22
  Harness: the test ran to completion.</pre>

  </details>

<details markdown="1"><summary>595 passed</summary>

- `accessibility/bounds-calc.html`
- `accessibility/image-map-usemap-changed-002.html`
- `accessibility/table-with-aria-role.html`
- `accessibility/platform-name.html`
- `accessibility/aria-hidden-with-elements.html`
- `accessibility/non-data-table-cell-title-ui-element.html`
- `accessibility/sparse-attributes.html`
- `accessibility/scroll-to-make-visible-nested-2.html`
- `accessibility/text-CSS-generated-content-default-action.html`
- `accessibility/press-works-on-control-types-pointer-events.html`
- `accessibility/aria-hidden-updates-alldescendants.html`
- `accessibility/background-image-loaded-events.html`
- `accessibility/aria-slider-increment-decrement.html`
- `accessibility/contenteditable-hidden-div.html`
- `accessibility/presentation-owned-elements.html`
- `accessibility/accessibility-hit-test-crash.html`
- `accessibility/menu-list-sends-change-notification.html`
- `accessibility/media-controls.html`
- `accessibility/image-link-inline-cont.html`
- `accessibility/aria-owns-ignores-leafs.html`
- `accessibility/svg-is-part-of-same-line.html`
- `accessibility/reach-and-scroll-overflow-div-without-mouse.html`
- `accessibility/dirty-descendants-ignored-ancestor-gap-crash.html`
- `accessibility/aria-readonly.html`
- `accessibility/textarea-caret-position.html`
- `accessibility/svg-path-crash.html`
- `accessibility/crash-determining-aria-role-when-label-present.html`
- `accessibility/ellipsis-text.html`
- `accessibility/aria-owns-dynamic-changes-2.html`
- `accessibility/scroll-window-sends-notification.html`
- `accessibility/aria-fallback-roles.html`
- `accessibility/table-cell-spans.html`
- `accessibility/inline-text-input.html`
- `accessibility/aria-labelledby-overrides-aria-label.html`
- `accessibility/aria-scrollbar-role.html`
- `accessibility/table-with-empty-thead-causes-crash.html`
- `accessibility/aria-controls.html`
- `accessibility/element-role-mapping-normal.html`
- `accessibility/role-change.html`
- `accessibility/removed-anonymous-block-child-causes-crash.html`
- `accessibility/image-map-inserted-or-removed-004.html`
- `accessibility/aria-owns-focus-inside-aria-hidden.html`
- `accessibility/selection-states.html`
- `accessibility/img-map-text-change-crash.html`
- `accessibility/aria-grid-readonly-propagation.html`
- `accessibility/input-type-range-value-change-event.html`
- `accessibility/clickable-with-handler-on-window.html`
- `accessibility/description-calc-ariaDescribedByElements.html`
- `accessibility/meter-value.html`
- `accessibility/description-calc-table-caption.html`
- `accessibility/svg-g-ignored.html`
- `accessibility/aria-flowto.html`
- `accessibility/aria-checkbox-checked-mixed.html`
- `accessibility/label-for-control-hittest.html`
- `accessibility/aria-none-role.html`
- `accessibility/aria-row-name.html`
- `accessibility/name-calc-recursive.html`
- `accessibility/draw-element-image-figure.html`
- `accessibility/image-map-identifier-changed-002.html`
- `accessibility/ariaControlsElements-elementInternals-with-tabs.html`
- `accessibility/computed-text-with-height-0.html`
- `accessibility/scroll-to-make-visible-with-subfocus.html`
- `accessibility/input-aria-required.html`
- `accessibility/noscript-name-contribution.html`
- `accessibility/image-loaded-crash.html`
- `accessibility/aria-owns-sends-notification.html`
- `accessibility/image-map-update-parent-crash.html`
- `accessibility/first-letter-text-transform.html`
- `accessibility/table-with-th-role-gridcell-crash.html`
- `accessibility/aria-tab-roles.html`
- `accessibility/img-srcset-2x.html`
- `accessibility/dl-role.html`
- `accessibility/display-inline-block-crash.html`
- `accessibility/menu-list-selection-changed.html`
- `accessibility/aria-hidden-children-not-in-text-from-content.html`
- `accessibility/main-element.html`
- `accessibility/canvas-accessibilitynodeobject.html`
- `accessibility/ariaActiveDescendantElement.html`
- `accessibility/title-ui-element-correctness.html`
- `accessibility/aria-checkbox-checked.html`
- `accessibility/input-date-time-default-action.html`
- `accessibility/native-select-activedescendant.html`
- `accessibility/table-cells-with-colspan.html`
- `accessibility/canvas-description-and-role.html`
- `accessibility/duplicate-child-nodes.html`
- `accessibility/language-meta-tag-dynamically-changing.html`
- `accessibility/aria-owns-crash.html`
- `accessibility/aria-activedescendant.html`
- `accessibility/aria-describedby-on-input.html`
- `accessibility/textarea-selection.html`
- `accessibility/long-text.html`
- `accessibility/content-visibility-auto-grid-nested-size-container.html`
- `accessibility/draw-focus-if-needed.html`
- `accessibility/aria-option-role.html`
- `accessibility/selection-change-notification-aria-textbox.html`
- `accessibility/inline-text-changes.html`
- `accessibility/image-map-title-causes-crash.html`
- `accessibility/aria-owns-parentless-ancestor-cycle.html`
- `accessibility/selection-dom-events.html`
- `accessibility/list-with-selection.html`
- `accessibility/svg-table-role-change-detach-crash.html`
- `accessibility/aria-presentational-role.html`
- `accessibility/name-calc-group-inside-treeitem.html`
- `accessibility/selection-affinity.html`
- `accessibility/aria-combo-box.html`
- `accessibility/description-calc-inputs.html`
- `accessibility/accessibility-object-detached.html`
- `accessibility/link-inside-label.html`
- `accessibility/image-map-usemap-removed-crash.html`
- `accessibility/input-type-password-value-and-selection.html`
- `accessibility/set-selection-images.html`
- `accessibility/hang-in-isignored.html`
- `accessibility/add-to-menu-list-crashes.html`
- `accessibility/svg-g-not-ignored.html`
- `accessibility/aria-activedescendant-events.html`
- `accessibility/insert-selected-option-into-select-causes-crash.html`
- `accessibility/input-file-causes-crash.html`
- `accessibility/aria-label.html`
- `accessibility/inline-text-bounds-for-range.html`
- `accessibility/non-native-image-crash.html`
- `accessibility/color-well.html`
- `accessibility/input-type-text-value-change-event.html`
- `accessibility/canvas-fallback-content-2.html`
- `accessibility/set-selection-link.html`
- `accessibility/name-calc-summary.html`
- `accessibility/table-detection.html`
- `accessibility/contenteditable-caret-position.html`
- `accessibility/block-in-inline.html`
- `accessibility/click-event.html`
- `accessibility/continuation4.html`
- `accessibility/image-loaded-events.html`
- `accessibility/table-with-aria-hidden-ancestor-toggle.html`
- `accessibility/input-mixed.html`
- `accessibility/scroll-to-global-point-main-window.html`
- `accessibility/table-with-presentation-role.html`
- `accessibility/press-works-on-control-types.html`
- `accessibility/name-calc-aria-labelledby.html`
- `accessibility/br-element-has-correct-title.html`
- `accessibility/table-with-rules.html`
- `accessibility/table-cells.html`
- `accessibility/adopt-node-causes-crash.html`
- `accessibility/selection-follows-focus.html`
- `accessibility/image-map-aria-owns-001.html`
- `accessibility/table-dynamic-properties.html`
- `accessibility/aria-owns-presentational-node-edge-cases.html`
- `accessibility/clickable-with-handler-on-document-element.html`
- `accessibility/appearance-affects-role.html`
- `accessibility/aria-owns-hidden-owner.html`
- `accessibility/button-press-action.html`
- `accessibility/disabled-not-selectable.html`
- `accessibility/table-nofirstbody.html`
- `accessibility/image-map1.html`
- `accessibility/element-role-mapping-focusable.html`
- `accessibility/anchor-linked-anonymous-block-crash.html`
- `accessibility/description-calc-native-markup-input-buttons.html`
- `accessibility/scroll-to-make-visible-div-overflow.html`
- `accessibility/image-link.html`
- `accessibility/label-element-press.html`
- `accessibility/whitespace-in-name-calc.html`
- `accessibility/continuation2.html`
- `accessibility/name-calc-presentational.html`
- `accessibility/parent-element-of-detached-object-crash.html`
- `accessibility/img-fallsback-to-title.html`
- `accessibility/input-type-range-aria-value.html`
- `accessibility/table-with-grid-roles.html`
- `accessibility/scroll-marker-pseudo-element-reparent-crash.html`
- `accessibility/heading-level.html`
- `accessibility/aria-modal.html`
- `accessibility/aria-checkbox-sends-notification.html`
- `accessibility/aria-relations-should-ignore-hidden-targets.html`
- `accessibility/shadow-dom-detached-crash.html`
- `accessibility/corresponding-control-deleted-crash.html`
- `accessibility/inline-text-textarea.html`
- `accessibility/animated-image-loaded-events.html`
- `accessibility/text-changes-with-relations.html`
- `accessibility/accname-empty-textbox-with-placeholder.html`
- `accessibility/image-map-usemap-removed-successive-images.html`
- `accessibility/input-image-alt.html`
- `accessibility/language-in-canvas.html`
- `accessibility/ariaControlsElements.html`
- `accessibility/interest-for.html`
- `accessibility/editable-root.html`
- `accessibility/name-calc-visibility.html`
- `accessibility/idref-newlines.html`
- `accessibility/table-one-cell.html`
- `accessibility/aria-controls-with-tabs.html`
- `accessibility/details-summary-crash.html`
- `accessibility/slider-keydown-crash.html`
- `accessibility/inline-text-box-next-on-line.html`
- `accessibility/canvas-fallback-content-labels.html`
- `accessibility/display-none-change.html`
- `accessibility/in-page-link-target.html`
- `accessibility/aria-disabled.html`
- `accessibility/selection-change-notification-statictext.html`
- `accessibility/image-map-aria-owns-002.html`
- `accessibility/canvas-fallback-content.html`
- `accessibility/table-modification-crash.html`
- `accessibility/createAttributeNS06-crash.html`
- `accessibility/table-cell-for-column-and-row-crash.html`
- `accessibility/input-type-text-selection.html`
- `accessibility/aria-owns-modal-dialog-pruning.html`
- `accessibility/description-calc-aria-describedby.html`
- `accessibility/name-calc-aria-hidden.html`
- `accessibility/contenteditable-selection-with-ignored-nodes.html`
- `accessibility/show-context-menu.html`
- `accessibility/computed-name.html`
- `accessibility/insert-adjacent-html-causes-crash.xhtml`
- `accessibility/button-title-uses-inner-img-alt.html`
- `accessibility/adjacent-continuations-cause-assertion-failure.html`
- `accessibility/table-caption.html`
- `accessibility/image-map-inserted-or-removed-001.html`
- `accessibility/aria-roles.html`
- `accessibility/display-contents.html`
- `accessibility/spelling-markers.html`
- `accessibility/svg-bounds.html`
- `accessibility/image-map2.html`
- `accessibility/clickable-with-handler-on-document.html`
- `accessibility/aria-toggle-button-with-title.html`
- `accessibility/textbox-role-on-contenteditable-crash.html`
- `accessibility/svg-image.html`
- `accessibility/inline-text-bounds-for-range-br.html`
- `accessibility/css-styles.html`
- `accessibility/aria-used-on-image-maps.html`
- `accessibility/aria-owns-grid.html`
- `accessibility/aria-tables.html`
- `accessibility/name-calc-native-markup-input-buttons.html`
- `accessibility/language-attribute-and-meta-tag.html`
- `accessibility/clickable.html`
- `accessibility/dimensions-include-descendants.html`
- `accessibility/img-srcset-1x.html`
- `accessibility/change-to-whitespace.html`
- `accessibility/name-calc-img.html`
- `accessibility/name-calc-aria-owns.html`
- `accessibility/listbox-focus.html`
- `accessibility/crash-with-noelement-selectbox.html`
- `accessibility/option-aria-checked.html`
- `accessibility/css-generated-content.html`
- `accessibility/aria-owns-radio-button-group-removal.html`
- `accessibility/is-ignored-change-sends-notification.html`
- `accessibility/name-calc-aria-label.html`
- `accessibility/hidden-document-lang-change-on-removed-form-crash.html`
- `accessibility/document-element-display-none-crash.html`
- `accessibility/aria-multiselect-state.html`
- `accessibility/scroll-window-horiz-sends-notification.html`
- `accessibility/scroll-to-make-visible-nested.html`
- `accessibility/accessibility-beforematch-marker-crash.html`
- `accessibility/name-calc-inputs.html`
- `accessibility/div-within-anchors-causes-crash.html`
- `accessibility/aria-orientation.html`
- `accessibility/aria-combo-box-with-delay.html`
- `accessibility/menu-list-popup-reuses-objects.html`
- `accessibility/display-table-cell-causes-crash.html`
- `accessibility/contenteditable-selection.html`
- `accessibility/inline-text-word-boundary-causes-crash.html`
- `accessibility/animation-policy.html`
- `accessibility/legend.html`
- `accessibility/aria-owns-deferred-parent-restoration.html`
- `accessibility/draw-element-with-drawable-and-non-drawable.html`
- `accessibility/selection-change-notification-input.html`
- `accessibility/aria-labelledby-overrides-aria-labeledby.html`
- `accessibility/calling-accessibility-methods-with-pending-layout-causes-crash.html`
- `accessibility/menu-list-open.html`
- `accessibility/image-map-usemap-changed-001.html`
- `accessibility/selection-change-notification-on-selection-removed.html`
- `accessibility/element-internals-aria.html`
- `accessibility/get-selection-images.html`
- `accessibility/reparent-crash.html`
- `accessibility/move-before-list-marker-crash.html`
- `accessibility/table-header-column-row.html`
- `accessibility/is-richly-editable.html`
- `accessibility/aria-treeitem-checkable.html`
- `accessibility/updating-attribute-in-table-causes-crash.html`
- `accessibility/image-inside-link.html`
- `accessibility/default-language.html`
- `accessibility/aria-labelledby-stay-within.html`
- `accessibility/radio-button-title-label.html`
- `accessibility/removed-continuation-element-causes-crash.html`
- `accessibility/continuation.html`
- `accessibility/computed-role.html`
- `accessibility/ariaControlsElements-with-tabs.html`
- `accessibility/description-calc-summary.html`
- `accessibility/aria1.1-combo-box-with-delay.html`
- `accessibility/aria-list-and-listitem.html`
- `accessibility/scroll-to-make-visible-main-window.html`
- `accessibility/select-option-click.html`
- `accessibility/name-calc-control-in-label.html`
- `accessibility/presentational-elements-with-focus.html`
- `accessibility/table-detection-display-flex.html`
- `accessibility/font-changed.html`
- `accessibility/inline-text-bidi-bounds-for-range.html`
- `accessibility/nested-layout-crash.html`
- `accessibility/contenteditable-table-check-causes-crash.html`
- `accessibility/aria-labelledby-overrides-label.html`
- `accessibility/focusable-div.html`
- `accessibility/crash-on-accessing-properties-at-initial-state.html`
- `accessibility/text-change-notification.html`
- `accessibility/table-column-track-merging.html`
- `accessibility/css-first-letter-children.html`
- `accessibility/inline-continuations.html`
- `accessibility/name-calc-button-inside-option.html`
- `accessibility/animation-policy-background-image.html`
- `accessibility/native-slider-synthesized-events-on-action.html`
- `accessibility/crash-adopt-node-from-new-document.html`
- `accessibility/aria-meter-value.html`
- `accessibility/table-remove-cell-crash.html`
- `accessibility/font-size-with-zoom-enabled.html`
- `accessibility/anonymous-render-block-in-continuation-causes-crash.html`
- `accessibility/table-destroyed-crash.html`
- `accessibility/aria-owns-modal-dialog-image-map.html`
- `accessibility/image-map-name-changed-crash.html`
- `accessibility/slider-crash.html`
- `accessibility/listitem-presentation-inherited.html`
- `accessibility/selection-change-notification-contenteditable.html`
- `accessibility/color-changed.html`
- `accessibility/aria-labelledby-on-input.html`
- `accessibility/secure-textfield-title-ui.html`
- `accessibility/form-role-updated-after-label-change.html`
- `accessibility/table-with-hidden-head-section.html`
- `accessibility/multiselect-list-reports-active-option.html`
- `accessibility/image-map-with-indirect-area-crash.html`
- `accessibility/other-aria-attribute-change-sends-notification.html`
- `accessibility/name-calc-native-markup-buttons.html`
- `accessibility/disabled-controls.html`
- `accessibility/input-type-range-value-change.html`
- `accessibility/no-crash-modifying-dom-in-notification-callback.html`
- `accessibility/element-internals-role.html`
- `accessibility/table-row-with-aria-role.html`
- `accessibility/clickable-with-handler-on-body.html`
- `accessibility/scroll-to-global-point-nested.html`
- `accessibility/nochildren-elements.html`
- `accessibility/image-map-inserted-or-removed-002.html`
- `accessibility/editable-anonymous-block.html`
- `accessibility/menu-item-crash.html`
- `accessibility/aria-role-menu-with-shadow-root-parent-crashes.html`
- `accessibility/first-letter-text-transform-causes-crash.html`
- `accessibility/readonly.html`
- `accessibility/inline-text-change-style.html`
- `accessibility/name-calc-svg.html`
- `accessibility/name-calc-ariaLabelledByElements.html`
- `accessibility/not-ignore-landmark-roles.html`
- `accessibility/aria-slider-value.html`
- `accessibility/disabled-controls-not-focusable.html`
- `accessibility/aria-hidden-update.html`
- `accessibility/aria-hidden.html`
- `accessibility/show-context-menu-crash.html`
- `accessibility/parent-is-included-in-tree.html`
- `accessibility/aria-owns-deferred-restore-cycle-check.html`
- `accessibility/img-alt-tag-only-whitespace.html`
- `accessibility/listbox-enabled-states.html`
- `accessibility/children-changed-in-canvas.html`
- `accessibility/accname-recursive-combobox.html`
- `accessibility/table-row-role-crash.html`
- `accessibility/input-type-text-caret-position.html`
- `accessibility/element-internals-aria-activedescendant.html`
- `accessibility/image-map-inserted-or-removed-003.html`
- `accessibility/aria-owns-dynamic-changes.html`
- `accessibility/option-removed-from-shadow-dom-crash.html`
- `accessibility/container-node-delete-causes-crash.html`
- `accessibility/aria-owns.html`
- `accessibility/table-headers.html`
- `accessibility/selection-change-notification-textarea.html`
- `accessibility/img-aria-button-alt-tag.html`
- `accessibility/role-hidden-element.html`
- `accessibility/name-calc-figure.html`
- `accessibility/aria-setsize-posinset.html`
- `accessibility/named-section-or-region.html`
- `accessibility/set-selection-whitespace.html`
- `accessibility/spinbutton-value.html`
- `accessibility/press-works-on-text-fields.html`
- `accessibility/multiple-text-nodes.html`
- `accessibility/link-inside-button-accessible-text.html`
- `accessibility/focusable-span.html`
- `accessibility/image-map-identifier-changed-001.html`
- `accessibility/presentational-leaf.html`
- `accessibility/contenteditable-notifications.html`
- `accessibility/image-map-bounds.html`
- `accessibility/content-changed-notification-causes-crash.html`
- `accessibility/set-selection-child-offset.html`
- `accessibility/role-attribute.html`
- `accessibility/crashing-a-tag-in-map.html`
- `accessibility/chromium-only-roles.html`
- `accessibility/aria-owns-finalizing-tree-dirty-relation-cache.html`
- `accessibility/aria1.1-combo-box.html`
- `accessibility/table-notbody.html`
- `accessibility/aria-hidden-hides-all-elements.html`
- `accessibility/aria-labelledby-elements-reflection.html`
- `external/wpt/css/selectors/open-pseudo.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-004.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1d.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-ua-stylesheet.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-infinite-loop.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1b.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1g.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-007.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-fragment-navigation.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-2.svg`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1c.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-and-details.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1f.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1e.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1a.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-scroll-to-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-005.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-add-summary.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/closed-details-layout-apis.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-ax-slot-recalc-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-summary-change-after-rendering.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute-dynamic-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source-commandfor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-window-find-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-name-exclusivity-fragment-insertion.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-details-element-fragment.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/modified-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-content-user-modify.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-cq-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-findstring-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggleEvent.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-keyboard-activation.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-top-layer-elements-in-details-crash.html`
- `external/wpt/html/semantics/popovers/popover-move-documents-during-hide.html`
- `external/wpt/html/semantics/popovers/popover-anchor-display-none.tentative.html`
- `external/wpt/html/semantics/popovers/light-dismiss-remove-target.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-during-focusing-steps.html`
- `external/wpt/html/semantics/popovers/popover-focus-previous-crash.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-hints.html`
- `external/wpt/html/semantics/popovers/chrome-392042073-crash.html`
- `external/wpt/html/semantics/popovers/popover-manual-hide-does-not-close-auto.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree.html`
- `external/wpt/html/semantics/popovers/popover-focus-harness.html`
- `external/wpt/html/semantics/popovers/popover-focus-form-control.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus.html`
- `external/wpt/html/semantics/popovers/input-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-change-type.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandforelement`
- `external/wpt/html/semantics/popovers/popover-move-documents.html`
- `external/wpt/html/semantics/popovers/popover-source-crash.html`
- `external/wpt/html/semantics/popovers/togglePopover.html`
- `external/wpt/html/semantics/popovers/popover-attribute-all-elements.html`
- `external/wpt/html/semantics/popovers/popover-hidden-appearance.html`
- `external/wpt/html/semantics/popovers/invoker-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting.html`
- `external/wpt/html/semantics/popovers/popover-auto-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-open-in-beforetoggle.html`
- `external/wpt/html/semantics/popovers/popover-minimum-role.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-inside-popover.html`
- `external/wpt/html/semantics/popovers/popover-root-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-across-slot.html`
- `external/wpt/html/semantics/popovers/popover-stacking-context.html`
- `external/wpt/html/semantics/popovers/popover-attribute-basic.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test3`
- `external/wpt/html/semantics/popovers/popover-anchor-nested-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-toggle-source.html`
- `external/wpt/html/semantics/popovers/popover-hidden-display.html`
- `external/wpt/html/semantics/popovers/popover-hover-active-ancestors.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-change-type-crash.html`
- `external/wpt/html/semantics/popovers/popover-removal-2.html`
- `external/wpt/html/semantics/popovers/popovertarget-disabled-fieldset.html`
- `external/wpt/html/semantics/popovers/popover-invoker-reset.html`
- `external/wpt/html/semantics/popovers/toggleevent-interface.html`
- `external/wpt/html/semantics/popovers/popover-focus.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-opening-event.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-on-scroll.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute-hint.html`
- `external/wpt/html/semantics/popovers/popover-remove-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-interactions.html`
- `external/wpt/html/semantics/popovers/popover-types-with-hints.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-open-display.html`
- `external/wpt/html/semantics/popovers/popover-events.html`
- `external/wpt/html/semantics/popovers/popover-dialog-appearance.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-disabled-button.html`
- `external/wpt/html/semantics/popovers/popover-nested-in-button.html`
- `external/wpt/html/semantics/popovers/popover-alignment-002.html`
- `external/wpt/html/semantics/popovers/popover-alignment-001.html`
- `external/wpt/html/semantics/popovers/popover-stacking.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-active-document.html`
- `external/wpt/html/semantics/popovers/popover-anchor-multicol-display.html`
- `external/wpt/html/semantics/popovers/popover-overlay.html`
- `external/wpt/html/semantics/popovers/popover-focus-blur-crash.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus-navigation.html`
- `external/wpt/html/semantics/popovers/popover-backdrop-appearance.html`
- `external/wpt/html/semantics/popovers/button-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-anchor-transition.tentative.tentative.html`
- `external/wpt/html/semantics/popovers/popover-and-svg.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-hint.html`
- `external/wpt/html/semantics/popovers/popover-hint-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-removal-hides.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-anchor.tentative.html`
- `external/wpt/html/semantics/popovers/popover-removal.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-text.html`
- `external/wpt/html/semantics/popovers/popover-inside-display-none.html`
- `external/wpt/html/semantics/popovers/popover-show-after-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-slot.html`
- `external/wpt/html/semantics/popovers/popover-checkbox-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-contain-paint-dynamic-z-order.html`
- `external/wpt/html/semantics/popovers/imperative-invokers.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display-2.html`
- `external/wpt/html/semantics/popovers/popover-hint-loseinterest-show-child.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandfor`
- `external/wpt/html/semantics/popovers/popover-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command.html`
- `external/wpt/html/semantics/popovers/popover-undefined-remove-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree-nested.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command-edge-cases.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.html`
- `external/wpt/html/semantics/popovers/popover-document-open.html`
- `external/wpt/html/semantics/popovers/popover-focus-inert-invoker.html`
- `external/wpt/html/semantics/popovers/popover-focus-tabindex.html`
- `external/wpt/html/semantics/popovers/popover-dialog-hide-events.html`
- `external/wpt/html/semantics/popovers/popover-focus-overflow-visible.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-scroll-within.html`
- `external/wpt/html/semantics/popovers/popover-progress-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-not-keyboard-focusable.html`
- `external/wpt/html/semantics/popovers/popover-img-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-removes-dialog.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?imperative`
- `external/wpt/html/semantics/popovers/popover-hint-hierarchy.html`
- `external/wpt/html/semantics/popovers/hide-other-popover-side-effects.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test1`
- `external/wpt/html/semantics/popovers/popover-slotted-host-removal-crash.html`
- `external/wpt/html/semantics/popovers/label-in-invoker.html`
- `external/wpt/html/semantics/popovers/popover-focus-3.html`
- `external/wpt/html/semantics/popovers/popover-hint-crash.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-adopt-during-beforetoggle-crash.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nesting.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-slotted.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.tentative.html`
- `external/wpt/html/semantics/popovers/popover-close-request.html`
- `external/wpt/html/semantics/popovers/popover-textarea-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-synthetic-keydown.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-combinations.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-button.html`
- `external/wpt/html/semantics/popovers/popover-target-element-disabled.html`
- `external/wpt/html/semantics/popovers/popover-self-invoke.html`
- `external/wpt/html/semantics/popovers/popover-iframe-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-manual-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-types.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-contextmenu.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-touch-scroll.html`
- `external/wpt/html/semantics/popovers/popover-appearance.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test2`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?popovertargetelement`
- `external/wpt/html/semantics/popovers/popovertarget-reflection.html`
- `external/wpt/html/semantics/popovers/popover-toggle-event-reentrancy.html`
- `external/wpt/html/semantics/popovers/popover-focus-4.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-with-children.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/generic-eventtarget-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/toggleevent-source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-close-target-non-dialog-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/commandfor-shadow-host.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-dispatch-shadow.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch-content-attribute.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/fullscreen-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-invalid-behavior.html`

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
