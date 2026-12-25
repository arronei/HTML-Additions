# Toasts patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

0/123 proposal tests; web_tests: 11 tests ran as expected, 2 didn't: New failures: wpt_internal/toasts/edge-cases.html, wpt_internal/toasts/stack.html

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

27 tests: 11 passed, 2 skipped, 13 failed, 1 optional.

#### Didn't pass or didn't run

- `toasts/tests/controls.optional.html`: **optional** (0/4 subtests). Optional behaviour (.optional. test): not counted.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  every toast goes away by itself, and one with a control stays longer
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a toast with controls stays longer than one with the same text and none
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a toast with controls stays at least 20 seconds longer
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a toast that gains its controls while it is displayed stays longer
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;</pre>

  </details>
- `toasts/tests/accessibility.html`: **failed** (0/5 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  an element with no role of its own is a status when it is a toast
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a toast keeps a role of its own
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  the default role is only for the toast state
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a modal dialog doesn&#39;t hide what is in a toast from assistive technologies
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a toast with role=&quot;none&quot;, presentation, or generic is a status
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;</pre>

  </details>
- `toasts/tests/clock.html`: **failed** (0/19 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a toast in a frame times out, with its events
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a toast times out before the animation frame callbacks run
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a change of text starts the clock again
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a change of an image&#39;s text alternative starts the clock again
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  showing text that was hidden starts the clock again
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  other changes don&#39;t start the clock again
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a change of a button&#39;s label or of hidden text doesn&#39;t start the clock again
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  opening a popover inside a toast doesn&#39;t start the clock again
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  filling a toast with the same text again doesn&#39;t start the clock again
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a change of digits only doesn&#39;t start the clock again
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a change of digits and a word starts the clock again
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  the clock of a waiting toast starts when it is displayed
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a toast in a closed details element times out
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  touching a toast holds them all until the finger is lifted, and then the clocks start again
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  when the focus leaves the toasts, their clocks start again from the beginning
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  focus holds toasts for as long as it lasts
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  when the mouse leaves the toasts, their clocks start again from the beginning
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  pointing at a menu inside a toast holds the toasts, wherever the menu is
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a mouse that rests where toasts appear holds them, in its document only
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;</pre>

  </details>
- `toasts/tests/controls.html`: **failed** (0/3 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  every toast goes away by itself, also one with a control
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  what doesn&#39;t make a toast stay longer
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a toast that loses its controls while it is displayed doesn&#39;t stay longer
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;</pre>

  </details>
- `toasts/tests/keyboard.html`: **failed** (0/20 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  Escape hides the focused toast, and focus moves on
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  Escape in a toast doesn&#39;t close the dialog
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  closing a toast with its own button gives focus back
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  focus moves to a newer toast with controls, then an older one, then back
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  focus moves to the nearest toast in the stack
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  focus doesn&#39;t move to a toast that is waiting
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  focus moves only when the toast that has it is hidden
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  after moving between toasts, focus goes back to the element before them
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  with focus elsewhere, Escape goes where it goes without toasts
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  Escape in a toast closes nothing but the toast
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  which Escape hides a toast
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  Tab reaches a toast&#39;s controls at its place in the document, also when a button showed it
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  which toast is newer is the order of display, not of the document
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  focus goes to the first control of the next toast
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  moving the focus on, or back, doesn&#39;t scroll the page
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  focus doesn&#39;t go back to an element that can&#39;t be focused any more
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  removing a toast that has the focus moves it nowhere
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  Escape closes a menu that is open in a toast before the toast
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  Escape closes a dialog that is open in a toast before the toast
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  Escape hides a toast with a manual popover in it, or with a menu open elsewhere
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;</pre>

  </details>
- `toasts/tests/modal.html`: **failed** (0/13 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  toasts are above a modal dialog and can be used
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  using a toast doesn&#39;t light dismiss a dialog
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a dialog doesn&#39;t change where a toast is in the document
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  the inert attribute applies to toasts
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  only toasts escape a modal dialog, also with a dialog over a dialog
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  the inert attribute applies to toasts over a modal dialog
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  Tab reaches a toast from a modal dialog
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  no click in a toast light dismisses a dialog, and one outside does
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a click in a toast dismisses an auto popover in a dialog, and not the dialog
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a dialog that opens and closes doesn&#39;t disturb a toast
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a press that begins or ends in a toast doesn&#39;t light dismiss a dialog opened with showModal()
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a press that begins or ends in a toast doesn&#39;t light dismiss a dialog opened with show()
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a dialog inside a toast is light dismissed as usual
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;</pre>

  </details>
- `toasts/tests/popovers.html`: **failed** (0/5 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  toasts, nested auto popovers, and hint popovers leave each other open
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  opening and closing a dialog leaves a toast open
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a click in a toast light dismisses an auto popover, and no click dismisses the toast
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a toast inside an auto popover
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  an auto popover inside a toast
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;</pre>

  </details>
- `toasts/tests/showing.html`: **failed** (0/17 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  popover reflects the toast keyword
  assert_equals: the IDL attribute returns the keyword expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  toasts and other popovers don&#39;t hide each other
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a toast isn&#39;t light dismissed
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  showing a toast never moves focus
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a toast fires beforetoggle and toggle, and a button can hide it
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  changing the attribute to another state hides the toast
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a toast&#39;s default role is status
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  the toast keyword joins the others, which keep their states
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  any HTML element can be a toast
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  no way to show a toast moves focus, also when the toast is a dialog element
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  buttons show, hide, and toggle a toast, and are the source of its events
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  the popover methods work on a toast as on other popovers
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a change of state hides a toast with its events, and another spelling of the keyword doesn&#39;t
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  removing a toast from the document hides it, without events
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  pressing a button in a toast doesn&#39;t close the toast
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a toast in a shadow tree
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  buttons and attribute changes work for a toast in a shadow tree
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;</pre>

  </details>
- `toasts/tests/stack.html`: **failed** (0/37 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  toasts that don&#39;t fit wait for room, in order
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a toast alone never waits
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  toasts form one stack, newest nearest the edge
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  toasts with controls leave one place free
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a toast is displayed by the next rendering update, not by showPopover()
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a waiting toast has fired its events, isn&#39;t rendered, and can be hidden
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  every toast waits for one without controls that was shown before it
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a toast without controls passes waiting toasts with controls, and the last one displayed is nearest the edge
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a waiting toast that loses its controls doesn&#39;t wait for others with controls
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  what counts as a control
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  links, frames, and media controls count as controls where they can be focused
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a button in a closed shadow tree counts as a control
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  what doesn&#39;t count as a control
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a focusable toast has no controls unless something in it is focusable
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a toast with controls needs room for one more line of text
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a toast that goes in any way makes room for the next
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a toast that is shown again is the last in the list
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a toast that is moved with moveBefore() keeps its place
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  toasts of any size and direction form one stack that stays at the edge of the viewport
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  the corner in a page with dir=&quot;ltr&quot;
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  the corner in a page with dir=&quot;rtl&quot;
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  the corner in a page with style=&quot;writing-mode: vertical-rl&quot;
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  the corner in a page with style=&quot;writing-mode: vertical-lr&quot;
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  the corner in a page with style=&quot;writing-mode: vertical-lr; direction: rtl&quot;
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a page and a frame in it have separate stacks
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a waiting toast is displayed when the viewport grows
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  toasts are above popovers and dialogs that are shown later, whatever they cover
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a toast is above an element that goes fullscreen
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a toast is displayed after the animation frame callbacks of a rendering update
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  the line of text that a toast with controls leaves room for has the root element&#39;s font size
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  the corner in a page whose body has style=&quot;direction: rtl&quot;
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  the corner in a page whose body has style=&quot;writing-mode: vertical-rl&quot;
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  the writing mode of a toast doesn&#39;t change where the stack is
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a menu inside a toast is above the toasts
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a modal dialog inside a toast is above the toasts
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a fullscreen element inside a toast is above the toasts
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  a toast can be used while an element is fullscreen
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;</pre>

  </details>
- `toasts/tests/time.html`: **failed** (0/2 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a longer text stays longer
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;
  FAIL  focus or the pointer in one toast holds them all
  assert_equals: the toast keyword is supported (#the-toast-state) expected &quot;toast&quot; but got &quot;manual&quot;</pre>

  </details>
- `toasts/tests/reftests/above-dialog.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like above-dialog-ref.html
  The screenshots differ in 126896 places.</pre>

  </details>
- `toasts/tests/reftests/waiting-backdrop.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like above-dialog-ref.html
  The screenshots differ in 784896 places.</pre>

  </details>
- `wpt_internal/toasts/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] adopting a showing toast into another document
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;matches&#39;)&quot;
  [FAIL] removing a toast while it hides
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;matches&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/toasts/stack.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [38432:23156:1225/114144.823:FATAL:third_party\blink\renderer\core\dom\document.cc:2744] DCHECK failed: !node.GetForceReattachLayoutTree(). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffb5f706195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffb5f6e0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffb5f53eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffb5f53ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffb5f50956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffb5f508bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::Document::UnblockLoadEventAfterLayoutTreeUpdate [0x7ffb254f0d94+2e4]
  STDERR: 	blink_core!blink::StringBuffer&lt;char16_t&gt;::Shrink [0x7ffb25546f59+229]
  STDERR: 	blink_core!blink::Document::AssertLayoutTreeUpdatedAfterLayout [0x7ffb254ec358+138]
  STDERR: 	blink_core!blink::Document::UpdateStyleAndLayoutTreeForThisDocument [0x7ffb254ed159+989]
  STDERR: 	blink_core!blink::LocalFrameView::UpdateStyleAndLayoutInternal [0x7ffb2323a978+138]
  STDERR: 	blink_core!blink::LocalFrameView::UpdateStyleAndLayout [0x7ffb2321d221+281]</pre>

  </details>
- `wpt_internal/toasts/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/toasts/manual/browser-interface-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>11 passed</summary>

- `wpt_internal/toasts/reftests/above-dialog.html`
- `wpt_internal/toasts/reftests/waiting-backdrop.html`
- `wpt_internal/toasts/popovers.html`
- `wpt_internal/toasts/time.html`
- `wpt_internal/toasts/controls.html`
- `wpt_internal/toasts/keyboard.html`
- `wpt_internal/toasts/modal.html`
- `wpt_internal/toasts/showing.html`
- `wpt_internal/toasts/clock.html`
- `wpt_internal/toasts/accessibility.html`
- `wpt_internal/toasts/controls.optional.html`

</details>

### Memory safety: Not passed

291 tests ran as expected, 7 didn't: 5 of them also fail without the feature. New failures: wpt_internal/toasts/edge-cases.html, wpt_internal/toasts/stack.html

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

300 tests: 290 passed, 2 skipped, 1 expected failure, 5 known failures, 2 failed.

#### Didn't pass or didn't run

- `wpt_internal/toasts/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] adopting a showing toast into another document
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;matches&#39;)&quot;
  [FAIL] removing a toast while it hides
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;matches&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/toasts/stack.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [18696:21808:1225/120739.118:FATAL:third_party\blink\renderer\core\dom\document.cc:2744] DCHECK failed: !node.GetForceReattachLayoutTree(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::Document::GetStyleResolver [0x7ff6e079d4e6+896]
  STDERR: 	content_shell!blink::StringBuffer&lt;char16_t&gt;::operator[] [0x7ff6e0857f5f+4bf]
  STDERR: 	content_shell!blink::Document::AssertLayoutTreeUpdatedAfterLayout [0x7ff6e07930cc+33c]
  STDERR: 	content_shell!blink::Document::UpdateStyleAndLayoutTreeForThisDocument [0x7ff6e0794e89+1329]
  STDERR: 	content_shell!blink::LocalFrameView::UpdateStyleAndLayoutInternal [0x7ff6dfd86f93+2f3]
  STDERR: 	content_shell!blink::LocalFrameView::UpdateStyleAndLayout [0x7ff6dfd4889c+65c]</pre>

  </details>
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-toggle-source.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] ToggleEvent.source on &lt;dialog&gt; elements: open with button, close with light dismiss.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-light-dismiss-drag.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Dialog should not light dismiss when clicking inside the dialog and dragging outside of it.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-corner-cases.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Pressing escape, when focusin calls showModal, modeless
    assert_equals: Dialog should respond to ESC expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/popovers/popover-focus-source-contenteditable.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Focus navigation goes to popover after contenteditable source.
    assert_equals: Test with contenteditable source.: Step 4 expected Element node &lt;a href=&quot;#&quot; id=&quot;afterSource1&quot;&gt;after source1&lt;/a&gt; but got Element node &lt;div contenteditable=&quot;&quot; id=&quot;source1&quot;&gt;source1&lt;/div&gt;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/popovers/popover-hide-inactive-document.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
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
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/showmodal-iframe-removed-in-beforetoggle.tentative.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [28952:34648:1225/120642.271:FATAL:third_party\blink\renderer\core\html\html_dialog_element.cc:623] DCHECK failed: close_watcher_. 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::HTMLDialogElement::showModal [0x7ff6e83ebaeb+36b]
  STDERR: 	content_shell!blink::V8HTMLDialogElement::InstallInterfaceTemplate [0x7ff6eec69c8b+360b]
  STDERR: 	content_shell!Builtins_CallApiCallbackGeneric [0x7ff6f99450a0+a0]</pre>

  </details>
- `wpt_internal/toasts/manual/browser-interface-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/toasts/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>290 passed</summary>

- `wpt_internal/toasts/controls.optional.html`
- `wpt_internal/toasts/reftests/waiting-backdrop.html`
- `wpt_internal/toasts/reftests/above-dialog.html`
- `wpt_internal/toasts/controls.html`
- `wpt_internal/toasts/clock.html`
- `wpt_internal/toasts/time.html`
- `wpt_internal/toasts/showing.html`
- `wpt_internal/toasts/popovers.html`
- `wpt_internal/toasts/keyboard.html`
- `wpt_internal/toasts/accessibility.html`
- `wpt_internal/toasts/modal.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/toggle-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-remove-popover-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-cancel-with-select.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-remove-open-attr-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-closedby.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-removal-invalidates-ua-styles.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/non-modal-canceling.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-5-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-not-in-tree-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-containing-block.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-popover-closedby-complex.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-insert-disconnected-node-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/closed-dialog-does-not-block-mouse-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-iframe.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-canceling.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-sibling.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-cancel-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-backdrop-opacity.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focusability.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-does-not-match-disabled-selector.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-form-submission-unusual.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/focus-previous-iframe.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focus-previous-outside.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/form-submit-dialog-shadow.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/show-modal-focusing-steps.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-return-value.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-position.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-node-is-unfocusable.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-svg-hittest.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/showmodal-in-shadow-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-inherits.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-setup-cleanup-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-autofocus-multiple-times.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/simulated-click-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/removed-element-is-removed-from-top-layer.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-show-stacked.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-position-relative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/fixed-position-child-with-transformed-ancestor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-receives-element-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focusing-steps-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-3.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open-movebefore-setup.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-showModal.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-showModal-remove.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-display-contents.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open-add-closedby-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-table-column.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-showModal-inert-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-display-none.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-descendant-selector.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-enabled.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-autofocus.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/submit-dialog-close-event.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/fixed-position-child-with-fo-ancestor.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-cancel-preventDefault.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-overflow-clip.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-6-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/focus-after-close.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-nesting.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focus-shadow-double-nested.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/centering.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-overflow-scroll.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-stacking-order.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focusing-steps-prevent-autofocus.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-position-static.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-node-is-unselectable.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-blocks-mouse-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dont-share-style-to-top-layer.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-stacking.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/default-color.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-in-flow.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close-event.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/remove-dialog-should-unblock-document.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-3-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-transform.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/element-removed-from-top-layer-has-original-position.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close-event-async.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-light-dismiss-touch.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/non-modal-dialog-layout.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-backdrop.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-set-open-twice-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close-via-attribute.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open-pseudo-invalidation.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-generated-content.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-node-is-uneditable.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/abspos-dialog-layout.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialogs-with-no-backdrop.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/non-modal-dialog-does-not-block-mouse-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-ancestor-is-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-clip.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-replaced-renderer.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-form-submission.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-2.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-visibility-hidden.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-audio-video-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-active-document.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-overflow-hidden.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open-2.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-overlay-re-add-during-transition.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-recurse.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-dynamic-style-change.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-overlay.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-backdrop-remove-add-ordering.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-inlines.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inertness-with-modal-dialogs-and-iframes.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-popover-closedby-simple.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-focus-in-frames.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/multiple-centered-dialogs.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-opacity.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-keydown-preventDefault.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-node-is-not-highlighted.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-object.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-filter.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-2-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focus-shadow.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-4-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/fixed-position-child-with-contain-ancestor.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/popover-dialog-does-not-block-mouse-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/child-sequential-focus.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-selection.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-light-dismiss-pointer-capture.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-autofocus-just-once.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/showmodal-shadow-sibling-frame-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-start-open.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-mask.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/synthetic-click-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focusing-steps-disconnected.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-stacking-correct-order-remove-readd.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closewatcher-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-scroll-height.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/fixed-position-child-with-will-change-ancestor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-cancel-with-input.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-popover-overlay.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-synthetic-keydown.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-bounds-clicking.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-stacking-dynamic.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close-focus-no-previous.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-no-throw-requested-state.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-slotted-host-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-dynamic-display-none.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-label-focus.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-adopt-during-beforetoggle-crash.html`
- `external/wpt/html/semantics/popovers/popover-source-crash.html`
- `external/wpt/html/semantics/popovers/popover-root-crash.html`
- `external/wpt/html/semantics/popovers/popover-removal.html`
- `external/wpt/html/semantics/popovers/popover-inside-display-none.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-with-children.tentative.html`
- `external/wpt/html/semantics/popovers/popover-undefined-remove-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-text.html`
- `external/wpt/html/semantics/popovers/popover-hover-active-ancestors.html`
- `external/wpt/html/semantics/popovers/popover-active-document.html`
- `external/wpt/html/semantics/popovers/popover-removal-2.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test2`
- `external/wpt/html/semantics/popovers/popover-hint-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command-edge-cases.html`
- `external/wpt/html/semantics/popovers/popover-toggle-source.html`
- `external/wpt/html/semantics/popovers/popover-focus-tabindex.html`
- `external/wpt/html/semantics/popovers/popover-focus-blur-crash.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-combinations.html`
- `external/wpt/html/semantics/popovers/popover-anchor-display-none.tentative.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-disabled-button.html`
- `external/wpt/html/semantics/popovers/popover-hint-hierarchy.html`
- `external/wpt/html/semantics/popovers/popover-self-invoke.html`
- `external/wpt/html/semantics/popovers/popover-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-focus-slotted.html`
- `external/wpt/html/semantics/popovers/imperative-invokers.html`
- `external/wpt/html/semantics/popovers/popover-alignment-001.html`
- `external/wpt/html/semantics/popovers/popover-img-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-minimum-role.html`
- `external/wpt/html/semantics/popovers/popover-document-open.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-target-element-disabled.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-contextmenu.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree.html`
- `external/wpt/html/semantics/popovers/popover-anchor-transition.tentative.tentative.html`
- `external/wpt/html/semantics/popovers/popover-textarea-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-stacking.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.tentative.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-anchor.tentative.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-on-scroll.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree-nested.html`
- `external/wpt/html/semantics/popovers/popover-backdrop-appearance.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-touch-scroll.html`
- `external/wpt/html/semantics/popovers/popover-hidden-display.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nested-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-anchor-multicol-display.html`
- `external/wpt/html/semantics/popovers/popover-focus-inert-invoker.html`
- `external/wpt/html/semantics/popovers/toggleevent-interface.html`
- `external/wpt/html/semantics/popovers/light-dismiss-remove-target.html`
- `external/wpt/html/semantics/popovers/popover-not-keyboard-focusable.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandforelement`
- `external/wpt/html/semantics/popovers/popover-change-type.html`
- `external/wpt/html/semantics/popovers/popover-and-svg.html`
- `external/wpt/html/semantics/popovers/popover-focus.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss.html`
- `external/wpt/html/semantics/popovers/popover-manual-hide-does-not-close-auto.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-interactions.html`
- `external/wpt/html/semantics/popovers/popover-focus-form-control.html`
- `external/wpt/html/semantics/popovers/popover-events.html`
- `external/wpt/html/semantics/popovers/popover-checkbox-backdrop.html`
- `external/wpt/html/semantics/popovers/popovertarget-disabled-fieldset.html`
- `external/wpt/html/semantics/popovers/popover-remove-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-move-documents.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-button.html`
- `external/wpt/html/semantics/popovers/button-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-inside-popover.html`
- `external/wpt/html/semantics/popovers/popover-manual-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display-2.html`
- `external/wpt/html/semantics/popovers/popover-show-after-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?popovertargetelement`
- `external/wpt/html/semantics/popovers/popover-auto-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute-hint.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus-navigation.html`
- `external/wpt/html/semantics/popovers/hide-other-popover-side-effects.html`
- `external/wpt/html/semantics/popovers/popover-focus-harness.html`
- `external/wpt/html/semantics/popovers/popover-focus-previous-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command.html`
- `external/wpt/html/semantics/popovers/popover-appearance.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-hints.html`
- `external/wpt/html/semantics/popovers/popover-removal-hides.html`
- `external/wpt/html/semantics/popovers/popover-stacking-context.html`
- `external/wpt/html/semantics/popovers/popover-open-in-beforetoggle.html`
- `external/wpt/html/semantics/popovers/popovertarget-reflection.html`
- `external/wpt/html/semantics/popovers/popover-alignment-002.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-change-type-crash.html`
- `external/wpt/html/semantics/popovers/popover-nested-in-button.html`
- `external/wpt/html/semantics/popovers/popover-overlay.html`
- `external/wpt/html/semantics/popovers/popover-toggle-event-reentrancy.html`
- `external/wpt/html/semantics/popovers/popover-iframe-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-slot.html`
- `external/wpt/html/semantics/popovers/popover-attribute-basic.html`
- `external/wpt/html/semantics/popovers/popover-dialog-appearance.html`
- `external/wpt/html/semantics/popovers/popover-hint-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-hint.html`
- `external/wpt/html/semantics/popovers/popover-focus-3.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-removes-dialog.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-opening-event.html`
- `external/wpt/html/semantics/popovers/popover-close-request.html`
- `external/wpt/html/semantics/popovers/chrome-392042073-crash.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?imperative`
- `external/wpt/html/semantics/popovers/popover-invoker-reset.html`
- `external/wpt/html/semantics/popovers/popover-hidden-appearance.html`
- `external/wpt/html/semantics/popovers/popover-contain-paint-dynamic-z-order.html`
- `external/wpt/html/semantics/popovers/popover-dialog-hide-events.html`
- `external/wpt/html/semantics/popovers/togglePopover.html`
- `external/wpt/html/semantics/popovers/input-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/label-in-invoker.html`
- `external/wpt/html/semantics/popovers/popover-focus-overflow-visible.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nesting.tentative.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.html`
- `external/wpt/html/semantics/popovers/popover-attribute-all-elements.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute.html`
- `external/wpt/html/semantics/popovers/popover-open-display.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-during-focusing-steps.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test3`
- `external/wpt/html/semantics/popovers/popover-progress-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-types-with-hints.html`
- `external/wpt/html/semantics/popovers/popover-types.html`
- `external/wpt/html/semantics/popovers/popover-synthetic-keydown.html`
- `external/wpt/html/semantics/popovers/popover-hint-loseinterest-show-child.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test1`
- `external/wpt/html/semantics/popovers/popover-move-documents-during-hide.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandfor`
- `external/wpt/html/semantics/popovers/popover-focus-across-slot.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-scroll-within.html`
- `external/wpt/html/semantics/popovers/popover-focus-4.html`
- `external/wpt/html/semantics/popovers/invoker-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-slotted-host-removal-crash.html`

</details>

### Regressions: Passed

280 tests ran as expected, 5 didn't: 5 of them also fail without the feature.

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

285 tests: 279 passed, 1 expected failure, 5 known failures.

#### Didn't pass or didn't run

- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-corner-cases.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Pressing escape, when focusin calls showModal, modeless
    assert_equals: Dialog should respond to ESC expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-light-dismiss-drag.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Dialog should not light dismiss when clicking inside the dialog and dragging outside of it.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-toggle-source.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] ToggleEvent.source on &lt;dialog&gt; elements: open with button, close with light dismiss.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/popovers/popover-focus-source-contenteditable.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Focus navigation goes to popover after contenteditable source.
    assert_equals: Test with contenteditable source.: Step 4 expected Element node &lt;a href=&quot;#&quot; id=&quot;afterSource1&quot;&gt;after source1&lt;/a&gt; but got Element node &lt;div contenteditable=&quot;&quot; id=&quot;source1&quot;&gt;source1&lt;/div&gt;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/popovers/popover-hide-inactive-document.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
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
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/showmodal-iframe-removed-in-beforetoggle.tentative.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [42704:34676:1225/114136.395:FATAL:third_party\blink\renderer\core\html\html_dialog_element.cc:623] DCHECK failed: close_watcher_. 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffb5f706195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffb5f6e0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffb5f53eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffb5f53ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffb5f50956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffb5f508bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::HTMLDialogElement::showModal [0x7ffb237da98a+1da]
  STDERR: 	blink_core!blink::V8HTMLDialogElement::InstallUnconditionalProperties [0x7ffb25b6a450+13d0]
  STDERR: 	v8!Builtins_CallApiCallbackGeneric [0x7ffb2c64d3a0+a0]
  STDERR: 	v8!Builtins_InterpreterEntryTrampoline [0x7ffb2c64ace9+169]
  STDERR: 	v8!Builtins_InterpreterEntryTrampoline [0x7ffb2c64ace9+169]
  STDERR: 	v8!Builtins_InterpreterEntryTrampoline [0x7ffb2c64ace9+169]</pre>

  </details>

<details markdown="1"><summary>279 passed</summary>

- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-light-dismiss-pointer-capture.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-backdrop.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-closedby.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-dynamic-style-change.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focusing-steps-prevent-autofocus.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/popover-dialog-does-not-block-mouse-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/show-modal-focusing-steps.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focus-shadow-double-nested.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dont-share-style-to-top-layer.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-mask.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/fixed-position-child-with-fo-ancestor.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-autofocus-multiple-times.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-overlay.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focusing-steps-disconnected.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-6-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-start-open.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-clip.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-popover-closedby-complex.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-overflow-scroll.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-stacking.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-slotted-host-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-filter.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/non-modal-dialog-layout.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-stacking-correct-order-remove-readd.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-backdrop-opacity.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-scroll-height.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inertness-with-modal-dialogs-and-iframes.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-showModal-remove.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-overlay-re-add-during-transition.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-node-is-unfocusable.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-no-throw-requested-state.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-stacking-order.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-sibling.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-not-in-tree-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-position-relative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-set-open-twice-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-cancel-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-audio-video-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-bounds-clicking.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-synthetic-keydown.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open-2.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-remove-popover-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-transform.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-receives-element-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-position.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-in-flow.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/fixed-position-child-with-will-change-ancestor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/focus-previous-iframe.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focus-shadow.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-autofocus-just-once.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-cancel-preventDefault.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-iframe.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/showmodal-shadow-sibling-frame-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/child-sequential-focus.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-display-contents.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-inlines.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-overflow-clip.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/multiple-centered-dialogs.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-enabled.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close-via-attribute.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-svg-hittest.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-3.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-selection.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-light-dismiss-touch.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-2-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open-pseudo-invalidation.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/removed-element-is-removed-from-top-layer.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-4-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-object.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-replaced-renderer.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-showModal.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-show-stacked.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-keydown-preventDefault.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-node-is-not-highlighted.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-cancel-with-select.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-backdrop-remove-add-ordering.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-label-focus.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-form-submission.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-insert-disconnected-node-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/element-removed-from-top-layer-has-original-position.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/default-color.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focusability.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close-event-async.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-opacity.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/abspos-dialog-layout.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-showModal-inert-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-form-submission-unusual.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/closed-dialog-does-not-block-mouse-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-2.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/remove-dialog-should-unblock-document.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-blocks-mouse-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-removal-invalidates-ua-styles.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-does-not-match-disabled-selector.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-node-is-unselectable.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-3-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-setup-cleanup-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-canceling.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-remove-open-attr-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/synthetic-click-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/fixed-position-child-with-contain-ancestor.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/fixed-position-child-with-transformed-ancestor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-active-document.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-stacking-dynamic.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open-movebefore-setup.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialogs-with-no-backdrop.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close-focus-no-previous.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/showmodal-in-shadow-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-overflow-hidden.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/focus-after-close.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-containing-block.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-popover-closedby-simple.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-nesting.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/submit-dialog-close-event.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-popover-overlay.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-return-value.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closewatcher-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-focus-in-frames.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open-add-closedby-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-display-none.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-5-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focusing-steps-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-generated-content.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/form-submit-dialog-shadow.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/toggle-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-inherits.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/non-modal-canceling.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-descendant-selector.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-table-column.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-ancestor-is-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-autofocus.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-node-is-uneditable.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focus-previous-outside.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-position-static.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close-event.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-visibility-hidden.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/non-modal-dialog-does-not-block-mouse-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/centering.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-dynamic-display-none.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-cancel-with-input.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/simulated-click-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-recurse.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus-navigation.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command.html`
- `external/wpt/html/semantics/popovers/popover-dialog-appearance.html`
- `external/wpt/html/semantics/popovers/popover-focus-across-slot.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting.html`
- `external/wpt/html/semantics/popovers/popover-img-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-hidden-appearance.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test1`
- `external/wpt/html/semantics/popovers/popovertarget-reflection.html`
- `external/wpt/html/semantics/popovers/popover-types-with-hints.html`
- `external/wpt/html/semantics/popovers/popover-focus-blur-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-form-control.html`
- `external/wpt/html/semantics/popovers/popover-attribute-basic.html`
- `external/wpt/html/semantics/popovers/popover-removal-hides.html`
- `external/wpt/html/semantics/popovers/popover-focus-slotted.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-with-children.tentative.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute-hint.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.tentative.html`
- `external/wpt/html/semantics/popovers/popover-inside-display-none.html`
- `external/wpt/html/semantics/popovers/popover-toggle-event-reentrancy.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-interactions.html`
- `external/wpt/html/semantics/popovers/popover-shadow-dom.html`
- `external/wpt/html/semantics/popovers/imperative-invokers.html`
- `external/wpt/html/semantics/popovers/popover-contain-paint-dynamic-z-order.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-hint.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-anchor.tentative.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-hints.html`
- `external/wpt/html/semantics/popovers/popover-move-documents.html`
- `external/wpt/html/semantics/popovers/chrome-392042073-crash.html`
- `external/wpt/html/semantics/popovers/popover-progress-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display-2.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-contextmenu.html`
- `external/wpt/html/semantics/popovers/popover-self-invoke.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandfor`
- `external/wpt/html/semantics/popovers/popover-hint-crash.html`
- `external/wpt/html/semantics/popovers/popover-target-element-disabled.html`
- `external/wpt/html/semantics/popovers/popover-show-after-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?imperative`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute.html`
- `external/wpt/html/semantics/popovers/popover-close-request.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-iframe-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-focus.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-disabled-button.html`
- `external/wpt/html/semantics/popovers/popover-nested-in-button.html`
- `external/wpt/html/semantics/popovers/hide-other-popover-side-effects.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-removes-dialog.html`
- `external/wpt/html/semantics/popovers/popover-focus-inert-invoker.html`
- `external/wpt/html/semantics/popovers/popover-stacking.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-text.html`
- `external/wpt/html/semantics/popovers/popover-manual-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-tabindex.html`
- `external/wpt/html/semantics/popovers/popover-open-in-beforetoggle.html`
- `external/wpt/html/semantics/popovers/popover-synthetic-keydown.html`
- `external/wpt/html/semantics/popovers/popover-overlay.html`
- `external/wpt/html/semantics/popovers/popover-alignment-001.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-inside-popover.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test2`
- `external/wpt/html/semantics/popovers/popover-toggle-source.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-button.html`
- `external/wpt/html/semantics/popovers/popover-source-crash.html`
- `external/wpt/html/semantics/popovers/popover-undefined-remove-crash.html`
- `external/wpt/html/semantics/popovers/popover-move-documents-during-hide.html`
- `external/wpt/html/semantics/popovers/popover-appearance.html`
- `external/wpt/html/semantics/popovers/light-dismiss-remove-target.html`
- `external/wpt/html/semantics/popovers/popover-minimum-role.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree-nested.html`
- `external/wpt/html/semantics/popovers/popover-hover-active-ancestors.html`
- `external/wpt/html/semantics/popovers/popover-auto-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-stacking-context.html`
- `external/wpt/html/semantics/popovers/popover-root-crash.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.html`
- `external/wpt/html/semantics/popovers/popover-alignment-002.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-combinations.html`
- `external/wpt/html/semantics/popovers/popover-removal-2.html`
- `external/wpt/html/semantics/popovers/popover-checkbox-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-dialog-hide-events.html`
- `external/wpt/html/semantics/popovers/popover-hidden-display.html`
- `external/wpt/html/semantics/popovers/popover-not-keyboard-focusable.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-change-type-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-overflow-visible.html`
- `external/wpt/html/semantics/popovers/popover-anchor-display-none.tentative.html`
- `external/wpt/html/semantics/popovers/popover-hint-loseinterest-show-child.html`
- `external/wpt/html/semantics/popovers/popover-focus-previous-crash.html`
- `external/wpt/html/semantics/popovers/toggleevent-interface.html`
- `external/wpt/html/semantics/popovers/popover-anchor-multicol-display.html`
- `external/wpt/html/semantics/popovers/invoker-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-textarea-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nested-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree.html`
- `external/wpt/html/semantics/popovers/popover-manual-hide-does-not-close-auto.html`
- `external/wpt/html/semantics/popovers/popover-remove-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandforelement`
- `external/wpt/html/semantics/popovers/popover-hint-hierarchy.html`
- `external/wpt/html/semantics/popovers/popover-anchor-transition.tentative.tentative.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-touch-scroll.html`
- `external/wpt/html/semantics/popovers/popovertarget-disabled-fieldset.html`
- `external/wpt/html/semantics/popovers/popover-focus-4.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?popovertargetelement`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command-edge-cases.html`
- `external/wpt/html/semantics/popovers/popover-and-svg.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nesting.tentative.html`
- `external/wpt/html/semantics/popovers/popover-open-display.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-scroll-within.html`
- `external/wpt/html/semantics/popovers/popover-focus-harness.html`
- `external/wpt/html/semantics/popovers/popover-slotted-host-removal-crash.html`
- `external/wpt/html/semantics/popovers/input-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-slot.html`
- `external/wpt/html/semantics/popovers/popover-document-open.html`
- `external/wpt/html/semantics/popovers/label-in-invoker.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test3`
- `external/wpt/html/semantics/popovers/button-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-attribute-all-elements.html`
- `external/wpt/html/semantics/popovers/popover-backdrop-appearance.html`
- `external/wpt/html/semantics/popovers/popover-active-document.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus.html`
- `external/wpt/html/semantics/popovers/popover-removal.html`
- `external/wpt/html/semantics/popovers/popover-events.html`
- `external/wpt/html/semantics/popovers/popover-invoker-reset.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-adopt-during-beforetoggle-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-on-scroll.html`
- `external/wpt/html/semantics/popovers/popover-hint-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-change-type.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-during-focusing-steps.html`
- `external/wpt/html/semantics/popovers/popover-types.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-opening-event.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss.html`
- `external/wpt/html/semantics/popovers/popover-focus-3.html`
- `external/wpt/html/semantics/popovers/togglePopover.html`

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

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Pending**

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/toasts`.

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
