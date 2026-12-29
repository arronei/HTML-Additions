# More built-in commands patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-26 rebuilt this patch on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

185/186 proposal tests; web_tests: 9 tests ran as expected, 2 didn't: New failures: wpt_internal/builtin-commands/pickers.html, wpt_internal/builtin-commands/print.html

Ran 2026-12-26 20:33 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

23 tests: 17 passed, 3 skipped, 3 failed.

#### Didn't pass or didn't run

- `builtin-commands/tests/print.html`: **failed** (9/10 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  print on a cross-origin iframe prints the frame&#39;s document
  assert_equals: print on an iframe prints its document whatever its origin, as the browser&#39;s own &quot;print frame&quot; command does (#print; #security-privacy, &quot;Does it reach outside the frame?&quot;) expected 1 but got 0</pre>

  </details>
- `wpt_internal/builtin-commands/pickers.html`: **failed** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Timed out.
- `wpt_internal/builtin-commands/print.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] print with no commandfor attribute prints the page
    assert_equals: print with no commandfor attribute prints the button&#39;s document once (#no-target, #print) expected 1 but got 0
  [FAIL] print with a commandfor attribute that names nothing does nothing
    assert_equals: positive control: print with no commandfor attribute prints (#no-target) expected 1 but got 0
  [FAIL] print on an element prints the button&#39;s whole document
    assert_equals: print on an element that isn&#39;t an iframe runs the printing steps for the button&#39;s document once, which fire beforeprint at its window (#print) expected 1 but got 0
  [FAIL] print on the html element prints the page
    assert_equals: print on the html element prints the button&#39;s document (#print, #example-print) expected 1 but got 0
  [FAIL] print on an iframe prints the frame&#39;s document, not the page
    assert_equals: print on an iframe runs the printing steps for its content navigable&#39;s active document, which fire beforeprint at the frame&#39;s window (#print) expected 1 but got 0
  [FAIL] print on a cross-origin iframe prints the frame&#39;s document
    assert_equals: print on an iframe prints its document whatever its origin, as the browser&#39;s own &quot;print frame&quot; command does (#print; #security-privacy, &quot;Does it reach outside the frame?&quot;) expected 1 but got 0
  [FAIL] print on an iframe sandboxed without allow-modals prints nothing
    assert_equals: positive control: print on a sandboxed iframe with allow-modals prints it (#print) expected 1 but got 0</pre>

  </details>
- `builtin-commands/tests/fullscreen.html`: **skipped**. Couldn't run in Chrome here: every subtest's precondition failed.
  <details><summary>Log excerpt</summary>

  <pre>PRECONDITION_FAILED  A click from script, without user activation, doesn&#39;t enter fullscreen
  This browser refuses fullscreen requests here.
  PRECONDITION_FAILED  request-fullscreen from a click in script requests fullscreen, which fails with fullscreenerror
  This browser refuses fullscreen requests here.
  PRECONDITION_FAILED  A request-fullscreen that fails reports no unhandled rejection
  This browser refuses fullscreen requests here.
  PRECONDITION_FAILED  exit-fullscreen does nothing when the target isn&#39;t fullscreen
  This browser refuses fullscreen requests here.
  PRECONDITION_FAILED  Canceling the command event doesn&#39;t request fullscreen
  This browser refuses fullscreen requests here.
  PRECONDITION_FAILED  exit-fullscreen and fullscreen leave fullscreen when an element inside the target is fullscreen
  This browser refuses fullscreen requests here.
  PRECONDITION_FAILED  fullscreen enters and leaves fullscreen
  This browser refuses fullscreen requests here.
  PRECONDITION_FAILED  request-fullscreen and exit-fullscreen
  This browser refuses fullscreen requests here.
  PRECONDITION_FAILED  exit-fullscreen does nothing on a target inside the fullscreen element, and leaves fullscreen on a target around it
  This browser refuses fullscreen requests here.
  PRECONDITION_FAILED  fullscreen requests fullscreen for its target while another element is fullscreen, and exits only one level
  This browser refuses fullscreen requests here.
  PRECONDITION_FAILED  exit-fullscreen and fullscreen exit fullscreen without user activation
  This browser refuses fullscreen requests here.
  PRECONDITION_FAILED  request-fullscreen does nothing when its target is already fullscreen
  This browser refuses fullscreen requests here.
  PRECONDITION_FAILED  fullscreen on the html element shows the whole page fullscreen
  This browser refuses fullscreen requests here.
  PRECONDITION_FAILED  request-fullscreen fails where the fullscreen permissions policy doesn&#39;t allow it
  This browser refuses fullscreen requests here.
  PRECONDITION_FAILED  exit-fullscreen on a target under a fullscreen element inside it leaves only the top one
  This browser refuses fullscreen requests here.
  PRECONDITION_FAILED  fullscreen in a frame enters and exits fullscreen for the frame&#39;s document
  This browser refuses fullscreen requests here.
  PRECONDITION_FAILED  request-fullscreen on a target with a fullscreen element inside it requests fullscreen for the target itself
  This browser refuses fullscreen requests here.
  PRECONDITION_FAILED  request-fullscreen from a click in script still requests fullscreen when only an element inside its target is fullscreen
  This browser refuses fullscreen requests here.
  PRECONDITION_FAILED  fullscreen on a fullscreen target with a fullscreen element inside it brings the target back, and a second use leaves fullscreen
  This browser refuses fullscreen requests here.
  PRECONDITION_FAILED  exit-fullscreen and fullscreen leave fullscreen when the fullscreen element is in a shadow tree inside the target
  This browser refuses fullscreen requests here.
  PRECONDITION_FAILED  exit-fullscreen does nothing on a target beside the fullscreen element
  This browser refuses fullscreen requests here.</pre>

  </details>
- `wpt_internal/builtin-commands/manual/share-print-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/builtin-commands/manual/accessibility-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>17 passed</summary>

- `builtin-commands/tests/copy.https.html` (34/34 subtests)
- `builtin-commands/tests/details.html` (14/14 subtests)
- `builtin-commands/tests/events.html` (35/35 subtests)
- `builtin-commands/tests/idl.html` (22/22 subtests)
- `builtin-commands/tests/media.html` (9/9 subtests)
- `builtin-commands/tests/pickers.html` (16/16 subtests)
- `builtin-commands/tests/share.optional.https.html` (14/14 subtests)
- `builtin-commands/tests/steps.html` (32/32 subtests)
- `wpt_internal/builtin-commands/events.html`
- `wpt_internal/builtin-commands/details.html`
- `wpt_internal/builtin-commands/steps.html`
- `wpt_internal/builtin-commands/share.optional.https.html`
- `wpt_internal/builtin-commands/fullscreen.html`
- `wpt_internal/builtin-commands/media.html`
- `wpt_internal/builtin-commands/copy.https.html`
- `wpt_internal/builtin-commands/edge-cases.https.html`
- `wpt_internal/builtin-commands/idl.html`

</details>

### Memory safety: Not passed

62 tests ran as expected, 4 didn't: 2 of them also fail without the feature. New failures: wpt_internal/builtin-commands/pickers.html, wpt_internal/builtin-commands/print.html

Ran 2026-12-26 20:33 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

68 tests: 60 passed, 2 skipped, 2 expected failures, 2 known failures, 2 failed.

#### Didn't pass or didn't run

- `wpt_internal/builtin-commands/pickers.html`: **failed** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Timed out.
- `wpt_internal/builtin-commands/print.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] print with no commandfor attribute prints the page
    assert_equals: print with no commandfor attribute prints the button&#39;s document once (#no-target, #print) expected 1 but got 0
  [FAIL] print with a commandfor attribute that names nothing does nothing
    assert_equals: positive control: print with no commandfor attribute prints (#no-target) expected 1 but got 0
  [FAIL] print on an element prints the button&#39;s whole document
    assert_equals: print on an element that isn&#39;t an iframe runs the printing steps for the button&#39;s document once, which fire beforeprint at its window (#print) expected 1 but got 0
  [FAIL] print on the html element prints the page
    assert_equals: print on the html element prints the button&#39;s document (#print, #example-print) expected 1 but got 0
  [FAIL] print on an iframe prints the frame&#39;s document, not the page
    assert_equals: print on an iframe runs the printing steps for its content navigable&#39;s active document, which fire beforeprint at the frame&#39;s window (#print) expected 1 but got 0
  [FAIL] print on a cross-origin iframe prints the frame&#39;s document
    assert_equals: print on an iframe prints its document whatever its origin, as the browser&#39;s own &quot;print frame&quot; command does (#print; #security-privacy, &quot;Does it reach outside the frame?&quot;) expected 1 but got 0
  [FAIL] print on an iframe sandboxed without allow-modals prints nothing
    assert_equals: positive control: print on a sandboxed iframe with allow-modals prints it (#print) expected 1 but got 0</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/fullscreen-behavior.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] invoking div with toggle-fullscreen action makes div fullscreen
    assert_true: expected true got false
  [FAIL] invoking fullscreen div with toggle-fullscreen action exits fullscreen
    assert_false: expected false got true
  [FAIL] invoking fullscreen div with toggle-fullscreen (case-insensitive) action exits fullscreen
    assert_false: expected false got true
  [FAIL] invoking div with request-fullscreen action makes div fullscreen
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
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
    assert_greater_than: Scroll position should increase expected a number greater than 0 but got 0</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] invoking audio with toggle-muted action mutes it
    assert_true: expected true got false
  [FAIL] invoking muted audio with toggle-muted action unmutes it
    assert_false: expected false got true
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-video-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL TIMEOUT.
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
  [FAIL] invoking video with toggle-muted action mutes it
    assert_true: expected true got false
  [FAIL] invoking muted video with toggle-muted action unmutes it</pre>

  </details>
- `wpt_internal/builtin-commands/manual/accessibility-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/builtin-commands/manual/share-print-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>60 passed</summary>

- `wpt_internal/builtin-commands/events.html`
- `wpt_internal/builtin-commands/fullscreen.html`
- `wpt_internal/builtin-commands/share.optional.https.html`
- `wpt_internal/builtin-commands/steps.html`
- `wpt_internal/builtin-commands/details.html`
- `wpt_internal/builtin-commands/edge-cases.https.html`
- `wpt_internal/builtin-commands/idl.html`
- `wpt_internal/builtin-commands/copy.https.html`
- `wpt_internal/builtin-commands/media.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source-commandfor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-cq-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-details-element-fragment.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-add-summary.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggleEvent.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-ax-slot-recalc-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/closed-details-layout-apis.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/modified-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-keyboard-activation.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute-dynamic-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-window-find-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-top-layer-elements-in-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-summary-change-after-rendering.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-name-exclusivity-fragment-insertion.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-content-user-modify.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-findstring-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-close-target-non-dialog-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/toggleevent-source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch-content-attribute.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/commandfor-shadow-host.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-dispatch-shadow.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/generic-eventtarget-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-behavior.html`

</details>

### Regressions: Passed

53 tests ran as expected, 2 didn't: 2 of them also fail without the feature.

Ran 2026-12-26 20:33 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

55 tests: 51 passed, 2 expected failures, 2 known failures.

#### Didn't pass or didn't run

- `external/wpt/html/semantics/the-button-element/command-and-commandfor/fullscreen-behavior.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] invoking div with toggle-fullscreen action makes div fullscreen
    assert_true: expected true got false
  [FAIL] invoking fullscreen div with toggle-fullscreen action exits fullscreen
    assert_false: expected false got true
  [FAIL] invoking fullscreen div with toggle-fullscreen (case-insensitive) action exits fullscreen
    assert_false: expected false got true
  [FAIL] invoking div with request-fullscreen action makes div fullscreen
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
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
    assert_greater_than: Scroll position should increase expected a number greater than 0 but got 0</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Unhandled rejection: The play() request was interrupted by a call to pause(). https://goo.gl/LdLk22
  [FAIL] invoking audio with toggle-muted action mutes it
    assert_true: expected true got false
  [FAIL] invoking muted audio with toggle-muted action unmutes it
    assert_false: expected false got true
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-video-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS TIMEOUT.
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
  [FAIL] invoking video with toggle-muted action mutes it
    assert_true: expected true got false
  [FAIL] invoking muted video with toggle-muted action unmutes it</pre>

  </details>

<details markdown="1"><summary>51 passed</summary>

- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-summary-change-after-rendering.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/closed-details-layout-apis.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-top-layer-elements-in-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-cq-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-details-element-fragment.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-findstring-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-add-summary.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-content-user-modify.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source-commandfor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggleEvent.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute-dynamic-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-ax-slot-recalc-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-name-exclusivity-fragment-insertion.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-keyboard-activation.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/modified-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-window-find-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch-content-attribute.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/generic-eventtarget-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-dispatch-shadow.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-close-target-non-dialog-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/toggleevent-source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/commandfor-shadow-host.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=second`

</details>

### Security review: Passed

- Independent review of this update: ok after fixes (header line join, trailing newline, a DCHECK, a comment on the user-validity order).
- Checked: integer overflow in step-up and step-down, an empty date, CHECK(IsValidBuiltinCommand), GC of the command targets, the feature turned off, the pickers, readonly ranges, and event dispatch.
- No new parsing beyond ASCII case-insensitive matching of fixed keywords, and no new IPC.

Ran 2026-12-26 20:33 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Not passed**: 206/207 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: New failures: wpt_internal/builtin-commands/edge-cases.https.html, wpt_internal/builtin-commands/idl.html, wpt_internal/builtin-commands/pickers.html, wpt_internal/builtin-commands/print.html. 7 of the patch's 11 own web test files pass.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/builtin-commands`.

Ran 2026-12-26 05:35 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

14 tests: 9 passed, 5 failed.

### Didn't pass or didn't run

- `builtin-commands/tests/print.html`: **failed** (9/10 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  print on a cross-origin iframe prints the frame&#39;s document
  assert_equals: print on an iframe prints its document whatever its origin, as the browser&#39;s own &quot;print frame&quot; command does (#print; #security-privacy, &quot;Does it reach outside the frame?&quot;) expected 1 but got 0</pre>

  </details>
- `wpt_internal/builtin-commands/edge-cases.https.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] The old names copy-text, toggle-fullscreen and toggle-muted run no command
    assert_equals: toggle-fullscreen reads as &quot;&quot; expected &quot;&quot; but got &quot;toggle-fullscreen&quot;</pre>

  </details>
- `wpt_internal/builtin-commands/idl.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] Other keywords, including Open UI&#39;s longer names and later commands, are still unknown
    assert_equals: command=&quot;toggle-fullscreen&quot; isn&#39;t a keyword (Open UI&#39;s longer names are alternates, #alt-names, and later commands are in #later) expected &quot;&quot; but got &quot;toggle-fullscreen&quot;</pre>

  </details>
- `wpt_internal/builtin-commands/pickers.html`: **failed** (FAIL). The picture didn't match its reference.
- `wpt_internal/builtin-commands/print.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] print with no commandfor attribute prints the page
    assert_equals: print with no commandfor attribute prints the button&#39;s document once (#no-target, #print) expected 1 but got 0
  [FAIL] print with a commandfor attribute that names nothing does nothing
    assert_equals: positive control: print with no commandfor attribute prints (#no-target) expected 1 but got 0
  [FAIL] print on an element prints the button&#39;s whole document
    assert_equals: print on an element that isn&#39;t an iframe runs the printing steps for the button&#39;s document once, which fire beforeprint at its window (#print) expected 1 but got 0
  [FAIL] print on the html element prints the page
    assert_equals: print on the html element prints the button&#39;s document (#print, #example-print) expected 1 but got 0
  [FAIL] print on an iframe prints the frame&#39;s document, not the page
    assert_equals: print on an iframe runs the printing steps for its content navigable&#39;s active document, which fire beforeprint at the frame&#39;s window (#print) expected 1 but got 0
  [FAIL] print on a cross-origin iframe prints the frame&#39;s document
    assert_equals: print on an iframe prints its document whatever its origin, as the browser&#39;s own &quot;print frame&quot; command does (#print; #security-privacy, &quot;Does it reach outside the frame?&quot;) expected 1 but got 0
  [FAIL] print on an iframe sandboxed without allow-modals prints nothing
    assert_equals: positive control: print on a sandboxed iframe with allow-modals prints it (#print) expected 1 but got 0
  [FAIL] print from a click in script prints: it needs no user activation
    assert_equals: run the print command has no transient activation check, unlike copying, sharing, fullscreen, and playing with sound, so a click from script prints, as print() from script does (#print, #patch-activation note) expected 1 but got 0
  [FAIL] Canceling the command event doesn&#39;t print
    assert_equals: positive control: not canceled, the same button prints (#print) expected 1 but got 0
  [FAIL] Canceling the command event at the document element stops a print button with no commandfor attribute
    assert_equals: positive control: not canceled, the same button prints its document once (#no-target, #print) expected 1 but got 0</pre>

  </details>

<details markdown="1"><summary>9 passed</summary>

- `builtin-commands/tests/copy.https.html` (34/34 subtests)
- `builtin-commands/tests/details.html` (14/14 subtests)
- `builtin-commands/tests/events.html` (35/35 subtests)
- `builtin-commands/tests/fullscreen.html` (21/21 subtests)
- `builtin-commands/tests/idl.html` (22/22 subtests)
- `builtin-commands/tests/media.html` (9/9 subtests)
- `builtin-commands/tests/pickers.html` (16/16 subtests)
- `builtin-commands/tests/share.optional.https.html` (14/14 subtests)
- `builtin-commands/tests/steps.html` (32/32 subtests)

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

- Independent review of this update: ok after fixes (header line join, trailing newline, a DCHECK, a comment on the user-validity order).
- Checked: integer overflow in step-up and step-down, an empty date, CHECK(IsValidBuiltinCommand), GC of the command targets, the feature turned off, the pickers, readonly ranges, and event dispatch.
- No new parsing beyond ASCII case-insensitive matching of fixed keywords, and no new IPC.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/builtin-commands/idl.html`: No change. The patch's tests run with --disable-blink-features=HTMLCommandActionsV2 (patch.json driver_flags).
  - Why: The web test runner turns on HTMLCommandActionsV2, a Chromium test-only feature that Chrome doesn't ship; it makes show-picker, toggle-fullscreen and toggle-muted commands, which idl.html expects to read as "".
  - Spec: builtin-commands spec #keywords and #alt-names: Open UI's longer names are only an alternative.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
