# The `enabledby` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 126/126 proposal tests; web_tests: All 11 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/enabledby-attribute`.

Ran 2026-12-31 02:46 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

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
- `wpt_internal/enabledby-attribute/edge-cases.html`
- `wpt_internal/enabledby-attribute/forms.html`
- `wpt_internal/enabledby-attribute/live-updates.html`
- `wpt_internal/enabledby-attribute/idl.html`
- `wpt_internal/enabledby-attribute/events.html`
- `wpt_internal/enabledby-attribute/conditions.html`
- `wpt_internal/enabledby-attribute/accessibility.html`
- `wpt_internal/enabledby-attribute/user-input.html`
- `wpt_internal/enabledby-attribute/trees.html`
- `wpt_internal/enabledby-attribute/focus.html`
- `wpt_internal/enabledby-attribute/rendering.html`

</details>

## Memory safety

**Passed**: 357 tests ran as expected, 5 didn't: 5 of them also fail without the feature.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2026-12-29 16:42 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

398 tests: 355 passed, 36 skipped, 2 expected failures, 5 known failures.

### Didn't pass or didn't run

- `webexposed/element-instance-property-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only ConfirmAttribute, CSSRevealedPseudoClass, EnabledbyAttribute, FormObjects, RevealAttribute, WatchSelector on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: activatesElement, autoCurrent, bindAttrs, closeOpenable, highlight and 88 more, added by collector-element, tabs-element-v2, filterable-select, json-templates, tree-element, openable-attribute, include-element, autosave-attribute, line-numbers, scrollsync-attribute, toggle-button, fielderror-element, format-attribute, link-delegation, matchvalue-attribute, pending-forms, relation-attribute, switch-element, autocurrent-attribute, chart-element, highlight-attribute, iframe-poster, select-multiple, toolbar-element.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This test documents all properties on all element instances.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  [HTML NAMESPACE ELEMENT PROPERTIES]
  namespace http://www.w3.org/1999/xhtml
  &lt;common&gt;
      property ATTRIBUTE_NODE
      property CDATA_SECTION_NODE
      property COMMENT_NODE
      property DOCUMENT_FRAGMENT_NODE
      property DOCUMENT_NODE
      property DOCUMENT_POSITION_CONTAINED_BY
      property DOCUMENT_POSITION_CONTAINS
      property DOCUMENT_POSITION_DISCONNECTED
      property DOCUMENT_POSITION_FOLLOWING
      property DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC</pre>

  </details>
- `external/wpt/html/interaction/focus/sequential-focus-navigation-starting-point.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Focus navigation starting point should be used when it&#39;s a descendant of the focused element.
    assert_equals: Forwards sequential focus navigation should go to BUTTON#button2 expected Element node &lt;button data-next=&quot;&quot; id=&quot;button2&quot; tabindex=&quot;0&quot;&gt;button 2&lt;/... but got Element node &lt;button data-prev=&quot;&quot; id=&quot;button1&quot; tabindex=&quot;0&quot;&gt;button 1&lt;/...
  Harness: the test ran to completion.</pre>

  </details>
- `webexposed/css-property-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only CSSRevealedPseudoClass, EnabledbyAttribute, RevealAttribute on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: event-attribute, event-fire, fit-priority, hit-area, image-placeholder and 12 more, added by scroll-sync, event-state, fit-priority, clearable-attribute, hit-area, image-placeholder-attribute, obstacles, outline-radius, rating-input, switch-element, tooltip-template.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This test documents Blink&#39;s web-exposed CSS properties.
  All changes to this list should go through Blink&#39;s feature review process: http://www.chromium.org/blink#new-features
  [LONGHANDS]
      -webkit-border-horizontal-spacing
      -webkit-border-image
      -webkit-border-vertical-spacing
      -webkit-box-align
      -webkit-box-decoration-break
      -webkit-box-direction
      -webkit-box-flex
      -webkit-box-ordinal-group
      -webkit-box-orient
      -webkit-box-pack
      -webkit-box-reflect
      -webkit-font-smoothing</pre>

  </details>
- `webexposed/global-interface-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only ConfirmAttribute, CSSRevealedPseudoClass, EnabledbyAttribute, FormObjects, RevealAttribute, SelectorObserver, WatchSelector on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: BeforeFilterEvent, query, constructor, CSSAPIRule, display and 119 more, added by tabs-element-v2, switch-element, filterable-select, tree-element, json-templates, external-queries, include-element, openable-attribute, chart-element, collector-element, autosave-attribute, fielderror-element, line-numbers, matchvalue-attribute, pending-forms, scrollsync-attribute, toggle-button, format-attribute, highlight-attribute, link-delegation, relation-attribute, toolbar-element, autocurrent-attribute, iframe-poster, select-multiple.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This test documents all interface attributes and methods on the global window object and element instances.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  [INTERFACES]
  interface AbortController
      attribute @@toStringTag
      getter signal
      method abort
      method constructor
  interface AbortSignal : EventTarget
      static method abort
      static method any
      static method timeout
      attribute @@toStringTag
      getter aborted
      getter onabort</pre>

  </details>
- `webexposed/css-properties-as-js-properties.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only CSSRevealedPseudoClass, EnabledbyAttribute, RevealAttribute on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: eventAttribute, eventFire, fitPriority, hitArea, imagePlaceholder and 12 more, added by scrollsync-attribute, clearable-attribute.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This test (crudely) documents Blink&#39;s web-exposed CSS properties.  All changes to this list should go through Blink&#39;s feature review process: http://www.chromium.org/blink#new-features
  accentColor
  additiveSymbols
  alignContent
  alignItems
  alignSelf
  alignmentBaseline
  all
  anchorName
  anchorScope
  animation
  animationComposition
  animationDelay
  animationDirection
  animationDuration</pre>

  </details>
- `external/wpt/html/interaction/focus/the-autofocus-attribute/update-the-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] &quot;Flush autofocus candidates&quot; should be happen before a scroll event and animation frame callbacks
    assert_array_equals: scroll,animationFrame lengths differ, expected array [&quot;autofocus&quot;, &quot;scroll&quot;, &quot;animationFrame&quot;] length 3, got [&quot;scroll&quot;, &quot;animationFrame&quot;] length 2
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/interaction/focus/document-level-focus-apis/document-has-system-focus.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `wpt_internal/enabledby-attribute/manual/autofill-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-child-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/baseline-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-tel-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-password-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-email-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-url-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-search-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-role-group-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/interaction/focus/focus-02.html`: **skipped**. Chromium's NeverFixTests skips it (`external/wpt/html/interaction/focus/focus-02.html [ Skip ]`)
- `wpt_internal/enabledby-attribute/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-text-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-textarea-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/flexbox-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-div-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/title-attribute-and-empty-legend-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-role-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/role-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-float-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/shadow-dom-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-appearance-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-child-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-visibility-collapse-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-role-presentation-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-abspos-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-visibility-collapse-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/aria-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/multiple-legends-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/grid-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>355 passed</summary>

- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-validationmessage.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-nested-legend.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-001.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-validity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/remove-child-with-focused-disabled-legend-control-crash.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-willvalidate.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/HTMLFieldSetElement.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-003.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-002.xhtml`
- `external/wpt/html/semantics/forms/constraints/radio-group-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeUnderflow-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-customError.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-patternMismatch.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validate.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valid.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-textarea-defaultValue.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeOverflow.html`
- `external/wpt/html/semantics/forms/constraints/inputwillvalidate.html`
- `external/wpt/html/semantics/forms/constraints/input-pattern-dynamic-value.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valueMissing-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/radio-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valid-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/reportValidity-crash.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-stepMismatch.html`
- `external/wpt/html/semantics/forms/constraints/using-form-attribute.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-tooLong.html`
- `external/wpt/html/semantics/forms/constraints/infinite_backtracking.tentative.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-checkValidity.html`
- `external/wpt/html/semantics/forms/constraints/input-number-validity-dynamic-value-no-change.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-reportValidity.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-willValidate.html`
- `external/wpt/html/semantics/forms/constraints/number-input-lang-validationMessage-crash.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-willValidate-datalist.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-typeMismatch.html`
- `external/wpt/html/semantics/forms/constraints/input-maxlength-emoji.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-badInput.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-tooShort.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeOverflow-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeUnderflow.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/disabled.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-radio-group-invalidation.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/required-optional-hidden.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/readwrite-readonly-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/input-checkbox-switch.window.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/focus.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/valid-invalid.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir-bdi-dynamic-ancestor.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/valid-invalid-fieldset-disconnected.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-radio-group.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-002.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir01.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/focus-autofocus.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/required-optional.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/link.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir-html-input-dynamic-text.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-indeterminate.window.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-after-clone.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/inrange-outofrange-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/active-disabled.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir-dynamic.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/enabled.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-radio.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/inrange-outofrange.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/placeholder-shown-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/invalid-after-clone.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/inrange-outofrange-time-reversed.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/default.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/readwrite-readonly.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/autofill.html`
- `external/wpt/html/interaction/focus/tab-table-caption.html?caption-side=bottom`
- `external/wpt/html/interaction/focus/focus-input-type-switch.html`
- `external/wpt/html/interaction/focus/anchor-element-focus-ring.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-after-disabled.html`
- `external/wpt/html/interaction/focus/tab-table-caption.html?caption-side=top`
- `external/wpt/html/interaction/focus/focus-file-input.html`
- `external/wpt/html/interaction/focus/composed.window.html`
- `external/wpt/html/interaction/focus/focus-selection.html`
- `external/wpt/html/interaction/focus/tabindex-focus-flag.html`
- `external/wpt/html/interaction/focus/setSequentialFocusStartingPoint.tentative.html`
- `external/wpt/html/interaction/focus/focus-keyboard-js.html`
- `external/wpt/html/interaction/focus/chrome-object-tab-focus-bug.html`
- `external/wpt/html/interaction/focus/focused-element-move-documents-crash.html`
- `external/wpt/html/interaction/focus/focus-after-attach-shadow-crash.html`
- `external/wpt/html/interaction/focus/focus-01.html`
- `external/wpt/html/interaction/focus/focus-management/focus-event-targets-simple.html`
- `external/wpt/html/interaction/focus/focus-management/focus-event-view.html`
- `external/wpt/html/interaction/focus/focus-management/focus-events.html`
- `external/wpt/html/interaction/focus/document-level-focus-apis/document-level-apis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-first-requirement.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-dialog-excluded.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-top-layer.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/focusgroupstart-tree-pattern.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/feed-role-inference-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-item-elementinternals-nested.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/focusgroupstart-basic.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-popover-excluded.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/home-end-keys.optional.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-owner-elementinternals.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/untraversable-tabindex-minus-one.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/focusgroupstart-scope-owners.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/idl-reflection-v2.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-inner-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/feed-role-inference-owner.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-children.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/none-anywhere-opts-out.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/moves-to-previous-item-and-skips-focusable-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-only-one-item-and-wraps.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/skips-root-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/skips-non-focusgroup-subtree.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/moves-to-previous-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/wraps-successfully.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/skips-root-focusgroup-complex-case.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-only-one-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-outside-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/wraps-successfully-complex-case.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-on-non-focusgroup-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-wrap-when-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-on-focusgroup-root.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/wraps-in-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/does-not-wrap-in-orthogonal-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/does-not-ascend-out-of-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/does-not-wrap-in-orthogonal-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/wraps-in-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/does-not-ascend-out-of-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-dynamic-exclusion.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-owner.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-token-anywhere.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-popover-invoker.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-item-elementinternals-owner-implied.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/idl-reflection.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-item-elementinternals.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/feed-navigation.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/radiogroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/listbox.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/grid.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/tablist.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/toolbar.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/menu.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/none.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/menubar.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/various-element-types.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/deeply-nested-items.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/simple-descendant-test.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/wrapping-with-descendants.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/mixed-content-navigation.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/mixed-ltr-rtl-visual-order.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/horizontal/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/horizontal/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/horizontal/rtl-inline-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-on-focusgroup-root.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-on-non-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/vertical/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/vertical/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/nested-focusgroup-is-item-of-parent.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/rtl-wraps-correctly.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/vertical-writing-mode.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-wrap-when-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/moves-to-next-item-and-skips-non-focusable.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-only-one-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/moves-to-next-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-only-one-item-and-wraps.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/wraps-successfully.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/rtl-direction-reverses-inline.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-outside-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/opt-out-barriers/none-creates-barriers.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/opt-out-barriers/complex-nested-opt-out.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/opt-out-barriers/none-opt-out-direct-child.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/rowspan.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/row-flow-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/col-wrap-and-row-flow.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/css-table.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/col-flow-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/simple-case.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/moves-across-table-sections.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/non-table.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/flows-in-both-axes.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/colspan.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/grid-grammar-conflicts.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/does-not-wrap-or-flow.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/col-wrap-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/wraps-in-both-axes.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/relayout-before-navigation.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/simple-case-with-non-focusable-cell-in-the-center.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/row-wrap-and-col-flow.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/empty-spaces.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/css-table-not-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/row-wrap-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/partial-reordering.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/explicit-visual-reordering.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/flex-visual-order-basic.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/simple-mixed.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/nested-containers.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/fallback-to-dom-order.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/shadow/shadow-nested-scope.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/shadow/shadow-reattach.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/shadow/shadow-items-basic.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-with-priority.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/dynamic-changes.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/guaranteed-tab-stop-priority.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-multi-tab-stop.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/basic-tab-behavior.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/tabindex-minus-one-home-end.optional.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-only-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-scrollable-container.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/memory-behavior.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-tab-escape.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-multiple-in-segment.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/nested-focusgroups.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-with-explicit-optout.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/segment-barrier-tabindex-minus1.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-select.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-contenteditable.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/focusgroupstart-shadow-tabindex.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-text.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/tabindex-minus-one-tab-escape.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-nested-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-range.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-number.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/focusgroup-segments.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/empty-and-non-focusable.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-radio.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-textarea.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-tab-escape-adjacency.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-timing.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-cancelled-by-focus-update.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-moveBefore.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-removal-variants.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-basic.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-iframe.tentative.html`
- `external/wpt/html/interaction/focus/processing-model/preventScroll-nested-scroll-elements.html`
- `external/wpt/html/interaction/focus/processing-model/focus-delegatesFocus-already-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/focus-delegatesFocus-descendant-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/scrollTo-origin-after-focus.html`
- `external/wpt/html/interaction/focus/processing-model/legend.html`
- `external/wpt/html/interaction/focus/processing-model/textarea-scroll-selection.html`
- `external/wpt/html/interaction/focus/processing-model/focus-fixup-rule-disabled.tentative.html`
- `external/wpt/html/interaction/focus/processing-model/focusVisible.html`
- `external/wpt/html/interaction/focus/processing-model/legend-focusable.html`
- `external/wpt/html/interaction/focus/processing-model/focus-delegatesFocus-scroller-already-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/focus-after-preventScroll-focus-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/preventScroll-textarea.html`
- `external/wpt/html/interaction/focus/processing-model/blur-non-focusable.html`
- `external/wpt/html/interaction/focus/processing-model/focus-already-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/focus-not-focusable-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/focusVisible-already-focused.html`
- `external/wpt/html/interaction/focus/processing-model/preventScroll.html`
- `external/wpt/html/interaction/focus/processing-model/focus-fixup-rule-one-no-dialogs.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-positive.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-order.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-negative.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-default-value.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter-frame.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-zero.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/skip-not-fully-active.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/focusable-area-in-top-document.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first-when-later.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-area.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-top.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-nonexistent.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first-when-later-but-before.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/no-cross-origin-autofocus.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/supported-elements.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-on-stable-document.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/same-origin-autofocus.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-valid.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-not-processed-when-top-document-has-focused-element.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-dialog.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/skip-non-focusable.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-in-not-fully-active-document.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/spin-by-blocking-style-sheet.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/no-autofocus-on-changing-input-type.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/skip-another-top-level-browsing-context.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/queue-non-focusable.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/no-sandboxed-automatic-features.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first-reconnected.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-removed-target.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/not-on-first-task.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-empty.html`
- `wpt_internal/enabledby-attribute/live-updates.html`
- `wpt_internal/enabledby-attribute/events.html`
- `wpt_internal/enabledby-attribute/edge-cases.html`
- `wpt_internal/enabledby-attribute/rendering.html`
- `wpt_internal/enabledby-attribute/trees.html`
- `wpt_internal/enabledby-attribute/forms.html`
- `wpt_internal/enabledby-attribute/idl.html`
- `wpt_internal/enabledby-attribute/accessibility.html`
- `wpt_internal/enabledby-attribute/user-input.html`
- `wpt_internal/enabledby-attribute/focus.html`
- `wpt_internal/enabledby-attribute/conditions.html`
- `fast/forms/fieldset/inline-ignored-on-legend.html`
- `fast/forms/fieldset/fieldset-legend-padding-unclipped-fieldset-border.html`
- `fast/forms/fieldset/legend-absolute-position-auto-width.html`
- `fast/forms/fieldset/fieldset-align.html`
- `fast/forms/fieldset/fieldset-with-float.html`
- `fast/forms/fieldset/legend-after-margin-horizontal-writing-mode.html`
- `fast/forms/fieldset/fieldset-type.html`
- `fast/forms/fieldset/fieldset-pseudo-valid-style.html`
- `fast/forms/fieldset/fieldset-name.html`
- `fast/forms/fieldset/legend-after-margin-vertical-writing-mode.html`
- `fast/forms/fieldset/fieldset-width-nostretch-ifspecified.html`
- `fast/forms/fieldset/fieldset-legend-change.html`
- `fast/forms/fieldset/validation-in-fieldset.html`
- `fast/forms/fieldset/fieldset-form-collection-radionode-list.html`
- `fast/forms/fieldset/float-before-fieldset.html`
- `fast/forms/fieldset/fieldset-adoptnode-crash.html`
- `fast/forms/fieldset/fieldset-disabled.html`
- `fast/forms/fieldset/fieldset-crash.html`
- `fast/forms/fieldset/legend-display-none.html`
- `fast/forms/fieldset/legend-margin-with-float.html`
- `fast/forms/fieldset/legend-after-margin-with-before-border-horizontal-mode.html`
- `fast/forms/fieldset/fieldset-custom-scrollbar.html`
- `fast/forms/fieldset/fieldset-disable.html`
- `fast/forms/fieldset/fieldset-shadowdom-crash.html`
- `fast/forms/fieldset/legend-form.html`
- `fast/forms/fieldset/overflow-scroll-interaction.html`
- `fast/forms/fieldset/legend-small-after-margin-before-border-horizontal-mode.html`
- `fast/forms/fieldset/fieldset-elements.html`
- `fast/forms/fieldset/focus-in-fieldset-disabled.html`
- `webexposed/global-interface-listing-platform-specific-dedicated-worker.html`
- `webexposed/feature-policy-features.html`
- `webexposed/intl-date-time-format.html`
- `webexposed/intl-number-format.html`
- `webexposed/global-constructors-attributes.html`
- `webexposed/permissions-attribute.html`
- `webexposed/wake-lock.html`
- `webexposed/global-interface-listing-shared-worker.html`
- `webexposed/internal-properties-should-not-be-exposed.html`
- `webexposed/webkit-focus-ring-exposed-to-quirks-mode.html`
- `webexposed/event-handler-content-attributes.html`
- `webexposed/global-interface-listing-platform-specific-shared-worker.html`
- `webexposed/webkit-focus-ring-not-exposed-to-standards-mode.html`
- `webexposed/global-constructors-attributes-worker.html`
- `webexposed/nonstable-css-properties.html`
- `webexposed/global-interface-listing-dedicated-worker.html`
- `webexposed/web-animations-api.html`
- `webexposed/event-target-in-prototype.html`
- `webexposed/feature-policy-features-platform-specific.html`
- `webexposed/global-interface-listing-platform-specific.html`
- `webexposed/intl-duration-format.html`

</details>

## Regressions

**Passed**: 346 tests ran as expected, 5 didn't: 5 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-29 16:42 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

385 tests: 344 passed, 34 skipped, 2 expected failures, 5 known failures.

### Didn't pass or didn't run

- `webexposed/element-instance-property-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only ConfirmAttribute, CSSRevealedPseudoClass, EnabledbyAttribute, FormObjects, RevealAttribute, WatchSelector on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: activatesElement, autoCurrent, bindAttrs, closeOpenable, highlight and 88 more, added by collector-element, tabs-element-v2, filterable-select, json-templates, tree-element, openable-attribute, include-element, autosave-attribute, line-numbers, scrollsync-attribute, toggle-button, fielderror-element, format-attribute, link-delegation, matchvalue-attribute, pending-forms, relation-attribute, switch-element, autocurrent-attribute, chart-element, highlight-attribute, iframe-poster, select-multiple, toolbar-element.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This test documents all properties on all element instances.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  [HTML NAMESPACE ELEMENT PROPERTIES]
  namespace http://www.w3.org/1999/xhtml
  &lt;common&gt;
      property ATTRIBUTE_NODE
      property CDATA_SECTION_NODE
      property COMMENT_NODE
      property DOCUMENT_FRAGMENT_NODE
      property DOCUMENT_NODE
      property DOCUMENT_POSITION_CONTAINED_BY
      property DOCUMENT_POSITION_CONTAINS
      property DOCUMENT_POSITION_DISCONNECTED
      property DOCUMENT_POSITION_FOLLOWING
      property DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC</pre>

  </details>
- `external/wpt/html/interaction/focus/sequential-focus-navigation-starting-point.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Focus navigation starting point should be used when it&#39;s a descendant of the focused element.
    assert_equals: Forwards sequential focus navigation should go to BUTTON#button2 expected Element node &lt;button data-next=&quot;&quot; id=&quot;button2&quot; tabindex=&quot;0&quot;&gt;button 2&lt;/... but got Element node &lt;button data-prev=&quot;&quot; id=&quot;button1&quot; tabindex=&quot;0&quot;&gt;button 1&lt;/...
  Harness: the test ran to completion.</pre>

  </details>
- `webexposed/css-properties-as-js-properties.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only CSSRevealedPseudoClass, EnabledbyAttribute, RevealAttribute on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: eventAttribute, eventFire, fitPriority, hitArea, imagePlaceholder and 12 more, added by scrollsync-attribute, clearable-attribute.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This test (crudely) documents Blink&#39;s web-exposed CSS properties.  All changes to this list should go through Blink&#39;s feature review process: http://www.chromium.org/blink#new-features
  accentColor
  additiveSymbols
  alignContent
  alignItems
  alignSelf
  alignmentBaseline
  all
  anchorName
  anchorScope
  animation
  animationComposition
  animationDelay
  animationDirection
  animationDuration</pre>

  </details>
- `webexposed/global-interface-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only ConfirmAttribute, CSSRevealedPseudoClass, EnabledbyAttribute, FormObjects, RevealAttribute, SelectorObserver, WatchSelector on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: BeforeFilterEvent, query, constructor, CSSAPIRule, display and 119 more, added by tabs-element-v2, switch-element, filterable-select, tree-element, json-templates, external-queries, include-element, openable-attribute, chart-element, collector-element, autosave-attribute, fielderror-element, line-numbers, matchvalue-attribute, pending-forms, scrollsync-attribute, toggle-button, format-attribute, highlight-attribute, link-delegation, relation-attribute, toolbar-element, autocurrent-attribute, iframe-poster, select-multiple.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This test documents all interface attributes and methods on the global window object and element instances.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  [INTERFACES]
  interface AbortController
      attribute @@toStringTag
      getter signal
      method abort
      method constructor
  interface AbortSignal : EventTarget
      static method abort
      static method any
      static method timeout
      attribute @@toStringTag
      getter aborted
      getter onabort</pre>

  </details>
- `webexposed/css-property-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only CSSRevealedPseudoClass, EnabledbyAttribute, RevealAttribute on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: event-attribute, event-fire, fit-priority, hit-area, image-placeholder and 12 more, added by scroll-sync, event-state, fit-priority, clearable-attribute, hit-area, image-placeholder-attribute, obstacles, outline-radius, rating-input, switch-element, tooltip-template.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This test documents Blink&#39;s web-exposed CSS properties.
  All changes to this list should go through Blink&#39;s feature review process: http://www.chromium.org/blink#new-features
  [LONGHANDS]
      -webkit-border-horizontal-spacing
      -webkit-border-image
      -webkit-border-vertical-spacing
      -webkit-box-align
      -webkit-box-decoration-break
      -webkit-box-direction
      -webkit-box-flex
      -webkit-box-ordinal-group
      -webkit-box-orient
      -webkit-box-pack
      -webkit-box-reflect
      -webkit-font-smoothing</pre>

  </details>
- `external/wpt/html/interaction/focus/the-autofocus-attribute/update-the-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] &quot;Flush autofocus candidates&quot; should be happen before a scroll event and animation frame callbacks
    assert_array_equals: scroll,animationFrame lengths differ, expected array [&quot;autofocus&quot;, &quot;scroll&quot;, &quot;animationFrame&quot;] length 3, got [&quot;scroll&quot;, &quot;animationFrame&quot;] length 2
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/interaction/focus/document-level-focus-apis/document-has-system-focus.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-role-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-visibility-collapse-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/role-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-text-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-search-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-textarea-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-tel-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-child-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-email-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/interaction/focus/focus-02.html`: **skipped**. Chromium's NeverFixTests skips it (`external/wpt/html/interaction/focus/focus-02.html [ Skip ]`)
- `external/wpt/html/semantics/forms/constraints/tooShort-input-password-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-url-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/aria-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-visibility-collapse-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/baseline-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/grid-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-div-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/flexbox-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-appearance-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-child-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-role-group-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/title-attribute-and-empty-legend-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/shadow-dom-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-abspos-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-role-presentation-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-float-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/multiple-legends-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>344 passed</summary>

- `external/wpt/html/semantics/forms/the-fieldset-element/remove-child-with-focused-disabled-legend-control-crash.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-willvalidate.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-validity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-001.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-003.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-002.xhtml`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-validationmessage.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/HTMLFieldSetElement.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-nested-legend.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-tooShort.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valid.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valueMissing-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/inputwillvalidate.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-patternMismatch.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-stepMismatch.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeUnderflow-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-textarea-defaultValue.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-checkValidity.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/reportValidity-crash.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeOverflow-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-willValidate-datalist.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-customError.html`
- `external/wpt/html/semantics/forms/constraints/number-input-lang-validationMessage-crash.html`
- `external/wpt/html/semantics/forms/constraints/input-number-validity-dynamic-value-no-change.html`
- `external/wpt/html/semantics/forms/constraints/using-form-attribute.html`
- `external/wpt/html/semantics/forms/constraints/input-maxlength-emoji.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-badInput.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeUnderflow.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-typeMismatch.html`
- `external/wpt/html/semantics/forms/constraints/radio-group-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeOverflow.html`
- `external/wpt/html/semantics/forms/constraints/radio-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/infinite_backtracking.tentative.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-willValidate.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-reportValidity.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valid-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/input-pattern-dynamic-value.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validate.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-tooLong.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/inrange-outofrange-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/valid-invalid-fieldset-disconnected.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/inrange-outofrange.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-after-clone.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir-bdi-dynamic-ancestor.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-radio-group.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/readwrite-readonly-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-radio.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir01.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/autofill.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-002.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-indeterminate.window.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir-dynamic.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/disabled.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/link.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/readwrite-readonly.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/input-checkbox-switch.window.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/focus.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/placeholder-shown-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/inrange-outofrange-time-reversed.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/required-optional.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/required-optional-hidden.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/invalid-after-clone.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-radio-group-invalidation.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/active-disabled.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/valid-invalid.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/focus-autofocus.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir-html-input-dynamic-text.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/default.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/enabled.html`
- `external/wpt/html/interaction/focus/focus-file-input.html`
- `external/wpt/html/interaction/focus/setSequentialFocusStartingPoint.tentative.html`
- `external/wpt/html/interaction/focus/document-level-focus-apis/document-level-apis.html`
- `external/wpt/html/interaction/focus/focus-management/focus-event-targets-simple.html`
- `external/wpt/html/interaction/focus/focus-management/focus-events.html`
- `external/wpt/html/interaction/focus/focus-management/focus-event-view.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-owner-elementinternals.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/feed-role-inference-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-outside-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/does-not-ascend-out-of-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/wraps-in-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/does-not-wrap-in-orthogonal-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/skips-non-focusgroup-subtree.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/wraps-in-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/does-not-ascend-out-of-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/does-not-wrap-in-orthogonal-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/skips-root-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/wraps-successfully.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-on-focusgroup-root.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/moves-to-previous-item-and-skips-focusable-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/moves-to-previous-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-on-non-focusgroup-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/skips-root-focusgroup-complex-case.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/wraps-successfully-complex-case.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-only-one-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-wrap-when-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-only-one-item-and-wraps.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/focusgroupstart-scope-owners.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/shadow/shadow-items-basic.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/shadow/shadow-nested-scope.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/shadow/shadow-reattach.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/none.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/listbox.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/radiogroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/tablist.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/menubar.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/toolbar.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/grid.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/menu.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/various-element-types.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/deeply-nested-items.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/simple-descendant-test.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/mixed-content-navigation.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/wrapping-with-descendants.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/home-end-keys.optional.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-only-one-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/vertical-writing-mode.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-wrap-when-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-on-focusgroup-root.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/horizontal/rtl-inline-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/horizontal/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/horizontal/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-only-one-item-and-wraps.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/moves-to-next-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/rtl-wraps-correctly.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/moves-to-next-item-and-skips-non-focusable.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/wraps-successfully.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-on-non-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/nested-focusgroup-is-item-of-parent.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/vertical/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/vertical/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/rtl-direction-reverses-inline.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/mixed-ltr-rtl-visual-order.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-outside-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/idl-reflection-v2.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-item-elementinternals-owner-implied.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/feed-navigation.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-item-elementinternals.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/explicit-visual-reordering.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/partial-reordering.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/fallback-to-dom-order.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/simple-mixed.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/nested-containers.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/flex-visual-order-basic.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/does-not-wrap-or-flow.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/colspan.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/row-wrap-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/col-flow-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/css-table-not-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/flows-in-both-axes.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/col-wrap-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/relayout-before-navigation.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/row-flow-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/simple-case-with-non-focusable-cell-in-the-center.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/empty-spaces.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/col-wrap-and-row-flow.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/wraps-in-both-axes.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/row-wrap-and-col-flow.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/grid-grammar-conflicts.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/css-table.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/moves-across-table-sections.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/simple-case.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/rowspan.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/non-table.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/untraversable-tabindex-minus-one.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-text.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-select.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-number.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/nested-focusgroups.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-range.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-contenteditable.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/guaranteed-tab-stop-priority.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/focusgroup-segments.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-radio.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-tab-escape.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-nested-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/segment-barrier-tabindex-minus1.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-with-priority.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/dynamic-changes.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-multi-tab-stop.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/empty-and-non-focusable.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/tabindex-minus-one-home-end.optional.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-textarea.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-tab-escape-adjacency.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/memory-behavior.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-only-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/focusgroupstart-shadow-tabindex.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/basic-tab-behavior.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-with-explicit-optout.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-multiple-in-segment.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-scrollable-container.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/tabindex-minus-one-tab-escape.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/feed-role-inference-owner.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/opt-out-barriers/complex-nested-opt-out.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/opt-out-barriers/none-creates-barriers.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/opt-out-barriers/none-opt-out-direct-child.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-top-layer.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/none-anywhere-opts-out.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-owner.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-dialog-excluded.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-inner-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-item-elementinternals-nested.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/idl-reflection.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-first-requirement.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-popover-excluded.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-dynamic-exclusion.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-token-anywhere.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-popover-invoker.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/focusgroupstart-tree-pattern.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/focusgroupstart-basic.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-children.html`
- `external/wpt/html/interaction/focus/processing-model/blur-non-focusable.html`
- `external/wpt/html/interaction/focus/processing-model/textarea-scroll-selection.html`
- `external/wpt/html/interaction/focus/processing-model/focusVisible.html`
- `external/wpt/html/interaction/focus/processing-model/legend-focusable.html`
- `external/wpt/html/interaction/focus/processing-model/focusVisible-already-focused.html`
- `external/wpt/html/interaction/focus/processing-model/focus-fixup-rule-one-no-dialogs.html`
- `external/wpt/html/interaction/focus/processing-model/scrollTo-origin-after-focus.html`
- `external/wpt/html/interaction/focus/processing-model/focus-after-preventScroll-focus-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/preventScroll.html`
- `external/wpt/html/interaction/focus/processing-model/preventScroll-nested-scroll-elements.html`
- `external/wpt/html/interaction/focus/processing-model/preventScroll-textarea.html`
- `external/wpt/html/interaction/focus/processing-model/focus-not-focusable-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/focus-delegatesFocus-descendant-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/focus-already-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/focus-delegatesFocus-scroller-already-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/legend.html`
- `external/wpt/html/interaction/focus/processing-model/focus-delegatesFocus-already-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/focus-fixup-rule-disabled.tentative.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-order.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-zero.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter-frame.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-default-value.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-positive.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-negative.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter.html`
- `external/wpt/html/interaction/focus/focus-input-type-switch.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-valid.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/focusable-area-in-top-document.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/spin-by-blocking-style-sheet.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/supported-elements.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first-when-later-but-before.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-in-not-fully-active-document.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-area.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-not-processed-when-top-document-has-focused-element.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/no-sandboxed-automatic-features.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/skip-not-fully-active.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/no-autofocus-on-changing-input-type.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-dialog.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first-when-later.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-nonexistent.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/queue-non-focusable.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/not-on-first-task.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first-reconnected.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-on-stable-document.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/skip-another-top-level-browsing-context.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/skip-non-focusable.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-removed-target.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/same-origin-autofocus.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/no-cross-origin-autofocus.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-top.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-empty.html`
- `external/wpt/html/interaction/focus/focus-keyboard-js.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-after-disabled.html`
- `external/wpt/html/interaction/focus/focus-after-attach-shadow-crash.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-removal-variants.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-iframe.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-basic.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-moveBefore.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-cancelled-by-focus-update.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-timing.tentative.html`
- `external/wpt/html/interaction/focus/chrome-object-tab-focus-bug.html`
- `external/wpt/html/interaction/focus/tab-table-caption.html?caption-side=top`
- `external/wpt/html/interaction/focus/focus-01.html`
- `external/wpt/html/interaction/focus/tabindex-focus-flag.html`
- `external/wpt/html/interaction/focus/focus-selection.html`
- `external/wpt/html/interaction/focus/anchor-element-focus-ring.html`
- `external/wpt/html/interaction/focus/focused-element-move-documents-crash.html`
- `external/wpt/html/interaction/focus/tab-table-caption.html?caption-side=bottom`
- `external/wpt/html/interaction/focus/composed.window.html`
- `fast/forms/fieldset/legend-after-margin-vertical-writing-mode.html`
- `fast/forms/fieldset/fieldset-form-collection-radionode-list.html`
- `fast/forms/fieldset/validation-in-fieldset.html`
- `fast/forms/fieldset/legend-absolute-position-auto-width.html`
- `fast/forms/fieldset/fieldset-disable.html`
- `fast/forms/fieldset/legend-form.html`
- `fast/forms/fieldset/fieldset-crash.html`
- `fast/forms/fieldset/float-before-fieldset.html`
- `fast/forms/fieldset/overflow-scroll-interaction.html`
- `fast/forms/fieldset/focus-in-fieldset-disabled.html`
- `fast/forms/fieldset/fieldset-with-float.html`
- `fast/forms/fieldset/fieldset-pseudo-valid-style.html`
- `fast/forms/fieldset/legend-small-after-margin-before-border-horizontal-mode.html`
- `fast/forms/fieldset/fieldset-name.html`
- `fast/forms/fieldset/legend-after-margin-with-before-border-horizontal-mode.html`
- `fast/forms/fieldset/fieldset-custom-scrollbar.html`
- `fast/forms/fieldset/fieldset-type.html`
- `fast/forms/fieldset/fieldset-width-nostretch-ifspecified.html`
- `fast/forms/fieldset/fieldset-legend-change.html`
- `fast/forms/fieldset/fieldset-shadowdom-crash.html`
- `fast/forms/fieldset/fieldset-legend-padding-unclipped-fieldset-border.html`
- `fast/forms/fieldset/inline-ignored-on-legend.html`
- `fast/forms/fieldset/legend-after-margin-horizontal-writing-mode.html`
- `fast/forms/fieldset/legend-display-none.html`
- `fast/forms/fieldset/fieldset-elements.html`
- `fast/forms/fieldset/fieldset-disabled.html`
- `fast/forms/fieldset/fieldset-align.html`
- `fast/forms/fieldset/fieldset-adoptnode-crash.html`
- `fast/forms/fieldset/legend-margin-with-float.html`
- `webexposed/global-interface-listing-dedicated-worker.html`
- `webexposed/feature-policy-features-platform-specific.html`
- `webexposed/wake-lock.html`
- `webexposed/global-interface-listing-platform-specific-shared-worker.html`
- `webexposed/feature-policy-features.html`
- `webexposed/webkit-focus-ring-not-exposed-to-standards-mode.html`
- `webexposed/global-interface-listing-platform-specific-dedicated-worker.html`
- `webexposed/web-animations-api.html`
- `webexposed/permissions-attribute.html`
- `webexposed/global-constructors-attributes.html`
- `webexposed/intl-duration-format.html`
- `webexposed/internal-properties-should-not-be-exposed.html`
- `webexposed/event-handler-content-attributes.html`
- `webexposed/global-interface-listing-shared-worker.html`
- `webexposed/event-target-in-prototype.html`
- `webexposed/nonstable-css-properties.html`
- `webexposed/global-constructors-attributes-worker.html`
- `webexposed/webkit-focus-ring-exposed-to-quirks-mode.html`
- `webexposed/intl-date-time-format.html`
- `webexposed/global-interface-listing-platform-specific.html`
- `webexposed/intl-number-format.html`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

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
