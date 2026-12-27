# Switch element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-27 rebuilt this patch on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

207/208 proposal tests; web_tests: 17 tests ran as expected, 2 didn't: New failures: wpt_internal/switch-element/dragging.html, wpt_internal/switch-element/switch-position.html

Ran 2026-12-27 00:39 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

40 tests: 34 passed, 3 skipped, 3 failed.

#### Didn't pass or didn't run

- `switch-element/tests/switch-position.html`: **failed** (14/15 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  switch-position() is valid wherever a number is
  assert_true: switch-position() is &quot;valid wherever a &lt;number&gt; is valid&quot; (#the-thumb-position): transition-timing-function: cubic-bezier(switch-position(), 0, 1, 1) expected true got false</pre>

  </details>
- `wpt_internal/switch-element/dragging.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a drag ends when the user presses Space
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/switch-element/switch-position.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] switch-position() is valid wherever a number is
    assert_true: switch-position() is &quot;valid wherever a &lt;number&gt; is valid&quot; (#the-thumb-position): transition-timing-function: cubic-bezier(switch-position(), 0, 1, 1) expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/switch-element/manual/dragging-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/switch-element/manual/appearance-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/switch-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>34 passed</summary>

- `switch-element/tests/accessibility.html` (7/7 subtests)
- `switch-element/tests/activation.html` (28/28 subtests)
- `switch-element/tests/drag-position.html` (33/33 subtests)
- `switch-element/tests/dragging.html` (42/42 subtests)
- `switch-element/tests/forms.html` (13/13 subtests)
- `switch-element/tests/idl.html` (14/14 subtests)
- `switch-element/tests/rendering.html` (31/31 subtests)
- `switch-element/tests/state.html` (16/16 subtests)
- `switch-element/tests/reftests/accent-color.html` (1/1 subtests)
- `switch-element/tests/reftests/ellipsis.html` (1/1 subtests)
- `switch-element/tests/reftests/empty-thumb.html` (1/1 subtests)
- `switch-element/tests/reftests/on-off-by-thumb.html` (1/1 subtests)
- `switch-element/tests/reftests/on-off-print.html` (1/1 subtests)
- `switch-element/tests/reftests/on-off-without-color.html` (1/1 subtests)
- `switch-element/tests/reftests/on-off.html` (1/1 subtests)
- `switch-element/tests/reftests/parts-as-boxes.html` (1/1 subtests)
- `switch-element/tests/reftests/unrendered-content.html` (1/1 subtests)
- `wpt_internal/switch-element/reftests/on-off.html`
- `wpt_internal/switch-element/reftests/unrendered-content.html`
- `wpt_internal/switch-element/reftests/on-off-print.html`
- `wpt_internal/switch-element/reftests/accent-color.html`
- `wpt_internal/switch-element/reftests/empty-thumb.html`
- `wpt_internal/switch-element/reftests/parts-as-boxes.html`
- `wpt_internal/switch-element/reftests/on-off-without-color.html`
- `wpt_internal/switch-element/reftests/ellipsis.html`
- `wpt_internal/switch-element/reftests/on-off-by-thumb.html`
- `wpt_internal/switch-element/rendering.html`
- `wpt_internal/switch-element/forms.html`
- `wpt_internal/switch-element/state.html`
- `wpt_internal/switch-element/activation.html`
- `wpt_internal/switch-element/idl.html`
- `wpt_internal/switch-element/edge-cases.html`
- `wpt_internal/switch-element/accessibility.html`
- `wpt_internal/switch-element/drag-position.html`

</details>

### Memory safety: Not passed

262 tests ran as expected, 6 didn't: Unsteady: external/wpt/css/css-transitions/crashtests/interrupted-currentcolor-transition.html, external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html. New failures: wpt_internal/switch-element/dragging.html, wpt_internal/switch-element/switch-position.html

Ran 2026-12-27 00:39 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

326 tests: 260 passed, 58 skipped, 2 unexpected pass, 2 expected failures, 2 unsteady, 2 failed.

#### Didn't pass or didn't run

- `wpt_internal/switch-element/switch-position.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] switch-position() is valid wherever a number is
    assert_true: switch-position() is &quot;valid wherever a &lt;number&gt; is valid&quot; (#the-thumb-position): transition-timing-function: cubic-bezier(switch-position(), 0, 1, 1) expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/switch-element/dragging.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a drag ends when the user presses Space
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`: **unsteady** (TIMEOUT PASS). Failed, then passed when run again (TIMEOUT PASS). Not yet compared with the feature off.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF4021F9818 URL: about:blank?reset-web-test
  #EOF</pre>

  </details>
- `external/wpt/css/css-transitions/crashtests/interrupted-currentcolor-transition.html`: **unsteady** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT (alone: PASS)). Timed out in the run of every patch together, and passed when run again with fewer tests at once. Not yet compared with the feature off.
- `external/wpt/html/semantics/forms/the-label-element/proxy-modifier-click-to-associated-element.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] label with for attribute should proxy click events to the associated element on shift click
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] label with for attribute should proxy click events to the associated element on alt click
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] label with for attribute should proxy click events to the associated element on meta click
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-transitions/properties-value-inherit-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 290 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] background-color color(rgba) / events
    assert_equals: Expected TransitionEnd events triggered on .transition expected &quot;&quot; but got &quot;background-color:2s&quot;
  [FAIL] background-position-x length(pt) / events
    assert_equals: Expected TransitionEnd events triggered on .transition expected &quot;&quot; but got &quot;background-position-x:2s&quot;
  [FAIL] background-position-x length(pc) / events
    assert_equals: Expected TransitionEnd events triggered on .transition expected &quot;&quot; but got &quot;background-position-x:2s&quot;
  [FAIL] background-position-x length(px) / events
    assert_equals: Expected TransitionEnd events triggered on .transition expected &quot;&quot; but got &quot;background-position-x:2s&quot;
  [FAIL] background-position-x length(em) / events
    assert_equals: Expected TransitionEnd events triggered on .transition expected &quot;&quot; but got &quot;background-position-x:2s&quot;
  [FAIL] background-position-x length(ex) / events
    assert_equals: Expected TransitionEnd events triggered on .transition expected &quot;&quot; but got &quot;background-position-x:2s&quot;
  [FAIL] background-position-x length(mm) / events</pre>

  </details>
- `external/wpt/css/css-transitions/transitioncancel-002.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT).
- `external/wpt/css/css-transitions/transition-events-with-document-change.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT).
- `wpt_internal/switch-element/manual/dragging-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-020-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-010-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-027-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-delay-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-043-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-007-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-044-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-031-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-009-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-037-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-019-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-045-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/switch-element/manual/appearance-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-duration-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-011-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-030-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-029-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-015-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-025-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-041-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/switch-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-035-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-006-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-040-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-013-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-042-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-014-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-039-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-012-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-005-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-028-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-022-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-006-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-023-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-038-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-026-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-034-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-010-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-008-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-033-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-delay-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-delay-000-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-005-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-021-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-036-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-018-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-024-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-017-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-duration-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-032-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-duration-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-016-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>260 passed</summary>

- `external/wpt/css/css-transitions/transition-test.html`
- `external/wpt/css/css-transitions/event-dispatch.tentative.html`
- `external/wpt/css/css-transitions/starting-style-rule-none.html`
- `external/wpt/css/css-transitions/transition-remove-and-change-immediate.html`
- `external/wpt/css/css-transitions/unregistered-custom-property-transition.html`
- `external/wpt/css/css-transitions/transition-property-002.html`
- `external/wpt/css/css-transitions/transition-duration-001.html`
- `external/wpt/css/css-transitions/currentcolor-interrupted-transition.html`
- `external/wpt/css/css-transitions/after-change-style-inherited.html`
- `external/wpt/css/css-transitions/transition-duration-shorthand.html`
- `external/wpt/css/css-transitions/changing-while-transition-002.html`
- `external/wpt/css/css-transitions/events-004.html`
- `external/wpt/css/css-transitions/CSSTransition-transitionProperty.tentative.html`
- `external/wpt/css/css-transitions/retargetted-transition-with-box-sizing.html`
- `external/wpt/css/css-transitions/transitions-retarget.html`
- `external/wpt/css/css-transitions/zero-duration-multiple-transition.html`
- `external/wpt/css/css-transitions/CSSTransition-not-canceling.tentative.html`
- `external/wpt/css/css-transitions/properties-value-inherit-003.html`
- `external/wpt/css/css-transitions/shadow-root-insertion.html`
- `external/wpt/css/css-transitions/starting-style-cascade.html`
- `external/wpt/css/css-transitions/non-rendered-element-004.tentative.html`
- `external/wpt/css/css-transitions/KeyframeEffect-getKeyframes.tentative.html`
- `external/wpt/css/css-transitions/Document-getAnimations.tentative.html`
- `external/wpt/css/css-transitions/transition-background-position-with-edge-offset.html`
- `external/wpt/css/css-transitions/currentcolor-animation-001.html`
- `external/wpt/css/css-transitions/CSSTransition-ready.tentative.html`
- `external/wpt/css/css-transitions/starting-style-first-letter-crash.html`
- `external/wpt/css/css-transitions/events-002.html`
- `external/wpt/css/css-transitions/ua-important-002.tentative.html`
- `external/wpt/css/css-transitions/Element-getAnimations.tentative.html`
- `external/wpt/css/css-transitions/animations/change-duration-during-transition.html`
- `external/wpt/css/css-transitions/animations/transition-end-event-shorthands.html`
- `external/wpt/css/css-transitions/animations/text-shadow-interpolation.html`
- `external/wpt/css/css-transitions/animations/z-index-interpolation.html`
- `external/wpt/css/css-transitions/animations/color-transition-premultiplied.html`
- `external/wpt/css/css-transitions/animations/animate-with-color-mix.html`
- `external/wpt/css/css-transitions/animations/vertical-align-interpolation.html`
- `external/wpt/css/css-transitions/animations/transition-timing-function.html`
- `external/wpt/css/css-transitions/animations/text-shadow-composition.html`
- `external/wpt/css/css-transitions/animations/animate-with-color-mix-variadic.html`
- `external/wpt/css/css-transitions/animations/move-after-transition.html`
- `external/wpt/css/css-transitions/animations/vertical-align-composition.html`
- `external/wpt/css/css-transitions/pseudo-elements-001.html`
- `external/wpt/css/css-transitions/after-change-style-inherited-try-fallback.html`
- `external/wpt/css/css-transitions/no-transition-from-css-animations.html`
- `external/wpt/css/css-transitions/transitionevent-interface.html`
- `external/wpt/css/css-transitions/infinite-duration-crash.html`
- `external/wpt/css/css-transitions/inert-while-transitioning-to-display-none.html`
- `external/wpt/css/css-transitions/events-005.html`
- `external/wpt/css/css-transitions/disconnected-element-001.html`
- `external/wpt/css/css-transitions/crashtests/transition-during-style-attr-mutation.html`
- `external/wpt/css/css-transitions/crashtests/clear-duration-in-transitionend.html`
- `external/wpt/css/css-transitions/crashtests/firefox-bug-1941855.html`
- `external/wpt/css/css-transitions/crashtests/transition-var-gradient-crash.html`
- `external/wpt/css/css-transitions/crashtests/transition-transform-translate-calculated-length-crash.html`
- `external/wpt/css/css-transitions/crashtests/transition-asan.html`
- `external/wpt/css/css-transitions/crashtests/retarget-overlay-anchor-reattach-crash.html`
- `external/wpt/css/css-transitions/crashtests/transition-shape-outside-crash.html`
- `external/wpt/css/css-transitions/crashtests/transition-large-word-spacing-001.html`
- `external/wpt/css/css-transitions/crashtests/size-container-transition-crash.html`
- `external/wpt/css/css-transitions/crashtests/delete-image-set.html`
- `external/wpt/css/css-transitions/transition-zero-duration-with-delay.html`
- `external/wpt/css/css-transitions/transition-cancel-elapsed-time-on-removal.html`
- `external/wpt/css/css-transitions/changing-while-transition-004.html`
- `external/wpt/css/css-transitions/transition-reparented.html`
- `external/wpt/css/css-transitions/transition-property-001.html`
- `external/wpt/css/css-transitions/custom-property-and-allow-discrete.html`
- `external/wpt/css/css-transitions/transition-behavior-events.html`
- `external/wpt/css/css-transitions/KeyframeEffect-getKeyframes-width-and-height-transition.tentative.html`
- `external/wpt/css/css-transitions/changing-while-transition-001.html`
- `external/wpt/css/css-transitions/starting-of-transitions-001.html`
- `external/wpt/css/css-transitions/CSSTransition-finished.tentative.html`
- `external/wpt/css/css-transitions/display-none-transition-finished.html`
- `external/wpt/css/css-transitions/parsing/transition-valid.html`
- `external/wpt/css/css-transitions/parsing/transition-property-valid.html`
- `external/wpt/css/css-transitions/parsing/transition-property-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-delay-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-behavior.html`
- `external/wpt/css/css-transitions/parsing/transition-shorthand.html`
- `external/wpt/css/css-transitions/parsing/transition-duration-valid.html`
- `external/wpt/css/css-transitions/parsing/transition-timing-function-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-delay-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-duration-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-property-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-timing-function-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-duration-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-delay-valid.html`
- `external/wpt/css/css-transitions/parsing/transition-timing-function-valid.html`
- `external/wpt/css/css-transitions/parsing/starting-style-parsing.html`
- `external/wpt/css/css-transitions/idlharness.html`
- `external/wpt/css/css-transitions/root-color-transition.html`
- `external/wpt/css/css-transitions/events-008.html`
- `external/wpt/css/css-transitions/render-blocking/no-transition-from-ua-to-blocking-stylesheet.html`
- `external/wpt/css/css-transitions/transitioncancel-003.html`
- `external/wpt/css/css-transitions/changing-while-transition-003.html`
- `external/wpt/css/css-transitions/historical.html`
- `external/wpt/css/css-transitions/events-001.html`
- `external/wpt/css/css-transitions/properties-value-001.html`
- `external/wpt/css/css-transitions/CSSTransition-effect.tentative.html`
- `external/wpt/css/css-transitions/starting-style-name-defining-rules.html`
- `external/wpt/css/css-transitions/inheritance.html`
- `external/wpt/css/css-transitions/transition-base-response-003.html`
- `external/wpt/css/css-transitions/top-layer-image-transition-crash.html`
- `external/wpt/css/css-transitions/properties-value-003.html`
- `external/wpt/css/css-transitions/events-007.html`
- `external/wpt/css/css-transitions/transition-behavior.html`
- `external/wpt/css/css-transitions/non-rendered-element-001.html`
- `external/wpt/css/css-transitions/inherit-background-color-transition.html`
- `external/wpt/css/css-transitions/transition-base-response-002.html`
- `external/wpt/css/css-transitions/events-003.html`
- `external/wpt/css/css-transitions/starting-style-size-container.html`
- `external/wpt/css/css-transitions/display-none-cancels-finished-transition.tentative.html`
- `external/wpt/css/css-transitions/starting-style-rule-pseudo-elements.html`
- `external/wpt/css/css-transitions/ua-important-001.tentative.html`
- `external/wpt/css/css-transitions/transition-base-response-001.html`
- `external/wpt/css/css-transitions/display-none-exit-transition-not-cancelled.tentative.html`
- `external/wpt/css/css-transitions/CSSTransition-currentTime.tentative.html`
- `external/wpt/css/css-transitions/KeyframeEffect-setKeyframes.tentative.html`
- `external/wpt/css/css-transitions/starting-style-revert-layer-cascade.html`
- `external/wpt/css/css-transitions/transition-duration-infinite-cancelation.html`
- `external/wpt/css/css-transitions/dynamic-root-element.html`
- `external/wpt/css/css-transitions/non-rendered-element-002.html`
- `external/wpt/css/css-transitions/events-006.html`
- `external/wpt/css/css-transitions/pseudo-elements-002.html`
- `external/wpt/css/css-transitions/pseudo-element-transform.html`
- `external/wpt/css/css-transitions/allow-discrete-auto-inset.html`
- `external/wpt/css/css-transitions/CSSTransition-canceling.tentative.html`
- `external/wpt/css/css-transitions/properties-value-inherit-002.html`
- `external/wpt/css/css-transitions/color-mix-interrupted-transition-serialization.tentative.html`
- `external/wpt/css/css-transitions/properties-value-implicit-001.html`
- `external/wpt/css/css-transitions/starting-style-adjustment.html`
- `external/wpt/css/css-transitions/transition-after-animation-001.html`
- `external/wpt/css/css-transitions/transition-important.html`
- `external/wpt/css/css-transitions/KeyframeEffect-target.tentative.html`
- `external/wpt/css/css-transitions/transition-001.html`
- `external/wpt/css/css-transitions/CSSTransition-startTime.tentative.html`
- `external/wpt/css/css-transitions/inherit-height-transition.html`
- `external/wpt/css/css-transitions/AnimationEffect-getComputedTiming.tentative.html`
- `external/wpt/css/css-transitions/ua-important-003.tentative.html`
- `external/wpt/css/css-transitions/transition-delay-001.html`
- `external/wpt/css/css-transitions/transition-in-iframe-001.html`
- `external/wpt/css/css-transitions/transitioncancel-001.html`
- `external/wpt/css/css-transitions/idlharness-2.html`
- `external/wpt/css/css-transitions/properties-shorthand-001.html`
- `external/wpt/css/css-transitions/properties-value-002.html`
- `external/wpt/css/css-transitions/before-load-001.html`
- `external/wpt/css/css-transitions/all-interpolates-same-as-explicit-property.html`
- `external/wpt/css/css-transitions/display-none-no-animations.html`
- `external/wpt/css/css-transitions/no-transition-for-unchanged-pointer-valued-properties.html`
- `external/wpt/css/css-transitions/starting-style-rule-basic.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-media-query.tentative.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-descriptors.tentative.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-rotate-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-font-variation-settings-dynamic.html`
- `external/wpt/css/css-values/tree-counting/calc-sibling-function.html`
- `external/wpt/css/css-values/tree-counting/calc-sibling-function-in-shadow-dom.html`
- `external/wpt/css/css-values/tree-counting/tree-scoped-sibling-function.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-container-query-invalidation.html`
- `external/wpt/css/css-values/tree-counting/trig-functions-in-gradient-position.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-invalidation.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-value-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-linear-gradient-gcs.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-percent-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-count-rule-cache.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-registered-properties-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-container-query.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-font-style-dynamic.html`
- `external/wpt/css/css-values/tree-counting/calc-sibling-function-parsing.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-palette-mix-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-transform-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-font-weight-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-scale-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-length-value-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-if-style-query.html`
- `external/wpt/css/css-values/tree-counting/trig-functions-with-runtime-angle-arguments.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html` (TIMEOUT (alone: PASS))
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/the-label-element/label-attributes.sub.html`
- `external/wpt/html/semantics/forms/the-label-element/move-form-associated-element-into-label-crash.html`
- `external/wpt/html/semantics/forms/the-label-element/proxy-click-to-associated-element.html`
- `external/wpt/html/semantics/forms/the-label-element/labels-live-label-removal.html`
- `external/wpt/html/semantics/forms/the-label-element/control-active-with-multiple-clicks.html`
- `external/wpt/html/semantics/forms/the-label-element/move-label-into-form-and-then-move-form-into-ancestor-crash.html`
- `external/wpt/html/semantics/forms/the-label-element/label-forwarded-click-pointer-properties.html`
- `external/wpt/html/semantics/forms/the-label-element/labels-live-attribute-changes.html`
- `external/wpt/html/semantics/forms/the-label-element/label-inside-anchor.html`
- `external/wpt/html/semantics/forms/the-label-element/disabled-labeled-control.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-interactive-content.html`
- `external/wpt/html/semantics/forms/the-label-element/labelable-elements.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-noninteractive-unlabelable-content.html`
- `external/wpt/html/semantics/forms/the-label-element/forward-focus-to-associated-element.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-noninteractive-labelable-content.html`
- `wpt_internal/switch-element/reftests/on-off-by-thumb.html`
- `wpt_internal/switch-element/reftests/accent-color.html`
- `wpt_internal/switch-element/reftests/parts-as-boxes.html`
- `wpt_internal/switch-element/reftests/ellipsis.html`
- `wpt_internal/switch-element/reftests/on-off-without-color.html`
- `wpt_internal/switch-element/reftests/empty-thumb.html`
- `wpt_internal/switch-element/reftests/unrendered-content.html`
- `wpt_internal/switch-element/reftests/on-off.html`
- `wpt_internal/switch-element/reftests/on-off-print.html`
- `wpt_internal/switch-element/rendering.html`
- `wpt_internal/switch-element/edge-cases.html`
- `wpt_internal/switch-element/activation.html`
- `wpt_internal/switch-element/drag-position.html`
- `wpt_internal/switch-element/accessibility.html`
- `wpt_internal/switch-element/forms.html`
- `wpt_internal/switch-element/state.html`
- `wpt_internal/switch-element/idl.html`
- `fast/forms/checkbox/checkbox-appearance-basic.html`
- `fast/forms/checkbox/checkbox-child-hidden.html`
- `fast/forms/checkbox/checkbox-click-indeterminate.html`
- `fast/forms/checkbox/checkbox-onchange.html`
- `fast/forms/checkbox/checkbox-keyboard-event.html`
- `fast/forms/checkbox/checkbox-default-value.html`
- `fast/forms/checkbox/checkbox-checked-state-affected-by-default-state.html`
- `fast/forms/checkbox/checkbox-indeterminate-checked.html`
- `fast/forms/checkbox/checkbox-appearance-change-by-checked.html`
- `fast/forms/checkbox/checkbox-focus-by-mouse.html`
- `fast/forms/checkbox/checkbox-nested-click-event-on-label.html`
- `fast/forms/checkbox/checkbox-change-event-free.html`

</details>

### Regressions: Passed

247 tests ran as expected, 2 didn't:

Ran 2026-12-27 00:39 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

304 tests: 245 passed, 55 skipped, 2 unexpected pass, 2 expected failures.

#### Didn't pass or didn't run

- `external/wpt/html/semantics/forms/the-label-element/proxy-modifier-click-to-associated-element.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] label with for attribute should proxy click events to the associated element on shift click
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] label with for attribute should proxy click events to the associated element on alt click
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] label with for attribute should proxy click events to the associated element on meta click
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-transitions/properties-value-inherit-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 290 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] background-color color(rgba) / events
    assert_equals: Expected TransitionEnd events triggered on .transition expected &quot;&quot; but got &quot;background-color:2s&quot;
  [FAIL] background-position-x length(pt) / events
    assert_equals: Expected TransitionEnd events triggered on .transition expected &quot;&quot; but got &quot;background-position-x:2s&quot;
  [FAIL] background-position-x length(pc) / events
    assert_equals: Expected TransitionEnd events triggered on .transition expected &quot;&quot; but got &quot;background-position-x:2s&quot;
  [FAIL] background-position-x length(px) / events
    assert_equals: Expected TransitionEnd events triggered on .transition expected &quot;&quot; but got &quot;background-position-x:2s&quot;
  [FAIL] background-position-x length(em) / events
    assert_equals: Expected TransitionEnd events triggered on .transition expected &quot;&quot; but got &quot;background-position-x:2s&quot;
  [FAIL] background-position-x length(ex) / events
    assert_equals: Expected TransitionEnd events triggered on .transition expected &quot;&quot; but got &quot;background-position-x:2s&quot;
  [FAIL] background-position-x length(mm) / events</pre>

  </details>
- `external/wpt/css/css-transitions/transition-events-with-document-change.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT).
- `external/wpt/css/css-transitions/transitioncancel-002.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT).
- `external/wpt/css/css-transitions/transition-property-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-007-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-duration-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-034-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-038-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-006-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-020-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-043-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-036-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-042-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-021-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-029-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-028-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-017-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-008-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-037-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-018-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-022-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-012-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-011-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-032-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-041-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-045-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-013-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-026-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-031-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-010-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-015-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-040-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-044-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-duration-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-014-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-030-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-delay-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-019-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-009-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-024-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-delay-000-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-035-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-023-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-duration-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-delay-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-039-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-005-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-005-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-006-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-025-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-027-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-016-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-033-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-010-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>245 passed</summary>

- `external/wpt/css/css-transitions/no-transition-from-css-animations.html`
- `external/wpt/css/css-transitions/animations/vertical-align-interpolation.html`
- `external/wpt/css/css-transitions/animations/change-duration-during-transition.html`
- `external/wpt/css/css-transitions/animations/move-after-transition.html`
- `external/wpt/css/css-transitions/animations/animate-with-color-mix-variadic.html`
- `external/wpt/css/css-transitions/animations/animate-with-color-mix.html`
- `external/wpt/css/css-transitions/animations/text-shadow-composition.html`
- `external/wpt/css/css-transitions/animations/color-transition-premultiplied.html`
- `external/wpt/css/css-transitions/animations/text-shadow-interpolation.html`
- `external/wpt/css/css-transitions/animations/transition-end-event-shorthands.html`
- `external/wpt/css/css-transitions/animations/transition-timing-function.html`
- `external/wpt/css/css-transitions/animations/z-index-interpolation.html`
- `external/wpt/css/css-transitions/animations/vertical-align-composition.html`
- `external/wpt/css/css-transitions/crashtests/transition-large-word-spacing-001.html`
- `external/wpt/css/css-transitions/crashtests/delete-image-set.html`
- `external/wpt/css/css-transitions/crashtests/interrupted-currentcolor-transition.html`
- `external/wpt/css/css-transitions/crashtests/transition-asan.html`
- `external/wpt/css/css-transitions/crashtests/clear-duration-in-transitionend.html`
- `external/wpt/css/css-transitions/crashtests/size-container-transition-crash.html`
- `external/wpt/css/css-transitions/crashtests/retarget-overlay-anchor-reattach-crash.html`
- `external/wpt/css/css-transitions/crashtests/transition-during-style-attr-mutation.html`
- `external/wpt/css/css-transitions/crashtests/transition-var-gradient-crash.html`
- `external/wpt/css/css-transitions/crashtests/transition-transform-translate-calculated-length-crash.html`
- `external/wpt/css/css-transitions/crashtests/transition-shape-outside-crash.html`
- `external/wpt/css/css-transitions/crashtests/firefox-bug-1941855.html`
- `external/wpt/css/css-transitions/transitioncancel-003.html`
- `external/wpt/css/css-transitions/events-008.html`
- `external/wpt/css/css-transitions/starting-style-size-container.html`
- `external/wpt/css/css-transitions/pseudo-elements-002.html`
- `external/wpt/css/css-transitions/changing-while-transition-003.html`
- `external/wpt/css/css-transitions/render-blocking/no-transition-from-ua-to-blocking-stylesheet.html`
- `external/wpt/css/css-transitions/parsing/transition-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-duration-valid.html`
- `external/wpt/css/css-transitions/parsing/transition-duration-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-timing-function-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-timing-function-valid.html`
- `external/wpt/css/css-transitions/parsing/transition-behavior.html`
- `external/wpt/css/css-transitions/parsing/transition-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-delay-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-shorthand.html`
- `external/wpt/css/css-transitions/parsing/transition-delay-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-delay-valid.html`
- `external/wpt/css/css-transitions/parsing/transition-property-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-valid.html`
- `external/wpt/css/css-transitions/parsing/transition-timing-function-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-property-valid.html`
- `external/wpt/css/css-transitions/parsing/starting-style-parsing.html`
- `external/wpt/css/css-transitions/parsing/transition-property-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-duration-computed.html`
- `external/wpt/css/css-transitions/properties-value-inherit-002.html`
- `external/wpt/css/css-transitions/ua-important-003.tentative.html`
- `external/wpt/css/css-transitions/currentcolor-interrupted-transition.html`
- `external/wpt/css/css-transitions/Element-getAnimations.tentative.html`
- `external/wpt/css/css-transitions/transition-base-response-002.html`
- `external/wpt/css/css-transitions/KeyframeEffect-getKeyframes.tentative.html`
- `external/wpt/css/css-transitions/KeyframeEffect-setKeyframes.tentative.html`
- `external/wpt/css/css-transitions/events-007.html`
- `external/wpt/css/css-transitions/CSSTransition-canceling.tentative.html`
- `external/wpt/css/css-transitions/starting-style-name-defining-rules.html`
- `external/wpt/css/css-transitions/color-mix-interrupted-transition-serialization.tentative.html`
- `external/wpt/css/css-transitions/after-change-style-inherited-try-fallback.html`
- `external/wpt/css/css-transitions/changing-while-transition-002.html`
- `external/wpt/css/css-transitions/display-none-cancels-finished-transition.tentative.html`
- `external/wpt/css/css-transitions/display-none-no-animations.html`
- `external/wpt/css/css-transitions/transition-reparented.html`
- `external/wpt/css/css-transitions/AnimationEffect-getComputedTiming.tentative.html`
- `external/wpt/css/css-transitions/events-004.html`
- `external/wpt/css/css-transitions/events-003.html`
- `external/wpt/css/css-transitions/transitions-retarget.html`
- `external/wpt/css/css-transitions/CSSTransition-finished.tentative.html`
- `external/wpt/css/css-transitions/transition-property-001.html`
- `external/wpt/css/css-transitions/event-dispatch.tentative.html`
- `external/wpt/css/css-transitions/no-transition-for-unchanged-pointer-valued-properties.html`
- `external/wpt/css/css-transitions/starting-style-rule-basic.html`
- `external/wpt/css/css-transitions/transition-zero-duration-with-delay.html`
- `external/wpt/css/css-transitions/properties-value-003.html`
- `external/wpt/css/css-transitions/starting-style-adjustment.html`
- `external/wpt/css/css-transitions/properties-value-001.html`
- `external/wpt/css/css-transitions/events-006.html`
- `external/wpt/css/css-transitions/non-rendered-element-004.tentative.html`
- `external/wpt/css/css-transitions/idlharness.html`
- `external/wpt/css/css-transitions/transition-behavior.html`
- `external/wpt/css/css-transitions/transition-test.html`
- `external/wpt/css/css-transitions/CSSTransition-effect.tentative.html`
- `external/wpt/css/css-transitions/transition-duration-001.html`
- `external/wpt/css/css-transitions/transition-remove-and-change-immediate.html`
- `external/wpt/css/css-transitions/properties-shorthand-001.html`
- `external/wpt/css/css-transitions/properties-value-002.html`
- `external/wpt/css/css-transitions/CSSTransition-transitionProperty.tentative.html`
- `external/wpt/css/css-transitions/starting-style-cascade.html`
- `external/wpt/css/css-transitions/transition-001.html`
- `external/wpt/css/css-transitions/transition-base-response-003.html`
- `external/wpt/css/css-transitions/infinite-duration-crash.html`
- `external/wpt/css/css-transitions/idlharness-2.html`
- `external/wpt/css/css-transitions/zero-duration-multiple-transition.html`
- `external/wpt/css/css-transitions/inheritance.html`
- `external/wpt/css/css-transitions/transition-behavior-events.html`
- `external/wpt/css/css-transitions/inherit-background-color-transition.html`
- `external/wpt/css/css-transitions/transition-after-animation-001.html`
- `external/wpt/css/css-transitions/non-rendered-element-001.html`
- `external/wpt/css/css-transitions/events-001.html`
- `external/wpt/css/css-transitions/display-none-transition-finished.html`
- `external/wpt/css/css-transitions/allow-discrete-auto-inset.html`
- `external/wpt/css/css-transitions/KeyframeEffect-getKeyframes-width-and-height-transition.tentative.html`
- `external/wpt/css/css-transitions/properties-value-inherit-003.html`
- `external/wpt/css/css-transitions/inherit-height-transition.html`
- `external/wpt/css/css-transitions/disconnected-element-001.html`
- `external/wpt/css/css-transitions/all-interpolates-same-as-explicit-property.html`
- `external/wpt/css/css-transitions/after-change-style-inherited.html`
- `external/wpt/css/css-transitions/events-002.html`
- `external/wpt/css/css-transitions/currentcolor-animation-001.html`
- `external/wpt/css/css-transitions/properties-value-implicit-001.html`
- `external/wpt/css/css-transitions/transition-cancel-elapsed-time-on-removal.html`
- `external/wpt/css/css-transitions/non-rendered-element-002.html`
- `external/wpt/css/css-transitions/KeyframeEffect-target.tentative.html`
- `external/wpt/css/css-transitions/transition-delay-001.html`
- `external/wpt/css/css-transitions/ua-important-002.tentative.html`
- `external/wpt/css/css-transitions/transition-duration-shorthand.html`
- `external/wpt/css/css-transitions/transitionevent-interface.html`
- `external/wpt/css/css-transitions/CSSTransition-not-canceling.tentative.html`
- `external/wpt/css/css-transitions/transitioncancel-001.html`
- `external/wpt/css/css-transitions/retargetted-transition-with-box-sizing.html`
- `external/wpt/css/css-transitions/root-color-transition.html`
- `external/wpt/css/css-transitions/starting-style-rule-none.html`
- `external/wpt/css/css-transitions/changing-while-transition-004.html`
- `external/wpt/css/css-transitions/inert-while-transitioning-to-display-none.html`
- `external/wpt/css/css-transitions/transition-base-response-001.html`
- `external/wpt/css/css-transitions/starting-style-revert-layer-cascade.html`
- `external/wpt/css/css-transitions/pseudo-element-transform.html`
- `external/wpt/css/css-transitions/custom-property-and-allow-discrete.html`
- `external/wpt/css/css-transitions/transition-property-002.html`
- `external/wpt/css/css-transitions/pseudo-elements-001.html`
- `external/wpt/css/css-transitions/events-005.html`
- `external/wpt/css/css-transitions/starting-style-rule-pseudo-elements.html`
- `external/wpt/css/css-transitions/CSSTransition-currentTime.tentative.html`
- `external/wpt/css/css-transitions/transition-duration-infinite-cancelation.html`
- `external/wpt/css/css-transitions/ua-important-001.tentative.html`
- `external/wpt/css/css-transitions/CSSTransition-startTime.tentative.html`
- `external/wpt/css/css-transitions/changing-while-transition-001.html`
- `external/wpt/css/css-transitions/transition-in-iframe-001.html`
- `external/wpt/css/css-transitions/before-load-001.html`
- `external/wpt/css/css-transitions/shadow-root-insertion.html`
- `external/wpt/css/css-transitions/starting-style-first-letter-crash.html`
- `external/wpt/css/css-transitions/transition-important.html`
- `external/wpt/css/css-transitions/Document-getAnimations.tentative.html`
- `external/wpt/css/css-transitions/unregistered-custom-property-transition.html`
- `external/wpt/css/css-transitions/dynamic-root-element.html`
- `external/wpt/css/css-transitions/CSSTransition-ready.tentative.html`
- `external/wpt/css/css-transitions/starting-of-transitions-001.html`
- `external/wpt/css/css-transitions/top-layer-image-transition-crash.html`
- `external/wpt/css/css-transitions/historical.html`
- `external/wpt/css/css-transitions/transition-background-position-with-edge-offset.html`
- `external/wpt/css/css-transitions/display-none-exit-transition-not-cancelled.tentative.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-font-weight-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-length-value-dynamic.html`
- `external/wpt/css/css-values/tree-counting/tree-scoped-sibling-function.html`
- `external/wpt/css/css-values/tree-counting/calc-sibling-function-in-shadow-dom.html`
- `external/wpt/css/css-values/tree-counting/sibling-count-rule-cache.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-linear-gradient-gcs.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-rotate-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-container-query-invalidation.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-font-variation-settings-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-value-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-transform-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-media-query.tentative.html`
- `external/wpt/css/css-values/tree-counting/trig-functions-in-gradient-position.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-percent-dynamic.html`
- `external/wpt/css/css-values/tree-counting/calc-sibling-function.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-descriptors.tentative.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-registered-properties-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-font-style-dynamic.html`
- `external/wpt/css/css-values/tree-counting/calc-sibling-function-parsing.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-scale-dynamic.html`
- `external/wpt/css/css-values/tree-counting/trig-functions-with-runtime-angle-arguments.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-palette-mix-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-invalidation.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-container-query.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-if-style-query.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/the-label-element/label-attributes.sub.html`
- `external/wpt/html/semantics/forms/the-label-element/disabled-labeled-control.html`
- `external/wpt/html/semantics/forms/the-label-element/forward-focus-to-associated-element.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-noninteractive-unlabelable-content.html`
- `external/wpt/html/semantics/forms/the-label-element/control-active-with-multiple-clicks.html`
- `external/wpt/html/semantics/forms/the-label-element/move-form-associated-element-into-label-crash.html`
- `external/wpt/html/semantics/forms/the-label-element/labels-live-attribute-changes.html`
- `external/wpt/html/semantics/forms/the-label-element/labels-live-label-removal.html`
- `external/wpt/html/semantics/forms/the-label-element/label-inside-anchor.html`
- `external/wpt/html/semantics/forms/the-label-element/move-label-into-form-and-then-move-form-into-ancestor-crash.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-interactive-content.html`
- `external/wpt/html/semantics/forms/the-label-element/proxy-click-to-associated-element.html`
- `external/wpt/html/semantics/forms/the-label-element/label-forwarded-click-pointer-properties.html`
- `external/wpt/html/semantics/forms/the-label-element/labelable-elements.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-noninteractive-labelable-content.html`
- `fast/forms/checkbox/checkbox-appearance-change-by-checked.html`
- `fast/forms/checkbox/checkbox-default-value.html`
- `fast/forms/checkbox/checkbox-change-event-free.html`
- `fast/forms/checkbox/checkbox-child-hidden.html`
- `fast/forms/checkbox/checkbox-click-indeterminate.html`
- `fast/forms/checkbox/checkbox-nested-click-event-on-label.html`
- `fast/forms/checkbox/checkbox-appearance-basic.html`
- `fast/forms/checkbox/checkbox-focus-by-mouse.html`
- `fast/forms/checkbox/checkbox-keyboard-event.html`
- `fast/forms/checkbox/checkbox-checked-state-affected-by-default-state.html`
- `fast/forms/checkbox/checkbox-onchange.html`
- `fast/forms/checkbox/checkbox-indeterminate-checked.html`

</details>

### Security review: Passed

- No new IPC, nothing cross-origin, no buffers or integer arithmetic on untrusted input (the CSS value is a parsed number, clamped).
- Script can run from DefaultEventHandler (the switch dispatches input, change and a simulated click), as the slider and checkbox do; drag state is reset before the click is dispatched and nothing touches the element after it.
- Nothing runs script during style or layout: StyleAdjuster and ManuallyAssignSlots only read the children, and the drag override is a GC'd property set held by a Member.
- Drag ends on removal, disabling and state change, releasing pointer capture, so no stale capture target is kept.
- HandleLocalEvents updates style only for the dragged pointer's trusted pointermove.
- Independent review: ok after one fix (the drag path now responds only to trusted input).
- `<switch>` adds a pointer-drag path that captures the pointer and can end in a user-agent click, which the browser marks trusted; script can't use synthetic events to fake that click or take pointer capture.
- The drag state, the capture and the style override are released when the switch is removed, disabled or changed, without running script, and the override is never stored in the style cache.
- Update: when a drag starts the switch forces style and layout twice from its event handler (as getBoundingClientRect() does; no script runs in between), and DragController::DraggableNode walks the layout ancestors of the pressed node, only while SwitchElement is enabled.
- Independent review of the ff2aee7/8a1d68b update: ok after one fix (a short touch drag could get a second click from the tap).
- Only trusted, non-touch-compat pointer and mouse events can start, move or end a drag; the forced layouts that measure travel run with script forbidden, and removal or disabling cancels the drag.

Ran 2026-12-27 00:39 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Not passed**: 207/208 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 17 tests ran as expected, 2 didn't: New failures: wpt_internal/switch-element/dragging.html, wpt_internal/switch-element/switch-position.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/switch-element`.

Ran 2026-12-26 08:45 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

20 tests: 17 passed, 3 failed.

### Didn't pass or didn't run

- `switch-element/tests/switch-position.html`: **failed** (14/15 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  switch-position() is valid wherever a number is
  assert_true: switch-position() is &quot;valid wherever a &lt;number&gt; is valid&quot; (#the-thumb-position): transition-timing-function: cubic-bezier(switch-position(), 0, 1, 1) expected true got false</pre>

  </details>
- `wpt_internal/switch-element/dragging.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] a drag ends when the user presses Space
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;</pre>

  </details>
- `wpt_internal/switch-element/switch-position.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] switch-position() is valid wherever a number is
    assert_true: switch-position() is &quot;valid wherever a &lt;number&gt; is valid&quot; (#the-thumb-position): transition-timing-function: cubic-bezier(switch-position(), 0, 1, 1) expected true got false</pre>

  </details>

<details markdown="1"><summary>17 passed</summary>

- `switch-element/tests/accessibility.html` (7/7 subtests)
- `switch-element/tests/activation.html` (28/28 subtests)
- `switch-element/tests/drag-position.html` (33/33 subtests)
- `switch-element/tests/dragging.html` (42/42 subtests)
- `switch-element/tests/forms.html` (13/13 subtests)
- `switch-element/tests/idl.html` (14/14 subtests)
- `switch-element/tests/rendering.html` (31/31 subtests)
- `switch-element/tests/state.html` (16/16 subtests)
- `switch-element/tests/reftests/accent-color.html` (1/1 subtests)
- `switch-element/tests/reftests/ellipsis.html` (1/1 subtests)
- `switch-element/tests/reftests/empty-thumb.html` (1/1 subtests)
- `switch-element/tests/reftests/on-off-by-thumb.html` (1/1 subtests)
- `switch-element/tests/reftests/on-off-print.html` (1/1 subtests)
- `switch-element/tests/reftests/on-off-without-color.html` (1/1 subtests)
- `switch-element/tests/reftests/on-off.html` (1/1 subtests)
- `switch-element/tests/reftests/parts-as-boxes.html` (1/1 subtests)
- `switch-element/tests/reftests/unrendered-content.html` (1/1 subtests)

</details>

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Pending**

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

This check is still running, or hasn't run yet for this version of the patch.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No new IPC, nothing cross-origin, no buffers or integer arithmetic on untrusted input (the CSS value is a parsed number, clamped).
- Script can run from DefaultEventHandler (the switch dispatches input, change and a simulated click), as the slider and checkbox do; drag state is reset before the click is dispatched and nothing touches the element after it.
- Nothing runs script during style or layout: StyleAdjuster and ManuallyAssignSlots only read the children, and the drag override is a GC'd property set held by a Member.
- Drag ends on removal, disabling and state change, releasing pointer capture, so no stale capture target is kept.
- HandleLocalEvents updates style only for the dragged pointer's trusted pointermove.
- Independent review: ok after one fix (the drag path now responds only to trusted input).
- `<switch>` adds a pointer-drag path that captures the pointer and can end in a user-agent click, which the browser marks trusted; script can't use synthetic events to fake that click or take pointer capture.
- The drag state, the capture and the style override are released when the switch is removed, disabled or changed, without running script, and the override is never stored in the style cache.
- Update: when a drag starts the switch forces style and layout twice from its event handler (as getBoundingClientRect() does; no script runs in between), and DragController::DraggableNode walks the layout ancestors of the pressed node, only while SwitchElement is enabled.
- Independent review of the ff2aee7/8a1d68b update: ok after one fix (a short touch drag could get a second click from the tap).
- Only trusted, non-touch-compat pointer and mouse events can start, move or end a drag; the forced layouts that measure travel run with script forbidden, and removal or disabling cancels the drag.

Config: [confirmed flaky tests](https://github.com/arronei/project-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
