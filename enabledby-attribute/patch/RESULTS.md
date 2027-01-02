# The `enabledby` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 126/126 proposal tests; web_tests: All 11 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/enabledby-attribute`.

Ran 2027-01-01 23:05 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 0.2 minutes.

23 tests: 21 passed, 2 skipped.

### Didn't pass or didn't run

- `wpt_internal/enabledby-attribute/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/enabledby-attribute/manual/autofill-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>21 passed</summary>

- `enabledby-attribute/tests/accessibility.html` (1/1 subtests)
- `enabledby-attribute/tests/conditions.html` (28/28 subtests)
- `enabledby-attribute/tests/events.html` (24/24 subtests)
- `enabledby-attribute/tests/focus.html` (18/18 subtests)
- `enabledby-attribute/tests/forms.html` (15/15 subtests)
- `enabledby-attribute/tests/idl.html` (9/9 subtests)
- `enabledby-attribute/tests/live-updates.html` (8/8 subtests)
- `enabledby-attribute/tests/rendering.html` (9/9 subtests)
- `enabledby-attribute/tests/trees.html` (8/8 subtests)
- `enabledby-attribute/tests/user-input.html` (6/6 subtests)
- `wpt_internal/enabledby-attribute/rendering.html`
- `wpt_internal/enabledby-attribute/focus.html`
- `wpt_internal/enabledby-attribute/trees.html`
- `wpt_internal/enabledby-attribute/edge-cases.html`
- `wpt_internal/enabledby-attribute/idl.html`
- `wpt_internal/enabledby-attribute/accessibility.html`
- `wpt_internal/enabledby-attribute/conditions.html`
- `wpt_internal/enabledby-attribute/forms.html`
- `wpt_internal/enabledby-attribute/events.html`
- `wpt_internal/enabledby-attribute/user-input.html`
- `wpt_internal/enabledby-attribute/live-updates.html`

</details>

## Memory safety

**Passed**: 357 tests ran as expected (355 passed, 2 didn't), 5 didn't: 5 of them also fail without the feature.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2027-01-01 23:05 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 5.1 minutes.

398 tests: 355 passed, 36 skipped, 2 expected failures, 5 known failures.

### Didn't pass or didn't run

- `webexposed/css-properties-as-js-properties.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only CSSRevealedPseudoClass, EnabledbyAttribute, RevealAttribute on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: eventAttribute, eventFire, fitPriority, hitArea, imagePlaceholder and 11 more, added by scrollsync-attribute, clearable-attribute.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +eventAttribute
  +eventFire
  +fitPriority
  +hitArea
  +imagePlaceholder
  +outlineRadius
  +overflowItems
  +positionAvoid
  +ratingPreview
  +scrollSync
  +scrollSyncAxis
  +scrollSyncMode
  +scrollSyncName
  +scrollSyncScope
  +selection
  +switchPosition</pre>

  </details>
- `external/wpt/html/interaction/focus/sequential-focus-navigation-starting-point.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Focus navigation starting point should be used when it&#39;s a descendant of the focused element.
    assert_equals: Forwards sequential focus navigation should go to BUTTON#button2 expected Element node &lt;button data-next=&quot;&quot; id=&quot;button2&quot; tabindex=&quot;0&quot;&gt;button 2&lt;/... but got Element node &lt;button data-prev=&quot;&quot; id=&quot;button1&quot; tabindex=&quot;0&quot;&gt;button 1&lt;/...
  Harness: the test ran to completion.</pre>

  </details>
- `webexposed/global-interface-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only ConfirmAttribute, CSSRevealedPseudoClass, EnabledbyAttribute, ExternalQueries, FormObjects, RevealAttribute, SelectorObserver, WatchSelector on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: BeforeFilterEvent, query, constructor, onrestore, HTMLAxisElement and 113 more, added by tabs-element-v2, switch-element, filterable-select, tree-element, json-templates, include-element, openable-attribute, chart-element, collector-element, autosave-attribute, fielderror-element, line-numbers, matchvalue-attribute, pending-forms, scrollsync-attribute, toggle-button, format-attribute, highlight-attribute, link-delegation, relation-attribute, toolbar-element, autocurrent-attribute, iframe-poster, select-multiple.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +interface BeforeFilterEvent : Event
  +    attribute @@toStringTag
  +    getter query
  +    method constructor
  +    getter onrestore
  +    setter onrestore
  +interface HTMLAxisElement : HTMLElement
  +    attribute @@toStringTag
  +    getter type
  +    method constructor
  +    setter type
  +interface HTMLBranchElement : HTMLTreeItemElement
  +    attribute @@toStringTag
  +    getter items
  +    getter open
  +    method constructor
  +    setter open
  +    getter isToggle
  +    getter pressed
  +    getter toggleGroupName
  +    setter isToggle
  +    setter pressed
  +    setter toggleGroupName
  +interface HTMLChartElement : HTMLElement
  +    attribute @@toStringTag
  +    getter horizontal
  +    getter stacked
  +    getter type
  +    method constructor
  +    setter horizontal
  +    setter stacked
  +    setter type
  +interface HTMLCollectorElement : HTMLElement
  +    attribute @@toStringTag
  +    getter disabled
  +    getter form
  +    getter formatter
  +    getter labels
  +    getter linked
  +    getter name
  ... and 258 more lines</pre>

  </details>
- `webexposed/element-instance-property-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only ConfirmAttribute, CSSRevealedPseudoClass, EnabledbyAttribute, FormObjects, RevealAttribute, WatchSelector on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: activatesElement, autoCurrent, bindAttrs, closeOpenable, highlight and 88 more, added by collector-element, tabs-element-v2, filterable-select, json-templates, tree-element, openable-attribute, include-element, autosave-attribute, line-numbers, scrollsync-attribute, toggle-button, fielderror-element, format-attribute, link-delegation, matchvalue-attribute, pending-forms, relation-attribute, switch-element, autocurrent-attribute, chart-element, highlight-attribute, iframe-poster, select-multiple, toolbar-element.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +    property activatesElement
  +    property autoCurrent
  +    property bindAttrs
  +    property closeOpenable
  +    property highlight
  +    property lineNumbers
  +    property lineStart
  +    property markLines
  +    property onrestore
  +    property openOpenable
  +    property openable
  +    property openableGroup
  +    property scrollSync
  +    property scrollSyncAxis
  +    property scrollSyncMode
  +    property template
  +    property templateElement
  +    property templateKey
  +    property toggleOpenable
  +html element axis
  +    property type
  +html element branch
  +    property disabled
  +    property items
  +    property level
  +    property open
  +    property parentItem
  +    property isToggle
  +    property pressed
  +    property toggleGroupName
  +html element chart
  +    property horizontal
  +    property stacked
  +    property type
  +html element collector
  +    property checkValidity
  +    property disabled
  +    property form
  +    property formatter
  +    property labels
  ... and 122 more lines</pre>

  </details>
- `webexposed/css-property-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only CSSRevealedPseudoClass, EnabledbyAttribute, RevealAttribute on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: event-attribute, event-fire, fit-priority, hit-area, image-placeholder and 11 more, added by scroll-sync, event-state, fit-priority, clearable-attribute, hit-area, image-placeholder-attribute, obstacles, outline-radius, rating-input, switch-element.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +    event-attribute
  +    event-fire
  +    fit-priority
  +    hit-area
  +    image-placeholder
  +    outline-radius
  +    overflow-items
  +    position-avoid
  +    rating-preview
  +    scroll-sync-axis
  +    scroll-sync-mode
  +    scroll-sync-name
  +    scroll-sync-scope
  +    selection
  +    switch-position
  +    scroll-sync
  +        scroll-sync-axis
  +        scroll-sync-mode
  +        scroll-sync-name</pre>

  </details>
- `external/wpt/html/interaction/focus/the-autofocus-attribute/update-the-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] &quot;Flush autofocus candidates&quot; should be happen before a scroll event and animation frame callbacks
  +  assert_array_equals: scroll,animationFrame lengths differ, expected array [&quot;autofocus&quot;, &quot;scroll&quot;, &quot;animationFrame&quot;] length 3, got [&quot;scroll&quot;, &quot;animationFrame&quot;] length 2
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/interaction/focus/document-level-focus-apis/document-has-system-focus.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-role-presentation-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/shadow-dom-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-appearance-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/multiple-legends-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-tel-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-url-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-password-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-text-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-search-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-email-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/enabledby-attribute/manual/autofill-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/enabledby-attribute/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-textarea-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/title-attribute-and-empty-legend-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-visibility-collapse-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-child-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/role-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/grid-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-role-group-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-child-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/aria-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-abspos-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-role-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-float-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/baseline-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/flexbox-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-div-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-visibility-collapse-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/interaction/focus/focus-02.html`: **skipped**. Chromium's NeverFixTests skips it ('external/wpt/html/interaction/focus/focus-02.html [ Skip ]')

<details markdown="1"><summary>355 passed</summary>

- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/wraps-in-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/does-not-wrap-in-orthogonal-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/does-not-ascend-out-of-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/does-not-wrap-in-orthogonal-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/wraps-in-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/does-not-ascend-out-of-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-on-non-focusgroup-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/skips-root-focusgroup-complex-case.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-wrap-when-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-on-focusgroup-root.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/wraps-successfully-complex-case.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-outside-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/moves-to-previous-item-and-skips-focusable-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/wraps-successfully.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/skips-non-focusgroup-subtree.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-only-one-item-and-wraps.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/skips-root-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/moves-to-previous-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-only-one-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/wrapping-with-descendants.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/mixed-content-navigation.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/deeply-nested-items.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/simple-descendant-test.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/various-element-types.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/tablist.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/toolbar.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/radiogroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/grid.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/menubar.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/menu.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/listbox.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/none.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/mixed-ltr-rtl-visual-order.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/wraps-successfully.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/rtl-wraps-correctly.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/horizontal/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/horizontal/rtl-inline-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/horizontal/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/moves-to-next-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-wrap-when-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/vertical/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/vertical/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-only-one-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-on-non-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-outside-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/rtl-direction-reverses-inline.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-only-one-item-and-wraps.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/nested-focusgroup-is-item-of-parent.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/vertical-writing-mode.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-on-focusgroup-root.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/moves-to-next-item-and-skips-non-focusable.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/home-end-keys.optional.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/focusgroupstart-scope-owners.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-dynamic-exclusion.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/simple-case.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/relayout-before-navigation.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/does-not-wrap-or-flow.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/grid-grammar-conflicts.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/css-table-not-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/col-wrap-and-row-flow.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/flows-in-both-axes.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/css-table.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/simple-case-with-non-focusable-cell-in-the-center.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/colspan.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/non-table.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/row-wrap-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/rowspan.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/row-wrap-and-col-flow.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/empty-spaces.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/row-flow-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/col-wrap-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/col-flow-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/wraps-in-both-axes.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/moves-across-table-sections.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-inner-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-text.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-tab-escape.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-tab-escape-adjacency.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-textarea.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/segment-barrier-tabindex-minus1.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/focusgroupstart-shadow-tabindex.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-scrollable-container.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-radio.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-with-priority.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-select.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/basic-tab-behavior.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/nested-focusgroups.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/dynamic-changes.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-multi-tab-stop.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/memory-behavior.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/tabindex-minus-one-home-end.optional.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-multiple-in-segment.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-range.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/guaranteed-tab-stop-priority.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-number.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/focusgroup-segments.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-contenteditable.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/tabindex-minus-one-tab-escape.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/empty-and-non-focusable.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-with-explicit-optout.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-nested-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-only-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/opt-out-barriers/none-opt-out-direct-child.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/opt-out-barriers/none-creates-barriers.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/opt-out-barriers/complex-nested-opt-out.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-owner.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/partial-reordering.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/simple-mixed.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/fallback-to-dom-order.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/nested-containers.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/explicit-visual-reordering.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/flex-visual-order-basic.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-popover-invoker.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/shadow/shadow-nested-scope.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/shadow/shadow-items-basic.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/shadow/shadow-reattach.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-item-elementinternals-owner-implied.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/idl-reflection.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/feed-navigation.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-item-elementinternals.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-dialog-excluded.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-top-layer.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/focusgroupstart-basic.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/feed-role-inference-owner.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-item-elementinternals-nested.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-owner-elementinternals.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/focusgroupstart-tree-pattern.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/none-anywhere-opts-out.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-first-requirement.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/idl-reflection-v2.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/feed-role-inference-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/untraversable-tabindex-minus-one.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-popover-excluded.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-token-anywhere.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-children.html`
- `external/wpt/html/interaction/focus/focus-keyboard-js.html`
- `external/wpt/html/interaction/focus/focus-management/focus-event-targets-simple.html`
- `external/wpt/html/interaction/focus/focus-management/focus-event-view.html`
- `external/wpt/html/interaction/focus/focus-management/focus-events.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-after-disabled.html`
- `external/wpt/html/interaction/focus/focus-after-attach-shadow-crash.html`
- `external/wpt/html/interaction/focus/composed.window.html`
- `external/wpt/html/interaction/focus/chrome-object-tab-focus-bug.html`
- `external/wpt/html/interaction/focus/focus-01.html`
- `external/wpt/html/interaction/focus/tab-table-caption.html?caption-side=bottom`
- `external/wpt/html/interaction/focus/setSequentialFocusStartingPoint.tentative.html`
- `external/wpt/html/interaction/focus/anchor-element-focus-ring.html`
- `external/wpt/html/interaction/focus/focus-file-input.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-iframe.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-basic.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-cancelled-by-focus-update.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-removal-variants.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-moveBefore.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-timing.tentative.html`
- `external/wpt/html/interaction/focus/focused-element-move-documents-crash.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-positive.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-zero.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-default-value.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-order.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter-frame.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-negative.html`
- `external/wpt/html/interaction/focus/tab-table-caption.html?caption-side=top`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-in-not-fully-active-document.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/no-sandboxed-automatic-features.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first-when-later-but-before.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/focusable-area-in-top-document.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-removed-target.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-dialog.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-valid.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-area.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/skip-non-focusable.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/queue-non-focusable.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-top.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/same-origin-autofocus.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/not-on-first-task.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/no-cross-origin-autofocus.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-on-stable-document.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/supported-elements.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/spin-by-blocking-style-sheet.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/no-autofocus-on-changing-input-type.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first-when-later.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/skip-not-fully-active.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/skip-another-top-level-browsing-context.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-not-processed-when-top-document-has-focused-element.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-empty.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first-reconnected.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-nonexistent.html`
- `external/wpt/html/interaction/focus/processing-model/focus-not-focusable-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/focus-delegatesFocus-descendant-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/blur-non-focusable.html`
- `external/wpt/html/interaction/focus/processing-model/textarea-scroll-selection.html`
- `external/wpt/html/interaction/focus/processing-model/preventScroll-textarea.html`
- `external/wpt/html/interaction/focus/processing-model/preventScroll.html`
- `external/wpt/html/interaction/focus/processing-model/preventScroll-nested-scroll-elements.html`
- `external/wpt/html/interaction/focus/processing-model/focus-already-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/focus-after-preventScroll-focus-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/focus-fixup-rule-disabled.tentative.html`
- `external/wpt/html/interaction/focus/processing-model/legend.html`
- `external/wpt/html/interaction/focus/processing-model/legend-focusable.html`
- `external/wpt/html/interaction/focus/processing-model/focusVisible.html`
- `external/wpt/html/interaction/focus/processing-model/focus-delegatesFocus-scroller-already-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/focus-delegatesFocus-already-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/focus-fixup-rule-one-no-dialogs.html`
- `external/wpt/html/interaction/focus/processing-model/scrollTo-origin-after-focus.html`
- `external/wpt/html/interaction/focus/processing-model/focusVisible-already-focused.html`
- `external/wpt/html/interaction/focus/focus-selection.html`
- `external/wpt/html/interaction/focus/tabindex-focus-flag.html`
- `external/wpt/html/interaction/focus/focus-input-type-switch.html`
- `external/wpt/html/interaction/focus/document-level-focus-apis/document-level-apis.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-validationmessage.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/HTMLFieldSetElement.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-003.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/remove-child-with-focused-disabled-legend-control-crash.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-001.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-nested-legend.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-validity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-willvalidate.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-002.xhtml`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeOverflow.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-checkValidity.html`
- `external/wpt/html/semantics/forms/constraints/infinite_backtracking.tentative.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-tooShort.html`
- `external/wpt/html/semantics/forms/constraints/radio-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valid-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/reportValidity-crash.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-patternMismatch.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeUnderflow.html`
- `external/wpt/html/semantics/forms/constraints/input-pattern-dynamic-value.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeOverflow-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-typeMismatch.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-stepMismatch.html`
- `external/wpt/html/semantics/forms/constraints/input-maxlength-emoji.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-reportValidity.html`
- `external/wpt/html/semantics/forms/constraints/input-number-validity-dynamic-value-no-change.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-willValidate-datalist.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valid.html`
- `external/wpt/html/semantics/forms/constraints/inputwillvalidate.html`
- `external/wpt/html/semantics/forms/constraints/using-form-attribute.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validate.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-willValidate.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valueMissing-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/number-input-lang-validationMessage-crash.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-tooLong.html`
- `external/wpt/html/semantics/forms/constraints/radio-group-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeUnderflow-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-customError.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-textarea-defaultValue.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-badInput.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-after-clone.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir-bdi-dynamic-ancestor.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/enabled.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/readwrite-readonly.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-radio.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir01.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/valid-invalid.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-002.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/focus.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-indeterminate.window.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/invalid-after-clone.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/inrange-outofrange-time-reversed.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/placeholder-shown-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/valid-invalid-fieldset-disconnected.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/autofill.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/inrange-outofrange.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/link.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/focus-autofocus.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/required-optional.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/disabled.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir-html-input-dynamic-text.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/readwrite-readonly-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir-dynamic.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/inrange-outofrange-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/active-disabled.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/input-checkbox-switch.window.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/required-optional-hidden.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-radio-group.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-radio-group-invalidation.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/default.html`
- `wpt_internal/enabledby-attribute/idl.html`
- `wpt_internal/enabledby-attribute/edge-cases.html`
- `wpt_internal/enabledby-attribute/live-updates.html`
- `wpt_internal/enabledby-attribute/rendering.html`
- `wpt_internal/enabledby-attribute/events.html`
- `wpt_internal/enabledby-attribute/trees.html`
- `wpt_internal/enabledby-attribute/focus.html`
- `wpt_internal/enabledby-attribute/user-input.html`
- `wpt_internal/enabledby-attribute/forms.html`
- `wpt_internal/enabledby-attribute/accessibility.html`
- `wpt_internal/enabledby-attribute/conditions.html`
- `fast/forms/fieldset/fieldset-elements.html`
- `fast/forms/fieldset/legend-after-margin-vertical-writing-mode.html`
- `fast/forms/fieldset/fieldset-shadowdom-crash.html`
- `fast/forms/fieldset/fieldset-align.html`
- `fast/forms/fieldset/fieldset-type.html`
- `fast/forms/fieldset/fieldset-disable.html`
- `fast/forms/fieldset/fieldset-legend-change.html`
- `fast/forms/fieldset/legend-after-margin-horizontal-writing-mode.html`
- `fast/forms/fieldset/fieldset-disabled.html`
- `fast/forms/fieldset/float-before-fieldset.html`
- `fast/forms/fieldset/fieldset-name.html`
- `fast/forms/fieldset/legend-after-margin-with-before-border-horizontal-mode.html`
- `fast/forms/fieldset/legend-margin-with-float.html`
- `fast/forms/fieldset/legend-small-after-margin-before-border-horizontal-mode.html`
- `fast/forms/fieldset/fieldset-custom-scrollbar.html`
- `fast/forms/fieldset/focus-in-fieldset-disabled.html`
- `fast/forms/fieldset/fieldset-pseudo-valid-style.html`
- `fast/forms/fieldset/fieldset-form-collection-radionode-list.html`
- `fast/forms/fieldset/fieldset-adoptnode-crash.html`
- `fast/forms/fieldset/legend-form.html`
- `fast/forms/fieldset/fieldset-width-nostretch-ifspecified.html`
- `fast/forms/fieldset/validation-in-fieldset.html`
- `fast/forms/fieldset/legend-absolute-position-auto-width.html`
- `fast/forms/fieldset/fieldset-with-float.html`
- `fast/forms/fieldset/inline-ignored-on-legend.html`
- `fast/forms/fieldset/overflow-scroll-interaction.html`
- `fast/forms/fieldset/fieldset-legend-padding-unclipped-fieldset-border.html`
- `fast/forms/fieldset/legend-display-none.html`
- `fast/forms/fieldset/fieldset-crash.html`
- `webexposed/intl-date-time-format.html`
- `webexposed/global-interface-listing-platform-specific-shared-worker.html`
- `webexposed/event-target-in-prototype.html`
- `webexposed/global-interface-listing-dedicated-worker.html`
- `webexposed/webkit-focus-ring-exposed-to-quirks-mode.html`
- `webexposed/feature-policy-features-platform-specific.html`
- `webexposed/permissions-attribute.html`
- `webexposed/nonstable-css-properties.html`
- `webexposed/intl-duration-format.html`
- `webexposed/webkit-focus-ring-not-exposed-to-standards-mode.html`
- `webexposed/feature-policy-features.html`
- `webexposed/global-constructors-attributes-worker.html`
- `webexposed/web-animations-api.html`
- `webexposed/internal-properties-should-not-be-exposed.html`
- `webexposed/event-handler-content-attributes.html`
- `webexposed/global-interface-listing-platform-specific.html`
- `webexposed/global-interface-listing-platform-specific-dedicated-worker.html`
- `webexposed/global-constructors-attributes.html`
- `webexposed/intl-number-format.html`
- `webexposed/wake-lock.html`
- `webexposed/global-interface-listing-shared-worker.html`

</details>

## Regressions

**Passed**: 346 tests ran as expected (344 passed, 2 didn't), 5 didn't: 5 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2027-01-01 23:05 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 1.4 minutes.

385 tests: 344 passed, 34 skipped, 2 expected failures, 5 known failures.

### Didn't pass or didn't run

- `webexposed/global-interface-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only ConfirmAttribute, CSSRevealedPseudoClass, EnabledbyAttribute, ExternalQueries, FormObjects, RevealAttribute, SelectorObserver, WatchSelector on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: BeforeFilterEvent, query, constructor, onrestore, HTMLAxisElement and 113 more, added by tabs-element-v2, switch-element, filterable-select, tree-element, json-templates, include-element, openable-attribute, chart-element, collector-element, autosave-attribute, fielderror-element, line-numbers, matchvalue-attribute, pending-forms, scrollsync-attribute, toggle-button, format-attribute, highlight-attribute, link-delegation, relation-attribute, toolbar-element, autocurrent-attribute, iframe-poster, select-multiple.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +interface BeforeFilterEvent : Event
  +    attribute @@toStringTag
  +    getter query
  +    method constructor
  +    getter onrestore
  +    setter onrestore
  +interface HTMLAxisElement : HTMLElement
  +    attribute @@toStringTag
  +    getter type
  +    method constructor
  +    setter type
  +interface HTMLBranchElement : HTMLTreeItemElement
  +    attribute @@toStringTag
  +    getter items
  +    getter open
  +    method constructor
  +    setter open
  +    getter isToggle
  +    getter pressed
  +    getter toggleGroupName
  +    setter isToggle
  +    setter pressed
  +    setter toggleGroupName
  +interface HTMLChartElement : HTMLElement
  +    attribute @@toStringTag
  +    getter horizontal
  +    getter stacked
  +    getter type
  +    method constructor
  +    setter horizontal
  +    setter stacked
  +    setter type
  +interface HTMLCollectorElement : HTMLElement
  +    attribute @@toStringTag
  +    getter disabled
  +    getter form
  +    getter formatter
  +    getter labels
  +    getter linked
  +    getter name
  ... and 258 more lines</pre>

  </details>
- `external/wpt/html/interaction/focus/sequential-focus-navigation-starting-point.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Focus navigation starting point should be used when it&#39;s a descendant of the focused element.
    assert_equals: Forwards sequential focus navigation should go to BUTTON#button2 expected Element node &lt;button data-next=&quot;&quot; id=&quot;button2&quot; tabindex=&quot;0&quot;&gt;button 2&lt;/... but got Element node &lt;button data-prev=&quot;&quot; id=&quot;button1&quot; tabindex=&quot;0&quot;&gt;button 1&lt;/...
  Harness: the test ran to completion.</pre>

  </details>
- `webexposed/element-instance-property-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only ConfirmAttribute, CSSRevealedPseudoClass, EnabledbyAttribute, FormObjects, RevealAttribute, WatchSelector on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: activatesElement, autoCurrent, bindAttrs, closeOpenable, highlight and 88 more, added by collector-element, tabs-element-v2, filterable-select, json-templates, tree-element, openable-attribute, include-element, autosave-attribute, line-numbers, scrollsync-attribute, toggle-button, fielderror-element, format-attribute, link-delegation, matchvalue-attribute, pending-forms, relation-attribute, switch-element, autocurrent-attribute, chart-element, highlight-attribute, iframe-poster, select-multiple, toolbar-element.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +    property activatesElement
  +    property autoCurrent
  +    property bindAttrs
  +    property closeOpenable
  +    property highlight
  +    property lineNumbers
  +    property lineStart
  +    property markLines
  +    property onrestore
  +    property openOpenable
  +    property openable
  +    property openableGroup
  +    property scrollSync
  +    property scrollSyncAxis
  +    property scrollSyncMode
  +    property template
  +    property templateElement
  +    property templateKey
  +    property toggleOpenable
  +html element axis
  +    property type
  +html element branch
  +    property disabled
  +    property items
  +    property level
  +    property open
  +    property parentItem
  +    property isToggle
  +    property pressed
  +    property toggleGroupName
  +html element chart
  +    property horizontal
  +    property stacked
  +    property type
  +html element collector
  +    property checkValidity
  +    property disabled
  +    property form
  +    property formatter
  +    property labels
  ... and 122 more lines</pre>

  </details>
- `webexposed/css-property-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only CSSRevealedPseudoClass, EnabledbyAttribute, RevealAttribute on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: event-attribute, event-fire, fit-priority, hit-area, image-placeholder and 11 more, added by scroll-sync, event-state, fit-priority, clearable-attribute, hit-area, image-placeholder-attribute, obstacles, outline-radius, rating-input, switch-element.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +    event-attribute
  +    event-fire
  +    fit-priority
  +    hit-area
  +    image-placeholder
  +    outline-radius
  +    overflow-items
  +    position-avoid
  +    rating-preview
  +    scroll-sync-axis
  +    scroll-sync-mode
  +    scroll-sync-name
  +    scroll-sync-scope
  +    selection
  +    switch-position
  +    scroll-sync
  +        scroll-sync-axis
  +        scroll-sync-mode
  +        scroll-sync-name</pre>

  </details>
- `webexposed/css-properties-as-js-properties.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only CSSRevealedPseudoClass, EnabledbyAttribute, RevealAttribute on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: eventAttribute, eventFire, fitPriority, hitArea, imagePlaceholder and 11 more, added by scrollsync-attribute, clearable-attribute.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +eventAttribute
  +eventFire
  +fitPriority
  +hitArea
  +imagePlaceholder
  +outlineRadius
  +overflowItems
  +positionAvoid
  +ratingPreview
  +scrollSync
  +scrollSyncAxis
  +scrollSyncMode
  +scrollSyncName
  +scrollSyncScope
  +selection
  +switchPosition</pre>

  </details>
- `external/wpt/html/interaction/focus/document-level-focus-apis/document-has-system-focus.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/html/interaction/focus/the-autofocus-attribute/update-the-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] &quot;Flush autofocus candidates&quot; should be happen before a scroll event and animation frame callbacks
  +  assert_array_equals: scroll,animationFrame lengths differ, expected array [&quot;autofocus&quot;, &quot;scroll&quot;, &quot;animationFrame&quot;] length 3, got [&quot;scroll&quot;, &quot;animationFrame&quot;] length 2
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-visibility-collapse-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-text-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-search-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-textarea-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-tel-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/title-attribute-and-empty-legend-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-url-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/interaction/focus/focus-02.html`: **skipped**. Chromium's NeverFixTests skips it ('external/wpt/html/interaction/focus/focus-02.html [ Skip ]')
- `external/wpt/html/semantics/forms/constraints/tooShort-input-email-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-password-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-role-presentation-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/shadow-dom-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/grid-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-role-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-div-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-abspos-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/aria-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/multiple-legends-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-child-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-child-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/role-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-float-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-appearance-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/flexbox-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-role-group-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-visibility-collapse-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/baseline-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>344 passed</summary>

- `external/wpt/html/semantics/forms/the-fieldset-element/remove-child-with-focused-disabled-legend-control-crash.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-validationmessage.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-validity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-001.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/HTMLFieldSetElement.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-willvalidate.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-nested-legend.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-003.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-002.xhtml`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeOverflow.html`
- `external/wpt/html/semantics/forms/constraints/radio-group-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-customError.html`
- `external/wpt/html/semantics/forms/constraints/input-number-validity-dynamic-value-no-change.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validate.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-badInput.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeOverflow-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-tooLong.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeUnderflow-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/number-input-lang-validationMessage-crash.html`
- `external/wpt/html/semantics/forms/constraints/radio-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/using-form-attribute.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valid.html`
- `external/wpt/html/semantics/forms/constraints/infinite_backtracking.tentative.html`
- `external/wpt/html/semantics/forms/constraints/input-maxlength-emoji.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-willValidate-datalist.html`
- `external/wpt/html/semantics/forms/constraints/input-pattern-dynamic-value.html`
- `external/wpt/html/semantics/forms/constraints/reportValidity-crash.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-typeMismatch.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-stepMismatch.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valueMissing-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/inputwillvalidate.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-tooShort.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-reportValidity.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeUnderflow.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-willValidate.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valid-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-textarea-defaultValue.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-patternMismatch.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-checkValidity.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/input-checkbox-switch.window.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-radio-group-invalidation.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/active-disabled.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-indeterminate.window.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/focus.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/inrange-outofrange.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir01.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/valid-invalid.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/inrange-outofrange-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/default.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-after-clone.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/enabled.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir-bdi-dynamic-ancestor.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/invalid-after-clone.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/link.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/readwrite-readonly-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/valid-invalid-fieldset-disconnected.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-002.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir-dynamic.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/disabled.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir-html-input-dynamic-text.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/required-optional-hidden.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/readwrite-readonly.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/required-optional.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-radio-group.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/placeholder-shown-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/autofill.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-radio.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/focus-autofocus.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/inrange-outofrange-time-reversed.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/skips-non-focusgroup-subtree.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/does-not-wrap-in-orthogonal-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/wraps-in-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/does-not-ascend-out-of-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/does-not-ascend-out-of-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/does-not-wrap-in-orthogonal-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/wraps-in-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/skips-root-focusgroup-complex-case.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-only-one-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/moves-to-previous-item-and-skips-focusable-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/skips-root-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-on-focusgroup-root.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/moves-to-previous-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-only-one-item-and-wraps.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-outside-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/wraps-successfully-complex-case.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-on-non-focusgroup-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/wraps-successfully.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-wrap-when-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-owner-elementinternals.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-only-one-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-wrap-when-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/moves-to-next-item-and-skips-non-focusable.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/horizontal/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/horizontal/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/horizontal/rtl-inline-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/rtl-direction-reverses-inline.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-outside-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/vertical/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/vertical/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/wraps-successfully.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/moves-to-next-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/rtl-wraps-correctly.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-on-non-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/vertical-writing-mode.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-only-one-item-and-wraps.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/mixed-ltr-rtl-visual-order.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/nested-focusgroup-is-item-of-parent.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-on-focusgroup-root.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/various-element-types.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/wrapping-with-descendants.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/mixed-content-navigation.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/deeply-nested-items.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/simple-descendant-test.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-item-elementinternals.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/tablist.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/none.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/menu.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/menubar.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/grid.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/toolbar.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/listbox.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/radiogroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/home-end-keys.optional.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-token-anywhere.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/none-anywhere-opts-out.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/row-wrap-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/non-table.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/row-flow-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/moves-across-table-sections.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/empty-spaces.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/wraps-in-both-axes.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/col-wrap-and-row-flow.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/row-wrap-and-col-flow.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/col-wrap-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/does-not-wrap-or-flow.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/css-table.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/relayout-before-navigation.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/rowspan.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/simple-case.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/simple-case-with-non-focusable-cell-in-the-center.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/flows-in-both-axes.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/colspan.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/grid-grammar-conflicts.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/css-table-not-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/col-flow-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/feed-role-inference-owner.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/opt-out-barriers/none-creates-barriers.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/opt-out-barriers/complex-nested-opt-out.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/opt-out-barriers/none-opt-out-direct-child.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/explicit-visual-reordering.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/partial-reordering.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/simple-mixed.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/flex-visual-order-basic.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/nested-containers.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/fallback-to-dom-order.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-item-elementinternals-owner-implied.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-nested-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-radio.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-with-explicit-optout.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/nested-focusgroups.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-with-priority.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/memory-behavior.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-select.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-contenteditable.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-tab-escape-adjacency.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-textarea.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-multi-tab-stop.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-number.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-tab-escape.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/guaranteed-tab-stop-priority.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/dynamic-changes.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/segment-barrier-tabindex-minus1.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/basic-tab-behavior.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-range.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-text.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-multiple-in-segment.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/tabindex-minus-one-tab-escape.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-scrollable-container.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/empty-and-non-focusable.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/focusgroup-segments.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-only-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/tabindex-minus-one-home-end.optional.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/focusgroupstart-shadow-tabindex.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-top-layer.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-dialog-excluded.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/untraversable-tabindex-minus-one.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-inner-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/shadow/shadow-items-basic.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/shadow/shadow-reattach.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/shadow/shadow-nested-scope.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/idl-reflection.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/feed-navigation.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-owner.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/focusgroupstart-scope-owners.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/idl-reflection-v2.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-item-elementinternals-nested.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-children.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/focusgroupstart-tree-pattern.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-popover-excluded.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-dynamic-exclusion.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/focusgroupstart-basic.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-popover-invoker.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/feed-role-inference-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-first-requirement.html`
- `external/wpt/html/interaction/focus/focus-management/focus-events.html`
- `external/wpt/html/interaction/focus/focus-management/focus-event-view.html`
- `external/wpt/html/interaction/focus/focus-management/focus-event-targets-simple.html`
- `external/wpt/html/interaction/focus/chrome-object-tab-focus-bug.html`
- `external/wpt/html/interaction/focus/focus-file-input.html`
- `external/wpt/html/interaction/focus/focus-input-type-switch.html`
- `external/wpt/html/interaction/focus/composed.window.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-after-disabled.html`
- `external/wpt/html/interaction/focus/tabindex-focus-flag.html`
- `external/wpt/html/interaction/focus/focus-selection.html`
- `external/wpt/html/interaction/focus/tab-table-caption.html?caption-side=bottom`
- `external/wpt/html/interaction/focus/focusreset/focusreset-timing.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-moveBefore.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-cancelled-by-focus-update.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-removal-variants.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-iframe.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-basic.tentative.html`
- `external/wpt/html/interaction/focus/focus-after-attach-shadow-crash.html`
- `external/wpt/html/interaction/focus/processing-model/preventScroll-nested-scroll-elements.html`
- `external/wpt/html/interaction/focus/processing-model/focus-delegatesFocus-already-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/focusVisible.html`
- `external/wpt/html/interaction/focus/processing-model/focus-fixup-rule-disabled.tentative.html`
- `external/wpt/html/interaction/focus/processing-model/focus-after-preventScroll-focus-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/focus-delegatesFocus-descendant-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/focusVisible-already-focused.html`
- `external/wpt/html/interaction/focus/processing-model/scrollTo-origin-after-focus.html`
- `external/wpt/html/interaction/focus/processing-model/blur-non-focusable.html`
- `external/wpt/html/interaction/focus/processing-model/preventScroll-textarea.html`
- `external/wpt/html/interaction/focus/processing-model/focus-delegatesFocus-scroller-already-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/preventScroll.html`
- `external/wpt/html/interaction/focus/processing-model/legend.html`
- `external/wpt/html/interaction/focus/processing-model/textarea-scroll-selection.html`
- `external/wpt/html/interaction/focus/processing-model/legend-focusable.html`
- `external/wpt/html/interaction/focus/processing-model/focus-fixup-rule-one-no-dialogs.html`
- `external/wpt/html/interaction/focus/processing-model/focus-already-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/focus-not-focusable-no-scroll.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-default-value.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-negative.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-positive.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-order.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-zero.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter-frame.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-in-not-fully-active-document.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/no-autofocus-on-changing-input-type.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/skip-not-fully-active.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/supported-elements.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/queue-non-focusable.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/no-cross-origin-autofocus.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/skip-non-focusable.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first-when-later-but-before.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-not-processed-when-top-document-has-focused-element.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/focusable-area-in-top-document.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first-when-later.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/skip-another-top-level-browsing-context.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-valid.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-area.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-nonexistent.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-top.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-dialog.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first-reconnected.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-empty.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/no-sandboxed-automatic-features.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/same-origin-autofocus.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-removed-target.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/not-on-first-task.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-on-stable-document.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/spin-by-blocking-style-sheet.html`
- `external/wpt/html/interaction/focus/tab-table-caption.html?caption-side=top`
- `external/wpt/html/interaction/focus/focused-element-move-documents-crash.html`
- `external/wpt/html/interaction/focus/focus-01.html`
- `external/wpt/html/interaction/focus/setSequentialFocusStartingPoint.tentative.html`
- `external/wpt/html/interaction/focus/focus-keyboard-js.html`
- `external/wpt/html/interaction/focus/anchor-element-focus-ring.html`
- `external/wpt/html/interaction/focus/document-level-focus-apis/document-level-apis.html`
- `fast/forms/fieldset/inline-ignored-on-legend.html`
- `fast/forms/fieldset/focus-in-fieldset-disabled.html`
- `fast/forms/fieldset/overflow-scroll-interaction.html`
- `fast/forms/fieldset/fieldset-crash.html`
- `fast/forms/fieldset/validation-in-fieldset.html`
- `fast/forms/fieldset/legend-display-none.html`
- `fast/forms/fieldset/fieldset-name.html`
- `fast/forms/fieldset/fieldset-legend-padding-unclipped-fieldset-border.html`
- `fast/forms/fieldset/legend-form.html`
- `fast/forms/fieldset/fieldset-align.html`
- `fast/forms/fieldset/fieldset-disable.html`
- `fast/forms/fieldset/legend-after-margin-with-before-border-horizontal-mode.html`
- `fast/forms/fieldset/fieldset-form-collection-radionode-list.html`
- `fast/forms/fieldset/legend-after-margin-vertical-writing-mode.html`
- `fast/forms/fieldset/fieldset-custom-scrollbar.html`
- `fast/forms/fieldset/fieldset-elements.html`
- `fast/forms/fieldset/legend-absolute-position-auto-width.html`
- `fast/forms/fieldset/fieldset-disabled.html`
- `fast/forms/fieldset/float-before-fieldset.html`
- `fast/forms/fieldset/legend-margin-with-float.html`
- `fast/forms/fieldset/fieldset-type.html`
- `fast/forms/fieldset/fieldset-width-nostretch-ifspecified.html`
- `fast/forms/fieldset/legend-small-after-margin-before-border-horizontal-mode.html`
- `fast/forms/fieldset/fieldset-legend-change.html`
- `fast/forms/fieldset/fieldset-shadowdom-crash.html`
- `fast/forms/fieldset/fieldset-pseudo-valid-style.html`
- `fast/forms/fieldset/fieldset-with-float.html`
- `fast/forms/fieldset/fieldset-adoptnode-crash.html`
- `fast/forms/fieldset/legend-after-margin-horizontal-writing-mode.html`
- `webexposed/global-interface-listing-platform-specific-shared-worker.html`
- `webexposed/internal-properties-should-not-be-exposed.html`
- `webexposed/permissions-attribute.html`
- `webexposed/event-handler-content-attributes.html`
- `webexposed/intl-date-time-format.html`
- `webexposed/global-constructors-attributes.html`
- `webexposed/global-constructors-attributes-worker.html`
- `webexposed/intl-number-format.html`
- `webexposed/wake-lock.html`
- `webexposed/global-interface-listing-platform-specific-dedicated-worker.html`
- `webexposed/global-interface-listing-platform-specific.html`
- `webexposed/webkit-focus-ring-not-exposed-to-standards-mode.html`
- `webexposed/intl-duration-format.html`
- `webexposed/feature-policy-features-platform-specific.html`
- `webexposed/webkit-focus-ring-exposed-to-quirks-mode.html`
- `webexposed/web-animations-api.html`
- `webexposed/event-target-in-prototype.html`
- `webexposed/feature-policy-features.html`
- `webexposed/global-interface-listing-dedicated-worker.html`
- `webexposed/nonstable-css-properties.html`
- `webexposed/global-interface-listing-shared-worker.html`

</details>

## Performance

**Passed**: blink_perf.dom 0.3% overall (slowest story custom_element_default_style_with_shadow_html_1 1.4%); blink_perf.css -1.6% overall (slowest story ImplicitAtScopeMatching_html_1 21%). Medians of 3 rounds on a shared PC; fails above 10%.

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy. A story that gives a number only with the feature off fails its suite.

Ran 2027-01-01 00:27 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), in 122.8 minutes.

172 stories: 171 passed, 1 slower.

### Didn't pass or didn't run

- `blink_perf.css/ImplicitAtScopeMatching_html_1 (ImplicitAtScopeMatching)`: **slower** (21%). More than 10% slower with the feature on.

<details markdown="1"><summary>171 passed</summary>

- `blink_perf.dom/child_list_mutation_with_unrelated_observer_connected_html_1 (child-list-mutation-with-unrelated-observer-connected)` (0.6%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_html_1 (child-list-mutation-with-unrelated-observer)` (0%)
- `blink_perf.dom/clone_node_containing_form_elements_inserted_into_collection_html_1 (clone-node-containing-form-elements-inserted-into-collection)` (0.1%)
- `blink_perf.dom/customizable_select_single_add_html_1 (customizable-select-single-add)` (-0.3%)
- `blink_perf.dom/customizable_select_single_remove_html_1 (customizable-select-single-remove)` (-0.4%)
- `blink_perf.dom/custom_element_default_style_html_1 (custom-element-default-style)` (0%)
- `blink_perf.dom/custom_element_default_style_with_shadow_html_1 (custom-element-default-style-with-shadow)` (1.4%)
- `blink_perf.dom/deep_tree_clonenode_html_1 (deep-tree-clonenode)` (1.3%)
- `blink_perf.dom/insert_text_with_dir_auto_html_1 (insert-text-with-dir-auto)` (-0.6%)
- `blink_perf.dom/long_sibling_list_html_1 (long-sibling-list)` (0.3%)
- `blink_perf.dom/modify_element_classname_html_1 (modify-element-classname)` (0.9%)
- `blink_perf.dom/modify_element_id_html_1 (modify-element-id)` (1.3%)
- `blink_perf.dom/modify_element_title_html_1 (modify-element-title)` (0.4%)
- `blink_perf.dom/range_get_client_rects_deep_tree_html_1 (range-get-client-rects-deep-tree)` (-0.5%)
- `blink_perf.dom/range_select_node_html_1 (range-select-node)` (-0.4%)
- `blink_perf.dom/remove_text_nodes_under_subtree_observer_html_1 (remove-text-nodes-under-subtree-observer)` (0.6%)
- `blink_perf.dom/replace_text_with_dir_auto_html_1 (replace-text-with-dir-auto)` (0.6%)
- `blink_perf.dom/select_multiple_add_html_1 (select-multiple-add)` (0.2%)
- `blink_perf.dom/select_open_picker_html_1 (select-open-picker)` (0.5%)
- `blink_perf.dom/select_single_add_html_1 (select-single-add)` (0.1%)
- `blink_perf.dom/select_single_remove_html_1 (select-single-remove)` (-0.5%)
- `blink_perf.css/AtScopeAncestor_html_1 (AtScopeAncestor)` (-0.2%)
- `blink_perf.css/AtScopeInsertion_html_1 (AtScopeInsertion)` (-0.6%)
- `blink_perf.css/AtScope_html_1 (AtScope)` (1.6%)
- `blink_perf.css/AttributeDescendantSelector_html_1 (AttributeDescendantSelector)` (0.3%)
- `blink_perf.css/BigContainerQuery_html_1 (BigContainerQuery)` (-0.3%)
- `blink_perf.css/ChangeStyleChildClassSelector_html_1 (ChangeStyleChildClassSelector)` (0%)
- `blink_perf.css/ChangeStyleChildClassSelector_html_1 (Document::updateStyle)` (-0.1%)
- `blink_perf.css/ChangeStyleChildClassSelector_html_1 (Document::recalcStyle)` (0.1%)
- `blink_perf.css/ChangeStyleChildElementSelectors_html_1 (ChangeStyleChildElementSelectors)` (-0.9%)
- `blink_perf.css/ChangeStyleChildElementSelectors_html_1 (Document::updateStyle)` (-1.1%)
- `blink_perf.css/ChangeStyleChildElementSelectors_html_1 (Document::recalcStyle)` (-1.1%)
- `blink_perf.css/ChangeStyleCSSVariableRecalc_html_1 (ChangeStyleCSSVariableRecalc)` (0.4%)
- `blink_perf.css/ChangeStyleCustomPropertyDeclaration_html_1 (ChangeStyleCustomPropertyDeclaration)` (0.1%)
- `blink_perf.css/ChangeStyleElementSelector_html_1 (ChangeStyleElementSelector)` (-0.9%)
- `blink_perf.css/ChangeStyleElementSelector_html_1 (Document::updateStyle)` (-0.7%)
- `blink_perf.css/ChangeStyleElementSelector_html_1 (Document::recalcStyle)` (-0.6%)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (ChangeStyleGrandChildElementSelector)` (-0.5%)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (Document::updateStyle)` (0.2%)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (Document::recalcStyle)` (0.1%)
- `blink_perf.css/ChangeStyleMultipleClassSelector_html_1 (ChangeStyleMultipleClassSelector)` (1.3%)
- `blink_perf.css/ChangeStyleMultipleClassSelector_html_1 (Document::updateStyle)` (1%)
- `blink_perf.css/ChangeStyleMultipleClassSelector_html_1 (Document::recalcStyle)` (0.9%)
- `blink_perf.css/ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector_html_1 (ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector)` (-0.6%)
- `blink_perf.css/ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector_html_1 (Document::updateStyle)` (-0.5%)
- `blink_perf.css/ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector_html_1 (Document::recalcStyle)` (-0.4%)
- `blink_perf.css/ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector_html_1 (Document::rebuildLayoutTree)` (0.007 ms with it off, 0 ms on)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (ChangeStyleNestedPseudoSelector)` (-3.2%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (Document::updateStyle)` (-1.4%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (Document::recalcStyle)` (-1.5%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (Document::rebuildLayoutTree)` (-1.5%)
- `blink_perf.css/ChangeStyleNewRuleInExistingStylesheet_html_1 (ChangeStyleNewRuleInExistingStylesheet)` (-1.9%)
- `blink_perf.css/ChangeStyleNewRuleInExistingStylesheet_html_1 (Document::updateStyle)` (-7.3%)
- `blink_perf.css/ChangeStylePairOfNthChildSelector_html_1 (ChangeStylePairOfNthChildSelector)` (-1.5%)
- `blink_perf.css/ChangeStylePairOfNthChildSelector_html_1 (Document::updateStyle)` (-2.3%)
- `blink_perf.css/ChangeStylePairOfNthChildSelector_html_1 (Document::recalcStyle)` (-1.3%)
- `blink_perf.css/ChangeStylePartialAttributeMatchingSelector_html_1 (ChangeStylePartialAttributeMatchingSelector)` (1.1%)
- `blink_perf.css/ChangeStylePartialAttributeMatchingSelector_html_1 (Document::updateStyle)` (0.7%)
- `blink_perf.css/ChangeStylePartialAttributeMatchingSelector_html_1 (Document::recalcStyle)` (0.7%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeSelector_html_1 (ChangeStyleQualifiedDataAttributeSelector)` (0%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeSelector_html_1 (Document::updateStyle)` (-0.3%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeSelector_html_1 (Document::recalcStyle)` (-0.4%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (ChangeStyleQualifiedDataAttributeWithValueSelector)` (-0.8%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (Document::updateStyle)` (-0.5%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (Document::recalcStyle)` (-0.5%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (Document::rebuildLayoutTree)` (0 ms with it off, 0.006 ms on)
- `blink_perf.css/ChangeStyleShallowTree_html_1 (ChangeStyleShallowTree)` (-0.1%)
- `blink_perf.css/ChangeStyleShallowTree_html_1 (Document::updateStyle)` (-17.9%)
- `blink_perf.css/ChangeStyleShallowTree_html_1 (Document::recalcStyle)` (-21.4%)
- `blink_perf.css/ChangeStyleSingleClassSelector_html_1 (ChangeStyleSingleClassSelector)` (-0.9%)
- `blink_perf.css/ChangeStyleSingleClassSelector_html_1 (Document::updateStyle)` (-2.4%)
- `blink_perf.css/ChangeStyleSingleClassSelector_html_1 (Document::recalcStyle)` (-2.3%)
- `blink_perf.css/ChangeStyleSingleClassSelector_html_1 (Document::rebuildLayoutTree)` (0.006 ms with it off, 0 ms on)
- `blink_perf.css/ChangeStyleSingleNthChildSelector_html_1 (ChangeStyleSingleNthChildSelector)` (0%)
- `blink_perf.css/ChangeStyleSingleNthChildSelector_html_1 (Document::updateStyle)` (-0.5%)
- `blink_perf.css/ChangeStyleSingleNthChildSelector_html_1 (Document::recalcStyle)` (-0.4%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (ChangeStyleSinglePseudoSelector)` (-0.7%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (Document::updateStyle)` (-3.7%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (Document::recalcStyle)` (-1.8%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (Document::rebuildLayoutTree)` (-1.5%)
- `blink_perf.css/ChangeStyleUniversalSelector_html_1 (ChangeStyleUniversalSelector)` (0.9%)
- `blink_perf.css/ChangeStyleUniversalSelector_html_1 (Document::updateStyle)` (1%)
- `blink_perf.css/ChangeStyleUniversalSelector_html_1 (Document::recalcStyle)` (1%)
- `blink_perf.css/ChangeStyleUniversalSelector_html_1 (Document::rebuildLayoutTree)` (0 ms with it off, 0.006 ms on)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeSelector_html_1 (ChangeStyleUnqualifiedDataAttributeSelector)` (-0.8%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeSelector_html_1 (Document::updateStyle)` (0.4%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeSelector_html_1 (Document::recalcStyle)` (0.3%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeSelector_html_1 (Document::rebuildLayoutTree)` (0 ms with it off, 0.007 ms on)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (ChangeStyleUnqualifiedDataAttributeWithValueSelector)` (-0.8%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (Document::updateStyle)` (0.1%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (Document::recalcStyle)` (0.1%)
- `blink_perf.css/ChangeStyleUnrelatedAttributeSelector_html_1 (ChangeStyleUnrelatedAttributeSelector)` (-0.4%)
- `blink_perf.css/ChangeStyleUnrelatedAttributeSelector_html_1 (Document::updateStyle)` (-0.3%)
- `blink_perf.css/ChangeStyleUnrelatedAttributeSelector_html_1 (Document::recalcStyle)` (0.5%)
- `blink_perf.css/ClassDescendantSelector_html_1 (ClassDescendantSelector)` (0.2%)
- `blink_perf.css/ClassInvalidation_html_1 (ClassInvalidation)` (0.1%)
- `blink_perf.css/CSSCountersCreate_html_1 (CSSCountersCreate)` (-0.6%)
- `blink_perf.css/CSSCountersReversedCreate1_html_1 (CSSCountersReversedCreate1)` (-0.4%)
- `blink_perf.css/CSSCountersReversedCreate2_html_1 (CSSCountersReversedCreate2)` (-1.1%)
- `blink_perf.css/CSSCountersReversedCreate3_html_1 (CSSCountersReversedCreate3)` (0.1%)
- `blink_perf.css/CSSLogicalDirection_html_1 (CSSLogicalDirection)` (-1%)
- `blink_perf.css/CSSPropertySetterGetterMethods_html_1 (CSSPropertySetterGetterMethods)` (-0.5%)
- `blink_perf.css/CSSPropertySetterGetter_html_1 (CSSPropertySetterGetter)` (-0%)
- `blink_perf.css/CSSPropertyUpdateValue_html_1 (CSSPropertyUpdateValue)` (-0.4%)
- `blink_perf.css/CSSQuotesCreate_html_1 (CSSQuotesCreate)` (0.1%)
- `blink_perf.css/CustomPropertiesCascade_html_1 (CustomPropertiesCascade)` (-0.9%)
- `blink_perf.css/CustomPropertiesDependency_html_1 (CustomPropertiesDependency)` (0.2%)
- `blink_perf.css/CustomPropertiesIdenticalSets_html_1 (CustomPropertiesIdenticalSets)` (0.5%)
- `blink_perf.css/CustomPropertiesLargeRootSet_html_1 (CustomPropertiesLargeRootSet)` (-2.2%)
- `blink_perf.css/CustomPropertiesNonRootInheritance_html_1 (CustomPropertiesNonRootInheritance)` (0.3%)
- `blink_perf.css/CustomPropertiesPendingSubstitution_html_1 (CustomPropertiesPendingSubstitution)` (-0.8%)
- `blink_perf.css/CustomPropertiesRootInheritance_html_1 (CustomPropertiesRootInheritance)` (1.4%)
- `blink_perf.css/CustomPropertiesVarAlias_html_1 (CustomPropertiesVarAlias)` (-0.3%)
- `blink_perf.css/ExplicitInheritance_html_1 (ExplicitInheritance)` (-0.2%)
- `blink_perf.css/FocusUpdate_html_1 (FocusUpdate)` (-0.4%)
- `blink_perf.css/HasDescendantInAncestorPositionInvalidation_html_1 (HasDescendantInAncestorPositionInvalidation)` (-0%)
- `blink_perf.css/HasDescendantInvalidationAllSubjects_html_1 (HasDescendantInvalidationAllSubjects)` (-0.2%)
- `blink_perf.css/HasDescendantInvalidationMultipleSubjects_html_1 (HasDescendantInvalidationMultipleSubjects)` (-0.3%)
- `blink_perf.css/HasDescendantInvalidationWith1NonMatchingHasRule_html_1 (HasDescendantInvalidationWith1NonMatchingHasRule)` (0.5%)
- `blink_perf.css/HasDescendantInvalidationWithMultipleNonMatchingHasRules_html_1 (HasDescendantInvalidationWithMultipleNonMatchingHasRules)` (0.1%)
- `blink_perf.css/HasDescendantInvalidationWithoutNonMatchingHasRule_html_1 (HasDescendantInvalidationWithoutNonMatchingHasRule)` (0.2%)
- `blink_perf.css/HasDescendantInvalidation_html_1 (HasDescendantInvalidation)` (4.4%)
- `blink_perf.css/HasInvalidationFiltering_html_1 (HasInvalidationFiltering)` (-0.4%)
- `blink_perf.css/HasSiblingDescendantInvalidationAllSubjects_html_1 (HasSiblingDescendantInvalidationAllSubjects)` (0.3%)
- `blink_perf.css/HasSiblingDescendantInvalidation_html_1 (HasSiblingDescendantInvalidation)` (-0.6%)
- `blink_perf.css/HasSiblingInvalidationAllSubjects_html_1 (HasSiblingInvalidationAllSubjects)` (-0%)
- `blink_perf.css/HasSiblingInvalidation_html_1 (HasSiblingInvalidation)` (0%)
- `blink_perf.css/HighlightInheritanceRecalc_html_1 (HighlightInheritanceRecalc)` (0.1%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (HighlightInheritanceSelected)` (-0%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (Document::updateStyle)` (0.3%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (Document::recalcStyle)` (0.3%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (LocalFrameView::RunPaintLifecyclePhase)` (0.2%)
- `blink_perf.css/ImplicitAtScopeInsertion_html_1 (ImplicitAtScopeInsertion)` (0.4%)
- `blink_perf.css/ImplicitAtScope_html_1 (ImplicitAtScope)` (1.1%)
- `blink_perf.css/ImplicitScopeShared_html_1 (ImplicitScopeShared)` (1.1%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (LoadBootstrapBlog)` (1.7%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (CSSParserImpl::parseStyleSheet.parse)` (0.1%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (Document::updateStyle)` (0.2%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (Document::recalcStyle)` (0.2%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (Document::rebuildLayoutTree)` (3.1%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (LoadMaterializeStarterPage)` (0.3%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (CSSParserImpl::parseStyleSheet.parse)` (-0.1%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (Document::updateStyle)` (0.6%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (Document::recalcStyle)` (0.5%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (LoadSemanticPageExample)` (-1.4%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (CSSParserImpl::parseStyleSheet.parse)` (-0.7%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (Document::updateStyle)` (-3%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (Document::recalcStyle)` (-2.7%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (Document::rebuildLayoutTree)` (-3.5%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (MixinInvalidationManyShadows)` (-0.2%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (StyleSheetCollection::updateMixins)` (-0%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (StyleEngine::invalidateMixinDependentTreeScopes)` (0.1%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (StyleSheetContents::rebuildRuleSetForMixins)` (-84.3%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (Document::recalcStyle)` (0%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (MixinInvalidationOneShadow)` (-0.7%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (StyleSheetCollection::updateMixins)` (-0.3%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (StyleEngine::invalidateMixinDependentTreeScopes)` (2.7%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (StyleSheetContents::rebuildRuleSetForMixins)` (-0.9%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (Document::recalcStyle)` (-1.8%)
- `blink_perf.css/MixinUnrelatedStyleChange_html_1 (MixinUnrelatedStyleChange)` (-0.7%)
- `blink_perf.css/MixinUnrelatedStyleChange_html_1 (StyleSheetCollection::updateMixins)` (0.7%)
- `blink_perf.css/MixinUnrelatedStyleChange_html_1 (Document::recalcStyle)` (0.041 ms with it off, 0 ms on)
- `blink_perf.css/ModifySelectorText_html_1 (ModifySelectorText)` (-0.2%)
- `blink_perf.css/NamedContainerLookup_html_1 (NamedContainerLookup)` (1.7%)
- `blink_perf.css/NestingIdentInvalidValue_html_1 (NestingIdentInvalidValue)` (0.7%)
- `blink_perf.css/NestingIdentKnownProperty_html_1 (NestingIdentKnownProperty)` (1.7%)
- `blink_perf.css/NestingIdentLeadingBraces_html_1 (NestingIdentLeadingBraces)` (-0.3%)
- `blink_perf.css/NestingIdentNonProperty_html_1 (NestingIdentNonProperty)` (-0.6%)
- `blink_perf.css/PseudoClassSelectors_html_1 (PseudoClassSelectors)` (0.4%)
- `blink_perf.css/ScrollbarPseudoSelector_html_1 (ScrollbarPseudoSelector)` (1.1%)
- `blink_perf.css/SelectorCountScaling_html_1 (SelectorCountScaling)` (0.2%)

</details>

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No new IPC, parsing of untrusted bytes, or cross-origin data.
- The attribute value is only used as an ID lookup in the element's own tree scope (Element::GetElementAttribute).
- The registry is a Document supplement holding `Member<>` references to connected elements, removed in RemovedFrom; the IdTargetObserver holds a `Member<Document>` and is unregistered when the entry goes; the scheduled microtask binds a WeakPersistent.
- Recursion in the dormancy algorithm is bounded by the cycle path (each element appears at most once on it), so depth is bounded by the number of elements with the attribute.
- Recompute is reentrancy-guarded, runs no script (restyle and disabled-state invalidation only, inside an EventDispatchForbiddenScope), and is deferred to a microtask only when the lifecycle doesn't allow tree mutations; when it runs in the middle of an insertion or removal it only reads the tree, restyles and resets cached disabled state, as a fieldset's disabled change does.
- The dormantchange events and focus moves run from PageAnimator after animation frame callbacks, where script may run; the elements to fire at are copied first and each is checked to be still connected, in the same document and with the attribute before its event.
- Disconnected-tree updates are guarded against reentrancy.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/enabledby-attribute/edge-cases.html`: In "style follows ID changes", hold references to a, b and p instead of finding them again by ID.
  - Why: The test changes the elements' IDs and then looked them up by their old IDs, so it got null and threw before checking anything. All 51 assertions are the same, with the same expected values.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
