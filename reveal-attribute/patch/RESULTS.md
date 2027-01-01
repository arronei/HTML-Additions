# The `reveal` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 194/194 proposal tests; web_tests: All 12 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/reveal-attribute`.

Ran 2027-01-01 05:43 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

26 tests: 22 passed, 4 skipped.

### Didn't pass or didn't run

- `wpt_internal/reveal-attribute/manual/reveal-button-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/reveal-attribute/manual/password-field-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/reveal-attribute/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/reveal-attribute/manual/masked-field-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>22 passed</summary>

- `reveal-attribute/tests/css.html` (8/8 subtests)
- `reveal-attribute/tests/events.html` (20/20 subtests)
- `reveal-attribute/tests/examples.html` (8/8 subtests)
- `reveal-attribute/tests/hiding.html` (53/53 subtests)
- `reveal-attribute/tests/idl.html` (34/34 subtests)
- `reveal-attribute/tests/listener-exceptions.html` (3/3 subtests)
- `reveal-attribute/tests/masked.html` (57/57 subtests)
- `reveal-attribute/tests/rendering.html` (3/3 subtests)
- `reveal-attribute/tests/type-clipboard.https.html` (3/3 subtests)
- `reveal-attribute/tests/type.html` (5/5 subtests)
- `wpt_internal/reveal-attribute/events.html`
- `wpt_internal/reveal-attribute/hiding.html`
- `wpt_internal/reveal-attribute/idl.html`
- `wpt_internal/reveal-attribute/autofill.html`
- `wpt_internal/reveal-attribute/type-clipboard.https.html`
- `wpt_internal/reveal-attribute/masked.html`
- `wpt_internal/reveal-attribute/examples.html`
- `wpt_internal/reveal-attribute/edge-cases.html`
- `wpt_internal/reveal-attribute/type.html`
- `wpt_internal/reveal-attribute/listener-exceptions.html`
- `wpt_internal/reveal-attribute/rendering.html`
- `wpt_internal/reveal-attribute/css.html`

</details>

## Memory safety

**Passed**: 436 tests ran as expected, 22 didn't: 22 of them also fail without the feature.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2026-12-29 18:02 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

466 tests: 435 passed, 8 skipped, 1 expected failure, 22 known failures.

### Didn't pass or didn't run

- `fast/forms/text/text-input-vertical-lr.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210DB50 URL: about:blank?reset-web-test</pre>

  </details>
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
- `fast/forms/text/input-appearance-focus.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02107B90 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-text-scroll-left-on-blur.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02109338 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/text-font-height-mismatch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [39792:16016:1229/092041.701:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:17] ..\..\third_party\skia\src\ports\SkTypeface_win_dw.cpp(325) : error 0x80004002: 
  [39792:16016:1229/092041.701:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:34] No such interface supported
  There are 1 documents currently alive:
  - Document 00007EBC02104018 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-text-click-inside.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02110CC8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-appearance-selection.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210A1B8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/text-input-vertical-rl.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210A550 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-appearance-default-bkcolor.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02110690 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/text-input-autofilled.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210B608 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-appearance-bkcolor.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02103620 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-no-renderer.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210D1B8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-text-self-emptying-click.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C021035B8 URL: about:blank?reset-web-test</pre>

  </details>
- `webexposed/css-property-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only CSSRevealedPseudoClass, RevealAttribute on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: event-attribute, event-fire, fit-priority, hit-area, image-placeholder and 12 more, added by scroll-sync, event-state, fit-priority, clearable-attribute, hit-area, image-placeholder-attribute, obstacles, outline-radius, rating-input, switch-element, tooltip-template.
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
- `webexposed/css-properties-as-js-properties.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only CSSRevealedPseudoClass, RevealAttribute on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: eventAttribute, eventFire, fitPriority, hitArea, imagePlaceholder and 12 more, added by scrollsync-attribute, clearable-attribute.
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
- `fast/forms/search/search-rtl.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E840210B840 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/search/search-display-none-cancel-button.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402110FA0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur-with-click.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Checkboxes should clear :active when the user tabs away from them while pressing it with a pointing device
    assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Radios should clear :active when the user tabs away from them while pressing it with a pointing device
    assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Checkboxes should clear :active when the user tabs away from them while pressing the parent label with a pointing device
    assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Radios should clear :active when the user tabs away from them while pressing the parent label with a pointing device
    assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Checkboxes should clear :active when the user tabs away from them while pressing the following label with a pointing device
    assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Radios should clear :active when the user tabs away from them while pressing the following label with a pointing device
    assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-drag.optional.window.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Dragging the thumb to the other end and releasing outside the switch toggles it
    assert_true: expected true got false
  [FAIL] Dragging the thumb of a switch that is on to the other end and releasing outside the switch toggles it
    assert_false: expected false got true
  [FAIL] Dragging the thumb to the other end and back does not fire a click event
    assert_false: expected false got true
  [FAIL] Setting checked during a drag stops the drag
    assert_true: expected true got false
  [FAIL] Dragging the thumb of a right-to-left switch from right to left toggles it
    assert_true: expected true got false
  [FAIL] Dragging the thumb of a vertical switch from top to bottom toggles it
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/click-user-gesture.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `fast/forms/text/input-text-click-outside.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C021070E8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-02.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02103B10 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/reveal-attribute/manual/reveal-button-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/reveal-attribute/manual/masked-field-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/reveal-attribute/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/reveal-attribute/manual/password-field-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/disabled-click-picker-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/event-select-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/selection-pointer.html`: **skipped**. Chromium's TestExpectations skips it: Disable top flakes trigger step failure on builders (`crbug.com/1386214 [ Win ] external/wpt/html/semantics/forms/the-input-element/selection-pointer.html [ Skip Timeout ]`)
- `external/wpt/html/semantics/forms/the-input-element/file-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>435 passed</summary>

- `external/wpt/html/semantics/forms/the-input-element/text.html`
- `external/wpt/html/semantics/forms/the-input-element/email-value-idn.html`
- `external/wpt/html/semantics/forms/the-input-element/time-2.html`
- `external/wpt/html/semantics/forms/the-input-element/color-attributes.window.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/button.html`
- `external/wpt/html/semantics/forms/the-input-element/input-labels.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-dirty-flag.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-user-gesture.html`
- `external/wpt/html/semantics/forms/the-input-element/number-does-not-render-if-invalid-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-list.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/date-readonly-keyboard.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-float.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-being-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/defaultValue-clobbering.html`
- `external/wpt/html/semantics/forms/the-input-element/week.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-nonexistent.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden-charset-case-sensitive.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner-reset.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validity.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/date-time-with-trusted-types.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-in-keypress-listener.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-keyboard-navigation-order.html`
- `external/wpt/html/semantics/forms/the-input-element/password.html`
- `external/wpt/html/semantics/forms/the-input-element/time.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-file-to-text-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode.html`
- `external/wpt/html/semantics/forms/the-input-element/selection.html`
- `external/wpt/html/semantics/forms/the-input-element/cloning-steps.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/image-width-height.html`
- `external/wpt/html/semantics/forms/the-input-element/selection-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/large-step-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/password-delete-space.html`
- `external/wpt/html/semantics/forms/the-input-element/checked.xhtml`
- `external/wpt/html/semantics/forms/the-input-element/input-type-number-rtl-invalid-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-defaultIndeterminate.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/search_input.html`
- `external/wpt/html/semantics/forms/the-input-element/input-whitespace.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-cr.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-prevented-default.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-same-type.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-realignment.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-double-activate-pseudo.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-during-activation-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/input-form-detach-style-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-remove-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-disconnected-group-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-empty-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/color.html`
- `external/wpt/html/semantics/forms/the-input-element/color.window.html`
- `external/wpt/html/semantics/forms/the-input-element/dynamic-value-update.html`
- `external/wpt/html/semantics/forms/the-input-element/file-input-reset-shared-file-list.html`
- `external/wpt/html/semantics/forms/the-input-element/input-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-cross-origin-iframe.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-03.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-crlf.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder.html`
- `external/wpt/html/semantics/forms/the-input-element/input-seconds-leading-zeroes.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-first-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/image-click-form-data.html`
- `external/wpt/html/semantics/forms/the-input-element/clone.html`
- `external/wpt/html/semantics/forms/the-input-element/files.html`
- `external/wpt/html/semantics/forms/the-input-element/input-willvalidate.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength-number.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/range-drag-after-selection.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/required_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/input-validationmessage.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-nan.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-null.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-input-cancel.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-file-input-click-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-checked.html`
- `external/wpt/html/semantics/forms/the-input-element/range-2.html`
- `external/wpt/html/semantics/forms/the-input-element/input-height.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-multiple-selected.html`
- `external/wpt/html/semantics/forms/the-input-element/range-touch-events-without-touches-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-importNode-to-detached-document-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-text-overflow-ellipsis-scroll.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-button.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password-when-parent-has-spellcheck-attr-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password.html`
- `external/wpt/html/semantics/forms/the-input-element/range-restore-oninput-onchange-event.https.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-added-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/time-datalist-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/range-list-duplicate-id-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/number-renders-even-if-invalid-typed.html`
- `external/wpt/html/semantics/forms/the-input-element/range-remove-on-mousedown.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/number-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/input-disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/range-setattribute-value.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-05.html`
- `external/wpt/html/semantics/forms/the-input-element/telephone.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-reentrant-blur.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/email.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local.html`
- `external/wpt/html/semantics/forms/the-input-element/number-lang-change.html`
- `external/wpt/html/semantics/forms/the-input-element/auto-direction-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-trailing-zeros.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-01.html`
- `external/wpt/html/semantics/forms/the-input-element/input-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focused-and-scrolled-into-view.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-does-not-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-02.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-disabled-readonly.html`
- `external/wpt/html/semantics/forms/the-input-element/change-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/invalid-datalist-options-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/number.html`
- `external/wpt/html/semantics/forms/the-input-element/date.html`
- `external/wpt/html/semantics/forms/the-input-element/range.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepup.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-activation.window.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/input-width.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/radio.html`
- `external/wpt/html/semantics/forms/the-input-element/image01.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-text-to-file-to-text.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/number-constraint-validation.html`
- `external/wpt/html/semantics/forms/the-input-element/time-focus-dynamic-value-change.html`
- `external/wpt/html/semantics/forms/the-input-element/reset.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-focusable-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-groupname-case.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/minlength.html`
- `external/wpt/html/semantics/forms/the-input-element/email-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-add-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-untrusted-event.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-04.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/valueMode-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-submit.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update-no-value.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/input-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch.window.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/month.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/disabled-attempt-focus-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/radio-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/range-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-morphed.html`
- `external/wpt/html/semantics/forms/the-input-element/url.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/default-type.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute_v_flag.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-value-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/change-to-empty-value.html`
- `external/wpt/html/semantics/forms/the-input-element/number-invalid-scientific-key-events.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `wpt_internal/reveal-attribute/autofill.html`
- `wpt_internal/reveal-attribute/type.html`
- `wpt_internal/reveal-attribute/idl.html`
- `wpt_internal/reveal-attribute/events.html`
- `wpt_internal/reveal-attribute/listener-exceptions.html`
- `wpt_internal/reveal-attribute/css.html`
- `wpt_internal/reveal-attribute/rendering.html`
- `wpt_internal/reveal-attribute/edge-cases.html`
- `wpt_internal/reveal-attribute/hiding.html`
- `wpt_internal/reveal-attribute/examples.html`
- `wpt_internal/reveal-attribute/type-clipboard.https.html`
- `wpt_internal/reveal-attribute/masked.html`
- `fast/forms/search/search-click-in-placeholder.html`
- `fast/forms/search/search-cancel-button-mouseup.html`
- `fast/forms/search/search-broken-by-container-style.html`
- `fast/forms/search/search-shaking-text.html`
- `fast/forms/search/search-appearance-vertical-rl.html`
- `fast/forms/search/searchfield-heights.html`
- `fast/forms/search/search-cancel-button-style-sharing.html`
- `fast/forms/search/search-type-change-crash.html`
- `fast/forms/search/search-setrangetext.html`
- `fast/forms/search/search-hide-decoration-container-crash.html`
- `fast/forms/search/search-results-attribute.html`
- `fast/forms/search/search-scroll-hidden-decoration-container-crash.html`
- `fast/forms/search/search-dialog-escape.html`
- `fast/forms/search/search-cancel-button-vertical.html`
- `fast/forms/search/search-hide-cancel-on-cancel.html`
- `fast/forms/search/search-autoscroll-hidden-decoration-container-crash.html`
- `fast/forms/search/search-cancel-button-events.html`
- `fast/forms/search/search-abs-pos-cancel-button.html`
- `fast/forms/search/input-search-press-escape-key.html`
- `fast/forms/search/search-vertical-alignment.html`
- `fast/forms/search/search-delete-while-cancel-button-clicked.html`
- `fast/forms/search/search-zoomed.html`
- `fast/forms/search/search-change-type-before-onsearch.html`
- `fast/forms/search/search-content-url-crash.html`
- `fast/forms/search/search-setrangetext-noevents.html`
- `fast/forms/search/disabled-search-input.html`
- `fast/forms/search/search-cancel-in-invisible-elements.html`
- `fast/forms/search/search-hidden-cancel-button.html`
- `fast/forms/search/search-disabled-readonly.html`
- `fast/forms/search/abspos-cancel-button-crash.html`
- `fast/forms/search/search-appearance-vertical-lr.html`
- `fast/forms/search/search-transformed.html`
- `fast/forms/search/search-appearance-cancel-button-transform.html`
- `fast/forms/search/search-placeholder-value-changed.html`
- `fast/forms/search/search-change-type-onsearch.html`
- `fast/forms/search/intrinsic-search-width-with-decoration-border-padding.html`
- `fast/forms/password/password-non-empty.html`
- `fast/forms/password/password-script.html`
- `fast/forms/password/password-placeholder-text-security.html`
- `fast/forms/password/password-small-size-alt-f8.html`
- `fast/forms/password/password-eye-icon-zoom-4x.html`
- `fast/forms/password/password-eye-icon-zoom-0.5x.html`
- `fast/forms/password/password-doubleclick-selection.html`
- `fast/forms/password/password-mismatched_glyph.html`
- `fast/forms/password/password-eye-icon-font-size-4px.html`
- `fast/forms/password/password-small-size.html`
- `fast/forms/password/password-eye-icon-font-size-48px.html`
- `fast/forms/password/password-losing-focus.html`
- `fast/forms/password/password-alt-f8-twice.html`
- `fast/forms/password/password-alt-f8.html`
- `fast/forms/password/password-no-reveal-button.html`
- `fast/forms/password/password-with-csp.html`
- `fast/forms/password/password-length-emoji.html`
- `fast/forms/text/textfield-focus-out.html`
- `fast/forms/text/text-field-sizing-caret.html`
- `fast/forms/text/input-appearance-readonly.html`
- `fast/forms/text/input-text-double-click.html`
- `fast/forms/text/input-appearance-autocomplete.html`
- `fast/forms/text/input-appearance-autocomplete-with-initial-value.html`
- `fast/forms/text/placeholder-set-attribute.html`
- `fast/forms/text/input-placeholder-paint-order-2.html`
- `fast/forms/text/text-focus-into-view.html`
- `fast/forms/text/textfield-outline.html`
- `fast/forms/text/input-baseline.html`
- `fast/forms/text/input-placeholder-visibility-3.html`
- `fast/forms/text/text-window-lost-focus-change-event.html`
- `fast/forms/text/input-appearance-autofill-ignoring-font-feature-settings.html`
- `fast/forms/text/input-set-value-on-blur.html`
- `fast/forms/text/input-element-attach-crash.html`
- `fast/forms/text/text-change-event-after-clear-in-submit.html`
- `fast/forms/text/textfield-inside-anchor.html`
- `fast/forms/text/input-placeholder-visibility-2.html`
- `fast/forms/text/input-readonly-focus.html`
- `fast/forms/text/input-readonly-empty.html`
- `fast/forms/text/placeholder-with-positioned-element.html`
- `fast/forms/text/input-table.html`
- `fast/forms/text/input-appearance-scroll-size.html`
- `fast/forms/text/textinput-not-fired-on-enter-in-input.html`
- `fast/forms/text/textfield-drag-into-disabled.html`
- `fast/forms/text/input-appearance-autofill-value-after-suggested-value-with-placeholder.html`
- `fast/forms/text/input-select-webkit-user-select-none.html`
- `fast/forms/text/text-reset-click-delete-text-change-event.html`
- `fast/forms/text/text-appearance-datalist.html`
- `fast/forms/text/input-selection-hidden.html`
- `fast/forms/text/text-placeholder-whitespace-only.html`
- `fast/forms/text/input-spaces.html`
- `fast/forms/text/pattern.html`
- `fast/forms/text/input-appearance-preventDefault.html`
- `fast/forms/text/input-appearance-elementFromPoint.html`
- `fast/forms/text/placeholder-set-value.html`
- `fast/forms/text/input-readonly-focus-ring.html`
- `fast/forms/text/input-live-pseudo-selectors.html`
- `fast/forms/text/textfield-overflow-by-value-update.html`
- `fast/forms/text/input-placeholder-paint-order.html`
- `fast/forms/text/input-placeholder-visibility-1.html`
- `fast/forms/text/opaque-range-highlight.html`
- `fast/forms/text/input-appearance-autofill-ignoring-first-line.html`
- `fast/forms/text/input-text-word-wrap.html`
- `fast/forms/text/text-select-disabled.html`
- `fast/forms/text/input-text-drag-down.html`
- `fast/forms/text/input-baseline-overflow.html`
- `fast/forms/text/text-dir-auto-with-placeholder.html`
- `fast/forms/text/placeholder-and-default-value.html`
- `fast/forms/text/textarea-appearance-autocomplete-suggestion-maxlength.html`
- `fast/forms/text/input-appearance-disabled.html`
- `fast/forms/text/input-placeholder-text-indent.html`
- `fast/forms/text/text-appearance-datalist-dynamic.html`
- `fast/forms/text/textfield-onchange-deletion.html`
- `fast/forms/text/placeholder-dom-property.html`
- `fast/forms/text/text-field-sizing-autofill.html`
- `fast/forms/text/placeholder-wrongly-placed-if-too-tall.html`
- `fast/forms/text/input-appearance-autocomplete-suggested-value-over-placeholder-value.html`
- `fast/forms/text/input-text-maxlength.html`
- `fast/forms/text/input-readonly-autoscroll.html`
- `fast/forms/text/input-appearance-autocomplete-empty-suggested-value-after-suggested-value.html`
- `fast/forms/text/input-paste-undo.html`
- `fast/forms/text/input-appearance-autocomplete-very-long-value.html`
- `fast/forms/text/input-appearance-autocomplete-suggestion-maxlength.html`
- `fast/forms/text/password-input-suggested-value-appearance.html`
- `fast/forms/text/text-placeholder-inserthtml.html`
- `fast/forms/text/text-padding-dynamic-change.html`
- `fast/forms/text/input-text-enter.html`
- `fast/forms/text/input-appearance-autocomplete-fill-value-after-suggested-value.html`
- `fast/forms/text/textfield-focus-ring.html`
- `fast/forms/text/input-first-letter-edit.html`
- `fast/forms/text/text-change-event-after-updating-default.html`
- `fast/forms/text/input-delete.html`
- `fast/forms/text/input-width.html`
- `fast/forms/text/input-hit-test-border.html`
- `fast/forms/text/input-set-composition-scroll.html`
- `fast/forms/text/input-setvalue-selection.html`
- `fast/forms/text/input-placeholder-layout-view.html`
- `fast/forms/text/text-placeholder-in-flexbox.html`
- `fast/forms/text/placeholder-pseudo-style.html`
- `fast/forms/text/input-appearance-autocomplete-suggested-value-when-underlying-placeholder-is-removed.html`
- `fast/forms/text/text-update-datalist-while-focused.html`
- `fast/forms/text/input-appearance-autofill-after-js-reset.html`
- `fast/forms/text/input-text-option-delete.html`
- `fast/forms/text/textfield-no-linebreak.html`
- `fast/forms/text/input-tab-shows-caret.html`
- `fast/forms/text/text-reset.html`
- `fast/forms/text/text-field-setvalue-crash.html`
- `fast/forms/text/text-selection-after-type-change.html`
- `fast/forms/text/text-input-event.html`
- `fast/forms/text/input-implicit-length-limit.html`
- `fast/forms/text/placeholder-abort-crash.html`
- `fast/forms/text/input-text-paste-maxlength.html`
- `fast/forms/text/opaque-range-highlight-after-disconnect.html`
- `fast/forms/text/placeholder-crash-with-scrollbar-corner.html`
- `fast/forms/text/text-height-grow.html`
- `fast/forms/text/input-field-text-truncated.html`
- `fast/forms/text/text-set-selection-crash.html`
- `fast/forms/text/text-lineheight-centering.html`
- `fast/forms/text/input-appearance-scroll-size-mocked.html`
- `fast/forms/text/input-zero-width.html`
- `fast/forms/text/textfield-overflow.html`
- `fast/forms/text/input-appearance-maxlength.html`
- `fast/forms/text/text-select-noscroll.html`
- `fast/forms/text/input-changing-value.html`
- `fast/forms/text/input-readonly-dimmed.html`
- `fast/forms/text/input-double-click-selection-gap-bug.html`
- `fast/forms/text/input-disabled-color.html`
- `fast/forms/text/text-inner-overflow.html`
- `fast/forms/text/input-appearance-visibility.html`
- `fast/forms/text/input-appearance-offset-size.html`
- `fast/forms/text/text-appearance-basic.html`
- `fast/forms/text/input-maxlength-ime-completed.html`
- `fast/forms/text/input-appearance-width.html`
- `fast/forms/text/input-appearance-scroll-position.html`
- `fast/forms/text/input-maxlength-ime-preedit.html`
- `fast/forms/text/input-select-on-click.html`
- `fast/forms/text/text-select-invisible.html`
- `webexposed/global-interface-listing-shared-worker.html`
- `webexposed/global-interface-listing-platform-specific-shared-worker.html`
- `webexposed/global-interface-listing-dedicated-worker.html`
- `webexposed/webkit-focus-ring-not-exposed-to-standards-mode.html`
- `webexposed/global-interface-listing-platform-specific.html`
- `webexposed/web-animations-api.html`
- `webexposed/intl-number-format.html`
- `webexposed/global-constructors-attributes.html`
- `webexposed/feature-policy-features-platform-specific.html`
- `webexposed/event-target-in-prototype.html`
- `webexposed/global-interface-listing-platform-specific-dedicated-worker.html`
- `webexposed/permissions-attribute.html`
- `webexposed/intl-date-time-format.html`
- `webexposed/event-handler-content-attributes.html`
- `webexposed/intl-duration-format.html`
- `webexposed/global-constructors-attributes-worker.html`
- `webexposed/internal-properties-should-not-be-exposed.html`
- `webexposed/webkit-focus-ring-exposed-to-quirks-mode.html`
- `webexposed/feature-policy-features.html`
- `webexposed/wake-lock.html`
- `webexposed/nonstable-css-properties.html`

</details>

## Regressions

**Passed**: 424 tests ran as expected, 22 didn't: 21 of them also fail without the feature. 1 is flaky in Chromium with or without the patch.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-29 18:02 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

450 tests: 423 passed, 4 skipped, 1 expected failure, 21 known failures, 1 flaky in Chromium.

### Didn't pass or didn't run

- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-drag.optional.window.html`: **flaky in Chromium** (FAIL FAIL FAIL PASS). Fails now and then with or without this patch: 228 of 300 runs with the feature on, 226 of 300 with it off, 202 of 300 in plain Chromium. Checked December 30, 2026.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Dragging the thumb to the other end and releasing outside the switch toggles it
    assert_true: expected true got false
  [FAIL] Dragging the thumb of a switch that is on to the other end and releasing outside the switch toggles it
    assert_false: expected false got true
  [FAIL] Dragging the thumb to the other end and back does not fire a click event
    assert_false: expected false got true
  [FAIL] Setting checked during a drag stops the drag
    assert_true: expected true got false
  [FAIL] Dragging the thumb of a right-to-left switch from right to left toggles it
    assert_true: expected true got false
  [FAIL] Dragging the thumb of a vertical switch from top to bottom toggles it
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `fast/forms/text/input-appearance-default-bkcolor.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001C5402106FF8 URL: about:blank?reset-web-test</pre>

  </details>
- `webexposed/css-properties-as-js-properties.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only CSSRevealedPseudoClass, RevealAttribute on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: eventAttribute, eventFire, fitPriority, hitArea, imagePlaceholder and 12 more, added by scrollsync-attribute, clearable-attribute.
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
- `fast/forms/text/input-text-scroll-left-on-blur.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000052DC0210AE20 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-appearance-bkcolor.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000052DC021143E0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/text-input-vertical-lr.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000052DC021143E8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-text-click-inside.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000052DC0210E850 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-appearance-focus.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000052DC0210B528 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/text-input-autofilled.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000052DC021036A0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/text-input-vertical-rl.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000052DC02105938 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/text-font-height-mismatch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [43480:26044:1229/085029.914:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:17] ..\..\third_party\skia\src\ports\SkTypeface_win_dw.cpp(325) : error 0x80004002: 
  [43480:26044:1229/085029.914:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:34] No such interface supported
  There are 1 documents currently alive:
  - Document 00001C540210F368 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-no-renderer.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001C5402103498 URL: about:blank?reset-web-test</pre>

  </details>
- `webexposed/css-property-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only CSSRevealedPseudoClass, RevealAttribute on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: event-attribute, event-fire, fit-priority, hit-area, image-placeholder and 12 more, added by scroll-sync, event-state, fit-priority, clearable-attribute, hit-area, image-placeholder-attribute, obstacles, outline-radius, rating-input, switch-element, tooltip-template.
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
- `fast/forms/text/input-text-click-outside.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001C5402103528 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-appearance-selection.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001C540210DFA0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/text/input-text-self-emptying-click.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001C54021051F0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/search/search-display-none-cancel-button.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000030640210E180 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/search/search-rtl.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000306402112F48 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/click-user-gesture.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur-with-click.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Checkboxes should clear :active when the user tabs away from them while pressing it with a pointing device
    assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Radios should clear :active when the user tabs away from them while pressing it with a pointing device
    assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Checkboxes should clear :active when the user tabs away from them while pressing the parent label with a pointing device
    assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Radios should clear :active when the user tabs away from them while pressing the parent label with a pointing device
    assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Checkboxes should clear :active when the user tabs away from them while pressing the following label with a pointing device
    assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Radios should clear :active when the user tabs away from them while pressing the following label with a pointing device
    assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  Harness: the test ran to completion.</pre>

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
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-02.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000E1C02112250 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/selection-pointer.html`: **skipped**. Chromium's TestExpectations skips it: Disable top flakes trigger step failure on builders (`crbug.com/1386214 [ Win ] external/wpt/html/semantics/forms/the-input-element/selection-pointer.html [ Skip Timeout ]`)
- `external/wpt/html/semantics/forms/the-input-element/file-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/event-select-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/disabled-click-picker-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>423 passed</summary>

- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/color.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password-when-parent-has-spellcheck-attr-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/range.html`
- `external/wpt/html/semantics/forms/the-input-element/range-setattribute-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-height.html`
- `external/wpt/html/semantics/forms/the-input-element/input-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-01.html`
- `external/wpt/html/semantics/forms/the-input-element/input-whitespace.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-remove-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/dynamic-value-update.html`
- `external/wpt/html/semantics/forms/the-input-element/clone.html`
- `external/wpt/html/semantics/forms/the-input-element/number-renders-even-if-invalid-typed.html`
- `external/wpt/html/semantics/forms/the-input-element/auto-direction-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-duplicate-id-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/change-to-empty-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-02.html`
- `external/wpt/html/semantics/forms/the-input-element/range-remove-on-mousedown.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-trailing-zeros.html`
- `external/wpt/html/semantics/forms/the-input-element/number.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur.html`
- `external/wpt/html/semantics/forms/the-input-element/reset.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-morphed.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-value.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/url.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/defaultValue-clobbering.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-05.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-empty-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/required_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-defaultIndeterminate.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/radio.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-reentrant-blur.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/type-change-file-to-text-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-attempt-focus-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/input-willvalidate.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-activation.window.html`
- `external/wpt/html/semantics/forms/the-input-element/invalid-datalist-options-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-checked.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update-no-value.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-input-cancel.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown.html`
- `external/wpt/html/semantics/forms/the-input-element/range-2.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/range-list-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/date.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/text.html`
- `external/wpt/html/semantics/forms/the-input-element/time-2.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-add-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password.html`
- `external/wpt/html/semantics/forms/the-input-element/button.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-untrusted-event.html`
- `external/wpt/html/semantics/forms/the-input-element/input-form-detach-style-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/minlength.html`
- `external/wpt/html/semantics/forms/the-input-element/input-seconds-leading-zeroes.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/disabled-file-input-click-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch.window.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-prevented-default.html`
- `external/wpt/html/semantics/forms/the-input-element/image01.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/input-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-value-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/time-focus-dynamic-value-change.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepup.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-disconnected-group-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-null.html`
- `external/wpt/html/semantics/forms/the-input-element/week.html`
- `external/wpt/html/semantics/forms/the-input-element/input-list.html`
- `external/wpt/html/semantics/forms/the-input-element/input-labels.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-crlf.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/email-value-idn.html`
- `external/wpt/html/semantics/forms/the-input-element/password.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-user-gesture.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-multiple-selected.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-cr.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-keyboard-navigation-order.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-text-to-file-to-text.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-in-keypress-listener.html`
- `external/wpt/html/semantics/forms/the-input-element/email-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/date-time-with-trusted-types.html`
- `external/wpt/html/semantics/forms/the-input-element/image-click-form-data.html`
- `external/wpt/html/semantics/forms/the-input-element/range-restore-oninput-onchange-event.https.html`
- `external/wpt/html/semantics/forms/the-input-element/checked.xhtml`
- `external/wpt/html/semantics/forms/the-input-element/input-type-button.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength-number.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-during-activation-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/number-lang-change.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/date-readonly-keyboard.html`
- `external/wpt/html/semantics/forms/the-input-element/range-drag-after-selection.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-added-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-float.html`
- `external/wpt/html/semantics/forms/the-input-element/color.window.html`
- `external/wpt/html/semantics/forms/the-input-element/file-input-reset-shared-file-list.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-being-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/selection-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/range-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-input-element/month.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode.html`
- `external/wpt/html/semantics/forms/the-input-element/cloning-steps.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-submit.html`
- `external/wpt/html/semantics/forms/the-input-element/password-delete-space.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-double-activate-pseudo.html`
- `external/wpt/html/semantics/forms/the-input-element/email.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-03.html`
- `external/wpt/html/semantics/forms/the-input-element/number-constraint-validation.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-cross-origin-iframe.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/time.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-groupname-case.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden-charset-case-sensitive.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-dirty-flag.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-focusable-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/number-invalid-scientific-key-events.html`
- `external/wpt/html/semantics/forms/the-input-element/input-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/input-disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-does-not-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/files.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/input-type-number-rtl-invalid-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/telephone.html`
- `external/wpt/html/semantics/forms/the-input-element/range-touch-events-without-touches-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validationmessage.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-disabled-readonly.html`
- `external/wpt/html/semantics/forms/the-input-element/number-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/input-width.html`
- `external/wpt/html/semantics/forms/the-input-element/input-importNode-to-detached-document-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner-reset.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validity.html`
- `external/wpt/html/semantics/forms/the-input-element/search_input.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-nonexistent.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focused-and-scrolled-into-view.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-04.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-first-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-realignment.html`
- `external/wpt/html/semantics/forms/the-input-element/change-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/selection.html`
- `external/wpt/html/semantics/forms/the-input-element/number-does-not-render-if-invalid-value.html`
- `external/wpt/html/semantics/forms/the-input-element/color-attributes.window.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute_v_flag.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden.html`
- `external/wpt/html/semantics/forms/the-input-element/default-type.html`
- `external/wpt/html/semantics/forms/the-input-element/time-datalist-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-same-type.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/image-width-height.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime.html`
- `external/wpt/html/semantics/forms/the-input-element/input-text-overflow-ellipsis-scroll.html`
- `external/wpt/html/semantics/forms/the-input-element/large-step-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-nan.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `fast/forms/search/search-transformed.html`
- `fast/forms/search/search-appearance-vertical-rl.html`
- `fast/forms/search/search-results-attribute.html`
- `fast/forms/search/search-autoscroll-hidden-decoration-container-crash.html`
- `fast/forms/search/search-vertical-alignment.html`
- `fast/forms/search/search-appearance-cancel-button-transform.html`
- `fast/forms/search/search-cancel-button-style-sharing.html`
- `fast/forms/search/search-cancel-in-invisible-elements.html`
- `fast/forms/search/search-setrangetext-noevents.html`
- `fast/forms/search/search-change-type-onsearch.html`
- `fast/forms/search/search-hidden-cancel-button.html`
- `fast/forms/search/search-delete-while-cancel-button-clicked.html`
- `fast/forms/search/search-click-in-placeholder.html`
- `fast/forms/search/search-placeholder-value-changed.html`
- `fast/forms/search/search-shaking-text.html`
- `fast/forms/search/disabled-search-input.html`
- `fast/forms/search/search-broken-by-container-style.html`
- `fast/forms/search/search-change-type-before-onsearch.html`
- `fast/forms/search/search-hide-decoration-container-crash.html`
- `fast/forms/search/intrinsic-search-width-with-decoration-border-padding.html`
- `fast/forms/search/search-cancel-button-events.html`
- `fast/forms/search/searchfield-heights.html`
- `fast/forms/search/search-type-change-crash.html`
- `fast/forms/search/search-appearance-vertical-lr.html`
- `fast/forms/search/search-content-url-crash.html`
- `fast/forms/search/search-disabled-readonly.html`
- `fast/forms/search/search-scroll-hidden-decoration-container-crash.html`
- `fast/forms/search/abspos-cancel-button-crash.html`
- `fast/forms/search/search-hide-cancel-on-cancel.html`
- `fast/forms/search/input-search-press-escape-key.html`
- `fast/forms/search/search-abs-pos-cancel-button.html`
- `fast/forms/search/search-cancel-button-mouseup.html`
- `fast/forms/search/search-setrangetext.html`
- `fast/forms/search/search-dialog-escape.html`
- `fast/forms/search/search-zoomed.html`
- `fast/forms/search/search-cancel-button-vertical.html`
- `fast/forms/password/password-script.html`
- `fast/forms/password/password-alt-f8.html`
- `fast/forms/password/password-length-emoji.html`
- `fast/forms/password/password-losing-focus.html`
- `fast/forms/password/password-eye-icon-font-size-48px.html`
- `fast/forms/password/password-eye-icon-zoom-0.5x.html`
- `fast/forms/password/password-eye-icon-zoom-4x.html`
- `fast/forms/password/password-small-size.html`
- `fast/forms/password/password-eye-icon-font-size-4px.html`
- `fast/forms/password/password-with-csp.html`
- `fast/forms/password/password-doubleclick-selection.html`
- `fast/forms/password/password-no-reveal-button.html`
- `fast/forms/password/password-small-size-alt-f8.html`
- `fast/forms/password/password-non-empty.html`
- `fast/forms/password/password-alt-f8-twice.html`
- `fast/forms/password/password-mismatched_glyph.html`
- `fast/forms/password/password-placeholder-text-security.html`
- `fast/forms/text/textfield-overflow.html`
- `fast/forms/text/text-field-setvalue-crash.html`
- `fast/forms/text/placeholder-set-value.html`
- `fast/forms/text/input-changing-value.html`
- `fast/forms/text/input-appearance-autocomplete-empty-suggested-value-after-suggested-value.html`
- `fast/forms/text/input-setvalue-selection.html`
- `fast/forms/text/input-zero-width.html`
- `fast/forms/text/opaque-range-highlight-after-disconnect.html`
- `fast/forms/text/text-field-sizing-autofill.html`
- `fast/forms/text/input-appearance-maxlength.html`
- `fast/forms/text/text-selection-after-type-change.html`
- `fast/forms/text/input-delete.html`
- `fast/forms/text/input-element-attach-crash.html`
- `fast/forms/text/input-select-on-click.html`
- `fast/forms/text/textfield-outline.html`
- `fast/forms/text/input-placeholder-visibility-1.html`
- `fast/forms/text/input-appearance-visibility.html`
- `fast/forms/text/input-readonly-dimmed.html`
- `fast/forms/text/placeholder-wrongly-placed-if-too-tall.html`
- `fast/forms/text/textfield-inside-anchor.html`
- `fast/forms/text/text-focus-into-view.html`
- `fast/forms/text/input-appearance-autocomplete-with-initial-value.html`
- `fast/forms/text/input-appearance-readonly.html`
- `fast/forms/text/text-select-disabled.html`
- `fast/forms/text/input-spaces.html`
- `fast/forms/text/text-select-noscroll.html`
- `fast/forms/text/text-inner-overflow.html`
- `fast/forms/text/input-placeholder-visibility-2.html`
- `fast/forms/text/input-tab-shows-caret.html`
- `fast/forms/text/input-appearance-autocomplete-suggestion-maxlength.html`
- `fast/forms/text/input-double-click-selection-gap-bug.html`
- `fast/forms/text/textfield-onchange-deletion.html`
- `fast/forms/text/placeholder-dom-property.html`
- `fast/forms/text/input-readonly-autoscroll.html`
- `fast/forms/text/placeholder-pseudo-style.html`
- `fast/forms/text/placeholder-crash-with-scrollbar-corner.html`
- `fast/forms/text/input-maxlength-ime-completed.html`
- `fast/forms/text/input-appearance-autofill-ignoring-first-line.html`
- `fast/forms/text/input-selection-hidden.html`
- `fast/forms/text/text-set-selection-crash.html`
- `fast/forms/text/input-width.html`
- `fast/forms/text/input-appearance-offset-size.html`
- `fast/forms/text/text-select-invisible.html`
- `fast/forms/text/opaque-range-highlight.html`
- `fast/forms/text/input-appearance-autocomplete-fill-value-after-suggested-value.html`
- `fast/forms/text/textfield-no-linebreak.html`
- `fast/forms/text/input-appearance-preventDefault.html`
- `fast/forms/text/text-placeholder-in-flexbox.html`
- `fast/forms/text/input-text-maxlength.html`
- `fast/forms/text/input-hit-test-border.html`
- `fast/forms/text/input-appearance-autocomplete-very-long-value.html`
- `fast/forms/text/text-reset.html`
- `fast/forms/text/textfield-overflow-by-value-update.html`
- `fast/forms/text/input-set-value-on-blur.html`
- `fast/forms/text/text-field-sizing-caret.html`
- `fast/forms/text/text-input-event.html`
- `fast/forms/text/textfield-drag-into-disabled.html`
- `fast/forms/text/textinput-not-fired-on-enter-in-input.html`
- `fast/forms/text/input-appearance-autocomplete-suggested-value-when-underlying-placeholder-is-removed.html`
- `fast/forms/text/input-baseline-overflow.html`
- `fast/forms/text/input-maxlength-ime-preedit.html`
- `fast/forms/text/input-placeholder-text-indent.html`
- `fast/forms/text/input-appearance-disabled.html`
- `fast/forms/text/input-placeholder-visibility-3.html`
- `fast/forms/text/input-appearance-width.html`
- `fast/forms/text/input-appearance-scroll-size.html`
- `fast/forms/text/input-text-drag-down.html`
- `fast/forms/text/text-appearance-basic.html`
- `fast/forms/text/textfield-focus-out.html`
- `fast/forms/text/input-text-double-click.html`
- `fast/forms/text/text-dir-auto-with-placeholder.html`
- `fast/forms/text/input-readonly-focus-ring.html`
- `fast/forms/text/input-field-text-truncated.html`
- `fast/forms/text/input-text-paste-maxlength.html`
- `fast/forms/text/input-first-letter-edit.html`
- `fast/forms/text/input-appearance-scroll-position.html`
- `fast/forms/text/placeholder-abort-crash.html`
- `fast/forms/text/input-readonly-focus.html`
- `fast/forms/text/input-implicit-length-limit.html`
- `fast/forms/text/input-appearance-scroll-size-mocked.html`
- `fast/forms/text/text-change-event-after-clear-in-submit.html`
- `fast/forms/text/password-input-suggested-value-appearance.html`
- `fast/forms/text/input-readonly-empty.html`
- `fast/forms/text/text-appearance-datalist-dynamic.html`
- `fast/forms/text/input-live-pseudo-selectors.html`
- `fast/forms/text/text-appearance-datalist.html`
- `fast/forms/text/text-height-grow.html`
- `fast/forms/text/input-text-word-wrap.html`
- `fast/forms/text/input-text-option-delete.html`
- `fast/forms/text/input-paste-undo.html`
- `fast/forms/text/text-lineheight-centering.html`
- `fast/forms/text/input-appearance-elementFromPoint.html`
- `fast/forms/text/textarea-appearance-autocomplete-suggestion-maxlength.html`
- `fast/forms/text/input-appearance-autofill-value-after-suggested-value-with-placeholder.html`
- `fast/forms/text/input-appearance-autofill-after-js-reset.html`
- `fast/forms/text/text-padding-dynamic-change.html`
- `fast/forms/text/input-select-webkit-user-select-none.html`
- `fast/forms/text/input-placeholder-paint-order.html`
- `fast/forms/text/text-update-datalist-while-focused.html`
- `fast/forms/text/input-table.html`
- `fast/forms/text/input-placeholder-paint-order-2.html`
- `fast/forms/text/input-appearance-autofill-ignoring-font-feature-settings.html`
- `fast/forms/text/input-baseline.html`
- `fast/forms/text/input-appearance-autocomplete.html`
- `fast/forms/text/textfield-focus-ring.html`
- `fast/forms/text/input-text-enter.html`
- `fast/forms/text/text-window-lost-focus-change-event.html`
- `fast/forms/text/placeholder-with-positioned-element.html`
- `fast/forms/text/text-reset-click-delete-text-change-event.html`
- `fast/forms/text/input-appearance-autocomplete-suggested-value-over-placeholder-value.html`
- `fast/forms/text/input-set-composition-scroll.html`
- `fast/forms/text/placeholder-set-attribute.html`
- `fast/forms/text/text-placeholder-whitespace-only.html`
- `fast/forms/text/placeholder-and-default-value.html`
- `fast/forms/text/pattern.html`
- `fast/forms/text/text-placeholder-inserthtml.html`
- `fast/forms/text/input-disabled-color.html`
- `fast/forms/text/text-change-event-after-updating-default.html`
- `fast/forms/text/input-placeholder-layout-view.html`
- `webexposed/feature-policy-features.html`
- `webexposed/global-interface-listing-shared-worker.html`
- `webexposed/event-handler-content-attributes.html`
- `webexposed/permissions-attribute.html`
- `webexposed/nonstable-css-properties.html`
- `webexposed/intl-number-format.html`
- `webexposed/wake-lock.html`
- `webexposed/webkit-focus-ring-exposed-to-quirks-mode.html`
- `webexposed/intl-date-time-format.html`
- `webexposed/global-constructors-attributes-worker.html`
- `webexposed/webkit-focus-ring-not-exposed-to-standards-mode.html`
- `webexposed/global-constructors-attributes.html`
- `webexposed/web-animations-api.html`
- `webexposed/internal-properties-should-not-be-exposed.html`
- `webexposed/intl-duration-format.html`
- `webexposed/global-interface-listing-platform-specific-dedicated-worker.html`
- `webexposed/global-interface-listing-platform-specific-shared-worker.html`
- `webexposed/global-interface-listing-platform-specific.html`
- `webexposed/event-target-in-prototype.html`
- `webexposed/global-interface-listing-dedicated-worker.html`
- `webexposed/feature-policy-features-platform-specific.html`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No new IPC and nothing cross-origin.
- The only new parsing is the masked-character property (an ident or a CSS string, through the standard helpers), stored as an AtomicString; LayoutText builds the masked text with StringBuilder and records offset-map entries wherever a mask's length differs from the cluster it replaces, as it already did for clusters.
- The state is a lazily created garbage-collected RevealState traced from HTMLInputElement; the reveal event task holds the input and event with WrapPersistent, as popovers do.
- Script (beforereveal) runs only where events already fire or at the top of an operation before anything changes: the blur dispatch, the reveal button's click and the field's keydown default handlers, the revealed and value setters (before the value changes), form reset after the reset event and before the controls reset (the list is copied first, as before), PrepareForSubmission just before the submit event, form.submit() before the submission is scheduled, the visibility change before visibilitychange, and the reveal event task.
- Paths in the middle of DOM or value changes (ParseAttribute, UpdateType, DisabledAttributeChanged, RemovedFrom, SetValue) only change state and defer beforereveal to the task; they never run script.
- The keydown handler updates the style and layout tree to see whether the button is rendered, outside style and layout.
- The rule that an autofilled value can't be shown until the user edits it no longer depends on IsAutofilled() alone: the field keeps its own flag, set by every fill, by a clone and by autofill's paste, and cleared only by an edit by the user.
- Suggested values are always masked.
- Independent review of the whole patch: ok, by reading the code; no memory-safety problem, no script at an unsafe time and no path in normal use that shows a filled-in value in the clear.
- It found one contrived way around the rule, which needs a page that moves the focus while autofill pastes (see the known gaps).

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/reveal-attribute/edge-cases.html`: After Tab has moved the focus to the reveal button, keys are pressed where the focus is (`test_driver.Actions()`), not with `send_keys(input, …)`. No assertion changed.
  - Why: In content_shell, `send_keys()` focuses the element it is given first, which moves the focus from the button back to the field, so the test pressed the key in the wrong place. Approved on 2026-12-25.
- `wpt_internal/reveal-attribute/hiding.html`: The proposal's test puts the text cursor at the end of the field before it types. No assertion changed.
  - Why: In content_shell the cursor starts at the beginning of the field. Approved on 2026-12-25.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
