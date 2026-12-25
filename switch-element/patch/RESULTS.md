# Switch element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

0/208 proposal tests; web_tests: 14 tests ran as expected, 5 didn't: New failures: wpt_internal/switch-element/dragging.html, wpt_internal/switch-element/switch-position.html, wpt_internal/switch-element/edge-cases.html, wpt_internal/switch-element/rendering.html, wpt_internal/switch-element/state.html

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

40 tests: 14 passed, 3 skipped, 23 failed.

#### Didn't pass or didn't run

- `switch-element/tests/accessibility.html`: **failed** (0/7 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the role is switch, and the name comes from the label
  assert_equals: #a role expected &quot;switch&quot; but got &quot;generic&quot;
  FAIL  the words on the switch are not its name
  assert_equals: expected &quot;switch&quot; but got &quot;generic&quot;
  FAIL  a switch can have the focus
  assert_equals: expected 0 but got -1
  FAIL  where the name comes from
  assert_equals: precondition: the role (#accessibility): a expected &quot;switch&quot; but got &quot;generic&quot;
  FAIL  the role and the name are the same in both states, and the parts are presentational
  assert_equals: the role should be switch in both states (#accessibility) expected &quot;switch&quot; but got &quot;generic&quot;
  FAIL  aria-checked has no effect on the state
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  a switch needs no attributes to be exposed and focusable
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false</pre>

  </details>
- `wpt_internal/switch-element/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] nested switches
    assert_equals: a switch is not a part expected &quot;none&quot; but got &quot;&quot;
  [FAIL] which part is shown follows changes to the children
    assert_equals: no longer the first expected &quot;none&quot; but got &quot;&quot;
  [FAIL] a state change by script during a drag cancels it
    assert_true: what script set expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/switch-element/switch-position.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] switch-position() is valid wherever a number is
    assert_true: switch-position() is &quot;valid wherever a &lt;number&gt; is valid&quot; (#the-thumb-position): transition-timing-function: cubic-bezier(switch-position(), 0, 1, 1) expected true got false
  [FAIL] switch-position is interpolated by computed value
    assert_approx_equals: the computed value of 3 is 1, so half-way there is 0.5 (#the-thumb-position) expected 0.5 +/- 0.001 but got 1
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/switch-element/dragging.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] dragging toward on turns it on, vertical
    assert_false: toward off expected false got true
  [FAIL] a drag can start anywhere on the switch, also inside a label
    assert_true: pressed on the far end, 150px should turn the switch on: a drag can start anywhere on it (#dragging) expected true got false
  [FAIL] a finger can drag a horizontal switch
    assert_approx_equals: the thumb should follow the finger (#dragging), at point 1 expected 0.25 +/- 0.011 but got 0
  [FAIL] a finger can drag a vertical switch
    assert_approx_equals: the thumb should follow the finger (#dragging), at point 1 expected 0.25 +/- 0.011 but got 0
  [FAIL] a finger that moves across the switch scrolls the page
    assert_true: a finger that moves along it should turn the switch on (#dragging) expected true got false
  [FAIL] a drag ends when the user presses Space
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `switch-element/tests/reftests/unrendered-content.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like unrendered-content-ref.html
  The screenshots differ in 6325 places.</pre>

  </details>
- `switch-element/tests/reftests/parts-as-boxes.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like parts-as-boxes-ref.html
  The screenshots differ in 48240 places.</pre>

  </details>
- `switch-element/tests/reftests/on-off.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  doesn&#39;t look like on-off-ref.html
  The screenshots look the same.</pre>

  </details>
- `switch-element/tests/reftests/on-off-without-color.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  doesn&#39;t look like on-off-without-color-ref.html
  The screenshots look the same.</pre>

  </details>
- `switch-element/tests/reftests/on-off-print.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  doesn&#39;t look like on-off-print-ref.html
  The screenshots look the same.</pre>

  </details>
- `wpt_internal/switch-element/rendering.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] only the first of each part is shown
    assert_equals: a second on expected &quot;none&quot; but got &quot;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `switch-element/tests/reftests/empty-thumb.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like empty-thumb-ref.html
  The screenshots differ in 7307 places.</pre>

  </details>
- `switch-element/tests/reftests/on-off-by-thumb.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  doesn&#39;t look like on-off-by-thumb-ref.html
  The screenshots look the same.</pre>

  </details>
- `switch-element/tests/reftests/accent-color.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  doesn&#39;t look like accent-color-ref.html
  The screenshots look the same.</pre>

  </details>
- `switch-element/tests/switch-position.html`: **failed** (0/15 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  switch-position takes a number
  assert_true: &quot;0&quot; should be valid (#the-thumb-position) expected true got false
  FAIL  the specified value is not clamped
  assert_equals: style should have the property (#the-thumb-position) expected &quot;0.25&quot; but got &quot;&quot;
  FAIL  the computed value is clamped
  assert_array_equals: the computed value should be the specified number, clamped to [0,1], and 0 initially, on any element (#the-thumb-position) expected property 0 to be &quot;1&quot; but got &quot;&quot; (expected array [&quot;1&quot;, &quot;0&quot;, &quot;0.25&quot;, &quot;1&quot;, &quot;0&quot;] got [&quot;&quot;, &quot;&quot;, &quot;&quot;, &quot;&quot;, &quot;&quot;])
  FAIL  switch-position applies to every element and is inherited
  assert_approx_equals: switch-position applies to all elements (#the-thumb-position) expected 0.3 +/- 0.001 but got 0
  FAIL  the default style sheet sets switch-position from the state
  assert_equals: and 1 on one that is on (#the-thumb-position) expected &quot;1,1,1,1,1,1&quot; but got &quot;0,0,0,0,0,0&quot;
  FAIL  the page can set switch-position, which changes only the look
  assert_approx_equals: the page&#39;s rule should win over the default style sheet (#the-thumb-position) expected 0.4 +/- 0.001 but got 0
  FAIL  revert goes back to the thumb position of the state
  assert_approx_equals: precondition: the page&#39;s rule should win (#the-thumb-position) expected 0.4 +/- 0.001 but got 0
  FAIL  switch-position() in switch-position itself is invalid at computed-value time
  assert_approx_equals: precondition: switch-position can be set (#the-thumb-position) expected 0.3 +/- 0.001 but got 0
  FAIL  switch-position() is a number in other properties
  assert_equals: switch-position() is a number, so it can stand for one (#the-thumb-position) expected &quot;0.25&quot; but got &quot;1&quot;
  FAIL  switch-position() is valid wherever a number is
  assert_true: switch-position() is &quot;valid wherever a &lt;number&gt; is valid&quot; (#the-thumb-position): opacity: switch-position() expected true got false
  FAIL  switch-position() takes no arguments
  assert_true: precondition: switch-position() should be valid (#the-thumb-position) expected true got false
  FAIL  switch-position is interpolated by computed value
  assert_approx_equals: half-way from 0.2 to 0.6 is 0.4: the animation type is &quot;by computed value&quot; (#the-thumb-position) expected 0.4 +/- 0.001 but got 0
  FAIL  the transition of switch-position moves every part in step
  assert_equals: precondition: a change of state should start one transition, of switch-position (#the-thumb-position) expected 1 but got 0
  FAIL  the track and the thumb follow switch-position
  assert_equals: the color of the track follows the thumb position, so half-way it should be between the two (#the-thumb-position): rgba(0, 0, 0, 0),rgba(0, 0, 0, 0),rgba(0, 0, 0, 0) expected 3 but got 1
  FAIL  the default transition runs unless the user prefers reduced motion
  assert_equals: precondition: the switch starts at 0 (#the-thumb-position) expected &quot;0&quot; but got &quot;&quot;</pre>

  </details>
- `switch-element/tests/state.html`: **failed** (0/16 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the checked attribute gives the starting state
  assert_array_equals: expected property 0 to be false but got undefined (expected array [false, true, true] got [undefined, undefined, undefined])
  FAIL  the state follows the attribute until it is changed
  assert_true: before a change, the state follows the attribute expected true got undefined
  FAIL  setting checked changes the state and fires no events
  assert_true: expected true got false
  FAIL  pseudo-classes
  assert_true: expected true got false
  FAIL  a disabled fieldset disables a switch
  assert_true: in the legend expected true got false
  FAIL  a clone has the same state
  assert_true: expected true got undefined
  FAIL  the state follows the attribute at once
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  a change by the user or through checked makes the state dirty
  promise_test: Unhandled rejection with value: object &quot;Error: element click intercepted error&quot;
  FAIL  :checked goes by the state and :default by the attribute
  assert_true: :default goes by the attribute, so it should still match (#state) expected true got false
  FAIL  a switch is never indeterminate
  assert_equals: precondition: :checked should follow the state (#state) expected true but got false
  FAIL  a clone copies the state and the dirty flag
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  cloning an ancestor copies the state too
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  moving or removing a switch keeps its state
  assert_true: and match :checked outside the document (#state) expected true got false
  FAIL  which switches are disabled
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  script can change a disabled switch
  assert_true: and both pseudo-classes should match (#state) expected true got false
  FAIL  a browser that restores a checkbox restores a switch
  promise_test: Unhandled rejection with value: object &quot;TypeError: Right-hand side of &#39;instanceof&#39; is not an object&quot;</pre>

  </details>
- `switch-element/tests/rendering.html`: **failed** (0/31 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  on is at the right in left-to-right text
  assert_less_than: off: nearer to the left (#edge-direction) expected a number less than 0 but got 41.484375
  FAIL  on is at the end of the line in other directions
  assert_true: expected true got false
  FAIL  the switch keeps its size when the state changes
  assert_true: expected true got false
  FAIL  only the side for the current state shows, even when it is longer than the thumb
  assert_array_equals: expected property 0 to be &quot;0&quot; but got &quot;1&quot; (expected array [&quot;0&quot;, &quot;1&quot;] got [&quot;1&quot;, &quot;1&quot;])
  FAIL  the thumb shows the content for the current state
  assert_array_equals: expected property 0 to be &quot;0&quot; but got &quot;1&quot; (expected array [&quot;0&quot;, &quot;1&quot;] got [&quot;1&quot;, &quot;1&quot;])
  FAIL  the content is beside the thumb, not under it
  assert_greater_than: on: room for the thumb expected a number greater than 24.5 but got 2.359375
  FAIL  a switch is never wider than its container
  assert_true: expected true got false
  FAIL  only the first of each part is shown
  assert_equals: a second on expected &quot;none&quot; but got &quot;inline&quot;
  FAIL  switch-position can be set, and switch-position() reads it
  assert_equals: expected &quot;25px&quot; but got &quot;0px&quot;
  FAIL  switch-position can be animated
  assert_equals: expected 1 but got 0
  FAIL  an empty switch is drawn, and its states differ
  assert_greater_than: an empty switch has a size expected a number greater than 0 but got 0
  FAIL  on is at the end of the line in every writing mode and direction
  assert_less_than: in horizontal-tb ltr, the thumb of a switch that is off should be at the left (#edge-direction) expected a number less than 0 but got 2
  FAIL  both sides are as long as the whole switch, in the same place
  assert_approx_equals: and so should the off side, although its content is shorter (#anatomy): left expected 8 +/- 0.5 but got 113.765625
  FAIL  both sides are as high as the whole switch in horizontal-tb
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  both sides are as high as the whole switch in vertical-rl
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  the thumb stays behind what the page puts over the switch
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  the thumb is in front of the sides
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  the thumb is in front of the sides also when it comes first in the switch
  assert_equals: precondition: half-way, both sides should be seen (#animation) expected &quot;0.5&quot; but got &quot;1&quot;
  FAIL  the shorter content is centered beside the thumb
  assert_approx_equals: &quot;the shorter content is centered in its side&quot;, in the space beside the thumb (#edge-side-widths, #anatomy): #a expected 111.3203125 +/- 10 but got 18.671875
  FAIL  the content is beside the thumb in every writing mode and direction
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  the switch is wide enough for the longer side plus the thumb, whichever that is
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  content that doesn&#39;t fit doesn&#39;t wrap
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  text directly inside a switch is not rendered
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  the first child of each kind is used, also when the children change
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  ::slider-thumb parses
  assert_true: ::slider-thumb should parse (#parts) expected true got false
  FAIL  the content of the thumb
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  only the first on and the first off in a thumb are used
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  a sliding track, as in the example
  assert_approx_equals: the thumb travels 100% - 1.5em, which is 170px (#example-sliding): 0 expected 0 +/- 0.5 but got 51.859375
  FAIL  a switch is inline
  assert_greater_than: precondition: a switch with no content should have a minimum size (#edge-empty) expected a number greater than 0 but got 0
  FAIL  a page can restyle every part
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  ::slider-thumb exists only when there is no thumb element
  assert_greater_than_equal: precondition: without a thumb element, ::slider-thumb should be the thumb (#parts) expected a number greater than or equal to 200 but got 0</pre>

  </details>
- `switch-element/tests/idl.html`: **failed** (0/14 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the elements have their interfaces
  HTMLSwitchElement is not defined
  FAIL  the parser keeps the parts inside the switch
  promise_test: Unhandled rejection with value: object &quot;ReferenceError: HTMLSwitchElement is not defined&quot;
  FAIL  defaultChecked, disabled, and name reflect
  assert_false: defaultChecked expected false got undefined
  FAIL  value is &quot;on&quot; when there is no value attribute
  assert_equals: expected (string) &quot;on&quot; but got (undefined) undefined
  FAIL  form and labels
  assert_equals: expected (object) Element node &lt;form id=&quot;f&quot;&gt;&lt;switch id=&quot;a&quot;&gt;&lt;/switch&gt;&lt;/form&gt; but got (undefined) undefined
  FAIL  a switch is in form.elements
  assert_array_equals: lengths differ, expected array [Element node &lt;switch name=&quot;wifi&quot; id=&quot;s&quot;&gt;&lt;/switch&gt;] length 1, got [] length 0
  FAIL  custom validity
  assert_true: expected true got undefined
  FAIL  the interface objects, whose constructors throw when called directly
  assert_equals: HTMLSwitchElement should be exposed on Window (#idl, #parts) expected &quot;function&quot; but got &quot;undefined&quot;
  FAIL  the members of the interfaces
  HTMLSwitchElement is not defined
  FAIL  the attributes convert what they are set to
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  labels is a live NodeList
  assert_true: labels should be a NodeList (#idl) expected true got false
  FAIL  the validation members
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  the setters run custom element reactions, and a defined class can be constructed
  HTMLSwitchElement is not defined
  FAIL  SVG&#39;s switch element stays as it is
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false</pre>

  </details>
- `switch-element/tests/forms.html`: **failed** (0/13 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a switch that is on is submitted, and one that is off is not
  assert_equals: expected &quot;a=on&amp;c=dark&amp;a=2&amp;e=on&quot; but got &quot;&quot;
  FAIL  switches are submitted in tree order with the other controls
  assert_equals: expected &quot;a=1&amp;b=on&amp;c=3&quot; but got &quot;a=1&amp;c=3&quot;
  FAIL  switches with the same name are not a group
  assert_true: expected true got undefined
  FAIL  a reset goes back to the checked attribute
  assert_true: expected true got undefined
  FAIL  after a reset, the state follows the attribute again
  assert_true: expected true got undefined
  FAIL  which switches are submitted, and with what value
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  the state is submitted, not the attribute
  assert_equals: and on (#forms) expected &quot;s=on&quot; but got &quot;&quot;
  FAIL  a real submission has the switches in tree order
  assert_equals: a real submission should have the switches that are on, in tree order with the other controls (#forms) expected &quot;?wifi=on&amp;q=1&amp;theme=dark&amp;go=1&quot; but got &quot;?q=1&amp;go=1&quot;
  FAIL  the form owner
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  the parser sets the form owner
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  a switch is a listed element
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  which switches a reset resets, and when
  assert_equals: precondition: every switch was changed (#idl) expected &quot;01001&quot; but got &quot;11111&quot;
  FAIL  constraint validation
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false</pre>

  </details>
- `switch-element/tests/dragging.html`: **failed** (0/42 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  dragging toward on turns it on, left to right
  assert_true: toward on expected true got undefined
  FAIL  dragging toward on turns it on, right to left
  assert_true: toward on expected true got undefined
  FAIL  dragging toward on turns it on, vertical
  assert_true: toward on expected true got undefined
  FAIL  letting go on the side it came from changes nothing and fires no click
  assert_false: expected false got undefined
  FAIL  the thumb follows the pointer, and the state changes when it is let go
  assert_false: the state waits until the pointer is let go expected false got undefined
  FAIL  canceling the click cancels a drag
  assert_false: expected false got undefined
  FAIL  a disabled switch can not be dragged
  assert_false: expected false got undefined
  FAIL  the state and the events wait for the release
  assert_array_equals: while the thumb follows the pointer, the state should stay as it was, and no click, input, or change should fire (#dragging) expected property 0 to be &quot;false,false,0,true&quot; but got &quot;,false,0,false&quot; (expected array [&quot;false,false,0,true&quot;, &quot;false,false,0,true&quot;, &quot;false,false,0,true&quot;] got [&quot;,false,0,false&quot;, &quot;,false,0,false&quot;, &quot;,false,0,false&quot;])
  FAIL  a drag released inside the switch fires one click, the same as a press does
  assert_true: precondition: the drag should turn the switch on (#dragging) expected true got undefined
  FAIL  a drag released outside the switch fires one click, the same as a press does
  assert_true: precondition: the drag should turn the switch on (#dragging) expected true got undefined
  FAIL  a drag goes on when the pointer leaves the switch
  assert_approx_equals: a drag lasts &quot;also when the pointer leaves the switch&quot;, so the thumb should still follow the pointer (#dragging) expected 0.75 +/- 0.011 but got 0
  FAIL  a drag back to the start, released inside the switch, fires no click anywhere
  assert_approx_equals: precondition: the thumb should follow the pointer (#dragging) expected 0.75 +/- 0.011 but got 0
  FAIL  a drag back to the start, released outside the switch, fires no click anywhere
  assert_approx_equals: precondition: the thumb should follow the pointer (#dragging) expected 0.75 +/- 0.011 but got 0
  FAIL  movement across the inline axis is not a drag
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  a press that starts elsewhere is not a drag
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  a drag can start anywhere on the switch, also inside a label
  assert_true: pressed on the thumb, 150px should turn the switch on: a drag can start anywhere on it (#dragging) expected true got false
  FAIL  a press right after a drag works as usual
  assert_array_equals: the drag should turn the switch on (#dragging) lengths differ, expected array [&quot;click s true&quot;] length 1, got [] length 0
  FAIL  canceling the click after a drag puts the thumb and the state back
  assert_approx_equals: precondition: the thumb should follow the pointer (#dragging) expected 0.75 +/- 0.011 but got 0
  FAIL  a drag ends when the switch is disabled
  assert_approx_equals: precondition: the thumb should follow the pointer (#dragging) expected 0.25 +/- 0.011 but got 0
  FAIL  a drag ends when a fieldset around the switch is disabled
  assert_approx_equals: precondition: the thumb should follow the pointer (#dragging) expected 0.25 +/- 0.011 but got 0
  FAIL  a drag ends when the switch is removed
  assert_approx_equals: precondition: the thumb should follow the pointer (#dragging) expected 0.25 +/- 0.011 but got 0
  FAIL  a drag ends when the switch is removed and put back at once
  assert_approx_equals: precondition: the thumb should follow the pointer (#dragging) expected 0.25 +/- 0.011 but got 0
  FAIL  a drag ends when script turns the switch on
  assert_approx_equals: precondition: the thumb should follow the pointer (#dragging) expected 0.25 +/- 0.011 but got 0
  FAIL  a drag ends when script turns the switch on and off again at once
  assert_approx_equals: precondition: the thumb should follow the pointer (#dragging) expected 0.25 +/- 0.011 but got 0
  FAIL  a drag ends when script adds the checked attribute, which turns the switch on
  assert_approx_equals: precondition: the thumb should follow the pointer (#dragging) expected 0.25 +/- 0.011 but got 0
  FAIL  a drag ends when script clicks the switch
  assert_approx_equals: precondition: the thumb should follow the pointer (#dragging) expected 0.25 +/- 0.011 but got 0
  FAIL  a drag ends when a form reset turns the switch on
  assert_approx_equals: precondition: the thumb should follow the pointer (#dragging) expected 0.25 +/- 0.011 but got 0
  FAIL  a drag goes on when script sets checked to the state the switch has
  assert_approx_equals: a drag ends when the checkedness is changed, and it isn&#39;t when script sets checked to the state the switch has, so the thumb should still follow the pointer (#dragging), at point 1 expected 0.25 +/- 0.011 but got 0
  FAIL  a drag goes on when a form reset leaves the state as it is
  assert_approx_equals: a drag ends when the checkedness is changed, and it isn&#39;t when a form reset leaves the state as it is, so the thumb should still follow the pointer (#dragging), at point 1 expected 0.25 +/- 0.011 but got 0
  FAIL  a drag goes on when script adds the checked attribute, and the state is dirty
  assert_approx_equals: a drag ends when the checkedness is changed, and it isn&#39;t when script adds the checked attribute, and the state is dirty, so the thumb should still follow the pointer (#dragging), at point 1 expected 0.25 +/- 0.011 but got 0
  FAIL  the middle button doesn&#39;t drag the thumb
  assert_array_equals: precondition: the middle button should be pressed on the switch lengths differ, expected array [1] length 1, got [] length 0
  FAIL  the right button doesn&#39;t drag the thumb
  assert_array_equals: precondition: the right button should be pressed on the switch lengths differ, expected array [2] length 1, got [] length 0
  FAIL  dragging the thumb of a switch in a draggable element doesn&#39;t start a drag and drop
  assert_approx_equals: so the thumb should follow the pointer (#dragging), at point 1 expected 0.25 +/- 0.011 but got 0
  FAIL  dragging the thumb of a switch that is draggable itself doesn&#39;t start a drag and drop
  assert_approx_equals: so the thumb should follow the pointer (#dragging), at point 1 expected 0.25 +/- 0.011 but got 0
  FAIL  dragging the thumb of a switch with a picture in its thumb doesn&#39;t start a drag and drop
  assert_approx_equals: so the thumb should follow the pointer (#dragging), at point 1 expected 0.25 +/- 0.011 but got 0
  FAIL  dragging the thumb of a switch in selected text doesn&#39;t start a drag and drop
  assert_approx_equals: so the thumb should follow the pointer (#dragging), at point 1 expected 0.25 +/- 0.011 but got 0
  FAIL  the thumb of a disabled switch doesn&#39;t follow the pointer
  assert_approx_equals: precondition: the thumb of an enabled switch should follow the pointer (#dragging), at point 1 expected 0.45 +/- 0.011 but got 0
  FAIL  a finger can drag a horizontal switch
  assert_equals: precondition: the pointer should have rested at every point:  expected 3 but got 0
  FAIL  a finger can drag a vertical switch
  assert_equals: precondition: the pointer should have rested at every point:  expected 3 but got 0
  FAIL  a finger that moves across the switch scrolls the page
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  when the pointer is canceled, the state stays as it is
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  a drag ends when the user presses Space
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false</pre>

  </details>
- `switch-element/tests/drag-position.html`: **failed** (0/33 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the thumb position changes by the distance moved, divided by the distance the thumb travels
  assert_approx_equals: the thumb position should be where it was plus the distance moved along the inline axis divided by the 200px that the thumb travels (#dragging), at point 1 expected 0.25 +/- 0.011 but got 0
  FAIL  the thumb position stays between 0 and 1
  assert_approx_equals: the thumb position should stay between 0 and 1, and still count from where the pointer was pressed (#dragging), at point 1 expected 0.25 +/- 0.011 but got 0
  FAIL  a drag of a switch that is on starts from 1
  assert_approx_equals: the thumb of a switch that is on should start from 1 (#dragging), at point 1 expected 0.75 +/- 0.011 but got 0
  FAIL  a drag starts from the thumb position that the page&#39;s own style gives
  assert_approx_equals: precondition: the page puts the thumb at 0.25 (#the-thumb-position) expected 0.25 +/- 0.001 but got 0
  FAIL  a drag can start while the thumb is still moving
  assert_approx_equals: a drag that starts while the thumb is moving should start from where it is then (#dragging), at point 1 expected 0.3 +/- 0.011 but got 0
  FAIL  a drag starts from where the thumb was when the pointer was pressed
  assert_less_than: precondition: the thumb should have only started to move when the pointer was pressed (#the-thumb-position) expected a number but got a &quot;undefined&quot;
  FAIL  off, and released at 0.5: on
  assert_approx_equals: precondition: the thumb should be where the pointer took it (#dragging) expected 0.5 +/- 0.001 but got 0
  FAIL  off, and released at 0.49: off
  assert_approx_equals: precondition: the thumb should be where the pointer took it (#dragging) expected 0.49 +/- 0.001 but got 0
  FAIL  on, and released at 0.5: on
  assert_approx_equals: precondition: the thumb should be where the pointer took it (#dragging) expected 0.5 +/- 0.001 but got 0
  FAIL  on, and released at 0.49: off
  assert_approx_equals: precondition: the thumb should be where the pointer took it (#dragging) expected 0.49 +/- 0.001 but got 0
  FAIL  every part of the switch follows a drag
  assert_approx_equals: the on side, the off side, the content of the thumb, and the box of the thumb should follow the drag (#the-thumb-position), at point 1 expected 0.25 +/- 0.011 but got 1
  FAIL  a drag overrides an important declaration
  assert_approx_equals: during a drag the user agent overrides switch-position &quot;above every declaration&quot;, also an important one (#the-thumb-position), at point 1 expected 0.2 +/- 0.011 but got 0
  FAIL  a drag overrides an important declaration in the style attribute
  assert_approx_equals: precondition: the style attribute puts the thumb at 0.1 (#the-thumb-position) expected 0.1 +/- 0.001 but got 0
  FAIL  during a drag there is no transition
  assert_approx_equals: the override is &quot;without the transition&quot;, so the thumb should be where the pointer is at once (#the-thumb-position), at point 1 expected 0.25 +/- 0.011 but got 0
  FAIL  after a drag that turns the switch on, the thumb moves on from where it was released
  assert_approx_equals: precondition: the thumb should be where the pointer took it (#dragging) expected 0.75 +/- 0.011 but got 0
  FAIL  after a drag that changes nothing, the thumb moves on from where it was released
  assert_approx_equals: precondition: the thumb should be where the pointer took it (#dragging) expected 0.25 +/- 0.011 but got 0
  FAIL  the thumb follows the pointer in horizontal-tb ltr
  assert_approx_equals: the thumb should follow the pointer toward the end of the line (#dragging, #edge-direction), at point 1 expected 0.25 +/- 0.011 but got 0
  FAIL  the thumb follows the pointer in horizontal-tb rtl
  assert_approx_equals: the thumb should follow the pointer toward the end of the line (#dragging, #edge-direction), at point 1 expected 0.25 +/- 0.011 but got 0
  FAIL  the thumb follows the pointer in vertical-rl ltr
  assert_approx_equals: the thumb should follow the pointer toward the end of the line (#dragging, #edge-direction), at point 1 expected 0.25 +/- 0.011 but got 0
  FAIL  the thumb follows the pointer in vertical-rl rtl
  assert_approx_equals: the thumb should follow the pointer toward the end of the line (#dragging, #edge-direction), at point 1 expected 0.25 +/- 0.011 but got 0
  FAIL  the thumb follows the pointer in vertical-lr ltr
  assert_approx_equals: the thumb should follow the pointer toward the end of the line (#dragging, #edge-direction), at point 1 expected 0.25 +/- 0.011 but got 0
  FAIL  the thumb follows the pointer in vertical-lr rtl
  assert_approx_equals: the thumb should follow the pointer toward the end of the line (#dragging, #edge-direction), at point 1 expected 0.25 +/- 0.011 but got 0
  FAIL  the thumb follows the pointer in sideways-rl ltr
  assert_approx_equals: the thumb should follow the pointer toward the end of the line (#dragging, #edge-direction), at point 1 expected 0.25 +/- 0.011 but got 0
  FAIL  the thumb follows the pointer in sideways-rl rtl
  assert_approx_equals: the thumb should follow the pointer toward the end of the line (#dragging, #edge-direction), at point 1 expected 0.25 +/- 0.011 but got 0
  FAIL  the thumb follows the pointer in sideways-lr ltr
  assert_approx_equals: the thumb should follow the pointer toward the end of the line (#dragging, #edge-direction), at point 1 expected 0.25 +/- 0.011 but got 0
  FAIL  the thumb follows the pointer in sideways-lr rtl
  assert_approx_equals: the thumb should follow the pointer toward the end of the line (#dragging, #edge-direction), at point 1 expected 0.25 +/- 0.011 but got 0
  FAIL  the distance the thumb travels doesn&#39;t include padding and border
  assert_approx_equals: the thumb travels 140px inside the border and the padding, and should follow the pointer (#dragging), at point 1 expected 0.25 +/- 0.011 but got 0
  FAIL  the thumb stays under the pointer when the page&#39;s style changes how far it travels
  assert_approx_equals: the page&#39;s style makes the thumb travel 160px, so 40px of movement is 0.25, and the thumb stays under the pointer (#dragging) expected 40 +/- 2 but got 0
  FAIL  the thumb stays under the pointer when the page moves it with translate
  assert_approx_equals: the travel is &quot;the distance between where it is drawn at 0 and at 1, whatever the page&#39;s style&quot;, here with translate, so the thumb should stay under the pointer (#dragging) expected 40 +/- 2 but got 0
  FAIL  the thumb stays under the pointer in a switch that is drawn larger, with scale
  assert_approx_equals: precondition: the switch should be drawn at twice its size expected 480 +/- 1 but got 0
  FAIL  the thumb stays under the pointer in a switch that is drawn larger, with zoom
  assert_approx_equals: precondition: the switch should be drawn at twice its size expected 480 +/- 1 but got 0
  FAIL  a switch with no thumb element can be dragged too
  assert_approx_equals: a thumb that the user agent draws should follow the pointer as an element does (#dragging, #parts), at point 1 expected 0.25 +/- 0.011 but got 0
  FAIL  a switch whose thumb doesn&#39;t travel can be clicked but not dragged
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false</pre>

  </details>
- `switch-element/tests/activation.html`: **failed** (0/28 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a click changes the state, then fires click, input, and change
  promise_test: Unhandled rejection with value: object &quot;Error: element click intercepted error&quot;
  FAIL  a click on the content changes the state
  assert_true: expected true got undefined
  FAIL  canceling the click puts the state back
  assert_false: expected false got undefined
  FAIL  stopping the click&#39;s propagation does not stop the events
  assert_true: expected true got undefined
  FAIL  Space changes the state
  assert_equals: expected Element node &lt;switch id=&quot;s&quot;&gt;&lt;/switch&gt; but got Element node &lt;body&gt;
  FAIL  Enter submits the form and leaves the state alone
  assert_array_equals: lengths differ, expected array [&quot;b&quot;] length 1, got [] length 0
  FAIL  a click on a label changes the state once
  assert_true: around it expected true got undefined
  FAIL  a click on a switch inside its label changes the state once
  promise_test: Unhandled rejection with value: object &quot;Error: element click intercepted error&quot;
  FAIL  a disabled switch does nothing
  promise_test: Unhandled rejection with value: object &quot;Error: element click intercepted error&quot;
  FAIL  a click listener sees the new state
  promise_test: Unhandled rejection with value: object &quot;Error: element click intercepted error&quot;
  FAIL  canceling the click puts the dirty flag back too
  promise_test: Unhandled rejection with value: object &quot;Error: element click intercepted error&quot;
  FAIL  canceling the click goes back to the state from before it, whatever a listener set
  assert_false: canceling should set the state back to what it was before the click, whatever a listener did (#activation) expected false got true
  FAIL  the click can be canceled anywhere on its path
  assert_false: a listener on window can cancel the click (#activation) expected false got undefined
  FAIL  a click listener can change the state, and input and change still fire
  assert_array_equals: and input and change should still fire, because the activation behavior only fires them (#activation) lengths differ, expected array [&quot;click s true&quot;, &quot;input s false&quot;, &quot;change s false&quot;] length 3, got [&quot;click s undefined&quot;] length 1
  FAIL  what kind of events input and change are
  assert_array_equals: input should bubble and be composed, and change should bubble and not be composed; both are plain events that can&#39;t be canceled (#activation) lengths differ, expected array [&quot;input Event true true false s&quot;, &quot;change Event true false false s&quot;] length 2, got [] length 0
  FAIL  the events of a click and of Space are trusted
  promise_test: Unhandled rejection with value: object &quot;Error: element click intercepted error&quot;
  FAIL  a switch in a shadow tree
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  a click on a switch that is not connected changes the state and fires no input or change
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  a switch that a listener removes
  assert_true: a switch that a click listener removes should keep its new state (#activation) expected true got undefined
  FAIL  which events from script activate a switch
  assert_true: a click MouseEvent from script should activate the switch (#activation; DOM, dispatch) expected true got undefined
  FAIL  Space works when the key is released
  assert_array_equals: until Space is released, nothing should have changed (#activation) lengths differ, expected array [false, 0] length 2, got [] length 0
  FAIL  Enter presses the default button of the form
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  Enter does what it does on a checkbox when the default button is disabled
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  Enter does nothing in a form with no submit button, or with no form
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  a switch doesn&#39;t block implicit submission from a text field
  assert_array_equals: a switch is not a field that blocks implicit submission, so Enter in the one text field should submit the form, with the switch (#forms; HTML, implicit submission) expected property 0 to be &quot;s=1&quot; but got &quot;&quot; (expected array [&quot;s=1&quot;] got [&quot;&quot;])
  FAIL  the user can not change a switch in a disabled fieldset
  promise_test: Unhandled rejection with value: object &quot;Error: element click intercepted error&quot;
  FAIL  Tab reaches a switch, and skips a disabled one
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false
  FAIL  a click on interactive content in a label is not for the switch
  assert_true: precondition: a &lt;switch&gt; should be an HTMLSwitchElement (#idl) expected true got false</pre>

  </details>
- `switch-element/tests/reftests/ellipsis.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  doesn&#39;t look like ellipsis-ref.html
  The screenshots look the same.</pre>

  </details>
- `wpt_internal/switch-element/state.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a browser that restores a checkbox restores a switch
    assert_true: a switch that the user turned on should be on again (#state) expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/switch-element/manual/dragging-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/switch-element/manual/appearance-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/switch-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>14 passed</summary>

- `wpt_internal/switch-element/reftests/on-off-print.html`
- `wpt_internal/switch-element/reftests/accent-color.html`
- `wpt_internal/switch-element/reftests/on-off.html`
- `wpt_internal/switch-element/reftests/on-off-without-color.html`
- `wpt_internal/switch-element/reftests/on-off-by-thumb.html`
- `wpt_internal/switch-element/reftests/ellipsis.html`
- `wpt_internal/switch-element/reftests/parts-as-boxes.html`
- `wpt_internal/switch-element/reftests/empty-thumb.html`
- `wpt_internal/switch-element/reftests/unrendered-content.html`
- `wpt_internal/switch-element/forms.html`
- `wpt_internal/switch-element/accessibility.html`
- `wpt_internal/switch-element/activation.html`
- `wpt_internal/switch-element/drag-position.html`
- `wpt_internal/switch-element/idl.html`

</details>

### Memory safety: Not passed

260 tests ran as expected, 8 didn't: 1 of them also fail without the feature. New failures: wpt_internal/switch-element/dragging.html, wpt_internal/switch-element/switch-position.html, wpt_internal/switch-element/rendering.html, wpt_internal/switch-element/edge-cases.html, wpt_internal/switch-element/state.html

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

326 tests: 257 passed, 58 skipped, 2 unexpected pass, 2 expected failures, 1 known failure, 1 flaky, 5 failed.

#### Didn't pass or didn't run

- `wpt_internal/switch-element/state.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a browser that restores a checkbox restores a switch
    assert_true: a switch that the user turned on should be on again (#state) expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/switch-element/dragging.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] dragging toward on turns it on, right to left
    assert_false: toward off expected false got true
  [FAIL] dragging toward on turns it on, vertical
    assert_false: toward off expected false got true
  [FAIL] a drag can start anywhere on the switch, also inside a label
    assert_true: pressed on the far end, 150px should turn the switch on: a drag can start anywhere on it (#dragging) expected true got false
  [FAIL] a finger can drag a horizontal switch
    assert_approx_equals: the thumb should follow the finger (#dragging), at point 1 expected 0.25 +/- 0.011 but got 0
  [FAIL] a finger can drag a vertical switch
    assert_approx_equals: the thumb should follow the finger (#dragging), at point 1 expected 0.25 +/- 0.011 but got 0
  [FAIL] a finger that moves across the switch scrolls the page
    assert_true: a finger that moves along it should turn the switch on (#dragging) expected true got false
  [FAIL] a drag ends when the user presses Space
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;</pre>

  </details>
- `wpt_internal/switch-element/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] nested switches
    assert_equals: a switch is not a part expected &quot;none&quot; but got &quot;&quot;
  [FAIL] which part is shown follows changes to the children
    assert_equals: no longer the first expected &quot;none&quot; but got &quot;&quot;
  [FAIL] a state change by script during a drag cancels it
    assert_true: what script set expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/switch-element/rendering.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] only the first of each part is shown
    assert_equals: a second on expected &quot;none&quot; but got &quot;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/switch-element/switch-position.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] switch-position() is valid wherever a number is
    assert_true: switch-position() is &quot;valid wherever a &lt;number&gt; is valid&quot; (#the-thumb-position): transition-timing-function: cubic-bezier(switch-position(), 0, 1, 1) expected true got false
  [FAIL] switch-position is interpolated by computed value
    assert_approx_equals: the computed value of 3 is 1, so half-way there is 0.5 (#the-thumb-position) expected 0.5 +/- 0.001 but got 1
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-transitions/crashtests/interrupted-currentcolor-transition.html`: **flaky** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT (alone: TIMEOUT TIMEOUT PASS)). Timed out in the run of every patch together; passed when run again with fewer tests at once.
- `external/wpt/css/css-values/tree-counting/sibling-function-container-query.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [7336:43856:1225/120403.127:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::MediaQueryFeatureExpNode::Name [0x7ff6e73f0847+167]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::EvalFeature [0x7ff6e73eda0c+86c]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::Eval [0x7ff6e73d2a1e+2ee]</pre>

  </details>
- `external/wpt/css/css-transitions/properties-value-inherit-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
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
- `external/wpt/css/css-transitions/transition-events-with-document-change.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT).
- `external/wpt/css/css-transitions/transitioncancel-002.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT).
- `external/wpt/css/css-transitions/transition-property-032-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-040-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-011-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-031-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-010-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-039-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-010-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-013-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-007-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-022-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-017-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-041-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-042-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-006-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-015-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/switch-element/manual/dragging-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/switch-element/manual/appearance-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/switch-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-043-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-008-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-006-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-014-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-037-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-036-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-delay-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-021-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-026-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-045-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-023-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-027-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-018-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-034-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-005-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-duration-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-029-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-delay-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-009-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-035-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-033-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-030-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-028-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-019-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-duration-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-038-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-016-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-005-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-duration-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-025-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-012-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-044-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-024-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-020-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-delay-000-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>257 passed</summary>

- `external/wpt/css/css-transitions/starting-style-rule-basic.html`
- `external/wpt/css/css-transitions/after-change-style-inherited-try-fallback.html`
- `external/wpt/css/css-transitions/changing-while-transition-004.html`
- `external/wpt/css/css-transitions/transition-remove-and-change-immediate.html`
- `external/wpt/css/css-transitions/starting-style-revert-layer-cascade.html`
- `external/wpt/css/css-transitions/ua-important-003.tentative.html`
- `external/wpt/css/css-transitions/animations/change-duration-during-transition.html`
- `external/wpt/css/css-transitions/animations/text-shadow-interpolation.html`
- `external/wpt/css/css-transitions/animations/color-transition-premultiplied.html`
- `external/wpt/css/css-transitions/animations/vertical-align-composition.html`
- `external/wpt/css/css-transitions/animations/vertical-align-interpolation.html`
- `external/wpt/css/css-transitions/animations/transition-timing-function.html`
- `external/wpt/css/css-transitions/animations/text-shadow-composition.html`
- `external/wpt/css/css-transitions/animations/z-index-interpolation.html`
- `external/wpt/css/css-transitions/animations/animate-with-color-mix.html`
- `external/wpt/css/css-transitions/animations/transition-end-event-shorthands.html`
- `external/wpt/css/css-transitions/animations/move-after-transition.html`
- `external/wpt/css/css-transitions/animations/animate-with-color-mix-variadic.html`
- `external/wpt/css/css-transitions/events-008.html`
- `external/wpt/css/css-transitions/CSSTransition-finished.tentative.html`
- `external/wpt/css/css-transitions/historical.html`
- `external/wpt/css/css-transitions/KeyframeEffect-setKeyframes.tentative.html`
- `external/wpt/css/css-transitions/non-rendered-element-004.tentative.html`
- `external/wpt/css/css-transitions/inheritance.html`
- `external/wpt/css/css-transitions/CSSTransition-ready.tentative.html`
- `external/wpt/css/css-transitions/transition-property-001.html`
- `external/wpt/css/css-transitions/display-none-transition-finished.html`
- `external/wpt/css/css-transitions/inherit-height-transition.html`
- `external/wpt/css/css-transitions/starting-of-transitions-001.html`
- `external/wpt/css/css-transitions/zero-duration-multiple-transition.html`
- `external/wpt/css/css-transitions/properties-value-002.html`
- `external/wpt/css/css-transitions/Document-getAnimations.tentative.html`
- `external/wpt/css/css-transitions/currentcolor-animation-001.html`
- `external/wpt/css/css-transitions/crashtests/size-container-transition-crash.html`
- `external/wpt/css/css-transitions/crashtests/clear-duration-in-transitionend.html`
- `external/wpt/css/css-transitions/crashtests/delete-image-set.html`
- `external/wpt/css/css-transitions/crashtests/transition-large-word-spacing-001.html`
- `external/wpt/css/css-transitions/crashtests/transition-during-style-attr-mutation.html`
- `external/wpt/css/css-transitions/crashtests/transition-shape-outside-crash.html`
- `external/wpt/css/css-transitions/crashtests/firefox-bug-1941855.html`
- `external/wpt/css/css-transitions/crashtests/transition-var-gradient-crash.html`
- `external/wpt/css/css-transitions/crashtests/retarget-overlay-anchor-reattach-crash.html`
- `external/wpt/css/css-transitions/crashtests/transition-transform-translate-calculated-length-crash.html`
- `external/wpt/css/css-transitions/crashtests/transition-asan.html`
- `external/wpt/css/css-transitions/properties-value-implicit-001.html`
- `external/wpt/css/css-transitions/display-none-no-animations.html`
- `external/wpt/css/css-transitions/inherit-background-color-transition.html`
- `external/wpt/css/css-transitions/properties-value-inherit-002.html`
- `external/wpt/css/css-transitions/CSSTransition-currentTime.tentative.html`
- `external/wpt/css/css-transitions/retargetted-transition-with-box-sizing.html`
- `external/wpt/css/css-transitions/KeyframeEffect-target.tentative.html`
- `external/wpt/css/css-transitions/transition-important.html`
- `external/wpt/css/css-transitions/starting-style-adjustment.html`
- `external/wpt/css/css-transitions/transition-duration-shorthand.html`
- `external/wpt/css/css-transitions/properties-value-001.html`
- `external/wpt/css/css-transitions/transition-delay-001.html`
- `external/wpt/css/css-transitions/transition-001.html`
- `external/wpt/css/css-transitions/display-none-exit-transition-not-cancelled.tentative.html`
- `external/wpt/css/css-transitions/starting-style-first-letter-crash.html`
- `external/wpt/css/css-transitions/render-blocking/no-transition-from-ua-to-blocking-stylesheet.html`
- `external/wpt/css/css-transitions/CSSTransition-not-canceling.tentative.html`
- `external/wpt/css/css-transitions/color-mix-interrupted-transition-serialization.tentative.html`
- `external/wpt/css/css-transitions/events-004.html`
- `external/wpt/css/css-transitions/parsing/starting-style-parsing.html`
- `external/wpt/css/css-transitions/parsing/transition-duration-valid.html`
- `external/wpt/css/css-transitions/parsing/transition-property-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-delay-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-property-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-delay-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-duration-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-timing-function-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-duration-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-valid.html`
- `external/wpt/css/css-transitions/parsing/transition-property-valid.html`
- `external/wpt/css/css-transitions/parsing/transition-behavior.html`
- `external/wpt/css/css-transitions/parsing/transition-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-delay-valid.html`
- `external/wpt/css/css-transitions/parsing/transition-timing-function-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-shorthand.html`
- `external/wpt/css/css-transitions/parsing/transition-timing-function-valid.html`
- `external/wpt/css/css-transitions/transitionevent-interface.html`
- `external/wpt/css/css-transitions/currentcolor-interrupted-transition.html`
- `external/wpt/css/css-transitions/shadow-root-insertion.html`
- `external/wpt/css/css-transitions/transitioncancel-001.html`
- `external/wpt/css/css-transitions/KeyframeEffect-getKeyframes.tentative.html`
- `external/wpt/css/css-transitions/transition-behavior-events.html`
- `external/wpt/css/css-transitions/KeyframeEffect-getKeyframes-width-and-height-transition.tentative.html`
- `external/wpt/css/css-transitions/CSSTransition-startTime.tentative.html`
- `external/wpt/css/css-transitions/transition-base-response-003.html`
- `external/wpt/css/css-transitions/ua-important-001.tentative.html`
- `external/wpt/css/css-transitions/transitioncancel-003.html`
- `external/wpt/css/css-transitions/transition-reparented.html`
- `external/wpt/css/css-transitions/AnimationEffect-getComputedTiming.tentative.html`
- `external/wpt/css/css-transitions/events-007.html`
- `external/wpt/css/css-transitions/pseudo-elements-002.html`
- `external/wpt/css/css-transitions/after-change-style-inherited.html`
- `external/wpt/css/css-transitions/inert-while-transitioning-to-display-none.html`
- `external/wpt/css/css-transitions/pseudo-element-transform.html`
- `external/wpt/css/css-transitions/custom-property-and-allow-discrete.html`
- `external/wpt/css/css-transitions/CSSTransition-canceling.tentative.html`
- `external/wpt/css/css-transitions/unregistered-custom-property-transition.html`
- `external/wpt/css/css-transitions/starting-style-name-defining-rules.html`
- `external/wpt/css/css-transitions/before-load-001.html`
- `external/wpt/css/css-transitions/properties-value-003.html`
- `external/wpt/css/css-transitions/no-transition-for-unchanged-pointer-valued-properties.html`
- `external/wpt/css/css-transitions/root-color-transition.html`
- `external/wpt/css/css-transitions/changing-while-transition-003.html`
- `external/wpt/css/css-transitions/ua-important-002.tentative.html`
- `external/wpt/css/css-transitions/changing-while-transition-001.html`
- `external/wpt/css/css-transitions/events-001.html`
- `external/wpt/css/css-transitions/all-interpolates-same-as-explicit-property.html`
- `external/wpt/css/css-transitions/pseudo-elements-001.html`
- `external/wpt/css/css-transitions/starting-style-size-container.html`
- `external/wpt/css/css-transitions/events-005.html`
- `external/wpt/css/css-transitions/starting-style-rule-pseudo-elements.html`
- `external/wpt/css/css-transitions/transition-in-iframe-001.html`
- `external/wpt/css/css-transitions/transition-duration-001.html`
- `external/wpt/css/css-transitions/transition-duration-infinite-cancelation.html`
- `external/wpt/css/css-transitions/starting-style-rule-none.html`
- `external/wpt/css/css-transitions/CSSTransition-effect.tentative.html`
- `external/wpt/css/css-transitions/top-layer-image-transition-crash.html`
- `external/wpt/css/css-transitions/transition-background-position-with-edge-offset.html`
- `external/wpt/css/css-transitions/idlharness-2.html`
- `external/wpt/css/css-transitions/transition-property-002.html`
- `external/wpt/css/css-transitions/properties-shorthand-001.html`
- `external/wpt/css/css-transitions/idlharness.html`
- `external/wpt/css/css-transitions/events-003.html`
- `external/wpt/css/css-transitions/display-none-cancels-finished-transition.tentative.html`
- `external/wpt/css/css-transitions/transition-behavior.html`
- `external/wpt/css/css-transitions/Element-getAnimations.tentative.html`
- `external/wpt/css/css-transitions/infinite-duration-crash.html`
- `external/wpt/css/css-transitions/non-rendered-element-001.html`
- `external/wpt/css/css-transitions/transition-base-response-001.html`
- `external/wpt/css/css-transitions/no-transition-from-css-animations.html`
- `external/wpt/css/css-transitions/event-dispatch.tentative.html`
- `external/wpt/css/css-transitions/allow-discrete-auto-inset.html`
- `external/wpt/css/css-transitions/starting-style-cascade.html`
- `external/wpt/css/css-transitions/events-002.html`
- `external/wpt/css/css-transitions/transition-cancel-elapsed-time-on-removal.html`
- `external/wpt/css/css-transitions/transition-base-response-002.html`
- `external/wpt/css/css-transitions/events-006.html`
- `external/wpt/css/css-transitions/changing-while-transition-002.html`
- `external/wpt/css/css-transitions/transitions-retarget.html`
- `external/wpt/css/css-transitions/transition-zero-duration-with-delay.html`
- `external/wpt/css/css-transitions/disconnected-element-001.html`
- `external/wpt/css/css-transitions/non-rendered-element-002.html`
- `external/wpt/css/css-transitions/CSSTransition-transitionProperty.tentative.html`
- `external/wpt/css/css-transitions/transition-after-animation-001.html`
- `external/wpt/css/css-transitions/transition-test.html`
- `external/wpt/css/css-transitions/dynamic-root-element.html`
- `external/wpt/css/css-transitions/properties-value-inherit-003.html`
- `external/wpt/css/css-values/tree-counting/trig-functions-in-gradient-position.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-value-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-transform-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-font-weight-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-container-query-invalidation.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-scale-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-font-variation-settings-dynamic.html`
- `external/wpt/css/css-values/tree-counting/calc-sibling-function.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-invalidation.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-percent-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-linear-gradient-gcs.html`
- `external/wpt/css/css-values/tree-counting/calc-sibling-function-in-shadow-dom.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-palette-mix-dynamic.html`
- `external/wpt/css/css-values/tree-counting/calc-sibling-function-parsing.html`
- `external/wpt/css/css-values/tree-counting/trig-functions-with-runtime-angle-arguments.html`
- `external/wpt/css/css-values/tree-counting/tree-scoped-sibling-function.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-length-value-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-count-rule-cache.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-if-style-query.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-registered-properties-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-font-style-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-rotate-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-media-query.tentative.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-descriptors.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html` (TIMEOUT TIMEOUT TIMEOUT TIMEOUT (alone: PASS))
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html` (TIMEOUT (alone: PASS))
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/the-label-element/label-inside-anchor.html`
- `external/wpt/html/semantics/forms/the-label-element/label-forwarded-click-pointer-properties.html`
- `external/wpt/html/semantics/forms/the-label-element/proxy-click-to-associated-element.html`
- `external/wpt/html/semantics/forms/the-label-element/forward-focus-to-associated-element.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-interactive-content.html`
- `external/wpt/html/semantics/forms/the-label-element/labels-live-attribute-changes.html`
- `external/wpt/html/semantics/forms/the-label-element/move-label-into-form-and-then-move-form-into-ancestor-crash.html`
- `external/wpt/html/semantics/forms/the-label-element/disabled-labeled-control.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-noninteractive-labelable-content.html`
- `external/wpt/html/semantics/forms/the-label-element/control-active-with-multiple-clicks.html`
- `external/wpt/html/semantics/forms/the-label-element/labelable-elements.html`
- `external/wpt/html/semantics/forms/the-label-element/move-form-associated-element-into-label-crash.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-noninteractive-unlabelable-content.html`
- `external/wpt/html/semantics/forms/the-label-element/labels-live-label-removal.html`
- `external/wpt/html/semantics/forms/the-label-element/label-attributes.sub.html`
- `wpt_internal/switch-element/reftests/on-off.html`
- `wpt_internal/switch-element/reftests/on-off-by-thumb.html`
- `wpt_internal/switch-element/reftests/ellipsis.html`
- `wpt_internal/switch-element/reftests/empty-thumb.html`
- `wpt_internal/switch-element/reftests/accent-color.html`
- `wpt_internal/switch-element/reftests/parts-as-boxes.html`
- `wpt_internal/switch-element/reftests/on-off-print.html`
- `wpt_internal/switch-element/reftests/on-off-without-color.html`
- `wpt_internal/switch-element/reftests/unrendered-content.html`
- `wpt_internal/switch-element/activation.html`
- `wpt_internal/switch-element/forms.html`
- `wpt_internal/switch-element/accessibility.html`
- `wpt_internal/switch-element/drag-position.html`
- `wpt_internal/switch-element/idl.html`
- `fast/forms/checkbox/checkbox-focus-by-mouse.html`
- `fast/forms/checkbox/checkbox-indeterminate-checked.html`
- `fast/forms/checkbox/checkbox-nested-click-event-on-label.html`
- `fast/forms/checkbox/checkbox-default-value.html`
- `fast/forms/checkbox/checkbox-change-event-free.html`
- `fast/forms/checkbox/checkbox-click-indeterminate.html`
- `fast/forms/checkbox/checkbox-appearance-change-by-checked.html`
- `fast/forms/checkbox/checkbox-child-hidden.html`
- `fast/forms/checkbox/checkbox-checked-state-affected-by-default-state.html`
- `fast/forms/checkbox/checkbox-appearance-basic.html`
- `fast/forms/checkbox/checkbox-keyboard-event.html`
- `fast/forms/checkbox/checkbox-onchange.html`

</details>

### Regressions: Passed

246 tests ran as expected, 3 didn't: 1 of them also fail without the feature.

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

304 tests: 244 passed, 55 skipped, 2 unexpected pass, 2 expected failures, 1 known failure.

#### Didn't pass or didn't run

- `external/wpt/css/css-values/tree-counting/sibling-function-container-query.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [22536:37952:1225/114015.453:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffb5f706195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffb5f6e0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffb5f53eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffb5f53ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffb5f50956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffb5f508bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::MediaQueryFeatureExpNode::Name [0x7ffb2241587b+5b]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7ffb22414506+316]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7ffb22409149+119]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::Eval [0x7ffb21fbca0d+13d]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7ffb21fbb68f+16f]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7ffb21fbb030+2c0]</pre>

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
- `external/wpt/css/css-transitions/transition-events-with-document-change.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT).
- `external/wpt/css/css-transitions/transitioncancel-002.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT).
- `external/wpt/css/css-transitions/transition-property-042-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-020-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-011-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-021-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-007-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-041-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-010-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-045-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-040-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-039-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-013-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-028-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-043-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-027-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-035-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-006-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-026-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-delay-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-033-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-023-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-017-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-030-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-005-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-delay-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-duration-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-duration-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-032-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-018-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-029-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-016-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-010-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-009-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-025-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-delay-000-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-014-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-008-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-012-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-duration-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-005-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-038-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-015-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-034-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-019-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-022-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-006-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-036-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-031-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-037-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-044-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-024-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>244 passed</summary>

- `external/wpt/css/css-transitions/animations/animate-with-color-mix.html`
- `external/wpt/css/css-transitions/animations/color-transition-premultiplied.html`
- `external/wpt/css/css-transitions/animations/move-after-transition.html`
- `external/wpt/css/css-transitions/animations/transition-end-event-shorthands.html`
- `external/wpt/css/css-transitions/animations/vertical-align-interpolation.html`
- `external/wpt/css/css-transitions/animations/vertical-align-composition.html`
- `external/wpt/css/css-transitions/animations/change-duration-during-transition.html`
- `external/wpt/css/css-transitions/animations/z-index-interpolation.html`
- `external/wpt/css/css-transitions/animations/animate-with-color-mix-variadic.html`
- `external/wpt/css/css-transitions/animations/text-shadow-composition.html`
- `external/wpt/css/css-transitions/animations/transition-timing-function.html`
- `external/wpt/css/css-transitions/animations/text-shadow-interpolation.html`
- `external/wpt/css/css-transitions/inherit-height-transition.html`
- `external/wpt/css/css-transitions/crashtests/transition-asan.html`
- `external/wpt/css/css-transitions/crashtests/transition-large-word-spacing-001.html`
- `external/wpt/css/css-transitions/crashtests/delete-image-set.html`
- `external/wpt/css/css-transitions/crashtests/transition-transform-translate-calculated-length-crash.html`
- `external/wpt/css/css-transitions/crashtests/clear-duration-in-transitionend.html`
- `external/wpt/css/css-transitions/crashtests/size-container-transition-crash.html`
- `external/wpt/css/css-transitions/crashtests/transition-var-gradient-crash.html`
- `external/wpt/css/css-transitions/crashtests/transition-shape-outside-crash.html`
- `external/wpt/css/css-transitions/crashtests/retarget-overlay-anchor-reattach-crash.html`
- `external/wpt/css/css-transitions/crashtests/firefox-bug-1941855.html`
- `external/wpt/css/css-transitions/crashtests/interrupted-currentcolor-transition.html`
- `external/wpt/css/css-transitions/crashtests/transition-during-style-attr-mutation.html`
- `external/wpt/css/css-transitions/render-blocking/no-transition-from-ua-to-blocking-stylesheet.html`
- `external/wpt/css/css-transitions/events-004.html`
- `external/wpt/css/css-transitions/events-001.html`
- `external/wpt/css/css-transitions/starting-style-name-defining-rules.html`
- `external/wpt/css/css-transitions/parsing/transition-duration-valid.html`
- `external/wpt/css/css-transitions/parsing/transition-property-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-shorthand.html`
- `external/wpt/css/css-transitions/parsing/transition-delay-valid.html`
- `external/wpt/css/css-transitions/parsing/transition-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-property-valid.html`
- `external/wpt/css/css-transitions/parsing/transition-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-timing-function-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-duration-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-behavior.html`
- `external/wpt/css/css-transitions/parsing/transition-timing-function-valid.html`
- `external/wpt/css/css-transitions/parsing/transition-delay-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-duration-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-timing-function-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-valid.html`
- `external/wpt/css/css-transitions/parsing/transition-property-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-delay-invalid.html`
- `external/wpt/css/css-transitions/parsing/starting-style-parsing.html`
- `external/wpt/css/css-transitions/transition-cancel-elapsed-time-on-removal.html`
- `external/wpt/css/css-transitions/transition-duration-infinite-cancelation.html`
- `external/wpt/css/css-transitions/AnimationEffect-getComputedTiming.tentative.html`
- `external/wpt/css/css-transitions/transitionevent-interface.html`
- `external/wpt/css/css-transitions/idlharness.html`
- `external/wpt/css/css-transitions/currentcolor-animation-001.html`
- `external/wpt/css/css-transitions/non-rendered-element-004.tentative.html`
- `external/wpt/css/css-transitions/all-interpolates-same-as-explicit-property.html`
- `external/wpt/css/css-transitions/starting-style-first-letter-crash.html`
- `external/wpt/css/css-transitions/events-003.html`
- `external/wpt/css/css-transitions/CSSTransition-canceling.tentative.html`
- `external/wpt/css/css-transitions/starting-style-cascade.html`
- `external/wpt/css/css-transitions/events-007.html`
- `external/wpt/css/css-transitions/transition-base-response-003.html`
- `external/wpt/css/css-transitions/transition-property-002.html`
- `external/wpt/css/css-transitions/ua-important-003.tentative.html`
- `external/wpt/css/css-transitions/transition-reparented.html`
- `external/wpt/css/css-transitions/CSSTransition-startTime.tentative.html`
- `external/wpt/css/css-transitions/KeyframeEffect-getKeyframes-width-and-height-transition.tentative.html`
- `external/wpt/css/css-transitions/KeyframeEffect-target.tentative.html`
- `external/wpt/css/css-transitions/non-rendered-element-001.html`
- `external/wpt/css/css-transitions/shadow-root-insertion.html`
- `external/wpt/css/css-transitions/transition-property-001.html`
- `external/wpt/css/css-transitions/events-002.html`
- `external/wpt/css/css-transitions/no-transition-from-css-animations.html`
- `external/wpt/css/css-transitions/before-load-001.html`
- `external/wpt/css/css-transitions/transition-in-iframe-001.html`
- `external/wpt/css/css-transitions/starting-style-size-container.html`
- `external/wpt/css/css-transitions/starting-style-revert-layer-cascade.html`
- `external/wpt/css/css-transitions/ua-important-002.tentative.html`
- `external/wpt/css/css-transitions/custom-property-and-allow-discrete.html`
- `external/wpt/css/css-transitions/changing-while-transition-001.html`
- `external/wpt/css/css-transitions/historical.html`
- `external/wpt/css/css-transitions/transition-behavior.html`
- `external/wpt/css/css-transitions/transition-test.html`
- `external/wpt/css/css-transitions/CSSTransition-currentTime.tentative.html`
- `external/wpt/css/css-transitions/non-rendered-element-002.html`
- `external/wpt/css/css-transitions/transition-001.html`
- `external/wpt/css/css-transitions/display-none-cancels-finished-transition.tentative.html`
- `external/wpt/css/css-transitions/transition-zero-duration-with-delay.html`
- `external/wpt/css/css-transitions/changing-while-transition-004.html`
- `external/wpt/css/css-transitions/CSSTransition-transitionProperty.tentative.html`
- `external/wpt/css/css-transitions/no-transition-for-unchanged-pointer-valued-properties.html`
- `external/wpt/css/css-transitions/zero-duration-multiple-transition.html`
- `external/wpt/css/css-transitions/pseudo-element-transform.html`
- `external/wpt/css/css-transitions/properties-value-implicit-001.html`
- `external/wpt/css/css-transitions/transition-background-position-with-edge-offset.html`
- `external/wpt/css/css-transitions/disconnected-element-001.html`
- `external/wpt/css/css-transitions/transition-duration-001.html`
- `external/wpt/css/css-transitions/transition-after-animation-001.html`
- `external/wpt/css/css-transitions/inert-while-transitioning-to-display-none.html`
- `external/wpt/css/css-transitions/transition-base-response-001.html`
- `external/wpt/css/css-transitions/Document-getAnimations.tentative.html`
- `external/wpt/css/css-transitions/top-layer-image-transition-crash.html`
- `external/wpt/css/css-transitions/transitions-retarget.html`
- `external/wpt/css/css-transitions/root-color-transition.html`
- `external/wpt/css/css-transitions/event-dispatch.tentative.html`
- `external/wpt/css/css-transitions/after-change-style-inherited-try-fallback.html`
- `external/wpt/css/css-transitions/after-change-style-inherited.html`
- `external/wpt/css/css-transitions/properties-value-inherit-002.html`
- `external/wpt/css/css-transitions/retargetted-transition-with-box-sizing.html`
- `external/wpt/css/css-transitions/events-008.html`
- `external/wpt/css/css-transitions/properties-value-inherit-003.html`
- `external/wpt/css/css-transitions/CSSTransition-effect.tentative.html`
- `external/wpt/css/css-transitions/color-mix-interrupted-transition-serialization.tentative.html`
- `external/wpt/css/css-transitions/pseudo-elements-001.html`
- `external/wpt/css/css-transitions/ua-important-001.tentative.html`
- `external/wpt/css/css-transitions/properties-value-003.html`
- `external/wpt/css/css-transitions/inherit-background-color-transition.html`
- `external/wpt/css/css-transitions/dynamic-root-element.html`
- `external/wpt/css/css-transitions/transitioncancel-001.html`
- `external/wpt/css/css-transitions/allow-discrete-auto-inset.html`
- `external/wpt/css/css-transitions/changing-while-transition-002.html`
- `external/wpt/css/css-transitions/transitioncancel-003.html`
- `external/wpt/css/css-transitions/starting-style-rule-pseudo-elements.html`
- `external/wpt/css/css-transitions/display-none-transition-finished.html`
- `external/wpt/css/css-transitions/changing-while-transition-003.html`
- `external/wpt/css/css-transitions/transition-remove-and-change-immediate.html`
- `external/wpt/css/css-transitions/display-none-no-animations.html`
- `external/wpt/css/css-transitions/CSSTransition-ready.tentative.html`
- `external/wpt/css/css-transitions/inheritance.html`
- `external/wpt/css/css-transitions/events-006.html`
- `external/wpt/css/css-transitions/infinite-duration-crash.html`
- `external/wpt/css/css-transitions/CSSTransition-finished.tentative.html`
- `external/wpt/css/css-transitions/transition-important.html`
- `external/wpt/css/css-transitions/idlharness-2.html`
- `external/wpt/css/css-transitions/CSSTransition-not-canceling.tentative.html`
- `external/wpt/css/css-transitions/starting-of-transitions-001.html`
- `external/wpt/css/css-transitions/properties-shorthand-001.html`
- `external/wpt/css/css-transitions/transition-base-response-002.html`
- `external/wpt/css/css-transitions/starting-style-rule-none.html`
- `external/wpt/css/css-transitions/starting-style-adjustment.html`
- `external/wpt/css/css-transitions/transition-duration-shorthand.html`
- `external/wpt/css/css-transitions/KeyframeEffect-setKeyframes.tentative.html`
- `external/wpt/css/css-transitions/KeyframeEffect-getKeyframes.tentative.html`
- `external/wpt/css/css-transitions/transition-behavior-events.html`
- `external/wpt/css/css-transitions/unregistered-custom-property-transition.html`
- `external/wpt/css/css-transitions/pseudo-elements-002.html`
- `external/wpt/css/css-transitions/starting-style-rule-basic.html`
- `external/wpt/css/css-transitions/currentcolor-interrupted-transition.html`
- `external/wpt/css/css-transitions/properties-value-002.html`
- `external/wpt/css/css-transitions/display-none-exit-transition-not-cancelled.tentative.html`
- `external/wpt/css/css-transitions/events-005.html`
- `external/wpt/css/css-transitions/Element-getAnimations.tentative.html`
- `external/wpt/css/css-transitions/transition-delay-001.html`
- `external/wpt/css/css-transitions/properties-value-001.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-descriptors.tentative.html`
- `external/wpt/css/css-values/tree-counting/calc-sibling-function-parsing.html`
- `external/wpt/css/css-values/tree-counting/trig-functions-with-runtime-angle-arguments.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-registered-properties-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-palette-mix-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-scale-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-value-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-length-value-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-container-query-invalidation.html`
- `external/wpt/css/css-values/tree-counting/sibling-count-rule-cache.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-invalidation.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-font-weight-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-linear-gradient-gcs.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-font-style-dynamic.html`
- `external/wpt/css/css-values/tree-counting/calc-sibling-function.html`
- `external/wpt/css/css-values/tree-counting/tree-scoped-sibling-function.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-transform-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-percent-dynamic.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-if-style-query.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-rotate-dynamic.html`
- `external/wpt/css/css-values/tree-counting/trig-functions-in-gradient-position.html`
- `external/wpt/css/css-values/tree-counting/sibling-function-media-query.tentative.html`
- `external/wpt/css/css-values/tree-counting/calc-sibling-function-in-shadow-dom.html`
- `external/wpt/css/css-values/tree-counting/sibling-index-keyframe-font-variation-settings-dynamic.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-interactive-content.html`
- `external/wpt/html/semantics/forms/the-label-element/disabled-labeled-control.html`
- `external/wpt/html/semantics/forms/the-label-element/label-forwarded-click-pointer-properties.html`
- `external/wpt/html/semantics/forms/the-label-element/label-attributes.sub.html`
- `external/wpt/html/semantics/forms/the-label-element/labels-live-attribute-changes.html`
- `external/wpt/html/semantics/forms/the-label-element/label-inside-anchor.html`
- `external/wpt/html/semantics/forms/the-label-element/labels-live-label-removal.html`
- `external/wpt/html/semantics/forms/the-label-element/labelable-elements.html`
- `external/wpt/html/semantics/forms/the-label-element/forward-focus-to-associated-element.html`
- `external/wpt/html/semantics/forms/the-label-element/control-active-with-multiple-clicks.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-noninteractive-unlabelable-content.html`
- `external/wpt/html/semantics/forms/the-label-element/proxy-click-to-associated-element.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-noninteractive-labelable-content.html`
- `external/wpt/html/semantics/forms/the-label-element/move-form-associated-element-into-label-crash.html`
- `external/wpt/html/semantics/forms/the-label-element/move-label-into-form-and-then-move-form-into-ancestor-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `fast/forms/checkbox/checkbox-appearance-change-by-checked.html`
- `fast/forms/checkbox/checkbox-appearance-basic.html`
- `fast/forms/checkbox/checkbox-click-indeterminate.html`
- `fast/forms/checkbox/checkbox-nested-click-event-on-label.html`
- `fast/forms/checkbox/checkbox-child-hidden.html`
- `fast/forms/checkbox/checkbox-checked-state-affected-by-default-state.html`
- `fast/forms/checkbox/checkbox-default-value.html`
- `fast/forms/checkbox/checkbox-focus-by-mouse.html`
- `fast/forms/checkbox/checkbox-keyboard-event.html`
- `fast/forms/checkbox/checkbox-change-event-free.html`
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

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Pending**

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/switch-element`.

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
