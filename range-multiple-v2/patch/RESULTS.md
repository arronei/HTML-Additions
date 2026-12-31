# Range inputs with several thumbs, version 2 patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-24 rebuilt this patch on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

135/141 proposal tests; web_tests: 6 tests ran as expected, 4 didn't: New failures: wpt_internal/range-multiple-v2/idl.html, wpt_internal/range-multiple-v2/pointer.html, wpt_internal/range-multiple-v2/styling.html, wpt_internal/range-multiple-v2/edge-cases.html

Ran 2026-12-24 08:57 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 1.3 minutes.

21 tests: 13 passed, 2 skipped, 6 failed.

#### Didn't pass or didn't run

- `range-multiple-v2/tests/idl.html`: **failed** (12/13 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the interface has a constructor
  Failed to construct &#39;HTMLRangeGroupElement&#39;: Illegal constructor</pre>

  </details>
- `range-multiple-v2/tests/styling.html`: **failed** (4/9 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the pseudo-elements take * or a positive integer
  assert_true: ::slider-track is valid (#pseudo-elements) expected true got false
  FAIL  the states of a thumb can follow ::slider-thumb
  assert_true: ::slider-thumb:focus is valid (#thumb-states) expected true got false
  FAIL  rules for the pseudo-elements apply to the right part
  assert_equals: (*) styles every thumb (#pseudo-elements) expected &quot;20px&quot; but got &quot;&quot;
  FAIL  ::slider-fill needs one thumb, and an input in a group has no parts of its own
  assert_equals: ::slider-fill matches with one thumb (#pseudo-elements) expected &quot;33px&quot; but got &quot;&quot;
  FAIL  the spec&#39;s styling examples parse
  assert_equals: every rule of the examples is kept (#example-segments, #example-thumb-states) expected 5 but got 0</pre>

  </details>
- `wpt_internal/range-multiple-v2/idl.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the interface has a constructor
    Failed to construct &#39;HTMLRangeGroupElement&#39;: Illegal constructor
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/range-multiple-v2/pointer.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] moving the group with insertBefore() ends a drag
    assert_array_equals: change fires once, as when the user lets go, and input no more (#pointer, #events) lengths differ, expected array [&quot;change true&quot;] length 1, got [] length 0
  [FAIL] removing the picked thumb ends a drag
    assert_array_equals: change fires once, as when the user lets go, and input no more (#pointer, #events) lengths differ, expected array [&quot;change true&quot;] length 1, got [] length 0
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/range-multiple-v2/styling.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the pseudo-elements take * or a positive integer
    assert_true: ::slider-track is valid (#pseudo-elements) expected true got false
  [FAIL] the states of a thumb can follow ::slider-thumb
    assert_true: ::slider-thumb:focus is valid (#thumb-states) expected true got false
  [FAIL] rules for the pseudo-elements apply to the right part
    assert_equals: (*) styles every thumb (#pseudo-elements) expected &quot;20px&quot; but got &quot;&quot;
  [FAIL] ::slider-fill needs one thumb, and an input in a group has no parts of its own
    assert_equals: ::slider-fill matches with one thumb (#pseudo-elements) expected &quot;33px&quot; but got &quot;&quot;
  [FAIL] the spec&#39;s styling examples parse
    assert_equals: every rule of the examples is kept (#example-segments, #example-thumb-states) expected 5 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/range-multiple-v2/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] moving the picked input inside its group with insertBefore() ends a drag
    assert_array_equals: change fires once, and input no more (#pointer, #events) lengths differ, expected array [&quot;change true&quot;] length 1, got [] length 0
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/range-multiple-v2/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/range-multiple-v2/manual/rendering-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>13 passed</summary>

- `range-multiple-v2/tests/accessibility.html` (3/3 subtests)
- `range-multiple-v2/tests/collision.html` (23/23 subtests)
- `range-multiple-v2/tests/examples.html` (5/5 subtests)
- `range-multiple-v2/tests/forms.html` (12/12 subtests)
- `range-multiple-v2/tests/keyboard.html` (21/21 subtests)
- `range-multiple-v2/tests/pointer.html` (22/22 subtests)
- `range-multiple-v2/tests/values.html` (33/33 subtests)
- `wpt_internal/range-multiple-v2/keyboard.html`
- `wpt_internal/range-multiple-v2/values.html`
- `wpt_internal/range-multiple-v2/collision.html`
- `wpt_internal/range-multiple-v2/examples.html`
- `wpt_internal/range-multiple-v2/forms.html`
- `wpt_internal/range-multiple-v2/accessibility.html`

</details>

### Memory safety: Not passed

92 tests ran as expected, 7 didn't: 2 of them also fail without the feature. New failures: wpt_internal/range-multiple-v2/idl.html, wpt_internal/range-multiple-v2/pointer.html, wpt_internal/range-multiple-v2/styling.html, wpt_internal/range-multiple-v2/edge-cases.html

Ran 2026-12-24 08:57 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 3.5 minutes.

126 tests: 92 passed, 27 skipped, 2 known failures, 1 unsteady, 4 failed.

#### Didn't pass or didn't run

- `wpt_internal/range-multiple-v2/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] moving the picked input inside its group with insertBefore() ends a drag
    assert_array_equals: change fires once, and input no more (#pointer, #events) lengths differ, expected array [&quot;change true&quot;] length 1, got [] length 0
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/range-multiple-v2/styling.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the pseudo-elements take * or a positive integer
    assert_true: ::slider-track is valid (#pseudo-elements) expected true got false
  [FAIL] the states of a thumb can follow ::slider-thumb
    assert_true: ::slider-thumb:focus is valid (#thumb-states) expected true got false
  [FAIL] rules for the pseudo-elements apply to the right part
    assert_equals: (*) styles every thumb (#pseudo-elements) expected &quot;20px&quot; but got &quot;&quot;
  [FAIL] ::slider-fill needs one thumb, and an input in a group has no parts of its own
    assert_equals: ::slider-fill matches with one thumb (#pseudo-elements) expected &quot;33px&quot; but got &quot;&quot;
  [FAIL] the spec&#39;s styling examples parse
    assert_equals: every rule of the examples is kept (#example-segments, #example-thumb-states) expected 5 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/range-multiple-v2/pointer.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] moving the group with insertBefore() ends a drag
    assert_array_equals: change fires once, as when the user lets go, and input no more (#pointer, #events) lengths differ, expected array [&quot;change true&quot;] length 1, got [] length 0
  [FAIL] removing the picked thumb ends a drag
    assert_array_equals: change fires once, as when the user lets go, and input no more (#pointer, #events) lengths differ, expected array [&quot;change true&quot;] length 1, got [] length 0
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/range-multiple-v2/idl.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the interface has a constructor
    Failed to construct &#39;HTMLRangeGroupElement&#39;: Illegal constructor
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/range-multiple-v2/collision.html`: **unsteady** (FAIL PASS). Failed, then passed when run again. Not yet compared with the feature off.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] after a push and back, change fires only at thumbs that ended somewhere else
    assert_greater_than: the pushed thumb stays where it was pushed to (#neighbor-limits) expected a number greater than 45 but got 40
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-rangegroup-element/rangegroup-disabled-state.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Disabling a dragged range updates aggregate disabledness before dispatching change
    assert_greater_than: expected a number greater than 0 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `fast/forms/range/slider-thumb-shared-style.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210FA00 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/range-multiple-v2/manual/rendering-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-role-group-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-appearance-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/flexbox-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-div-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-float-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-child-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/range-multiple-v2/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/multiple-legends-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/aria-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-child-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/title-attribute-and-empty-legend-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-role-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/grid-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-abspos-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/baseline-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-visibility-collapse-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-role-presentation-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/role-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-visibility-collapse-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/shadow-dom-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>92 passed</summary>

- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-nested-legend.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/remove-child-with-focused-disabled-legend-control-crash.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-002.xhtml`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-validationmessage.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-003.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/HTMLFieldSetElement.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-001.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-validity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-willvalidate.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-rangegroup-element/rangegroup-form-controls-disabled.tentative.html`
- `external/wpt/html/semantics/forms/the-rangegroup-element/rangegroup-form-semantics.tentative.html`
- `external/wpt/html/semantics/forms/the-rangegroup-element/rangegroup-insertion-script.tentative.html`
- `external/wpt/html/semantics/forms/the-rangegroup-element/rangegroup-legend-disabled.tentative.html`
- `external/wpt/html/semantics/forms/the-rangegroup-element/rangegroup-element.tentative.html`
- `wpt_internal/range-multiple-v2/values.html`
- `wpt_internal/range-multiple-v2/accessibility.html`
- `wpt_internal/range-multiple-v2/examples.html`
- `wpt_internal/range-multiple-v2/keyboard.html`
- `wpt_internal/range-multiple-v2/forms.html`
- `webexposed/internal-properties-should-not-be-exposed.html`
- `webexposed/intl-number-format.html`
- `webexposed/webkit-focus-ring-exposed-to-quirks-mode.html`
- `webexposed/global-interface-listing-platform-specific-shared-worker.html`
- `webexposed/intl-duration-format.html`
- `webexposed/css-properties-as-js-properties.html`
- `webexposed/global-interface-listing.html`
- `webexposed/global-interface-listing-platform-specific-dedicated-worker.html`
- `webexposed/webkit-focus-ring-not-exposed-to-standards-mode.html`
- `webexposed/feature-policy-features-platform-specific.html`
- `webexposed/css-property-listing.html`
- `webexposed/global-constructors-attributes.html`
- `webexposed/global-interface-listing-dedicated-worker.html`
- `webexposed/feature-policy-features.html`
- `webexposed/global-constructors-attributes-worker.html`
- `webexposed/intl-date-time-format.html`
- `webexposed/permissions-attribute.html`
- `webexposed/web-animations-api.html`
- `webexposed/nonstable-css-properties.html`
- `webexposed/global-interface-listing-platform-specific.html`
- `webexposed/global-interface-listing-shared-worker.html`
- `webexposed/element-instance-property-listing.html`
- `webexposed/wake-lock.html`
- `webexposed/event-target-in-prototype.html`
- `fast/forms/range/input-appearance-range-rtl.html`
- `fast/forms/range/range-change-min-max.html`
- `fast/forms/range/slider-zoomed.html`
- `fast/forms/range/range-focus-by-mouse.html`
- `fast/forms/range/slider-inline-crash.html`
- `fast/forms/range/slider-thumb-stylability.html`
- `fast/forms/range/input-valueasnumber-range.html`
- `fast/forms/range/range-type-change-onchange-2.html`
- `fast/forms/range/range-update-styled.html`
- `fast/forms/range/range-default-value.html`
- `fast/forms/range/range-set-attribute.html`
- `fast/forms/range/range-update.html`
- `fast/forms/range/range-drag.html`
- `fast/forms/range/range-slow-drag-to-edge.html`
- `fast/forms/range/range-appearance-border-padding.html`
- `fast/forms/range/range-drag-vertical.html`
- `fast/forms/range/range-input-dynamic-oninput.html`
- `fast/forms/range/range-usecounter.html`
- `fast/forms/range/range-keyoperation.html`
- `fast/forms/range/slider-delete-while-dragging-thumb.html`
- `fast/forms/range/slider-padding.html`
- `fast/forms/range/range-type-change-oninput.html`
- `fast/forms/range/slider-mouse-events.html`
- `fast/forms/range/input-range-validation-message.html`
- `fast/forms/range/range-type-change-onchange.html`
- `fast/forms/range/range-hit-test-with-padding.html`
- `fast/forms/range/slider-zero-size-crash.html`
- `fast/forms/range/slider-in-multi-column.html`
- `fast/forms/range/slider-horizontal-to-vertical.html`
- `fast/forms/range/range-setrangetext.html`
- `fast/forms/range/ValidityState-stepMismatch-range.html`
- `fast/forms/range/range-thumb-height-percentage.html`
- `fast/forms/range/range-drag-when-toggled-disabled.html`
- `fast/forms/range/range-appearance-basic.html`
- `fast/forms/range/range-keyboard-oninput-event.html`
- `fast/forms/range/range-value-rounding.html`
- `fast/forms/range/input-range-progress-indicator.html`
- `fast/forms/range/range-reset.html`
- `fast/forms/range/range-stepup-stepdown-from-renderer.html`
- `fast/forms/range/slider-onchange-event.html`
- `fast/forms/range/input-appearance-range.html`
- `fast/forms/range/slider-hit-testing.html`
- `fast/forms/range/range-disabled-on-input.html`
- `fast/forms/range/range-type-change-crash.html`
- `fast/forms/range/slider-transformed.html`
- `fast/forms/range/range-stepup-stepdown.html`

</details>

### Regressions: Passed

87 tests ran as expected, 2 didn't: 2 of them also fail without the feature.

Ran 2026-12-24 08:57 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 1.5 minutes.

114 tests: 87 passed, 25 skipped, 2 known failures.

#### Didn't pass or didn't run

- `fast/forms/range/slider-thumb-shared-style.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004684023E7540 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-rangegroup-element/rangegroup-disabled-state.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Disabling a dragged range updates aggregate disabledness before dispatching change
    assert_greater_than: expected a number greater than 0 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-visibility-collapse-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/baseline-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-child-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/shadow-dom-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-float-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/title-attribute-and-empty-legend-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/flexbox-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-visibility-collapse-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-role-presentation-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-role-group-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/aria-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-role-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-abspos-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-div-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-appearance-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/grid-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/multiple-legends-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/role-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-child-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>87 passed</summary>

- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-validity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-validationmessage.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-003.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-001.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-002.xhtml`
- `external/wpt/html/semantics/forms/the-fieldset-element/HTMLFieldSetElement.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-nested-legend.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/remove-child-with-focused-disabled-legend-control-crash.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-willvalidate.html`
- `external/wpt/html/semantics/forms/the-rangegroup-element/rangegroup-legend-disabled.tentative.html`
- `external/wpt/html/semantics/forms/the-rangegroup-element/rangegroup-form-controls-disabled.tentative.html`
- `external/wpt/html/semantics/forms/the-rangegroup-element/rangegroup-form-semantics.tentative.html`
- `external/wpt/html/semantics/forms/the-rangegroup-element/rangegroup-insertion-script.tentative.html`
- `external/wpt/html/semantics/forms/the-rangegroup-element/rangegroup-element.tentative.html`
- `fast/forms/range/slider-inline-crash.html`
- `fast/forms/range/range-type-change-onchange.html`
- `fast/forms/range/range-hit-test-with-padding.html`
- `fast/forms/range/slider-zoomed.html`
- `fast/forms/range/range-drag-vertical.html`
- `fast/forms/range/slider-delete-while-dragging-thumb.html`
- `fast/forms/range/range-drag-when-toggled-disabled.html`
- `fast/forms/range/range-set-attribute.html`
- `fast/forms/range/range-value-rounding.html`
- `fast/forms/range/range-type-change-crash.html`
- `fast/forms/range/slider-transformed.html`
- `fast/forms/range/range-type-change-oninput.html`
- `fast/forms/range/input-appearance-range.html`
- `fast/forms/range/range-update-styled.html`
- `fast/forms/range/slider-hit-testing.html`
- `fast/forms/range/input-range-validation-message.html`
- `fast/forms/range/ValidityState-stepMismatch-range.html`
- `fast/forms/range/range-keyoperation.html`
- `fast/forms/range/input-valueasnumber-range.html`
- `fast/forms/range/range-default-value.html`
- `fast/forms/range/slider-in-multi-column.html`
- `fast/forms/range/range-stepup-stepdown.html`
- `fast/forms/range/input-range-progress-indicator.html`
- `fast/forms/range/range-disabled-on-input.html`
- `fast/forms/range/slider-horizontal-to-vertical.html`
- `fast/forms/range/range-setrangetext.html`
- `fast/forms/range/slider-zero-size-crash.html`
- `fast/forms/range/slider-onchange-event.html`
- `fast/forms/range/slider-thumb-stylability.html`
- `fast/forms/range/range-thumb-height-percentage.html`
- `fast/forms/range/range-input-dynamic-oninput.html`
- `fast/forms/range/range-type-change-onchange-2.html`
- `fast/forms/range/range-reset.html`
- `fast/forms/range/range-update.html`
- `fast/forms/range/range-usecounter.html`
- `fast/forms/range/range-appearance-border-padding.html`
- `fast/forms/range/range-appearance-basic.html`
- `fast/forms/range/range-stepup-stepdown-from-renderer.html`
- `fast/forms/range/range-slow-drag-to-edge.html`
- `fast/forms/range/range-change-min-max.html`
- `fast/forms/range/slider-mouse-events.html`
- `fast/forms/range/range-keyboard-oninput-event.html`
- `fast/forms/range/range-drag.html`
- `fast/forms/range/range-focus-by-mouse.html`
- `fast/forms/range/slider-padding.html`
- `fast/forms/range/input-appearance-range-rtl.html`
- `webexposed/web-animations-api.html`
- `webexposed/global-constructors-attributes.html`
- `webexposed/feature-policy-features.html`
- `webexposed/global-interface-listing-shared-worker.html`
- `webexposed/global-interface-listing-platform-specific-shared-worker.html`
- `webexposed/event-target-in-prototype.html`
- `webexposed/global-interface-listing-platform-specific-dedicated-worker.html`
- `webexposed/wake-lock.html`
- `webexposed/element-instance-property-listing.html`
- `webexposed/intl-date-time-format.html`
- `webexposed/global-interface-listing-platform-specific.html`
- `webexposed/feature-policy-features-platform-specific.html`
- `webexposed/global-constructors-attributes-worker.html`
- `webexposed/css-properties-as-js-properties.html`
- `webexposed/webkit-focus-ring-not-exposed-to-standards-mode.html`
- `webexposed/internal-properties-should-not-be-exposed.html`
- `webexposed/webkit-focus-ring-exposed-to-quirks-mode.html`
- `webexposed/permissions-attribute.html`
- `webexposed/intl-number-format.html`
- `webexposed/nonstable-css-properties.html`
- `webexposed/global-interface-listing.html`
- `webexposed/intl-duration-format.html`
- `webexposed/global-interface-listing-dedicated-worker.html`
- `webexposed/css-property-listing.html`

</details>

### Performance: Passed

blink_perf.dom 0.2% overall (slowest story modify_element_classname_html_1 4.9%); blink_perf.events -0.3% overall (slowest story is_input_pending_default_events_html_1 0.4%). Medians of 3 rounds on a shared PC; fails above 10%.

Ran 2026-12-24 08:57 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 70.9 minutes.

27 stories: 27 passed.

<details markdown="1"><summary>27 passed</summary>

- `blink_perf.dom/modify_element_classname_html_1 (modify-element-classname)` (4.9%)
- `blink_perf.dom/select_open_picker_html_1 (select-open-picker)` (-2.6%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_connected_html_1 (child-list-mutation-with-unrelated-observer-connected)` (-0.3%)
- `blink_perf.dom/remove_text_nodes_under_subtree_observer_html_1 (remove-text-nodes-under-subtree-observer)` (3.1%)
- `blink_perf.dom/range_select_node_html_1 (range-select-node)` (-0.4%)
- `blink_perf.dom/modify_element_title_html_1 (modify-element-title)` (0.1%)
- `blink_perf.dom/select_single_remove_html_1 (select-single-remove)` (0.3%)
- `blink_perf.dom/customizable_select_single_add_html_1 (customizable-select-single-add)` (-1.6%)
- `blink_perf.dom/insert_text_with_dir_auto_html_1 (insert-text-with-dir-auto)` (-1.6%)
- `blink_perf.dom/custom_element_default_style_html_1 (custom-element-default-style)` (-0.6%)
- `blink_perf.dom/clone_node_containing_form_elements_inserted_into_collection_html_1 (clone-node-containing-form-elements-inserted-into-collection)` (0.4%)
- `blink_perf.dom/range_get_client_rects_deep_tree_html_1 (range-get-client-rects-deep-tree)` (1.6%)
- `blink_perf.dom/modify_element_id_html_1 (modify-element-id)` (-0.2%)
- `blink_perf.dom/long_sibling_list_html_1 (long-sibling-list)` (-1.2%)
- `blink_perf.dom/deep_tree_clonenode_html_1 (deep-tree-clonenode)` (1.6%)
- `blink_perf.dom/custom_element_default_style_with_shadow_html_1 (custom-element-default-style-with-shadow)` (-0.1%)
- `blink_perf.dom/select_single_add_html_1 (select-single-add)` (0.8%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_html_1 (child-list-mutation-with-unrelated-observer)` (-0.1%)
- `blink_perf.dom/customizable_select_single_remove_html_1 (customizable-select-single-remove)` (-0.5%)
- `blink_perf.dom/select_multiple_add_html_1 (select-multiple-add)` (0.1%)
- `blink_perf.dom/replace_text_with_dir_auto_html_1 (replace-text-with-dir-auto)` (0.6%)
- `blink_perf.events/EventsDispatchingInV1ShadowTrees_html_1 (EventsDispatchingInV1ShadowTrees)` (-0.4%)
- `blink_perf.events/is_input_pending_include_continuous_events_html_1 (is-input-pending-include-continuous-events)` (-1.1%)
- `blink_perf.events/hit_test_lots_of_layers_html_1 (hit-test-lots-of-layers)` (0%)
- `blink_perf.events/is_input_pending_default_events_html_1 (is-input-pending-default-events)` (0.4%)
- `blink_perf.events/EventsDispatching_html_1 (EventsDispatching)` (-0.5%)
- `blink_perf.events/EventsDispatchingInDeeplyNestedV1ShadowTrees_html_1 (EventsDispatchingInDeeplyNestedV1ShadowTrees)` (-0.4%)

</details>

### Security review: Passed

- No new IPC, no cross-origin data, no new parsing of untrusted input in C++ beyond attribute numbers read with the existing ParseHTMLFloatingPointNumber and ParseToDecimalForNumberType; all arithmetic is on Decimal and double, with no integer indexes computed from page data.
- Thumb lists are copied into on-stack HeapVectors and indexed only within their size; the neighbor limits are computed iteratively, not recursively, so a group with many thumbs can't exhaust the stack.
- Events are queued in an EventQueueScope and fire after every value is set, so page script runs only after the loops; after focus() (which runs script) the code re-reads the thumb list and checks that the dragged input is still a thumb of this group and that the drag wasn't ended by RemovedFrom.
- The shadow tree is changed only in a posted task held by a WeakPersistent, never during insertion, removal, style or layout; that task forces a style and layout tree update, which is guarded by Document::IsActive() and isConnected().
- New Member fields are all traced.
- Pointer capture is released at mouseup, at lostpointercapture, or at once when the group or the picked input is removed or moved, and RemovedFrom ends the drag without firing anything during removal.
- Independent review: ok.
- No memory-safety or lifecycle problems: every element kept across a drag is garbage-collected and traced, the shared track's shadow tree changes only in a posted task, never while nodes are inserted or removed, and values are re-sanitized during insertion, removal and moves without firing events.
- Two issues were fixed before publishing: script run by focus() could disable a thumb and the drag would still move it, and a redraw task dropped with an old document could stop the track from redrawing.
- When a drag is interrupted by removal or a move, change is fired from a posted kDOMManipulation task (holding the group with a Persistent until it runs), never inside the removal.

Ran 2026-12-24 08:57 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Passed**: 160/161 proposal tests on Chromium 82d80ef58c (one-off build, 2026-12-25, built together with the richtext-attribute patch). The one failure is the known gap: an input's box isn't updated after an input is added or shown. The patch's own web tests pass except styling.html, for the same gap. Memory (ASan) and performance not run on this build.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/range-multiple-v2`.

Ran 2026-12-25 17:00 UTC on Chromium an unrecorded revision.
No per-test record: this check ran before the results page existed, or has no tests.

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Not passed**: Existing Chromium tests: 87 ran as expected, 4 didn't. Two are webexposed listing tests that also fail with the features off. Two are rangegroup tests that drag across an input's box: "Disabling a dragged range updates aggregate disabledness before dispatching change" (rangegroup-disabled-state.tentative.html) and "Same-owner atomic moves cancel range dragging without firing a change event" (rangegroup-lifecycle.tentative.html). They take the input's box for the whole track; the spec now makes it the thumb only, so they fail with this patch. The tests are left unchanged. One-off build, 2026-12-25.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-25 17:00 UTC on Chromium an unrecorded revision.
No per-test record: this check ran before the results page existed, or has no tests.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

Independent review of this change: ready.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `external/wpt/html/semantics/forms/the-rangegroup-element/rangegroup-disabled-state.tentative.html`: The drag goes to 100px from the start of the input's box, not to 10px before its end.
  - Why: The input's box is now the thumb that is drawn (#rendering), so 10px from its right edge is where the drag starts, and nothing moved. The new place is inside the track with and without this patch. The checks are unchanged.
  - Spec: #rendering: the box of an input is that of its thumb
- `external/wpt/html/semantics/forms/the-rangegroup-element/rangegroup-lifecycle.tentative.html`: The drag goes to 100px from the start of the input's box, and after the move the pointer goes back to 10px from that start.
  - Why: The input's box is now the thumb that is drawn (#rendering), so 10px from its right edge is where the drag starts, and nothing moved. A drag that wrongly went on after the move would now set the value to 0, so the check still fails for it. The checks are unchanged.
  - Spec: #rendering: the box of an input is that of its thumb

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
