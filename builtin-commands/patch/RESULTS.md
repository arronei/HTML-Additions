# More built-in commands patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

130/186 proposal tests; web_tests: 6 tests ran as expected, 3 didn't: New failures: wpt_internal/builtin-commands/events.html, wpt_internal/builtin-commands/edge-cases.https.html, wpt_internal/builtin-commands/print.html

Ran 2026-12-25 01:50 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), in 1.9 minutes.

21 tests: 10 passed, 3 skipped, 8 failed.

#### Didn't pass or didn't run

- `builtin-commands/tests/events.html`: **failed** (31/35 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  show-picker is valid for input elements and select elements
  assert_array_equals: show-picker on an &lt;input type=number&gt;: validity depends on the element, not on its type, so a valid command fires a command event at its target (#valid-commands) lengths differ, expected array [&quot;show-picker&quot;] length 1, got [] length 0
  FAIL  step-up is valid for input elements
  assert_array_equals: step-up on an &lt;input type=number&gt;: validity depends on the element, not on its type, so a valid command fires a command event at its target (#valid-commands) lengths differ, expected array [&quot;step-up&quot;] length 1, got [] length 0
  FAIL  step-down is valid for input elements
  assert_array_equals: step-down on an &lt;input type=number&gt;: validity depends on the element, not on its type, so a valid command fires a command event at its target (#valid-commands) lengths differ, expected array [&quot;step-down&quot;] length 1, got [] length 0
  FAIL  Canceling the command event stops every command whose effect is synchronous
  assert_not_equals: positive control: play, not canceled, changes its target at once got disallowed value true</pre>

  </details>
- `builtin-commands/tests/idl.html`: **failed** (19/22 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  command returns show-picker
  assert_equals: command=&quot;show-picker&quot;: the getter returns the keyword (#idl) expected &quot;show-picker&quot; but got &quot;&quot;
  FAIL  command returns step-up
  assert_equals: command=&quot;step-up&quot;: the getter returns the keyword (#idl) expected &quot;step-up&quot; but got &quot;&quot;
  FAIL  command returns step-down
  assert_equals: command=&quot;step-down&quot;: the getter returns the keyword (#idl) expected &quot;step-down&quot; but got &quot;&quot;</pre>

  </details>
- `builtin-commands/tests/pickers.html`: **failed** (0/16 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  A click from script, without user activation, shows no picker
  assert_equals: show-picker from a click in script: precondition, one command event should fire at the target, so the command reached its own steps (keywords and valid targets, #keywords, #valid-commands; the event fires before the steps, #patch-activation) expected 1 but got 0
  FAIL  show-picker shows a select element&#39;s picker
  assert_true: show-picker on a select element shows its picker after a click (#pickers) expected true got false
  FAIL  show-picker on a date input consumes the user activation
  assert_equals: show-picker on a date input: precondition, one command event should fire at the target, so the command reached its own steps (keywords and valid targets, #keywords, #valid-commands; the event fires before the steps, #patch-activation) expected 1 but got 0
  FAIL  show-picker does nothing on a disabled select element
  assert_equals: show-picker on a disabled select element: precondition, one command event should fire at the target, so the command reached its own steps (keywords and valid targets, #keywords, #valid-commands; the event fires before the steps, #patch-activation) expected 1 but got 0
  FAIL  show-picker does nothing on a select element that is not rendered
  assert_equals: show-picker on a select element that is not rendered: precondition, one command event should fire at the target, so the command reached its own steps (keywords and valid targets, #keywords, #valid-commands; the event fires before the steps, #patch-activation) expected 1 but got 0
  FAIL  show-picker does nothing on a disabled date input
  assert_equals: show-picker on a disabled date input: precondition, one command event should fire at the target, so the command reached its own steps (keywords and valid targets, #keywords, #valid-commands; the event fires before the steps, #patch-activation) expected 1 but got 0
  FAIL  show-picker does nothing on a read-only date input
  assert_equals: show-picker on a read-only date input: precondition, one command event should fire at the target, so the command reached its own steps (keywords and valid targets, #keywords, #valid-commands; the event fires before the steps, #patch-activation) expected 1 but got 0
  FAIL  show-picker works on a hidden file input
  assert_equals: show-picker on a hidden file input: precondition, one command event should fire at the target, so the command reached its own steps (keywords and valid targets, #keywords, #valid-commands; the event fires before the steps, #patch-activation) expected 1 but got 0
  FAIL  show-picker works on a hidden color input
  assert_equals: show-picker on a hidden color input: precondition, one command event should fire at the target, so the command reached its own steps (keywords and valid targets, #keywords, #valid-commands; the event fires before the steps, #patch-activation) expected 1 but got 0
  FAIL  show-picker works on a hidden date input
  assert_equals: show-picker on a hidden date input: precondition, one command event should fire at the target, so the command reached its own steps (keywords and valid targets, #keywords, #valid-commands; the event fires before the steps, #patch-activation) expected 1 but got 0
  FAIL  show-picker does nothing on an input in a disabled fieldset
  assert_equals: show-picker on an input in a disabled fieldset: precondition, one command event should fire at the target, so the command reached its own steps (keywords and valid targets, #keywords, #valid-commands; the event fires before the steps, #patch-activation) expected 1 but got 0
  FAIL  show-picker shows a file picker in a cross-origin frame
  assert_array_equals: precondition: the command event fires in the frame (#valid-commands) lengths differ, expected array [&quot;show-picker&quot;] length 1, got [] length 0
  FAIL  show-picker shows a color picker in a cross-origin frame
  assert_array_equals: precondition: the command event fires in the frame (#valid-commands) lengths differ, expected array [&quot;show-picker&quot;] length 1, got [] length 0
  FAIL  show-picker shows no select picker in a cross-origin frame
  assert_array_equals: precondition: the command event fires in the frame (#valid-commands) lengths differ, expected array [&quot;show-picker&quot;] length 1, got [] length 0
  FAIL  show-picker shows no date picker in a cross-origin frame
  assert_array_equals: precondition: the command event fires in the frame (#valid-commands) lengths differ, expected array [&quot;show-picker&quot;] length 1, got [] length 0
  FAIL  Canceling the command event shows no picker
  assert_equals: a canceled show-picker: precondition, one command event should fire at the target, so the command reached its own steps (keywords and valid targets, #keywords, #valid-commands; the event fires before the steps, #patch-activation) expected 1 but got 0</pre>

  </details>
- `builtin-commands/tests/print.html`: **failed** (9/10 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  print on a cross-origin iframe prints the frame&#39;s document
  assert_equals: print on an iframe prints its document whatever its origin, as the browser&#39;s own &quot;print frame&quot; command does (#print; #security-privacy, &quot;Does it reach outside the frame?&quot;) expected 1 but got 0</pre>

  </details>
- `builtin-commands/tests/steps.html`: **failed** (0/32 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  step-up and step-down work on type=number
  assert_equals: step-up raises a number input by one step, with no user activation needed (#steps) expected &quot;2&quot; but got &quot;1&quot;
  FAIL  step-up and step-down work on type=range
  assert_equals: step-up raises a range input by one step, with no user activation needed (#steps) expected &quot;51&quot; but got &quot;50&quot;
  FAIL  step-up and step-down work on type=date
  assert_equals: step-up raises a date input by one step, with no user activation needed (#steps) expected &quot;2027-01-01&quot; but got &quot;2026-12-31&quot;
  FAIL  step-up and step-down work on type=month
  assert_equals: step-up raises a month input by one step, with no user activation needed (#steps) expected &quot;2027-01&quot; but got &quot;2026-12&quot;
  FAIL  step-up and step-down work on type=week
  assert_equals: step-up raises a week input by one step, with no user activation needed (#steps) expected &quot;2026-W11&quot; but got &quot;2026-W10&quot;
  FAIL  step-up and step-down work on type=time
  assert_equals: step-up raises a time input by one step, with no user activation needed (#steps) expected &quot;11:00&quot; but got &quot;10:59&quot;
  FAIL  step-up and step-down work on type=datetime-local
  assert_equals: step-up raises a datetime-local input by one step, with no user activation needed (#steps) expected &quot;2027-01-01T00:00&quot; but got &quot;2026-12-31T23:59&quot;
  FAIL  The button&#39;s value is the number of steps
  assert_equals: the button&#39;s value is a number of steps, so 10 steps of 0.5 are 5 (#steps, #example-step) expected &quot;5&quot; but got &quot;0&quot;
  FAIL  A button value that isn&#39;t a positive integer means one step
  assert_equals: value=&quot;&quot;: parsed with the rules for parsing non-negative integers, and an error or 0 means one step (#steps) expected &quot;1&quot; but got &quot;0&quot;
  FAIL  Steps stay within min and max
  assert_equals: the value stays within max, as stepUp() keeps it (#steps) expected &quot;10&quot; but got &quot;8&quot;
  FAIL  A step that changes the value fires input and change
  assert_array_equals: a step fires input, then change, after the value changed (#steps) lengths differ, expected array [&quot;input: 2&quot;, &quot;change: 2&quot;] length 2, got [] length 0
  FAIL  A step sets the control&#39;s user validity
  assert_true: a step sets user validity to true, so an invalid control matches :user-invalid (#steps) expected true got false
  FAIL  step-up does nothing on a disabled input
  assert_equals: step-up on a disabled input: precondition, one command event should fire at the target, so the command reached its own steps (keywords and valid targets, #keywords, #valid-commands; the event fires before the steps, #patch-activation) expected 1 but got 0
  FAIL  step-up does nothing on a read-only input
  assert_equals: step-up on a read-only input: precondition, one command event should fire at the target, so the command reached its own steps (keywords and valid targets, #keywords, #valid-commands; the event fires before the steps, #patch-activation) expected 1 but got 0
  FAIL  step-up does nothing on an input with step=&quot;any&quot;
  assert_equals: step-up on an input with step=&quot;any&quot;: precondition, one command event should fire at the target, so the command reached its own steps (keywords and valid targets, #keywords, #valid-commands; the event fires before the steps, #patch-activation) expected 1 but got 0
  FAIL  step-up does nothing on a text input
  assert_equals: step-up on a text input: precondition, one command event should fire at the target, so the command reached its own steps (keywords and valid targets, #keywords, #valid-commands; the event fires before the steps, #patch-activation) expected 1 but got 0
  FAIL  step-up does nothing on a checkbox
  assert_equals: step-up on a checkbox: precondition, one command event should fire at the target, so the command reached its own steps (keywords and valid targets, #keywords, #valid-commands; the event fires before the steps, #patch-activation) expected 1 but got 0
  FAIL  readonly doesn&#39;t stop a step on a range input
  assert_equals: readonly doesn&#39;t apply to a range, so it is still mutable (HTML, #steps) expected &quot;51&quot; but got &quot;50&quot;
  FAIL  Canceling the command event stops a step
  assert_equals: a canceled step-up: precondition, one command event should fire at the target, so the command reached its own steps (keywords and valid targets, #keywords, #valid-commands; the event fires before the steps, #patch-activation) expected 1 but got 0
  FAIL  A very large number of steps never turns around
  assert_equals: step-up with value=&quot;2147483647&quot; goes up to max: a count over 2147483647 becomes 2147483647, and never wraps around (#steps) expected &quot;10&quot; but got &quot;5&quot;
  FAIL  Steps count from min
  assert_equals: steps count from the step base, which is min here, so the next value is 11, not 10 (#steps) expected &quot;11&quot; but got &quot;1&quot;
  FAIL  A step does nothing when min is greater than max
  assert_equals: step-up on a field whose min is over its max: precondition, one command event should fire at the target, so the command reached its own steps (keywords and valid targets, #keywords, #valid-commands; the event fires before the steps, #patch-activation) expected 1 but got 0
  FAIL  A step on an empty number field starts from 0
  assert_equals: an empty number field counts as 0, as stepUp() counts it (#steps) expected &quot;1&quot; but got &quot;&quot;
  FAIL  A step on an empty date field starts from 1970, as stepUp() does
  assert_equals: step-up on an empty date field starts from 1970, as stepUp() does (#steps) expected &quot;1970-01-02&quot; but got &quot;&quot;
  FAIL  Neither step command does anything on a disabled input
  assert_equals: step-up on a disabled input: precondition, one command event should fire at the target, so the command reached its own steps (keywords and valid targets, #keywords, #valid-commands; the event fires before the steps, #patch-activation) expected 1 but got 0
  FAIL  Neither step command does anything on an input in a disabled fieldset
  assert_equals: step-up on an input in a disabled fieldset: precondition, one command event should fire at the target, so the command reached its own steps (keywords and valid targets, #keywords, #valid-commands; the event fires before the steps, #patch-activation) expected 1 but got 0
  FAIL  Neither step command does anything on a read-only input
  assert_equals: step-up on a read-only input: precondition, one command event should fire at the target, so the command reached its own steps (keywords and valid targets, #keywords, #valid-commands; the event fires before the steps, #patch-activation) expected 1 but got 0
  FAIL  Neither step command does anything on an input with step=&quot;any&quot;
  assert_equals: step-up on an input with step=&quot;any&quot;: precondition, one command event should fire at the target, so the command reached its own steps (keywords and valid targets, #keywords, #valid-commands; the event fires before the steps, #patch-activation) expected 1 but got 0
  FAIL  step-down fires plain input and change events
  assert_array_equals: step-down fires input, then change (#steps) lengths differ, expected array [&quot;input&quot;, &quot;change&quot;] length 2, got [] length 0
  FAIL  A step sets the dirty value flag
  assert_equals: precondition: the step changed the value (#steps) expected &quot;6&quot; but got &quot;5&quot;
  FAIL  Focus stays on the step button
  assert_equals: precondition: the step changed the value (#steps) expected &quot;6&quot; but got &quot;5&quot;
  FAIL  A command listener can change the type before the step
  assert_equals: the step runs after the command event, so it sees the type that a listener set (#patch-activation, #steps) expected &quot;6&quot; but got &quot;5&quot;</pre>

  </details>
- `wpt_internal/builtin-commands/events.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Canceling the command event stops every command whose effect is synchronous
    assert_not_equals: positive control: play, not canceled, changes its target at once got disallowed value true
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/builtin-commands/edge-cases.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Removing the target from the command event listener
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;open&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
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

<details markdown="1"><summary>10 passed</summary>

- `builtin-commands/tests/copy.https.html` (34/34 subtests)
- `builtin-commands/tests/details.html` (14/14 subtests)
- `builtin-commands/tests/media.html` (9/9 subtests)
- `builtin-commands/tests/share.optional.https.html` (14/14 subtests)
- `wpt_internal/builtin-commands/details.html`
- `wpt_internal/builtin-commands/fullscreen.html`
- `wpt_internal/builtin-commands/media.html`
- `wpt_internal/builtin-commands/copy.https.html`
- `wpt_internal/builtin-commands/share.optional.https.html`
- `wpt_internal/builtin-commands/idl.html`

</details>

### Memory safety: Not passed

58 tests ran as expected (56 passed, 2 didn't), 6 didn't: New failures: wpt_internal/builtin-commands/events.html, wpt_internal/builtin-commands/edge-cases.https.html, wpt_internal/builtin-commands/print.html, external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html, external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html, external/wpt/html/semantics/the-button-element/command-and-commandfor/fullscreen-behavior.tentative.html

Ran 2026-12-25 01:50 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), in 2.8 minutes.

66 tests: 56 passed, 2 skipped, 2 expected failures, 6 failed.

#### Didn't pass or didn't run

- `wpt_internal/builtin-commands/events.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Canceling the command event stops every command whose effect is synchronous
    assert_not_equals: positive control: play, not canceled, changes its target at once got disallowed value true
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/builtin-commands/edge-cases.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Removing the target from the command event listener
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;open&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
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
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] invoking number input with step-up action increments value
    assert_equals: expected 1 but got 0
  [FAIL] invoking number input with step-up action (case-insensitive) increments value
    assert_equals: expected 1 but got 0
  [FAIL] invoking number input with step-down action decrements value
    assert_equals: expected -1 but got 0
  [FAIL] invoking number input with step-down action (case-insensitive) decrements value
    assert_equals: expected -1 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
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
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/fullscreen-behavior.tentative.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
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
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] invoking audio with toggle-muted action mutes it
    assert_true: expected true got false
  [FAIL] invoking muted audio with toggle-muted action unmutes it
    assert_false: expected false got true
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-video-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS TIMEOUT FAIL.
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

<details markdown="1"><summary>56 passed</summary>

- `wpt_internal/builtin-commands/idl.html`
- `wpt_internal/builtin-commands/details.html`
- `wpt_internal/builtin-commands/share.optional.https.html`
- `wpt_internal/builtin-commands/fullscreen.html`
- `wpt_internal/builtin-commands/media.html`
- `wpt_internal/builtin-commands/copy.https.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-details-element-fragment.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute-dynamic-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggleEvent.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-top-layer-elements-in-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-summary-change-after-rendering.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/closed-details-layout-apis.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-add-summary.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source-commandfor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-content-user-modify.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/modified-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-ax-slot-recalc-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-findstring-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-cq-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-window-find-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-name-exclusivity-fragment-insertion.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-keyboard-activation.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/toggleevent-source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch-content-attribute.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/commandfor-shadow-host.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-close-target-non-dialog-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/generic-eventtarget-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-dispatch-shadow.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-behavior.html`

</details>

### Regressions: Not passed

52 tests ran as expected (50 passed, 2 didn't), 3 didn't: New failures: external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html, external/wpt/html/semantics/the-button-element/command-and-commandfor/fullscreen-behavior.tentative.html, external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html

Ran 2026-12-25 01:50 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), in 2.1 minutes.

55 tests: 50 passed, 2 expected failures, 3 failed.

#### Didn't pass or didn't run

- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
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
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/fullscreen-behavior.tentative.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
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
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] invoking number input with step-up action increments value
    assert_equals: expected 1 but got 0
  [FAIL] invoking number input with step-up action (case-insensitive) increments value
    assert_equals: expected 1 but got 0
  [FAIL] invoking number input with step-down action decrements value
    assert_equals: expected -1 but got 0
  [FAIL] invoking number input with step-down action (case-insensitive) decrements value
    assert_equals: expected -1 but got 0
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

<details markdown="1"><summary>50 passed</summary>

- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-details-element-fragment.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-summary-change-after-rendering.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-content-user-modify.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-name-exclusivity-fragment-insertion.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-keyboard-activation.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-ax-slot-recalc-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute-dynamic-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggleEvent.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-findstring-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source-commandfor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-window-find-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/closed-details-layout-apis.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/modified-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-top-layer-elements-in-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-add-summary.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-cq-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-dispatch-shadow.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/generic-eventtarget-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/toggleevent-source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-close-target-non-dialog-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/commandfor-shadow-host.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch-content-attribute.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=second`

</details>

### Security review: Not passed

- Needs re-review for this update.
- No new parsing beyond ASCII case-insensitive matching of fixed keywords.
- No new IPC: copy and share write (never read) through the existing SystemClipboard, only with transient activation and the clipboard-write permissions policy; password inputs are never copied.
- The new `copied` event carries no clipboard contents and fires only at the button, in the button's own document.
- A print or share button with no commandfor targets only its own node document's document element.
- print now prints a same-process cross-origin iframe's document, as the spec says (and as the browser's print-frame command does); LocalDOMWindow::print() keeps that frame's own sandbox allow-modals and prerendering checks, and the page gains no access to the frame.
- Fullscreen goes through Fullscreen::RequestFullscreen, which keeps the activation and permissions policy checks.

Ran 2026-12-25 01:50 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Passed**: 48/48 proposal tests; web_tests: All 7 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/builtin-commands`.

Ran 2026-12-17 23:19 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 26.7 minutes.

13 tests: 12 passed, 1 skipped.

### Didn't pass or didn't run

- `builtin-commands/tests/fullscreen.html`: **skipped**. Couldn't run in Chrome here: every subtest's precondition failed.
  <details><summary>Log excerpt</summary>

  <pre>PRECONDITION_FAILED  A click from script, without user activation, doesn&#39;t enter fullscreen
  This browser refuses fullscreen requests here.
  PRECONDITION_FAILED  exit-fullscreen does nothing when the target isn&#39;t fullscreen
  This browser refuses fullscreen requests here.
  PRECONDITION_FAILED  toggle-fullscreen enters and leaves fullscreen
  This browser refuses fullscreen requests here.
  PRECONDITION_FAILED  request-fullscreen and exit-fullscreen
  This browser refuses fullscreen requests here.</pre>

  </details>

<details markdown="1"><summary>12 passed</summary>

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

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again.

Ran 2026-12-17 23:19 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 2.8 minutes.

62 tests: 59 passed, 1 expected failure, 2 failed.

### Didn't pass or didn't run

- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] invoking number input with step-up action increments value
    assert_equals: expected 1 but got 0
  [FAIL] invoking number input with step-up action (case-insensitive) increments value
    assert_equals: expected 1 but got 0
  [FAIL] invoking number input with step-down action decrements value
    assert_equals: expected -1 but got 0
  [FAIL] invoking number input with step-down action (case-insensitive) decrements value
    assert_equals: expected -1 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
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
  Harness: the test ran to completion.</pre>

  </details>

<details markdown="1"><summary>59 passed</summary>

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

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-17 23:19 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 1.3 minutes.

55 tests: 53 passed, 2 expected failures.

### Didn't pass or didn't run

- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Unhandled rejection: The play() request was interrupted by a call to pause(). https://goo.gl/LdLk22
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
  Harness: the test ran to completion.</pre>

  </details>

<details markdown="1"><summary>53 passed</summary>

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

<details markdown="1"><summary>21 passed</summary>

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

**Passed**

The patch writer's review against Chromium's security guidelines.

- No new parsing beyond ASCII case-insensitive matching of fixed keywords.
- No new IPC: copy-text and share use the existing SystemClipboard (the path document.execCommand('copy') uses) and only write, never read, and only with transient activation and the clipboard-write permissions policy; password inputs are never copied.
- print calls LocalDOMWindow::print(), which keeps the sandbox allow-modals and prerendering checks, and targets an iframe only when it is a local frame whose origin the button's document can access, so a page can't print a cross-origin frame.
- Fullscreen and media reuse Blink's existing commands with their user-activation and permissions-policy checks.
- Everything runs from the button's activation behavior after the cancelable command event, not during style or layout, and holds no new pointers.
- The new enum values only add branches; the one switch over CommandEventType (HTMLElement::command()) has a default.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/builtin-commands/idl.html`: No change. The patch's tests run with --disable-blink-features=HTMLCommandActionsV2 (patch.json driver_flags).
  - Why: The web test runner turns on HTMLCommandActionsV2, a Chromium test-only feature that Chrome doesn't ship; it makes show-picker, toggle-fullscreen and toggle-muted commands, which idl.html expects to read as "".
  - Spec: builtin-commands spec #keywords and #alt-names: Open UI's longer names are only an alternative.

Config: [confirmed flaky tests](https://github.com/arronei/project-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
