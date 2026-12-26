# Toggle buttons patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-26 rebuilt this patch on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

1/110 proposal tests; web_tests: 11 tests ran as expected, 1 didn't: New failures: wpt_internal/toggle-button/groups.html

Ran 2026-12-26 07:00 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

25 tests: 11 passed, 2 skipped, 12 failed.

#### Didn't pass or didn't run

- `toggle-button/tests/accessibility.html`: **failed** (1/6 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the three states look different
  assert_equals: the pressed, mixed, and not pressed states look different from each other (#rendering) expected 3 but got 1
  FAIL  the role and the name are the same in every state
  assert_equals: aria-pressed on a toggle button is ignored (#accessibility): activating a toggle button presses it (#toggling) expected &quot;true&quot; but got &quot;false&quot;
  FAIL  the look follows the state
  assert_array_equals: precondition: the three states (#the-pressed-attribute) expected property 0 to be &quot;false&quot; but got undefined (expected array [&quot;false&quot;, &quot;true&quot;, &quot;mixed&quot;] got [undefined, undefined, undefined])
  FAIL  pressed does not change the look of a button that is not a toggle button
  assert_equals: precondition: a toggle button without pressed is not pressed (#the-pressed-attribute) expected (string) &quot;false&quot; but got (undefined) undefined
  FAIL  a page can restyle the states with a plain selector
  assert_array_equals: precondition: one is pressed (#the-pressed-attribute) expected property 0 to be &quot;false&quot; but got undefined (expected array [&quot;false&quot;, &quot;true&quot;] got [undefined, undefined])</pre>

  </details>
- `toggle-button/tests/forms.html`: **failed** (0/25 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a pressed toggle button with a name is in the form data
  assert_equals: only pressed, enabled toggle buttons with a name are submitted, as name=value, or name=on without a value (#forms) expected &quot;stock=on&amp;view=list&amp;empty=&quot; but got &quot;&quot;
  FAIL  toggle buttons are submitted in tree order with the other controls
  assert_equals: the entries are in tree order with those of the other controls (#forms) expected &quot;a=1&amp;b=on&amp;c=3&quot; but got &quot;a=1&amp;c=3&quot;
  FAIL  a toggle button with no type does not submit its form
  assert_equals: a toggle button is not a submit button, even without a type (#the-toggle-attribute) expected 0 but got 1
  FAIL  a toggle button with no type is not the default button
  assert_array_equals: Enter in a field submits from the first submit button, which the toggle button is not (#the-toggle-attribute) expected property 0 to be &quot;s&quot; but got &quot;b&quot; (expected array [&quot;s&quot;] got [&quot;b&quot;])
  FAIL  a reset brings back the state from before the first activation
  assert_array_equals: precondition: the activations change the states (#toggling) expected property 0 to be &quot;true&quot; but got undefined (expected array [&quot;true&quot;, &quot;false&quot;, &quot;false&quot;, &quot;false&quot;] got [undefined, undefined, undefined, &quot;true&quot;])
  FAIL  a reset restores a group
  assert_array_equals: the states before #a was activated, also of the button that it released (#reset) expected property 0 to be &quot;false&quot; but got undefined (expected array [&quot;false&quot;, &quot;true&quot;, &quot;false&quot;] got [undefined, undefined, undefined])
  FAIL  after a reset, a state the page sets is the new starting state
  assert_equals: precondition: activation releases it (#toggling) expected &quot;false&quot; but got &quot;true&quot;
  FAIL  a toggle button is barred from constraint validation
  assert_false: a toggle button is barred, also without a type (#forms) expected false got true
  FAIL  a real submission has the pressed buttons, as in the spec&#39;s example
  assert_equals: the form in the example submits what the example says (#example-forms) expected &quot;?q=lamp&amp;stock=on&amp;view=list&quot; but got &quot;?q=lamp&quot;
  FAIL  which pressed buttons are submitted
  assert_equals: precondition: it is pressed (#the-pressed-attribute) expected (string) &quot;true&quot; but got (undefined) undefined
  FAIL  on a submit or reset button, toggle does nothing
  assert_equals: on a submit or reset button toggle does nothing, so neither is submitted for being pressed (#the-toggle-attribute) expected &quot;t=on&quot; but got &quot;&quot;
  FAIL  a toggle button with no type is not a submit button anywhere
  assert_equals: precondition: b is a toggle button (#idl) expected (string) &quot;false&quot; but got (undefined) undefined
  FAIL  the type IDL attribute of a toggle button with no type is &quot;button&quot;
  assert_array_equals: HTML&#39;s type getter returns &quot;submit&quot; only for a submit button, which a toggle button without a valid type is not (#the-toggle-attribute) expected property 0 to be &quot;button&quot; but got &quot;submit&quot; (expected array [&quot;button&quot;, &quot;button&quot;] got [&quot;submit&quot;, &quot;submit&quot;])
  FAIL  the user can&#39;t submit a form with a toggle button with no type
  assert_equals: a click toggles it (#toggling) expected (string) &quot;true&quot; but got (undefined) undefined
  FAIL  a custom error on a toggle button does not block its form
  assert_equals: precondition: a toggle button without pressed is not pressed (#the-pressed-attribute) expected (string) &quot;false&quot; but got (undefined) undefined
  FAIL  what counts as the state from before the first activation
  assert_equals: the first activation counts, and not later ones or what the page sets after it (#reset) expected &quot;mixed&quot; but got &quot;true&quot;
  FAIL  an activation remembers the whole group, and only the group
  assert_array_equals: precondition: pressing c releases a and b (#groups) expected property 0 to be &quot;false&quot; but got undefined (expected array [&quot;false&quot;, &quot;false&quot;, &quot;true&quot;, &quot;mixed&quot;] got [undefined, undefined, undefined, &quot;mixed&quot;])
  FAIL  a reset that presses a button releases the others in its group
  assert_array_equals: precondition: a was released, and b came later (#toggling) expected property 0 to be &quot;false&quot; but got undefined (expected array [&quot;false&quot;, &quot;true&quot;, &quot;mixed&quot;] got [undefined, undefined, undefined])
  FAIL  which buttons a reset button resets
  assert_array_equals: a canceled reset changes nothing (#reset) expected property 0 to be &quot;true&quot; but got undefined (expected array [&quot;true&quot;, &quot;true&quot;, &quot;true&quot;, &quot;true&quot;] got [undefined, undefined, undefined, undefined])
  FAIL  a reset takes effect after the reset event, before reset() returns
  assert_array_equals: precondition: both changed (#toggling) expected property 0 to be &quot;true&quot; but got undefined (expected array [&quot;true&quot;, &quot;false&quot;] got [undefined, undefined])
  FAIL  a reset restores a mixed button of a group, wherever it is in the tree
  assert_array_equals: precondition: the states in the markup (#the-pressed-attribute) expected property 0 to be &quot;mixed&quot; but got undefined (expected array [&quot;mixed&quot;, &quot;true&quot;, &quot;false&quot;] got [undefined, undefined, undefined])
  FAIL  a reset to pressed releases mixed buttons, also when the button is pressed already
  assert_array_equals: precondition: a is pressed again, and b, which joined later, is mixed (#groups) expected property 1 to be &quot;mixed&quot; but got undefined (expected array [&quot;true&quot;, &quot;mixed&quot;] got [&quot;true&quot;, undefined])
  FAIL  an activation remembers the buttons of the group that are not pressed too
  assert_array_equals: precondition: the page pressed b, which released a (#groups) expected property 0 to be &quot;false&quot; but got undefined (expected array [&quot;false&quot;, &quot;true&quot;] got [undefined, &quot;true&quot;])
  FAIL  a later activation remembers a button that has joined the group since
  assert_array_equals: precondition: pressing a releases b, which joined after a&#39;s first activation (#groups) expected property 0 to be &quot;true&quot; but got undefined (expected array [&quot;true&quot;, &quot;false&quot;] got [undefined, undefined])
  FAIL  an activation outside a form counts when the form that the button moves to is reset
  assert_equals: precondition: it is activated outside any form (#toggling) expected (string) &quot;true&quot; but got (undefined) undefined</pre>

  </details>
- `toggle-button/tests/groups.html`: **failed** (0/30 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  pressing a button releases the others in its group, which fire no events
  assert_array_equals: pressing b releases a (#groups) expected property 0 to be &quot;false&quot; but got undefined (expected array [&quot;false&quot;, &quot;true&quot;, &quot;false&quot;] got [undefined, undefined, undefined])
  FAIL  setting the pressed IDL attribute releases the others
  assert_array_equals: when the page sets a button to Pressed, the others are released (#groups) expected property 0 to be &quot;false&quot; but got undefined (expected array [&quot;false&quot;, &quot;false&quot;, &quot;true&quot;] got [undefined, undefined, &quot;true&quot;])
  FAIL  setting the content attribute releases the others at once
  assert_array_equals: when pressed is set, the user agent removes it from the others (#groups) expected property 0 to be &quot;false&quot; but got undefined (expected array [&quot;false&quot;, &quot;false&quot;, &quot;true&quot;] got [undefined, undefined, undefined])
  FAIL  the button whose attribute was set last stays pressed
  assert_array_equals: each button that is set releases the ones before it (#groups) expected property 0 to be &quot;false&quot; but got undefined (expected array [&quot;false&quot;, &quot;false&quot;, &quot;true&quot;] got [undefined, undefined, undefined])
  FAIL  with two pressed buttons in the markup, the first stays pressed
  assert_array_equals: in markup with two pressed buttons in a group, the first one stays pressed (#groups) expected property 0 to be &quot;false&quot; but got undefined (expected array [&quot;false&quot;, &quot;true&quot;, &quot;false&quot;] got [undefined, undefined, undefined])
  FAIL  a pressed button that joins a group gives way to the one already pressed
  assert_array_equals: an inserted button that joins the group is released, and one in another group is not (#groups) expected property 0 to be &quot;false&quot; but got undefined (expected array [&quot;false&quot;, &quot;true&quot;, &quot;true&quot;] got [undefined, undefined, undefined])
  FAIL  mixed buttons in a group
  assert_array_equals: several buttons in a group can be mixed (#groups, notes) expected property 0 to be &quot;mixed&quot; but got undefined (expected array [&quot;mixed&quot;, &quot;mixed&quot;, &quot;false&quot;] got [undefined, undefined, undefined])
  FAIL  a group is one form owner and one exact, non-empty name
  assert_array_equals: buttons with another form owner, another name, an empty name, or none are not in the group (#groups) expected property 0 to be &quot;true&quot; but got undefined (expected array [&quot;true&quot;, &quot;true&quot;, &quot;true&quot;, &quot;true&quot;, &quot;true&quot;, &quot;true&quot;] got [undefined, undefined, undefined, undefined, undefined, undefined])
  FAIL  every button in a group is a tab stop
  assert_array_equals: precondition: activating b releases a (#groups) expected property 0 to be &quot;false&quot; but got undefined (expected array [&quot;false&quot;, &quot;true&quot;, &quot;false&quot;] got [undefined, undefined, undefined])
  FAIL  the rule for markup applies while the page is parsed
  assert_array_equals: of two pressed buttons in the page&#39;s markup the first stays pressed, and a mixed one stays mixed (#groups) expected property 0 to be &quot;false&quot; but got undefined (expected array [&quot;false&quot;, &quot;true&quot;, &quot;false&quot;, &quot;mixed&quot;] got [undefined, undefined, undefined, undefined])
  FAIL  however the attribute is set to a value that means pressed, the others are released
  assert_array_equals: precondition: the states in the markup (#the-pressed-attribute) expected property 0 to be &quot;true&quot; but got undefined (expected array [&quot;true&quot;, &quot;mixed&quot;, &quot;false&quot;] got [undefined, undefined, undefined])
  FAIL  setting pressed on the button that is pressed releases mixed ones
  assert_array_equals: precondition: a pressed and a mixed button in one group (#groups) expected property 0 to be &quot;true&quot; but got undefined (expected array [&quot;true&quot;, &quot;mixed&quot;, &quot;false&quot;] got [undefined, &quot;mixed&quot;, undefined])
  FAIL  the others are released by the time input fires
  assert_array_equals: the others are released when pressed is set, before input fires (#toggling, #groups) lengths differ, expected array [&quot;click: true,mixed,false&quot;, &quot;input: false,false,true&quot;, &quot;change: false,false,true&quot;] length 3, got [&quot;click: ,,&quot;] length 1
  FAIL  disabled buttons, and buttons with a built-in target, are in the group too
  assert_array_equals: a disabled button that the page presses releases the others (#groups) expected property 0 to be &quot;false&quot; but got undefined (expected array [&quot;false&quot;, &quot;true&quot;, &quot;false&quot;] got [undefined, &quot;true&quot;, undefined])
  FAIL  buttons that are not toggle buttons are not in the group
  assert_array_equals: only toggle buttons are in a group: not a submit or reset button, or one without toggle (#groups) expected property 0 to be &quot;true&quot; but got undefined (expected array [&quot;true&quot;, &quot;true&quot;, &quot;true&quot;, &quot;true&quot;] got [undefined, undefined, undefined, undefined])
  FAIL  the name is any text, compared as it is
  assert_array_equals: names that aren&#39;t identical name different groups: no trimming, splitting, or case folding (#groups) expected property 0 to be &quot;true&quot; but got undefined (expected array [&quot;true&quot;, &quot;true&quot;, &quot;true&quot;, &quot;true&quot;, &quot;true&quot;, &quot;true&quot;, &quot;true&quot;, &quot;true&quot;, &quot;true&quot;, &quot;true&quot;] got [undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined])
  FAIL  a shadow tree has groups of its own
  assert_array_equals: a button in a shadow tree is in another tree, so in another group (#groups) expected property 0 to be &quot;true&quot; but got undefined (expected array [&quot;true&quot;, &quot;true&quot;, &quot;false&quot;] got [undefined, undefined, undefined])
  FAIL  a group works in a tree that isn&#39;t in the document
  assert_array_equals: the rules are for buttons in the same tree, also one that isn&#39;t in the document (#groups) expected property 0 to be &quot;true&quot; but got undefined (expected array [&quot;true&quot;, &quot;false&quot;, &quot;false&quot;] got [undefined, undefined, undefined])
  FAIL  a pressed button that joins by a change of any attribute gives way
  assert_array_equals: precondition: none is in another&#39;s group yet (#groups) expected property 0 to be &quot;true&quot; but got undefined (expected array [&quot;true&quot;, &quot;true&quot;, &quot;true&quot;, &quot;true&quot;, &quot;true&quot;, &quot;true&quot;] got [undefined, undefined, undefined, undefined, undefined, &quot;true&quot;])
  FAIL  a pressed button that joins by being moved or inserted gives way
  assert_array_equals: precondition: each has another form owner (#groups) expected property 0 to be &quot;true&quot; but got undefined (expected array [&quot;true&quot;, &quot;true&quot;, &quot;true&quot;] got [undefined, undefined, undefined])
  FAIL  a pressed button that joins because its form owner changes, with no change to the button, gives way
  assert_array_equals: a button loses its form owner when the form is removed, so it joins the group without one (#groups) expected property 0 to be &quot;false&quot; but got &quot;true&quot; (expected array [&quot;false&quot;, &quot;true&quot;, &quot;true&quot;] got [&quot;true&quot;, &quot;true&quot;, &quot;true&quot;])
  FAIL  a pressed button that joins by moveBefore() gives way
  assert_array_equals: precondition: each has another form owner (#groups) expected property 0 to be &quot;true&quot; but got undefined (expected array [&quot;true&quot;, &quot;true&quot;] got [undefined, undefined])
  FAIL  a pressed button that joins a group gives way at once
  assert_array_equals: precondition: two groups (#groups) expected property 0 to be &quot;true&quot; but got undefined (expected array [&quot;true&quot;, &quot;true&quot;] got [undefined, undefined])
  FAIL  joining releases only a pressed button, and only for a pressed one
  assert_array_equals: a pressed button that joins a group with none pressed stays, and doesn&#39;t release the mixed one (#groups) expected property 0 to be &quot;mixed&quot; but got undefined (expected array [&quot;mixed&quot;, &quot;true&quot;, &quot;mixed&quot;] got [undefined, undefined, undefined])
  FAIL  leaving a group keeps the state
  assert_array_equals: a button that has left the group isn&#39;t released with it (#groups) expected property 0 to be &quot;true&quot; but got undefined (expected array [&quot;true&quot;, &quot;true&quot;, &quot;false&quot;] got [undefined, undefined, undefined])
  FAIL  Tab reaches every button in a group, and the arrow keys do nothing
  assert_array_equals: precondition: the feature works (#the-pressed-attribute) expected property 0 to be &quot;false&quot; but got undefined (expected array [&quot;false&quot;, &quot;true&quot;, &quot;false&quot;] got [undefined, undefined, undefined])
  FAIL  a page can keep one button of a group pressed
  assert_array_equals: canceling the click keeps the last one pressed (#example-group-one-stays) expected property 0 to be &quot;true&quot; but got undefined (expected array [&quot;true&quot;, &quot;false&quot;, &quot;false&quot;] got [undefined, undefined, undefined])
  FAIL  pressing a button releases one with a built-in target
  assert_array_equals: an activation releases every other button in the group, also those that control a built-in target and never toggle themselves (#groups) expected property 0 to be &quot;true&quot; but got undefined (expected array [&quot;true&quot;, &quot;false&quot;, &quot;false&quot;] got [undefined, undefined, undefined])
  FAIL  of several buttons that join when their forms are removed, the first in tree order stays pressed
  assert_array_equals: precondition: a and b have other form owners (#groups) expected property 2 to be &quot;false&quot; but got undefined (expected array [&quot;true&quot;, &quot;true&quot;, &quot;false&quot;] got [&quot;true&quot;, &quot;true&quot;, undefined])
  FAIL  of several buttons that join when they are inserted, the first in tree order stays pressed
  assert_array_equals: precondition: so a isn&#39;t in the group of the others (#groups) expected property 0 to be &quot;true&quot; but got undefined (expected array [&quot;true&quot;, &quot;mixed&quot;, &quot;true&quot;] got [undefined, undefined, undefined])</pre>

  </details>
- `toggle-button/tests/idl.html`: **failed** (0/11 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the IDL attributes are on HTMLButtonElement
  assert_true: HTMLButtonElement has isToggle (#idl) expected true got false
  FAIL  isToggle reflects toggle
  assert_false: isToggle is false without the attribute (#idl) expected false got undefined
  FAIL  toggleGroupName reflects togglegroup
  assert_equals: toggleGroupName is empty without the attribute (#idl) expected (string) &quot;&quot; but got (undefined) undefined
  FAIL  the pressed getter returns the state
  assert_equals: the missing value default is Not Pressed (#the-pressed-attribute) expected (string) &quot;false&quot; but got (undefined) undefined
  FAIL  the pressed setter takes strings and booleans
  assert_equals: the content attribute after setting &quot;true&quot; (#idl) expected (string) &quot;&quot; but got (object) null
  FAIL  each IDL attribute is an accessor, on HTMLButtonElement only
  assert_not_equals: HTMLButtonElement.prototype has its own isToggle (#idl) got disallowed value undefined
  FAIL  isToggle and toggleGroupName convert what they are set to
  assert_equals: toggle after setting isToggle to 1, converted to a boolean (#idl) expected (string) &quot;&quot; but got (object) null
  FAIL  the pressed setter matches &quot;false&quot; and &quot;mixed&quot; exactly
  assert_equals: pressed after setting &quot;MIXED&quot;, which is neither &quot;false&quot; nor &quot;mixed&quot; (#idl) expected (string) &quot;&quot; but got (object) null
  FAIL  any pressed value but the mixed keyword is the Pressed state
  assert_equals: pressed=&quot; mixed&quot; is an invalid value, so Pressed (#the-pressed-attribute) expected (string) &quot;true&quot; but got (undefined) undefined
  FAIL  pressed gets and sets the attribute on any button
  assert_equals: the getter on a button without toggle, type submit (#idl) expected (string) &quot;false&quot; but got (undefined) undefined
  FAIL  the setters run custom element reactions before they return
  assert_true: precondition: the IDL attributes exist (#idl) expected true got false</pre>

  </details>
- `toggle-button/tests/toggle.html`: **failed** (0/32 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a click changes the state, then fires input and change, which bubble
  assert_equals: one click sets pressed to the empty string (#toggling) expected (string) &quot;&quot; but got (object) null
  FAIL  Space and Enter toggle
  assert_equals: the state after Space, which activates the button (#toggling, notes) expected (string) &quot;true&quot; but got (undefined) undefined
  FAIL  activating a mixed button presses it
  assert_equals: a mixed button becomes pressed (#toggling) expected &quot;&quot; but got &quot;mixed&quot;
  FAIL  the state changes after click, and canceling the click keeps it
  assert_equals: a click listener sees the old state (#toggling, notes) expected (string) &quot;false&quot; but got (undefined) undefined
  FAIL  stopping the click&#39;s propagation does not stop the toggle
  assert_equals: toggling is activation behavior, which stopPropagation() does not stop (#toggling) expected (string) &quot;true&quot; but got (undefined) undefined
  FAIL  no events fire when the page sets the state
  assert_array_equals: an activation does fire them (#toggling) lengths differ, expected array [&quot;input a true&quot;, &quot;change a true&quot;] length 2, got [] length 0
  FAIL  a disabled button does not toggle, and an enabled one beside it does
  assert_array_equals: the step comes after the one that returns for a disabled button (#toggling) expected property 0 to be &quot;false&quot; but got undefined (expected array [&quot;false&quot;, &quot;false&quot;, &quot;true&quot;] got [undefined, undefined, undefined])
  FAIL  toggle works on every type but submit and reset
  assert_array_equals: toggle does nothing on a submit or reset button only (#the-toggle-attribute) expected property 0 to be &quot;true&quot; but got undefined (expected array [&quot;true&quot;, &quot;true&quot;, &quot;false&quot;, &quot;false&quot;] got [undefined, undefined, undefined, undefined])
  FAIL  a custom command fires after the state has changed
  assert_array_equals: the button changes first, then its command fires (#example-command) expected property 1 to be &quot;true&quot; but got undefined (expected array [&quot;--bold&quot;, &quot;true&quot;] got [&quot;--bold&quot;, undefined])
  FAIL  a button that controls a built-in target leaves pressed alone
  assert_array_equals: only the button with an unknown command toggles (#toggling, &quot;controls a built-in target&quot;) expected property 0 to be &quot;false&quot; but got undefined (expected array [&quot;false&quot;, &quot;false&quot;, &quot;true&quot;] got [undefined, undefined, undefined])
  FAIL  input and change are plain events, and only input is composed
  assert_array_equals: both events fire (#toggling) lengths differ, expected array [&quot;input&quot;, &quot;change&quot;] length 2, got [] length 0
  FAIL  input and change are trusted
  assert_array_equals: the user agent fires them, so they are trusted (#toggling) lengths differ, expected array [&quot;input true&quot;, &quot;change true&quot;] length 2, got [] length 0
  FAIL  in a shadow tree, a button toggles, and only input reaches the host
  assert_equals: three clicks toggle a button in a shadow tree three times (#toggling) expected (string) &quot;true&quot; but got (undefined) undefined
  FAIL  every way to activate a button toggles it
  assert_equals: a click on an element inside the button activates it (#toggling) expected (string) &quot;true&quot; but got (undefined) undefined
  FAIL  a click event that is not a MouseEvent does not toggle
  assert_equals: precondition: a toggle button without pressed is not pressed (#the-pressed-attribute) expected (string) &quot;false&quot; but got (undefined) undefined
  FAIL  what a click listener changes counts, because toggling comes after the click
  assert_equals: the state a click listener sets is the one that is toggled (#toggling) expected &quot;false&quot; but got &quot;true&quot;
  FAIL  canceling the click anywhere on its path keeps the state
  assert_equals: precondition: a toggle button without pressed is not pressed (#the-pressed-attribute) expected (string) &quot;false&quot; but got (undefined) undefined
  FAIL  the user can&#39;t toggle a disabled button with the mouse or the keyboard
  assert_equals: precondition: a click toggles the enabled button (#toggling) expected (string) &quot;false&quot; but got (undefined) undefined
  FAIL  a click event from script does not toggle a disabled button
  assert_array_equals: the step comes after the one that returns for a disabled button: one with the attribute, or in a disabled fieldset but not in its first legend (#toggling) expected property 0 to be &quot;false&quot; but got undefined (expected array [&quot;false&quot;, &quot;true&quot;, &quot;false&quot;] got [undefined, undefined, undefined])
  FAIL  activation goes by the state of pressed, whatever its value is
  assert_equals: pressed=&quot;false&quot; is the Pressed state, so activation releases it (#the-pressed-attribute) expected (object) null but got (string) &quot;false&quot;
  FAIL  only a button element with toggle toggles, from when it gets the attribute
  assert_array_equals: a button without toggle keeps its state (#the-pressed-attribute) expected property 0 to be &quot;false&quot; but got undefined (expected array [&quot;false&quot;, &quot;true&quot;] got [undefined, undefined])
  FAIL  a button that isn&#39;t connected toggles, and fires no events
  assert_equals: an activation presses a button that isn&#39;t connected (#toggling) expected (string) &quot;true&quot; but got (undefined) undefined
  FAIL  a button that a click listener removes toggles, and fires no events
  assert_equals: the button toggles after the click, also when a listener has removed it (#toggling) expected (string) &quot;true&quot; but got (undefined) undefined
  FAIL  change fires whatever an input listener does
  assert_array_equals: change always follows input: no step between them looks at the state, at toggle, or at whether the button is still connected (#toggling) lengths differ, expected array [&quot;input false&quot;, &quot;change false&quot;] length 2, got [] length 0
  FAIL  a button in a document that has no window does not toggle
  assert_equals: precondition, in the page: a toggle button without pressed is not pressed (#the-pressed-attribute) expected (string) &quot;false&quot; but got (undefined) undefined
  FAIL  a button in the document of a removed frame does not toggle
  assert_equals: precondition, in a frame: a toggle button without pressed is not pressed (#the-pressed-attribute) expected (string) &quot;false&quot; but got (undefined) undefined
  FAIL  the events come in order: click, input, change, command
  assert_array_equals: click, then the change of state with input and change, then the command (#toggling) lengths differ, expected array [&quot;click false&quot;, &quot;input true&quot;, &quot;change true&quot;, &quot;command true&quot;] length 4, got [&quot;click undefined&quot;, &quot;command undefined&quot;] length 2
  FAIL  the attributes alone decide whether a button controls a built-in target
  assert_equals: #custom: a custom command, no command, or no commandfor: a toggle button without pressed is not pressed (#the-pressed-attribute) expected (string) &quot;false&quot; but got (undefined) undefined
  FAIL  a button that controls a built-in target keeps the state the page gave it
  assert_equals: precondition: a toggle button without pressed is not pressed (#the-pressed-attribute) expected (string) &quot;false&quot; but got (undefined) undefined
  FAIL  the command of a toggle button without a type fires in a form
  assert_equals: a toggle button without a type in a form toggles (#the-toggle-attribute) expected (string) &quot;true&quot; but got (undefined) undefined
  FAIL  the popover of a toggle button without a type opens in a form
  assert_equals: precondition: a toggle button without pressed is not pressed (#the-pressed-attribute) expected (string) &quot;false&quot; but got (undefined) undefined
  FAIL  the user can close a popover with the toggle button that opened it, without a type in a form
  assert_equals: precondition: a is a toggle button (#idl) expected (string) &quot;false&quot; but got (undefined) undefined</pre>

  </details>
- `toggle-button/tests/reftests/disabled-mixed-pressed.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  doesn&#39;t look like disabled-mixed-pressed-ref.html
  The screenshots look the same.</pre>

  </details>
- `toggle-button/tests/reftests/disabled-mixed.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  doesn&#39;t look like disabled-mixed-ref.html
  The screenshots look the same.</pre>

  </details>
- `toggle-button/tests/reftests/disabled-pressed.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  doesn&#39;t look like disabled-pressed-ref.html
  The screenshots look the same.</pre>

  </details>
- `toggle-button/tests/reftests/mixed-pressed.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  doesn&#39;t look like mixed-pressed-ref.html
  The screenshots look the same.</pre>

  </details>
- `toggle-button/tests/reftests/mixed.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  doesn&#39;t look like mixed-ref.html
  The screenshots look the same.</pre>

  </details>
- `toggle-button/tests/reftests/pressed.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  doesn&#39;t look like pressed-ref.html
  The screenshots look the same.</pre>

  </details>
- `wpt_internal/toggle-button/groups.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] of several buttons that join when they are inserted, the first in tree order stays pressed
    assert_array_equals: the buttons are inserted at the same time, so they join in tree order: a stays, and c gives way (#groups) expected property 0 to be &quot;true&quot; but got &quot;false&quot; (expected array [&quot;true&quot;, &quot;mixed&quot;, &quot;false&quot;] got [&quot;false&quot;, &quot;mixed&quot;, &quot;true&quot;])
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/toggle-button/manual/appearance-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/toggle-button/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>11 passed</summary>

- `wpt_internal/toggle-button/reftests/pressed.html`
- `wpt_internal/toggle-button/reftests/disabled-pressed.html`
- `wpt_internal/toggle-button/reftests/disabled-mixed.html`
- `wpt_internal/toggle-button/reftests/mixed-pressed.html`
- `wpt_internal/toggle-button/reftests/mixed.html`
- `wpt_internal/toggle-button/reftests/disabled-mixed-pressed.html`
- `wpt_internal/toggle-button/toggle.html`
- `wpt_internal/toggle-button/edge-cases.html`
- `wpt_internal/toggle-button/forms.html`
- `wpt_internal/toggle-button/accessibility.html`
- `wpt_internal/toggle-button/idl.html`

</details>

### Memory safety: Not passed

116 tests ran as expected, 3 didn't: 2 of them also fail without the feature. New failures: wpt_internal/toggle-button/groups.html

Ran 2026-12-26 07:00 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

121 tests: 116 passed, 2 skipped, 2 known failures, 1 failed.

#### Didn't pass or didn't run

- `wpt_internal/toggle-button/groups.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] of several buttons that join when they are inserted, the first in tree order stays pressed
    assert_array_equals: the buttons are inserted at the same time, so they join in tree order: a stays, and c gives way (#groups) expected property 0 to be &quot;true&quot; but got &quot;false&quot; (expected array [&quot;true&quot;, &quot;mixed&quot;, &quot;false&quot;] got [&quot;false&quot;, &quot;mixed&quot;, &quot;true&quot;])
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html-aam/accname-computation-by-element/other-form-elements.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [54208:57300:1225/224951.721:FATAL:third_party\blink\renderer\platform\wtf\casting.h:139] Check failed: IsA&lt;Derived&gt;(from). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff7abe3866a+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff7abe5d80b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff7ac06af33+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff7ac06aa26+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::CheckLogMessage::~CheckLogMessage [0x7ff7ac0cb460+b0] (D:\src\chromium\src\base\check.cc:205)
  STDERR: 	content_shell!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7ff7ac0cad3b+b] (D:\src\chromium\src\base\check.cc:378)
  STDERR: 	content_shell!blink::To&lt;blink::HTMLInputElement,blink::Element&gt; [0x7ff7b7f308d7+177]
  STDERR: 	content_shell!blink::AXNodeObject::NativeTextAlternative [0x7ff7b84ce84d+5c4d]
  STDERR: 	content_shell!blink::AXNodeObject::TextAlternative [0x7ff7b84c4096+1cb6]</pre>

  </details>
- `external/wpt/html-aam/roles.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] el-tbody
    assert_equals: &lt;tbody data-testname=&quot;el-tbody&quot; data-expectedrole=&quot;rowgroup&quot; class=&quot;ex&quot;&gt;\n    &lt;tr&gt;\n      &lt;th&gt;1&lt;/th&gt;\n      &lt;td&gt;2&lt;/td&gt;\n      &lt;td&gt;3&lt;/td&gt;\n    &lt;/tr&gt;\n    &lt;tr&gt;\n      &lt;th&gt;4&lt;/th&gt;\n      &lt;td&gt;5&lt;/td&gt;\n      &lt;td&gt;6&lt;/td&gt;\n    &lt;/tr&gt;\n  &lt;/tbody&gt; expected &quot;rowgroup&quot; but got &quot;none&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/toggle-button/manual/appearance-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/toggle-button/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>116 passed</summary>

- `wpt_internal/toggle-button/accessibility.html`
- `wpt_internal/toggle-button/toggle.html`
- `wpt_internal/toggle-button/forms.html`
- `wpt_internal/toggle-button/idl.html`
- `wpt_internal/toggle-button/edge-cases.html`
- `wpt_internal/toggle-button/reftests/pressed.html`
- `wpt_internal/toggle-button/reftests/disabled-mixed.html`
- `wpt_internal/toggle-button/reftests/disabled-pressed.html`
- `wpt_internal/toggle-button/reftests/mixed.html`
- `wpt_internal/toggle-button/reftests/disabled-mixed-pressed.html`
- `wpt_internal/toggle-button/reftests/mixed-pressed.html`
- `external/wpt/html-aam/optgroup-name.tentative.html`
- `external/wpt/html-aam/summary.html`
- `external/wpt/html-aam/accname-computation-by-element/area.html`
- `external/wpt/html-aam/accname-computation-by-element/input-image.html`
- `external/wpt/html-aam/accname-computation-by-element/table.html`
- `external/wpt/html-aam/accname-computation-by-element/fieldset.html`
- `external/wpt/html-aam/accname-computation-by-element/inputs-with-placeholders.html`
- `external/wpt/html-aam/accname-computation-by-element/output.html`
- `external/wpt/html-aam/accname-computation-by-element/section-and-grouping-elements.html`
- `external/wpt/html-aam/accname-computation-by-element/img.html`
- `external/wpt/html-aam/accname-computation-by-element/iframe.html`
- `external/wpt/html-aam/accname-computation-by-element/summary.html`
- `external/wpt/html-aam/accname-computation-by-element/input-button-submit-reset.html`
- `external/wpt/html-aam/accname-computation-by-element/phrasing-elements.html`
- `external/wpt/html-aam/accname-computation-by-element/a.html`
- `external/wpt/html-aam/accname-computation-by-element/button.html`
- `external/wpt/html-aam/accname-computation-by-element/tr-td-th.tentative.html`
- `external/wpt/html-aam/accname-computation-by-element/figure.html`
- `external/wpt/html-aam/roles.html`
- `external/wpt/html-aam/optgroup-role.tentative.html`
- `external/wpt/html-aam/area-role.html`
- `external/wpt/html-aam/hidden-names.html`
- `external/wpt/html-aam/roles-generic.tentative.html`
- `external/wpt/html-aam/roles-contextual.tentative.html`
- `external/wpt/html-aam/names.html`
- `external/wpt/html-aam/roles-generic.html`
- `external/wpt/html-aam/roles-minimum.tentative.html`
- `external/wpt/html-aam/table-roles.html`
- `external/wpt/html-aam/aside-in-prefixed-article.html`
- `external/wpt/html-aam/dir-role.tentative.html`
- `external/wpt/html-aam/roles-dynamic-switch.window.html`
- `external/wpt/html-aam/img-src-srcset-roles.tentative.html`
- `external/wpt/html-aam/roles-contextual.html`
- `external/wpt/html-aam/heading/invalid-nesting.html`
- `external/wpt/html-aam/figure-name-no-figcaption.tentative.html`
- `external/wpt/html/semantics/forms/resetting-a-form/reset-form-event-realm.html`
- `external/wpt/html/semantics/forms/resetting-a-form/reset-form.html`
- `external/wpt/html/semantics/forms/resetting-a-form/reset-event.html`
- `external/wpt/html/semantics/forms/resetting-a-form/reset-form-2.html`
- `external/wpt/html/semantics/forms/resetting-a-form/form-attribute-detach-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html` (TIMEOUT (alone: PASS))
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/the-button-element/button-form-refers-to-elements-with-duplicate-ids-crash.html`
- `external/wpt/html/semantics/forms/the-button-element/button-type-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/semantics/forms/the-button-element/button-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validation.html`
- `external/wpt/html/semantics/forms/the-button-element/button-type.html`
- `external/wpt/html/semantics/forms/the-button-element/button-willvalidate-readonly-attribute.html`
- `external/wpt/html/semantics/forms/the-button-element/controls-inside-link-activation.tentative.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-children.html`
- `external/wpt/html/semantics/forms/the-button-element/button-labels.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-resets-with-commandfor.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-submits-with-commandfor.html`
- `external/wpt/html/semantics/forms/the-button-element/active-onblur.html`
- `external/wpt/html/semantics/forms/the-button-element/button-willvalidate.html`
- `external/wpt/html/semantics/forms/the-button-element/button-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-button-element/button-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-button-element/button-menu-historical.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validationmessage.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-events.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-submits.html`
- `external/wpt/html/semantics/forms/the-button-element/button-activate-keyup-prevented.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-children-jssubmit.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-children.html`
- `external/wpt/html/semantics/forms/the-button-element/button-activate.html`

</details>

### Regressions: Passed

105 tests ran as expected, 2 didn't: 2 of them also fail without the feature.

Ran 2026-12-26 07:00 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

107 tests: 105 passed, 2 known failures.

#### Didn't pass or didn't run

- `external/wpt/html-aam/accname-computation-by-element/other-form-elements.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [55768:53372:1225/224216.972:FATAL:third_party\blink\renderer\platform\wtf\casting.h:139] Check failed: IsA&lt;Derived&gt;(from). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffefd186195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffefd160e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffefcfbeb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffefcfbea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::CheckLogMessage::~CheckLogMessage [0x7ffefcf891db+5b] (o:\base\check.cc:205)
  STDERR: 	base!logging::CheckNoreturnError::~CheckNoreturnError [0x7ffefcf88c4b+b] (o:\base\check.cc:373)
  STDERR: 	blink_modules!blink::To&lt;blink::HTMLInputElement,blink::Element&gt; [0x7ffebda270e8+78]
  STDERR: 	blink_modules!blink::AXNodeObject::NativeTextAlternative [0x7ffebda0d9c7+2357]
  STDERR: 	blink_modules!blink::AXNodeObject::TextAlternative [0x7ffebda09a2e+b7e]
  STDERR: 	blink_modules!blink::AXObject::GetName [0x7ffebda83fbc+cc]
  STDERR: 	blink_modules!blink::AXNodeObject::GetName [0x7ffebda08686+56]
  STDERR: 	content_shell!blink::InternalsAccessibility::getComputedLabel [0x7ff6cc683d38+d8] (o:\third_party\blink\renderer\modules\accessibility\testing\internals_accessibility.cc:170)</pre>

  </details>
- `external/wpt/html-aam/roles.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] el-tbody
    assert_equals: &lt;tbody data-testname=&quot;el-tbody&quot; data-expectedrole=&quot;rowgroup&quot; class=&quot;ex&quot;&gt;\n    &lt;tr&gt;\n      &lt;th&gt;1&lt;/th&gt;\n      &lt;td&gt;2&lt;/td&gt;\n      &lt;td&gt;3&lt;/td&gt;\n    &lt;/tr&gt;\n    &lt;tr&gt;\n      &lt;th&gt;4&lt;/th&gt;\n      &lt;td&gt;5&lt;/td&gt;\n      &lt;td&gt;6&lt;/td&gt;\n    &lt;/tr&gt;\n  &lt;/tbody&gt; expected &quot;rowgroup&quot; but got &quot;none&quot;
  Harness: the test ran to completion.</pre>

  </details>

<details markdown="1"><summary>105 passed</summary>

- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/resetting-a-form/reset-form-2.html`
- `external/wpt/html/semantics/forms/resetting-a-form/reset-form.html`
- `external/wpt/html/semantics/forms/resetting-a-form/reset-form-event-realm.html`
- `external/wpt/html/semantics/forms/resetting-a-form/form-attribute-detach-crash.html`
- `external/wpt/html/semantics/forms/resetting-a-form/reset-event.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-submits.html`
- `external/wpt/html/semantics/forms/the-button-element/active-onblur.html`
- `external/wpt/html/semantics/forms/the-button-element/button-type-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/semantics/forms/the-button-element/button-activate-keyup-prevented.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-children.html`
- `external/wpt/html/semantics/forms/the-button-element/button-willvalidate.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-children.html`
- `external/wpt/html/semantics/forms/the-button-element/button-activate.html`
- `external/wpt/html/semantics/forms/the-button-element/button-type.html`
- `external/wpt/html/semantics/forms/the-button-element/button-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-children-jssubmit.html`
- `external/wpt/html/semantics/forms/the-button-element/button-menu-historical.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-resets-with-commandfor.html`
- `external/wpt/html/semantics/forms/the-button-element/button-events.html`
- `external/wpt/html/semantics/forms/the-button-element/controls-inside-link-activation.tentative.html`
- `external/wpt/html/semantics/forms/the-button-element/button-labels.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validationmessage.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-form-refers-to-elements-with-duplicate-ids-crash.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-submits-with-commandfor.html`
- `external/wpt/html/semantics/forms/the-button-element/button-willvalidate-readonly-attribute.html`
- `external/wpt/html/semantics/forms/the-button-element/button-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validation.html`
- `external/wpt/html-aam/accname-computation-by-element/input-image.html`
- `external/wpt/html-aam/accname-computation-by-element/summary.html`
- `external/wpt/html-aam/accname-computation-by-element/area.html`
- `external/wpt/html-aam/accname-computation-by-element/input-button-submit-reset.html`
- `external/wpt/html-aam/accname-computation-by-element/button.html`
- `external/wpt/html-aam/accname-computation-by-element/table.html`
- `external/wpt/html-aam/accname-computation-by-element/iframe.html`
- `external/wpt/html-aam/accname-computation-by-element/inputs-with-placeholders.html`
- `external/wpt/html-aam/accname-computation-by-element/a.html`
- `external/wpt/html-aam/accname-computation-by-element/phrasing-elements.html`
- `external/wpt/html-aam/accname-computation-by-element/output.html`
- `external/wpt/html-aam/accname-computation-by-element/tr-td-th.tentative.html`
- `external/wpt/html-aam/accname-computation-by-element/figure.html`
- `external/wpt/html-aam/accname-computation-by-element/fieldset.html`
- `external/wpt/html-aam/accname-computation-by-element/section-and-grouping-elements.html`
- `external/wpt/html-aam/accname-computation-by-element/img.html`
- `external/wpt/html-aam/roles-minimum.tentative.html`
- `external/wpt/html-aam/heading/invalid-nesting.html`
- `external/wpt/html-aam/img-src-srcset-roles.tentative.html`
- `external/wpt/html-aam/roles-dynamic-switch.window.html`
- `external/wpt/html-aam/roles-generic.tentative.html`
- `external/wpt/html-aam/table-roles.html`
- `external/wpt/html-aam/roles-generic.html`
- `external/wpt/html-aam/roles-contextual.html`
- `external/wpt/html-aam/roles.html`
- `external/wpt/html-aam/optgroup-name.tentative.html`
- `external/wpt/html-aam/aside-in-prefixed-article.html`
- `external/wpt/html-aam/area-role.html`
- `external/wpt/html-aam/figure-name-no-figcaption.tentative.html`
- `external/wpt/html-aam/names.html`
- `external/wpt/html-aam/hidden-names.html`
- `external/wpt/html-aam/summary.html`
- `external/wpt/html-aam/dir-role.tentative.html`
- `external/wpt/html-aam/optgroup-role.tentative.html`
- `external/wpt/html-aam/roles-contextual.tentative.html`

</details>

### Security review: Passed

- No new IPC, no parsing of untrusted input beyond attribute keyword comparison (EqualIgnoringAsciiCase, AtomicString equality), no arithmetic or buffers.
- Script runs only where it already can: the input and change events are dispatched from activation behavior after the click event, as a checkbox does, never during style or layout.
- Group enforcement removes the pressed attribute of other buttons from ParseAttribute and from InsertedInto, as HTMLDetailsElement's name groups already do (no synchronous script: custom element reactions and mutation records are queued).
- Form owner changes set a flag and enqueue a microtask bound with WrapWeakPersistent, so a collected button is never touched; the microtask copies the pending buttons into a HeapVector before it mutates attributes.
- Traversals copy into `HeapVector<Member<>>` before removing attributes.
- Accessibility reads the command target's muted, paused and fullscreen state through existing const getters.
- Nothing is cross-origin: groups are limited to one tree and one form owner.
- Independent review: ok.
- No memory-safety or cross-origin issues: group changes collect the affected buttons into garbage-collected vectors before changing them, the deferred form-owner check holds only a weak reference, and the patch follows the same attribute-changing pattern as `<details name>` at base.
- The only script it runs is the trusted input and change events after a toggle, and the only data it exposes (a form entry for a pressed, named button, and the accessibility pressed state) is already visible through the page's attributes.

Ran 2026-12-26 07:00 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Pending**

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/toggle-button`.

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
