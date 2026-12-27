# Toolbar element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-27 rebuilt this patch on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

169/200 proposal tests; web_tests: 10 tests ran as expected, 1 didn't: New failures: wpt_internal/toolbar-element/more-menu.html

Ran 2026-12-27 01:05 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

23 tests: 20 passed, 1 skipped, 2 failed.

#### Didn't pass or didn't run

- `toolbar-element/tests/more-menu.html`: **failed** (5/36 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the ones that do not fit are left out of the row, as the size changes
  assert_equals: the first ones are in the row (#what-fits) expected &quot;abc&quot; but got &quot;abcdef&quot;
  FAIL  opening the menu with the keyboard, and going into it
  assert_equals: the arrow keys go on into it (#using-more) expected &quot;&quot; but got &quot;f f&quot;
  FAIL  Esc closes the menu
  assert_equals: expected &quot;f&quot; but got &quot;e&quot;
  FAIL  a group goes as a whole
  assert_equals: (#what-fits) expected &quot;a&quot; but got &quot;abcd&quot;
  FAIL  the focused control goes into the menu
  assert_not_equals: got disallowed value &quot;f&quot;
  FAIL  the exact width
  assert_less_than: and not in 389px (#what-fits) expected a number less than 6 but got 6
  FAIL  how many fit beside the button
  assert_approx_equals: one more goes in the row for each 60px and gap (#what-fits) expected 64 +/- 1 but got 0
  FAIL  the min-content and max-content sizes
  assert_approx_equals: the min-content size is that of the More button alone (#what-fits) expected -53 +/- 1 but got 390
  FAIL  the legend
  assert_less_than_equal: and its size counts (#what-fits) expected a number less than or equal to 250 but got 494
  FAIL  the order property changes which ones fit
  assert_less_than: precondition expected a number less than 6 but got 6
  FAIL  no room for anything but the legend
  assert_equals: precondition: no control fits expected &quot;&quot; but got &quot;abcdef&quot;
  FAIL  other layouts have no menu
  assert_less_than: precondition expected a number less than 6 but got 6
  FAIL  when Enter and Space open and close it
  assert_less_than: precondition: something does not fit (#what-fits) expected a number less than 6 but got 6
  FAIL  the focus leaves the toolbar
  assert_less_than: precondition: something does not fit (#what-fits) expected a number less than 6 but got 6
  FAIL  the focus goes back to the row, and then away
  assert_less_than: precondition: something does not fit (#what-fits) expected a number less than 6 but got 6
  FAIL  the toolbar gets more room while the menu is open
  assert_less_than: precondition: something does not fit (#what-fits) expected a number less than 6 but got 6
  FAIL  the More button goes away while it has the focus
  assert_false: precondition: the focus is on the More button (#using-more) expected false got true
  FAIL  the toolbar is disabled while the menu is open
  assert_less_than: precondition: something does not fit (#what-fits) expected a number less than 6 but got 6
  FAIL  a toolbar in a disabled fieldset
  assert_less_than: precondition expected a number less than 6 but got 6
  FAIL  other popovers
  assert_less_than: precondition: something does not fit (#what-fits) expected a number less than 6 but got 6
  FAIL  controls in the closed menu belong to their form
  assert_less_than: precondition expected a number less than 6 but got 6
  FAIL  :open matches the toolbar while its menu is open
  assert_less_than: precondition: something does not fit (#what-fits) expected a number less than 6 but got 6
  FAIL  the focus and the events of the More button
  assert_equals: the active element is the toolbar (#using-more) expected Element node &lt;toolbar id=&quot;bar&quot; overflow=&quot;menu&quot; aria-label=&quot;Tools&quot;&gt;&lt;but... but got Element node &lt;button type=&quot;button&quot; id=&quot;f&quot; style=&quot;inline-size: 60px&quot;&gt;f&lt;...
  FAIL  the pseudo-elements
  assert_true: (#styling-more) expected true got false
  PRECONDITION_FAILED  overflow-items has no effect
  the browser has CSS Fit Priority
  FAIL  a toolbar in a column
  assert_between_inclusive: as many as fit in 200px of height (#what-fits) expected a number greater than or equal to 1 and less than or equal to 2 but got 6
  FAIL  the menu of a toolbar with a target
  assert_less_than: precondition: something does not fit (#what-fits) expected a number less than 6 but got 6
  FAIL  the menu fires no toggle events
  assert_less_than: precondition: something does not fit (#what-fits) expected a number less than 6 but got 6
  FAIL  a popover outside the toolbar that is opened from the menu
  assert_less_than: precondition: something does not fit (#what-fits) expected a number less than 6 but got 6
  FAIL  the menu closes around the focus, which came from the target
  assert_equals: precondition: the menu is open and the focus is in the target expected &quot;editor abcdef&quot; but got &quot;x abcdef&quot;
  FAIL  the More button in a reversed toolbar
  assert_less_than: precondition expected a number less than 6 but got 6</pre>

  </details>
- `wpt_internal/toolbar-element/more-menu.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the ones that do not fit are left out of the row, as the size changes
    assert_equals: the first ones are in the row (#what-fits) expected &quot;abc&quot; but got &quot;abcdef&quot;
  [FAIL] opening the menu with the keyboard, and going into it
    assert_equals: the arrow keys go on into it (#using-more) expected &quot;&quot; but got &quot;f f&quot;
  [FAIL] Esc closes the menu
    assert_equals: expected &quot;f&quot; but got &quot;e&quot;
  [FAIL] a group goes as a whole
    assert_equals: (#what-fits) expected &quot;a&quot; but got &quot;abcd&quot;
  [FAIL] the focused control goes into the menu
    assert_not_equals: got disallowed value &quot;f&quot;
  [FAIL] the exact width
    assert_less_than: and not in 389px (#what-fits) expected a number less than 6 but got 6
  [FAIL] how many fit beside the button
    assert_approx_equals: one more goes in the row for each 60px and gap (#what-fits) expected 64 +/- 1 but got 0</pre>

  </details>
- `wpt_internal/toolbar-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>20 passed</summary>

- `toolbar-element/tests/accessibility.html` (11/11 subtests)
- `toolbar-element/tests/current-item.html` (8/8 subtests)
- `toolbar-element/tests/disabled.html` (12/12 subtests)
- `toolbar-element/tests/element.html` (9/9 subtests)
- `toolbar-element/tests/fields.html` (14/14 subtests)
- `toolbar-element/tests/items.html` (19/19 subtests)
- `toolbar-element/tests/keyboard.html` (25/25 subtests)
- `toolbar-element/tests/more-fields.html` (18/18 subtests)
- `toolbar-element/tests/orientation.html` (22/22 subtests)
- `toolbar-element/tests/target.html` (26/26 subtests)
- `wpt_internal/toolbar-element/orientation.html`
- `wpt_internal/toolbar-element/items.html`
- `wpt_internal/toolbar-element/keyboard.html`
- `wpt_internal/toolbar-element/more-fields.html`
- `wpt_internal/toolbar-element/fields.html`
- `wpt_internal/toolbar-element/target.html`
- `wpt_internal/toolbar-element/element.html`
- `wpt_internal/toolbar-element/accessibility.html`
- `wpt_internal/toolbar-element/current-item.html`
- `wpt_internal/toolbar-element/disabled.html`

</details>

### Memory safety: Not passed

819 tests ran as expected, 2 didn't: 1 of them also fail without the feature. New failures: wpt_internal/toolbar-element/more-menu.html

Ran 2026-12-27 01:05 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

919 tests: 808 passed, 98 skipped, 11 expected failures, 1 known failure, 1 failed.

#### Didn't pass or didn't run

- `wpt_internal/toolbar-element/more-menu.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the ones that do not fit are left out of the row, as the size changes
    assert_equals: the first ones are in the row (#what-fits) expected &quot;abc&quot; but got &quot;abcdef&quot;
  [FAIL] opening the menu with the keyboard, and going into it
    assert_equals: the arrow keys go on into it (#using-more) expected &quot;&quot; but got &quot;f f&quot;
  [FAIL] Esc closes the menu
    assert_equals: expected &quot;f&quot; but got &quot;e&quot;
  [FAIL] a group goes as a whole
    assert_equals: (#what-fits) expected &quot;a&quot; but got &quot;abcd&quot;
  [FAIL] the focused control goes into the menu
    assert_not_equals: got disallowed value &quot;f&quot;
  [FAIL] the exact width
    assert_less_than: and not in 389px (#what-fits) expected a number less than 6 but got 6
  [FAIL] how many fit beside the button
    assert_approx_equals: one more goes in the row for each 60px and gap (#what-fits) expected 64 +/- 1 but got 0</pre>

  </details>
- `external/wpt/html/interaction/focus/sequential-focus-navigation-starting-point.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Focus navigation starting point should be used when it&#39;s a descendant of the focused element.
    assert_equals: Forwards sequential focus navigation should go to BUTTON#button2 expected Element node &lt;button data-next=&quot;&quot; id=&quot;button2&quot; tabindex=&quot;0&quot;&gt;button 2&lt;/... but got Element node &lt;button data-prev=&quot;&quot; id=&quot;button1&quot; tabindex=&quot;0&quot;&gt;button 1&lt;/...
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
  STDERR: [57084:45424:1226/165634.242:FATAL:third_party\blink\renderer\modules\accessibility\ax_object_cache_impl.cc:4706] DCHECK failed: !ax_object-&gt;IsMissingParent(). Tree update: kChildrenChanged on &quot;GenericContainer&quot; axid#97 &lt;slot&gt; needsToUpdateCachedValues inUserAgentShadowRoot:&lt;option.dirty#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 isMissingParent missingLayout inLabelOrDesc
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
- `external/wpt/html/interaction/focus/document-level-focus-apis/document-has-system-focus.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/html/interaction/focus/the-autofocus-attribute/update-the-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] &quot;Flush autofocus candidates&quot; should be happen before a scroll event and animation frame callbacks
    assert_array_equals: scroll,animationFrame lengths differ, expected array [&quot;autofocus&quot;, &quot;scroll&quot;, &quot;animationFrame&quot;] length 3, got [&quot;scroll&quot;, &quot;animationFrame&quot;] length 2
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/customizable-select-option-element-removed-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: FAIL CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [45052:46720:1226/165629.987:FATAL:third_party\blink\renderer\modules\accessibility\ax_relation_cache.cc:465] DCHECK failed: false. Unowned child should have natural parent:
  STDERR: * Child: &quot;GenericContainer&quot; axid#5130 &lt;slot&gt; inUserAgentShadowRoot:&lt;option#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=2 missingLayout inLabelOrDesc
  STDERR: * Actual parent: &quot;MenuListOption&quot; axid#5131 &lt;option#opt&gt; focusable hasShadowRoot inMenuList isHiddenViaCSS #children=1 hasDirtyDescendants missingLayout inLabelOrDesc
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
- `accessibility/show-context-menu-shadowdom.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT PASS CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] can use accessibility to show context menu on element that&#39;s obscured behind another
    Cannot read properties of undefined (reading &#39;role&#39;)
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/scroll-containers.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT PASS CRASH.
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
- `accessibility/customizable-select-option-text-replaced-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [43468:42024:1226/165506.127:FATAL:third_party\blink\renderer\modules\accessibility\ax_relation_cache.cc:465] DCHECK failed: false. Unowned child should have natural parent:
  STDERR: * Child: &quot;GenericContainer&quot; axid#2451 &lt;slot&gt; childCachedValuesNeedUpdate inUserAgentShadowRoot:&lt;option#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 missingLayout
  STDERR: * Actual parent: &quot;MenuListOption&quot; axid#2452 &lt;option#opt&gt; focusable hasShadowRoot inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 hasDirtyDescendants missingLayout
  STDERR: * Natural ax parent: &lt;AXObject nullptr&gt;
  STDERR: * Natural dom parent: null #0
  STDERR: * Owners to update:
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6753297ca+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff67534e96b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff67555c093+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff67555bb86+36] (D:\src\chromium\src\base\logging.cc:678)</pre>

  </details>
- `accessibility/aria-combo-box-with-delay-add.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT PASS CRASH.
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
  - Document 00007EFC0210A1D8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/title-attribute-and-empty-legend-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/baseline-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/close-watcher/frame-removal.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/event-properties.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/basic.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/iframes/dialog-cross-origin-ynyn.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/inside-event-listeners.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-abspos-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/close-watcher/iframes/dialog-cross-origin-ynn.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/iframes/dialog-same-origin-nn.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/iframes/dialog-cross-origin-nn.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/iframes/dialog-same-origin-ynn.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/iframes/dialog-same-origin-ynyn.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nnn-popovers.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/y.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/abortsignal.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-child-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/multiple-legends-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-visibility-collapse-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/toolbar-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/interaction/focus/focus-02.html`: **skipped**. Chromium's NeverFixTests skips it (`external/wpt/html/interaction/focus/focus-02.html [ Skip ]`)
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/flexbox-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-float-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-child-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/shadow-dom-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-appearance-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-visibility-collapse-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/grid-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/role-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-div-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-role-presentation-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/close-watcher/user-activation/n.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-role-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-role-group-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/aria-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/close-watcher/user-activation/yyy.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/y-preventDefault-consume-transient-activation.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyyn-dialog.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-activate.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nnn-dialog.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-destroy-n.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nynn.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nynn.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/ny.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-activate-preventDefault.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/ynn-CloseWatcher.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nynn-destroy.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yy.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/ny-activate-preventDefault.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yn-activate.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyyyn-dialog.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyn.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yyy-activate-CloseWatcher-dialog-popover.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-activate-preventDefault.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yyn.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nynn-destroy.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yyy.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/esc-key/synthetic-keyboard-event.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/esc-key/keydown.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/esc-key/keypress.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/esc-key/not-user-activation.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-closerequest-n.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyyyn-CloseWatcher.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yn.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nnn-CloseWatcher-dialog-popover.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yyy-popovers.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/y-preventDefault-consume-transient-activation.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-closerequest-n.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yyy-CloseWatcher-dialog-popover.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyn-popovers.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nn-activate-CloseWatcher.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yyn.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nn-CloseWatcher.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-activate.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nnn-CloseWatcher.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyn.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/y-dialog-disconnected.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/y-popover-disconnected.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yn-activate.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/y.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyyn-CloseWatcher.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yn.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/ny-activate-preventDefault.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/ny.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nn-activate-dialog.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yy.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-destroy-n.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nn-dialog.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/ynn-dialog.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/esc-key/keyup.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>808 passed</summary>

- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-nested-legend.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-002.xhtml`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-validationmessage.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-001.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-willvalidate.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-003.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-validity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/remove-child-with-focused-disabled-legend-control-crash.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/HTMLFieldSetElement.html`
- `external/wpt/html/semantics/forms/the-label-element/forward-focus-to-associated-element.html`
- `external/wpt/html/semantics/forms/the-label-element/labels-live-label-removal.html`
- `external/wpt/html/semantics/forms/the-label-element/label-attributes.sub.html`
- `external/wpt/html/semantics/forms/the-label-element/move-label-into-form-and-then-move-form-into-ancestor-crash.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-noninteractive-labelable-content.html`
- `external/wpt/html/semantics/forms/the-label-element/move-form-associated-element-into-label-crash.html`
- `external/wpt/html/semantics/forms/the-label-element/label-forwarded-click-pointer-properties.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-interactive-content.html`
- `external/wpt/html/semantics/forms/the-label-element/labels-live-attribute-changes.html`
- `external/wpt/html/semantics/forms/the-label-element/disabled-labeled-control.html`
- `external/wpt/html/semantics/forms/the-label-element/label-inside-anchor.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-noninteractive-unlabelable-content.html`
- `external/wpt/html/semantics/forms/the-label-element/labelable-elements.html`
- `external/wpt/html/semantics/forms/the-label-element/proxy-click-to-associated-element.html`
- `external/wpt/html/semantics/forms/the-label-element/control-active-with-multiple-clicks.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-radio-group-invalidation.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir01.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/inrange-outofrange-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/valid-invalid.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/readwrite-readonly-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-after-clone.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/enabled.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/focus.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/disabled.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/active-disabled.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/readwrite-readonly.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/inrange-outofrange-time-reversed.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/autofill.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/required-optional.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/focus-autofocus.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-radio.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/link.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir-html-input-dynamic-text.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/input-checkbox-switch.window.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/valid-invalid-fieldset-disconnected.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-indeterminate.window.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/required-optional-hidden.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir-dynamic.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/placeholder-shown-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-002.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/inrange-outofrange.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-radio-group.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir-bdi-dynamic-ancestor.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/default.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/invalid-after-clone.html`
- `external/wpt/html/interaction/focus/focus-01.html`
- `external/wpt/html/interaction/focus/tab-table-caption.html?caption-side=bottom`
- `external/wpt/html/interaction/focus/focus-keyboard-js.html`
- `external/wpt/html/interaction/focus/tab-table-caption.html?caption-side=top`
- `external/wpt/html/interaction/focus/focus-input-type-switch.html`
- `external/wpt/html/interaction/focus/setSequentialFocusStartingPoint.tentative.html`
- `external/wpt/html/interaction/focus/focus-after-attach-shadow-crash.html`
- `external/wpt/html/interaction/focus/focus-file-input.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-after-disabled.html`
- `external/wpt/html/interaction/focus/anchor-element-focus-ring.html`
- `external/wpt/html/interaction/focus/chrome-object-tab-focus-bug.html`
- `external/wpt/html/interaction/focus/composed.window.html`
- `external/wpt/html/interaction/focus/focus-selection.html`
- `external/wpt/html/interaction/focus/tabindex-focus-flag.html`
- `external/wpt/html/interaction/focus/focused-element-move-documents-crash.html`
- `external/wpt/html/interaction/focus/focus-management/focus-event-targets-simple.html`
- `external/wpt/html/interaction/focus/focus-management/focus-event-view.html`
- `external/wpt/html/interaction/focus/focus-management/focus-events.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-dialog-excluded.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/focusgroupstart-tree-pattern.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-item-elementinternals-nested.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-popover-excluded.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-owner-elementinternals.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/idl-reflection.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/focusgroupstart-scope-owners.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-token-anywhere.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/wraps-in-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/does-not-wrap-in-orthogonal-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/does-not-ascend-out-of-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-only-one-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-on-non-focusgroup-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/moves-to-previous-item-and-skips-focusable-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-only-one-item-and-wraps.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/wraps-successfully-complex-case.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/does-not-wrap-in-orthogonal-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/wraps-in-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/does-not-ascend-out-of-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/skips-non-focusgroup-subtree.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/skips-root-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-outside-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/moves-to-previous-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/skips-root-focusgroup-complex-case.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-on-focusgroup-root.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/wraps-successfully.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-wrap-when-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/feed-role-inference-owner.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-children.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/focusgroupstart-basic.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-owner.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/feed-navigation.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-top-layer.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/idl-reflection-v2.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-first-requirement.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/grid.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/none.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/menubar.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/radiogroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/listbox.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/tablist.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/toolbar.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/menu.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/none-anywhere-opts-out.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-popover-invoker.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/deeply-nested-items.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/various-element-types.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/simple-descendant-test.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/wrapping-with-descendants.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/mixed-content-navigation.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-item-elementinternals-owner-implied.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-item-elementinternals.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/home-end-keys.optional.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/untraversable-tabindex-minus-one.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/horizontal/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/horizontal/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/horizontal/rtl-inline-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/vertical/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/vertical/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/wraps-successfully.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-on-focusgroup-root.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/moves-to-next-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-wrap-when-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/mixed-ltr-rtl-visual-order.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-only-one-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-outside-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/rtl-direction-reverses-inline.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-on-non-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/rtl-wraps-correctly.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-only-one-item-and-wraps.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/nested-focusgroup-is-item-of-parent.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/moves-to-next-item-and-skips-non-focusable.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/vertical-writing-mode.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/feed-role-inference-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-inner-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/opt-out-barriers/none-creates-barriers.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/opt-out-barriers/none-opt-out-direct-child.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/opt-out-barriers/complex-nested-opt-out.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/explicit-visual-reordering.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/nested-containers.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/flex-visual-order-basic.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/partial-reordering.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/simple-mixed.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/fallback-to-dom-order.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-dynamic-exclusion.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-text.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/tabindex-minus-one-tab-escape.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/dynamic-changes.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-only-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-multiple-in-segment.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-textarea.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-radio.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-number.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-tab-escape-adjacency.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/memory-behavior.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/focusgroupstart-shadow-tabindex.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-select.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-with-explicit-optout.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-nested-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-with-priority.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-tab-escape.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/nested-focusgroups.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/segment-barrier-tabindex-minus1.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/guaranteed-tab-stop-priority.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/tabindex-minus-one-home-end.optional.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/focusgroup-segments.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-scrollable-container.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-range.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-multi-tab-stop.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/empty-and-non-focusable.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-contenteditable.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/basic-tab-behavior.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/shadow/shadow-nested-scope.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/shadow/shadow-items-basic.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/shadow/shadow-reattach.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/non-table.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/row-flow-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/row-wrap-and-col-flow.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/simple-case-with-non-focusable-cell-in-the-center.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/moves-across-table-sections.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/css-table.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/grid-grammar-conflicts.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/empty-spaces.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/does-not-wrap-or-flow.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/css-table-not-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/relayout-before-navigation.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/col-flow-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/row-wrap-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/colspan.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/wraps-in-both-axes.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/col-wrap-and-row-flow.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/rowspan.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/simple-case.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/col-wrap-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/flows-in-both-axes.html`
- `external/wpt/html/interaction/focus/document-level-focus-apis/document-level-apis.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-basic.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-timing.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-removal-variants.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-iframe.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-moveBefore.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-cancelled-by-focus-update.tentative.html`
- `external/wpt/html/interaction/focus/processing-model/focus-delegatesFocus-already-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/focus-already-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/preventScroll.html`
- `external/wpt/html/interaction/focus/processing-model/focus-fixup-rule-one-no-dialogs.html`
- `external/wpt/html/interaction/focus/processing-model/legend-focusable.html`
- `external/wpt/html/interaction/focus/processing-model/scrollTo-origin-after-focus.html`
- `external/wpt/html/interaction/focus/processing-model/focusVisible.html`
- `external/wpt/html/interaction/focus/processing-model/focus-not-focusable-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/focus-delegatesFocus-descendant-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/preventScroll-nested-scroll-elements.html`
- `external/wpt/html/interaction/focus/processing-model/focusVisible-already-focused.html`
- `external/wpt/html/interaction/focus/processing-model/focus-fixup-rule-disabled.tentative.html`
- `external/wpt/html/interaction/focus/processing-model/blur-non-focusable.html`
- `external/wpt/html/interaction/focus/processing-model/focus-delegatesFocus-scroller-already-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/legend.html`
- `external/wpt/html/interaction/focus/processing-model/preventScroll-textarea.html`
- `external/wpt/html/interaction/focus/processing-model/focus-after-preventScroll-focus-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/textarea-scroll-selection.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-negative.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-zero.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-default-value.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter-frame.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-order.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-positive.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-in-not-fully-active-document.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/queue-non-focusable.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-top.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first-when-later.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/spin-by-blocking-style-sheet.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-not-processed-when-top-document-has-focused-element.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/no-autofocus-on-changing-input-type.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-removed-target.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first-when-later-but-before.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-valid.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/focusable-area-in-top-document.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-nonexistent.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-on-stable-document.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/skip-non-focusable.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/no-sandboxed-automatic-features.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/not-on-first-task.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/no-cross-origin-autofocus.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/skip-another-top-level-browsing-context.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first-reconnected.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/same-origin-autofocus.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-dialog.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-empty.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-area.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/supported-elements.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/skip-not-fully-active.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-computed.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-grid-lanes-computed.tentative.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-valid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-invalid.html`
- `external/wpt/css/css-display/reading-flow/reading-order-valid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-grid-lanes-valid.tentative.html`
- `external/wpt/css/css-display/reading-flow/reading-order-invalid.html`
- `external/wpt/css/css-display/reading-flow/reading-order-computed.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-fallback.html`
- `external/wpt/shadow-dom/focus-navigation/menu/tentative/focus-menu-elements.html`
- `external/wpt/shadow-dom/focus-navigation/focus-nested-unassignable-slots.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-absolute-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-absolute-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-absolute-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-020.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-019.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-fragmented-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-002.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-auto-flow-reading-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-008.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-slots.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column-fill-reverse-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-005.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-position-fixed.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-on-shadow-host.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-001.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/source-order-invalid.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-full-width-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-011.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-002.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-013.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-009.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row-fill-reverse-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-004.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-rows.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-003.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-fragmented-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-visual-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-fixed-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-flow.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-017.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-row-vertical-rl-rtl.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-007.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-display-contents.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-007.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-across-scopes.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-position-absolute.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-negative-margin-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-row-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-popover.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-006.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-fixed-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-001.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-reading-order-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/source-order-valid.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-011.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dense-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/carousel-grid-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-owning-seed-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dense-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/simplified-layout.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-visual-fragmentation.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-nested-grids.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-iframe.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-008.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-column-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-overlapping-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-016.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-010.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-full-width-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-overlapping-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-absolute-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-focusable-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-owning-seed-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-columns.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-row-vertical-rl-rtl.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-006.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-014.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-004.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-visual-wrapped-fragmentation.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-column-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-column-vertical-rl-rtl.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/normal.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-focusable-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-015.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-pseudo-elements.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-fixed-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-018.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-021.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-negative-margin-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-003.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-columns-fragmentation.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-fixed-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-012.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-descendants-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-010.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-navigation-scroller-delegatesFocus.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-scroller-layout-update.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-navigation-scroller-tabindex.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-navigation-scroller-interactive-child.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-with-delegatesFocus.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-reverse-unassigned-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-with-tabindex.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-fallback-default-tabindex.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested-delegatesFocus.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-web-component-radio.html`
- `external/wpt/shadow-dom/focus-navigation/focus-nested-slots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-shadow-in-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-with-negative-index.html`
- `external/wpt/shadow-dom/focus-navigation/focus-unassignable-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-radio-group-shadow-roots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-negative-tabindex-at-end-of-shadow-tree.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested-fallback.html`
- `external/wpt/shadow-dom/focus-navigation/focus-reverse-unassignable-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested-2levels.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slots-in-slot.html`
- `external/wpt/shadow-dom/focus-navigation/delegatesFocus-highlight-sibling.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-shadow-in-fallback.html`
- `wpt_internal/toolbar-element/element.html`
- `wpt_internal/toolbar-element/accessibility.html`
- `wpt_internal/toolbar-element/orientation.html`
- `wpt_internal/toolbar-element/fields.html`
- `wpt_internal/toolbar-element/target.html`
- `wpt_internal/toolbar-element/items.html`
- `wpt_internal/toolbar-element/current-item.html`
- `wpt_internal/toolbar-element/more-fields.html`
- `wpt_internal/toolbar-element/disabled.html`
- `wpt_internal/toolbar-element/keyboard.html`
- `accessibility/image-link.html`
- `accessibility/aria-owns.html`
- `accessibility/aria-label.html`
- `accessibility/aria-list-and-listitem.html`
- `accessibility/disabled-not-selectable.html`
- `accessibility/scroll-to-make-visible-nested.html`
- `accessibility/aria-scrollbar-role.html`
- `accessibility/image-map-name-changed-crash.html`
- `accessibility/aria-owns-crash.html`
- `accessibility/selection-dom-events.html`
- `accessibility/inline-text-bounds-for-range.html`
- `accessibility/img-srcset-2x.html`
- `accessibility/aria-checkbox-checked-mixed.html`
- `accessibility/interest-for.html`
- `accessibility/aria-hidden-children-not-in-text-from-content.html`
- `accessibility/img-aria-button-alt-tag.html`
- `accessibility/option-removed-from-shadow-dom-crash.html`
- `accessibility/name-calc-svg.html`
- `accessibility/change-to-whitespace.html`
- `accessibility/role-attribute.html`
- `accessibility/table-nofirstbody.html`
- `accessibility/continuation2.html`
- `accessibility/contenteditable-caret-position.html`
- `accessibility/aria-flowto.html`
- `accessibility/menu-list-sends-change-notification.html`
- `accessibility/canvas-fallback-content-labels.html`
- `accessibility/updating-attribute-in-table-causes-crash.html`
- `accessibility/platform-name.html`
- `accessibility/css-first-letter-children.html`
- `accessibility/menu-list-popup-reuses-objects.html`
- `accessibility/scroll-window-horiz-sends-notification.html`
- `accessibility/scroll-to-make-visible-div-overflow.html`
- `accessibility/inline-text-input.html`
- `accessibility/css-styles.html`
- `accessibility/image-map2.html`
- `accessibility/table-with-empty-thead-causes-crash.html`
- `accessibility/menu-item-crash.html`
- `accessibility/name-calc-summary.html`
- `accessibility/aria-owns-modal-dialog-pruning.html`
- `accessibility/ariaControlsElements-with-tabs.html`
- `accessibility/continuation.html`
- `accessibility/aria-modal.html`
- `accessibility/font-size-with-zoom-enabled.html`
- `accessibility/clickable-with-handler-on-document.html`
- `accessibility/aria-owns-hidden-owner.html`
- `accessibility/set-selection-child-offset.html`
- `accessibility/draw-focus-if-needed.html`
- `accessibility/press-works-on-control-types.html`
- `accessibility/link-inside-label.html`
- `accessibility/multiselect-list-reports-active-option.html`
- `accessibility/label-element-press.html`
- `accessibility/name-calc-group-inside-treeitem.html`
- `accessibility/aria-row-name.html`
- `accessibility/scroll-to-global-point-nested.html`
- `accessibility/nochildren-elements.html`
- `accessibility/selection-states.html`
- `accessibility/dl-role.html`
- `accessibility/button-title-uses-inner-img-alt.html`
- `accessibility/aria-grid-readonly-propagation.html`
- `accessibility/aria-setsize-posinset.html`
- `accessibility/crash-adopt-node-from-new-document.html`
- `accessibility/role-change.html`
- `accessibility/input-type-range-aria-value.html`
- `accessibility/computed-role.html`
- `accessibility/contenteditable-selection-with-ignored-nodes.html`
- `accessibility/canvas-fallback-content-2.html`
- `accessibility/table-row-with-aria-role.html`
- `accessibility/table-with-hidden-head-section.html`
- `accessibility/scroll-to-make-visible-main-window.html`
- `accessibility/computed-name.html`
- `accessibility/accname-recursive-combobox.html`
- `accessibility/selection-change-notification-aria-textbox.html`
- `accessibility/table-with-presentation-role.html`
- `accessibility/disabled-controls-not-focusable.html`
- `accessibility/continuation4.html`
- `accessibility/image-loaded-events.html`
- `accessibility/set-selection-link.html`
- `accessibility/image-map-identifier-changed-002.html`
- `accessibility/aria-owns-sends-notification.html`
- `accessibility/accname-empty-textbox-with-placeholder.html`
- `accessibility/aria-hidden-with-elements.html`
- `accessibility/no-crash-modifying-dom-in-notification-callback.html`
- `accessibility/description-calc-aria-describedby.html`
- `accessibility/div-within-anchors-causes-crash.html`
- `accessibility/contenteditable-selection.html`
- `accessibility/createAttributeNS06-crash.html`
- `accessibility/aria-multiselect-state.html`
- `accessibility/native-select-activedescendant.html`
- `accessibility/aria-slider-value.html`
- `accessibility/long-text.html`
- `accessibility/aria-owns-dynamic-changes.html`
- `accessibility/aria-owns-dynamic-changes-2.html`
- `accessibility/click-event.html`
- `accessibility/img-alt-tag-only-whitespace.html`
- `accessibility/presentation-owned-elements.html`
- `accessibility/crash-determining-aria-role-when-label-present.html`
- `accessibility/get-selection-images.html`
- `accessibility/aria-treeitem-checkable.html`
- `accessibility/animation-policy-background-image.html`
- `accessibility/inline-text-bounds-for-range-br.html`
- `accessibility/aria-slider-increment-decrement.html`
- `accessibility/duplicate-child-nodes.html`
- `accessibility/menu-list-selection-changed.html`
- `accessibility/media-controls.html`
- `accessibility/chromium-only-roles.html`
- `accessibility/element-role-mapping-focusable.html`
- `accessibility/aria-toggle-button-with-title.html`
- `accessibility/aria-owns-ignores-leafs.html`
- `accessibility/parent-is-included-in-tree.html`
- `accessibility/contenteditable-hidden-div.html`
- `accessibility/other-aria-attribute-change-sends-notification.html`
- `accessibility/input-file-causes-crash.html`
- `accessibility/calling-accessibility-methods-with-pending-layout-causes-crash.html`
- `accessibility/textarea-selection.html`
- `accessibility/animated-image-loaded-events.html`
- `accessibility/crashing-a-tag-in-map.html`
- `accessibility/name-calc-aria-label.html`
- `accessibility/aria-labelledby-overrides-aria-label.html`
- `accessibility/aria-tab-roles.html`
- `accessibility/canvas-fallback-content.html`
- `accessibility/spelling-markers.html`
- `accessibility/name-calc-inputs.html`
- `accessibility/element-internals-role.html`
- `accessibility/canvas-accessibilitynodeobject.html`
- `accessibility/aria-activedescendant-events.html`
- `accessibility/draw-element-image-figure.html`
- `accessibility/meter-value.html`
- `accessibility/aria-option-role.html`
- `accessibility/role-hidden-element.html`
- `accessibility/anonymous-render-block-in-continuation-causes-crash.html`
- `accessibility/adopt-node-causes-crash.html`
- `accessibility/animation-policy.html`
- `accessibility/name-calc-aria-owns.html`
- `accessibility/svg-path-crash.html`
- `accessibility/listitem-presentation-inherited.html`
- `accessibility/aria-combo-box.html`
- `accessibility/presentational-leaf.html`
- `accessibility/img-fallsback-to-title.html`
- `accessibility/background-image-loaded-events.html`
- `accessibility/insert-selected-option-into-select-causes-crash.html`
- `accessibility/select-option-click.html`
- `accessibility/textbox-role-on-contenteditable-crash.html`
- `accessibility/table-cell-for-column-and-row-crash.html`
- `accessibility/aria-controls.html`
- `accessibility/image-map1.html`
- `accessibility/image-map-usemap-changed-002.html`
- `accessibility/canvas-description-and-role.html`
- `accessibility/aria-owns-radio-button-group-removal.html`
- `accessibility/inline-text-textarea.html`
- `accessibility/aria-hidden.html`
- `accessibility/aria-owns-focus-inside-aria-hidden.html`
- `accessibility/text-CSS-generated-content-default-action.html`
- `accessibility/color-well.html`
- `accessibility/first-letter-text-transform.html`
- `accessibility/aria-checkbox-checked.html`
- `accessibility/table-cells-with-colspan.html`
- `accessibility/name-calc-button-inside-option.html`
- `accessibility/image-inside-link.html`
- `accessibility/aria-owns-modal-dialog-image-map.html`
- `accessibility/aria-labelledby-overrides-label.html`
- `accessibility/table-remove-cell-crash.html`
- `accessibility/table-column-track-merging.html`
- `accessibility/aria-labelledby-overrides-aria-labeledby.html`
- `accessibility/non-data-table-cell-title-ui-element.html`
- `accessibility/table-header-column-row.html`
- `accessibility/aria-roles.html`
- `accessibility/clickable-with-handler-on-body.html`
- `accessibility/selection-change-notification-contenteditable.html`
- `accessibility/clickable.html`
- `accessibility/scroll-to-make-visible-nested-2.html`
- `accessibility/svg-g-ignored.html`
- `accessibility/image-map-with-indirect-area-crash.html`
- `accessibility/press-works-on-text-fields.html`
- `accessibility/hidden-document-lang-change-on-removed-form-crash.html`
- `accessibility/scroll-marker-pseudo-element-reparent-crash.html`
- `accessibility/focusable-div.html`
- `accessibility/input-type-text-value-change-event.html`
- `accessibility/inline-continuations.html`
- `accessibility/readonly.html`
- `accessibility/hang-in-isignored.html`
- `accessibility/removed-anonymous-block-child-causes-crash.html`
- `accessibility/dirty-descendants-ignored-ancestor-gap-crash.html`
- `accessibility/br-element-has-correct-title.html`
- `accessibility/selection-follows-focus.html`
- `accessibility/name-calc-presentational.html`
- `accessibility/ellipsis-text.html`
- `accessibility/sparse-attributes.html`
- `accessibility/aria-labelledby-elements-reflection.html`
- `accessibility/in-page-link-target.html`
- `accessibility/editable-root.html`
- `accessibility/aria-activedescendant.html`
- `accessibility/spinbutton-value.html`
- `accessibility/text-changes-with-relations.html`
- `accessibility/scroll-window-sends-notification.html`
- `accessibility/table-caption.html`
- `accessibility/table-with-aria-role.html`
- `accessibility/shadow-dom-detached-crash.html`
- `accessibility/ariaControlsElements.html`
- `accessibility/table-headers.html`
- `accessibility/name-calc-ariaLabelledByElements.html`
- `accessibility/scroll-to-make-visible-with-subfocus.html`
- `accessibility/aria-meter-value.html`
- `accessibility/name-calc-img.html`
- `accessibility/image-map-inserted-or-removed-002.html`
- `accessibility/slider-keydown-crash.html`
- `accessibility/svg-image.html`
- `accessibility/aria-owns-parentless-ancestor-cycle.html`
- `accessibility/aria-fallback-roles.html`
- `accessibility/block-in-inline.html`
- `accessibility/first-letter-text-transform-causes-crash.html`
- `accessibility/table-notbody.html`
- `accessibility/input-aria-required.html`
- `accessibility/draw-element-with-drawable-and-non-drawable.html`
- `accessibility/element-role-mapping-normal.html`
- `accessibility/selection-change-notification-textarea.html`
- `accessibility/inline-text-box-next-on-line.html`
- `accessibility/font-changed.html`
- `accessibility/title-ui-element-correctness.html`
- `accessibility/accessibility-object-detached.html`
- `accessibility/inline-text-bidi-bounds-for-range.html`
- `accessibility/table-dynamic-properties.html`
- `accessibility/ariaControlsElements-elementInternals-with-tabs.html`
- `accessibility/idref-newlines.html`
- `accessibility/reach-and-scroll-overflow-div-without-mouse.html` (TIMEOUT (alone: PASS))
- `accessibility/aria-none-role.html`
- `accessibility/set-selection-images.html`
- `accessibility/selection-change-notification-input.html`
- `accessibility/set-selection-whitespace.html`
- `accessibility/disabled-controls.html`
- `accessibility/image-map-inserted-or-removed-003.html`
- `accessibility/slider-crash.html`
- `accessibility/image-map-usemap-removed-successive-images.html`
- `accessibility/image-map-usemap-changed-001.html`
- `accessibility/table-cells.html`
- `accessibility/name-calc-visibility.html`
- `accessibility/adjacent-continuations-cause-assertion-failure.html`
- `accessibility/element-internals-aria-activedescendant.html`
- `accessibility/inline-text-word-boundary-causes-crash.html`
- `accessibility/table-detection.html`
- `accessibility/aria-labelledby-stay-within.html`
- `accessibility/color-changed.html`
- `accessibility/text-change-notification.html`
- `accessibility/image-link-inline-cont.html`
- `accessibility/css-generated-content.html`
- `accessibility/listbox-focus.html`
- `accessibility/dimensions-include-descendants.html`
- `accessibility/table-cell-spans.html`
- `accessibility/button-press-action.html`
- `accessibility/image-map-bounds.html`
- `accessibility/description-calc-table-caption.html`
- `accessibility/svg-bounds.html`
- `accessibility/not-ignore-landmark-roles.html`
- `accessibility/name-calc-control-in-label.html`
- `accessibility/bounds-calc.html`
- `accessibility/legend.html`
- `accessibility/img-map-text-change-crash.html`
- `accessibility/aria1.1-combo-box-with-delay.html`
- `accessibility/description-calc-ariaDescribedByElements.html`
- `accessibility/img-srcset-1x.html`
- `accessibility/aria-presentational-role.html`
- `accessibility/table-with-grid-roles.html`
- `accessibility/editable-anonymous-block.html`
- `accessibility/noscript-name-contribution.html`
- `accessibility/display-contents.html`
- `accessibility/named-section-or-region.html`
- `accessibility/name-calc-native-markup-input-buttons.html`
- `accessibility/is-ignored-change-sends-notification.html`
- `accessibility/presentational-elements-with-focus.html`
- `accessibility/input-mixed.html`
- `accessibility/image-loaded-crash.html`
- `accessibility/table-with-rules.html`
- `accessibility/inline-text-change-style.html`
- `accessibility/contenteditable-table-check-causes-crash.html`
- `accessibility/svg-is-part-of-same-line.html`
- `accessibility/table-detection-display-flex.html`
- `accessibility/name-calc-aria-labelledby.html`
- `accessibility/aria1.1-combo-box.html`
- `accessibility/aria-relations-should-ignore-hidden-targets.html`
- `accessibility/description-calc-inputs.html`
- `accessibility/clickable-with-handler-on-window.html`
- `accessibility/image-map-aria-owns-001.html`
- `accessibility/description-calc-native-markup-input-buttons.html`
- `accessibility/table-with-th-role-gridcell-crash.html`
- `accessibility/image-map-update-parent-crash.html`
- `accessibility/reparent-crash.html`
- `accessibility/image-map-usemap-removed-crash.html`
- `accessibility/svg-table-role-change-detach-crash.html`
- `accessibility/link-inside-button-accessible-text.html`
- `accessibility/main-element.html`
- `accessibility/aria-disabled.html`
- `accessibility/secure-textfield-title-ui.html`
- `accessibility/aria-owns-presentational-node-edge-cases.html`
- `accessibility/display-inline-block-crash.html`
- `accessibility/language-meta-tag-dynamically-changing.html`
- `accessibility/crash-with-noelement-selectbox.html`
- `accessibility/input-type-range-value-change.html`
- `accessibility/input-image-alt.html`
- `accessibility/multiple-text-nodes.html`
- `accessibility/non-native-image-crash.html`
- `accessibility/option-aria-checked.html`
- `accessibility/name-calc-native-markup-buttons.html`
- `accessibility/input-date-time-default-action.html`
- `accessibility/content-visibility-auto-grid-nested-size-container.html`
- `accessibility/aria-controls-with-tabs.html`
- `accessibility/aria-owns-deferred-restore-cycle-check.html`
- `accessibility/input-type-password-value-and-selection.html`
- `accessibility/name-calc-recursive.html`
- `accessibility/accessibility-hit-test-crash.html`
- `accessibility/display-none-change.html`
- `accessibility/content-changed-notification-causes-crash.html`
- `accessibility/name-calc-figure.html`
- `accessibility/contenteditable-notifications.html`
- `accessibility/children-changed-in-canvas.html`
- `accessibility/crash-on-accessing-properties-at-initial-state.html`
- `accessibility/add-to-menu-list-crashes.html`
- `accessibility/textarea-caret-position.html`
- `accessibility/ariaActiveDescendantElement.html`
- `accessibility/aria-labelledby-on-input.html`
- `accessibility/aria-owns-grid.html`
- `accessibility/native-slider-synthesized-events-on-action.html`
- `accessibility/clickable-with-handler-on-document-element.html`
- `accessibility/form-role-updated-after-label-change.html`
- `accessibility/aria-tables.html`
- `accessibility/is-richly-editable.html`
- `accessibility/input-type-text-caret-position.html`
- `accessibility/image-map-inserted-or-removed-001.html`
- `accessibility/description-calc-summary.html`
- `accessibility/selection-change-notification-statictext.html`
- `accessibility/aria-checkbox-sends-notification.html`
- `accessibility/details-summary-crash.html`
- `accessibility/scroll-to-global-point-main-window.html`
- `accessibility/image-map-title-causes-crash.html`
- `accessibility/anchor-linked-anonymous-block-crash.html`
- `accessibility/selection-change-notification-on-selection-removed.html`
- `accessibility/move-before-list-marker-crash.html`
- `accessibility/selection-affinity.html`
- `accessibility/accessibility-beforematch-marker-crash.html`
- `accessibility/press-works-on-control-types-pointer-events.html`
- `accessibility/menu-list-open.html`
- `accessibility/svg-g-not-ignored.html`
- `accessibility/element-internals-aria.html`
- `accessibility/whitespace-in-name-calc.html`
- `accessibility/computed-text-with-height-0.html`
- `accessibility/image-map-identifier-changed-001.html`
- `accessibility/language-attribute-and-meta-tag.html`
- `accessibility/table-destroyed-crash.html`
- `accessibility/image-map-aria-owns-002.html`
- `accessibility/table-row-role-crash.html`
- `accessibility/show-context-menu.html`
- `accessibility/appearance-affects-role.html`
- `accessibility/aria-readonly.html`
- `accessibility/aria-combo-box-with-delay.html`
- `accessibility/aria-hidden-update.html`
- `accessibility/input-type-range-value-change-event.html`
- `accessibility/aria-describedby-on-input.html`
- `accessibility/removed-continuation-element-causes-crash.html`
- `accessibility/nested-layout-crash.html`
- `accessibility/aria-orientation.html`
- `accessibility/list-with-selection.html`
- `accessibility/name-calc-aria-hidden.html`
- `accessibility/table-with-aria-hidden-ancestor-toggle.html`
- `accessibility/language-in-canvas.html`
- `accessibility/inline-text-changes.html`
- `accessibility/document-element-display-none-crash.html`
- `accessibility/aria-owns-finalizing-tree-dirty-relation-cache.html`
- `accessibility/input-type-text-selection.html`
- `accessibility/aria-used-on-image-maps.html`
- `accessibility/aria-hidden-hides-all-elements.html`
- `accessibility/container-node-delete-causes-crash.html`
- `accessibility/default-language.html`
- `accessibility/aria-role-menu-with-shadow-root-parent-crashes.html`
- `accessibility/label-for-control-hittest.html`
- `accessibility/table-modification-crash.html`
- `accessibility/focusable-span.html`
- `accessibility/corresponding-control-deleted-crash.html`
- `accessibility/radio-button-title-label.html`
- `accessibility/image-map-inserted-or-removed-004.html`
- `accessibility/heading-level.html`
- `accessibility/listbox-enabled-states.html`
- `accessibility/aria-hidden-updates-alldescendants.html`
- `accessibility/table-one-cell.html`
- `accessibility/aria-owns-deferred-parent-restoration.html`
- `accessibility/insert-adjacent-html-causes-crash.xhtml`
- `accessibility/show-context-menu-crash.html`
- `accessibility/parent-element-of-detached-object-crash.html`
- `accessibility/display-table-cell-causes-crash.html`

</details>

### Regressions: Passed

809 tests ran as expected, 1 didn't: 1 of them also fail without the feature.

Ran 2026-12-27 01:05 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

907 tests: 798 passed, 97 skipped, 11 expected failures, 1 known failure.

#### Didn't pass or didn't run

- `external/wpt/html/interaction/focus/sequential-focus-navigation-starting-point.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Focus navigation starting point should be used when it&#39;s a descendant of the focused element.
    assert_equals: Forwards sequential focus navigation should go to BUTTON#button2 expected Element node &lt;button data-next=&quot;&quot; id=&quot;button2&quot; tabindex=&quot;0&quot;&gt;button 2&lt;/... but got Element node &lt;button data-prev=&quot;&quot; id=&quot;button1&quot; tabindex=&quot;0&quot;&gt;button 1&lt;/...
  Harness: the test ran to completion.</pre>

  </details>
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
- `accessibility/customizable-select-option-text-replaced-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [34232:56556:1226/164318.232:FATAL:third_party\blink\renderer\modules\accessibility\ax_relation_cache.cc:465] DCHECK failed: false. Unowned child should have natural parent:
  STDERR: * Child: &quot;GenericContainer&quot; axid#470 &lt;slot&gt; childCachedValuesNeedUpdate inUserAgentShadowRoot:&lt;option#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 missingLayout
  STDERR: * Actual parent: &quot;MenuListOption&quot; axid#471 &lt;option#opt&gt; focusable hasShadowRoot inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 hasDirtyDescendants missingLayout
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
- `external/wpt/html/interaction/focus/the-autofocus-attribute/update-the-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] &quot;Flush autofocus candidates&quot; should be happen before a scroll event and animation frame callbacks
    assert_array_equals: scroll,animationFrame lengths differ, expected array [&quot;autofocus&quot;, &quot;scroll&quot;, &quot;animationFrame&quot;] length 3, got [&quot;scroll&quot;, &quot;animationFrame&quot;] length 2
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/interaction/focus/document-level-focus-apis/document-has-system-focus.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `accessibility/customizable-select-option-hidden-text-replaced-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [42292:51712:1226/164229.877:FATAL:third_party\blink\renderer\modules\accessibility\ax_object_cache_impl.cc:4706] DCHECK failed: !ax_object-&gt;IsMissingParent(). Tree update: kChildrenChanged on &quot;GenericContainer&quot; axid#370 &lt;slot&gt; needsToUpdateCachedValues inUserAgentShadowRoot:&lt;option.dirty#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 isMissingParent missingLayout inLabelOrDesc
  STDERR: 	base!base::debug::CollectStackTrace [0x7fff46086195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fff46060e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fff45ebeb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fff45ebea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7fff45e8956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7fff45e88bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_modules!blink::AXObjectCacheImpl::FireTreeUpdatedEventForAXID [0x7ffed0c93199+689]
  STDERR: 	blink_modules!blink::AXObjectCacheImpl::ProcessCleanLayoutCallbacks [0x7ffed0c886f0+350]
  STDERR: 	blink_modules!blink::AXObjectCacheImpl::CommitAXUpdates [0x7ffed0c85683+4d3]</pre>

  </details>
- `accessibility/aria-combo-box-with-delay-add.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS TIMEOUT FAIL CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] An option with an activedescendant pointing to it is selected.
    assert_true: Combo box should be focused. expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/notification-listeners.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  CONSOLE MESSAGE: got Focus on slider
  CONSOLE MESSAGE: got Focus on global
  CONSOLE MESSAGE: Got unexpected LoadComplete notification on AXRole: AXRootWebArea
  CONSOLE MESSAGE: got Blur on select
  CONSOLE MESSAGE: got Blur on global
  CONSOLE MESSAGE: got Focus on slider
  This is a testharness.js-based test.
  [FAIL] This tests that a notification listener on an element only listens to that one element, and that a global notification listener listens to all notifications.
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/slot-poison.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007C6C0210E0E8 URL: about:blank?reset-web-test</pre>

  </details>
- `accessibility/scroll-containers.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS TIMEOUT FAIL CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Test scroll container APIs.
    assert_true: expected true got undefined
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/show-context-menu-shadowdom.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS TIMEOUT FAIL CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] can use accessibility to show context menu on element that&#39;s obscured behind another
    Cannot read properties of undefined (reading &#39;role&#39;)
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/customizable-select-option-element-removed-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: FAIL CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [2292:46288:1226/164248.385:FATAL:third_party\blink\renderer\modules\accessibility\ax_relation_cache.cc:465] DCHECK failed: false. Unowned child should have natural parent:
  STDERR: * Child: &quot;GenericContainer&quot; axid#7229 &lt;slot&gt; inUserAgentShadowRoot:&lt;option#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=2 missingLayout inLabelOrDesc
  STDERR: * Actual parent: &quot;MenuListOption&quot; axid#7230 &lt;option#opt&gt; focusable hasShadowRoot inMenuList isHiddenViaCSS #children=1 hasDirtyDescendants missingLayout inLabelOrDesc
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
- `external/wpt/close-watcher/user-activation/yn.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/y-preventDefault-consume-transient-activation.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yyy.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/ny.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-closerequest-n.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-activate-preventDefault.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-closerequest-n.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nn-dialog.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-activate.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nnn-dialog.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyn-popovers.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/y.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nn-activate-CloseWatcher.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nn-activate-dialog.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/ynn-dialog.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nynn-destroy.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-activate.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/ynn-CloseWatcher.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yn.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyn.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yyy.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nynn.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/event-properties.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/basic.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/abortsignal.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/inside-event-listeners.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/iframes/dialog-same-origin-nn.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/iframes/dialog-cross-origin-ynn.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/iframes/dialog-cross-origin-ynyn.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/iframes/dialog-same-origin-ynn.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/iframes/dialog-cross-origin-nn.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/iframes/dialog-same-origin-ynyn.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/frame-removal.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nnn-CloseWatcher-dialog-popover.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nn-CloseWatcher.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyyn-CloseWatcher.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/y-dialog-disconnected.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-destroy-n.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-destroy-n.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/y-popover-disconnected.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyyn-dialog.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/y-preventDefault-consume-transient-activation.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yn-activate.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyn.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yy.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-child-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-abspos-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/role-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/title-attribute-and-empty-legend-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-child-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/grid-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-role-group-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-visibility-collapse-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-role-presentation-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-role-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-div-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/shadow-dom-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/aria-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/multiple-legends-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/flexbox-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-visibility-collapse-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-appearance-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/baseline-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/interaction/focus/focus-02.html`: **skipped**. Chromium's NeverFixTests skips it (`external/wpt/html/interaction/focus/focus-02.html [ Skip ]`)
- `external/wpt/close-watcher/user-activation/yyn.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yyy-activate-CloseWatcher-dialog-popover.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yy.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-activate-preventDefault.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyyyn-CloseWatcher.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yyy-popovers.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yyy-CloseWatcher-dialog-popover.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/y.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yn-activate.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nynn-destroy.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyyyn-dialog.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nnn-CloseWatcher.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nynn.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/ny-activate-preventDefault.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nnn-popovers.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/ny-activate-preventDefault.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yyn.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/esc-key/keypress.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/esc-key/synthetic-keyboard-event.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/esc-key/keyup.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/esc-key/keydown.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/esc-key/not-user-activation.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/ny.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-float-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>798 passed</summary>

- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-001.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-validationmessage.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-validity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/HTMLFieldSetElement.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-nested-legend.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-002.xhtml`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-003.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/remove-child-with-focused-disabled-legend-control-crash.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-willvalidate.html`
- `external/wpt/html/semantics/forms/the-label-element/label-inside-anchor.html`
- `external/wpt/html/semantics/forms/the-label-element/proxy-click-to-associated-element.html`
- `external/wpt/html/semantics/forms/the-label-element/labels-live-attribute-changes.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-noninteractive-labelable-content.html`
- `external/wpt/html/semantics/forms/the-label-element/label-attributes.sub.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-noninteractive-unlabelable-content.html`
- `external/wpt/html/semantics/forms/the-label-element/move-label-into-form-and-then-move-form-into-ancestor-crash.html`
- `external/wpt/html/semantics/forms/the-label-element/forward-focus-to-associated-element.html`
- `external/wpt/html/semantics/forms/the-label-element/control-active-with-multiple-clicks.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-interactive-content.html`
- `external/wpt/html/semantics/forms/the-label-element/labelable-elements.html`
- `external/wpt/html/semantics/forms/the-label-element/disabled-labeled-control.html`
- `external/wpt/html/semantics/forms/the-label-element/label-forwarded-click-pointer-properties.html`
- `external/wpt/html/semantics/forms/the-label-element/labels-live-label-removal.html`
- `external/wpt/html/semantics/forms/the-label-element/move-form-associated-element-into-label-crash.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/focus.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/inrange-outofrange-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir-bdi-dynamic-ancestor.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/valid-invalid-fieldset-disconnected.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/readwrite-readonly.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/inrange-outofrange-time-reversed.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/input-checkbox-switch.window.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-radio-group.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/readwrite-readonly-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/invalid-after-clone.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir-html-input-dynamic-text.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/link.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir-dynamic.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/required-optional.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/valid-invalid.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-002.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-radio-group-invalidation.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/enabled.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/placeholder-shown-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/active-disabled.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/autofill.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-after-clone.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/default.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-indeterminate.window.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-radio.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/focus-autofocus.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/inrange-outofrange.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/required-optional-hidden.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir01.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/disabled.html`
- `external/wpt/html/interaction/focus/focus-01.html`
- `external/wpt/html/interaction/focus/focus-keyboard-js.html`
- `external/wpt/html/interaction/focus/chrome-object-tab-focus-bug.html`
- `external/wpt/html/interaction/focus/anchor-element-focus-ring.html`
- `external/wpt/html/interaction/focus/composed.window.html`
- `external/wpt/html/interaction/focus/focus-input-type-switch.html`
- `external/wpt/html/interaction/focus/focus-file-input.html`
- `external/wpt/html/interaction/focus/tab-table-caption.html?caption-side=top`
- `external/wpt/html/interaction/focus/focus-management/focus-event-targets-simple.html`
- `external/wpt/html/interaction/focus/focus-management/focus-events.html`
- `external/wpt/html/interaction/focus/focus-management/focus-event-view.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-item-elementinternals-owner-implied.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-inner-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-wrap-when-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-only-one-item-and-wraps.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/nested-focusgroup-is-item-of-parent.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/vertical-writing-mode.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/wraps-successfully.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/rtl-wraps-correctly.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/moves-to-next-item-and-skips-non-focusable.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/horizontal/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/horizontal/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/horizontal/rtl-inline-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-on-focusgroup-root.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/mixed-ltr-rtl-visual-order.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/vertical/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/vertical/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-on-non-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/rtl-direction-reverses-inline.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/moves-to-next-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-only-one-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-outside-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/deeply-nested-items.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/simple-descendant-test.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/mixed-content-navigation.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/wrapping-with-descendants.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/various-element-types.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-token-anywhere.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-dialog-excluded.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-only-one-item-and-wraps.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/wraps-successfully-complex-case.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/skips-root-focusgroup-complex-case.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-on-focusgroup-root.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/wraps-in-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/does-not-ascend-out-of-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/does-not-wrap-in-orthogonal-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/moves-to-previous-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/does-not-ascend-out-of-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/wraps-in-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/does-not-wrap-in-orthogonal-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/skips-root-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/moves-to-previous-item-and-skips-focusable-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/wraps-successfully.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-only-one-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-wrap-when-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-outside-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-on-non-focusgroup-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/skips-non-focusgroup-subtree.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-first-requirement.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/feed-role-inference-owner.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-owner.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-top-layer.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/focusgroupstart-basic.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/none.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/tablist.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/radiogroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/menu.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/toolbar.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/menubar.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/listbox.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/grid.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/idl-reflection-v2.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/col-wrap-and-row-flow.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/wraps-in-both-axes.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/col-wrap-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/col-flow-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/flows-in-both-axes.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/simple-case.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/empty-spaces.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/simple-case-with-non-focusable-cell-in-the-center.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/grid-grammar-conflicts.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/relayout-before-navigation.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/row-wrap-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/non-table.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/does-not-wrap-or-flow.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/css-table.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/css-table-not-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/colspan.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/row-flow-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/rowspan.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/moves-across-table-sections.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/row-wrap-and-col-flow.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/opt-out-barriers/none-creates-barriers.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/opt-out-barriers/none-opt-out-direct-child.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/opt-out-barriers/complex-nested-opt-out.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/nested-containers.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/simple-mixed.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/partial-reordering.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/fallback-to-dom-order.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/explicit-visual-reordering.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/flex-visual-order-basic.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-popover-excluded.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/focusgroupstart-scope-owners.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-with-explicit-optout.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-radio.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/dynamic-changes.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-multi-tab-stop.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-textarea.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/memory-behavior.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/segment-barrier-tabindex-minus1.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-tab-escape.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-text.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/empty-and-non-focusable.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-nested-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-contenteditable.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-scrollable-container.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-select.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/guaranteed-tab-stop-priority.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/tabindex-minus-one-tab-escape.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/nested-focusgroups.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-number.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/focusgroup-segments.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-tab-escape-adjacency.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/focusgroupstart-shadow-tabindex.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-only-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/basic-tab-behavior.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-with-priority.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/tabindex-minus-one-home-end.optional.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-multiple-in-segment.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-range.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-item-elementinternals-nested.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/untraversable-tabindex-minus-one.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/focusgroupstart-tree-pattern.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/feed-role-inference-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/home-end-keys.optional.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/shadow/shadow-items-basic.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/shadow/shadow-reattach.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/shadow/shadow-nested-scope.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/feed-navigation.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/idl-reflection.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-children.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-owner-elementinternals.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-popover-invoker.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/none-anywhere-opts-out.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-dynamic-exclusion.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-item-elementinternals.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-after-disabled.html`
- `external/wpt/html/interaction/focus/tab-table-caption.html?caption-side=bottom`
- `external/wpt/html/interaction/focus/focused-element-move-documents-crash.html`
- `external/wpt/html/interaction/focus/focus-selection.html`
- `external/wpt/html/interaction/focus/setSequentialFocusStartingPoint.tentative.html`
- `external/wpt/html/interaction/focus/focus-after-attach-shadow-crash.html`
- `external/wpt/html/interaction/focus/tabindex-focus-flag.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-iframe.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-moveBefore.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-removal-variants.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-cancelled-by-focus-update.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-basic.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-timing.tentative.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-in-not-fully-active-document.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/supported-elements.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/not-on-first-task.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-on-stable-document.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first-reconnected.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/skip-another-top-level-browsing-context.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first-when-later-but-before.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/no-cross-origin-autofocus.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/same-origin-autofocus.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-top.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-empty.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/skip-non-focusable.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/spin-by-blocking-style-sheet.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-area.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/no-sandboxed-automatic-features.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-nonexistent.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-dialog.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/no-autofocus-on-changing-input-type.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/queue-non-focusable.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/focusable-area-in-top-document.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-removed-target.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/skip-not-fully-active.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first-when-later.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-not-processed-when-top-document-has-focused-element.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-valid.html`
- `external/wpt/html/interaction/focus/processing-model/focusVisible.html`
- `external/wpt/html/interaction/focus/processing-model/focus-already-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/blur-non-focusable.html`
- `external/wpt/html/interaction/focus/processing-model/focus-delegatesFocus-already-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/scrollTo-origin-after-focus.html`
- `external/wpt/html/interaction/focus/processing-model/preventScroll.html`
- `external/wpt/html/interaction/focus/processing-model/textarea-scroll-selection.html`
- `external/wpt/html/interaction/focus/processing-model/focus-delegatesFocus-scroller-already-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/focusVisible-already-focused.html`
- `external/wpt/html/interaction/focus/processing-model/focus-fixup-rule-disabled.tentative.html`
- `external/wpt/html/interaction/focus/processing-model/legend.html`
- `external/wpt/html/interaction/focus/processing-model/focus-after-preventScroll-focus-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/focus-delegatesFocus-descendant-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/legend-focusable.html`
- `external/wpt/html/interaction/focus/processing-model/preventScroll-nested-scroll-elements.html`
- `external/wpt/html/interaction/focus/processing-model/preventScroll-textarea.html`
- `external/wpt/html/interaction/focus/processing-model/focus-fixup-rule-one-no-dialogs.html`
- `external/wpt/html/interaction/focus/processing-model/focus-not-focusable-no-scroll.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-positive.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter-frame.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-zero.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-negative.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-default-value.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-order.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter.html`
- `external/wpt/html/interaction/focus/document-level-focus-apis/document-level-apis.html`
- `external/wpt/css/css-display/reading-flow/reading-order-valid.html`
- `external/wpt/css/css-display/reading-flow/reading-order-computed.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-valid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-grid-lanes-computed.tentative.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-computed.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-invalid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-grid-lanes-valid.tentative.html`
- `external/wpt/css/css-display/reading-flow/reading-order-invalid.html`
- `external/wpt/shadow-dom/focus-navigation/menu/tentative/focus-menu-elements.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-scroller-layout-update.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-navigation-scroller-tabindex.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-navigation-scroller-interactive-child.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-navigation-scroller-delegatesFocus.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-visual-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-013.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-021.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-002.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column-fill-reverse-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-overlapping-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-columns.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-016.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-across-scopes.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-row-vertical-rl-rtl.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-002.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-fixed-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-001.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-visual-wrapped-fragmentation.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-fixed-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-owning-seed-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-display-contents.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-fixed-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-004.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-018.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-010.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-003.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-auto-flow-reading-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-003.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-row-vertical-rl-rtl.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-007.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-020.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-006.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dense-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-006.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-absolute-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-focusable-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-fragmented-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-negative-margin-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-011.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-fragmented-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-010.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-absolute-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-007.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-absolute-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-011.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-008.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-019.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-004.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-008.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-017.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-014.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/source-order-valid.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-visual-fragmentation.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-column-vertical-rl-rtl.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-position-absolute.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-012.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-popover.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-focusable-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-full-width-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dense-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-columns-fragmentation.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-015.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-nested-grids.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-column-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-on-shadow-host.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-column-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-descendants-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-absolute-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/source-order-invalid.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-full-width-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-row-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/simplified-layout.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-position-fixed.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-overlapping-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/normal.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-009.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row-fill-reverse-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-flow.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-rows.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-001.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-negative-margin-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-pseudo-elements.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-005.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-iframe.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-reading-order-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-owning-seed-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-fixed-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-slots.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/carousel-grid-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/focus-unassignable-slot.html`
- `external/wpt/shadow-dom/focus-navigation/delegatesFocus-highlight-sibling.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slots-in-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-fallback.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-radio-group-shadow-roots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-shadow-in-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-reverse-unassignable-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-fallback-default-tabindex.html`
- `external/wpt/shadow-dom/focus-navigation/focus-with-negative-index.html`
- `external/wpt/shadow-dom/focus-navigation/focus-negative-tabindex-at-end-of-shadow-tree.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-web-component-radio.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-shadow-in-fallback.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested-delegatesFocus.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested-2levels.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-with-delegatesFocus.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested-fallback.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation.html`
- `external/wpt/shadow-dom/focus-navigation/focus-nested-unassignable-slots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested.html`
- `external/wpt/shadow-dom/focus-navigation/focus-reverse-unassigned-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-nested-slots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-with-tabindex.html`
- `accessibility/listbox-enabled-states.html`
- `accessibility/focusable-div.html`
- `accessibility/other-aria-attribute-change-sends-notification.html`
- `accessibility/aria-readonly.html`
- `accessibility/native-select-activedescendant.html`
- `accessibility/list-with-selection.html`
- `accessibility/parent-is-included-in-tree.html`
- `accessibility/table-with-rules.html`
- `accessibility/aria-list-and-listitem.html`
- `accessibility/removed-anonymous-block-child-causes-crash.html`
- `accessibility/aria-fallback-roles.html`
- `accessibility/display-inline-block-crash.html`
- `accessibility/form-role-updated-after-label-change.html`
- `accessibility/image-map-usemap-changed-001.html`
- `accessibility/aria-owns-sends-notification.html`
- `accessibility/table-detection.html`
- `accessibility/aria-setsize-posinset.html`
- `accessibility/aria-checkbox-checked.html`
- `accessibility/scroll-to-make-visible-div-overflow.html`
- `accessibility/aria-hidden-updates-alldescendants.html`
- `accessibility/input-type-range-value-change-event.html`
- `accessibility/table-headers.html`
- `accessibility/move-before-list-marker-crash.html`
- `accessibility/aria-multiselect-state.html`
- `accessibility/aria-hidden-children-not-in-text-from-content.html`
- `accessibility/meter-value.html`
- `accessibility/menu-list-sends-change-notification.html`
- `accessibility/name-calc-ariaLabelledByElements.html`
- `accessibility/input-date-time-default-action.html`
- `accessibility/font-changed.html`
- `accessibility/inline-text-bounds-for-range.html`
- `accessibility/set-selection-child-offset.html`
- `accessibility/disabled-controls.html`
- `accessibility/aria-hidden-hides-all-elements.html`
- `accessibility/selection-change-notification-input.html`
- `accessibility/role-hidden-element.html`
- `accessibility/duplicate-child-nodes.html`
- `accessibility/role-attribute.html`
- `accessibility/inline-text-word-boundary-causes-crash.html`
- `accessibility/image-map-name-changed-crash.html`
- `accessibility/image-map-usemap-removed-crash.html`
- `accessibility/contenteditable-caret-position.html`
- `accessibility/aria-activedescendant.html`
- `accessibility/show-context-menu.html`
- `accessibility/input-aria-required.html`
- `accessibility/aria-treeitem-checkable.html`
- `accessibility/aria-controls.html`
- `accessibility/label-element-press.html`
- `accessibility/no-crash-modifying-dom-in-notification-callback.html`
- `accessibility/table-notbody.html`
- `accessibility/font-size-with-zoom-enabled.html`
- `accessibility/inline-text-bidi-bounds-for-range.html`
- `accessibility/image-map-inserted-or-removed-004.html`
- `accessibility/selection-follows-focus.html`
- `accessibility/aria-checkbox-sends-notification.html`
- `accessibility/ellipsis-text.html`
- `accessibility/aria-owns-deferred-restore-cycle-check.html`
- `accessibility/readonly.html`
- `accessibility/name-calc-aria-hidden.html`
- `accessibility/textarea-caret-position.html`
- `accessibility/color-changed.html`
- `accessibility/element-internals-aria-activedescendant.html`
- `accessibility/adopt-node-causes-crash.html`
- `accessibility/multiple-text-nodes.html`
- `accessibility/selection-change-notification-statictext.html`
- `accessibility/table-nofirstbody.html`
- `accessibility/name-calc-aria-owns.html`
- `accessibility/contenteditable-notifications.html`
- `accessibility/element-role-mapping-focusable.html`
- `accessibility/img-fallsback-to-title.html`
- `accessibility/menu-item-crash.html`
- `accessibility/text-change-notification.html`
- `accessibility/table-with-hidden-head-section.html`
- `accessibility/table-with-aria-role.html`
- `accessibility/image-map-title-causes-crash.html`
- `accessibility/interest-for.html`
- `accessibility/button-title-uses-inner-img-alt.html`
- `accessibility/crash-on-accessing-properties-at-initial-state.html`
- `accessibility/disabled-controls-not-focusable.html`
- `accessibility/scroll-to-make-visible-nested-2.html`
- `accessibility/inline-text-box-next-on-line.html`
- `accessibility/css-generated-content.html`
- `accessibility/editable-anonymous-block.html`
- `accessibility/table-caption.html`
- `accessibility/img-alt-tag-only-whitespace.html`
- `accessibility/block-in-inline.html`
- `accessibility/presentational-leaf.html`
- `accessibility/clickable-with-handler-on-window.html`
- `accessibility/selection-dom-events.html`
- `accessibility/scroll-to-global-point-nested.html`
- `accessibility/appearance-affects-role.html`
- `accessibility/div-within-anchors-causes-crash.html`
- `accessibility/image-map1.html`
- `accessibility/aria-modal.html`
- `accessibility/image-map2.html`
- `accessibility/details-summary-crash.html`
- `accessibility/aria-owns-dynamic-changes.html`
- `accessibility/element-role-mapping-normal.html`
- `accessibility/aria-owns-dynamic-changes-2.html`
- `accessibility/language-attribute-and-meta-tag.html`
- `accessibility/not-ignore-landmark-roles.html`
- `accessibility/name-calc-recursive.html`
- `accessibility/accessibility-beforematch-marker-crash.html`
- `accessibility/press-works-on-text-fields.html`
- `accessibility/native-slider-synthesized-events-on-action.html`
- `accessibility/description-calc-summary.html`
- `accessibility/contenteditable-hidden-div.html`
- `accessibility/aria-owns-ignores-leafs.html`
- `accessibility/scroll-to-make-visible-nested.html`
- `accessibility/css-first-letter-children.html`
- `accessibility/reparent-crash.html`
- `accessibility/is-ignored-change-sends-notification.html`
- `accessibility/document-element-display-none-crash.html`
- `accessibility/name-calc-native-markup-input-buttons.html`
- `accessibility/description-calc-table-caption.html`
- `accessibility/computed-name.html`
- `accessibility/background-image-loaded-events.html`
- `accessibility/label-for-control-hittest.html`
- `accessibility/aria-owns-presentational-node-edge-cases.html`
- `accessibility/children-changed-in-canvas.html`
- `accessibility/input-type-password-value-and-selection.html`
- `accessibility/listitem-presentation-inherited.html`
- `accessibility/anonymous-render-block-in-continuation-causes-crash.html`
- `accessibility/aria1.1-combo-box-with-delay.html`
- `accessibility/image-map-bounds.html`
- `accessibility/legend.html`
- `accessibility/idref-newlines.html`
- `accessibility/table-dynamic-properties.html`
- `accessibility/name-calc-inputs.html`
- `accessibility/name-calc-visibility.html`
- `accessibility/crashing-a-tag-in-map.html`
- `accessibility/clickable-with-handler-on-body.html`
- `accessibility/selection-states.html`
- `accessibility/table-with-presentation-role.html`
- `accessibility/input-file-causes-crash.html`
- `accessibility/nochildren-elements.html`
- `accessibility/table-cells.html`
- `accessibility/insert-adjacent-html-causes-crash.xhtml`
- `accessibility/canvas-description-and-role.html`
- `accessibility/set-selection-images.html`
- `accessibility/spinbutton-value.html`
- `accessibility/content-visibility-auto-grid-nested-size-container.html`
- `accessibility/image-map-identifier-changed-001.html`
- `accessibility/menu-list-open.html`
- `accessibility/crash-adopt-node-from-new-document.html`
- `accessibility/aria-owns-hidden-owner.html`
- `accessibility/aria-owns-focus-inside-aria-hidden.html`
- `accessibility/display-contents.html`
- `accessibility/corresponding-control-deleted-crash.html`
- `accessibility/color-well.html`
- `accessibility/bounds-calc.html`
- `accessibility/contenteditable-table-check-causes-crash.html`
- `accessibility/continuation4.html`
- `accessibility/image-inside-link.html`
- `accessibility/aria-presentational-role.html`
- `accessibility/canvas-fallback-content-2.html`
- `accessibility/selection-affinity.html`
- `accessibility/aria-describedby-on-input.html`
- `accessibility/aria-combo-box.html`
- `accessibility/media-controls.html`
- `accessibility/aria-hidden-with-elements.html`
- `accessibility/press-works-on-control-types-pointer-events.html`
- `accessibility/change-to-whitespace.html`
- `accessibility/button-press-action.html`
- `accessibility/aria-labelledby-overrides-label.html`
- `accessibility/title-ui-element-correctness.html`
- `accessibility/content-changed-notification-causes-crash.html`
- `accessibility/name-calc-control-in-label.html`
- `accessibility/description-calc-inputs.html`
- `accessibility/svg-image.html`
- `accessibility/aria-labelledby-overrides-aria-label.html`
- `accessibility/text-changes-with-relations.html`
- `accessibility/aria-scrollbar-role.html`
- `accessibility/text-CSS-generated-content-default-action.html`
- `accessibility/nested-layout-crash.html`
- `accessibility/ariaControlsElements.html`
- `accessibility/table-cell-for-column-and-row-crash.html`
- `accessibility/ariaControlsElements-elementInternals-with-tabs.html`
- `accessibility/br-element-has-correct-title.html`
- `accessibility/canvas-accessibilitynodeobject.html`
- `accessibility/table-row-role-crash.html`
- `accessibility/aria-option-role.html`
- `accessibility/show-context-menu-crash.html`
- `accessibility/aria-labelledby-elements-reflection.html`
- `accessibility/table-row-with-aria-role.html`
- `accessibility/image-map-with-indirect-area-crash.html`
- `accessibility/focusable-span.html`
- `accessibility/aria-hidden.html`
- `accessibility/table-cells-with-colspan.html`
- `accessibility/name-calc-native-markup-buttons.html`
- `accessibility/table-modification-crash.html`
- `accessibility/input-type-range-value-change.html`
- `accessibility/name-calc-button-inside-option.html`
- `accessibility/accessibility-object-detached.html`
- `accessibility/display-table-cell-causes-crash.html`
- `accessibility/presentational-elements-with-focus.html`
- `accessibility/name-calc-svg.html`
- `accessibility/draw-element-image-figure.html`
- `accessibility/description-calc-native-markup-input-buttons.html`
- `accessibility/slider-crash.html`
- `accessibility/aria-label.html`
- `accessibility/platform-name.html`
- `accessibility/first-letter-text-transform.html`
- `accessibility/aria-slider-value.html`
- `accessibility/option-removed-from-shadow-dom-crash.html`
- `accessibility/scroll-to-make-visible-with-subfocus.html`
- `accessibility/updating-attribute-in-table-causes-crash.html`
- `accessibility/dimensions-include-descendants.html`
- `accessibility/image-map-update-parent-crash.html`
- `accessibility/draw-element-with-drawable-and-non-drawable.html`
- `accessibility/selection-change-notification-aria-textbox.html`
- `accessibility/insert-selected-option-into-select-causes-crash.html`
- `accessibility/inline-continuations.html`
- `accessibility/main-element.html`
- `accessibility/scroll-window-sends-notification.html`
- `accessibility/name-calc-summary.html`
- `accessibility/radio-button-title-label.html`
- `accessibility/aria-owns-grid.html`
- `accessibility/name-calc-presentational.html`
- `accessibility/anchor-linked-anonymous-block-crash.html`
- `accessibility/selection-change-notification-textarea.html`
- `accessibility/aria-combo-box-with-delay.html`
- `accessibility/listbox-focus.html`
- `accessibility/in-page-link-target.html`
- `accessibility/set-selection-whitespace.html`
- `accessibility/inline-text-change-style.html`
- `accessibility/aria-roles.html`
- `accessibility/svg-g-not-ignored.html`
- `accessibility/element-internals-role.html`
- `accessibility/crash-with-noelement-selectbox.html`
- `accessibility/heading-level.html`
- `accessibility/contenteditable-selection-with-ignored-nodes.html`
- `accessibility/aria-labelledby-stay-within.html`
- `accessibility/selection-change-notification-on-selection-removed.html`
- `accessibility/element-internals-aria.html`
- `accessibility/svg-is-part-of-same-line.html`
- `accessibility/press-works-on-control-types.html`
- `accessibility/aria-owns-deferred-parent-restoration.html`
- `accessibility/name-calc-aria-labelledby.html`
- `accessibility/canvas-fallback-content-labels.html`
- `accessibility/image-link.html`
- `accessibility/get-selection-images.html`
- `accessibility/table-with-aria-hidden-ancestor-toggle.html`
- `accessibility/ariaControlsElements-with-tabs.html`
- `accessibility/scroll-to-make-visible-main-window.html`
- `accessibility/clickable.html`
- `accessibility/removed-continuation-element-causes-crash.html`
- `accessibility/aria-owns-radio-button-group-removal.html`
- `accessibility/click-event.html`
- `accessibility/image-map-aria-owns-001.html`
- `accessibility/table-detection-display-flex.html`
- `accessibility/inline-text-changes.html`
- `accessibility/input-type-text-value-change-event.html`
- `accessibility/aria-owns-modal-dialog-image-map.html`
- `accessibility/name-calc-group-inside-treeitem.html`
- `accessibility/aria-slider-increment-decrement.html`
- `accessibility/role-change.html`
- `accessibility/createAttributeNS06-crash.html`
- `accessibility/inline-text-textarea.html`
- `accessibility/scroll-to-global-point-main-window.html`
- `accessibility/aria-flowto.html`
- `accessibility/canvas-fallback-content.html`
- `accessibility/animation-policy-background-image.html`
- `accessibility/scroll-window-horiz-sends-notification.html`
- `accessibility/hidden-document-lang-change-on-removed-form-crash.html`
- `accessibility/aria-owns-modal-dialog-pruning.html`
- `accessibility/secure-textfield-title-ui.html`
- `accessibility/aria-used-on-image-maps.html`
- `accessibility/table-remove-cell-crash.html`
- `accessibility/image-loaded-events.html`
- `accessibility/svg-g-ignored.html`
- `accessibility/long-text.html`
- `accessibility/option-aria-checked.html`
- `accessibility/hang-in-isignored.html`
- `accessibility/image-map-aria-owns-002.html`
- `accessibility/selection-change-notification-contenteditable.html`
- `accessibility/dl-role.html`
- `accessibility/select-option-click.html`
- `accessibility/name-calc-aria-label.html`
- `accessibility/aria-owns-parentless-ancestor-cycle.html`
- `accessibility/language-in-canvas.html`
- `accessibility/img-aria-button-alt-tag.html`
- `accessibility/link-inside-button-accessible-text.html`
- `accessibility/menu-list-popup-reuses-objects.html`
- `accessibility/aria-meter-value.html`
- `accessibility/textbox-role-on-contenteditable-crash.html`
- `accessibility/clickable-with-handler-on-document-element.html`
- `accessibility/aria-grid-readonly-propagation.html`
- `accessibility/image-map-inserted-or-removed-003.html`
- `accessibility/menu-list-selection-changed.html`
- `accessibility/table-with-grid-roles.html`
- `accessibility/img-srcset-2x.html`
- `accessibility/non-native-image-crash.html`
- `accessibility/css-styles.html`
- `accessibility/aria-labelledby-on-input.html`
- `accessibility/table-one-cell.html`
- `accessibility/input-type-range-aria-value.html`
- `accessibility/svg-table-role-change-detach-crash.html`
- `accessibility/aria-owns-crash.html`
- `accessibility/inline-text-bounds-for-range-br.html`
- `accessibility/disabled-not-selectable.html`
- `accessibility/image-map-usemap-changed-002.html`
- `accessibility/aria-activedescendant-events.html`
- `accessibility/contenteditable-selection.html`
- `accessibility/chromium-only-roles.html`
- `accessibility/draw-focus-if-needed.html`
- `accessibility/image-map-usemap-removed-successive-images.html`
- `accessibility/img-srcset-1x.html`
- `accessibility/shadow-dom-detached-crash.html`
- `accessibility/accessibility-hit-test-crash.html`
- `accessibility/scroll-marker-pseudo-element-reparent-crash.html`
- `accessibility/sparse-attributes.html`
- `accessibility/animation-policy.html`
- `accessibility/named-section-or-region.html`
- `accessibility/dirty-descendants-ignored-ancestor-gap-crash.html`
- `accessibility/editable-root.html`
- `accessibility/continuation2.html`
- `accessibility/multiselect-list-reports-active-option.html`
- `accessibility/continuation.html`
- `accessibility/table-with-empty-thead-causes-crash.html`
- `accessibility/input-type-text-selection.html`
- `accessibility/description-calc-aria-describedby.html`
- `accessibility/accname-recursive-combobox.html`
- `accessibility/image-map-identifier-changed-002.html`
- `accessibility/calling-accessibility-methods-with-pending-layout-causes-crash.html`
- `accessibility/aria-controls-with-tabs.html`
- `accessibility/image-map-inserted-or-removed-002.html`
- `accessibility/aria-labelledby-overrides-aria-labeledby.html`
- `accessibility/parent-element-of-detached-object-crash.html`
- `accessibility/aria-tables.html`
- `accessibility/spelling-markers.html`
- `accessibility/img-map-text-change-crash.html`
- `accessibility/aria-relations-should-ignore-hidden-targets.html`
- `accessibility/image-map-inserted-or-removed-001.html`
- `accessibility/computed-role.html`
- `accessibility/aria-role-menu-with-shadow-root-parent-crashes.html`
- `accessibility/crash-determining-aria-role-when-label-present.html`
- `accessibility/reach-and-scroll-overflow-div-without-mouse.html`
- `accessibility/clickable-with-handler-on-document.html`
- `accessibility/add-to-menu-list-crashes.html`
- `accessibility/adjacent-continuations-cause-assertion-failure.html`
- `accessibility/table-column-track-merging.html`
- `accessibility/name-calc-img.html`
- `accessibility/is-richly-editable.html`
- `accessibility/accname-empty-textbox-with-placeholder.html`
- `accessibility/aria-owns-finalizing-tree-dirty-relation-cache.html`
- `accessibility/language-meta-tag-dynamically-changing.html`
- `accessibility/aria-orientation.html`
- `accessibility/textarea-selection.html`
- `accessibility/slider-keydown-crash.html`
- `accessibility/aria-toggle-button-with-title.html`
- `accessibility/aria1.1-combo-box.html`
- `accessibility/aria-row-name.html`
- `accessibility/table-cell-spans.html`
- `accessibility/whitespace-in-name-calc.html`
- `accessibility/computed-text-with-height-0.html`
- `accessibility/table-header-column-row.html`
- `accessibility/table-with-th-role-gridcell-crash.html`
- `accessibility/set-selection-link.html`
- `accessibility/aria-disabled.html`
- `accessibility/name-calc-figure.html`
- `accessibility/description-calc-ariaDescribedByElements.html`
- `accessibility/default-language.html`
- `accessibility/aria-owns.html`
- `accessibility/presentation-owned-elements.html`
- `accessibility/aria-hidden-update.html`
- `accessibility/non-data-table-cell-title-ui-element.html`
- `accessibility/svg-path-crash.html`
- `accessibility/table-destroyed-crash.html`
- `accessibility/input-type-text-caret-position.html`
- `accessibility/animated-image-loaded-events.html`
- `accessibility/input-mixed.html`
- `accessibility/link-inside-label.html`
- `accessibility/container-node-delete-causes-crash.html`
- `accessibility/aria-none-role.html`
- `accessibility/ariaActiveDescendantElement.html`
- `accessibility/aria-checkbox-checked-mixed.html`
- `accessibility/inline-text-input.html`
- `accessibility/image-loaded-crash.html`
- `accessibility/noscript-name-contribution.html`
- `accessibility/display-none-change.html`
- `accessibility/first-letter-text-transform-causes-crash.html`
- `accessibility/svg-bounds.html`
- `accessibility/aria-tab-roles.html`
- `accessibility/image-link-inline-cont.html`
- `accessibility/input-image-alt.html`

</details>

### Security review: Passed

- Renderer-only, no new IPC or Mojo, nothing across origins: keys in a nested document stay in it, and `Tab` always leaves the toolbar.
- No parsing of untrusted input in C++ beyond comparing attribute values with `EqualIgnoringAsciiCase`; no index arithmetic on raw buffers (`HeapVector` indexes are bounds-checked by `kNotFound` and size tests).
- GC objects are held in `Member<>` (`last_used_item_`, `last_used_place_`, `last_focused_in_target_`), traced, and checked for connection and document before use.
- `Focus()` and `scrollIntoViewWithOptions()` run script (focus events); the code rechecks `isConnected()` and the document afterwards and relies on conservative stack scanning for locals.
- Disabled propagation runs under `EventDispatchForbiddenScope`, as the fieldset code does; the disabled count is kept balanced across attribute changes and `DidMoveToNewDocument`.
- No script runs during style or layout: the keys read computed style at key press time only.

Ran 2026-12-27 01:05 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Not passed**: 169/200 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 10 tests ran as expected, 1 didn't: New failures: wpt_internal/toolbar-element/more-menu.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/toolbar-element`.

Ran 2026-12-26 14:00 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

12 tests: 10 passed, 2 failed.

### Didn't pass or didn't run

- `toolbar-element/tests/more-menu.html`: **failed** (5/36 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>(31 failures left out)</pre>

  </details>
- `wpt_internal/toolbar-element/more-menu.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  (left out: 31 failures of the overflow=&quot;menu&quot; gap)</pre>

  </details>

<details markdown="1"><summary>10 passed</summary>

- `toolbar-element/tests/accessibility.html` (11/11 subtests)
- `toolbar-element/tests/current-item.html` (8/8 subtests)
- `toolbar-element/tests/disabled.html` (12/12 subtests)
- `toolbar-element/tests/element.html` (9/9 subtests)
- `toolbar-element/tests/fields.html` (14/14 subtests)
- `toolbar-element/tests/items.html` (19/19 subtests)
- `toolbar-element/tests/keyboard.html` (25/25 subtests)
- `toolbar-element/tests/more-fields.html` (18/18 subtests)
- `toolbar-element/tests/orientation.html` (22/22 subtests)
- `toolbar-element/tests/target.html` (26/26 subtests)

</details>

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Passed**: 807 tests ran as expected, 3 didn't: 1 of them also fails with every proposal feature off, and native-picker-size, which was in the same build, causes the other two.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-26 10:30 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

3 tests: 3 known failures.

### Didn't pass or didn't run

- `external/wpt/html/interaction/focus/sequential-focus-navigation-starting-point.tentative.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `accessibility/native-select-activedescendant.html`: **known failure** (FAIL). Caused by the native-picker-size patch, which was in the same build, not by this one.
- `accessibility/role-attribute.html`: **known failure** (FAIL). Caused by the native-picker-size patch, which was in the same build, not by this one.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- Renderer-only, no new IPC or Mojo, nothing across origins: keys in a nested document stay in it, and `Tab` always leaves the toolbar.
- No parsing of untrusted input in C++ beyond comparing attribute values with `EqualIgnoringAsciiCase`; no index arithmetic on raw buffers (`HeapVector` indexes are bounds-checked by `kNotFound` and size tests).
- GC objects are held in `Member<>` (`last_used_item_`, `last_used_place_`, `last_focused_in_target_`), traced, and checked for connection and document before use.
- `Focus()` and `scrollIntoViewWithOptions()` run script (focus events); the code rechecks `isConnected()` and the document afterwards and relies on conservative stack scanning for locals.
- Disabled propagation runs under `EventDispatchForbiddenScope`, as the fieldset code does; the disabled count is kept balanced across attribute changes and `DidMoveToNewDocument`.
- No script runs during style or layout: the keys read computed style at key press time only.

Config: [confirmed flaky tests](https://github.com/arronei/project-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
