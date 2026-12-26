# Link delegation patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-26 rebuilt this patch on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

0/147 proposal tests; web_tests: 5 tests ran as expected, 3 didn't: New failures: wpt_internal/link-delegation/events.html, wpt_internal/link-delegation/delegation.html, wpt_internal/link-delegation/edge-cases.html

Ran 2026-12-26 06:40 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

17 tests: 5 passed, 2 skipped, 10 failed.

#### Didn't pass or didn't run

- `link-delegation/tests/accessibility.html`: **failed** (0/4 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the area is not exposed as a link
  assert_equals: precondition: the feature is supported (#idl) expected (object) Element node &lt;a id=&quot;a&quot; href=&quot;#a&quot;&gt;Title&lt;/a&gt; but got (undefined) undefined
  FAIL  an area for a button is not exposed as a button
  assert_equals: precondition: the feature is supported (#idl) expected (object) Element node &lt;button type=&quot;button&quot; id=&quot;b&quot;&gt;Open&lt;/button&gt; but got (undefined) undefined
  FAIL  an area is not a tab stop
  assert_equals: precondition: the feature is supported (#idl) expected (object) Element node &lt;a id=&quot;a&quot; href=&quot;#a&quot; tabindex=&quot;0&quot;&gt;A&lt;/a&gt; but got (undefined) undefined
  FAIL  the keyboard uses the target as always
  assert_equals: the area delegates (#activation) expected 2 but got 1</pre>

  </details>
- `link-delegation/tests/buttons.html`: **failed** (0/16 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a click in the area goes to the button
  assert_equals: a click in the area goes to the button, once (#activation) expected 1 but got 0
  FAIL  a disabled button is not a target
  assert_equals: an enabled one is (#the-activates-attribute) expected 1 but got 0
  FAIL  two areas that hold each other&#39;s buttons do not loop
  assert_array_equals: across once (#circular) expected property 1 to be 1 but got 0 (expected array [0, 1] got [0, 0])
  FAIL  a submit button submits its form
  assert_equals: the button submits its form (#activation) expected Element node &lt;button id=&quot;b&quot; name=&quot;n&quot; value=&quot;v&quot;&gt;Send&lt;/button&gt; but got null
  FAIL  a button with a command opens its dialog
  assert_true: the command runs (#activation) expected true got false
  FAIL  an area for a button with popovertarget opens and closes the popover
  assert_equals: each click in the area opens or closes the popover (#light-dismiss) expected true but got false
  FAIL  an area for a button with the toggle-popover command opens and closes the popover
  assert_equals: each click in the area opens or closes the popover (#light-dismiss) expected true but got false
  FAIL  a reset button resets its form
  assert_equals: a reset button resets its form (#activation) expected &quot;before&quot; but got &quot;after&quot;
  FAIL  a button in a disabled fieldset is not a target
  assert_equals: and is a target when the fieldset is not (#the-activates-attribute) expected 1 but got 0
  FAIL  the button is the source of its command and of its popover
  assert_equals: the command event fires (#activation) expected 1 but got 0
  FAIL  the button, not the press in the area, closes the popover
  assert_true: precondition: the area opens the popover (#activation) expected true got false
  FAIL  a click anywhere else still closes the popover
  assert_true: precondition: the area opens the popover (#activation) expected true got false
  FAIL  selecting text in the area leaves the popover open
  assert_true: precondition: the area opens the popover (#activation) expected true got false
  FAIL  a press and a release that are not both in the area leave the popover open
  assert_true: precondition: the area opens the popover (#activation) expected true got false
  FAIL  areas for buttons that only show or only hide a popover
  assert_true: show (#activation) expected true got false
  FAIL  a middle click is not delegated to a button
  assert_equals: a click goes to the button (#activation) expected 1 but got 0</pre>

  </details>
- `link-delegation/tests/delegation.html`: **failed** (0/67 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a click in the area goes to the link
  assert_array_equals: a click on the text goes to the link, once (#activation) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  the link is followed, also when it is outside the area
  assert_equals: the link is followed (#activation) expected &quot;#delegated&quot; but got &quot;&quot;
  FAIL  several areas can share a link
  assert_array_equals: both areas go to the link (#the-activates-attribute) lengths differ, expected array [&quot;a&quot;, &quot;a&quot;] length 2, got [] length 0
  FAIL  a button in the area keeps its click
  assert_array_equals: the rest of the area still delegates (#finding-the-area) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  an element in a button in the area keeps its click
  assert_array_equals: the rest of the area still delegates (#finding-the-area) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  a disabled button in the area keeps its click
  assert_array_equals: the rest of the area still delegates (#finding-the-area) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  a text field in the area keeps its click
  assert_array_equals: the rest of the area still delegates (#finding-the-area) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  a checkbox label in the area keeps its click
  assert_array_equals: the rest of the area still delegates (#finding-the-area) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  a textarea in the area keeps its click
  assert_array_equals: the rest of the area still delegates (#finding-the-area) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  a summary in the area keeps its click
  assert_array_equals: the rest of the area still delegates (#finding-the-area) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  a link with no href in the area keeps its click
  assert_array_equals: the rest of the area still delegates (#finding-the-area) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  an element with tabindex in the area keeps its click
  assert_array_equals: the rest of the area still delegates (#finding-the-area) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  editable text in the area keeps its click
  assert_array_equals: the rest of the area still delegates (#finding-the-area) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  the contents of a details element delegate
  assert_array_equals: the contents of details delegate (#finding-the-area) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  an open popover in the area does not delegate
  assert_array_equals: the area does (#finding-the-area) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  shadow trees in the area
  assert_array_equals: text in a shadow tree delegates (#finding-the-area) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  a press that begins on a button and ends in the area does nothing
  assert_array_equals: a whole click in the area does (#activation) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  selecting text does not follow the link
  assert_array_equals: the next click does (#activation) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  an area without a link that can be reached does nothing
  assert_array_equals: a link that can be reached works (#the-activates-attribute) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  a list box in the area keeps its click, too
  assert_equals: the rest of the area delegates (#finding-the-area) expected 1 but got 0
  FAIL  an audio player with controls in the area keeps its click, too
  assert_equals: the rest of the area delegates (#finding-the-area) expected 1 but got 0
  FAIL  a video player with controls in the area keeps its click, too
  assert_equals: the rest of the area delegates (#finding-the-area) expected 1 but got 0
  FAIL  an image with an image map in the area keeps its click, too
  assert_equals: the rest of the area delegates (#finding-the-area) expected 1 but got 0
  FAIL  an SVG link in the area keeps its click, too
  assert_equals: the rest of the area delegates (#finding-the-area) expected 1 but got 0
  FAIL  an element in a summary in the area keeps its click, too
  assert_equals: the rest of the area delegates (#finding-the-area) expected 1 but got 0
  FAIL  a label with no control in the area keeps its click, too
  assert_equals: the rest of the area delegates (#finding-the-area) expected 1 but got 0
  FAIL  another link in the area keeps its click, too
  assert_equals: the rest of the area delegates (#finding-the-area) expected 1 but got 0
  FAIL  an element whose tabindex is not a number in the area keeps its click, too
  assert_equals: the rest of the area delegates (#finding-the-area) expected 1 but got 0
  FAIL  an SVG element with tabindex in the area keeps its click, too
  assert_equals: the rest of the area delegates (#finding-the-area) expected 1 but got 0
  FAIL  an element in an element with tabindex in the area keeps its click, too
  assert_equals: the rest of the area delegates (#finding-the-area) expected 1 but got 0
  FAIL  an element in editable text in the area keeps its click, too
  assert_equals: the rest of the area delegates (#finding-the-area) expected 1 but got 0
  FAIL  editable text with the attribute in the area keeps its click, too
  assert_equals: the rest of the area delegates (#finding-the-area) expected 1 but got 0
  FAIL  plain text that is editable in the area keeps its click, too
  assert_equals: the rest of the area delegates (#finding-the-area) expected 1 but got 0
  FAIL  an element in a disabled button in the area keeps its click, too
  assert_equals: the rest of the area delegates (#finding-the-area) expected 1 but got 0
  FAIL  an area in editable text in the area keeps its click, too
  assert_equals: the rest of the area delegates (#finding-the-area) expected 1 but got 0
  FAIL  the shapes of an image map keep their clicks
  assert_array_equals: the rest of the area delegates (#finding-the-area) expected property 0 to be 1 but got 0 (expected array [1, 1] got [0, 0])
  FAIL  a ::scroll-button() in the area keeps its click
  assert_equals: a click on a slide delegates (#finding-the-area) expected 1 but got 0
  FAIL  an element that has only a role delegates
  assert_equals: a click on an element that has only a role is a click on the area (#finding-the-area) expected 1 but got 0
  FAIL  an image with no image map delegates
  assert_equals: a click on an image with no image map is a click on the area (#finding-the-area) expected 1 but got 0
  FAIL  a video with no controls delegates
  assert_equals: a click on a video with no controls is a click on the area (#finding-the-area) expected 1 but got 0
  FAIL  a canvas delegates
  assert_equals: a click on a canvas is a click on the area (#finding-the-area) expected 1 but got 0
  FAIL  an SVG image delegates
  assert_equals: a click on an SVG image is a click on the area (#finding-the-area) expected 1 but got 0
  FAIL  an SVG element with the attribute delegates
  assert_equals: a click on an SVG element with the attribute is a click on the area (#finding-the-area) expected 1 but got 0
  FAIL  an element with contenteditable=false delegates
  assert_equals: a click on an element with contenteditable=false is a click on the area (#finding-the-area) expected 1 but got 0
  FAIL  a summary that is not the first one delegates
  assert_equals: a click on a summary that is not the first one is a click on the area (#finding-the-area) expected 1 but got 0
  FAIL  a legend delegates
  assert_equals: a click on a legend is a click on the area (#finding-the-area) expected 1 but got 0
  FAIL  a dialog that is not modal delegates
  assert_equals: a click on a dialog that is not modal is a click on the area (#finding-the-area) expected 1 but got 0
  FAIL  a popover attribute on an element shown by style delegates
  assert_equals: a click on a popover attribute on an element shown by style is a click on the area (#finding-the-area) expected 1 but got 0
  FAIL  an area in an editor that can not be edited itself delegates
  assert_equals: it is not editable (#the-activates-attribute) expected 1 but got 0
  FAIL  a modal dialog in the area does not delegate
  assert_equals: precondition: the area delegates (#activation) expected 1 but got 0
  FAIL  an open popover with the attribute delegates
  assert_array_equals: a popover can be an area itself (#finding-the-area) lengths differ, expected array [&quot;b&quot;] length 1, got [] length 0
  FAIL  an area with tabindex delegates
  assert_array_equals: tabindex on the area itself changes nothing (#finding-the-area) lengths differ, expected array [&quot;b&quot;] length 1, got [] length 0
  FAIL  slots and shadow trees are followed in the flat tree
  assert_array_equals: content in the slot of an area is in the area (#finding-the-area) lengths differ, expected array [&quot;in&quot;] length 1, got [] length 0
  FAIL  a button in a closed shadow tree keeps its click
  assert_equals: text in a closed shadow tree delegates (#finding-the-area) expected 1 but got 0
  FAIL  the press and the release both have to be in the area
  assert_equals: both ends are in the area, and no text was selected (#activation) expected 1 but got 0
  FAIL  a press in one area and a release in another do nothing
  assert_array_equals: precondition: both areas delegate (#nesting) lengths differ, expected array [&quot;outer&quot;, &quot;inner&quot;] length 2, got [] length 0
  FAIL  text that was selected before does not stop a click
  assert_equals: the press selected nothing (#activation) expected 1 but got 0
  FAIL  only a link and a button element are targets
  assert_array_equals: a link is a target (#the-activates-attribute) lengths differ, expected array [&quot;ok&quot;] length 1, got [] length 0
  FAIL  links that are only hard to see are targets
  assert_array_equals: a link that is rendered is a target, however it looks (#the-activates-attribute) lengths differ, expected array [&quot;clipped&quot;, &quot;transparent&quot;, &quot;negative&quot;, &quot;visible&quot;, &quot;far&quot;, &quot;empty&quot;] length 6, got [] length 0
  FAIL  the target is found again for every click
  assert_equals: it is shown (#the-activates-attribute) expected 1 but got 0
  FAIL  a link that a modal dialog makes inert is not a target
  assert_array_equals: precondition: an area in a modal dialog delegates (#activation) lengths differ, expected array [&quot;in&quot;] length 1, got [] length 0
  FAIL  an area in a shadow tree
  assert_array_equals: script can connect a link in the tree around it (#the-activates-attribute) lengths differ, expected array [&quot;out&quot;] length 1, got [] length 0
  FAIL  a table row can be an area
  assert_equals: a click in a cell goes to the link of the row (#the-activates-attribute) expected 1 but got 0
  FAIL  a label in the area still activates its control
  assert_equals: neither of its two clicks is delegated (#finding-the-area) expected 1 but got 0
  FAIL  a tap is delegated
  assert_equals: a tap in the area is delegated (#activation) expected 1 but got 0
  FAIL  canceling the press or the release does not stop the delegation
  assert_equals: only canceling the click stops it (#activation) expected 1 but got 0
  FAIL  a fullscreen element in the area does not delegate
  assert_equals: precondition: the area delegates (#activation) expected 1 but got 0</pre>

  </details>
- `link-delegation/tests/events.html`: **failed** (0/27 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the link gets a click of its own, after the first one
  promise_test: Unhandled rejection with value: object &quot;Error: no click reached the target (#activation)&quot;
  FAIL  modifier keys and the rest are copied
  promise_test: Unhandled rejection with value: object &quot;Error: no click reached the target (#activation)&quot;
  FAIL  a click by the user stays trusted
  promise_test: Unhandled rejection with value: object &quot;Error: no click reached the target (#activation)&quot;
  FAIL  canceling the first click stops the delegation
  assert_array_equals: without it, the click is delegated (#activation) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  stopping propagation does not stop the delegation
  assert_array_equals: stopPropagation() does not stop it (#activation) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  click() on the area is delegated
  assert_array_equals: at once (#activation) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  a middle click is delegated as auxclick
  promise_test: Unhandled rejection with value: object &quot;Error: no auxclick reached the target (#activation)&quot;
  FAIL  focus does not move to the link
  assert_array_equals: precondition: delegated (#activation) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  the delegated click has the properties of the user&#39;s click
  assert_equals: delegated (#activation) expected 1 but got 0
  FAIL  a click with the key for a new tab is delegated with it
  assert_equals: delegated (#activation) expected 1 but got 0
  FAIL  both clicks go through the whole tree
  assert_array_equals: two whole dispatches, one after the other (#activation) lengths differ, expected array [&quot;text window capture&quot;, &quot;text area capture&quot;, &quot;text area bubble&quot;, &quot;text window bubble&quot;, &quot;a window capture&quot;, &quot;a area capture&quot;, &quot;a link capture&quot;, &quot;a link bubble&quot;, &quot;a area bubble&quot;, &quot;a window bubble&quot;] length 10, got [&quot;text window capture&quot;, &quot;text area capture&quot;, &quot;text area bubble&quot;, &quot;text window bubble&quot;] length 4
  FAIL  the first click can be canceled anywhere on its path
  assert_equals: without it, the click is delegated (#activation) expected 1 but got 0
  FAIL  canceling the delegated click stops the link
  assert_equals: without it, the link is followed (#activation) expected &quot;#followed&quot; but got &quot;&quot;
  FAIL  a click that is stopped at the window is delegated
  assert_equals: a click that no other listener sees is delegated (#activation) expected 1 but got 0
  FAIL  the area and the target are found after the listeners have run
  assert_array_equals: a listener for the first click can choose the target (#activation) lengths differ, expected array [&quot;b&quot;] length 1, got [] length 0
  FAIL  an element that becomes an area during a click does not get that click
  assert_array_equals: precondition: delegated (#activation) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  a click that does not leave its shadow tree is not delegated
  assert_equals: a composed click in a shadow tree reaches the area (#activation) expected 1 but got 0
  FAIL  which events from script are delegated
  assert_equals: a MouseEvent does (#activation) expected 1 but got 0
  FAIL  clicks that do not bubble
  assert_equals: one at the area itself does (#activation) expected 1 but got 0
  FAIL  click() in the area
  assert_equals: click() on an element in the area (#activation) expected 1 but got 0
  FAIL  the delegated auxclick
  assert_equals: delegated once (#other-ways) expected 1 but got 0
  FAIL  which middle clicks are delegated
  assert_equals: any other middle click is delegated (#other-ways) expected 1 but got 0
  FAIL  the right button delegates no event
  assert_array_equals: a primary click is (#activation) expected property 2 to be 1 but got 0 (expected array [0, 0, 1] got [0, 0, 0])
  FAIL  a middle click in the area opens the link in a new tab
  assert_equals: precondition: the feature is supported (#idl) expected (object) Element node &lt;a id=&quot;a&quot; href=&quot;resources/opened.html?1798265422669-0.546... but got (undefined) undefined
  FAIL  a click with the key for a new tab in the area opens the link in a new tab
  assert_equals: precondition: the feature is supported (#idl) expected (object) Element node &lt;a id=&quot;a&quot; href=&quot;resources/opened.html?1798265422670-0.496... but got (undefined) undefined
  FAIL  the target attribute of the link applies
  assert_true: the link loads in the frame (#activation) expected true got false
  FAIL  a delegated click never focuses the target
  assert_equals: delegated (#activation) expected 1 but got 0</pre>

  </details>
- `link-delegation/tests/idl.html`: **failed** (0/12 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  activatesElement is an accessor on HTMLElement
  assert_not_equals: HTMLElement.prototype has activatesElement (#idl) got disallowed value undefined
  FAIL  the getter returns the element with the ID
  assert_equals: the link with the ID (#idl) expected (object) Element node &lt;a id=&quot;a&quot; href=&quot;#a&quot;&gt;A&lt;/a&gt; but got (undefined) undefined
  FAIL  the setter connects a link that has no ID
  assert_equals: setting an element empties the attribute (#idl) expected (string) &quot;&quot; but got (object) null
  FAIL  the setter throws for an element that is not an HTML element
  assert_throws_js: only an HTML element can be set (#idl) function &quot;() =&gt; { $(&#39;area&#39;).activatesElement = $(&#39;svg&#39;); }&quot; did not throw
  FAIL  changing the attribute disconnects an element that script set
  assert_equals: a new ID wins over the element that script set (#idl) expected Element node &lt;a id=&quot;b&quot; href=&quot;#b&quot;&gt;B&lt;/a&gt; but got Element node &lt;a id=&quot;a&quot; href=&quot;#a&quot;&gt;A&lt;/a&gt;
  FAIL  the first HTML element with the ID is used
  assert_equals: the first HTML element with the ID, in tree order (#idl) expected (object) Element node &lt;a id=&quot;x&quot; class=&quot;first&quot; href=&quot;#1&quot;&gt;1&lt;/a&gt; but got (undefined) undefined
  FAIL  shadow trees limit which element is returned
  assert_equals: an ID finds an element in the same shadow tree (#idl) expected (object) Element node &lt;a id=&quot;inner&quot; href=&quot;#i&quot;&gt;I&lt;/a&gt; but got (undefined) undefined
  FAIL  an element that script set and that is removed is not returned
  assert_equals: an element that is not in the document is not returned (#idl) expected null but got Element node &lt;a id=&quot;a&quot; href=&quot;#a&quot;&gt;A&lt;/a&gt;
  FAIL  the setter converts its value as a nullable HTMLElement
  assert_throws_js: a is not an HTMLElement (#idl) function &quot;() =&gt; { $(&#39;area&#39;).activatesElement = value; }&quot; did not throw
  FAIL  the setter runs custom element reactions
  assert_equals: the reaction runs before the setter returns (#idl) expected &quot;[[null,\&quot;\&quot;]]&quot; but got &quot;[]&quot;
  FAIL  the attribute is reflected on elements that are never areas
  assert_equals: on a button (#idl) expected (object) Element node &lt;a id=&quot;a&quot; href=&quot;#a&quot; activates=&quot;b&quot;&gt;A&lt;/a&gt; but got (undefined) undefined
  FAIL  the default sanitizer removes the attribute
  assert_equals: precondition: the feature is supported (#idl) expected (object) Element node &lt;a id=&quot;a&quot; href=&quot;#a&quot;&gt;A&lt;/a&gt; but got (undefined) undefined</pre>

  </details>
- `link-delegation/tests/nesting.html`: **failed** (0/10 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the innermost area gets the click
  assert_array_equals: the innermost area gets the click, and only that one (#nesting) lengths differ, expected array [&quot;inner&quot;] length 1, got [] length 0
  FAIL  an inner area with activates=&quot;&quot; does nothing
  assert_array_equals: the outer area still works (#nesting) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  an inner area with activates=&quot;missing&quot; does nothing
  assert_array_equals: the outer area still works (#nesting) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  two areas that hold each other&#39;s links do not loop
  assert_array_equals: delegated once, to the other area&#39;s link (#circular) lengths differ, expected array [&quot;two&quot;] length 1, got [] length 0
  FAIL  areas that name each other, themselves, or a chain do nothing
  assert_array_equals: the last area names a link (#circular) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  the attribute does nothing on a link or inside one
  assert_array_equals: a link with the attribute can still be a target (#circular) lengths differ, expected array [&quot;three&quot;, &quot;four&quot;, &quot;five&quot;, &quot;four&quot;] length 4, got [&quot;three&quot;, &quot;four&quot;, &quot;five&quot;] length 3
  FAIL  three levels of areas
  assert_array_equals: each level has its own link, and one click goes to one of them (#nesting) lengths differ, expected array [&quot;a1&quot;, &quot;a2&quot;, &quot;a3&quot;] length 3, got [] length 0
  FAIL  the attribute does nothing in a button, a label, or a summary
  assert_array_equals: the area around them delegates (#the-activates-attribute) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  the attribute does nothing on a control
  assert_array_equals: the element around them is (#the-activates-attribute) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0
  FAIL  circular references that script makes
  assert_array_equals: a link ends the delegation, also when it names another link (#circular) lengths differ, expected array [&quot;a&quot;] length 1, got [] length 0</pre>

  </details>
- `link-delegation/tests/rendering.html`: **failed** (0/11 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the default cursor
  assert_equals: in an area (#rendering) expected &quot;pointer&quot; but got &quot;auto&quot;
  FAIL  :delegate-hover
  assert_array_equals: over the area (#pseudo-classes) expected property 0 to be true but got false (expected array [true, false] got [false, false])
  FAIL  :delegate-active
  assert_true: while the area is pressed (#pseudo-classes) expected true got false
  FAIL  the default cursor on the parts that do not delegate
  assert_equals: in an area (#rendering) expected &quot;pointer&quot; but got &quot;auto&quot;
  FAIL  controls keep their cursors
  assert_equals: precondition: the feature is supported (#rendering) expected &quot;pointer&quot; but got &quot;auto&quot;
  FAIL  the page can change the cursor
  assert_equals: the default (#rendering) expected &quot;pointer&quot; but got &quot;auto&quot;
  FAIL  an area looks like any other element
  assert_equals: precondition: the feature is supported (#rendering) expected &quot;pointer&quot; but got &quot;auto&quot;
  FAIL  the pseudo-classes parse
  assert_true: :delegate-hover (#pseudo-classes) expected true got false
  FAIL  :delegate-hover follows the innermost area
  assert_equals: over the area (#pseudo-classes) expected &quot;true,false&quot; but got &quot;false,false&quot;
  FAIL  :delegate-hover changes with the target while the pointer stays
  assert_equals: styles apply (#pseudo-classes) expected &quot;rgb(4, 5, 6)&quot; but got &quot;rgb(1, 2, 3)&quot;
  FAIL  :delegate-active follows the press
  assert_equals: a press in the area (#pseudo-classes) expected &quot;true&quot; but got &quot;false&quot;</pre>

  </details>
- `wpt_internal/link-delegation/events.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a click with the key for a new tab is delegated with it
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] a click with the key for a new tab in the area opens the link in a new tab
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] the target attribute of the link applies
    assert_true: the link loads in the frame (#activation) expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/link-delegation/delegation.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 6 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] shadow trees in the area
    promise_test: Unhandled rejection with value: object &quot;Error: element in different document or iframe&quot;
  [FAIL] a list box in the area keeps its click, too
    assert_equals: precondition: it was clicked expected 1 but got 0
  [FAIL] the shapes of an image map keep their clicks
    assert_array_equals: the rest of the area delegates (#finding-the-area) expected property 0 to be 1 but got 0 (expected array [1, 1] got [0, 1])
  [FAIL] slots and shadow trees are followed in the flat tree
    promise_test: Unhandled rejection with value: object &quot;Error: element in different document or iframe&quot;
  [FAIL] a button in a closed shadow tree keeps its click
    promise_test: Unhandled rejection with value: object &quot;Error: element in different document or iframe&quot;
  [FAIL] an area in a shadow tree
    promise_test: Unhandled rejection with value: object &quot;Error: element in different document or iframe&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/link-delegation/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Test named &#39;a click in an area in an open popover, for a button outside it&#39; specified 2 &#39;cleanup&#39; functions, and 1 failed.
  [NOTRUN] Shift+click in an area
  [NOTRUN] a double-click in an area
  [PRECONDITION_FAILED] an element with activation behavior in an area
    MathML links
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/link-delegation/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/link-delegation/manual/other-ways-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>5 passed</summary>

- `wpt_internal/link-delegation/buttons.html`
- `wpt_internal/link-delegation/idl.html`
- `wpt_internal/link-delegation/rendering.html`
- `wpt_internal/link-delegation/accessibility.html`
- `wpt_internal/link-delegation/nesting.html`

</details>

### Memory safety: Not passed

1416 tests ran as expected, 11 didn't: 8 of them also fail without the feature. New failures: wpt_internal/link-delegation/events.html, wpt_internal/link-delegation/edge-cases.html, wpt_internal/link-delegation/delegation.html

Ran 2026-12-26 06:40 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

1435 tests: 1390 passed, 8 skipped, 24 expected failures, 8 known failures, 2 flaky, 3 failed.

#### Didn't pass or didn't run

- `wpt_internal/link-delegation/delegation.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 6 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] shadow trees in the area
    promise_test: Unhandled rejection with value: object &quot;Error: element in different document or iframe&quot;
  [FAIL] a list box in the area keeps its click, too
    assert_equals: precondition: it was clicked expected 1 but got 0
  [FAIL] the shapes of an image map keep their clicks
    assert_array_equals: the rest of the area delegates (#finding-the-area) expected property 0 to be 1 but got 0 (expected array [1, 1] got [0, 1])
  [FAIL] slots and shadow trees are followed in the flat tree
    promise_test: Unhandled rejection with value: object &quot;Error: element in different document or iframe&quot;
  [FAIL] a button in a closed shadow tree keeps its click
    promise_test: Unhandled rejection with value: object &quot;Error: element in different document or iframe&quot;
  [FAIL] an area in a shadow tree
    promise_test: Unhandled rejection with value: object &quot;Error: element in different document or iframe&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/link-delegation/events.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a click with the key for a new tab is delegated with it
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] a click with the key for a new tab in the area opens the link in a new tab
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] the target attribute of the link applies
    assert_true: the link loads in the frame (#activation) expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/link-delegation/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Test named &#39;a click in an area in an open popover, for a button outside it&#39; specified 2 &#39;cleanup&#39; functions, and 1 failed.
  [NOTRUN] Shift+click in an area
  [NOTRUN] a double-click in an area
  [PRECONDITION_FAILED] an element with activation behavior in an area
    MathML links
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/links/following-hyperlinks/activation-behavior.window.html`: **flaky** (FAIL FAIL PASS). Passed on a retry: FAIL FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] &lt;a&gt; that is not connected should be followed
    assert_unreached: Reached unreachable code
  Harness: the test ran to completion.</pre>

  </details>
- `fast/events/middleClickAutoscroll-click.html`: **flaky** (TIMEOUT PASS). Passed on a retry: TIMEOUT PASS.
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
- `external/wpt/html/semantics/links/hyperlink-auditing/headers.optional.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] headers
    assert_true: Condition never became true expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-no-scroll-after-prevent-default.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `fast/events/window-open-after-keypress.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  CONSOLE ERROR: Uncaught TypeError: key is not a function
  Tests that hitting any key but enter doesn&#39;t override the regular window policy.
  link</pre>

  </details>
- `fast/events/tabindex-focus-chain.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  FAILED</pre>

  </details>
- `fast/events/reveal-link-when-focused.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402103670 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/events/pointer-events-2.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC021130E8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-removal.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-display-change.html?include=none`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-move.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-basic.html?include=transaction-not-bound-to-scroll-frame`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-basic.html?include=target-basic`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-basic.html?include=scroll-over-scrollable-child`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/Event-stopPropagation-cancel-bubbling.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] stopPropagation in a capture handler on EventTarget cancels bubble handlers on the same target
    assert_unreached: stopPropagation in the capture handler should have canceled this bubble handler. Reached unreachable code
  [FAIL] stopPropagation in a capture handler on Window cancels bubble handlers on the same target
    assert_unreached: stopPropagation in the capture handler should have canceled this bubble handler. Reached unreachable code
  [FAIL] stopPropagation in a capture handler on MessagePort cancels bubble handlers on the same target
    assert_unreached: stopPropagation in the capture handler should have canceled this bubble handler. Reached unreachable code
  [FAIL] stopPropagation in a capture message handler on Window cancels bubble message handlers for postMessage()
    assert_unreached: stopPropagation in the capture handler should have canceled this bubble handler. Reached unreachable code
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/selectors/invalidation/has-complexity.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: CRASH PASS TIMEOUT FAIL.
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_useractivation_multi_globals.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-elements.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/dom/events/scrolling/scrollend-event-fires-on-visual-viewport.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-multiple-action-chains.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-resize.html?include=passive-true`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `fast/events/pointerevents/mouse-pointer-event-properties.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  Verifies that pointer event parameters are correct when fired through mouse events.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  ===== mouse tests =====
  --- move mouse into target ---
  Received pointerover
  Received pointerenter
  Received mouseover
  PASS lastPointerEvents.length is 2
  PASS lastPointerEvents[0].type is &quot;pointerover&quot;
  PASS lastPointerEvents[0].bubbles is true
  PASS lastPointerEvents[0].cancelable is true
  PASS lastPointerEvents[0].composed is true
  PASS lastPointerEvents[0].detail is 0
  PASS lastPointerEvents[0].pointerId is 1
  PASS lastPointerEvents[0].pointerType is &quot;mouse&quot;</pre>

  </details>
- `fast/events/touch/compositor-touch-hit-rects.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This tests verifies the hit test regions given to the compositor. It can only be run in DumpRenderTree. The outputted rects should cover the hit test regions of all the listed elements. Enable visualize mode to quickly validate graphically.
  normalFlow: layer(785x1530) has hit test rect (13,128 290x12)
  inlineOverflow: layer(785x1578) has hit test rect (13,145 17x1)
  inlineOverflow: layer(785x1578) has hit test rect (13,146 152x10)
  inlineOverflow: layer(785x1578) has hit test rect (13,156 41x10)
  inlineOverflow: layer(785x1578) has hit test rect (13,166 17x1)
  absoluteChildContainer: layer(785x1722) has hit test rect (13,172 290x12)
  absoluteChildContainer: layer(785x1722) has hit test rect (320,173 142x12)
  relativeChildContainer: layer(785x1802) has hit test rect (13,189 290x22)
  relativeChildContainer: layer(785x1802) has hit test rect (314,199 142x12)
  fixed: layer(52x12) has hit test rect (0,0 52x12)
  translate: layer(288x12) has hit test rect (0,0 288x12)
  translate: layer(785x1930) has hit test rect (13,216 290x14)
  transform2d: layer(785x2010) has hit test rect (16,236 284x20)
  overhangingContainer: layer(785x2058) has hit test rect (13,262 290x12)</pre>

  </details>
- `fast/events/touch/compositor-touch-hit-rects-continuation.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This tests verifies the hit test regions given to the compositor specifically for continuation case. It can only be run in DumpRenderTree.
  continuation: layer(800x600) has hit test rect (14,80 100x10)
  continuation: layer(800x600) has hit test rect (13,90 290x12)
  continuation: layer(800x600) has hit test rect (13,102 120x10)</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-resize.html?include=passive-false`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `fast/events/touch/compositor-touch-hit-rects-list-translate.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  list: layer(800x600) has hit test rect (13,10 290x14)
  list: layer(800x600) has hit test rect (354,11 248x12)
  list: layer(800x600) has hit test rect (341,12 5x10)</pre>

  </details>
- `fast/events/context-no-deselect.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4025924E8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/events/touch/multi-touch-user-gesture.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Test user gesture behavior during multi-finger touch events.
    assert_equals: expected &quot;touchstart@target1(false), touchstart@target2(false), touchmove@target1(false), touchmove@target2(false), touchend@target1(true), touchend@target2(true)&quot; but got &quot;touchstart@target1(true), touchstart@target2(true), touchmove@target1(true), touchmove@target2(true), touchend@target1(true), touchend@target2(true)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `fast/events/platform-wheelevent-paging-x-in-scrolling-div.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] This test checks one page of scroll on div moves the content by 161 pixels.
    promise_test: Unhandled rejection with value: &quot;Reaches the maximum frames.&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `fast/events/hit-test-counts.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  Count how many hit tests are required for various event scenarios. Hit tests can be expensive and it&#39;s often tempting to add more. These values should only ever be changed to go down, not up.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  Event on a simple div
  ---------------------
  Initial: 0+0
  MouseMove: 1+0
  MouseDown: 1+2
  MouseUp: 0+1
  TouchStart: 1+1
  TouchMove: 0+0
  TouchEnd: 0+0
  GestureTapDown: 0+1
  GestureShowPress: 0+1
  GestureTap: 0+3
  GestureTapCancel: 0+1</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-display-change.html?include=contents`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `fast/events/platform-wheelevent-paging-y-in-scrolling-div.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Page-based wheel scrolls provide correct delta in event handler, scrolling on overflow div.
    promise_test: Unhandled rejection with value: &quot;Reaches the maximum frames.&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/dom/events/EventListener-incumbent-global-1.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/dom/events/EventListener-incumbent-global-2.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `fast/events/option-tab.html`: **skipped**. Chromium's NeverFixTests skips it: this test will always fail. (`[ Linux ] fast/events/option-tab.html [ Skip ]`)
- `fast/events/page-visibility-iframe-unload.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `wpt_internal/link-delegation/manual/other-ways-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/link-delegation/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `fast/events/inputevents/inputevent-yank.html`: **skipped**. Chromium's NeverFixTests skips it: Chrome Win/Linux/iOS doesn't support emacs key-bindings. (`[ Win ] fast/events/inputevents/inputevent-yank.html [ Skip ]`)
- `fast/events/installresult-global-event-handler-disabled.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>1390 passed</summary>

- `fast/events/inputevents/inputevent-undo-redo.html`
- `fast/events/inputevents/inputevent-ime.html`
- `fast/events/inputevents/beforeinput-remove-iframe-crash.html`
- `fast/events/inputevents/inputevent-spellcheck.html`
- `fast/events/inputevents/inputevent-invalid-selection-crash.html`
- `fast/events/inputevents/data_transfer_on_input_event_with_insertfromdrop_type.html`
- `fast/events/inputevents/inputevent-keyboard.html`
- `fast/events/inputevents/input-event-event-listener.html`
- `fast/events/inputevents/inputevent-drag-drop.html`
- `fast/events/inputevents/inputevent-cancelable.html`
- `fast/events/inputevents/input-events-cut-paste.html`
- `fast/events/inputevents/inputevent-transpose.html`
- `fast/events/inputevents/clipboardevent-constructor.html`
- `fast/events/inputevents/input-event-insertReplacementText-dataTransfer.html`
- `fast/events/inputevents/input-events-get-target-ranges.html`
- `fast/events/remove-target-in-mouseup-insertback.html`
- `fast/events/no-window-load.html`
- `fast/events/message-channel-empty-arraybuffer.html`
- `fast/events/popup-blocked-from-history-reload.html`
- `fast/events/clipboard-clearData.html`
- `fast/events/before-unload-reloads.html`
- `fast/events/drag-in-frames.html`
- `fast/events/uievent-with-inputdevice.html`
- `fast/events/shift-drag-selection-on-link-triggers-drag-n-drop.html`
- `fast/events/constructors/wheel-event-constructor.html`
- `fast/events/constructors/composition-event-constructor.html`
- `fast/events/constructors/midi-message-event-constructor.html`
- `fast/events/constructors/media-stream-event-constructor.html`
- `fast/events/constructors/storage-event-constructor.html`
- `fast/events/constructors/media-query-list-event-constructor.html`
- `fast/events/constructors/security-policy-violation-event-constructor.html`
- `fast/events/constructors/progress-event-constructor.html`
- `fast/events/constructors/custom-event-constructor.html`
- `fast/events/constructors/message-event-constructor.html`
- `fast/events/constructors/speech-recognition-event-constructor.html`
- `fast/events/constructors/speech-recognition-error-constructor.html`
- `fast/events/constructors/error-event-constructor.html`
- `fast/events/constructors/ui-event-constructor.html`
- `fast/events/constructors/close-event-constructor.html`
- `fast/events/constructors/input-event-constructor.html`
- `fast/events/constructors/media-key-message-event-constructor.html`
- `fast/events/constructors/mouse-event-constructor.html`
- `fast/events/constructors/event-constructors.html`
- `fast/events/constructors/pop-state-event-constructor.html`
- `fast/events/constructors/track-event-constructor.html`
- `fast/events/constructors/pointer-event-constructor.html`
- `fast/events/constructors/page-transition-event-constructor.html`
- `fast/events/constructors/midi-connection-event-constructor.html`
- `fast/events/constructors/keyboard-event-constructor.html`
- `fast/events/constructors/gamepad-event-constructor.html`
- `fast/events/constructors/animation-event-constructor.html`
- `fast/events/constructors/transition-event-constructor.html`
- `fast/events/constructors/media-encrypted-event-constructor.html`
- `fast/events/constructors/hash-change-event-constructor.html`
- `fast/events/constructors/focus-event-constructor.html`
- `fast/events/constructors/webgl-context-event-constructor.html`
- `fast/events/autoscroll-in-overflow-hidden-html.html`
- `fast/events/bogus-dropEffect-effectAllowed.html`
- `fast/events/init-event-null-view.html`
- `fast/events/clipboard-dataTransferItemList-remove.html`
- `fast/events/page-visibility-bubble.html`
- `fast/events/onsearch-enter.html`
- `fast/events/focus-click-on-non-mouse-focusable-element.html`
- `fast/events/imagemap-norender-crash.html`
- `fast/events/set-event-to-null.html`
- `fast/events/resize-raf-timing.html`
- `fast/events/document-elementFromPoint.html`
- `fast/events/popup-when-select-change.html`
- `fast/events/resize-events.html`
- `fast/events/click-focus-svganchor-has-ring.html`
- `fast/events/window-events-bubble2.html`
- `fast/events/drag-on-removed-slider-does-not-crash.html`
- `fast/events/event-view-toString.html`
- `fast/events/scroll-event-handler-count.html`
- `fast/events/autoscroll-disabled-user-select-none.html`
- `fast/events/before-unload-javascript-navigation.html`
- `fast/events/mouse-event-source-device-event-sender.html`
- `fast/events/focus-change-assertion.html`
- `fast/events/context-menu-key-shift-f10-modifiers.html`
- `fast/events/init-event-exceptions.html`
- `fast/events/window-onerror-03.html`
- `fast/events/event-on-xhr-document.html`
- `fast/events/simulated-click-on-anchor-with-target-blank.html`
- `fast/events/attribute-listener-cloned-from-frameless-doc-context.html`
- `fast/events/drag-and-drop-autoscroll-use-count.html`
- `fast/events/message-port-close.html`
- `fast/events/popup-blocking-timers2.html`
- `fast/events/multiline-link-arrow-navigation.html`
- `fast/events/domactivate-sets-underlying-click-event-as-handled.html`
- `fast/events/drag-and-drop/drop-effect-preservation-basic.html`
- `fast/events/hr-timestamp/context-menu-event.html`
- `fast/events/hr-timestamp/generated-events.html`
- `fast/events/pointerevents/pointer-event-consumed-touchstart-in-slop-region.html`
- `fast/events/pointerevents/multi-pointer-preventdefault.html`
- `fast/events/pointerevents/synthesized-middle-click-area-use-counter.html`
- `fast/events/pointerevents/multi-pointer-event-in-slop-region.html`
- `fast/events/pointerevents/pointer-event-mouse-coords-in-zoom-and-scroll.html`
- `fast/events/pointerevents/synthesized-middle-click-use-counter.html`
- `fast/events/pointerevents/touch-pointer-mouse.html`
- `fast/events/pointerevents/touch-capture-in-iframe.html`
- `fast/events/pointerevents/multi-touch-events.html`
- `fast/events/pointerevents/touch-capture.html`
- `fast/events/pointerevents/synthesized-middle-click-svg-anchor-use-counter.html`
- `fast/events/pointerevents/touch-pointer-event-properties.html`
- `fast/events/pointerevents/pointer-event-pen-coords-in-zoom-and-scroll.html`
- `fast/events/pointerevents/pointer-event-in-slop-region.html`
- `fast/events/pointerevents/mouse-pointer-transition-events.html`
- `fast/events/stopPropagation-checkbox.html`
- `fast/events/iframe-object-onload.html`
- `fast/events/frame-detached-in-mousedown.html`
- `fast/events/middleClickAutoscroll-drag-scrollable-iframe-div.html`
- `fast/events/keyboardevent-mousedown-crash.html`
- `fast/events/onload-re-entry.html`
- `fast/events/ondragenter.html`
- `fast/events/popup-blocking-timers5.html`
- `fast/events/before-unload-return-value-from-listener.html`
- `fast/events/autoscroll-in-textarea.html`
- `fast/events/input-image-scrolled-x-y.html`
- `fast/events/access-key-self-destruct.html`
- `fast/events/menu-key-no-mouse-down.html`
- `fast/events/check-defocus-event-order-when-triggered-by-tab.html`
- `fast/events/synthetic-events/gpu-benchmarking-validity.html`
- `fast/events/synthetic-events/tap-on-scaled-screen.html`
- `fast/events/synthetic-events/wheel-on-scaled-screen.html`
- `fast/events/scale-and-scroll-div.html`
- `fast/events/touch/touch-event-target-crash.html`
- `fast/events/touch/touch-action-preventDefault.html`
- `fast/events/touch/gesture/gesture-tap-hover-clear.html`
- `fast/events/touch/gesture/touch-gesture-scroll-input-field.html`
- `fast/events/touch/gesture/long-press-drag-drop-touch-editing-combined.html`
- `fast/events/touch/gesture/gesture-tap-setrangetext-with-events.html`
- `fast/events/touch/gesture/gesture-tap-active-state-hidden-iframe.html`
- `fast/events/touch/gesture/long-press-selects-word-when-touch-editing-enabled.html`
- `fast/events/touch/gesture/gesture-click-on-inline-continations.html`
- `fast/events/touch/gesture/context-menu-on-long-tap.html`
- `fast/events/touch/gesture/touch-gesture-fling-with-page-scale.html`
- `fast/events/touch/gesture/touch-gesture-scroll-page.html`
- `fast/events/touch/gesture/touch-gesture-noscroll-body-yhidden.html`
- `fast/events/touch/gesture/gesture-tap-mouse-events-between-frames.html`
- `fast/events/touch/gesture/contextmenu-pointer-type-on-double-tap.html`
- `fast/events/touch/gesture/long-press-on-link-triggers-drag.html`
- `fast/events/touch/gesture/gesture-tap-cancel-hover-state.html`
- `fast/events/touch/gesture/long-press-on-image-triggers-drag.html`
- `fast/events/touch/gesture/touch-gesture-scroll-listbox.html`
- `fast/events/touch/gesture/touch-gesture-noscroll-body-propagated.html`
- `fast/events/touch/gesture/right-click-gestures-set-cursor-at-correct-position.html`
- `fast/events/touch/gesture/gesture-tap-active-state-iframe.html`
- `fast/events/touch/gesture/gesture-tap-click-common-ancestor.html`
- `fast/events/touch/gesture/gesture-scroll-by-page.html`
- `fast/events/touch/gesture/gesture-tap-frame-scrolled.html`
- `fast/events/touch/gesture/touch-gesture-scroll-iframe-editable.html`
- `fast/events/touch/gesture/long-press-on-draggable-element-in-nested-iframes-triggers-drag.html`
- `fast/events/touch/gesture/touch-gesture-scroll-div-zoomed.html`
- `fast/events/touch/gesture/gesture-scrollbar-mainframe.html`
- `fast/events/touch/gesture/double-tap-select-prevent-default.html`
- `fast/events/touch/gesture/gesture-tap-div-removed.html`
- `fast/events/touch/gesture/gesture-click.html`
- `fast/events/touch/gesture/gesture-scroll.html`
- `fast/events/touch/gesture/gesture-tap-reset-selection-range.html`
- `fast/events/touch/gesture/touch-gesture-scroll-page-past-extent.html`
- `fast/events/touch/gesture/touch-gesture-scroll-iframe.html`
- `fast/events/touch/gesture/gesture-tap-input-after-composition.html`
- `fast/events/touch/gesture/context-menu-on-long-press.html`
- `fast/events/touch/gesture/long-press-on-draggable-element-in-iframe-triggers-drag.html`
- `fast/events/touch/gesture/long-press-focuses-frame.html`
- `fast/events/touch/gesture/touch-gesture-noscroll-body-xhidden.html`
- `fast/events/touch/gesture/gesture-scrollbar-textarea.html`
- `fast/events/touch/gesture/touch-gesture-noscroll-div.html`
- `fast/events/touch/gesture/double-tap-zoom-touch-action-none.html`
- `fast/events/touch/gesture/touch-gesture-scroll-iframe-past-extent.html`
- `fast/events/touch/gesture/gesture-tap-paragraph-end.html`
- `fast/events/touch/gesture/long-press-drag-drop-touch-editing-combined-in-iframe.html`
- `fast/events/touch/gesture/gesture-scrollbar-touchpad-fling.html`
- `fast/events/touch/gesture/context-menu-on-two-finger-tap-iframe.html`
- `fast/events/touch/gesture/touch-gesture-scroll-multiply-nested-div-past-extent.html`
- `fast/events/touch/gesture/gesture-tap-frame-overlap.html`
- `fast/events/touch/gesture/gesture-scroll-object-crash.html`
- `fast/events/touch/gesture/gesture-tap-on-hover-element.html`
- `fast/events/touch/gesture/gesture-tap-mouse-events.html`
- `fast/events/touch/gesture/gesture-tap-scrolled.html`
- `fast/events/touch/gesture/gesture-scrollbar.html`
- `fast/events/touch/gesture/gesture-scrollbar-touchscreen-fling.html`
- `fast/events/touch/gesture/gesture-tap-frame-removed.html`
- `fast/events/touch/gesture/focus-selectionchange-on-tap.html`
- `fast/events/touch/gesture/touch-gesture-scroll-div-past-extent-diagonally.html`
- `fast/events/touch/gesture/touch-gesture-scroll-div-past-extent.html`
- `fast/events/touch/gesture/context-menu-on-two-finger-tap.html`
- `fast/events/touch/gesture/gesture-tap-frame-move.html`
- `fast/events/touch/gesture/touch-gesture-scroll-page-zoomed.html`
- `fast/events/touch/gesture/gesture-tap-frame-scrollbar.html`
- `fast/events/touch/gesture/tap-target-matches-active.html`
- `fast/events/touch/gesture/long-press-on-draggable-element-triggers-drag.html`
- `fast/events/touch/gesture/gesture-dblclick.html`
- `fast/events/touch/gesture/gesture-tap-hover-state-iframe.html`
- `fast/events/touch/gesture/gesture-tap-near-iframe.html`
- `fast/events/touch/gesture/touch-gesture-fully-scrolled-iframe-propagates.html`
- `fast/events/touch/gesture/no-context-menu-on-long-tap-alone.html`
- `fast/events/touch/gesture/touch-gesture-scroll-div.html`
- `fast/events/touch/gesture/touch-gesture-noscroll-body.html`
- `fast/events/touch/gesture/gesture-tap-active-state.html`
- `fast/events/touch/gesture/touch-gesture-noscroll-iframe.html`
- `fast/events/touch/gesture/gesture-tap-result.html`
- `fast/events/touch/touch-slider.html`
- `fast/events/touch/touch-latched-scroll-node-removed.html`
- `fast/events/touch/multi-touch-inside-iframes.html`
- `fast/events/touch/nested-document-with-touch-handler-detached-crash.html`
- `fast/events/touch/empty-iframe-touch-hit-rects-crash.html`
- `fast/events/touch/touch-inside-iframe-scrolled.html`
- `fast/events/touch/compositor-touch-hit-rects-global.html`
- `fast/events/touch/compositor-touch-hit-rects-squashing.html`
- `fast/events/touch/basic-single-touch-events.html`
- `fast/events/touch/touch-handler-iframe-unload-assert.html`
- `fast/events/touch/touch-rect-crash-on-unpromote-layer.html`
- `fast/events/touch/multi-touch-timestamp.html`
- `fast/events/touch/compositor-touch-hit-rects-iframe-disappears.html`
- `fast/events/touch/compositor-touch-hit-rects-svg-text.html`
- `fast/events/touch/touch-handler-assert-input-range.html`
- `fast/events/touch/touch-target-move-documents.html`
- `fast/events/touch/compositor-touch-hit-rects-svg-container.html`
- `fast/events/touch/page-scaled-touch-gesture-click.html`
- `fast/events/touch/compositor-touch-hit-rects-non-composited-scroll.html`
- `fast/events/touch/touch-coords-in-zoom-and-scroll.html`
- `fast/events/touch/touch-browser-zoom-scales-radius.html`
- `fast/events/touch/compositor-touch-hit-rects-svg-root.html`
- `fast/events/touch/touch-event-source-device-event-sender.html`
- `fast/events/touch/touch-action-range-input-csp.html`
- `fast/events/touch/touch-fractional-coordinates.html`
- `fast/events/touch/touch-rect-assert-first-layer-special.html`
- `fast/events/touch/touch-handler-iframe-plugin-assert.html`
- `fast/events/touch/layout-triggers.html`
- `fast/events/touch/touch-action-range-input.html`
- `fast/events/touch/compositor-touch-hit-rects-svg-foreign-object.html`
- `fast/events/touch/touch-target-limited.html`
- `fast/events/touch/touch-action-double-remove.html`
- `fast/events/touch/compositor-touch-hit-rects-trigger-commit.html`
- `fast/events/touch/compositor-touch-hit-rects-scroll.html`
- `fast/events/touch/compositor-touch-hit-rects-img-element.html`
- `fast/events/touch/touch-action-touch-handlers.html`
- `fast/events/touch/compositor-touch-hit-rects-animation.html`
- `fast/events/touch/basic-multi-touch-events-limited.html`
- `fast/events/touch/compositor-touch-hit-rects-svg.html`
- `fast/events/touch/touch-event-cancelable.html`
- `fast/events/touch/multi-touch-inside-nested-iframes.html`
- `fast/events/touch/compositor-touch-hit-rects-list-no-translate.html`
- `fast/events/touch/touch-hit-test-crash.html`
- `fast/events/touch/tap-highlight-color.html`
- `fast/events/touch/compositor-touch-hit-rects-transform-changed-nolayout.html`
- `fast/events/touch/touch-inside-iframe.html`
- `fast/events/touch/touch-slider-no-js-touch-listener.html`
- `fast/events/touch/touch-before-pressing-spin-button.html`
- `fast/events/touch/compositor-touch-hit-rects-update-svg.html`
- `fast/events/touch/touch-scaled-scrolled.html`
- `fast/events/touch/touch-stale-node-crash.html`
- `fast/events/touch/compositor-touch-hit-rects-svg-image.html`
- `fast/events/touch/touch-target-removed-crash.html`
- `fast/events/touch/compositor-touch-hit-rects-non-composited-scroll-overflow-with-handler.html`
- `fast/events/touch/send-oncancel-event.html`
- `fast/events/touch/compositor-touch-hit-rects-with-negative-child.html`
- `fast/events/touch/compositor-touch-hit-rects-iframes.html`
- `fast/events/touch/multi-touch-partial-sequence.html`
- `fast/events/touch/touch-user-gesture.html`
- `fast/events/touch/scroll-without-mouse-lacks-mousemove-events.html`
- `fast/events/touch/compositor-touch-hit-rects-many.html`
- `fast/events/touch/touch-target.html`
- `fast/events/touch/multi-touch-grouped-targets.html`
- `fast/events/touch/touch-over-hidden-iframe.html`
- `fast/events/touch/touch-input-element-change-documents.html`
- `fast/events/touch/create-touch-event.html`
- `fast/events/touch/touch-action-range-input-crash.html`
- `fast/events/touch/compositor-touch-hit-rects-visibility-hidden.html`
- `fast/events/touch/compositor-touch-hit-rects-table.html`
- `fast/events/touch/basic-multi-touch-events.html`
- `fast/events/event-attribute.html`
- `fast/events/pageshow-pagehide.html`
- `fast/events/mouseenter-mouseleave.html`
- `fast/events/mouse-cursor.html`
- `fast/events/window-onerror-07.html`
- `fast/events/mouse-cursor-image-set-svg.html`
- `fast/events/special-key-events-in-input-text.html`
- `fast/events/arrow-keys-on-body.html`
- `fast/events/mouseover-button.html`
- `fast/events/wheel/wheelevent-in-text-node.html`
- `fast/events/wheel/wheelevent-mousewheel-interaction.html`
- `fast/events/wheel/wheel-target-detached.html`
- `fast/events/wheel/wheelevent-in-horizontal-scrollbar-in-rtl.html`
- `fast/events/wheel/mouse-wheel-scroll-latching.html`
- `fast/events/wheel/occluding-div-prevents-scroll.html`
- `fast/events/wheel/wheel-in-scrollbar.html`
- `fast/events/wheel/wheelevent-in-scrolling-div.html`
- `fast/events/wheel/wheel-event-dispatch-event.html`
- `fast/events/wheel/wheelevent-basic.html`
- `fast/events/wheel/wheelevent-in-vertical-scrollbar-in-rtl.html`
- `fast/events/wheel/wheelevent-constructor.html`
- `fast/events/wheel/mouse-wheel-main-frame-scroll.html`
- `fast/events/wheel/wheelevent-handler-count.html`
- `fast/events/wheel/wheel-latched-scroll-node-removed.html`
- `fast/events/wheel/wheelevent-ctrl.html`
- `fast/events/wheel/continuous-platform-wheelevent-in-scrolling-div.html`
- `fast/events/middleClickAutoscroll-click-hyperlink.html`
- `fast/events/menu-key-context-menu-position.html`
- `fast/events/onunload-postmessage.html`
- `fast/events/mousemove.html`
- `fast/events/popup-blocking-timers3.html`
- `fast/events/event-input-contentEditable.html`
- `fast/events/no-blur-on-page-leave.html`
- `fast/events/middleClickAutoscroll-crash.html`
- `fast/events/mouse-up-preventDefault-dragstate.html`
- `fast/events/contextmenu-follows-focus.html`
- `fast/events/mousedown-in-subframe-scrollbar.html`
- `fast/events/onunload.html`
- `fast/events/onload-fires-twice.html`
- `fast/events/remove-target-in-mouseup-deep.html`
- `fast/events/cross-world-event-dispatch.html`
- `fast/events/keypress-insert-tab.html`
- `fast/events/drag-downloadURL.html`
- `fast/events/message-port-no-wrapper.html`
- `fast/events/offsetX-offsetY-svg.html`
- `fast/events/mouse-event-buttons-attribute.html`
- `fast/events/resize-subframe.html`
- `fast/events/init-message-event.html`
- `fast/events/clear-edit-drag-state.html`
- `fast/events/drag-nested-eventSender-use.html`
- `fast/events/click-anchor-blur-refocus-window.html`
- `fast/events/mouseup-outside-button.html`
- `fast/events/context-nodrag.html`
- `fast/events/tabindex-removal-from-focused-element.html`
- `fast/events/onchange-passwordfield.html`
- `fast/events/crash-on-querying-event-path.html`
- `fast/events/autoscroll-keeps-selection.html`
- `fast/events/message-port-deleted-frame.html`
- `fast/events/frame-scroll-fake-mouse-move.html`
- `fast/events/selectstart-by-single-click-with-shift.html`
- `fast/events/popup-forwarded-gesture-blocked.html`
- `fast/events/frame-programmatic-focus.html`
- `fast/events/focus-change-no-layout.html`
- `fast/events/scroll-during-zoom-change.html`
- `fast/events/drag-and-drop-thresholds.html`
- `fast/events/window-onerror-common-handler.html`
- `fast/events/popup-blocked-from-fake-focus.html`
- `fast/events/autoscroll-disabled-in-fix.html`
- `fast/events/drag-outside-window.html`
- `fast/events/background-tab-on-synthesized-ctrl-click.html`
- `fast/events/menu-key-context-menu.html`
- `fast/events/window-events-capture.html`
- `fast/events/click-svganchor-blur-refocus-window.html`
- `fast/events/controlclick-no-onclick.html`
- `fast/events/anchor-empty-focus.html`
- `fast/events/ondrop-text-html.html`
- `fast/events/window-onerror-04.html`
- `fast/events/xhr-onclick-crash.html`
- `fast/events/tab-focus-link-with-scroll.html`
- `fast/events/tab-test-not-visible-imagemap.html`
- `fast/events/before-unload-forbidden-navigation.html`
- `fast/events/click-svganchor-refocus-window.html`
- `fast/events/onload-after-document-close-with-subresource.html`
- `fast/events/onerror-bubbling.html`
- `fast/events/tab-focus-anchor.html`
- `fast/events/autoscroll-in-textfield.html`
- `fast/events/keyboardevent-getModifierState.html`
- `fast/events/overflow-composited-scroll-fake-mouse-move.html`
- `fast/events/onsubmit-bubbling.html`
- `fast/events/onload-body-replace.html`
- `fast/events/sequential-focus-navigation-starting-point.html`
- `fast/events/message-channel-gc-4.html`
- `fast/events/open-window-from-another-frame.html`
- `fast/events/standalone-image-drag-to-editable.html`
- `fast/events/remove-target-in-mouseup-twice.html`
- `fast/events/simulated-click-coords.html`
- `fast/events/event-listener-map-rehash-crash.html`
- `fast/events/message-channel-listener-circular-ownership.html`
- `fast/events/popup-blocked-from-wrong-event.html`
- `fast/events/arrow-navigation.html`
- `fast/events/popup-allowed-from-gesture-initiated-event.html`
- `fast/events/selectstart-by-arrow-keys-prevent-default.html`
- `fast/events/selectstart-by-drag-stylus.html`
- `fast/events/select-element.html`
- `fast/events/click-range-slider.html`
- `fast/events/selectstart-prevent-selectall.html`
- `fast/events/scroll-event-raf-timing.html`
- `fast/events/selection-autoscroll-borderbelt.html`
- `fast/events/keydown-1.html`
- `fast/events/drag-and-drop-autoscroll-mainframe.html`
- `fast/events/relative-offset-of-simulated-click.html`
- `fast/events/tab-focus-anchor-tab-to-links.html`
- `fast/events/init-message-event-isolated-world.html`
- `fast/events/selectstart-during-autoscroll.html`
- `fast/events/event-targets.html`
- `fast/events/attribute-listener-cloned-from-frameless-doc-context-2.html`
- `fast/events/mouse-focus-imagemap.html`
- `fast/events/autoscroll-with-non-scrollable-parent.html`
- `fast/events/resize-display-none-iframe.html`
- `fast/events/page-visibility-prefixed.html`
- `fast/events/popup-blocked-from-iframe-src.html`
- `fast/events/select-onchange-mouse-released-outside.html`
- `fast/events/message-event-source-getter-remove-child.html`
- `fast/events/keyboardevent-code.html`
- `fast/events/recorded-keydown-event.html`
- `fast/events/frame-click-clear-focus.html`
- `fast/events/hit-test-cache-iframes.html`
- `fast/events/overflow-scroll-fake-mouse-move.html`
- `fast/events/download-on-alt-click.html`
- `fast/events/frame-tab-focus.html`
- `fast/events/message-channel-gc-3.html`
- `fast/events/before-unload-return-bad-value.html`
- `fast/events/background-tab-on-ctrl-click.html`
- `fast/events/drag-and-drop-set-drag-data-arguments.html`
- `fast/events/remove-target-in-mouseup.html`
- `fast/events/keydown-numpad-keys.html`
- `fast/events/drag-and-drop-fire-drag-dragover.html`
- `fast/events/scale-and-scroll-iframe-window.html`
- `fast/events/message-port-constructor-for-deleted-document.html`
- `fast/events/drag_and_drop_into_removed_on_focus.html`
- `fast/events/mouse-relative-position.html`
- `fast/events/autoscroll-should-not-stop-on-keypress.html`
- `fast/events/onchange-select-popup.html`
- `fast/events/before-unload-adopt-within-subframes.html`
- `fast/events/middleClickAutoscroll-event-fired.html`
- `fast/events/fire-scroll-event-element.html`
- `fast/events/mouse-events-within-no-element.html`
- `fast/events/keyboard-scroll-use-count.html`
- `fast/events/scroll-event-does-not-bubble.html`
- `fast/events/popup-allowed-from-gesture-only-once-two-events.html`
- `fast/events/popup-blocked-from-mousemove.html`
- `fast/events/drop-with-file-paths.html`
- `fast/events/hit-test-cache-scrollbar-no-crash.html`
- `fast/events/download-on-synthesized-alt-click.html`
- `fast/events/click-focus-anchor-has-no-ring.html`
- `fast/events/platform-wheelevent-paging-y-in-non-scrolling-page.html`
- `fast/events/focus-remove-focuesed-node.html`
- `fast/events/click-focus-anchor.html`
- `fast/events/shift-click-user-select-none.html`
- `fast/events/update_hover_after_layout_change.html`
- `fast/events/message-port-gc-closed-cloned.html`
- `fast/events/content-changed-during-drop.html`
- `fast/events/gc-freeze-with-attribute-listeners.html`
- `fast/events/button-mouse-active.html`
- `fast/events/div-focus.html`
- `fast/events/attempt-select-all-with-wrong-modifier.html`
- `fast/events/popup-allowed-from-gesture-only-once-iframes.html`
- `fast/events/keyboardevent-repeat.html`
- `fast/events/mouse-cursor-style-change-iframe.html`
- `fast/events/drag-leak-document.html`
- `fast/events/selectstart-prevent-selection-on-right-click.html`
- `fast/events/custom-event.html`
- `fast/events/related-target.html`
- `fast/events/tab-imagemap.html`
- `fast/events/prevent-drag-to-navigate.html`
- `fast/events/window-onerror-08.html`
- `fast/events/remove-shadow-host-crash.html`
- `fast/events/detach-frame-in-mousedown.html`
- `fast/events/only-valid-drop-targets-receive-file-drop.html`
- `fast/events/keydown-function-keys.html`
- `fast/events/page-visibility-iframe-propagation-test.html`
- `fast/events/mousedown-inside-dragstart-should-not-cause-crash.html`
- `fast/events/show-context-menu-on-mouse-up.html`
- `fast/events/inputText-never-fired-on-keydown-cancel.html`
- `fast/events/onload-after-document-close-no-subresource.html`
- `fast/events/event-properties-gc.html`
- `fast/events/no-hover-when-mouse-drag.html`
- `fast/events/popup-blocked-from-fake-user-gesture.html`
- `fast/events/onloadFrameCrash.html`
- `fast/events/message-channel-gc-2.html`
- `fast/events/update-mouse-cursor-after-layout-change.html`
- `fast/events/keyevent-iframe-removed-crash.html`
- `fast/events/message-port.html`
- `fast/events/window-onerror-09.html`
- `fast/events/keyboard-scroll-by-page.html`
- `fast/events/message-channel-gc.html`
- `fast/events/related-target-focusevent.html`
- `fast/events/message-port-transferables.html`
- `fast/events/drop-generate-user-gesture.html`
- `fast/events/keypress-removed-node.html`
- `fast/events/init-event-after-dispatch.html`
- `fast/events/autoscroll-overflow-hidden-longhands.html`
- `fast/events/platform-wheelevent-paging-x-in-non-scrolling-page.html`
- `fast/events/input-element-display-none-in-dragleave-crash.html`
- `fast/events/xsl-onload.xhtml`
- `fast/events/update_hover_after_layout_change_at_begin_frame.html`
- `fast/events/drag-and-drop-autoscroll-frameset.html`
- `fast/events/keydown-keypress-preventDefault.html`
- `fast/events/mousemove-to-scrollbar-changes-cursor.html`
- `fast/events/focus-iframe-crash.html`
- `fast/events/click-focus-anchor-no-ring.html`
- `fast/events/drag-and-drop-autoscroll-inner-frame.html`
- `fast/events/drag-dataTransferItemList.html`
- `fast/events/window-onerror-sandbox-01.html`
- `fast/events/selectstart-on-selectall.html`
- `fast/events/attribute-listener-extracted-from-frameless-doc-context-2.html`
- `fast/events/event-creation.html`
- `fast/events/popup-allowed-from-gesture-only-once.html`
- `fast/events/input-tab-focus-no-duplicate-events.html`
- `fast/events/mouse-events-on-textarea-resize.html`
- `fast/events/drag-customData.html`
- `fast/events/keydown-numlock-standard-location.html`
- `fast/events/flags-unset-on-init-event.html`
- `fast/events/composition-event-source-device-event-sender.html`
- `fast/events/mouse-cursor-image-set.html`
- `fast/events/message-port-inactive-document.html`
- `fast/events/keyboardevent-key.html`
- `fast/events/invalid-003.html`
- `fast/events/mouseenter-mouseleave-chained-listeners.html`
- `fast/events/set-event-in-another-frame.html`
- `fast/events/updateLayoutForHitTest.html`
- `fast/events/popup-blocking-timers6.html`
- `fast/events/mouse-relative-position-zoomed.html`
- `fast/events/click-checkbox-refocus-window.html`
- `fast/events/message-port-multi.html`
- `fast/events/window-onerror-05.html`
- `fast/events/event-fire-order.html`
- `fast/events/mousemove-from-iframe-to-top-element.html`
- `fast/events/click-checkbox-blur-refocus-window.html`
- `fast/events/click-with-large-negative-text-indent.html`
- `fast/events/message-port-deleted-document.html`
- `fast/events/before-unload-remove-and-add-subframe.html`
- `fast/events/select-onchange-crash.html`
- `fast/events/update-hover-when-mouse-press.html`
- `fast/events/setDragImage-type-checking.html`
- `fast/events/onchange-textfield.html`
- `fast/events/middleClickAutoscroll-in-iframe.html`
- `fast/events/remove-text-node-in-mouseup.html`
- `fast/events/drag-parent-node.html`
- `fast/events/right-click-focus.html`
- `fast/events/selectionchange-user-initiated.html`
- `fast/events/window-onerror-11.html`
- `fast/events/window-onerror-01.html`
- `fast/events/focus-change-crash2.html`
- `fast/events/focus-event-source-device-from-touch.html`
- `fast/events/autoscroll-upwards-propagation-overflow-hidden-body.html`
- `fast/events/pointer-events.html`
- `fast/events/invalid-004.html`
- `fast/events/javascript-uri-navigation-blocked-in-unload-handler.html`
- `fast/events/main-world-does-not-override-keystate.html`
- `fast/events/before-unload-in-subframe.html`
- `fast/events/keyboardevent-location-constants.html`
- `fast/events/clear-drag-state.html`
- `fast/events/scroll-event-phase.html`
- `fast/events/popup-allowed-from-pointerup-exactly-once.html`
- `fast/events/mouse-double-triple-click-should-not-select-next-node-for-user-select-none.html`
- `fast/events/window-onerror-12.html`
- `fast/events/contextmenu-scrolled-page-with-frame.html`
- `fast/events/media-focus-in-standalone-media-document.html`
- `fast/events/selectionchange-iframe.html`
- `fast/events/add-event-without-document.html`
- `fast/events/event-isolated-world.html`
- `fast/events/event-listener-on-attribute-inside-shadow-dom.html`
- `fast/events/remove-child-onscroll.html`
- `fast/events/init-events.html`
- `fast/events/invalid-005.html`
- `fast/events/dispatch-event-being-dispatched.html`
- `fast/events/platform-wheelevent-paging-y-in-scrolling-page.html`
- `fast/events/contextmenu-prevent-use-counter.html`
- `fast/events/focus-change-crash.html`
- `fast/events/attribute-listener-extracted-from-frameless-doc-context.html`
- `fast/events/tabindex-focus-blur-all.html`
- `fast/events/onload-webkit-before-webcore.html`
- `fast/events/window-load-capture.html`
- `fast/events/key-events-in-editable-flexbox.html`
- `fast/events/stopPropagation-submit.html`
- `fast/events/device-orientation-crash.html`
- `fast/events/setDragImage-with-detached-node.html`
- `fast/events/iframe-mousewheel.html`
- `fast/events/hit-test-cache.html`
- `fast/events/window-events-bubble.html`
- `fast/events/blur-remove-parent-crash.html`
- `fast/events/remove-event-listener.html`
- `fast/events/events-in-isolated-world.html`
- `fast/events/fire-popstate-event.html`
- `fast/events/nested-window-event.html`
- `fast/events/mouseevent-getModifierState.html`
- `fast/events/autoscroll-upwards-propagation-overflow-hidden-iframe-body.html`
- `fast/events/onchange-click-hang.html`
- `fast/events/mouse-cursor-change.html`
- `fast/events/set-attribute-listener-window-onerror-crash.html`
- `fast/events/input-focus-no-duplicate-events.html`
- `fast/events/image-adoption-events.html`
- `fast/events/event-isolated-world-clone.html`
- `fast/events/shift-drag-selection-on-image-triggers-drag-n-drop.html`
- `fast/events/mouseover-mouseout.html`
- `fast/events/focus-event-source-device-from-mouse.html`
- `fast/events/event-function-toString.html`
- `fast/events/event-on-culled_inline.html`
- `fast/events/onunload-window-property.html`
- `fast/events/menu-keydown-on-hidden-element.html`
- `fast/events/simulated-click-disabled.html`
- `fast/events/background-tab-on-submit-ctrl-click.html`
- `fast/events/clipboard-events-synthetic.html`
- `fast/events/keydown-keypress-focus-change.html`
- `fast/events/popup-forwarded-gesture.html`
- `fast/events/popup-blocked-from-untrusted-click-event-on-anchor.html`
- `fast/events/drag-text-with-clear.html`
- `fast/events/invalid-001.html`
- `fast/events/mouse-cursor-multiframecur.html`
- `fast/events/mouseout-dead-subframe.html`
- `fast/events/middleClickAutoscroll-modal-scrollable-iframe-div.html`
- `fast/events/drag-nested-eventSender-on-dragover.html`
- `fast/events/autoscroll-select-crash.html`
- `fast/events/pointer-use-count.html`
- `fast/events/event-fire-disconnected-bubbling-custom-event.html`
- `fast/events/popup-blocking-click-in-iframe.html`
- `fast/events/offsetX-offsetY.html`
- `fast/events/message-port-clone.html`
- `fast/events/selectstart-by-arrow-keys.html`
- `fast/events/middleClickAutoscroll-nested-divs-forbidden.html`
- `fast/events/frame-click-focus.html`
- `fast/events/isolated-worlds-override-keystate.html`
- `fast/events/context-menu-key-shift-f10-prevent-default.html`
- `fast/events/no-blur-on-enter-button.html`
- `fast/events/keydown-remove-frame.html`
- `fast/events/page-visibility-transition-test.html`
- `fast/events/dispatch-event-no-document.html`
- `fast/events/focusingUnloadedFrame.html`
- `fast/events/window-open-after-alt-enter.html`
- `fast/events/click-over-descendant-elements.html`
- `fast/events/middleClickAutoscroll-latching.html`
- `fast/events/window-event-isolated-world.html`
- `fast/events/keydown-leftright-keys.html`
- `fast/events/label-focus.html`
- `fast/events/message-port-context-destroyed.html`
- `fast/events/stop-load-in-unload-handler-using-window-stop.html`
- `fast/events/page-scaled-mouse-click-iframe.html`
- `fast/events/tab-focus-link-in-canvas.html`
- `fast/events/mousemove-to-resizer-changes-cursor.html`
- `fast/events/menu-key-context-menu-document.html`
- `fast/events/drag-link.html`
- `fast/events/popup-blocked-from-fake-button-click.html`
- `fast/events/menu-key-context-menu-document-pinch-zoom.html`
- `fast/events/key-events-in-input-button.html`
- `fast/events/drag-and-drop-dataTransfer-types-nocrash.html`
- `fast/events/before-unload-in-multiple-subframes.html`
- `fast/events/space-scroll-event.html`
- `fast/events/page-visibility-unload.html`
- `fast/events/popup-blocking-timers4.html`
- `fast/events/simulated-click-by-alt-enter.html`
- `fast/events/mouseenter-mouseleave-capture.html`
- `fast/events/drag-remove-iframe-crash.html`
- `fast/events/platform-wheelevent-paging-xy-in-scrolling-page.html`
- `fast/events/middleClickAutoscroll-nested-divs.html`
- `fast/events/space-scroll-textinput-canceled.html`
- `fast/events/click-count.html`
- `fast/events/tab-crash-with-image-map.html`
- `fast/events/scale-and-scroll-window.html`
- `fast/events/anchor-image-scrolled-x-y.html`
- `fast/events/platform-wheelevent-paging-y-in-non-scrolling-div.html`
- `fast/events/blur-focus-window-should-blur-focus-element.html`
- `fast/events/middleClickAutoscroll-drag.html`
- `fast/events/mouseclick-target-and-positioning.html`
- `fast/events/onchange-searchfield.html`
- `fast/events/mouseover-mouseout2.html`
- `fast/events/dispatch-synthetic-keyboardevent-no-action.html`
- `fast/events/autoscroll-selection-update-only-on-scroll.html`
- `fast/events/window-onerror-10.html`
- `fast/events/popup-blocking-timers1.html`
- `fast/events/display-none-on-focus-crash.html`
- `fast/events/popup-blocked-to-post-blank.html`
- `fast/events/initkeyboardevent-crash.html`
- `fast/events/scroll-after-click-on-tab-index.html`
- `fast/events/dragging-mouse-moves.html`
- `fast/events/dispatch-mouse-events-to-window-always.html`
- `fast/events/popup-allowed-from-gesture-initiated-form-submit.html`
- `fast/events/mouse-event-from-touch-source-device-event-sender.html`
- `fast/events/background-tab-on-submit-synthesized-ctrl-click.html`
- `fast/events/fire-mousedown-while-pressing-mouse-button.html`
- `fast/events/capture-on-target.html`
- `fast/events/js-keyboard-event-creation.html`
- `fast/events/drop-handler-should-not-stop-navigate.html`
- `fast/events/node-event-anchor-lock.html`
- `fast/events/drag-svg-image-crash.html`
- `fast/events/dispatchEvent-crash.html`
- `fast/events/onbeforeunload-focused-iframe.html`
- `fast/events/context-onmousedown-event.html`
- `fast/events/event-attributes-after-exception.html`
- `fast/events/check-defocus-event-order-when-triggered-by-mouse-click.html`
- `fast/events/custom-event-uninitialized.html`
- `fast/events/onload-name-collision.html`
- `fast/events/fire-scroll-event.html`
- `fast/events/onerror-img-after-gc.html`
- `fast/events/tab-is-focusable-assert.html`
- `fast/events/drag-dragend-detaches.html`
- `fast/events/dispatch-to-handle-event.html`
- `fast/events/scroll-into-view-does-not-set-initial-focus-navigation-starting-point.html`
- `fast/events/tabindex-no-focusable-all-negative.html`
- `fast/events/pageshow-pagehide-on-back-uncached.html`
- `fast/events/drag-display-none-element.html`
- `fast/events/message-port-gc-closed.html`
- `fast/events/drag-selects-image.html`
- `fast/events/drag-to-navigate.html`
- `fast/events/selectstart-by-double-triple-clicks.html`
- `fast/events/before-unload-with-subframes.html`
- `fast/events/mouse-click-events-pseudo-element.html`
- `fast/events/event-listener-detached.html`
- `fast/events/drag-and-drop-subframe-dataTransfer.html`
- `fast/events/window-onerror-isolatedworld-01.html`
- `fast/events/middleClickAutoscroll-panIcon.html`
- `fast/events/platform-wheelevent-paging-x-in-scrolling-page.html`
- `fast/events/window-onerror-isolatedworld-02.html`
- `fast/events/zoom-dblclick.html`
- `fast/events/media-element-focus-tab.html`
- `fast/events/focus-event-source-device-from-keyboard.html`
- `fast/events/event-fired-after-removal.html`
- `fast/events/scale-and-scroll-body.html`
- `fast/events/drag-image-filename.html`
- `fast/events/event-sender-mouseleave.html`
- `fast/events/event-trusted.html`
- `fast/events/window-errorevent-02.html`
- `fast/events/window-onerror-02.html`
- `fast/events/clipboard-dataTransferItemList.html`
- `fast/events/mousedown_in_scrollbar.html`
- `fast/events/mouse-moved-remove-frame-crash.html`
- `fast/events/no-fake-mousemove.html`
- `fast/events/page-visibility-iframe-delete-test.html`
- `fast/events/onunload-not-on-body.html`
- `fast/events/autoscroll-upwards-propagation-no-scroll-iframe.html`
- `fast/events/dispatch-synthetic-mouseevent.html`
- `fast/events/attribute-listener-cloned-from-frameless-doc.xhtml`
- `fast/events/autoscroll.html`
- `fast/events/onload-single-line-comment.html`
- `fast/events/onclick-list-marker.html`
- `fast/events/mouseup-outside-document.html`
- `fast/events/tabindex-no-focusable.html`
- `fast/events/drag-and-drop-event-properties.html`
- `fast/events/file-input-hidden-in-ondrop.html`
- `fast/events/onchange-setvalue.html`
- `fast/events/event-should-be-dispatched-for-correct-frame.html`
- `fast/events/event-on-culled-inline-with-pseudo.html`
- `fast/events/ime-composition-events-001.html`
- `fast/events/new-tab-on-middle-click.html`
- `fast/events/max-tabindex-focus.html`
- `fast/events/click-after-mousedown-cancel.html`
- `fast/events/page-scaled-mouse-click.html`
- `fast/events/remove-target-with-shadow-in-drag.html`
- `fast/events/click-anchor-refocus-window.html`
- `fast/events/mouse-cursor-change-after-image-load.html`
- `fast/events/mouseup-from-button2.html`
- `fast/events/change-frame-focus.html`
- `fast/events/mousemove-after-drag-over-scrollbar.html`
- `fast/events/dont-loose-last-event.html`
- `fast/events/pointer-event-listener-count.html`
- `fast/events/mouse-down-on-pseudo-element-remove-crash.html`
- `fast/events/middleClickAutoscroll-use-count.html`
- `fast/events/focusinout.html`
- `fast/events/submit-reset-nested-bubble.html`
- `fast/events/alert-in-beforeunload-document-write.html`
- `fast/events/bogus-event-listener-invalidation.html`
- `fast/events/mouse-click-events.html`
- `fast/events/resize-events-count.html`
- `fast/events/event-sender-mouse-moved.html`
- `fast/events/mouse-layerXY-scrolled.html`
- `fast/events/onunload-clears-onbeforeunload.html`
- `fast/events/event-listener-list-mutation.html`
- `fast/events/mouseenter-mouseleave-inline-attributes.html`
- `fast/events/before-unload-remove-itself.html`
- `fast/events/stop-load-in-unload-handler-using-document-write.html`
- `fast/events/popup-blocked-from-window-open.html`
- `fast/events/custom-event-detail-leak.html`
- `fast/events/onchange-text-form-field.html`
- `fast/events/remove-first-event-listener-while-firing.html`
- `fast/events/stop-immediate-propagation.html`
- `fast/events/mouseenter-mouseleave-crash.html`
- `fast/events/mouseout-on-window.html`
- `fast/events/programmatic-check-no-change-event.html`
- `fast/events/event-hit-testing-fallback-to-iframe.html`
- `fast/events/autoscroll-nonscrollable-iframe-in-scrollable-div.html`
- `fast/events/key-events-in-editable-gridbox.html`
- `fast/events/page-visibility-iframe-move-test.html`
- `fast/events/message-event-max-ports.html`
- `fast/events/scroll-div-with-prevent-default-in-subframe.html`
- `fast/events/scrollbar-double-click.html`
- `fast/events/keyboard-event-source-device-event-sender.html`
- `fast/events/message-port-start-and-close-same-microtask.html`
- `fast/events/dragevent-constructor.html`
- `fast/events/popup-blocked-from-different-frames.html`
- `fast/events/platform-wheelevent-paging-xy-in-scrolling-div.html`
- `fast/events/keypress-focus-change.html`
- `fast/events/drag-dataTransferItemList-file-handling.html`
- `fast/events/create-document-crash-on-attach-event.html`
- `fast/events/mouseout-dead-node.html`
- `fast/events/scroll-to-anchor-in-overflow-hidden.html`
- `fast/events/hit-test-clip-path-reference.html`
- `fast/events/event-listener-html-non-html-confusion.html`
- `fast/events/tab-focus-hidden.html`
- `fast/events/window-errorevent-01.html`
- `fast/events/menu-key-context-menu-reveal-focus.html`
- `fast/events/iframe-onmousemove.html`
- `fast/events/scroll-event-handler-reused-window.html`
- `fast/events/drag-on-mouse-move-cancelled.html`
- `fast/events/onerror-no-constructor.html`
- `fast/events/event-listener-sharing.html`
- `fast/events/clipboard-events-composed.html`
- `fast/events/selectstart-by-drag.html`
- `fast/events/invalid-002.html`
- `fast/events/key-events-in-input-text.html`
- `fast/events/drag-and-drop-autoscroll.html`
- `fast/events/moving-text-should-fire-drop-and-dragend-events.html`
- `fast/events/event-trace.html`
- `fast/events/event-on-created-document.html`
- `fast/events/clientXY-in-zoom-and-scroll.html`
- `fast/events/before-unload-crash.html`
- `fast/events/mouse-cursor-no-mousemove.html`
- `fast/events/event-fire-disconnected-bubbling-click.html`
- `fast/events/page-visibility-null-view.html`
- `fast/events/window-onerror-06.html`
- `fast/events/shift-drag-selection-no-drag-n-drop.html`
- `fast/events/caller-access-from-event-listener.html`
- `fast/events/dispatch-to-function-with-handle-event.html`
- `fast/events/click-focus-svganchor-no-ring.html`
- `fast/events/onchange-range-slider.html`
- `fast/events/popup-blocked-from-iframe-script.html`
- `fast/events/moving-text-should-fire-drop-and-dragend-events-2.html`
- `fast/events/init-custom-event-isolated-world.html`
- `fast/events/defaultprevented.html`
- `fast/events/platform-wheelevent-paging-x-in-non-scrolling-div.html`
- `fast/events/autoscroll-upwards-propagation.html`
- `fast/events/move-event-handler-between-framehosts.html`
- `fast/events/move-element-with-wheel-and-touch-event-listeners.html`
- `fast/events/layout_change_after_update_hover.html`
- `fast/events/form-onchange.html`
- `fast/events/before-unload-returnValue.html`
- `fast/events/drag-file-crash.html`
- `fast/events/scale-and-scroll-iframe-body.html`
- `external/wpt/dom/events/Event-dispatch-bubbles-true.html`
- `external/wpt/dom/events/event-global-set-before-handleEvent-lookup.window.html`
- `external/wpt/dom/events/passive-by-default.html`
- `external/wpt/dom/events/keypress-dispatch-crash.html`
- `external/wpt/dom/events/KeyEvent-initKeyEvent.html`
- `external/wpt/dom/events/event-global-extra.window.html`
- `external/wpt/dom/events/handler-count.html?element`
- `external/wpt/dom/events/EventListener-handleEvent-not-callable-after-caught-exception.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/synthetic-events-cancelable.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/generic-events-stay-cancelable.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-root.html`
- `external/wpt/dom/events/EventTarget-addEventListener.any.worker.html`
- `external/wpt/dom/events/event-global-is-still-set-when-reporting-exception-onerror.html`
- `external/wpt/dom/events/Body-FrameSet-Event-Handlers.html`
- `external/wpt/dom/events/mouse-event-retarget.html`
- `external/wpt/dom/events/AddEventListenerOptions-once.any.html`
- `external/wpt/dom/events/element-click.html`
- `external/wpt/dom/events/EventTarget-dispatchEvent-returnvalue.html`
- `external/wpt/dom/events/Event-timestamp-high-resolution.html`
- `external/wpt/dom/events/Event-dispatch-omitted-capture.html`
- `external/wpt/dom/events/event-handler-attribute-replace-preserves-passive.html`
- `external/wpt/dom/events/EventListener-addEventListener.sub.window.html`
- `external/wpt/dom/events/Event-dispatch-other-document.html`
- `external/wpt/dom/events/AddEventListenerOptions-signal.any.worker.html`
- `external/wpt/dom/events/scrolling/visibility-hidden-scrolls.html`
- `external/wpt/dom/events/scrolling/scrollend-event-for-user-scroll.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-to-element-with-overscroll-behavior.html`
- `external/wpt/dom/events/scrolling/scrollend-fires-to-text-input.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollTop-auto`
- `external/wpt/dom/events/scrolling/scroll-event-fired-to-iframe.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-to-document.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollLeft-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-sequence-of-scrolls.tentative.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollTo-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-instant-scroll-in-microtask.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollBy-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollBy-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollLeft-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-to-window.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollLeft-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=root-inline-end-block-end-behavior-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollTo-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollTo-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollTop-smooth`
- `external/wpt/dom/events/scrolling/scroll-events-fired-once-per-frame-across-display-none.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fires-for-repeat-key-ending-after-scroll-container-end-is-reached.html`
- `external/wpt/dom/events/scrolling/scroll-cross-origin-iframes.html`
- `external/wpt/dom/events/scrolling/scrollIntoView-in-onscroll-to-sticky.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-layout-clamping.html`
- `external/wpt/dom/events/scrolling/scroll-event-not-fired-on-ancestor-style-change.html`
- `external/wpt/dom/events/scrolling/input-text-scroll-event-when-using-arrow-keys.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-snap.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-mandatory-snap-point-after-load.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=root-inline-start-block-start-behavior-smooth`
- `external/wpt/dom/events/scrolling/save-iframe-scroll-offset-when-display-none.html`
- `external/wpt/dom/events/scrolling/wheel-event-composed.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollLeft-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollTop-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fires-to-iframe-window.html`
- `external/wpt/dom/events/scrolling/scrollend-event-not-fired-on-no-scroll.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollTop-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=nested-scrollIntoView`
- `external/wpt/dom/events/scrolling/scrollend-event-not-fired-after-removing-scroller.tentative.html`
- `external/wpt/dom/events/scrolling/scroll-event-fired-to-element.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollTo-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollBy-auto`
- `external/wpt/dom/events/scrolling/iframe-chains.html`
- `external/wpt/dom/events/scrolling/scrollend-event-handler-content-attributes.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-once-for-interrupted-smooth-scroll.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=subframe-inline-start-block-start-behavior-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=subframe-inline-end-block-end-behavior-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollBy-auto`
- `external/wpt/dom/events/scrolling/scrollend-with-snap-on-fractional-offset.html`
- `external/wpt/dom/events/Event-init-while-dispatching.html`
- `external/wpt/dom/events/Event-defaultPrevented.html`
- `external/wpt/dom/events/Event-cancelBubble.html`
- `external/wpt/dom/events/label-default-action.html`
- `external/wpt/dom/events/Event-dispatch-throwing.html`
- `external/wpt/dom/events/window-composed-path.html`
- `external/wpt/dom/events/webkit-transition-end-event.html`
- `external/wpt/dom/events/Event-dispatch-reenter.html`
- `external/wpt/dom/events/EventListener-handleEvent.html`
- `external/wpt/dom/events/pointer-event-document-move.html`
- `external/wpt/dom/events/EventListenerOptions-capture.html`
- `external/wpt/dom/events/preventDefault-during-activation-behavior.html`
- `external/wpt/dom/events/EventListener-handleEvent-cross-realm.html`
- `external/wpt/dom/events/Event-dispatch-multiple-stopPropagation.html`
- `external/wpt/dom/events/webkit-animation-start-event.html`
- `external/wpt/dom/events/Event-type.html`
- `external/wpt/dom/events/webkit-animation-iteration-event.html`
- `external/wpt/dom/events/Event-dispatch-on-disabled-elements.html`
- `external/wpt/dom/events/Event-subclasses-constructors.html`
- `external/wpt/dom/events/EventTarget-add-listener-platform-object.html`
- `external/wpt/dom/events/webkit-animation-end-event.html`
- `external/wpt/dom/events/event-disabled-dynamic.html`
- `external/wpt/dom/events/Event-isTrusted.any.worker.html`
- `external/wpt/dom/events/Event-defaultPrevented-after-dispatch.html`
- `external/wpt/dom/events/Event-dispatch-target-moved.html`
- `external/wpt/dom/events/Event-timestamp-cross-realm-getter.html`
- `external/wpt/dom/events/Event-dispatch-listener-order.window.html`
- `external/wpt/dom/events/Event-dispatch-click.html`
- `external/wpt/dom/events/click-on-absolute-pseudo.html`
- `external/wpt/dom/events/Event-dispatch-propagation-stopped.html`
- `external/wpt/dom/events/EventTarget-constructible.any.html`
- `external/wpt/dom/events/Event-dispatch-bubbles-false.html`
- `external/wpt/dom/events/EventTarget-constructible.any.worker.html`
- `external/wpt/dom/events/event-global.worker.html`
- `external/wpt/dom/events/remove-all-listeners.html`
- `external/wpt/dom/events/Event-isTrusted.any.html`
- `external/wpt/dom/events/event-src-element-nullable.html`
- `external/wpt/dom/events/Event-returnValue.html`
- `external/wpt/dom/events/Event-initEvent.html`
- `external/wpt/dom/events/window-event-restored-after-throwing-onerror.html`
- `external/wpt/dom/events/EventTarget-dispatchEvent.html`
- `external/wpt/dom/events/Event-dispatch-order.html`
- `external/wpt/dom/events/CustomEvent.html`
- `external/wpt/dom/events/event-listener-not-fully-active-adopted-node.html`
- `external/wpt/dom/events/event-global-is-still-set-when-coercing-beforeunload-result.html`
- `external/wpt/dom/events/AddEventListenerOptions-passive.any.html`
- `external/wpt/dom/events/event-global-replaceable.html`
- `external/wpt/dom/events/Event-dispatch-click.tentative.html`
- `external/wpt/dom/events/Event-type-empty.html`
- `external/wpt/dom/events/Event-dispatch-target-removed.html`
- `external/wpt/dom/events/passive-by-default-non-node.html`
- `external/wpt/dom/events/Event-propagation.html`
- `external/wpt/dom/events/EventTarget-add-remove-listener.any.html`
- `external/wpt/dom/events/Event-stopImmediatePropagation.html`
- `external/wpt/dom/events/Event-dispatch-bubble-canceled.html`
- `external/wpt/dom/events/Event-dispatch-single-activation-behavior.html`
- `external/wpt/dom/events/event-global-event-targets.html`
- `external/wpt/dom/events/EventTarget-window-constructor.html`
- `external/wpt/dom/events/Event-dispatch-multiple-cancelBubble.html`
- `external/wpt/dom/events/shadow-relatedTarget.html`
- `external/wpt/dom/events/EventTarget-add-remove-listener.any.worker.html`
- `external/wpt/dom/events/EventListener-invoke-legacy.html`
- `external/wpt/dom/events/event-listener-not-fully-active-target.html`
- `external/wpt/dom/events/handler-count.html?document`
- `external/wpt/dom/events/event-global.html`
- `external/wpt/dom/events/Event-dispatch-redispatch.html`
- `external/wpt/dom/events/no-focus-events-at-clicking-editable-content-in-link.html`
- `external/wpt/dom/events/AddEventListenerOptions-once.any.worker.html`
- `external/wpt/dom/events/Event-constructors.any.html`
- `external/wpt/dom/events/event-listener-not-fully-active-navigated.html`
- `external/wpt/dom/events/Event-dispatch-order-at-target.html`
- `external/wpt/dom/events/Event-dispatch-detached-input-and-change.html`
- `external/wpt/dom/events/event-listener-not-fully-active-callback.html`
- `external/wpt/dom/events/Event-constructors.any.worker.html`
- `external/wpt/dom/events/Event-timestamp-safe-resolution.html`
- `external/wpt/dom/events/Event-dispatch-propagation-stopped-non-node.html`
- `external/wpt/dom/events/focus-event-document-move.html`
- `external/wpt/dom/events/AddEventListenerOptions-passive.any.worker.html`
- `external/wpt/dom/events/EventTarget-addEventListener.any.html`
- `external/wpt/dom/events/legacy-pre-activation-behavior.window.html`
- `external/wpt/dom/events/Event-dispatch-handlers-changed.html`
- `external/wpt/dom/events/EventTarget-removeEventListener.any.worker.html`
- `external/wpt/dom/events/EventTarget-this-of-listener.html`
- `external/wpt/dom/events/Event-timestamp-high-resolution.https.html`
- `external/wpt/dom/events/Event-dispatch-throwing-multiple-globals.html`
- `external/wpt/dom/events/Event-dispatch-detached-click.html`
- `external/wpt/dom/events/EventTarget-removeEventListener.any.html`
- `external/wpt/dom/events/replace-event-listener-null-browsing-context-crash.html`
- `external/wpt/dom/events/handler-count.html?window`
- `external/wpt/dom/events/relatedTarget.window.html`
- `external/wpt/dom/events/AddEventListenerOptions-signal.any.html`
- `external/wpt/dom/events/Event-constants.html`
- `external/wpt/css/selectors/invalidation/placeholder-shown.html`
- `external/wpt/css/selectors/invalidation/input-in-range-in-has-with-readonly.html`
- `external/wpt/css/selectors/invalidation/crashtests/nth-child-of-attribute-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/has-pseudoclass-only-crash.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/enabled-disabled.html`
- `external/wpt/css/selectors/invalidation/attribute-or-elemental-selectors-in-has.html`
- `external/wpt/css/selectors/invalidation/user-action-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-multiple-document-elements.html`
- `external/wpt/css/selectors/invalidation/input-in-range-disabled-crash.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-after-removing-non-first-element.html`
- `external/wpt/css/selectors/invalidation/negated-last-of-type-invalidation.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/sheet-attribute-selector.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child-sibling-remove.html`
- `external/wpt/css/selectors/invalidation/nth-of-namespace-class-invalidation-crash.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-checked.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-document-element.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/attribute-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute.html`
- `external/wpt/css/selectors/invalidation/media-loading-pseudo-classes-in-has.sub.html`
- `external/wpt/css/selectors/invalidation/any-link-pseudo.html`
- `external/wpt/css/selectors/invalidation/input-children-changed.html`
- `external/wpt/css/selectors/invalidation/open-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/hover-active-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-sibling-propagation.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/has-css-nesting-shared.html`
- `external/wpt/css/selectors/invalidation/part-dir.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-slot-reassignment.html`
- `external/wpt/css/selectors/invalidation/input-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/user-valid-user-invalid.html`
- `external/wpt/css/selectors/invalidation/has-custom-state-crash.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo-and-never-matching.html`
- `external/wpt/css/selectors/invalidation/negated-first-of-type-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/defined.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-002.html`
- `external/wpt/css/selectors/invalidation/negated-nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/has-append-first-node.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/target-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/has-sibling.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-subject-position.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-001-crash.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-001.html`
- `external/wpt/css/selectors/invalidation/media-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-sibling-insertion-removal.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-has-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/option-disabled-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-unstyled.html`
- `external/wpt/css/selectors/invalidation/part-lang.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/location-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/fullscreen-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-complex.html`
- `external/wpt/css/selectors/invalidation/class-id-attr.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/negated-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-004.html`
- `external/wpt/css/selectors/invalidation/has-non-identifying-compound-insertion.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/state-in-has.html`
- `external/wpt/css/selectors/invalidation/part-pseudo.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/selectorText-dynamic-001.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute-xml.xhtml`
- `external/wpt/css/selectors/invalidation/has-in-adjacent-position.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element-subject-child-mutation.html`
- `external/wpt/css/selectors/invalidation/is.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-for-wiping-an-element.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-first-in-sibling-chain.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/defined-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-is.html`
- `external/wpt/css/selectors/invalidation/child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/has-in-is-non-subject-compound.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/has-in-sibling-position.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/first-child-last-child.html`
- `external/wpt/css/selectors/invalidation/sibling.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-hover.html`
- `external/wpt/css/selectors/invalidation/has-in-ancestor-position.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/has-maybe-featureless.html`
- `external/wpt/css/selectors/invalidation/any-link-attribute-removal.html`
- `external/wpt/css/selectors/invalidation/negated-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element.html`
- `external/wpt/css/selectors/invalidation/focus-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/not-001.html`
- `external/wpt/css/selectors/invalidation/input-in-range-with-disabled.html`
- `external/wpt/css/selectors/invalidation/has-side-effect.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/modal-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-in-parent-position.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/host-context-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/has-pseudoclass-only.html`
- `external/wpt/css/selectors/invalidation/attribute.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/subject-has-invalidation-with-display-none-anchor-element.html`
- `external/wpt/css/selectors/invalidation/negated-nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-is.html`
- `external/wpt/css/selectors/invalidation/typed-child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has-display-none.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-001.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree-002.html`
- `external/wpt/css/selectors/invalidation/where.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-headingoffset.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-003.html`
- `external/wpt/css/selectors/invalidation/quirks-mode-stylesheet-dynamic-add-001.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-has.html`
- `external/wpt/css/selectors/invalidation/has-with-is-child-combinator.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/has-shared-argument-multiple-rules.html`
- `external/wpt/css/selectors/invalidation/id-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-002-crash.html`
- `external/wpt/css/selectors/invalidation/not-002.html`
- `external/wpt/css/selectors/invalidation/dir-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/host-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-with-not.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-003-crash.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-002.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-child-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr-largedom.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-xhtml.xhtml`
- `external/wpt/html/semantics/forms/the-button-element/button-activate.html`
- `external/wpt/html/semantics/forms/the-button-element/button-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validation.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validationmessage.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-submits-with-commandfor.html`
- `external/wpt/html/semantics/forms/the-button-element/button-activate-keyup-prevented.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-children.html`
- `external/wpt/html/semantics/forms/the-button-element/button-menu-historical.html`
- `external/wpt/html/semantics/forms/the-button-element/button-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-willvalidate-readonly-attribute.html`
- `external/wpt/html/semantics/forms/the-button-element/button-events.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-resets-with-commandfor.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-button-element/controls-inside-link-activation.tentative.html`
- `external/wpt/html/semantics/forms/the-button-element/button-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-button-element/active-onblur.html`
- `external/wpt/html/semantics/forms/the-button-element/button-form-refers-to-elements-with-duplicate-ids-crash.html`
- `external/wpt/html/semantics/forms/the-button-element/button-willvalidate.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-children.html`
- `external/wpt/html/semantics/forms/the-button-element/button-labels.html`
- `external/wpt/html/semantics/forms/the-button-element/button-type.html`
- `external/wpt/html/semantics/forms/the-button-element/button-type-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-submits.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-children-jssubmit.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-unsafe-url.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-no-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-strict-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy-navigate-event.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-no-referrer-when-downgrade.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-strict-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-unsafe-url.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-no-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-no-referrer-when-downgrade.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-same-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-strict-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-strict-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-same-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy-overrides-document-policy.html`
- `external/wpt/html/semantics/links/following-hyperlinks/active-document.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-special-opaque-path-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/html-hyperlink-element-utils-href.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/anchor-src-encoding.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-parsable-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-special-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/rel-opener-prevents-browsing-context-group-change.tentative.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_noopener.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_implicit_noopener_base.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_getter.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/area-without-href-activation-crash.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_implicit_noopener.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_useractivation.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/a-href-javascript-url-carriage-return.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/rel-attribute-clearing.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_attribute-getter-setter.html`
- `external/wpt/html/semantics/links/linktypes/link-type-stylesheet/process-stylesheet-linked-resource-ascii-case-insensitive.html`
- `external/wpt/html/semantics/links/linktypes/alternate-css.html`
- `external/wpt/html/semantics/popovers/popover-hint-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-contextmenu.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute-hint.html`
- `external/wpt/html/semantics/popovers/popover-focus-harness.html`
- `external/wpt/html/semantics/popovers/popover-focus-inert-invoker.html`
- `external/wpt/html/semantics/popovers/popover-hint-loseinterest-show-child.html`
- `external/wpt/html/semantics/popovers/popover-invoker-reset.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-hint.html`
- `external/wpt/html/semantics/popovers/popover-removal-hides.html`
- `external/wpt/html/semantics/popovers/popover-open-display.html`
- `external/wpt/html/semantics/popovers/popover-slotted-host-removal-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-inside-popover.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-during-focusing-steps.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-opening-event.html`
- `external/wpt/html/semantics/popovers/popover-appearance.html`
- `external/wpt/html/semantics/popovers/popover-attribute-all-elements.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree-nested.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree.html`
- `external/wpt/html/semantics/popovers/popover-focus.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-anchor.tentative.html`
- `external/wpt/html/semantics/popovers/popover-document-open.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-interactions.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nested-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-checkbox-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-show-after-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-3.html`
- `external/wpt/html/semantics/popovers/popover-alignment-001.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus-navigation.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss.html`
- `external/wpt/html/semantics/popovers/popover-change-type.html`
- `external/wpt/html/semantics/popovers/popover-self-invoke.html`
- `external/wpt/html/semantics/popovers/popover-hint-hierarchy.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-inside-display-none.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-combinations.html`
- `external/wpt/html/semantics/popovers/popover-focus-blur-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-with-children.tentative.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-text.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test2`
- `external/wpt/html/semantics/popovers/popover-events.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.tentative.html`
- `external/wpt/html/semantics/popovers/chrome-392042073-crash.html`
- `external/wpt/html/semantics/popovers/hide-other-popover-side-effects.html`
- `external/wpt/html/semantics/popovers/popover-focus-overflow-visible.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-slot.html`
- `external/wpt/html/semantics/popovers/popover-focus-previous-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?popovertargetelement`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-anchor-display-none.tentative.html`
- `external/wpt/html/semantics/popovers/popover-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-open-in-beforetoggle.html`
- `external/wpt/html/semantics/popovers/popover-progress-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandfor`
- `external/wpt/html/semantics/popovers/popover-toggle-source.html`
- `external/wpt/html/semantics/popovers/toggleevent-interface.html`
- `external/wpt/html/semantics/popovers/popover-contain-paint-dynamic-z-order.html`
- `external/wpt/html/semantics/popovers/popover-removal-2.html`
- `external/wpt/html/semantics/popovers/popover-move-documents-during-hide.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display-2.html`
- `external/wpt/html/semantics/popovers/popover-close-request.html`
- `external/wpt/html/semantics/popovers/popover-focus-4.html`
- `external/wpt/html/semantics/popovers/popover-textarea-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-hover-active-ancestors.html`
- `external/wpt/html/semantics/popovers/popover-focus-across-slot.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus.html`
- `external/wpt/html/semantics/popovers/popover-removal.html`
- `external/wpt/html/semantics/popovers/popover-root-crash.html`
- `external/wpt/html/semantics/popovers/popover-toggle-event-reentrancy.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test1`
- `external/wpt/html/semantics/popovers/popover-dialog-hide-events.html`
- `external/wpt/html/semantics/popovers/popover-move-documents.html`
- `external/wpt/html/semantics/popovers/popover-manual-hide-does-not-close-auto.html`
- `external/wpt/html/semantics/popovers/popover-types.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-touch-scroll.html`
- `external/wpt/html/semantics/popovers/popover-alignment-002.html`
- `external/wpt/html/semantics/popovers/light-dismiss-remove-target.html`
- `external/wpt/html/semantics/popovers/label-in-invoker.html`
- `external/wpt/html/semantics/popovers/popover-anchor-multicol-display.html`
- `external/wpt/html/semantics/popovers/popovertarget-reflection.html`
- `external/wpt/html/semantics/popovers/popover-manual-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?imperative`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command.html`
- `external/wpt/html/semantics/popovers/popover-hidden-display.html`
- `external/wpt/html/semantics/popovers/popover-stacking.html`
- `external/wpt/html/semantics/popovers/popover-hint-crash.html`
- `external/wpt/html/semantics/popovers/invoker-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-source-crash.html`
- `external/wpt/html/semantics/popovers/popover-and-svg.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-removes-dialog.html`
- `external/wpt/html/semantics/popovers/popover-overlay.html`
- `external/wpt/html/semantics/popovers/popover-auto-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-img-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-focus-tabindex.html`
- `external/wpt/html/semantics/popovers/popover-stacking-context.html`
- `external/wpt/html/semantics/popovers/popover-hidden-appearance.html`
- `external/wpt/html/semantics/popovers/popover-focus-form-control.html`
- `external/wpt/html/semantics/popovers/imperative-invokers.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nesting.tentative.html`
- `external/wpt/html/semantics/popovers/togglePopover.html`
- `external/wpt/html/semantics/popovers/popover-anchor-transition.tentative.tentative.html`
- `external/wpt/html/semantics/popovers/button-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-minimum-role.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command-edge-cases.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-adopt-during-beforetoggle-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-on-scroll.html`
- `external/wpt/html/semantics/popovers/popover-not-keyboard-focusable.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandforelement`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-scroll-within.html`
- `external/wpt/html/semantics/popovers/popover-types-with-hints.html`
- `external/wpt/html/semantics/popovers/popover-remove-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-button.html`
- `external/wpt/html/semantics/popovers/popover-focus-slotted.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test3`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-hints.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.html`
- `external/wpt/html/semantics/popovers/popover-attribute-basic.html`
- `external/wpt/html/semantics/popovers/popovertarget-disabled-fieldset.html`
- `external/wpt/html/semantics/popovers/popover-synthetic-keydown.html`
- `external/wpt/html/semantics/popovers/popover-nested-in-button.html`
- `external/wpt/html/semantics/popovers/popover-backdrop-appearance.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute.html`
- `external/wpt/html/semantics/popovers/popover-target-element-disabled.html`
- `external/wpt/html/semantics/popovers/popover-undefined-remove-crash.html`
- `external/wpt/html/semantics/popovers/popover-dialog-appearance.html`
- `external/wpt/html/semantics/popovers/popover-iframe-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-disabled-button.html`
- `external/wpt/html/semantics/popovers/popover-active-document.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-change-type-crash.html`
- `external/wpt/html/semantics/popovers/input-type-popovertarget.html`
- `external/wpt/uievents/click/dblclick_event_mouse.html`
- `external/wpt/uievents/click/auxclick_event.html`
- `external/wpt/uievents/click/click_event_target_child_parent.html`
- `external/wpt/uievents/click/dblclick_event_on_text_control_inputs.html`
- `external/wpt/uievents/click/click_events_on_input.html`
- `external/wpt/uievents/click/click_event_target_siblings.html`
- `external/wpt/uievents/click/contextmenu_event.html`
- `wpt_internal/link-delegation/rendering.html`
- `wpt_internal/link-delegation/accessibility.html`
- `wpt_internal/link-delegation/nesting.html`
- `wpt_internal/link-delegation/buttons.html`
- `wpt_internal/link-delegation/idl.html`

</details>

### Regressions: Passed

1410 tests ran as expected, 9 didn't: 8 of them also fail without the feature.

Ran 2026-12-26 06:40 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

1425 tests: 1388 passed, 6 skipped, 1 unexpected pass, 22 expected failures, 8 known failures.

#### Didn't pass or didn't run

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
- `external/wpt/dom/events/scrolling/wheel-event-no-scroll-after-prevent-default.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/html/semantics/popovers/popover-focus-source-contenteditable.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Focus navigation goes to popover after contenteditable source.
    assert_equals: Test with contenteditable source.: Step 4 expected Element node &lt;a href=&quot;#&quot; id=&quot;afterSource1&quot;&gt;after source1&lt;/a&gt; but got Element node &lt;div contenteditable=&quot;&quot; id=&quot;source1&quot;&gt;source1&lt;/div&gt;
  Harness: the test ran to completion.</pre>

  </details>
- `fast/events/reveal-link-when-focused.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000796402623628 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/events/window-open-after-keypress.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  CONSOLE ERROR: Uncaught TypeError: key is not a function
  Tests that hitting any key but enter doesn&#39;t override the regular window policy.
  link</pre>

  </details>
- `fast/events/pointer-events-2.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006D9C025102E8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/events/tabindex-focus-chain.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  FAILED</pre>

  </details>
- `external/wpt/html/semantics/links/hyperlink-auditing/headers.optional.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] headers
    assert_true: Condition never became true expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `fast/events/touch/compositor-touch-hit-rects-continuation.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This tests verifies the hit test regions given to the compositor specifically for continuation case. It can only be run in DumpRenderTree.
  continuation: layer(800x600) has hit test rect (14,80 100x10)
  continuation: layer(800x600) has hit test rect (13,90 290x12)
  continuation: layer(800x600) has hit test rect (13,102 120x10)</pre>

  </details>
- `external/wpt/dom/events/scrolling/scrollend-event-fires-on-visual-viewport.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-elements.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-basic.html?include=scroll-over-scrollable-child`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-removal.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-resize.html?include=passive-false`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-display-change.html?include=contents`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-move.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-resize.html?include=passive-true`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `fast/events/touch/compositor-touch-hit-rects.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This tests verifies the hit test regions given to the compositor. It can only be run in DumpRenderTree. The outputted rects should cover the hit test regions of all the listed elements. Enable visualize mode to quickly validate graphically.
  normalFlow: layer(785x1530) has hit test rect (13,128 290x12)
  inlineOverflow: layer(785x1578) has hit test rect (13,145 17x1)
  inlineOverflow: layer(785x1578) has hit test rect (13,146 152x10)
  inlineOverflow: layer(785x1578) has hit test rect (13,156 41x10)
  inlineOverflow: layer(785x1578) has hit test rect (13,166 17x1)
  absoluteChildContainer: layer(785x1722) has hit test rect (13,172 290x12)
  absoluteChildContainer: layer(785x1722) has hit test rect (320,173 142x12)
  relativeChildContainer: layer(785x1802) has hit test rect (13,189 290x22)
  relativeChildContainer: layer(785x1802) has hit test rect (314,199 142x12)
  fixed: layer(52x12) has hit test rect (0,0 52x12)
  translate: layer(288x12) has hit test rect (0,0 288x12)
  translate: layer(785x1930) has hit test rect (13,216 290x14)
  transform2d: layer(785x2010) has hit test rect (16,236 284x20)
  overhangingContainer: layer(785x2058) has hit test rect (13,262 290x12)</pre>

  </details>
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_useractivation_multi_globals.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `fast/events/context-no-deselect.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007964027AAD68 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-basic.html?include=target-basic`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/Event-stopPropagation-cancel-bubbling.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] stopPropagation in a capture handler on EventTarget cancels bubble handlers on the same target
    assert_unreached: stopPropagation in the capture handler should have canceled this bubble handler. Reached unreachable code
  [FAIL] stopPropagation in a capture handler on Window cancels bubble handlers on the same target
    assert_unreached: stopPropagation in the capture handler should have canceled this bubble handler. Reached unreachable code
  [FAIL] stopPropagation in a capture handler on MessagePort cancels bubble handlers on the same target
    assert_unreached: stopPropagation in the capture handler should have canceled this bubble handler. Reached unreachable code
  [FAIL] stopPropagation in a capture message handler on Window cancels bubble message handlers for postMessage()
    assert_unreached: stopPropagation in the capture handler should have canceled this bubble handler. Reached unreachable code
  Harness: the test ran to completion.</pre>

  </details>
- `fast/events/pointerevents/mouse-pointer-event-properties.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  Verifies that pointer event parameters are correct when fired through mouse events.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  ===== mouse tests =====
  --- move mouse into target ---
  Received pointerover
  Received pointerenter
  Received mouseover
  PASS lastPointerEvents.length is 2
  PASS lastPointerEvents[0].type is &quot;pointerover&quot;
  PASS lastPointerEvents[0].bubbles is true
  PASS lastPointerEvents[0].cancelable is true
  PASS lastPointerEvents[0].composed is true
  PASS lastPointerEvents[0].detail is 0
  PASS lastPointerEvents[0].pointerId is 1
  PASS lastPointerEvents[0].pointerType is &quot;mouse&quot;</pre>

  </details>
- `fast/events/middleClickAutoscroll-latching.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT FAIL PASS.
- `fast/events/touch/compositor-touch-hit-rects-list-translate.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  list: layer(800x600) has hit test rect (13,10 290x14)
  list: layer(800x600) has hit test rect (354,11 248x12)
  list: layer(800x600) has hit test rect (341,12 5x10)</pre>

  </details>
- `fast/events/hit-test-counts.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  Count how many hit tests are required for various event scenarios. Hit tests can be expensive and it&#39;s often tempting to add more. These values should only ever be changed to go down, not up.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  Event on a simple div
  ---------------------
  Initial: 0+0
  MouseMove: 1+0
  MouseDown: 1+2
  MouseUp: 0+1
  TouchStart: 1+1
  TouchMove: 0+0
  TouchEnd: 0+0
  GestureTapDown: 0+1
  GestureShowPress: 0+1
  GestureTap: 0+3
  GestureTapCancel: 0+1</pre>

  </details>
- `fast/events/touch/multi-touch-timestamp.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Test touch event timestamp with multiple finger.
    assert_greater_than: expected a number greater than 204 but got 204
  Harness: the test ran to completion.</pre>

  </details>
- `fast/events/touch/multi-touch-user-gesture.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Test user gesture behavior during multi-finger touch events.
    assert_equals: expected &quot;touchstart@target1(false), touchstart@target2(false), touchmove@target1(false), touchmove@target2(false), touchend@target1(true), touchend@target2(true)&quot; but got &quot;touchstart@target1(true), touchstart@target2(true), touchmove@target1(true), touchmove@target2(true), touchend@target1(true), touchend@target2(true)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-display-change.html?include=none`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-basic.html?include=transaction-not-bound-to-scroll-frame`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-multiple-action-chains.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/dom/events/EventListener-incumbent-global-1.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `fast/events/inputevents/inputevent-yank.html`: **skipped**. Chromium's NeverFixTests skips it: Chrome Win/Linux/iOS doesn't support emacs key-bindings. (`[ Win ] fast/events/inputevents/inputevent-yank.html [ Skip ]`)
- `fast/events/page-visibility-iframe-unload.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `fast/events/option-tab.html`: **skipped**. Chromium's NeverFixTests skips it: this test will always fail. (`[ Linux ] fast/events/option-tab.html [ Skip ]`)
- `external/wpt/dom/events/EventListener-incumbent-global-2.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `fast/events/installresult-global-event-handler-disabled.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>1388 passed</summary>

- `fast/events/inputevents/input-events-cut-paste.html`
- `fast/events/inputevents/inputevent-spellcheck.html`
- `fast/events/inputevents/clipboardevent-constructor.html`
- `fast/events/inputevents/data_transfer_on_input_event_with_insertfromdrop_type.html`
- `fast/events/inputevents/beforeinput-remove-iframe-crash.html`
- `fast/events/inputevents/inputevent-ime.html`
- `fast/events/inputevents/input-event-event-listener.html`
- `fast/events/inputevents/inputevent-cancelable.html`
- `fast/events/inputevents/inputevent-transpose.html`
- `fast/events/inputevents/inputevent-drag-drop.html`
- `fast/events/inputevents/inputevent-keyboard.html`
- `fast/events/inputevents/inputevent-invalid-selection-crash.html`
- `fast/events/inputevents/inputevent-undo-redo.html`
- `fast/events/inputevents/input-events-get-target-ranges.html`
- `fast/events/inputevents/input-event-insertReplacementText-dataTransfer.html`
- `fast/events/drag-and-drop/drop-effect-preservation-basic.html`
- `fast/events/hr-timestamp/context-menu-event.html`
- `fast/events/hr-timestamp/generated-events.html`
- `fast/events/pointerevents/multi-pointer-event-in-slop-region.html`
- `fast/events/pointerevents/synthesized-middle-click-svg-anchor-use-counter.html`
- `fast/events/pointerevents/touch-pointer-event-properties.html`
- `fast/events/pointerevents/pointer-event-mouse-coords-in-zoom-and-scroll.html`
- `fast/events/pointerevents/synthesized-middle-click-area-use-counter.html`
- `fast/events/pointerevents/multi-touch-events.html`
- `fast/events/pointerevents/synthesized-middle-click-use-counter.html`
- `fast/events/pointerevents/touch-capture.html`
- `fast/events/pointerevents/mouse-pointer-transition-events.html`
- `fast/events/pointerevents/touch-capture-in-iframe.html`
- `fast/events/pointerevents/touch-pointer-mouse.html`
- `fast/events/pointerevents/pointer-event-in-slop-region.html`
- `fast/events/pointerevents/multi-pointer-preventdefault.html`
- `fast/events/pointerevents/pointer-event-consumed-touchstart-in-slop-region.html`
- `fast/events/pointerevents/pointer-event-pen-coords-in-zoom-and-scroll.html`
- `fast/events/touch/gesture/gesture-tap-frame-overlap.html`
- `fast/events/touch/gesture/touch-gesture-fully-scrolled-iframe-propagates.html`
- `fast/events/touch/gesture/gesture-tap-frame-scrollbar.html`
- `fast/events/touch/gesture/gesture-tap-paragraph-end.html`
- `fast/events/touch/gesture/gesture-scrollbar-touchpad-fling.html`
- `fast/events/touch/gesture/touch-gesture-fling-with-page-scale.html`
- `fast/events/touch/gesture/gesture-tap-active-state-hidden-iframe.html`
- `fast/events/touch/gesture/double-tap-zoom-touch-action-none.html`
- `fast/events/touch/gesture/gesture-tap-on-hover-element.html`
- `fast/events/touch/gesture/double-tap-select-prevent-default.html`
- `fast/events/touch/gesture/touch-gesture-scroll-listbox.html`
- `fast/events/touch/gesture/touch-gesture-scroll-iframe-past-extent.html`
- `fast/events/touch/gesture/no-context-menu-on-long-tap-alone.html`
- `fast/events/touch/gesture/gesture-tap-input-after-composition.html`
- `fast/events/touch/gesture/gesture-tap-hover-state-iframe.html`
- `fast/events/touch/gesture/gesture-scrollbar.html`
- `fast/events/touch/gesture/long-press-selects-word-when-touch-editing-enabled.html`
- `fast/events/touch/gesture/context-menu-on-two-finger-tap.html`
- `fast/events/touch/gesture/contextmenu-pointer-type-on-double-tap.html`
- `fast/events/touch/gesture/gesture-scroll-by-page.html`
- `fast/events/touch/gesture/gesture-scrollbar-mainframe.html`
- `fast/events/touch/gesture/touch-gesture-noscroll-div.html`
- `fast/events/touch/gesture/right-click-gestures-set-cursor-at-correct-position.html`
- `fast/events/touch/gesture/gesture-tap-mouse-events-between-frames.html`
- `fast/events/touch/gesture/touch-gesture-scroll-iframe.html`
- `fast/events/touch/gesture/gesture-tap-div-removed.html`
- `fast/events/touch/gesture/touch-gesture-scroll-div-past-extent-diagonally.html`
- `fast/events/touch/gesture/long-press-on-draggable-element-in-nested-iframes-triggers-drag.html`
- `fast/events/touch/gesture/touch-gesture-noscroll-body-propagated.html`
- `fast/events/touch/gesture/context-menu-on-two-finger-tap-iframe.html`
- `fast/events/touch/gesture/touch-gesture-noscroll-iframe.html`
- `fast/events/touch/gesture/long-press-on-link-triggers-drag.html`
- `fast/events/touch/gesture/gesture-tap-setrangetext-with-events.html`
- `fast/events/touch/gesture/gesture-tap-frame-move.html`
- `fast/events/touch/gesture/touch-gesture-scroll-div.html`
- `fast/events/touch/gesture/context-menu-on-long-tap.html`
- `fast/events/touch/gesture/touch-gesture-scroll-page-past-extent.html`
- `fast/events/touch/gesture/touch-gesture-scroll-div-zoomed.html`
- `fast/events/touch/gesture/gesture-dblclick.html`
- `fast/events/touch/gesture/gesture-scrollbar-touchscreen-fling.html`
- `fast/events/touch/gesture/touch-gesture-scroll-page-zoomed.html`
- `fast/events/touch/gesture/touch-gesture-scroll-page.html`
- `fast/events/touch/gesture/gesture-tap-click-common-ancestor.html`
- `fast/events/touch/gesture/tap-target-matches-active.html`
- `fast/events/touch/gesture/gesture-scroll.html`
- `fast/events/touch/gesture/touch-gesture-noscroll-body.html`
- `fast/events/touch/gesture/gesture-click-on-inline-continations.html`
- `fast/events/touch/gesture/long-press-drag-drop-touch-editing-combined-in-iframe.html`
- `fast/events/touch/gesture/touch-gesture-scroll-div-past-extent.html`
- `fast/events/touch/gesture/gesture-tap-mouse-events.html`
- `fast/events/touch/gesture/focus-selectionchange-on-tap.html`
- `fast/events/touch/gesture/gesture-click.html`
- `fast/events/touch/gesture/gesture-tap-frame-removed.html`
- `fast/events/touch/gesture/gesture-tap-cancel-hover-state.html`
- `fast/events/touch/gesture/long-press-focuses-frame.html`
- `fast/events/touch/gesture/gesture-tap-active-state-iframe.html`
- `fast/events/touch/gesture/long-press-on-draggable-element-triggers-drag.html`
- `fast/events/touch/gesture/gesture-tap-reset-selection-range.html`
- `fast/events/touch/gesture/touch-gesture-scroll-multiply-nested-div-past-extent.html`
- `fast/events/touch/gesture/gesture-tap-result.html`
- `fast/events/touch/gesture/touch-gesture-scroll-input-field.html`
- `fast/events/touch/gesture/gesture-scroll-object-crash.html`
- `fast/events/touch/gesture/gesture-tap-hover-clear.html`
- `fast/events/touch/gesture/long-press-on-image-triggers-drag.html`
- `fast/events/touch/gesture/gesture-tap-active-state.html`
- `fast/events/touch/gesture/context-menu-on-long-press.html`
- `fast/events/touch/gesture/touch-gesture-noscroll-body-yhidden.html`
- `fast/events/touch/gesture/long-press-on-draggable-element-in-iframe-triggers-drag.html`
- `fast/events/touch/gesture/gesture-scrollbar-textarea.html`
- `fast/events/touch/gesture/gesture-tap-near-iframe.html`
- `fast/events/touch/gesture/gesture-tap-frame-scrolled.html`
- `fast/events/touch/gesture/touch-gesture-scroll-iframe-editable.html`
- `fast/events/touch/gesture/gesture-tap-scrolled.html`
- `fast/events/touch/gesture/touch-gesture-noscroll-body-xhidden.html`
- `fast/events/touch/gesture/long-press-drag-drop-touch-editing-combined.html`
- `fast/events/touch/empty-iframe-touch-hit-rects-crash.html`
- `fast/events/touch/touch-handler-assert-input-range.html`
- `fast/events/touch/compositor-touch-hit-rects-iframe-disappears.html`
- `fast/events/touch/compositor-touch-hit-rects-visibility-hidden.html`
- `fast/events/touch/touch-target.html`
- `fast/events/touch/touch-scaled-scrolled.html`
- `fast/events/touch/create-touch-event.html`
- `fast/events/touch/compositor-touch-hit-rects-squashing.html`
- `fast/events/touch/touch-target-move-documents.html`
- `fast/events/touch/touch-action-range-input-csp.html`
- `fast/events/touch/touch-browser-zoom-scales-radius.html`
- `fast/events/touch/compositor-touch-hit-rects-non-composited-scroll-overflow-with-handler.html`
- `fast/events/touch/touch-action-range-input.html`
- `fast/events/touch/touch-target-limited.html`
- `fast/events/touch/compositor-touch-hit-rects-global.html`
- `fast/events/touch/touch-coords-in-zoom-and-scroll.html`
- `fast/events/touch/compositor-touch-hit-rects-trigger-commit.html`
- `fast/events/touch/touch-slider-no-js-touch-listener.html`
- `fast/events/touch/multi-touch-grouped-targets.html`
- `fast/events/touch/touch-handler-iframe-plugin-assert.html`
- `fast/events/touch/compositor-touch-hit-rects-svg-foreign-object.html`
- `fast/events/touch/touch-stale-node-crash.html`
- `fast/events/touch/basic-multi-touch-events-limited.html`
- `fast/events/touch/touch-user-gesture.html`
- `fast/events/touch/touch-target-removed-crash.html`
- `fast/events/touch/touch-rect-crash-on-unpromote-layer.html`
- `fast/events/touch/compositor-touch-hit-rects-svg-image.html`
- `fast/events/touch/touch-event-cancelable.html`
- `fast/events/touch/compositor-touch-hit-rects-scroll.html`
- `fast/events/touch/touch-input-element-change-documents.html`
- `fast/events/touch/touch-hit-test-crash.html`
- `fast/events/touch/touch-inside-iframe-scrolled.html`
- `fast/events/touch/compositor-touch-hit-rects-non-composited-scroll.html`
- `fast/events/touch/touch-action-touch-handlers.html`
- `fast/events/touch/multi-touch-inside-iframes.html`
- `fast/events/touch/compositor-touch-hit-rects-svg.html`
- `fast/events/touch/compositor-touch-hit-rects-animation.html`
- `fast/events/touch/scroll-without-mouse-lacks-mousemove-events.html`
- `fast/events/touch/compositor-touch-hit-rects-img-element.html`
- `fast/events/touch/basic-multi-touch-events.html`
- `fast/events/touch/compositor-touch-hit-rects-svg-text.html`
- `fast/events/touch/compositor-touch-hit-rects-many.html`
- `fast/events/touch/nested-document-with-touch-handler-detached-crash.html`
- `fast/events/touch/compositor-touch-hit-rects-transform-changed-nolayout.html`
- `fast/events/touch/touch-action-range-input-crash.html`
- `fast/events/touch/multi-touch-inside-nested-iframes.html`
- `fast/events/touch/touch-inside-iframe.html`
- `fast/events/touch/compositor-touch-hit-rects-list-no-translate.html`
- `fast/events/touch/compositor-touch-hit-rects-update-svg.html`
- `fast/events/touch/touch-event-target-crash.html`
- `fast/events/touch/touch-slider.html`
- `fast/events/touch/page-scaled-touch-gesture-click.html`
- `fast/events/touch/send-oncancel-event.html`
- `fast/events/touch/touch-before-pressing-spin-button.html`
- `fast/events/touch/compositor-touch-hit-rects-iframes.html`
- `fast/events/touch/touch-handler-iframe-unload-assert.html`
- `fast/events/touch/touch-action-double-remove.html`
- `fast/events/touch/touch-event-source-device-event-sender.html`
- `fast/events/touch/compositor-touch-hit-rects-with-negative-child.html`
- `fast/events/touch/tap-highlight-color.html`
- `fast/events/touch/compositor-touch-hit-rects-svg-root.html`
- `fast/events/touch/compositor-touch-hit-rects-table.html`
- `fast/events/touch/compositor-touch-hit-rects-svg-container.html`
- `fast/events/touch/touch-over-hidden-iframe.html`
- `fast/events/touch/layout-triggers.html`
- `fast/events/touch/multi-touch-partial-sequence.html`
- `fast/events/touch/touch-action-preventDefault.html`
- `fast/events/touch/touch-rect-assert-first-layer-special.html`
- `fast/events/touch/touch-fractional-coordinates.html`
- `fast/events/touch/touch-latched-scroll-node-removed.html`
- `fast/events/touch/basic-single-touch-events.html`
- `fast/events/synthetic-events/gpu-benchmarking-validity.html`
- `fast/events/synthetic-events/wheel-on-scaled-screen.html`
- `fast/events/synthetic-events/tap-on-scaled-screen.html`
- `fast/events/set-event-in-another-frame.html`
- `fast/events/constructors/custom-event-constructor.html`
- `fast/events/constructors/speech-recognition-error-constructor.html`
- `fast/events/constructors/media-encrypted-event-constructor.html`
- `fast/events/constructors/wheel-event-constructor.html`
- `fast/events/constructors/midi-connection-event-constructor.html`
- `fast/events/constructors/event-constructors.html`
- `fast/events/constructors/composition-event-constructor.html`
- `fast/events/constructors/speech-recognition-event-constructor.html`
- `fast/events/constructors/input-event-constructor.html`
- `fast/events/constructors/keyboard-event-constructor.html`
- `fast/events/constructors/message-event-constructor.html`
- `fast/events/constructors/security-policy-violation-event-constructor.html`
- `fast/events/constructors/storage-event-constructor.html`
- `fast/events/constructors/gamepad-event-constructor.html`
- `fast/events/constructors/progress-event-constructor.html`
- `fast/events/constructors/pointer-event-constructor.html`
- `fast/events/constructors/track-event-constructor.html`
- `fast/events/constructors/ui-event-constructor.html`
- `fast/events/constructors/focus-event-constructor.html`
- `fast/events/constructors/hash-change-event-constructor.html`
- `fast/events/constructors/error-event-constructor.html`
- `fast/events/constructors/close-event-constructor.html`
- `fast/events/constructors/media-query-list-event-constructor.html`
- `fast/events/constructors/media-key-message-event-constructor.html`
- `fast/events/constructors/pop-state-event-constructor.html`
- `fast/events/constructors/webgl-context-event-constructor.html`
- `fast/events/constructors/media-stream-event-constructor.html`
- `fast/events/constructors/midi-message-event-constructor.html`
- `fast/events/constructors/page-transition-event-constructor.html`
- `fast/events/constructors/mouse-event-constructor.html`
- `fast/events/constructors/animation-event-constructor.html`
- `fast/events/constructors/transition-event-constructor.html`
- `fast/events/scroll-event-does-not-bubble.html`
- `fast/events/offsetX-offsetY-svg.html`
- `fast/events/window-onerror-03.html`
- `fast/events/mouseover-mouseout2.html`
- `fast/events/drag-and-drop-fire-drag-dragover.html`
- `fast/events/drag-selects-image.html`
- `fast/events/javascript-uri-navigation-blocked-in-unload-handler.html`
- `fast/events/popup-blocked-from-iframe-src.html`
- `fast/events/fire-popstate-event.html`
- `fast/events/fire-mousedown-while-pressing-mouse-button.html`
- `fast/events/wheel/wheelevent-basic.html`
- `fast/events/wheel/continuous-platform-wheelevent-in-scrolling-div.html`
- `fast/events/wheel/wheel-in-scrollbar.html`
- `fast/events/wheel/wheelevent-handler-count.html`
- `fast/events/wheel/mouse-wheel-scroll-latching.html`
- `fast/events/wheel/wheelevent-in-vertical-scrollbar-in-rtl.html`
- `fast/events/wheel/wheel-event-dispatch-event.html`
- `fast/events/wheel/wheelevent-in-text-node.html`
- `fast/events/wheel/wheelevent-in-horizontal-scrollbar-in-rtl.html`
- `fast/events/wheel/wheelevent-in-scrolling-div.html`
- `fast/events/wheel/wheelevent-mousewheel-interaction.html`
- `fast/events/wheel/occluding-div-prevents-scroll.html`
- `fast/events/wheel/mouse-wheel-main-frame-scroll.html`
- `fast/events/wheel/wheelevent-constructor.html`
- `fast/events/wheel/wheel-target-detached.html`
- `fast/events/wheel/wheelevent-ctrl.html`
- `fast/events/wheel/wheel-latched-scroll-node-removed.html`
- `fast/events/div-focus.html`
- `fast/events/tab-test-not-visible-imagemap.html`
- `fast/events/key-events-in-editable-flexbox.html`
- `fast/events/window-event-isolated-world.html`
- `fast/events/background-tab-on-synthesized-ctrl-click.html`
- `fast/events/event-listener-detached.html`
- `fast/events/click-count.html`
- `fast/events/onchange-setvalue.html`
- `fast/events/autoscroll-disabled-user-select-none.html`
- `fast/events/event-on-culled-inline-with-pseudo.html`
- `fast/events/keyboardevent-mousedown-crash.html`
- `fast/events/stop-load-in-unload-handler-using-window-stop.html`
- `fast/events/mouseevent-getModifierState.html`
- `fast/events/autoscroll-should-not-stop-on-keypress.html`
- `fast/events/selectstart-by-arrow-keys.html`
- `fast/events/click-svganchor-blur-refocus-window.html`
- `fast/events/no-fake-mousemove.html`
- `fast/events/mousemove-to-resizer-changes-cursor.html`
- `fast/events/select-onchange-crash.html`
- `fast/events/no-blur-on-enter-button.html`
- `fast/events/drag-parent-node.html`
- `fast/events/message-channel-gc-2.html`
- `fast/events/update_hover_after_layout_change_at_begin_frame.html`
- `fast/events/message-port-inactive-document.html`
- `fast/events/middleClickAutoscroll-click.html`
- `fast/events/event-on-culled_inline.html`
- `fast/events/click-anchor-refocus-window.html`
- `fast/events/window-onerror-06.html`
- `fast/events/page-scaled-mouse-click.html`
- `fast/events/submit-reset-nested-bubble.html`
- `fast/events/click-anchor-blur-refocus-window.html`
- `fast/events/drag-and-drop-autoscroll.html`
- `fast/events/nested-window-event.html`
- `fast/events/device-orientation-crash.html`
- `fast/events/page-visibility-iframe-delete-test.html`
- `fast/events/display-none-on-focus-crash.html`
- `fast/events/selectstart-on-selectall.html`
- `fast/events/popup-allowed-from-gesture-only-once-iframes.html`
- `fast/events/tab-focus-anchor-tab-to-links.html`
- `fast/events/drag-outside-window.html`
- `fast/events/drag-file-crash.html`
- `fast/events/message-port-transferables.html`
- `fast/events/popup-forwarded-gesture-blocked.html`
- `fast/events/message-port-deleted-document.html`
- `fast/events/move-event-handler-between-framehosts.html`
- `fast/events/focus-remove-focuesed-node.html`
- `fast/events/keydown-remove-frame.html`
- `fast/events/mouse-moved-remove-frame-crash.html`
- `fast/events/scroll-after-click-on-tab-index.html`
- `fast/events/input-focus-no-duplicate-events.html`
- `fast/events/menu-key-context-menu-position.html`
- `fast/events/drag-and-drop-autoscroll-use-count.html`
- `fast/events/background-tab-on-submit-ctrl-click.html`
- `fast/events/access-key-self-destruct.html`
- `fast/events/hit-test-cache-scrollbar-no-crash.html`
- `fast/events/scale-and-scroll-window.html`
- `fast/events/mouseout-dead-node.html`
- `fast/events/page-visibility-transition-test.html`
- `fast/events/dispatch-event-no-document.html`
- `fast/events/page-visibility-unload.html`
- `fast/events/mousedown-in-subframe-scrollbar.html`
- `fast/events/keyboard-scroll-by-page.html`
- `fast/events/dragging-mouse-moves.html`
- `fast/events/mouseover-mouseout.html`
- `fast/events/message-port-close.html`
- `fast/events/anchor-image-scrolled-x-y.html`
- `fast/events/scrollbar-double-click.html`
- `fast/events/tab-focus-link-with-scroll.html`
- `fast/events/focus-change-crash2.html`
- `fast/events/related-target-focusevent.html`
- `fast/events/resize-events-count.html`
- `fast/events/remove-event-listener.html`
- `fast/events/mousemove-to-scrollbar-changes-cursor.html`
- `fast/events/file-input-hidden-in-ondrop.html`
- `fast/events/attribute-listener-cloned-from-frameless-doc-context-2.html`
- `fast/events/init-event-after-dispatch.html`
- `fast/events/resize-subframe.html`
- `fast/events/attribute-listener-cloned-from-frameless-doc-context.html`
- `fast/events/scroll-event-handler-reused-window.html`
- `fast/events/dispatch-mouse-events-to-window-always.html`
- `fast/events/focus-change-no-layout.html`
- `fast/events/popup-blocking-timers6.html`
- `fast/events/dispatch-synthetic-mouseevent.html`
- `fast/events/keyboardevent-code.html`
- `fast/events/popup-allowed-from-gesture-only-once-two-events.html`
- `fast/events/keypress-insert-tab.html`
- `fast/events/document-elementFromPoint.html`
- `fast/events/clipboard-events-composed.html`
- `fast/events/frame-detached-in-mousedown.html`
- `fast/events/mouse-event-from-touch-source-device-event-sender.html`
- `fast/events/menu-key-context-menu-reveal-focus.html`
- `fast/events/before-unload-forbidden-navigation.html`
- `fast/events/focusingUnloadedFrame.html`
- `fast/events/pointer-events.html`
- `fast/events/custom-event-detail-leak.html`
- `fast/events/shift-click-user-select-none.html`
- `fast/events/check-defocus-event-order-when-triggered-by-tab.html`
- `fast/events/detach-frame-in-mousedown.html`
- `fast/events/onbeforeunload-focused-iframe.html`
- `fast/events/keydown-numpad-keys.html`
- `fast/events/event-function-toString.html`
- `fast/events/drag-link.html`
- `fast/events/middleClickAutoscroll-crash.html`
- `fast/events/update_hover_after_layout_change.html`
- `fast/events/space-scroll-textinput-canceled.html`
- `fast/events/click-after-mousedown-cancel.html`
- `fast/events/before-unload-remove-and-add-subframe.html`
- `fast/events/overflow-scroll-fake-mouse-move.html`
- `fast/events/keydown-keypress-focus-change.html`
- `fast/events/simulated-click-disabled.html`
- `fast/events/selectstart-during-autoscroll.html`
- `fast/events/popup-forwarded-gesture.html`
- `fast/events/context-onmousedown-event.html`
- `fast/events/onchange-range-slider.html`
- `fast/events/overflow-composited-scroll-fake-mouse-move.html`
- `fast/events/window-onerror-01.html`
- `fast/events/moving-text-should-fire-drop-and-dragend-events-2.html`
- `fast/events/event-fire-disconnected-bubbling-custom-event.html`
- `fast/events/window-events-bubble.html`
- `fast/events/inputText-never-fired-on-keydown-cancel.html`
- `fast/events/drag-and-drop-subframe-dataTransfer.html`
- `fast/events/mouseenter-mouseleave.html`
- `fast/events/download-on-alt-click.html`
- `fast/events/onchange-passwordfield.html`
- `fast/events/mouse-cursor-image-set.html`
- `fast/events/page-visibility-prefixed.html`
- `fast/events/window-open-after-alt-enter.html`
- `fast/events/drag-nested-eventSender-on-dragover.html`
- `fast/events/scroll-event-handler-count.html`
- `fast/events/keyevent-iframe-removed-crash.html`
- `fast/events/input-tab-focus-no-duplicate-events.html`
- `fast/events/attempt-select-all-with-wrong-modifier.html`
- `fast/events/mouse-up-preventDefault-dragstate.html`
- `fast/events/clipboard-events-synthetic.html`
- `fast/events/mousemove-after-drag-over-scrollbar.html`
- `fast/events/platform-wheelevent-paging-xy-in-scrolling-page.html`
- `fast/events/before-unload-adopt-within-subframes.html`
- `fast/events/pageshow-pagehide-on-back-uncached.html`
- `fast/events/programmatic-check-no-change-event.html`
- `fast/events/mouse-cursor-change-after-image-load.html`
- `fast/events/keyboardevent-key.html`
- `fast/events/onload-re-entry.html`
- `fast/events/onsubmit-bubbling.html`
- `fast/events/scroll-during-zoom-change.html`
- `fast/events/drop-with-file-paths.html`
- `fast/events/iframe-mousewheel.html`
- `fast/events/js-keyboard-event-creation.html`
- `fast/events/onclick-list-marker.html`
- `fast/events/drag-image-filename.html`
- `fast/events/window-onerror-11.html`
- `fast/events/before-unload-javascript-navigation.html`
- `fast/events/iframe-onmousemove.html`
- `fast/events/remove-target-with-shadow-in-drag.html`
- `fast/events/attribute-listener-extracted-from-frameless-doc-context-2.html`
- `fast/events/composition-event-source-device-event-sender.html`
- `fast/events/window-onerror-12.html`
- `fast/events/show-context-menu-on-mouse-up.html`
- `fast/events/keyboardevent-getModifierState.html`
- `fast/events/tabindex-no-focusable-all-negative.html`
- `fast/events/menu-key-context-menu-document-pinch-zoom.html`
- `fast/events/max-tabindex-focus.html`
- `fast/events/window-onerror-07.html`
- `fast/events/invalid-001.html`
- `fast/events/menu-keydown-on-hidden-element.html`
- `fast/events/event-targets.html`
- `fast/events/autoscroll-overflow-hidden-longhands.html`
- `fast/events/menu-key-context-menu-document.html`
- `fast/events/custom-event.html`
- `fast/events/mouse-cursor-multiframecur.html`
- `fast/events/autoscroll-with-non-scrollable-parent.html`
- `fast/events/simulated-click-coords.html`
- `fast/events/popup-blocked-from-different-frames.html`
- `fast/events/click-checkbox-refocus-window.html`
- `fast/events/onloadFrameCrash.html`
- `fast/events/context-nodrag.html`
- `fast/events/platform-wheelevent-paging-y-in-scrolling-page.html`
- `fast/events/message-port-context-destroyed.html`
- `fast/events/pointer-use-count.html`
- `fast/events/drag-and-drop-autoscroll-inner-frame.html`
- `fast/events/prevent-drag-to-navigate.html`
- `fast/events/focusinout.html`
- `fast/events/autoscroll-upwards-propagation.html`
- `fast/events/event-hit-testing-fallback-to-iframe.html`
- `fast/events/drag-on-mouse-move-cancelled.html`
- `fast/events/middleClickAutoscroll-nested-divs.html`
- `fast/events/gc-freeze-with-attribute-listeners.html`
- `fast/events/window-onerror-common-handler.html`
- `fast/events/frame-click-focus.html`
- `fast/events/event-trace.html`
- `fast/events/mousemove.html`
- `fast/events/popup-blocked-from-fake-button-click.html`
- `fast/events/onerror-img-after-gc.html`
- `fast/events/media-element-focus-tab.html`
- `fast/events/onload-after-document-close-no-subresource.html`
- `fast/events/event-listener-html-non-html-confusion.html`
- `fast/events/no-hover-when-mouse-drag.html`
- `fast/events/frame-click-clear-focus.html`
- `fast/events/content-changed-during-drop.html`
- `fast/events/input-image-scrolled-x-y.html`
- `fast/events/resize-events.html`
- `fast/events/window-errorevent-02.html`
- `fast/events/ime-composition-events-001.html`
- `fast/events/autoscroll-upwards-propagation-no-scroll-iframe.html`
- `fast/events/mouse-focus-imagemap.html`
- `fast/events/menu-key-no-mouse-down.html`
- `fast/events/drag-and-drop-dataTransfer-types-nocrash.html`
- `fast/events/remove-child-onscroll.html`
- `fast/events/platform-wheelevent-paging-x-in-non-scrolling-page.html`
- `fast/events/no-window-load.html`
- `fast/events/drag-dataTransferItemList-file-handling.html`
- `fast/events/popup-blocking-timers3.html`
- `fast/events/onsearch-enter.html`
- `fast/events/drag-svg-image-crash.html`
- `fast/events/middleClickAutoscroll-drag.html`
- `fast/events/selectstart-by-arrow-keys-prevent-default.html`
- `fast/events/contextmenu-prevent-use-counter.html`
- `fast/events/resize-display-none-iframe.html`
- `fast/events/no-blur-on-page-leave.html`
- `fast/events/set-attribute-listener-window-onerror-crash.html`
- `fast/events/keydown-keypress-preventDefault.html`
- `fast/events/domactivate-sets-underlying-click-event-as-handled.html`
- `fast/events/event-listener-map-rehash-crash.html`
- `fast/events/click-svganchor-refocus-window.html`
- `fast/events/focus-event-source-device-from-touch.html`
- `fast/events/shift-drag-selection-on-link-triggers-drag-n-drop.html`
- `fast/events/mouse-relative-position.html`
- `fast/events/tab-focus-anchor.html`
- `fast/events/only-valid-drop-targets-receive-file-drop.html`
- `fast/events/autoscroll-upwards-propagation-overflow-hidden-iframe-body.html`
- `fast/events/tab-focus-link-in-canvas.html`
- `fast/events/stopPropagation-submit.html`
- `fast/events/invalid-005.html`
- `fast/events/events-in-isolated-world.html`
- `fast/events/update-mouse-cursor-after-layout-change.html`
- `fast/events/crash-on-querying-event-path.html`
- `fast/events/label-focus.html`
- `fast/events/mouse-click-events.html`
- `fast/events/popup-allowed-from-gesture-initiated-form-submit.html`
- `fast/events/selectstart-by-drag.html`
- `fast/events/mousedown_in_scrollbar.html`
- `fast/events/main-world-does-not-override-keystate.html`
- `fast/events/drag-and-drop-set-drag-data-arguments.html`
- `fast/events/dont-loose-last-event.html`
- `fast/events/middleClickAutoscroll-event-fired.html`
- `fast/events/onunload-clears-onbeforeunload.html`
- `fast/events/remove-text-node-in-mouseup.html`
- `fast/events/mouse-event-buttons-attribute.html`
- `fast/events/init-event-null-view.html`
- `fast/events/onload-webkit-before-webcore.html`
- `fast/events/popup-blocking-timers2.html`
- `fast/events/message-port-gc-closed.html`
- `fast/events/custom-event-uninitialized.html`
- `fast/events/media-focus-in-standalone-media-document.html`
- `fast/events/fire-scroll-event.html`
- `fast/events/onchange-text-form-field.html`
- `fast/events/remove-first-event-listener-while-firing.html`
- `fast/events/middleClickAutoscroll-panIcon.html`
- `fast/events/invalid-003.html`
- `fast/events/tab-focus-hidden.html`
- `fast/events/bogus-event-listener-invalidation.html`
- `fast/events/arrow-keys-on-body.html`
- `fast/events/popup-blocked-from-fake-user-gesture.html`
- `fast/events/drag-nested-eventSender-use.html`
- `fast/events/shift-drag-selection-on-image-triggers-drag-n-drop.html`
- `fast/events/message-event-source-getter-remove-child.html`
- `fast/events/event-trusted.html`
- `fast/events/pointer-event-listener-count.html`
- `fast/events/blur-focus-window-should-blur-focus-element.html`
- `fast/events/remove-shadow-host-crash.html`
- `fast/events/mousemove-from-iframe-to-top-element.html`
- `fast/events/selectionchange-user-initiated.html`
- `fast/events/keypress-removed-node.html`
- `fast/events/simulated-click-by-alt-enter.html`
- `fast/events/popup-when-select-change.html`
- `fast/events/onunload-postmessage.html`
- `fast/events/click-with-large-negative-text-indent.html`
- `fast/events/simulated-click-on-anchor-with-target-blank.html`
- `fast/events/autoscroll-in-textfield.html`
- `fast/events/event-attribute.html`
- `fast/events/popup-blocked-from-iframe-script.html`
- `fast/events/window-load-capture.html`
- `fast/events/middleClickAutoscroll-use-count.html`
- `fast/events/event-should-be-dispatched-for-correct-frame.html`
- `fast/events/drag-dataTransferItemList.html`
- `fast/events/message-port.html`
- `fast/events/clipboard-clearData.html`
- `fast/events/resize-raf-timing.html`
- `fast/events/popup-blocking-timers5.html`
- `fast/events/before-unload-crash.html`
- `fast/events/onload-fires-twice.html`
- `fast/events/drag-on-removed-slider-does-not-crash.html`
- `fast/events/middleClickAutoscroll-nested-divs-forbidden.html`
- `fast/events/capture-on-target.html`
- `fast/events/click-focus-anchor.html`
- `fast/events/keyboardevent-location-constants.html`
- `fast/events/offsetX-offsetY.html`
- `fast/events/onload-after-document-close-with-subresource.html`
- `fast/events/message-port-clone.html`
- `fast/events/drag-downloadURL.html`
- `fast/events/mouse-events-within-no-element.html`
- `fast/events/message-channel-gc-3.html`
- `fast/events/button-mouse-active.html`
- `fast/events/select-onchange-mouse-released-outside.html`
- `fast/events/page-visibility-bubble.html`
- `fast/events/isolated-worlds-override-keystate.html`
- `fast/events/drag-remove-iframe-crash.html`
- `fast/events/page-visibility-iframe-move-test.html`
- `fast/events/window-events-bubble2.html`
- `fast/events/platform-wheelevent-paging-x-in-scrolling-div.html`
- `fast/events/message-port-deleted-frame.html`
- `fast/events/window-onerror-05.html`
- `fast/events/tabindex-focus-blur-all.html`
- `fast/events/background-tab-on-ctrl-click.html`
- `fast/events/change-frame-focus.html`
- `fast/events/event-fire-disconnected-bubbling-click.html`
- `fast/events/invalid-002.html`
- `fast/events/event-fire-order.html`
- `fast/events/window-events-capture.html`
- `fast/events/scale-and-scroll-body.html`
- `fast/events/init-events.html`
- `fast/events/page-visibility-null-view.html`
- `fast/events/drag-customData.html`
- `fast/events/keydown-numlock-standard-location.html`
- `fast/events/invalid-004.html`
- `fast/events/autoscroll-upwards-propagation-overflow-hidden-body.html`
- `fast/events/mouse-layerXY-scrolled.html`
- `fast/events/init-message-event.html`
- `fast/events/moving-text-should-fire-drop-and-dragend-events.html`
- `fast/events/hit-test-cache.html`
- `fast/events/popup-blocking-timers4.html`
- `fast/events/bogus-dropEffect-effectAllowed.html`
- `fast/events/before-unload-in-subframe.html`
- `fast/events/move-element-with-wheel-and-touch-event-listeners.html`
- `fast/events/keydown-leftright-keys.html`
- `fast/events/remove-target-in-mouseup-deep.html`
- `fast/events/shift-drag-selection-no-drag-n-drop.html`
- `fast/events/window-onerror-02.html`
- `fast/events/init-message-event-isolated-world.html`
- `fast/events/remove-target-in-mouseup.html`
- `fast/events/fire-scroll-event-element.html`
- `fast/events/click-over-descendant-elements.html`
- `fast/events/onchange-click-hang.html`
- `fast/events/window-onerror-sandbox-01.html`
- `fast/events/selectstart-by-drag-stylus.html`
- `fast/events/drop-generate-user-gesture.html`
- `fast/events/frame-scroll-fake-mouse-move.html`
- `fast/events/right-click-focus.html`
- `fast/events/click-checkbox-blur-refocus-window.html`
- `fast/events/focus-change-crash.html`
- `fast/events/platform-wheelevent-paging-x-in-scrolling-page.html`
- `fast/events/selection-autoscroll-borderbelt.html`
- `fast/events/drag-in-frames.html`
- `fast/events/drag-and-drop-autoscroll-frameset.html`
- `fast/events/layout_change_after_update_hover.html`
- `fast/events/mouse-cursor-no-mousemove.html`
- `fast/events/scroll-into-view-does-not-set-initial-focus-navigation-starting-point.html`
- `fast/events/mouse-double-triple-click-should-not-select-next-node-for-user-select-none.html`
- `fast/events/dispatch-event-being-dispatched.html`
- `fast/events/mouseup-from-button2.html`
- `fast/events/message-channel-listener-circular-ownership.html`
- `fast/events/stop-immediate-propagation.html`
- `fast/events/background-tab-on-submit-synthesized-ctrl-click.html`
- `fast/events/event-listener-sharing.html`
- `fast/events/image-adoption-events.html`
- `fast/events/multiline-link-arrow-navigation.html`
- `fast/events/selectionchange-iframe.html`
- `fast/events/stop-load-in-unload-handler-using-document-write.html`
- `fast/events/autoscroll-selection-update-only-on-scroll.html`
- `fast/events/event-view-toString.html`
- `fast/events/scroll-event-raf-timing.html`
- `fast/events/mouseup-outside-button.html`
- `fast/events/scroll-event-phase.html`
- `fast/events/mouse-event-source-device-event-sender.html`
- `fast/events/popup-blocked-from-untrusted-click-event-on-anchor.html`
- `fast/events/popup-allowed-from-gesture-initiated-event.html`
- `fast/events/window-onerror-04.html`
- `fast/events/click-focus-svganchor-has-ring.html`
- `fast/events/window-onerror-isolatedworld-01.html`
- `fast/events/dispatch-to-function-with-handle-event.html`
- `fast/events/message-event-max-ports.html`
- `fast/events/middleClickAutoscroll-drag-scrollable-iframe-div.html`
- `fast/events/frame-tab-focus.html`
- `fast/events/event-sender-mouse-moved.html`
- `fast/events/message-port-gc-closed-cloned.html`
- `fast/events/defaultprevented.html`
- `fast/events/scale-and-scroll-iframe-body.html`
- `fast/events/selectstart-by-single-click-with-shift.html`
- `fast/events/selectstart-prevent-selection-on-right-click.html`
- `fast/events/before-unload-with-subframes.html`
- `fast/events/input-element-display-none-in-dragleave-crash.html`
- `fast/events/scale-and-scroll-div.html`
- `fast/events/space-scroll-event.html`
- `fast/events/tabindex-no-focusable.html`
- `fast/events/drag_and_drop_into_removed_on_focus.html`
- `fast/events/keyboardevent-repeat.html`
- `fast/events/sequential-focus-navigation-starting-point.html`
- `fast/events/onchange-searchfield.html`
- `fast/events/mouseclick-target-and-positioning.html`
- `fast/events/controlclick-no-onclick.html`
- `fast/events/create-document-crash-on-attach-event.html`
- `fast/events/clear-edit-drag-state.html`
- `fast/events/drag-and-drop-thresholds.html`
- `fast/events/message-port-constructor-for-deleted-document.html`
- `fast/events/dragevent-constructor.html`
- `fast/events/onunload-not-on-body.html`
- `fast/events/event-listener-on-attribute-inside-shadow-dom.html`
- `fast/events/before-unload-in-multiple-subframes.html`
- `fast/events/ondrop-text-html.html`
- `fast/events/focus-click-on-non-mouse-focusable-element.html`
- `fast/events/setDragImage-type-checking.html`
- `fast/events/initkeyboardevent-crash.html`
- `fast/events/attribute-listener-extracted-from-frameless-doc-context.html`
- `fast/events/middleClickAutoscroll-in-iframe.html`
- `fast/events/window-onerror-08.html`
- `fast/events/event-on-xhr-document.html`
- `fast/events/onload-body-replace.html`
- `fast/events/popup-allowed-from-gesture-only-once.html`
- `fast/events/dispatch-to-handle-event.html`
- `fast/events/xsl-onload.xhtml`
- `fast/events/zoom-dblclick.html`
- `fast/events/onchange-textfield.html`
- `fast/events/popup-blocked-from-mousemove.html`
- `fast/events/cross-world-event-dispatch.html`
- `fast/events/onload-single-line-comment.html`
- `fast/events/page-scaled-mouse-click-iframe.html`
- `fast/events/autoscroll-nonscrollable-iframe-in-scrollable-div.html`
- `fast/events/middleClickAutoscroll-modal-scrollable-iframe-div.html`
- `fast/events/mouseup-outside-document.html`
- `fast/events/message-port-multi.html`
- `fast/events/message-channel-gc-4.html`
- `fast/events/clientXY-in-zoom-and-scroll.html`
- `fast/events/selectstart-by-double-triple-clicks.html`
- `fast/events/related-target.html`
- `fast/events/context-menu-key-shift-f10-modifiers.html`
- `fast/events/page-visibility-iframe-propagation-test.html`
- `fast/events/relative-offset-of-simulated-click.html`
- `fast/events/scale-and-scroll-iframe-window.html`
- `fast/events/mouse-cursor.html`
- `fast/events/node-event-anchor-lock.html`
- `fast/events/focus-event-source-device-from-mouse.html`
- `fast/events/select-element.html`
- `fast/events/event-fired-after-removal.html`
- `fast/events/mouse-events-on-textarea-resize.html`
- `fast/events/dispatch-synthetic-keyboardevent-no-action.html`
- `fast/events/event-isolated-world-clone.html`
- `fast/events/scroll-to-anchor-in-overflow-hidden.html`
- `fast/events/update-hover-when-mouse-press.html`
- `fast/events/mouse-cursor-image-set-svg.html`
- `fast/events/drag-display-none-element.html`
- `fast/events/dispatchEvent-crash.html`
- `fast/events/special-key-events-in-input-text.html`
- `fast/events/form-onchange.html`
- `fast/events/event-properties-gc.html`
- `fast/events/setDragImage-with-detached-node.html`
- `fast/events/message-channel-gc.html`
- `fast/events/contextmenu-follows-focus.html`
- `fast/events/message-port-start-and-close-same-microtask.html`
- `fast/events/selectstart-prevent-selectall.html`
- `fast/events/init-event-exceptions.html`
- `fast/events/event-input-contentEditable.html`
- `fast/events/mouseenter-mouseleave-chained-listeners.html`
- `fast/events/tabindex-removal-from-focused-element.html`
- `fast/events/onerror-no-constructor.html`
- `fast/events/drag-dragend-detaches.html`
- `fast/events/window-onerror-10.html`
- `fast/events/ondragenter.html`
- `fast/events/key-events-in-editable-gridbox.html`
- `fast/events/event-listener-list-mutation.html`
- `fast/events/before-unload-reloads.html`
- `fast/events/event-on-created-document.html`
- `fast/events/mouseover-button.html`
- `fast/events/mouseenter-mouseleave-crash.html`
- `fast/events/uievent-with-inputdevice.html`
- `fast/events/mousedown-inside-dragstart-should-not-cause-crash.html`
- `fast/events/alert-in-beforeunload-document-write.html`
- `fast/events/autoscroll-keeps-selection.html`
- `fast/events/init-custom-event-isolated-world.html`
- `fast/events/drag-to-navigate.html`
- `fast/events/before-unload-returnValue.html`
- `fast/events/popup-blocked-from-window-open.html`
- `fast/events/stopPropagation-checkbox.html`
- `fast/events/before-unload-return-value-from-listener.html`
- `fast/events/event-attributes-after-exception.html`
- `fast/events/message-port-no-wrapper.html`
- `fast/events/mouse-cursor-style-change-iframe.html`
- `fast/events/onchange-select-popup.html`
- `fast/events/focus-event-source-device-from-keyboard.html`
- `fast/events/tab-crash-with-image-map.html`
- `fast/events/tab-is-focusable-assert.html`
- `fast/events/keydown-1.html`
- `fast/events/middleClickAutoscroll-click-hyperlink.html`
- `fast/events/popup-blocking-timers1.html`
- `fast/events/context-menu-key-shift-f10-prevent-default.html`
- `fast/events/popup-blocked-from-fake-focus.html`
- `fast/events/click-focus-anchor-no-ring.html`
- `fast/events/drop-handler-should-not-stop-navigate.html`
- `fast/events/onerror-bubbling.html`
- `fast/events/keydown-function-keys.html`
- `fast/events/focus-iframe-crash.html`
- `fast/events/window-errorevent-01.html`
- `fast/events/click-focus-svganchor-no-ring.html`
- `fast/events/drag-text-with-clear.html`
- `fast/events/check-defocus-event-order-when-triggered-by-mouse-click.html`
- `fast/events/platform-wheelevent-paging-y-in-scrolling-div.html`
- `fast/events/click-range-slider.html`
- `fast/events/mouseout-on-window.html`
- `fast/events/mouse-relative-position-zoomed.html`
- `fast/events/drag-leak-document.html`
- `fast/events/platform-wheelevent-paging-xy-in-scrolling-div.html`
- `fast/events/remove-target-in-mouseup-insertback.html`
- `fast/events/autoscroll.html`
- `fast/events/before-unload-remove-itself.html`
- `fast/events/window-onerror-isolatedworld-02.html`
- `fast/events/anchor-empty-focus.html`
- `fast/events/mouse-click-events-pseudo-element.html`
- `fast/events/recorded-keydown-event.html`
- `fast/events/menu-key-context-menu.html`
- `fast/events/popup-blocked-from-wrong-event.html`
- `fast/events/frame-programmatic-focus.html`
- `fast/events/before-unload-return-bad-value.html`
- `fast/events/popup-blocking-click-in-iframe.html`
- `fast/events/onload-name-collision.html`
- `fast/events/set-event-to-null.html`
- `fast/events/flags-unset-on-init-event.html`
- `fast/events/mouseenter-mouseleave-inline-attributes.html`
- `fast/events/onunload.html`
- `fast/events/drag-and-drop-autoscroll-mainframe.html`
- `fast/events/platform-wheelevent-paging-x-in-non-scrolling-div.html`
- `fast/events/event-sender-mouseleave.html`
- `fast/events/clear-drag-state.html`
- `fast/events/popup-allowed-from-pointerup-exactly-once.html`
- `fast/events/message-channel-empty-arraybuffer.html`
- `fast/events/popup-blocked-to-post-blank.html`
- `fast/events/arrow-navigation.html`
- `fast/events/hit-test-clip-path-reference.html`
- `fast/events/imagemap-norender-crash.html`
- `fast/events/drag-and-drop-event-properties.html`
- `fast/events/click-focus-anchor-has-no-ring.html`
- `fast/events/onunload-window-property.html`
- `fast/events/pageshow-pagehide.html`
- `fast/events/standalone-image-drag-to-editable.html`
- `fast/events/mouseenter-mouseleave-capture.html`
- `fast/events/autoscroll-disabled-in-fix.html`
- `fast/events/mouse-cursor-change.html`
- `fast/events/popup-blocked-from-history-reload.html`
- `fast/events/updateLayoutForHitTest.html`
- `fast/events/key-events-in-input-button.html`
- `fast/events/key-events-in-input-text.html`
- `fast/events/contextmenu-scrolled-page-with-frame.html`
- `fast/events/mouse-down-on-pseudo-element-remove-crash.html`
- `fast/events/event-isolated-world.html`
- `fast/events/autoscroll-in-textarea.html`
- `fast/events/xhr-onclick-crash.html`
- `fast/events/focus-change-assertion.html`
- `fast/events/autoscroll-in-overflow-hidden-html.html`
- `fast/events/blur-remove-parent-crash.html`
- `fast/events/autoscroll-select-crash.html`
- `fast/events/keyboard-scroll-use-count.html`
- `fast/events/keyboard-event-source-device-event-sender.html`
- `fast/events/new-tab-on-middle-click.html`
- `fast/events/scroll-div-with-prevent-default-in-subframe.html`
- `fast/events/attribute-listener-cloned-from-frameless-doc.xhtml`
- `fast/events/window-onerror-09.html`
- `fast/events/open-window-from-another-frame.html`
- `fast/events/clipboard-dataTransferItemList-remove.html`
- `fast/events/clipboard-dataTransferItemList.html`
- `fast/events/remove-target-in-mouseup-twice.html`
- `fast/events/platform-wheelevent-paging-y-in-non-scrolling-div.html`
- `fast/events/mouseout-dead-subframe.html`
- `fast/events/hit-test-cache-iframes.html`
- `fast/events/add-event-without-document.html`
- `fast/events/event-creation.html`
- `fast/events/iframe-object-onload.html`
- `fast/events/platform-wheelevent-paging-y-in-non-scrolling-page.html`
- `fast/events/download-on-synthesized-alt-click.html`
- `fast/events/tab-imagemap.html`
- `fast/events/keypress-focus-change.html`
- `fast/events/caller-access-from-event-listener.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/synthetic-events-cancelable.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/generic-events-stay-cancelable.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-body.html`
- `external/wpt/dom/events/Event-dispatch-handlers-changed.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-to-window.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=subframe-inline-end-block-end-behavior-auto`
- `external/wpt/dom/events/scrolling/scroll-cross-origin-iframes.html`
- `external/wpt/dom/events/scrolling/scroll-events-fired-once-per-frame-across-display-none.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollBy-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollBy-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollTop-auto`
- `external/wpt/dom/events/scrolling/wheel-event-composed.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=root-inline-end-block-end-behavior-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=subframe-inline-start-block-start-behavior-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-sequence-of-scrolls.tentative.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-layout-clamping.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-once-for-interrupted-smooth-scroll.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-instant-scroll-in-microtask.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollTo-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-handler-content-attributes.html`
- `external/wpt/dom/events/scrolling/scrollIntoView-in-onscroll-to-sticky.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fires-to-iframe-window.html`
- `external/wpt/dom/events/scrolling/scroll-event-not-fired-on-ancestor-style-change.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-to-element-with-overscroll-behavior.html`
- `external/wpt/dom/events/scrolling/scrollend-event-not-fired-on-no-scroll.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollLeft-auto`
- `external/wpt/dom/events/scrolling/visibility-hidden-scrolls.html`
- `external/wpt/dom/events/scrolling/scrollend-fires-to-text-input.html`
- `external/wpt/dom/events/scrolling/iframe-chains.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-mandatory-snap-point-after-load.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollBy-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollTo-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-for-user-scroll.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fires-for-repeat-key-ending-after-scroll-container-end-is-reached.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=nested-scrollIntoView`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollTop-smooth`
- `external/wpt/dom/events/scrolling/input-text-scroll-event-when-using-arrow-keys.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollTop-smooth`
- `external/wpt/dom/events/scrolling/scrollend-with-snap-on-fractional-offset.html`
- `external/wpt/dom/events/scrolling/scrollend-event-not-fired-after-removing-scroller.tentative.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-snap.html`
- `external/wpt/dom/events/scrolling/scroll-event-fired-to-iframe.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollTo-auto`
- `external/wpt/dom/events/scrolling/scroll-event-fired-to-element.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-to-document.html`
- `external/wpt/dom/events/scrolling/save-iframe-scroll-offset-when-display-none.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=root-inline-start-block-start-behavior-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollBy-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollTop-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollLeft-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollLeft-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollLeft-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollTo-auto`
- `external/wpt/dom/events/EventListener-handleEvent-not-callable-after-caught-exception.html`
- `external/wpt/dom/events/event-src-element-nullable.html`
- `external/wpt/dom/events/event-global.html`
- `external/wpt/dom/events/Event-dispatch-on-disabled-elements.html`
- `external/wpt/dom/events/Event-dispatch-throwing.html`
- `external/wpt/dom/events/AddEventListenerOptions-once.any.html`
- `external/wpt/dom/events/event-global-event-targets.html`
- `external/wpt/dom/events/handler-count.html?document`
- `external/wpt/dom/events/event-global-set-before-handleEvent-lookup.window.html`
- `external/wpt/dom/events/handler-count.html?element`
- `external/wpt/dom/events/window-composed-path.html`
- `external/wpt/dom/events/Event-dispatch-target-removed.html`
- `external/wpt/dom/events/Event-isTrusted.any.worker.html`
- `external/wpt/dom/events/Event-dispatch-propagation-stopped-non-node.html`
- `external/wpt/dom/events/window-event-restored-after-throwing-onerror.html`
- `external/wpt/dom/events/event-handler-attribute-replace-preserves-passive.html`
- `external/wpt/dom/events/Event-init-while-dispatching.html`
- `external/wpt/dom/events/Event-constructors.any.worker.html`
- `external/wpt/dom/events/keypress-dispatch-crash.html`
- `external/wpt/dom/events/event-disabled-dynamic.html`
- `external/wpt/dom/events/click-on-absolute-pseudo.html`
- `external/wpt/dom/events/preventDefault-during-activation-behavior.html`
- `external/wpt/dom/events/webkit-animation-iteration-event.html`
- `external/wpt/dom/events/Event-cancelBubble.html`
- `external/wpt/dom/events/Event-dispatch-target-moved.html`
- `external/wpt/dom/events/Event-dispatch-detached-input-and-change.html`
- `external/wpt/dom/events/event-global-replaceable.html`
- `external/wpt/dom/events/Event-timestamp-cross-realm-getter.html`
- `external/wpt/dom/events/EventTarget-addEventListener.any.worker.html`
- `external/wpt/dom/events/Event-constructors.any.html`
- `external/wpt/dom/events/handler-count.html?window`
- `external/wpt/dom/events/Event-defaultPrevented.html`
- `external/wpt/dom/events/pointer-event-document-move.html`
- `external/wpt/dom/events/EventTarget-add-remove-listener.any.worker.html`
- `external/wpt/dom/events/Event-dispatch-detached-click.html`
- `external/wpt/dom/events/Event-propagation.html`
- `external/wpt/dom/events/Event-subclasses-constructors.html`
- `external/wpt/dom/events/Event-dispatch-click.tentative.html`
- `external/wpt/dom/events/event-listener-not-fully-active-target.html`
- `external/wpt/dom/events/legacy-pre-activation-behavior.window.html`
- `external/wpt/dom/events/Event-dispatch-redispatch.html`
- `external/wpt/dom/events/mouse-event-retarget.html`
- `external/wpt/dom/events/Event-dispatch-multiple-stopPropagation.html`
- `external/wpt/dom/events/element-click.html`
- `external/wpt/dom/events/Event-dispatch-bubbles-false.html`
- `external/wpt/dom/events/AddEventListenerOptions-passive.any.html`
- `external/wpt/dom/events/Event-dispatch-throwing-multiple-globals.html`
- `external/wpt/dom/events/Event-defaultPrevented-after-dispatch.html`
- `external/wpt/dom/events/Event-timestamp-high-resolution.html`
- `external/wpt/dom/events/Event-timestamp-high-resolution.https.html`
- `external/wpt/dom/events/passive-by-default.html`
- `external/wpt/dom/events/Event-stopImmediatePropagation.html`
- `external/wpt/dom/events/Event-type.html`
- `external/wpt/dom/events/Event-isTrusted.any.html`
- `external/wpt/dom/events/Event-constants.html`
- `external/wpt/dom/events/Event-dispatch-click.html`
- `external/wpt/dom/events/Event-type-empty.html`
- `external/wpt/dom/events/Event-dispatch-propagation-stopped.html`
- `external/wpt/dom/events/CustomEvent.html`
- `external/wpt/dom/events/EventListener-handleEvent.html`
- `external/wpt/dom/events/EventTarget-dispatchEvent.html`
- `external/wpt/dom/events/KeyEvent-initKeyEvent.html`
- `external/wpt/dom/events/EventTarget-window-constructor.html`
- `external/wpt/dom/events/EventTarget-constructible.any.html`
- `external/wpt/dom/events/event-listener-not-fully-active-callback.html`
- `external/wpt/dom/events/Event-returnValue.html`
- `external/wpt/dom/events/EventTarget-removeEventListener.any.worker.html`
- `external/wpt/dom/events/event-global.worker.html`
- `external/wpt/dom/events/EventTarget-this-of-listener.html`
- `external/wpt/dom/events/Event-timestamp-safe-resolution.html`
- `external/wpt/dom/events/EventTarget-dispatchEvent-returnvalue.html`
- `external/wpt/dom/events/event-global-is-still-set-when-reporting-exception-onerror.html`
- `external/wpt/dom/events/webkit-transition-end-event.html`
- `external/wpt/dom/events/focus-event-document-move.html`
- `external/wpt/dom/events/Event-dispatch-order.html`
- `external/wpt/dom/events/Event-initEvent.html`
- `external/wpt/dom/events/event-listener-not-fully-active-adopted-node.html`
- `external/wpt/dom/events/AddEventListenerOptions-once.any.worker.html`
- `external/wpt/dom/events/relatedTarget.window.html`
- `external/wpt/dom/events/passive-by-default-non-node.html`
- `external/wpt/dom/events/EventTarget-add-listener-platform-object.html`
- `external/wpt/dom/events/no-focus-events-at-clicking-editable-content-in-link.html`
- `external/wpt/dom/events/Event-dispatch-bubbles-true.html`
- `external/wpt/dom/events/EventTarget-removeEventListener.any.html`
- `external/wpt/dom/events/Event-dispatch-bubble-canceled.html`
- `external/wpt/dom/events/AddEventListenerOptions-signal.any.html`
- `external/wpt/dom/events/AddEventListenerOptions-passive.any.worker.html`
- `external/wpt/dom/events/Event-dispatch-multiple-cancelBubble.html`
- `external/wpt/dom/events/Event-dispatch-reenter.html`
- `external/wpt/dom/events/EventTarget-constructible.any.worker.html`
- `external/wpt/dom/events/Event-dispatch-other-document.html`
- `external/wpt/dom/events/EventTarget-addEventListener.any.html`
- `external/wpt/dom/events/event-global-extra.window.html`
- `external/wpt/dom/events/label-default-action.html`
- `external/wpt/dom/events/Body-FrameSet-Event-Handlers.html`
- `external/wpt/dom/events/EventListener-handleEvent-cross-realm.html`
- `external/wpt/dom/events/Event-dispatch-listener-order.window.html`
- `external/wpt/dom/events/EventListenerOptions-capture.html`
- `external/wpt/dom/events/webkit-animation-start-event.html`
- `external/wpt/dom/events/event-global-is-still-set-when-coercing-beforeunload-result.html`
- `external/wpt/dom/events/shadow-relatedTarget.html`
- `external/wpt/dom/events/Event-dispatch-omitted-capture.html`
- `external/wpt/dom/events/event-listener-not-fully-active-navigated.html`
- `external/wpt/dom/events/AddEventListenerOptions-signal.any.worker.html`
- `external/wpt/dom/events/remove-all-listeners.html`
- `external/wpt/dom/events/Event-dispatch-order-at-target.html`
- `external/wpt/dom/events/webkit-animation-end-event.html`
- `external/wpt/dom/events/EventListener-addEventListener.sub.window.html`
- `external/wpt/dom/events/EventTarget-add-remove-listener.any.html`
- `external/wpt/dom/events/Event-dispatch-single-activation-behavior.html`
- `external/wpt/dom/events/EventListener-invoke-legacy.html`
- `external/wpt/dom/events/replace-event-listener-null-browsing-context-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/has-pseudoclass-only-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/nth-child-of-attribute-crash.html`
- `external/wpt/css/selectors/invalidation/nth-of-namespace-class-invalidation-crash.html`
- `external/wpt/css/selectors/invalidation/attribute-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/negated-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/sheet-attribute-selector.html`
- `external/wpt/css/selectors/invalidation/input-in-range-with-disabled.html`
- `external/wpt/css/selectors/invalidation/part-pseudo.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/has-custom-state-crash.html`
- `external/wpt/css/selectors/invalidation/not-001.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/enabled-disabled.html`
- `external/wpt/css/selectors/invalidation/has-in-adjacent-position.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-subject-position.html`
- `external/wpt/css/selectors/invalidation/has-maybe-featureless.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-has.html`
- `external/wpt/css/selectors/invalidation/negated-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child-sibling-remove.html`
- `external/wpt/css/selectors/invalidation/has-in-ancestor-position.html`
- `external/wpt/css/selectors/invalidation/user-action-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/media-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-headingoffset.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-sibling-insertion-removal.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-sibling.html`
- `external/wpt/css/selectors/invalidation/quirks-mode-stylesheet-dynamic-add-001.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/any-link-attribute-removal.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/is.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-003-crash.html`
- `external/wpt/css/selectors/invalidation/has-side-effect.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/has-unstyled.html`
- `external/wpt/css/selectors/invalidation/first-child-last-child.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/has-pseudoclass-only.html`
- `external/wpt/css/selectors/invalidation/dir-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr-largedom.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/defined-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-document-element.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-001.html`
- `external/wpt/css/selectors/invalidation/typed-child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/input-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-002.html`
- `external/wpt/css/selectors/invalidation/class-id-attr.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-after-removing-non-first-element.html`
- `external/wpt/css/selectors/invalidation/negated-has-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/placeholder-shown.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree-002.html`
- `external/wpt/css/selectors/invalidation/modal-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/attribute.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has-display-none.html`
- `external/wpt/css/selectors/invalidation/attribute-or-elemental-selectors-in-has.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/input-in-range-disabled-crash.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-003.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-is.html`
- `external/wpt/css/selectors/invalidation/nth-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/host-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-is.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-first-in-sibling-chain.html`
- `external/wpt/css/selectors/invalidation/has-in-sibling-position.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/has-append-first-node.html`
- `external/wpt/css/selectors/invalidation/has-in-is-non-subject-compound.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo-and-never-matching.html`
- `external/wpt/css/selectors/invalidation/has-shared-argument-multiple-rules.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/not-002.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/part-dir.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/has-with-is-child-combinator.html`
- `external/wpt/css/selectors/invalidation/has-with-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/has-css-nesting-shared.html`
- `external/wpt/css/selectors/invalidation/state-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-child-changes.html`
- `external/wpt/css/selectors/invalidation/subject-has-invalidation-with-display-none-anchor-element.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-002-crash.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class.html`
- `external/wpt/css/selectors/invalidation/input-in-range-in-has-with-readonly.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute-xml.xhtml`
- `external/wpt/css/selectors/invalidation/input-children-changed.html`
- `external/wpt/css/selectors/invalidation/has-with-not.html`
- `external/wpt/css/selectors/invalidation/fullscreen-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-checked.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-004.html`
- `external/wpt/css/selectors/invalidation/selectorText-dynamic-001.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-001-crash.html`
- `external/wpt/css/selectors/invalidation/part-lang.html`
- `external/wpt/css/selectors/invalidation/open-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/target-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-multiple-document-elements.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element.html`
- `external/wpt/css/selectors/invalidation/negated-first-of-type-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-complex.html`
- `external/wpt/css/selectors/invalidation/option-disabled-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/has-in-parent-position.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-xhtml.xhtml`
- `external/wpt/css/selectors/invalidation/negated-last-of-type-invalidation.html`
- `external/wpt/css/selectors/invalidation/hover-active-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element-subject-child-mutation.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-slot-reassignment.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/where.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-hover.html`
- `external/wpt/css/selectors/invalidation/has-sibling-propagation.html`
- `external/wpt/css/selectors/invalidation/negated-nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-has.html`
- `external/wpt/css/selectors/invalidation/location-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-002.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree.html`
- `external/wpt/css/selectors/invalidation/media-loading-pseudo-classes-in-has.sub.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/has-non-identifying-compound-insertion.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class.html`
- `external/wpt/css/selectors/invalidation/sibling.html`
- `external/wpt/css/selectors/invalidation/child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/user-valid-user-invalid.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-for-wiping-an-element.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-001.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/id-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/defined.html`
- `external/wpt/css/selectors/invalidation/host-context-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/focus-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-complexity.html`
- `external/wpt/css/selectors/invalidation/any-link-pseudo.html`
- `external/wpt/html/semantics/forms/the-button-element/button-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-button-element/controls-inside-link-activation.tentative.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-button-element/button-type-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/semantics/forms/the-button-element/button-activate-keyup-prevented.html`
- `external/wpt/html/semantics/forms/the-button-element/button-willvalidate-readonly-attribute.html`
- `external/wpt/html/semantics/forms/the-button-element/button-form-refers-to-elements-with-duplicate-ids-crash.html`
- `external/wpt/html/semantics/forms/the-button-element/button-labels.html`
- `external/wpt/html/semantics/forms/the-button-element/button-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-menu-historical.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-resets-with-commandfor.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-children.html`
- `external/wpt/html/semantics/forms/the-button-element/button-activate.html`
- `external/wpt/html/semantics/forms/the-button-element/button-events.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validationmessage.html`
- `external/wpt/html/semantics/forms/the-button-element/button-type.html`
- `external/wpt/html/semantics/forms/the-button-element/button-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-willvalidate.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-children-jssubmit.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-submits-with-commandfor.html`
- `external/wpt/html/semantics/forms/the-button-element/active-onblur.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validation.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-submits.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-children.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/area-without-href-activation-crash.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_useractivation.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/html-hyperlink-element-utils-href.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/a-href-javascript-url-carriage-return.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_implicit_noopener.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-special-opaque-path-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/rel-opener-prevents-browsing-context-group-change.tentative.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-parsable-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/rel-attribute-clearing.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_implicit_noopener_base.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-special-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/anchor-src-encoding.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_getter.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_noopener.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_attribute-getter-setter.html`
- `external/wpt/html/semantics/links/following-hyperlinks/active-document.window.html`
- `external/wpt/html/semantics/links/following-hyperlinks/activation-behavior.window.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-strict-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-no-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-strict-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-unsafe-url.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-unsafe-url.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy-navigate-event.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-strict-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-same-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy-overrides-document-policy.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-no-referrer-when-downgrade.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-no-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-no-referrer-when-downgrade.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-strict-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-same-origin.html`
- `external/wpt/html/semantics/links/linktypes/alternate-css.html`
- `external/wpt/html/semantics/links/linktypes/link-type-stylesheet/process-stylesheet-linked-resource-ascii-case-insensitive.html`
- `external/wpt/html/semantics/popovers/label-in-invoker.html`
- `external/wpt/html/semantics/popovers/popover-events.html`
- `external/wpt/html/semantics/popovers/popover-focus.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.html`
- `external/wpt/html/semantics/popovers/popover-focus-across-slot.html`
- `external/wpt/html/semantics/popovers/imperative-invokers.html`
- `external/wpt/html/semantics/popovers/popover-hint-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command.html`
- `external/wpt/html/semantics/popovers/popover-alignment-001.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss.html`
- `external/wpt/html/semantics/popovers/popover-focus-inert-invoker.html`
- `external/wpt/html/semantics/popovers/popover-active-document.html`
- `external/wpt/html/semantics/popovers/popover-open-in-beforetoggle.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-button.html`
- `external/wpt/html/semantics/popovers/popover-stacking.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandfor`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-removes-dialog.html`
- `external/wpt/html/semantics/popovers/popover-overlay.html`
- `external/wpt/html/semantics/popovers/popover-textarea-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test1`
- `external/wpt/html/semantics/popovers/popover-undefined-remove-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandforelement`
- `external/wpt/html/semantics/popovers/popover-focus-3.html`
- `external/wpt/html/semantics/popovers/popover-anchor-transition.tentative.tentative.html`
- `external/wpt/html/semantics/popovers/popover-toggle-source.html`
- `external/wpt/html/semantics/popovers/popover-stacking-context.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus.html`
- `external/wpt/html/semantics/popovers/popover-and-svg.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-inside-popover.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-opening-event.html`
- `external/wpt/html/semantics/popovers/popover-contain-paint-dynamic-z-order.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-touch-scroll.html`
- `external/wpt/html/semantics/popovers/popover-inside-display-none.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree.html`
- `external/wpt/html/semantics/popovers/popover-focus-form-control.html`
- `external/wpt/html/semantics/popovers/popover-slotted-host-removal-crash.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-interactions.html`
- `external/wpt/html/semantics/popovers/popover-checkbox-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-attribute-all-elements.html`
- `external/wpt/html/semantics/popovers/popover-show-after-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-4.html`
- `external/wpt/html/semantics/popovers/popover-dialog-hide-events.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-with-children.tentative.html`
- `external/wpt/html/semantics/popovers/popover-hint-loseinterest-show-child.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nesting.tentative.html`
- `external/wpt/html/semantics/popovers/popover-invoker-reset.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree-nested.html`
- `external/wpt/html/semantics/popovers/popover-hover-active-ancestors.html`
- `external/wpt/html/semantics/popovers/popover-alignment-002.html`
- `external/wpt/html/semantics/popovers/popover-removal.html`
- `external/wpt/html/semantics/popovers/popover-progress-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-manual-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-hints.html`
- `external/wpt/html/semantics/popovers/popover-focus-blur-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-hint.html`
- `external/wpt/html/semantics/popovers/popover-close-request.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-disabled-button.html`
- `external/wpt/html/semantics/popovers/popover-change-type.html`
- `external/wpt/html/semantics/popovers/popover-attribute-basic.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-adopt-during-beforetoggle-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test2`
- `external/wpt/html/semantics/popovers/popover-move-documents-during-hide.html`
- `external/wpt/html/semantics/popovers/popover-target-element-disabled.html`
- `external/wpt/html/semantics/popovers/popover-focus-overflow-visible.html`
- `external/wpt/html/semantics/popovers/popover-hidden-appearance.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-scroll-within.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-previous-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-slotted.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-anchor.tentative.html`
- `external/wpt/html/semantics/popovers/popover-document-open.html`
- `external/wpt/html/semantics/popovers/popover-minimum-role.html`
- `external/wpt/html/semantics/popovers/chrome-392042073-crash.html`
- `external/wpt/html/semantics/popovers/popover-anchor-multicol-display.html`
- `external/wpt/html/semantics/popovers/hide-other-popover-side-effects.html`
- `external/wpt/html/semantics/popovers/popover-removal-hides.html`
- `external/wpt/html/semantics/popovers/toggleevent-interface.html`
- `external/wpt/html/semantics/popovers/popover-manual-hide-does-not-close-auto.html`
- `external/wpt/html/semantics/popovers/popover-appearance.html`
- `external/wpt/html/semantics/popovers/popover-focus-harness.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?imperative`
- `external/wpt/html/semantics/popovers/popover-not-keyboard-focusable.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nested-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-combinations.html`
- `external/wpt/html/semantics/popovers/input-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-during-focusing-steps.html`
- `external/wpt/html/semantics/popovers/togglePopover.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-on-scroll.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute-hint.html`
- `external/wpt/html/semantics/popovers/popover-source-crash.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-change-type-crash.html`
- `external/wpt/html/semantics/popovers/popover-hidden-display.html`
- `external/wpt/html/semantics/popovers/popover-types.html`
- `external/wpt/html/semantics/popovers/light-dismiss-remove-target.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-text.html`
- `external/wpt/html/semantics/popovers/popover-iframe-backdrop.html`
- `external/wpt/html/semantics/popovers/invoker-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-types-with-hints.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command-edge-cases.html`
- `external/wpt/html/semantics/popovers/popover-nested-in-button.html`
- `external/wpt/html/semantics/popovers/popover-auto-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-contextmenu.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test3`
- `external/wpt/html/semantics/popovers/popover-synthetic-keydown.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display-2.html`
- `external/wpt/html/semantics/popovers/popover-hint-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-dialog-appearance.html`
- `external/wpt/html/semantics/popovers/popover-move-documents.html`
- `external/wpt/html/semantics/popovers/popover-anchor-display-none.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-tabindex.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?popovertargetelement`
- `external/wpt/html/semantics/popovers/popover-root-crash.html`
- `external/wpt/html/semantics/popovers/popover-hint-hierarchy.html`
- `external/wpt/html/semantics/popovers/popover-img-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-self-invoke.html`
- `external/wpt/html/semantics/popovers/popover-removal-2.html`
- `external/wpt/html/semantics/popovers/popover-open-display.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus-navigation.html`
- `external/wpt/html/semantics/popovers/popover-remove-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/button-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-backdrop-appearance.html`
- `external/wpt/html/semantics/popovers/popovertarget-reflection.html`
- `external/wpt/html/semantics/popovers/popover-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popovertarget-disabled-fieldset.html`
- `external/wpt/html/semantics/popovers/popover-toggle-event-reentrancy.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-slot.html`
- `external/wpt/uievents/click/click_events_on_input.html`
- `external/wpt/uievents/click/click_event_target_child_parent.html`
- `external/wpt/uievents/click/dblclick_event_on_text_control_inputs.html`
- `external/wpt/uievents/click/click_event_target_siblings.html`
- `external/wpt/uievents/click/auxclick_event.html`
- `external/wpt/uievents/click/contextmenu_event.html`
- `external/wpt/uievents/click/dblclick_event_mouse.html`

</details>

### Security review: Passed

The patch adds no new IPC and nothing that crosses origins. It parses no input in C++, and every GC pointer is traced or on the stack.

**Input and parsing**

- `activates` is an ID, looked up through the tree scope's ID map. Nothing is parsed by hand.
- The pseudo-class names are compared as whole strings.

**Lifetimes**

- `:delegate-hover` and `:delegate-active` targets are `WeakMember`s in a `Supplement<Document>`.
- The scope that holds the press and the release is `STACK_ALLOCATED`, with raw pointers that live only on the stack during one click's dispatch.
- The area found before dispatch is a stack pointer, so Oilpan keeps it alive.
- A disposed pseudo-element is never followed to its element (independent review finding, fixed).

**Script and lifecycle**

- The delegated event is dispatched after the first one's post-processing, outside any script-forbidden scope.
- Style is brought up to date only where events are handled or at the start of a frame, never during style or layout.
- A delegated click can't delegate again, because its target is a built-in control, and light dismiss maps a node to its button at most once.

**Origins and trust**

- An ID only finds a target in the area's own tree, and an element set by script is returned only while it is in that tree or one around it. Markup can't reach into a shadow tree or another document.
- The delegated event is trusted only when the user's click was, so script can't make a trusted click.
- The context menu passes on the link's `download` and `rel=noreferrer`.

**Independent review**

- OK after four fixes: the disposed pseudo-element, the context menu's referrer policy, a selection made before the press, and a style update on every click with no popover open.

Ran 2026-12-26 06:40 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Pending**

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/link-delegation`.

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

**Passed**

The patch writer's review against Chromium's security guidelines.

Independent senior-owner review: security, compile, performance and stacking ok; 2 spec bugs (popover light dismiss for an area inside a popover; Shift+click and double-click treated as selection) and 4 minor issues fixed in 5a97208bc34eb.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
