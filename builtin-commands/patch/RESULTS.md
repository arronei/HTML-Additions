# More built-in commands patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 48/48 proposal tests; web_tests: All 7 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/builtin-commands`.

Ran 2026-12-17 23:19 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 26.7 minutes.

13 tests: 12 passed, 1 skipped.

### Didn't pass or didn't run

- `builtin-commands/tests/fullscreen.html`: **skipped**. Couldn't run in Chrome here: every subtest's precondition failed.
  <details><summary>Log excerpt</summary>

  ```text
  PRECONDITION_FAILED  A click from script, without user activation, doesn't enter fullscreen
  This browser refuses fullscreen requests here.
  PRECONDITION_FAILED  exit-fullscreen does nothing when the target isn't fullscreen
  This browser refuses fullscreen requests here.
  PRECONDITION_FAILED  toggle-fullscreen enters and leaves fullscreen
  This browser refuses fullscreen requests here.
  PRECONDITION_FAILED  request-fullscreen and exit-fullscreen
  This browser refuses fullscreen requests here.
  ```
  </details>

<details><summary>12 passed</summary>

- `builtin-commands/tests/copy-text.html` (8/8 subtests)
- `builtin-commands/tests/details.html` (5/5 subtests)
- `builtin-commands/tests/events.html` (17/17 subtests)
- `builtin-commands/tests/idl.html` (15/15 subtests)
- `builtin-commands/tests/media.html` (3/3 subtests)
- `wpt_internal/builtin-commands/copy-text.https.html`
- `wpt_internal/builtin-commands/details.html`
- `wpt_internal/builtin-commands/media.html`
- `wpt_internal/builtin-commands/events.html`
- `wpt_internal/builtin-commands/fullscreen.html`
- `wpt_internal/builtin-commands/edge-cases.https.html`
- `wpt_internal/builtin-commands/idl.html`

</details>

## Memory safety

**Not passed**: 60 tests ran as expected (59 passed, 1 didn't), 2 didn't: New failures: external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html, external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

Ran 2026-12-17 23:19 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 2.8 minutes.

62 tests: 59 passed, 1 expected failure, 2 failed.

### Didn't pass or didn't run

- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] invoking number input with step-up action increments value
    assert_equals: expected 1 but got 0
  [FAIL] invoking number input with step-up action (case-insensitive) increments value
    assert_equals: expected 1 but got 0
  [FAIL] invoking number input with step-down action decrements value
    assert_equals: expected -1 but got 0
  [FAIL] invoking number input with step-down action (case-insensitive) decrements value
    assert_equals: expected -1 but got 0
  Harness: the test ran to completion.
  ```
  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] page-up command scrolls up
    assert_less_than: Scroll position should decrease expected a number less than 400 but got 400
  [FAIL] page-down command scrolls down
    assert_greater_than: Scroll position should increase expected a number greater than 0 but got 0
  [FAIL] page-left command scrolls left
    assert_less_than: Scroll position should decrease expected a number less than 400 but got 400
  [FAIL] page-right command scrolls right
    assert_greater_than: Scroll position should increase expected a number greater than 0 but got 0
  [FAIL] page-right works on horizontal-only container
    assert_greater_than: Horizontal scroll should increase expected a number greater than 0 but got 0
  [FAIL] page-down works on vertical-only container
    assert_greater_than: Vertical scroll should increase expected a number greater than 0 but got 0
  [FAIL] page-block-end scrolls down in horizontal writing mode
    assert_greater_than: Scroll position should increase expected a number greater than 0 but got 0
  ```
  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-video-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS TIMEOUT.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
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
  Harness: the test ran to completion.
  ```
  </details>

<details><summary>59 passed</summary>

- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/generic-eventtarget-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/fullscreen-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/commandfor-shadow-host.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch-content-attribute.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-dispatch-shadow.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-close-target-non-dialog-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/toggleevent-source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-summary-change-after-rendering.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-keyboard-activation.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-ax-slot-recalc-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-details-element-fragment.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute-dynamic-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-content-user-modify.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/closed-details-layout-apis.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-top-layer-elements-in-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-cq-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source-commandfor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggleEvent.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/modified-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-window-find-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-name-exclusivity-fragment-insertion.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-findstring-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-add-summary.html`
- `wpt_internal/builtin-commands/edge-cases.https.html`
- `wpt_internal/builtin-commands/details.html`
- `wpt_internal/builtin-commands/events.html`
- `wpt_internal/builtin-commands/copy-text.https.html`
- `wpt_internal/builtin-commands/media.html`
- `wpt_internal/builtin-commands/idl.html`
- `wpt_internal/builtin-commands/fullscreen.html`

</details>

## Regressions

**Passed**: All 55 tests ran as expected (53 passed, 2 didn't).

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

Ran 2026-12-17 23:19 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 1.3 minutes.

55 tests: 53 passed, 2 expected failures.

### Didn't pass or didn't run

- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Unhandled rejection: The play() request was interrupted by a call to pause(). https://goo.gl/LdLk22
  Harness: the test ran to completion.
  ```
  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-video-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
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
  Harness: the test ran to completion.
  ```
  </details>

<details><summary>53 passed</summary>

- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute-dynamic-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggleEvent.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-details-element-fragment.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source-commandfor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-keyboard-activation.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-window-find-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-add-summary.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/closed-details-layout-apis.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-summary-change-after-rendering.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-findstring-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-cq-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-ax-slot-recalc-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-name-exclusivity-fragment-insertion.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-top-layer-elements-in-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-content-user-modify.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/modified-details-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-dispatch-shadow.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/fullscreen-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-close-target-non-dialog-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/commandfor-shadow-host.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/generic-eventtarget-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch-content-attribute.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/toggleevent-source-attribute-retargeting.html`

</details>

## Performance

**Passed**: blink_perf.dom 0.1% overall (slowest story custom_element_default_style_html_1 1.2%). Medians of 3 rounds on a shared PC; fails above 10%.

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

Ran 2026-12-17 23:19 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 51 minutes.

21 stories: 21 passed.

<details><summary>21 passed</summary>

- `blink_perf.dom/select_single_remove_html_1 (select-single-remove)` (-0.1%)
- `blink_perf.dom/select_multiple_add_html_1 (select-multiple-add)` (0%)
- `blink_perf.dom/remove_text_nodes_under_subtree_observer_html_1 (remove-text-nodes-under-subtree-observer)` (0.3%)
- `blink_perf.dom/select_open_picker_html_1 (select-open-picker)` (0.4%)
- `blink_perf.dom/custom_element_default_style_html_1 (custom-element-default-style)` (1.2%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_html_1 (child-list-mutation-with-unrelated-observer)` (-0.1%)
- `blink_perf.dom/insert_text_with_dir_auto_html_1 (insert-text-with-dir-auto)` (0.1%)
- `blink_perf.dom/select_single_add_html_1 (select-single-add)` (0.2%)
- `blink_perf.dom/clone_node_containing_form_elements_inserted_into_collection_html_1 (clone-node-containing-form-elements-inserted-into-collection)` (-0%)
- `blink_perf.dom/customizable_select_single_remove_html_1 (customizable-select-single-remove)` (0.2%)
- `blink_perf.dom/customizable_select_single_add_html_1 (customizable-select-single-add)` (0.8%)
- `blink_perf.dom/custom_element_default_style_with_shadow_html_1 (custom-element-default-style-with-shadow)` (-0.3%)
- `blink_perf.dom/deep_tree_clonenode_html_1 (deep-tree-clonenode)` (-0.9%)
- `blink_perf.dom/replace_text_with_dir_auto_html_1 (replace-text-with-dir-auto)` (0.3%)
- `blink_perf.dom/range_get_client_rects_deep_tree_html_1 (range-get-client-rects-deep-tree)` (0.4%)
- `blink_perf.dom/modify_element_title_html_1 (modify-element-title)` (-0.2%)
- `blink_perf.dom/modify_element_id_html_1 (modify-element-id)` (0.1%)
- `blink_perf.dom/modify_element_classname_html_1 (modify-element-classname)` (0.5%)
- `blink_perf.dom/long_sibling_list_html_1 (long-sibling-list)` (-0.2%)
- `blink_perf.dom/range_select_node_html_1 (range-select-node)` (0.2%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_connected_html_1 (child-list-mutation-with-unrelated-observer-connected)` (-0.1%)

</details>

## Security review

**Passed**: No new parsing beyond ASCII case-insensitive matching of fixed keywords. No new IPC: copy-text and share use the existing SystemClipboard (the path document.execCommand('copy') uses) and only write, never read, and only with transient activation and the clipboard-write permissions policy; password inputs are never copied. print calls LocalDOMWindow::print(), which keeps the sandbox allow-modals and prerendering checks, and targets an iframe only when it is a local frame whose origin the button's document can access, so a page can't print a cross-origin frame. Fullscreen and media reuse Blink's existing commands with their user-activation and permissions-policy checks. Everything runs from the button's activation behavior after the cancelable command event, not during style or layout, and holds no new pointers. The new enum values only add branches; the one switch over CommandEventType (HTMLElement::command()) has a default.

The patch writer's review against Chromium's security guidelines.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/builtin-commands/edge-cases.https.html`: test() calls after promise_setup() became promise_test(); renamed to .https. testharness.js rejects test() after promise_setup(), so none of the file's tests ran. Same 24 assertions.
- `wpt_internal/builtin-commands/copy-text.https.html`: Renamed from copy-text.html so it runs over HTTPS. The spec writes text as navigator.clipboard.writeText() does, and the Clipboard API exists only in secure contexts; wpt_internal serves .html over plain HTTP. Same 12 assertions; the proposal's copy passed 8/8 in Chrome. Spec: builtin-commands spec, copy-text steps: "Write text to the system clipboard as text/plain, as navigator.clipboard.writeText() does"; Clipboard API: [SecureContext] interface Clipboard.
- `wpt_internal/builtin-commands/fullscreen.html`: The no-activation test and the exit test run first, and the setup waits two animation frames. They ran after a test that clicked a real button, which leaves the page with transient activation, so a script click() correctly entered fullscreen. Same 11 assertions. Spec: builtin-commands spec: "If button's relevant global object doesn't have transient activation, return." HTML: transient activation lasts for a timeout after a user click.
- `wpt_internal/builtin-commands/idl.html`: No change. The patch's tests run with --disable-blink-features=HTMLCommandActionsV2 (patch.json driver_flags). The web test runner turns on HTMLCommandActionsV2, a Chromium test-only feature that Chrome doesn't ship, and it makes show-picker a command. Chrome with only this feature on passed 15/15. Spec: builtin-commands spec: show-picker, step-up and step-down "are left for a later version."

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
