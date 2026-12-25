# The `tree` element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

172/173 proposal tests; web_tests: 13 tests ran as expected, 5 didn't: New failures: wpt_internal/tree-element/pseudo-elements.html, wpt_internal/tree-element/type-ahead.html, wpt_internal/tree-element/edge-cases.html, wpt_internal/tree-element/pointer.html, wpt_internal/tree-element/keyboard.html

Ran 2026-12-25 06:12 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

38 tests: 29 passed, 3 skipped, 6 failed.

#### Didn't pass or didn't run

- `tree-element/tests/pseudo-elements.html`: **failed** (7/8 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a click on a leaf&#39;s ::tree-toggle does not activate it
  assert_array_equals: a click on a leaf&#39;s toggle does nothing more: step 3 returns before the item is activated (#pointer) lengths differ, expected array [] length 0, got [&quot;activate readme&quot;] length 1</pre>

  </details>
- `wpt_internal/tree-element/pseudo-elements.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a click on a leaf&#39;s ::tree-toggle does not activate it
    assert_array_equals: a click on a leaf&#39;s toggle does nothing more: step 3 returns before the item is activated (#pointer) lengths differ, expected array [] length 0, got [&quot;activate readme&quot;] length 1
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tree-element/type-ahead.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] typing &quot;.&quot; moves to an item that starts with it
    assert_equals: any printable character is typed, not just letters (#type-ahead) expected &quot;i1&quot; but got &quot;i0&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tree-element/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] items made by script
    promise_test: Unhandled rejection with value: object &quot;TypeError: Failed to construct &#39;HTMLLeafElement&#39;: Illegal constructor&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tree-element/pointer.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a click on a select in a row is left to it
    assert_array_equals: the control gets the click, once (#pointer, step 1) lengths differ, expected array [&quot;click&quot;] length 1, got [] length 0
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tree-element/keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] * opens every branch at the focused item&#39;s level
    assert_true: the sibling branch opens expected true got false
  [FAIL] a row can hold several controls, reached with Tab in order
    assert_equals: the second expected &quot;link&quot; but got &quot;delete&quot;
  [FAIL] * from a leaf, on disabled branches, and on open ones
    assert_array_equals: on a leaf, * opens each of its siblings that is a branch, and nothing at other levels (#keyboard) lengths differ, expected array [&quot;a&quot;, &quot;a1&quot;, &quot;a3&quot;, &quot;a4&quot;] length 4, got [&quot;a&quot;, &quot;a4&quot;] length 2
  [FAIL] * fires beforetoggle at each branch it opens, and a page can refuse one
    assert_array_equals: beforetoggle fires at each closed branch, in tree order (#keyboard, #beforetoggle-event) lengths differ, expected array [&quot;a closed&gt;open&quot;, &quot;d closed&gt;open&quot;, &quot;e closed&gt;open&quot;] length 3, got [] length 0
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tree-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/tree-element/manual/find-in-page-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/tree-element/manual/rendering-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>29 passed</summary>

- `tree-element/tests/accessibility.html` (6/6 subtests)
- `tree-element/tests/events.html` (25/25 subtests)
- `tree-element/tests/examples.html` (11/11 subtests)
- `tree-element/tests/focus.html` (13/13 subtests)
- `tree-element/tests/idl.html` (16/16 subtests)
- `tree-element/tests/keyboard.html` (20/20 subtests)
- `tree-element/tests/pointer.html` (15/15 subtests)
- `tree-element/tests/rendering.html` (16/16 subtests)
- `tree-element/tests/revealing.html` (7/7 subtests)
- `tree-element/tests/rows.html` (7/7 subtests)
- `tree-element/tests/stray.html` (9/9 subtests)
- `tree-element/tests/type-ahead.html` (16/16 subtests)
- `tree-element/tests/reftests/default-tree.html` (1/1 subtests)
- `tree-element/tests/reftests/stray-items.html` (1/1 subtests)
- `tree-element/tests/reftests/styling-example.html` (1/1 subtests)
- `tree-element/tests/reftests/tree-group.html` (1/1 subtests)
- `wpt_internal/tree-element/examples.html`
- `wpt_internal/tree-element/reftests/stray-items.html`
- `wpt_internal/tree-element/reftests/default-tree.html`
- `wpt_internal/tree-element/reftests/tree-group.html`
- `wpt_internal/tree-element/reftests/styling-example.html`
- `wpt_internal/tree-element/stray.html`
- `wpt_internal/tree-element/focus.html`
- `wpt_internal/tree-element/accessibility.html`
- `wpt_internal/tree-element/idl.html`
- `wpt_internal/tree-element/rendering.html`
- `wpt_internal/tree-element/revealing.html`
- `wpt_internal/tree-element/events.html`
- `wpt_internal/tree-element/rows.html`

</details>

### Memory safety: Not passed

222 tests ran as expected, 6 didn't: 1 of them also fail without the feature. New failures: wpt_internal/tree-element/keyboard.html, wpt_internal/tree-element/pseudo-elements.html, wpt_internal/tree-element/pointer.html, wpt_internal/tree-element/edge-cases.html, wpt_internal/tree-element/type-ahead.html

Ran 2026-12-25 06:12 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

231 tests: 222 passed, 3 skipped, 1 known failure, 5 failed.

#### Didn't pass or didn't run

- `wpt_internal/tree-element/keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] * opens every branch at the focused item&#39;s level
    assert_true: the sibling branch opens expected true got false
  [FAIL] a row can hold several controls, reached with Tab in order
    assert_equals: the second expected &quot;link&quot; but got &quot;delete&quot;
  [FAIL] * from a leaf, on disabled branches, and on open ones
    assert_array_equals: on a leaf, * opens each of its siblings that is a branch, and nothing at other levels (#keyboard) lengths differ, expected array [&quot;a&quot;, &quot;a1&quot;, &quot;a3&quot;, &quot;a4&quot;] length 4, got [&quot;a&quot;, &quot;a4&quot;] length 2
  [FAIL] * fires beforetoggle at each branch it opens, and a page can refuse one
    assert_array_equals: beforetoggle fires at each closed branch, in tree order (#keyboard, #beforetoggle-event) lengths differ, expected array [&quot;a closed&gt;open&quot;, &quot;d closed&gt;open&quot;, &quot;e closed&gt;open&quot;] length 3, got [] length 0
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tree-element/pseudo-elements.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a click on a leaf&#39;s ::tree-toggle does not activate it
    assert_array_equals: a click on a leaf&#39;s toggle does nothing more: step 3 returns before the item is activated (#pointer) lengths differ, expected array [] length 0, got [&quot;activate readme&quot;] length 1
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tree-element/pointer.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a click on a select in a row is left to it
    assert_array_equals: the control gets the click, once (#pointer, step 1) lengths differ, expected array [&quot;click&quot;] length 1, got [] length 0
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tree-element/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] items made by script
    promise_test: Unhandled rejection with value: object &quot;TypeError: Failed to construct &#39;HTMLLeafElement&#39;: Illegal constructor&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tree-element/type-ahead.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] typing &quot;.&quot; moves to an item that starts with it
    assert_equals: any printable character is typed, not just letters (#type-ahead) expected &quot;i1&quot; but got &quot;i0&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-values/tree-counting/sibling-function-container-query.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [32632:21148:1224/215836.893:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::MediaQueryFeatureExpNode::Name [0x7ff67a97cb47+167]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::EvalFeature [0x7ff67a979d0c+86c]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::Eval [0x7ff67a95ed1e+2ee]</pre>

  </details>
- `wpt_internal/tree-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/tree-element/manual/rendering-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/tree-element/manual/find-in-page-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>222 passed</summary>

- `wpt_internal/tree-element/revealing.html`
- `wpt_internal/tree-element/reftests/default-tree.html`
- `wpt_internal/tree-element/reftests/styling-example.html`
- `wpt_internal/tree-element/reftests/stray-items.html`
- `wpt_internal/tree-element/reftests/tree-group.html`
- `wpt_internal/tree-element/idl.html`
- `wpt_internal/tree-element/events.html`
- `wpt_internal/tree-element/rows.html`
- `wpt_internal/tree-element/rendering.html`
- `wpt_internal/tree-element/stray.html`
- `wpt_internal/tree-element/accessibility.html`
- `wpt_internal/tree-element/focus.html`
- `wpt_internal/tree-element/examples.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-scale-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-transform-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-font-variation-settings-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-font-style-dynamic.html`
- `external/wpt/css/css-values/tree-counting/calc-sibling-function.html`
- `external/wpt/css/css-values/tree-counting/trig-functions-with-runtime-angle-arguments.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-descriptors.tentative.html`
- `external/wpt/css/css-values/tree-counting/tree-scoped-sibling-function.html`
- `external/wpt/css/css-values/tree-counting/trig-functions-in-gradient-position.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-value-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-length-value-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-invalidation.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-percent-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-if-style-query.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-palette-mix-dynamic.html`
- `external/wpt/css/css-values/tree-counting/calc-sibling-function-parsing.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-linear-gradient-gcs.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-rotate-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-registered-properties-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-count-rule-cache.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-media-query.tentative.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-container-query-invalidation.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-font-weight-dynamic.html`
- `external/wpt/css/css-values/tree-counting/calc-sibling-function-in-shadow-dom.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-default-value.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-negative.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-order.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-zero.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter-frame.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-positive.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-keyboard-activation.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-add-summary.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-summary-change-after-rendering.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-details-element-fragment.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggleEvent.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/modified-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-window-find-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute-dynamic-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source-commandfor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-cq-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-content-user-modify.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-name-exclusivity-fragment-insertion.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-ax-slot-recalc-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-top-layer-elements-in-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/closed-details-layout-apis.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-findstring-crash.html`
- `external/wpt/shadow-dom/focus-navigation/delegatesFocus-highlight-sibling.html`
- `external/wpt/shadow-dom/focus-navigation/focus-unassignable-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-reverse-unassigned-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-web-component-radio.html`
- `external/wpt/shadow-dom/focus-navigation/menu/tentative/focus-menu-elements.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-004.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-visual-wrapped-fragmentation.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-owning-seed-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-fixed-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-negative-margin-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-overlapping-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-010.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-018.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-overlapping-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-017.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-row-vertical-rl-rtl.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-006.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-015.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-descendants-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-visual-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/carousel-grid-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-fragmented-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-003.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-columns.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-full-width-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-pseudo-elements.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-020.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-auto-flow-reading-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-column-vertical-rl-rtl.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-display-contents.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-021.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-position-absolute.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-absolute-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-flow.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-010.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-slots.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-008.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-007.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-007.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-011.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-011.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-negative-margin-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-iframe.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-rows.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-nested-grids.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-absolute-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-visual-fragmentation.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-fixed-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-006.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-013.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-004.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-on-shadow-host.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-fragmented-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-009.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-focusable-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dense-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-popover.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-012.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-002.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-005.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-focusable-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dense-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-008.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-column-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/simplified-layout.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-001.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-owning-seed-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-across-scopes.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row-fill-reverse-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-absolute-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/source-order-valid.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-014.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-row-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-columns-fragmentation.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-row-vertical-rl-rtl.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-016.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-019.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column-fill-reverse-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-column-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-position-fixed.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-002.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-fixed-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-reading-order-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-absolute-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-full-width-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-fixed-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-003.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/source-order-invalid.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/normal.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-001.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-navigation-scroller-interactive-child.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-navigation-scroller-delegatesFocus.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-navigation-scroller-tabindex.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-scroller-layout-update.html`
- `external/wpt/shadow-dom/focus-navigation/focus-nested-unassignable-slots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-radio-group-shadow-roots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-shadow-in-fallback.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-with-tabindex.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-shadow-in-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slots-in-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-with-negative-index.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-fallback-default-tabindex.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-with-delegatesFocus.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested-delegatesFocus.html`
- `external/wpt/shadow-dom/focus-navigation/focus-reverse-unassignable-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-nested-slots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested-2levels.html`
- `external/wpt/shadow-dom/focus-navigation/focus-negative-tabindex-at-end-of-shadow-tree.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested-fallback.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-fallback.html`
- `fast/forms/label/labels-add-htmlFor-label.html`
- `fast/forms/label/detached-document.html`
- `fast/forms/label/labels-change-htmlFor-attribute.html`
- `fast/forms/label/contenteditable-label-focus-tab.html`
- `fast/forms/label/labels-owner-node-adopted.html`
- `fast/forms/label/label-assertion-with-active-style.html`
- `fast/forms/label/label-click.html`
- `fast/forms/label/labelable-elements.html`
- `fast/forms/label/hover-on-moving-mouse-checkbox-to-parent-label.html`
- `fast/forms/label/contenteditable-label-focus.html`
- `fast/forms/label/label-focus.html`
- `fast/forms/label/labels-item-index.html`
- `fast/forms/label/label-selection-by-textSelection-and-click.html`
- `fast/forms/label/labels-contenteditable.html`
- `fast/forms/label/labels-add-parent-label.html`
- `fast/forms/label/labels-set-htmlFor-attribute.html`
- `fast/forms/label/labels-multiple-sibling-labels.html`
- `fast/forms/label/labels-remove-htmlFor-label.html`
- `fast/forms/label/label-event-order.html`
- `fast/forms/label/label-click-by-script.html`
- `fast/forms/label/selection-disabled-label.html`
- `fast/forms/label/labels-custom-property.html`
- `fast/forms/label/labels-remove-parent-label.html`
- `fast/forms/label/label-selection.html`
- `fast/forms/label/label-contains-other-interactive-content.html`
- `fast/forms/label/label-control.html`
- `fast/forms/label/label-selection-by-dragging.html`
- `fast/forms/label/continous-click-on-label.html`
- `fast/forms/label/labels-remove-htmlFor-attribute.html`
- `fast/forms/label/labels-parent-and-sibling-labels.html`

</details>

### Regressions: Passed

209 tests ran as expected, 1 didn't: 1 of them also fail without the feature.

Ran 2026-12-25 06:12 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

210 tests: 209 passed, 1 known failure.

#### Didn't pass or didn't run

- `external/wpt/css/css-values/tree-counting/sibling-function-container-query.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [28980:53512:1224/214002.830:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff82f4e6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff82f4c0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff82f31eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff82f31ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff82f2e956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff82f2e8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::MediaQueryFeatureExpNode::Name [0x7fffc9ee57ab+5b]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fffc9ee4436+316]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fffc9ed9079+119]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::Eval [0x7fffc9a8ca0d+13d]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7fffc9a8b68f+16f]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7fffc9a8b030+2c0]</pre>

  </details>

<details markdown="1"><summary>209 passed</summary>

- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-positive.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-order.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-negative.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter-frame.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-zero.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-default-value.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/modified-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute-dynamic-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-content-user-modify.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-keyboard-activation.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/closed-details-layout-apis.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-add-summary.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-name-exclusivity-fragment-insertion.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-findstring-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggleEvent.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-cq-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-ax-slot-recalc-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-summary-change-after-rendering.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-top-layer-elements-in-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-window-find-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source-commandfor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-details-element-fragment.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-scroller-layout-update.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-navigation-scroller-interactive-child.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-navigation-scroller-tabindex.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-navigation-scroller-delegatesFocus.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested-delegatesFocus.html`
- `external/wpt/shadow-dom/focus-navigation/menu/tentative/focus-menu-elements.html`
- `external/wpt/shadow-dom/focus-navigation/focus-negative-tabindex-at-end-of-shadow-tree.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-012.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-overlapping-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/source-order-valid.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-descendants-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-columns.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-003.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-010.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-flow.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-fixed-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-019.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-on-shadow-host.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-focusable-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-full-width-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-position-absolute.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-fixed-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-absolute-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-001.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-column-vertical-rl-rtl.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-006.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-002.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-006.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-owning-seed-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-column-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-full-width-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-absolute-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-007.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-fragmented-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-017.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-015.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-fixed-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-position-fixed.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-visual-wrapped-fragmentation.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-021.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-016.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-013.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-fixed-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-visual-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-absolute-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row-fill-reverse-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-row-vertical-rl-rtl.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-011.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-007.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-002.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-auto-flow-reading-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-nested-grids.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/simplified-layout.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-008.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-visual-fragmentation.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-rows.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/carousel-grid-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-020.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-reading-order-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-absolute-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-005.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-columns-fragmentation.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-008.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-001.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-004.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-focusable-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/normal.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dense-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-negative-margin-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-negative-margin-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-row-vertical-rl-rtl.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-018.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-slots.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-column-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-owning-seed-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-fragmented-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-display-contents.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dense-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-overlapping-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-iframe.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-003.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-popover.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-across-scopes.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column-fill-reverse-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-011.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-row-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-pseudo-elements.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-004.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-009.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-014.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-010.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/source-order-invalid.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slots-in-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested-2levels.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-shadow-in-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-nested-unassignable-slots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-web-component-radio.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-shadow-in-fallback.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-radio-group-shadow-roots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-reverse-unassigned-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-unassignable-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-with-delegatesFocus.html`
- `external/wpt/shadow-dom/focus-navigation/delegatesFocus-highlight-sibling.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested.html`
- `external/wpt/shadow-dom/focus-navigation/focus-nested-slots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-fallback-default-tabindex.html`
- `external/wpt/shadow-dom/focus-navigation/focus-reverse-unassignable-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-with-tabindex.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-fallback.html`
- `external/wpt/shadow-dom/focus-navigation/focus-with-negative-index.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested-fallback.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-scale-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-font-weight-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-palette-mix-dynamic.html`
- `external/wpt/css/css-values/tree-counting/calc-sibling-function.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-value-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-transform-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-font-style-dynamic.html`
- `external/wpt/css/css-values/tree-counting/calc-sibling-function-in-shadow-dom.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-descriptors.tentative.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-font-variation-settings-dynamic.html`
- `external/wpt/css/css-values/tree-counting/calc-sibling-function-parsing.html`
- `external/wpt/css/css-values/tree-counting/trig-functions-in-gradient-position.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-media-query.tentative.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-if-style-query.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-rotate-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-percent-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-count-rule-cache.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-registered-properties-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-container-query-invalidation.html`
- `external/wpt/css/css-values/tree-counting/trig-functions-with-runtime-angle-arguments.html`
- `external/wpt/css/css-values/tree-counting/tree-scoped-sibling-function.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-invalidation.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-length-value-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-linear-gradient-gcs.html`
- `fast/forms/label/labels-item-index.html`
- `fast/forms/label/label-selection-by-textSelection-and-click.html`
- `fast/forms/label/contenteditable-label-focus-tab.html`
- `fast/forms/label/labels-add-parent-label.html`
- `fast/forms/label/detached-document.html`
- `fast/forms/label/contenteditable-label-focus.html`
- `fast/forms/label/labels-parent-and-sibling-labels.html`
- `fast/forms/label/labels-multiple-sibling-labels.html`
- `fast/forms/label/label-contains-other-interactive-content.html`
- `fast/forms/label/labels-remove-htmlFor-attribute.html`
- `fast/forms/label/labels-add-htmlFor-label.html`
- `fast/forms/label/continous-click-on-label.html`
- `fast/forms/label/selection-disabled-label.html`
- `fast/forms/label/label-selection.html`
- `fast/forms/label/label-focus.html`
- `fast/forms/label/label-click.html`
- `fast/forms/label/label-click-by-script.html`
- `fast/forms/label/label-control.html`
- `fast/forms/label/labels-contenteditable.html`
- `fast/forms/label/label-event-order.html`
- `fast/forms/label/label-assertion-with-active-style.html`
- `fast/forms/label/labelable-elements.html`
- `fast/forms/label/labels-remove-parent-label.html`
- `fast/forms/label/labels-owner-node-adopted.html`
- `fast/forms/label/labels-remove-htmlFor-label.html`
- `fast/forms/label/labels-change-htmlFor-attribute.html`
- `fast/forms/label/label-selection-by-dragging.html`
- `fast/forms/label/labels-custom-property.html`
- `fast/forms/label/labels-set-htmlFor-attribute.html`
- `fast/forms/label/hover-on-moving-mouse-checkbox-to-parent-label.html`

</details>

### Security review: Passed

- No IPC, no new storage and nothing cross-origin.
- Script runs only where the spec fires events: beforetoggle and activate from user actions and the open setter, toggle from a cancellable DOM-manipulation task holding the branch with WrapPersistent (as `<details>` does), and the focus fix-up task holds the branch with WrapWeakPersistent and rechecks the tree and focus before acting.
- After each event the code rechecks state (the open attribute, the tree) instead of trusting values read before it.
- Nothing runs script during style, layout or slot assignment: ManuallyAssignSlots only reads children, and tree-level() only walks parents.
- GC objects are held in Member, WeakMember and HeapVector; type-ahead indexes a String only within its length.
- The row's UA shadow root and the item's slots are created by the engine, never from page input.

Ran 2026-12-25 06:12 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Pending**

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/tree-element`.

This check is still running, or hasn't run yet for this version of the patch.

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Pending**

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

This check is still running, or hasn't run yet for this version of the patch.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Pending**

The patch writer's review against Chromium's security guidelines.

This check is still running, or hasn't run yet for this version of the patch.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
