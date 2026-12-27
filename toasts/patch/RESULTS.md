# Toasts patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-27 rebuilt this patch on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

124/127 proposal tests; web_tests: All 13 tests ran as expected.

Ran 2026-12-27 00:39 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

27 tests: 24 passed, 2 skipped, 1 failed.

#### Didn't pass or didn't run

- `toasts/tests/stack.html`: **failed** (34/37 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a toast is above an element that goes fullscreen
  promise_test: Unhandled rejection with value: object &quot;TypeError: not granted&quot;
  FAIL  a fullscreen element inside a toast is above the toasts
  promise_test: Unhandled rejection with value: object &quot;TypeError: not granted&quot;
  FAIL  a toast can be used while an element is fullscreen
  promise_test: Unhandled rejection with value: object &quot;TypeError: not granted&quot;</pre>

  </details>
- `wpt_internal/toasts/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/toasts/manual/browser-interface-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>24 passed</summary>

- `toasts/tests/accessibility.html` (5/5 subtests)
- `toasts/tests/clock.html` (19/19 subtests)
- `toasts/tests/controls.html` (3/3 subtests)
- `toasts/tests/controls.optional.html` (4/4 subtests)
- `toasts/tests/keyboard.html` (20/20 subtests)
- `toasts/tests/modal.html` (13/13 subtests)
- `toasts/tests/popovers.html` (5/5 subtests)
- `toasts/tests/showing.html` (17/17 subtests)
- `toasts/tests/time.html` (2/2 subtests)
- `toasts/tests/reftests/above-dialog.html` (1/1 subtests)
- `toasts/tests/reftests/waiting-backdrop.html` (1/1 subtests)
- `wpt_internal/toasts/reftests/above-dialog.html`
- `wpt_internal/toasts/reftests/waiting-backdrop.html`
- `wpt_internal/toasts/popovers.html`
- `wpt_internal/toasts/time.html`
- `wpt_internal/toasts/edge-cases.html`
- `wpt_internal/toasts/controls.html`
- `wpt_internal/toasts/keyboard.html`
- `wpt_internal/toasts/clock.html`
- `wpt_internal/toasts/modal.html`
- `wpt_internal/toasts/showing.html`
- `wpt_internal/toasts/accessibility.html`
- `wpt_internal/toasts/stack.html`
- `wpt_internal/toasts/controls.optional.html`

</details>

### Memory safety: Not passed

292 tests ran as expected, 6 didn't: 5 of them also fail without the feature. Unsteady: external/wpt/html/semantics/popovers/popover-hover-active-ancestors.html.

Ran 2026-12-27 00:39 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

300 tests: 291 passed, 2 skipped, 1 expected failure, 5 known failures, 1 unsteady.

#### Didn't pass or didn't run

- `external/wpt/html/semantics/popovers/popover-hover-active-ancestors.html`: **unsteady** (FAIL PASS). Failed, then passed when run again (FAIL PASS). Not yet compared with the feature off.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Hiding a popover restores :hover on the ancestors of slotted content it was showing.
    assert_true: Hiding the popover should propagate :hover to the ancestors of its slotted content. expected true got false
  [FAIL] Removing pressed slotted content does not leave :active on the popover.
    assert_false: Releasing the pointer should clear :active from the popover. expected false got true
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-corner-cases.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Pressing escape, when focusin calls showModal, modeless
    assert_equals: Dialog should respond to ESC expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-toggle-source.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] ToggleEvent.source on &lt;dialog&gt; elements: open with button, close with light dismiss.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-light-dismiss-drag.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Dialog should not light dismiss when clicking inside the dialog and dragging outside of it.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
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
- `external/wpt/html/semantics/popovers/popover-focus-source-contenteditable.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Focus navigation goes to popover after contenteditable source.
    assert_equals: Test with contenteditable source.: Step 4 expected Element node &lt;a href=&quot;#&quot; id=&quot;afterSource1&quot;&gt;after source1&lt;/a&gt; but got Element node &lt;div contenteditable=&quot;&quot; id=&quot;source1&quot;&gt;source1&lt;/div&gt;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/showmodal-iframe-removed-in-beforetoggle.tentative.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: FAIL CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [17072:41592:1226/161525.607:FATAL:third_party\blink\renderer\core\html\html_dialog_element.cc:623] DCHECK failed: close_watcher_. 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6753297ca+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff67534e96b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff67555c093+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff67555bb86+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6755bceec+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6755bbd78+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::HTMLDialogElement::showModal [0x7ff681001feb+36b]
  STDERR: 	content_shell!blink::V8HTMLDialogElement::InstallInterfaceTemplate [0x7ff6878dfeeb+360b]
  STDERR: 	content_shell!Builtins_CallApiCallbackGeneric [0x7ff6925d5760+a0]</pre>

  </details>
- `wpt_internal/toasts/manual/browser-interface-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/toasts/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>291 passed</summary>

- `wpt_internal/toasts/edge-cases.html`
- `wpt_internal/toasts/time.html`
- `wpt_internal/toasts/reftests/above-dialog.html`
- `wpt_internal/toasts/reftests/waiting-backdrop.html`
- `wpt_internal/toasts/controls.optional.html`
- `wpt_internal/toasts/clock.html`
- `wpt_internal/toasts/accessibility.html`
- `wpt_internal/toasts/modal.html`
- `wpt_internal/toasts/controls.html`
- `wpt_internal/toasts/stack.html`
- `wpt_internal/toasts/keyboard.html`
- `wpt_internal/toasts/popovers.html`
- `wpt_internal/toasts/showing.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-receives-element-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-removal-invalidates-ua-styles.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/fixed-position-child-with-fo-ancestor.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-stacking.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-overflow-hidden.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/popover-dialog-does-not-block-mouse-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open-movebefore-setup.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/non-modal-dialog-layout.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focus-shadow-double-nested.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-display-contents.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-autofocus.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-4-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-setup-cleanup-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/multiple-centered-dialogs.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-scroll-height.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-does-not-match-disabled-selector.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-iframe.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-filter.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dont-share-style-to-top-layer.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-autofocus-just-once.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-generated-content.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-form-submission-unusual.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open-add-closedby-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/removed-element-is-removed-from-top-layer.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closewatcher-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open-2.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-table-column.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/centering.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-inherits.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-light-dismiss-touch.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/submit-dialog-close-event.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close-focus-no-previous.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/fixed-position-child-with-transformed-ancestor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-blocks-mouse-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/showmodal-shadow-sibling-frame-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-light-dismiss-pointer-capture.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-5-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-nesting.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-no-throw-requested-state.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/abspos-dialog-layout.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-3.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-canceling.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-overflow-scroll.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-overlay-re-add-during-transition.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/toggle-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-in-flow.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-2-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-synthetic-keydown.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focus-previous-outside.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/child-sequential-focus.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-2.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-selection.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-enabled.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-overflow-clip.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-sibling.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-cancel-with-select.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-node-is-uneditable.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/synthetic-click-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/element-removed-from-top-layer-has-original-position.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focus-shadow.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-insert-disconnected-node-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inertness-with-modal-dialogs-and-iframes.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-not-in-tree-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-dynamic-display-none.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-audio-video-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-opacity.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-showModal-inert-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-closedby.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-keydown-preventDefault.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-popover-closedby-simple.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-showModal.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-3-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close-event.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-backdrop-opacity.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-position.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-backdrop.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-cancel-preventDefault.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focusing-steps-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-descendant-selector.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-focus-in-frames.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-cancel-with-input.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-transform.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-clip.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/show-modal-focusing-steps.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-containing-block.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close-via-attribute.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-node-is-not-highlighted.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-popover-closedby-complex.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-start-open.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focusability.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open-pseudo-invalidation.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-display-none.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-object.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focusing-steps-prevent-autofocus.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-inlines.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-node-is-unselectable.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-remove-popover-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/fixed-position-child-with-contain-ancestor.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-ancestor-is-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/closed-dialog-does-not-block-mouse-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-label-focus.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-return-value.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-set-open-twice-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialogs-with-no-backdrop.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-node-is-unfocusable.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/focus-after-close.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-active-document.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-recurse.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-visibility-hidden.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-position-static.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-show-stacked.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-stacking-order.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-cancel-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/default-color.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-overlay.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-dynamic-style-change.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-svg-hittest.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/non-modal-canceling.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focusing-steps-disconnected.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-form-submission.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-slotted-host-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/form-submit-dialog-shadow.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-position-relative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/non-modal-dialog-does-not-block-mouse-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-showModal-remove.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-stacking-correct-order-remove-readd.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-replaced-renderer.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close-event-async.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-remove-open-attr-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/focus-previous-iframe.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-stacking-dynamic.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-bounds-clicking.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/showmodal-in-shadow-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-popover-overlay.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/remove-dialog-should-unblock-document.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-6-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/fixed-position-child-with-will-change-ancestor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/simulated-click-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-autofocus-multiple-times.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-backdrop-remove-add-ordering.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-mask.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nesting.tentative.html`
- `external/wpt/html/semantics/popovers/popover-invoker-reset.html`
- `external/wpt/html/semantics/popovers/popover-checkbox-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-change-type-crash.html`
- `external/wpt/html/semantics/popovers/popover-auto-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-scroll-within.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test1`
- `external/wpt/html/semantics/popovers/togglePopover.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command.html`
- `external/wpt/html/semantics/popovers/popover-textarea-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting.html`
- `external/wpt/html/semantics/popovers/popover-manual-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-alignment-001.html`
- `external/wpt/html/semantics/popovers/popover-removal.html`
- `external/wpt/html/semantics/popovers/popover-root-crash.html`
- `external/wpt/html/semantics/popovers/popover-stacking-context.html`
- `external/wpt/html/semantics/popovers/popover-move-documents-during-hide.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-previous-crash.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-interactions.html`
- `external/wpt/html/semantics/popovers/popover-target-element-disabled.html`
- `external/wpt/html/semantics/popovers/popover-manual-hide-does-not-close-auto.html`
- `external/wpt/html/semantics/popovers/popover-overlay.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-touch-scroll.html`
- `external/wpt/html/semantics/popovers/popover-source-crash.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display-2.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-on-scroll.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-during-focusing-steps.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-shadow-dom.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.tentative.html`
- `external/wpt/html/semantics/popovers/popover-minimum-role.html`
- `external/wpt/html/semantics/popovers/popover-document-open.html`
- `external/wpt/html/semantics/popovers/popover-stacking.html`
- `external/wpt/html/semantics/popovers/popover-dialog-hide-events.html`
- `external/wpt/html/semantics/popovers/popover-nested-in-button.html`
- `external/wpt/html/semantics/popovers/popover-anchor-transition.tentative.tentative.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-opening-event.html`
- `external/wpt/html/semantics/popovers/popover-focus-3.html`
- `external/wpt/html/semantics/popovers/popover-contain-paint-dynamic-z-order.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-adopt-during-beforetoggle-crash.html`
- `external/wpt/html/semantics/popovers/label-in-invoker.html`
- `external/wpt/html/semantics/popovers/popover-focus-tabindex.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-inside-popover.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandfor`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus.html`
- `external/wpt/html/semantics/popovers/popover-toggle-event-reentrancy.html`
- `external/wpt/html/semantics/popovers/popover-self-invoke.html`
- `external/wpt/html/semantics/popovers/popover-open-display.html`
- `external/wpt/html/semantics/popovers/popover-removal-2.html`
- `external/wpt/html/semantics/popovers/popover-focus-inert-invoker.html`
- `external/wpt/html/semantics/popovers/popover-appearance.html`
- `external/wpt/html/semantics/popovers/popover-hint-hierarchy.html`
- `external/wpt/html/semantics/popovers/popover-not-keyboard-focusable.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-hint.html`
- `external/wpt/html/semantics/popovers/popover-show-after-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-slotted-host-removal-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-blur-crash.html`
- `external/wpt/html/semantics/popovers/popover-hidden-appearance.html`
- `external/wpt/html/semantics/popovers/popover-open-in-beforetoggle.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus-navigation.html`
- `external/wpt/html/semantics/popovers/popovertarget-reflection.html`
- `external/wpt/html/semantics/popovers/popover-attribute-basic.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree-nested.html`
- `external/wpt/html/semantics/popovers/popover-focus-across-slot.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-button.html`
- `external/wpt/html/semantics/popovers/light-dismiss-remove-target.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-with-children.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test3`
- `external/wpt/html/semantics/popovers/popover-light-dismiss.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute-hint.html`
- `external/wpt/html/semantics/popovers/popover-hint-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-4.html`
- `external/wpt/html/semantics/popovers/input-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/toggleevent-interface.html`
- `external/wpt/html/semantics/popovers/popover-and-svg.html`
- `external/wpt/html/semantics/popovers/imperative-invokers.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-combinations.html`
- `external/wpt/html/semantics/popovers/popover-img-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-backdrop-appearance.html`
- `external/wpt/html/semantics/popovers/invoker-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-types.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command-edge-cases.html`
- `external/wpt/html/semantics/popovers/popovertarget-disabled-fieldset.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?popovertargetelement`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-anchor.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-slotted.html`
- `external/wpt/html/semantics/popovers/popover-removal-hides.html`
- `external/wpt/html/semantics/popovers/popover-dialog-appearance.html`
- `external/wpt/html/semantics/popovers/popover-hint-loseinterest-show-child.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-removes-dialog.html`
- `external/wpt/html/semantics/popovers/popover-progress-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-anchor-multicol-display.html`
- `external/wpt/html/semantics/popovers/hide-other-popover-side-effects.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-contextmenu.html`
- `external/wpt/html/semantics/popovers/popover-hint-crash.html`
- `external/wpt/html/semantics/popovers/popover-alignment-002.html`
- `external/wpt/html/semantics/popovers/button-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-focus-form-control.html`
- `external/wpt/html/semantics/popovers/popover-active-document.html`
- `external/wpt/html/semantics/popovers/popover-synthetic-keydown.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandforelement`
- `external/wpt/html/semantics/popovers/popover-iframe-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-text.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-disabled-button.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?imperative`
- `external/wpt/html/semantics/popovers/popover-undefined-remove-crash.html`
- `external/wpt/html/semantics/popovers/popover-inside-display-none.html`
- `external/wpt/html/semantics/popovers/popover-events.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-hints.html`
- `external/wpt/html/semantics/popovers/chrome-392042073-crash.html`
- `external/wpt/html/semantics/popovers/popover-hidden-display.html`
- `external/wpt/html/semantics/popovers/popover-anchor-display-none.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-overflow-visible.html`
- `external/wpt/html/semantics/popovers/popover-focus.html`
- `external/wpt/html/semantics/popovers/popover-remove-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test2`
- `external/wpt/html/semantics/popovers/popover-types-with-hints.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-slot.html`
- `external/wpt/html/semantics/popovers/popover-toggle-source.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nested-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-move-documents.html`
- `external/wpt/html/semantics/popovers/popover-change-type.html`
- `external/wpt/html/semantics/popovers/popover-attribute-all-elements.html`
- `external/wpt/html/semantics/popovers/popover-shadow-dom.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.html`
- `external/wpt/html/semantics/popovers/popover-close-request.html`
- `external/wpt/html/semantics/popovers/popover-focus-harness.html`

</details>

### Regressions: Passed

280 tests ran as expected, 5 didn't: 5 of them also fail without the feature.

Ran 2026-12-27 00:39 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

285 tests: 279 passed, 1 expected failure, 5 known failures.

#### Didn't pass or didn't run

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
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-corner-cases.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Pressing escape, when focusin calls showModal, modeless
    assert_equals: Dialog should respond to ESC expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-toggle-source.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] ToggleEvent.source on &lt;dialog&gt; elements: open with button, close with light dismiss.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-light-dismiss-drag.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Dialog should not light dismiss when clicking inside the dialog and dragging outside of it.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/showmodal-iframe-removed-in-beforetoggle.tentative.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [10760:21780:1226/154904.686:FATAL:third_party\blink\renderer\core\html\html_dialog_element.cc:623] DCHECK failed: close_watcher_. 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fff46086195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fff46060e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fff45ebeb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fff45ebea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7fff45e8956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7fff45e88bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::HTMLDialogElement::showModal [0x7ffee3acdc4a+1da]
  STDERR: 	blink_core!blink::V8HTMLDialogElement::InstallUnconditionalProperties [0x7ffee5e832c0+13d0]
  STDERR: 	v8!Builtins_CallApiCallbackGeneric [0x7ffedd70d3a0+a0]
  STDERR: 	v8!Builtins_InterpreterEntryTrampoline [0x7ffedd70ace9+169]
  STDERR: 	v8!Builtins_InterpreterEntryTrampoline [0x7ffedd70ace9+169]
  STDERR: 	v8!Builtins_InterpreterEntryTrampoline [0x7ffedd70ace9+169]</pre>

  </details>

<details markdown="1"><summary>279 passed</summary>

- `external/wpt/html/semantics/popovers/popover-dialog-hide-events.html`
- `external/wpt/html/semantics/popovers/popover-self-invoke.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-inside-popover.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-opening-event.html`
- `external/wpt/html/semantics/popovers/popover-hint-hierarchy.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test3`
- `external/wpt/html/semantics/popovers/popover-invoker-reset.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus.html`
- `external/wpt/html/semantics/popovers/popover-open-display.html`
- `external/wpt/html/semantics/popovers/popover-anchor-display-none.tentative.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.html`
- `external/wpt/html/semantics/popovers/popovertarget-reflection.html`
- `external/wpt/html/semantics/popovers/popover-events.html`
- `external/wpt/html/semantics/popovers/popover-and-svg.html`
- `external/wpt/html/semantics/popovers/popover-toggle-source.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-anchor.tentative.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-hints.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-button.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-combinations.html`
- `external/wpt/html/semantics/popovers/popover-open-in-beforetoggle.html`
- `external/wpt/html/semantics/popovers/popover-backdrop-appearance.html`
- `external/wpt/html/semantics/popovers/popover-move-documents-during-hide.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.tentative.html`
- `external/wpt/html/semantics/popovers/popover-hint-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-types.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute.html`
- `external/wpt/html/semantics/popovers/popover-removal.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-hint.html`
- `external/wpt/html/semantics/popovers/popover-progress-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test2`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-text.html`
- `external/wpt/html/semantics/popovers/popover-manual-hide-does-not-close-auto.html`
- `external/wpt/html/semantics/popovers/light-dismiss-remove-target.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-adopt-during-beforetoggle-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandforelement`
- `external/wpt/html/semantics/popovers/hide-other-popover-side-effects.html`
- `external/wpt/html/semantics/popovers/imperative-invokers.html`
- `external/wpt/html/semantics/popovers/popover-types-with-hints.html`
- `external/wpt/html/semantics/popovers/popover-not-keyboard-focusable.html`
- `external/wpt/html/semantics/popovers/popover-appearance.html`
- `external/wpt/html/semantics/popovers/popover-hint-loseinterest-show-child.html`
- `external/wpt/html/semantics/popovers/popover-inside-display-none.html`
- `external/wpt/html/semantics/popovers/popover-alignment-002.html`
- `external/wpt/html/semantics/popovers/popover-focus-tabindex.html`
- `external/wpt/html/semantics/popovers/popover-focus-inert-invoker.html`
- `external/wpt/html/semantics/popovers/popover-stacking.html`
- `external/wpt/html/semantics/popovers/popover-undefined-remove-crash.html`
- `external/wpt/html/semantics/popovers/popover-stacking-context.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nested-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-synthetic-keydown.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus-navigation.html`
- `external/wpt/html/semantics/popovers/button-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-change-type.html`
- `external/wpt/html/semantics/popovers/popover-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-during-focusing-steps.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandfor`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-change-type-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-slot.html`
- `external/wpt/html/semantics/popovers/togglePopover.html`
- `external/wpt/html/semantics/popovers/popover-target-element-disabled.html`
- `external/wpt/html/semantics/popovers/popover-move-documents.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-scroll-within.html`
- `external/wpt/html/semantics/popovers/popover-focus-form-control.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?imperative`
- `external/wpt/html/semantics/popovers/popover-nested-in-button.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command.html`
- `external/wpt/html/semantics/popovers/popover-overlay.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?popovertargetelement`
- `external/wpt/html/semantics/popovers/popover-focus-slotted.html`
- `external/wpt/html/semantics/popovers/popover-focus-previous-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-contextmenu.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute-hint.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree-nested.html`
- `external/wpt/html/semantics/popovers/popover-removal-hides.html`
- `external/wpt/html/semantics/popovers/popover-show-after-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree.html`
- `external/wpt/html/semantics/popovers/label-in-invoker.html`
- `external/wpt/html/semantics/popovers/popover-hover-active-ancestors.html`
- `external/wpt/html/semantics/popovers/popover-focus-harness.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test1`
- `external/wpt/html/semantics/popovers/chrome-392042073-crash.html`
- `external/wpt/html/semantics/popovers/popover-removal-2.html`
- `external/wpt/html/semantics/popovers/popover-checkbox-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-close-request.html`
- `external/wpt/html/semantics/popovers/popovertarget-disabled-fieldset.html`
- `external/wpt/html/semantics/popovers/popover-document-open.html`
- `external/wpt/html/semantics/popovers/popover-anchor-multicol-display.html`
- `external/wpt/html/semantics/popovers/popover-dialog-appearance.html`
- `external/wpt/html/semantics/popovers/popover-focus-blur-crash.html`
- `external/wpt/html/semantics/popovers/popover-hidden-display.html`
- `external/wpt/html/semantics/popovers/popover-auto-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus.html`
- `external/wpt/html/semantics/popovers/popover-focus-across-slot.html`
- `external/wpt/html/semantics/popovers/popover-manual-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-alignment-001.html`
- `external/wpt/html/semantics/popovers/popover-slotted-host-removal-crash.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-removes-dialog.html`
- `external/wpt/html/semantics/popovers/popover-focus-overflow-visible.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-interactions.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-disabled-button.html`
- `external/wpt/html/semantics/popovers/popover-active-document.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display-2.html`
- `external/wpt/html/semantics/popovers/toggleevent-interface.html`
- `external/wpt/html/semantics/popovers/popover-img-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-toggle-event-reentrancy.html`
- `external/wpt/html/semantics/popovers/popover-focus-3.html`
- `external/wpt/html/semantics/popovers/popover-attribute-basic.html`
- `external/wpt/html/semantics/popovers/popover-minimum-role.html`
- `external/wpt/html/semantics/popovers/popover-iframe-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-touch-scroll.html`
- `external/wpt/html/semantics/popovers/invoker-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-hint-crash.html`
- `external/wpt/html/semantics/popovers/popover-attribute-all-elements.html`
- `external/wpt/html/semantics/popovers/popover-contain-paint-dynamic-z-order.html`
- `external/wpt/html/semantics/popovers/popover-hidden-appearance.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command-edge-cases.html`
- `external/wpt/html/semantics/popovers/popover-focus-4.html`
- `external/wpt/html/semantics/popovers/input-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-on-scroll.html`
- `external/wpt/html/semantics/popovers/popover-remove-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-source-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-with-children.tentative.html`
- `external/wpt/html/semantics/popovers/popover-textarea-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nesting.tentative.html`
- `external/wpt/html/semantics/popovers/popover-root-crash.html`
- `external/wpt/html/semantics/popovers/popover-anchor-transition.tentative.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-clip.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-no-throw-requested-state.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/simulated-click-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/toggle-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-setup-cleanup-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-overflow-scroll.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-removal-invalidates-ua-styles.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open-pseudo-invalidation.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inertness-with-modal-dialogs-and-iframes.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-form-submission-unusual.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open-movebefore-setup.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-table-column.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-autofocus-multiple-times.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/showmodal-shadow-sibling-frame-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-ancestor-is-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialogs-with-no-backdrop.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-node-is-unselectable.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-does-not-match-disabled-selector.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-cancel-preventDefault.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/closed-dialog-does-not-block-mouse-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-6-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-mask.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-showModal-inert-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-audio-video-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-backdrop.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/abspos-dialog-layout.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/removed-element-is-removed-from-top-layer.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-remove-popover-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-cancel-with-select.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-containing-block.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-cancel-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focus-previous-outside.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-overflow-clip.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/multiple-centered-dialogs.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-focus-in-frames.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/default-color.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-inlines.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-slotted-host-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-autofocus.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-backdrop-remove-add-ordering.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-object.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-stacking-correct-order-remove-readd.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/fixed-position-child-with-contain-ancestor.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-4-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/fixed-position-child-with-transformed-ancestor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-sibling.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/submit-dialog-close-event.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/synthetic-click-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-in-flow.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-cancel-with-input.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-generated-content.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/showmodal-in-shadow-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-position-relative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-selection.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-position.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-dynamic-style-change.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focusing-steps-prevent-autofocus.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open-add-closedby-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-set-open-twice-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-synthetic-keydown.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-popover-closedby-simple.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focus-shadow.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close-via-attribute.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/show-modal-focusing-steps.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-autofocus-just-once.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/popover-dialog-does-not-block-mouse-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-bounds-clicking.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-showModal-remove.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-node-is-uneditable.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-light-dismiss-pointer-capture.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-scroll-height.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/non-modal-dialog-layout.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-5-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-showModal.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-enabled.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-display-contents.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-stacking-dynamic.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-light-dismiss-touch.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-popover-closedby-complex.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-descendant-selector.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close-event.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-3-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-overlay-re-add-during-transition.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-inherits.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-blocks-mouse-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/fixed-position-child-with-will-change-ancestor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/focus-previous-iframe.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focusability.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-opacity.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-2.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-replaced-renderer.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/remove-dialog-should-unblock-document.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focus-shadow-double-nested.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-return-value.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-recurse.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-display-none.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-dynamic-display-none.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/non-modal-canceling.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-label-focus.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focusing-steps-disconnected.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-form-submission.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/fixed-position-child-with-fo-ancestor.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-start-open.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/focus-after-close.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-visibility-hidden.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-backdrop-opacity.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open-2.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-remove-open-attr-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focusing-steps-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-3.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-show-stacked.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-popover-overlay.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-not-in-tree-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-stacking.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-overlay.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/child-sequential-focus.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-transform.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-receives-element-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/centering.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-nesting.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/form-submit-dialog-shadow.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close-event-async.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close-focus-no-previous.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-filter.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-active-document.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-keydown-preventDefault.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dont-share-style-to-top-layer.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-node-is-not-highlighted.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/element-removed-from-top-layer-has-original-position.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-svg-hittest.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-stacking-order.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-iframe.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/non-modal-dialog-does-not-block-mouse-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-position-static.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-canceling.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-closedby.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-insert-disconnected-node-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-overflow-hidden.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closewatcher-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-2-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-node-is-unfocusable.html`

</details>

### Security review: Passed

- No new IPC or browser-process code.
- All state is per document (ToastController, GC-traced; the origin element is a WeakMember).
- Script reentrancy: hiding toasts that timed out fires toggle events, so the timed-out list is collected first and each toast is checked again before it is hidden; stale entries (moved to another document, no longer a toast or open) are dropped at each step.
- The trial layout of waiting toasts runs no script.
- Escape handling and holding by pointer only act on trusted events.
- Display times are whole seconds, so the timing leaks little.
- Toasts can cover content above modal dialogs (spoofing risk is the same as any popover the page draws itself).
- Independent review: ok for an experiment (one fix: moved toasts kept their implicit anchor).
- Displayed toasts escape the inertness of a modal dialog or fullscreen element only for themselves and their subtree; the inert attribute and interactivity: inert still apply, and no cross-origin capability is added.
- The spec lets a page put interactive content over its own modal dialog or a fullscreened cross-origin iframe, which is low risk because the fullscreen notice names the embedding page.
- Escape closes a toast only for trusted events and doesn't change close-watcher activation; announcements use ariaNotify's existing path and permissions policy, with no further rate limit.

Ran 2026-12-27 00:39 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Passed**: 127/127 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: All 13 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/toasts`.

Ran 2026-12-26 08:45 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

12 tests: 12 passed.

<details markdown="1"><summary>12 passed</summary>

- `toasts/tests/accessibility.html` (5/5 subtests)
- `toasts/tests/clock.html` (19/19 subtests)
- `toasts/tests/controls.html` (3/3 subtests)
- `toasts/tests/controls.optional.html` (4/4 subtests)
- `toasts/tests/keyboard.html` (20/20 subtests)
- `toasts/tests/modal.html` (13/13 subtests)
- `toasts/tests/popovers.html` (5/5 subtests)
- `toasts/tests/showing.html` (17/17 subtests)
- `toasts/tests/stack.html` (37/37 subtests)
- `toasts/tests/time.html` (2/2 subtests)
- `toasts/tests/reftests/above-dialog.html` (1/1 subtests)
- `toasts/tests/reftests/waiting-backdrop.html` (1/1 subtests)

</details>

## Memory safety

**Passed**: No memory errors and no leaks under AddressSanitizer, in a one-off build with other patches and all their features on. 293 of 298 tests ran as expected; 5 didn't, and all of those also fail with every proposal feature off. 1 crash in Chromium's debug checks is in Chromium's own list of expected crashes.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again.

Ran 2026-12-26 14:00 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

5 tests: 5 known failures.

### Didn't pass or didn't run

- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-corner-cases.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-light-dismiss-drag.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-toggle-source.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/semantics/popovers/popover-focus-source-contenteditable.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/semantics/popovers/popover-hide-inactive-document.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.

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

- No new IPC or browser-process code.
- All state is per document (ToastController, GC-traced; the origin element is a WeakMember).
- Script reentrancy: hiding toasts that timed out fires toggle events, so the timed-out list is collected first and each toast is checked again before it is hidden; stale entries (moved to another document, no longer a toast or open) are dropped at each step.
- The trial layout of waiting toasts runs no script.
- Escape handling and holding by pointer only act on trusted events.
- Display times are whole seconds, so the timing leaks little.
- Toasts can cover content above modal dialogs (spoofing risk is the same as any popover the page draws itself).
- Independent review: ok for an experiment (one fix: moved toasts kept their implicit anchor).
- Displayed toasts escape the inertness of a modal dialog or fullscreen element only for themselves and their subtree; the inert attribute and interactivity: inert still apply, and no cross-origin capability is added.
- The spec lets a page put interactive content over its own modal dialog or a fullscreened cross-origin iframe, which is low risk because the fullscreen notice names the embedding page.
- Escape closes a toast only for trusted events and doesn't change close-watcher activation; announcements use ariaNotify's existing path and permissions policy, with no further rate limit.

Config: [confirmed flaky tests](https://github.com/arronei/project-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
