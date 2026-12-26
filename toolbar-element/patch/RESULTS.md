# Toolbar element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-26 rebuilt this patch on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

0/200 proposal tests; web_tests: 6 tests ran as expected, 5 didn't: New failures: wpt_internal/toolbar-element/keyboard.html, wpt_internal/toolbar-element/more-menu.html, wpt_internal/toolbar-element/disabled.html, wpt_internal/toolbar-element/fields.html, wpt_internal/toolbar-element/more-fields.html

Ran 2026-12-26 06:40 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

23 tests: 6 passed, 1 skipped, 16 failed.

#### Didn't pass or didn't run

- `toolbar-element/tests/accessibility.html`: **failed** (0/11 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the role, and the name from the legend
  assert_true: the browser has the toolbar element expected true got false
  FAIL  aria-label wins over the legend
  assert_true: the browser has the toolbar element expected true got false
  FAIL  orientation sets flex-direction
  assert_true: the browser has the toolbar element expected true got false
  FAIL  groups have lines between them
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a page can restyle it
  assert_true: the browser has the toolbar element expected true got false
  FAIL  which legend names it, and aria-labelledby
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a legend that is not a child
  assert_true: the browser has the toolbar element expected true got false
  FAIL  an author&#39;s role and aria-orientation do not change the keys
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the default style
  assert_true: the browser has the toolbar element expected true got false
  FAIL  groups in a column
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a hidden toolbar
  assert_true: the browser has the toolbar element expected true got false</pre>

  </details>
- `wpt_internal/toolbar-element/disabled.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] disabled turns off the controls, except in the legend
    assert_equals: links still work (#disabled, note) expected &quot;l link link&quot; but got &quot;l l l&quot;
  Harness: the test ran to completion.</pre>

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
- `wpt_internal/toolbar-element/keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] disabled and hidden controls, and those with tabindex=-1, are passed over
    assert_equals: (#items) expected &quot;d link d a&quot; but got &quot;d d a a&quot;
  [FAIL] Home and End with Meta
    promise_test: Unhandled rejection with value: object &quot;TypeError: Invalid web code.&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `toolbar-element/tests/target.html`: **failed** (0/26 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a click on a button leaves the focus and the selection in the target
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a click on a text field focuses it
  assert_true: the browser has the toolbar element expected true got false
  FAIL  Esc goes back to the target
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a target that has controls in it
  assert_true: the browser has the toolbar element expected true got false
  FAIL  Esc does what else it does first
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a target that is not there
  assert_true: the browser has the toolbar element expected true got false
  FAIL  clicks on other things that use no keys
  assert_true: the browser has the toolbar element expected true got false
  FAIL  clicks on disabled controls
  assert_true: the browser has the toolbar element expected true got false
  FAIL  clicks on other controls that use keys
  assert_true: the browser has the toolbar element expected true got false
  FAIL  clicks on labels
  assert_true: the browser has the toolbar element expected true got false
  FAIL  clicks in a popover in the toolbar
  assert_true: the browser has the toolbar element expected true got false
  FAIL  clicks in an inner toolbar
  assert_true: the browser has the toolbar element expected true got false
  FAIL  clicks while the focus is not in the target, or with no target
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a toolbar in its own target
  assert_true: the browser has the toolbar element expected true got false
  FAIL  which element is the target
  assert_true: the browser has the toolbar element expected true got false
  FAIL  an ID in a shadow tree
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the control that had the focus last is gone
  assert_true: the browser has the toolbar element expected true got false
  FAIL  Esc with Shift
  assert_true: the browser has the toolbar element expected true got false
  FAIL  Esc with Control
  assert_true: the browser has the toolbar element expected true got false
  FAIL  Esc with Alt
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a page can cancel Esc
  assert_true: the browser has the toolbar element expected true got false
  FAIL  Esc in a dialog
  assert_true: the browser has the toolbar element expected true got false
  FAIL  Esc while a manual popover is open
  assert_true: the browser has the toolbar element expected true got false
  FAIL  Esc in a field and in an inner toolbar
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the target changes
  assert_true: the browser has the toolbar element expected true got false
  FAIL  Esc while the page has a CloseWatcher
  assert_true: the browser has the toolbar element expected true got false</pre>

  </details>
- `toolbar-element/tests/orientation.html`: **failed** (0/22 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a row
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a row, right to left
  assert_true: the browser has the toolbar element expected true got false
  FAIL  orientation=vertical
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a style that makes a column
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a style that makes a row, with orientation=vertical
  assert_true: the browser has the toolbar element expected true got false
  FAIL  row-reverse
  assert_true: the browser has the toolbar element expected true got false
  FAIL  column-reverse
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a row in vertical writing
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a column in vertical-rl
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a column in vertical-lr
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a grid
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a grid with orientation=vertical
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a block with a flex-direction that does nothing
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the layout changes
  assert_true: the browser has the toolbar element expected true got false
  FAIL  reading-flow: flex-visual in row-reverse
  assert_true: the browser has the toolbar element expected true got false
  FAIL  reading-flow: flex-flow in row-reverse
  assert_true: the browser has the toolbar element expected true got false
  FAIL  reading-flow: flex-visual in column-reverse
  assert_true: the browser has the toolbar element expected true got false
  FAIL  reading-flow: flex-visual in a row
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the order property
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a toolbar that is not a flex container
  assert_true: the browser has the toolbar element expected true got false
  FAIL  right to left in vertical writing
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a group with a layout of its own
  assert_true: the browser has the toolbar element expected true got false</pre>

  </details>
- `wpt_internal/toolbar-element/fields.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] an area that scrolls
    assert_equals: it scrolls up and down, and not sideways (#used-keys) expected &quot;x x c&quot; but got &quot;x x x&quot;
  [FAIL] Home and End in an area that scrolls
    assert_equals: it keeps Home and End (#used-keys) expected &quot;x x c&quot; but got &quot;x x x&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `toolbar-element/tests/more-menu.html`: **failed** (0/36 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  with enough room
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the ones that do not fit are left out of the row, as the size changes
  assert_true: the browser has the toolbar element expected true got false
  FAIL  opening the menu with the keyboard, and going into it
  assert_true: the browser has the toolbar element expected true got false
  FAIL  Esc closes the menu
  assert_true: the browser has the toolbar element expected true got false
  FAIL  clicks in the menu and outside
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a group goes as a whole
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the focused control goes into the menu
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the document does not change
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a disabled toolbar
  assert_true: the browser has the toolbar element expected true got false
  FAIL  without overflow=menu, the controls wrap
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the exact width
  assert_true: the browser has the toolbar element expected true got false
  FAIL  how many fit beside the button
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the min-content and max-content sizes
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the legend
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the order property changes which ones fit
  assert_true: the browser has the toolbar element expected true got false
  FAIL  no room for anything but the legend
  assert_true: the browser has the toolbar element expected true got false
  FAIL  other layouts have no menu
  assert_true: the browser has the toolbar element expected true got false
  FAIL  when Enter and Space open and close it
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the focus leaves the toolbar
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the focus goes back to the row, and then away
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the toolbar gets more room while the menu is open
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the More button goes away while it has the focus
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the toolbar is disabled while the menu is open
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a toolbar in a disabled fieldset
  assert_true: the browser has the toolbar element expected true got false
  FAIL  other popovers
  assert_true: the browser has the toolbar element expected true got false
  FAIL  controls in the closed menu belong to their form
  assert_true: the browser has the toolbar element expected true got false
  FAIL  :open matches the toolbar while its menu is open
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the focus and the events of the More button
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the pseudo-elements
  assert_true: the browser has the toolbar element expected true got false
  FAIL  overflow-items has no effect
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a toolbar in a column
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the menu of a toolbar with a target
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the menu fires no toggle events
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a popover outside the toolbar that is opened from the menu
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the menu closes around the focus, which came from the target
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the More button in a reversed toolbar
  assert_true: the browser has the toolbar element expected true got false</pre>

  </details>
- `toolbar-element/tests/keyboard.html`: **failed** (0/25 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  one tab stop, and the arrow keys
  assert_true: the browser has the toolbar element expected true got false
  FAIL  Home and End
  assert_true: the browser has the toolbar element expected true got false
  FAIL  other arrow keys, and modifier keys, do nothing
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a page can cancel the keydown event
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the focus ring shows
  assert_true: the browser has the toolbar element expected true got false
  FAIL  disabled and hidden controls, and those with tabindex=-1, are passed over
  assert_true: the browser has the toolbar element expected true got false
  FAIL  focus from script changes the current item
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the focused control becomes disabled
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the last control is removed
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a toolbar in a toolbar
  assert_true: the browser has the toolbar element expected true got false
  FAIL  an open popover is not part of the toolbar
  assert_true: the browser has the toolbar element expected true got false
  FAIL  controls in groups and other elements
  assert_true: the browser has the toolbar element expected true got false
  FAIL  controls in a shadow tree
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the toolbar changes no attributes
  assert_true: the browser has the toolbar element expected true got false
  FAIL  Home and End with Shift
  assert_true: the browser has the toolbar element expected true got false
  FAIL  Home and End with Control
  assert_true: the browser has the toolbar element expected true got false
  FAIL  Home and End with Alt
  assert_true: the browser has the toolbar element expected true got false
  FAIL  Home and End with Meta
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a keydown event from script
  assert_true: the browser has the toolbar element expected true got false
  FAIL  canceling the event late
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the next control is out of view
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the arrow keys scroll only at the end
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the keys in an inner toolbar stay in it
  assert_true: the browser has the toolbar element expected true got false
  FAIL  focus on the toolbar itself
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a dialog in the toolbar
  assert_true: the browser has the toolbar element expected true got false</pre>

  </details>
- `toolbar-element/tests/items.html`: **failed** (0/19 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  inert and invisible controls are passed over
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a tabindex above 0 does not change the order
  assert_true: the browser has the toolbar element expected true got false
  FAIL  an ARIA role changes nothing
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a widget of the page that handles a key itself
  assert_true: the browser has the toolbar element expected true got false
  FAIL  an element with focusgroup in the toolbar
  assert_true: the browser has the toolbar element expected true got false
  FAIL  focusgroup on the toolbar has no effect
  assert_true: the browser has the toolbar element expected true got false
  FAIL  which radio button is the item
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the choice in a radio group changes while the group is the current item
  assert_true: the browser has the toolbar element expected true got false
  FAIL  other things that the Tab key reaches
  assert_true: the browser has the toolbar element expected true got false
  FAIL  controls in slots
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the items change as the page does
  assert_true: the browser has the toolbar element expected true got false
  FAIL  an element with focusgroup=&quot;none&quot; in the toolbar
  assert_true: the browser has the toolbar element expected true got false
  FAIL  an element with focusgroup=&quot;TOOLBAR&quot; in the toolbar
  assert_true: the browser has the toolbar element expected true got false
  FAIL  an element with focusgroup=&quot;&quot; in the toolbar
  assert_true: the browser has the toolbar element expected true got false
  FAIL  an element with focusgroup=&quot;nonsense&quot; in the toolbar
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a toolbar in an element with focusgroup
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a shadow host that can have the focus
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the current item is in a shadow tree whose host can have the focus
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a shadow host with tabindex=-1
  assert_true: the browser has the toolbar element expected true got false</pre>

  </details>
- `toolbar-element/tests/fields.html`: **failed** (0/14 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a text field
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a search field
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a number field
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a range
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a textarea
  assert_true: the browser has the toolbar element expected true got false
  FAIL  editable content
  assert_true: the browser has the toolbar element expected true got false
  FAIL  coming back to a field
  assert_true: the browser has the toolbar element expected true got false
  FAIL  coming back to a field from before the toolbar
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a drop-down box in a row
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a list box in a column
  assert_true: the browser has the toolbar element expected true got false
  FAIL  radio buttons
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a checkbox uses no arrow keys
  assert_true: the browser has the toolbar element expected true got false
  FAIL  an area that scrolls
  assert_true: the browser has the toolbar element expected true got false
  FAIL  Home and End in an area that scrolls
  assert_true: the browser has the toolbar element expected true got false</pre>

  </details>
- `toolbar-element/tests/element.html`: **failed** (0/9 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the interface
  assert_true: the browser has the toolbar element expected true got false
  FAIL  disabled and htmlFor reflect their attributes
  assert_true: the browser has the toolbar element expected true got false
  FAIL  orientation is limited to the known values
  assert_true: the browser has the toolbar element expected true got false
  FAIL  overflow is limited to the known values
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the parser keeps a legend and a fieldset in the toolbar, which has no form owner
  assert_true: the browser has the toolbar element expected true got false
  FAIL  the constructor and the prototype
  assert_true: the browser has the toolbar element expected true got false
  FAIL  other values
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a toolbar in a paragraph
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a toolbar in a form
  assert_true: the browser has the toolbar element expected true got false</pre>

  </details>
- `toolbar-element/tests/disabled.html`: **failed** (0/12 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  disabled turns off the controls, except in the legend
  assert_true: the browser has the toolbar element expected true got false
  FAIL  enabling the toolbar leaves a disabled control disabled
  assert_true: the browser has the toolbar element expected true got false
  FAIL  disabling the toolbar changes no attributes
  assert_true: the browser has the toolbar element expected true got false
  FAIL  :disabled and :enabled match toolbars
  assert_true: the browser has the toolbar element expected true got false
  FAIL  disabled groups
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a toolbar in a disabled fieldset
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a disabled toolbar with a tabindex
  assert_true: the browser has the toolbar element expected true got false
  FAIL  only the first legend child counts
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a legend after other content
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a legend in an inner toolbar
  assert_true: the browser has the toolbar element expected true got false
  FAIL  controls that come and go
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a form-associated custom element
  assert_true: the browser has the toolbar element expected true got false</pre>

  </details>
- `toolbar-element/tests/current-item.html`: **failed** (0/8 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a toolbar that is disabled and enabled again
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a toolbar that is hidden and shown again
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a control that is disabled and enabled again
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a control that is added at the start
  assert_true: the browser has the toolbar element expected true got false
  FAIL  controls are removed one after another
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a control is replaced by another
  assert_true: the browser has the toolbar element expected true got false
  FAIL  focus on something that is not an item
  assert_true: the browser has the toolbar element expected true got false
  FAIL  other changes in the toolbar leave the focus and the current item alone
  assert_true: the browser has the toolbar element expected true got false</pre>

  </details>
- `toolbar-element/tests/more-fields.html`: **failed** (0/18 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a date field
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a color control
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a file control
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a link
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a radio button on its own
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a radio button whose group is disabled
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a readonly text field
  assert_true: the browser has the toolbar element expected true got false
  FAIL  Home and End on a drop-down box
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a drop-down box in a column
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a drop-down box whose picker is open
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a list box in a row
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a select with multiple is a list box
  assert_true: the browser has the toolbar element expected true got false
  FAIL  an area that scrolls sideways
  assert_true: the browser has the toolbar element expected true got false
  FAIL  an area that scrolls, with no tabindex
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a nested document
  assert_true: the browser has the toolbar element expected true got false
  FAIL  a video with controls
  assert_true: the browser has the toolbar element expected true got false
  FAIL  fields at the ends
  assert_true: the browser has the toolbar element expected true got false
  FAIL  two fields next to each other
  assert_true: the browser has the toolbar element expected true got false</pre>

  </details>
- `wpt_internal/toolbar-element/more-fields.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a link
    assert_equals: it uses none of the keys (#used-keys) expected &quot;x c x b&quot; but got &quot;c d c b&quot;
  [FAIL] an area that scrolls, with no tabindex
    assert_equals: it is a focusable area, so it is an item (#items) expected &quot;x c&quot; but got &quot;x x&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/toolbar-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>6 passed</summary>

- `wpt_internal/toolbar-element/element.html`
- `wpt_internal/toolbar-element/target.html`
- `wpt_internal/toolbar-element/current-item.html`
- `wpt_internal/toolbar-element/accessibility.html`
- `wpt_internal/toolbar-element/items.html`
- `wpt_internal/toolbar-element/orientation.html`

</details>

### Memory safety: Not passed

810 tests ran as expected, 11 didn't: 6 of them also fail without the feature. New failures: wpt_internal/toolbar-element/more-fields.html, wpt_internal/toolbar-element/keyboard.html, wpt_internal/toolbar-element/more-menu.html, wpt_internal/toolbar-element/disabled.html, wpt_internal/toolbar-element/fields.html

Ran 2026-12-26 06:40 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

919 tests: 799 passed, 98 skipped, 11 expected failures, 6 known failures, 5 failed.

#### Didn't pass or didn't run

- `wpt_internal/toolbar-element/more-fields.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a link
    assert_equals: it uses none of the keys (#used-keys) expected &quot;x c x b&quot; but got &quot;c d c b&quot;
  [FAIL] an area that scrolls, with no tabindex
    assert_equals: it is a focusable area, so it is an item (#items) expected &quot;x c&quot; but got &quot;x x&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/toolbar-element/keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] disabled and hidden controls, and those with tabindex=-1, are passed over
    assert_equals: (#items) expected &quot;d link d a&quot; but got &quot;d d a a&quot;
  [FAIL] Home and End with Meta
    promise_test: Unhandled rejection with value: object &quot;TypeError: Invalid web code.&quot;
  Harness: the test ran to completion.</pre>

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
- `wpt_internal/toolbar-element/fields.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] an area that scrolls
    assert_equals: it scrolls up and down, and not sideways (#used-keys) expected &quot;x x c&quot; but got &quot;x x x&quot;
  [FAIL] Home and End in an area that scrolls
    assert_equals: it keeps Home and End (#used-keys) expected &quot;x x c&quot; but got &quot;x x x&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/toolbar-element/disabled.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] disabled turns off the controls, except in the legend
    assert_equals: links still work (#disabled, note) expected &quot;l link link&quot; but got &quot;l l l&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/input-file-causes-crash.html`: **known failure** (CRASH CRASH CRASH CRASH). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [27192:15324:1225/223051.887:FATAL:third_party\blink\renderer\platform\wtf\casting.h:139] Check failed: IsA&lt;Derived&gt;(from). 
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
- `accessibility/native-select-activedescendant.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] An active descendant should be exposed on the menu list popup when an option is selected and the select element is focused.
    assert_equals: expected 1 but got 2
  [FAIL] An active descendant should not be exposed on the menu list popup when the select element is not focused.
    assert_equals: expected 1 but got 2
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/role-attribute.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  Explicit Item 1
  Explicit Item 2
  Explicit Item 3
  Implicit Item 1
  Implicit Item 2
  Implicit Item 3
  Explicit Option 1
  Explicit Option 2
  Implicit Option 1
  Implicit Option 2
  Explicit dropdown 1
  Explicit dropdown 2
  Implicit dropdown 1
  Implicit dropdown 2
  This tests that the role attribute is not missed.</pre>

  </details>
- `accessibility/inline-text-input.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  Demonstrates that accessible inline text boxes can be found within an input type=text.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  FAIL axInlineTextBox.role should be AXRole: AXInlineTextBox. Was AXRole: AXGenericContainer.
  FAIL axInlineTextBox.name should be Value. Was .
  PASS successfullyParsed is true
  TEST COMPLETE</pre>

  </details>
- `external/wpt/html/interaction/focus/sequential-focus-navigation-starting-point.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Focus navigation starting point should be used when it&#39;s a descendant of the focused element.
    assert_equals: Forwards sequential focus navigation should go to BUTTON#button2 expected Element node &lt;button data-next=&quot;&quot; id=&quot;button2&quot; tabindex=&quot;0&quot;&gt;button 2&lt;/... but got Element node &lt;button data-prev=&quot;&quot; id=&quot;button1&quot; tabindex=&quot;0&quot;&gt;button 1&lt;/...
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/spelling-markers.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Spelling markers should be reported in input text fields.
    assert_equals: expected 1 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/aria-combo-box-with-delay-add.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS TIMEOUT CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] An option with an activedescendant pointing to it is selected.
    assert_true: State1 should be focusable. expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/interaction/focus/document-level-focus-apis/document-has-system-focus.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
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
- `external/wpt/html/interaction/focus/the-autofocus-attribute/update-the-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] &quot;Flush autofocus candidates&quot; should be happen before a scroll event and animation frame callbacks
    assert_array_equals: scroll,animationFrame lengths differ, expected array [&quot;autofocus&quot;, &quot;scroll&quot;, &quot;animationFrame&quot;] length 3, got [&quot;scroll&quot;, &quot;animationFrame&quot;] length 2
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
  STDERR: [50100:34352:1225/222651.435:FATAL:third_party\blink\renderer\modules\accessibility\ax_relation_cache.cc:465] DCHECK failed: false. Unowned child should have natural parent:
  STDERR: * Child: &quot;GenericContainer&quot; axid#3125 &lt;slot&gt; childCachedValuesNeedUpdate inUserAgentShadowRoot:&lt;option#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 missingLayout
  STDERR: * Actual parent: &quot;MenuListOption&quot; axid#3126 &lt;option#opt&gt; focusable hasShadowRoot inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 hasDirtyDescendants missingLayout
  STDERR: * Natural ax parent: &lt;AXObject nullptr&gt;
  STDERR: * Natural dom parent: null #0
  STDERR: * Owners to update:
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff7abe3866a+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff7abe5d80b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff7ac06af33+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff7ac06aa26+36] (D:\src\chromium\src\base\logging.cc:678)</pre>

  </details>
- `accessibility/customizable-select-option-hidden-text-replaced-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [53516:27280:1225/222804.005:FATAL:third_party\blink\renderer\modules\accessibility\ax_object_cache_impl.cc:4706] DCHECK failed: !ax_object-&gt;IsMissingParent(). Tree update: kChildrenChanged on &quot;GenericContainer&quot; axid#5040 &lt;slot&gt; needsToUpdateCachedValues inUserAgentShadowRoot:&lt;option.dirty#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 isMissingParent missingLayout inLabelOrDesc
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff7abe3866a+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff7abe5d80b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff7ac06af33+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff7ac06aa26+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff7ac0cbd8c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff7ac0cac18+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::AXObjectCacheImpl::FireTreeUpdatedEventForAXID [0x7ff7b7ef47d6+df6]
  STDERR: 	content_shell!blink::AXObjectCacheImpl::ProcessCleanLayoutCallbacks [0x7ff7b7edcda4+7c4]
  STDERR: 	content_shell!blink::AXObjectCacheImpl::CommitAXUpdates [0x7ff7b7ed642d+e1d]</pre>

  </details>
- `accessibility/scroll-containers.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS TIMEOUT CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Test scroll container APIs.
    assert_true: expected true got undefined
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/customizable-select-option-element-removed-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: FAIL CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [49444:52008:1225/222813.788:FATAL:third_party\blink\renderer\modules\accessibility\ax_relation_cache.cc:465] DCHECK failed: false. Unowned child should have natural parent:
  STDERR: * Child: &quot;GenericContainer&quot; axid#84 &lt;slot&gt; inUserAgentShadowRoot:&lt;option#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=2 missingLayout inLabelOrDesc
  STDERR: * Actual parent: &quot;MenuListOption&quot; axid#85 &lt;option#opt&gt; focusable hasShadowRoot inMenuList isHiddenViaCSS #children=1 hasDirtyDescendants missingLayout inLabelOrDesc
  STDERR: * Natural ax parent: &lt;AXObject nullptr&gt;
  STDERR: * Natural dom parent: null #0
  STDERR: * Owners to update:
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff7abe3866a+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff7abe5d80b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff7ac06af33+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff7ac06aa26+36] (D:\src\chromium\src\base\logging.cc:678)</pre>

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
- `accessibility/show-context-menu-shadowdom.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS TIMEOUT CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] can use accessibility to show context menu on element that&#39;s obscured behind another
    Cannot read properties of undefined (reading &#39;role&#39;)
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/slot-poison.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402116F30 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/close-watcher/user-activation/nynn.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-activate.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nnn-CloseWatcher-dialog-popover.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yyy-CloseWatcher-dialog-popover.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yyn.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyyn-dialog.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nnn-CloseWatcher.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yyy-popovers.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/y-dialog-disconnected.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yn.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/ny.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/y.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yn-activate.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-activate-preventDefault.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yn-activate.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yyy.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nn-activate-CloseWatcher.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nn-activate-dialog.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nn-dialog.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yy.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `wpt_internal/toolbar-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/close-watcher/inside-event-listeners.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/basic.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/abortsignal.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/event-properties.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/iframes/dialog-same-origin-ynyn.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/iframes/dialog-cross-origin-ynyn.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/iframes/dialog-cross-origin-ynn.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-activate.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/iframes/dialog-cross-origin-nn.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/y-popover-disconnected.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/iframes/dialog-same-origin-nn.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/esc-key/keydown.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/esc-key/keyup.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/esc-key/not-user-activation.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/esc-key/keypress.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/esc-key/synthetic-keyboard-event.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/frame-removal.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/iframes/dialog-same-origin-ynn.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/y-preventDefault-consume-transient-activation.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/ynn-dialog.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyyyn-dialog.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-abspos-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/title-attribute-and-empty-legend-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/grid-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-div-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-child-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/flexbox-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/multiple-legends-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-role-presentation-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-role-group-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/baseline-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-visibility-collapse-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/role-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-child-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-role-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/aria-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-visibility-collapse-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-float-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/shadow-dom-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/interaction/focus/focus-02.html`: **skipped**. Chromium's NeverFixTests skips it (`external/wpt/html/interaction/focus/focus-02.html [ Skip ]`)
- `external/wpt/close-watcher/user-activation/nynn-destroy.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-closerequest-n.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyyn-CloseWatcher.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyn-popovers.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/ny-activate-preventDefault.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/y-preventDefault-consume-transient-activation.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nynn.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyn.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/y.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yyn.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nn-CloseWatcher.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nnn-popovers.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-closerequest-n.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/ny-activate-preventDefault.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nnn-dialog.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/ny.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yyy-activate-CloseWatcher-dialog-popover.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/ynn-CloseWatcher.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nynn-destroy.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyyyn-CloseWatcher.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-destroy-n.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yy.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-destroy-n.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-activate-preventDefault.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyn.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yyy.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yn.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-appearance-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>799 passed</summary>

- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-002.xhtml`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-nested-legend.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/HTMLFieldSetElement.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-validationmessage.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-001.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/remove-child-with-focused-disabled-legend-control-crash.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-003.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-willvalidate.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-validity.html`
- `external/wpt/html/semantics/forms/the-label-element/disabled-labeled-control.html`
- `external/wpt/html/semantics/forms/the-label-element/label-forwarded-click-pointer-properties.html`
- `external/wpt/html/semantics/forms/the-label-element/proxy-click-to-associated-element.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-interactive-content.html`
- `external/wpt/html/semantics/forms/the-label-element/control-active-with-multiple-clicks.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-noninteractive-labelable-content.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-noninteractive-unlabelable-content.html`
- `external/wpt/html/semantics/forms/the-label-element/labels-live-attribute-changes.html`
- `external/wpt/html/semantics/forms/the-label-element/move-form-associated-element-into-label-crash.html`
- `external/wpt/html/semantics/forms/the-label-element/labelable-elements.html`
- `external/wpt/html/semantics/forms/the-label-element/move-label-into-form-and-then-move-form-into-ancestor-crash.html`
- `external/wpt/html/semantics/forms/the-label-element/labels-live-label-removal.html`
- `external/wpt/html/semantics/forms/the-label-element/label-inside-anchor.html`
- `external/wpt/html/semantics/forms/the-label-element/label-attributes.sub.html`
- `external/wpt/html/semantics/forms/the-label-element/forward-focus-to-associated-element.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/focus.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/readwrite-readonly-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/active-disabled.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/placeholder-shown-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/inrange-outofrange-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/valid-invalid-fieldset-disconnected.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir-bdi-dynamic-ancestor.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-indeterminate.window.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-002.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-after-clone.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/focus-autofocus.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir-html-input-dynamic-text.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/input-checkbox-switch.window.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/required-optional-hidden.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/enabled.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/link.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/required-optional.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/disabled.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/inrange-outofrange.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/valid-invalid.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/default.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir-dynamic.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-radio-group.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-radio-group-invalidation.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir01.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-radio.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/inrange-outofrange-time-reversed.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/invalid-after-clone.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/readwrite-readonly.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/autofill.html`
- `external/wpt/html/interaction/focus/tab-table-caption.html?caption-side=top`
- `external/wpt/html/interaction/focus/focus-selection.html`
- `external/wpt/html/interaction/focus/focus-management/focus-events.html`
- `external/wpt/html/interaction/focus/focus-management/focus-event-targets-simple.html`
- `external/wpt/html/interaction/focus/focus-management/focus-event-view.html`
- `external/wpt/html/interaction/focus/anchor-element-focus-ring.html`
- `external/wpt/html/interaction/focus/tab-table-caption.html?caption-side=bottom`
- `external/wpt/html/interaction/focus/composed.window.html`
- `external/wpt/html/interaction/focus/focused-element-move-documents-crash.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-first-requirement.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/idl-reflection-v2.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-dynamic-exclusion.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/home-end-keys.optional.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-item-elementinternals-owner-implied.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-top-layer.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-popover-invoker.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/feed-role-inference-owner.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-item-elementinternals.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-children.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/none-anywhere-opts-out.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-popover-excluded.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-outside-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/skips-non-focusgroup-subtree.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-wrap-when-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/wraps-successfully.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/wraps-in-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/does-not-wrap-in-orthogonal-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/does-not-ascend-out-of-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-only-one-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/skips-root-focusgroup-complex-case.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/skips-root-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/moves-to-previous-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/moves-to-previous-item-and-skips-focusable-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/wraps-in-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/does-not-wrap-in-orthogonal-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/does-not-ascend-out-of-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-on-non-focusgroup-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-only-one-item-and-wraps.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-on-focusgroup-root.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/wraps-successfully-complex-case.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/feed-role-inference-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-owner.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-token-anywhere.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-inner-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-owner-elementinternals.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-dialog-excluded.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-item-elementinternals-nested.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/untraversable-tabindex-minus-one.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/grid.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/none.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/menubar.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/radiogroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/tablist.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/toolbar.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/listbox.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/menu.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/idl-reflection.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/focusgroupstart-basic.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/focusgroupstart-scope-owners.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/deeply-nested-items.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/wrapping-with-descendants.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/mixed-content-navigation.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/various-element-types.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/simple-descendant-test.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/focusgroupstart-tree-pattern.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/feed-navigation.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-on-focusgroup-root.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/vertical-writing-mode.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/horizontal/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/horizontal/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/horizontal/rtl-inline-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/moves-to-next-item-and-skips-non-focusable.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/vertical/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/vertical/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/rtl-direction-reverses-inline.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-only-one-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/moves-to-next-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/rtl-wraps-correctly.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/nested-focusgroup-is-item-of-parent.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-on-non-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-outside-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-only-one-item-and-wraps.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/wraps-successfully.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/mixed-ltr-rtl-visual-order.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-wrap-when-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/non-table.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/moves-across-table-sections.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/simple-case-with-non-focusable-cell-in-the-center.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/wraps-in-both-axes.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/col-flow-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/grid-grammar-conflicts.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/row-flow-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/colspan.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/empty-spaces.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/does-not-wrap-or-flow.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/flows-in-both-axes.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/simple-case.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/rowspan.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/row-wrap-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/row-wrap-and-col-flow.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/css-table-not-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/col-wrap-and-row-flow.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/relayout-before-navigation.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/css-table.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/col-wrap-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/opt-out-barriers/none-creates-barriers.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/opt-out-barriers/none-opt-out-direct-child.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/opt-out-barriers/complex-nested-opt-out.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/simple-mixed.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/explicit-visual-reordering.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/flex-visual-order-basic.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/partial-reordering.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/nested-containers.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/fallback-to-dom-order.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/nested-focusgroups.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/basic-tab-behavior.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-number.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-multi-tab-stop.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-contenteditable.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-with-explicit-optout.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/segment-barrier-tabindex-minus1.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-select.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/focusgroup-segments.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-tab-escape.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-range.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-textarea.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-nested-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/focusgroupstart-shadow-tabindex.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/empty-and-non-focusable.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/guaranteed-tab-stop-priority.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/tabindex-minus-one-home-end.optional.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-only-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-text.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-scrollable-container.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-multiple-in-segment.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/dynamic-changes.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/memory-behavior.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/tabindex-minus-one-tab-escape.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-tab-escape-adjacency.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-with-priority.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-radio.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/shadow/shadow-nested-scope.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/shadow/shadow-items-basic.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/shadow/shadow-reattach.html`
- `external/wpt/html/interaction/focus/focus-input-type-switch.html`
- `external/wpt/html/interaction/focus/focus-after-attach-shadow-crash.html`
- `external/wpt/html/interaction/focus/focus-01.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-after-disabled.html`
- `external/wpt/html/interaction/focus/chrome-object-tab-focus-bug.html`
- `external/wpt/html/interaction/focus/focus-keyboard-js.html`
- `external/wpt/html/interaction/focus/document-level-focus-apis/document-level-apis.html`
- `external/wpt/html/interaction/focus/focus-file-input.html`
- `external/wpt/html/interaction/focus/tabindex-focus-flag.html`
- `external/wpt/html/interaction/focus/setSequentialFocusStartingPoint.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-basic.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-moveBefore.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-iframe.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-removal-variants.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-timing.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-cancelled-by-focus-update.tentative.html`
- `external/wpt/html/interaction/focus/processing-model/focus-fixup-rule-disabled.tentative.html`
- `external/wpt/html/interaction/focus/processing-model/focus-delegatesFocus-already-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/legend.html`
- `external/wpt/html/interaction/focus/processing-model/focus-already-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/legend-focusable.html`
- `external/wpt/html/interaction/focus/processing-model/focusVisible.html`
- `external/wpt/html/interaction/focus/processing-model/focus-delegatesFocus-descendant-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/scrollTo-origin-after-focus.html`
- `external/wpt/html/interaction/focus/processing-model/focus-after-preventScroll-focus-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/focus-delegatesFocus-scroller-already-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/focus-fixup-rule-one-no-dialogs.html`
- `external/wpt/html/interaction/focus/processing-model/textarea-scroll-selection.html`
- `external/wpt/html/interaction/focus/processing-model/preventScroll-textarea.html`
- `external/wpt/html/interaction/focus/processing-model/preventScroll-nested-scroll-elements.html`
- `external/wpt/html/interaction/focus/processing-model/focus-not-focusable-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/blur-non-focusable.html`
- `external/wpt/html/interaction/focus/processing-model/focusVisible-already-focused.html`
- `external/wpt/html/interaction/focus/processing-model/preventScroll.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-negative.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-default-value.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-positive.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-order.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-zero.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter-frame.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-removed-target.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/not-on-first-task.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first-reconnected.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/supported-elements.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-nonexistent.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/skip-not-fully-active.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first-when-later-but-before.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/queue-non-focusable.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-top.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first-when-later.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/no-sandboxed-automatic-features.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-empty.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/same-origin-autofocus.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/spin-by-blocking-style-sheet.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-not-processed-when-top-document-has-focused-element.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-in-not-fully-active-document.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-valid.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-on-stable-document.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/skip-another-top-level-browsing-context.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/no-cross-origin-autofocus.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/no-autofocus-on-changing-input-type.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/focusable-area-in-top-document.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/skip-non-focusable.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-area.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-dialog.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-grid-lanes-computed.tentative.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-valid.html`
- `external/wpt/css/css-display/reading-flow/reading-order-computed.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-grid-lanes-valid.tentative.html`
- `external/wpt/css/css-display/reading-flow/reading-order-invalid.html`
- `external/wpt/css/css-display/reading-flow/reading-order-valid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-invalid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-computed.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested-delegatesFocus.html`
- `external/wpt/shadow-dom/focus-navigation/focus-reverse-unassigned-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-shadow-in-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested-fallback.html`
- `external/wpt/shadow-dom/focus-navigation/focus-with-negative-index.html`
- `external/wpt/shadow-dom/focus-navigation/menu/tentative/focus-menu-elements.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-overlapping-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-column-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-absolute-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-iframe.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-slots.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-negative-margin-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-010.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column-fill-reverse-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-position-fixed.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dense-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-overlapping-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-visual-wrapped-fragmentation.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-012.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-004.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/source-order-invalid.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-columns.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-011.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-008.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-007.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-017.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-001.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-010.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-003.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-015.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-016.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-007.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-owning-seed-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-flow.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-negative-margin-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-on-shadow-host.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-001.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row-fill-reverse-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-full-width-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-display-contents.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/simplified-layout.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-absolute-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-absolute-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-fragmented-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-006.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-fixed-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-020.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-across-scopes.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-011.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-row-vertical-rl-rtl.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-021.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-reading-order-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-005.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-rows.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-009.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-013.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-fixed-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-nested-grids.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-absolute-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/normal.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/carousel-grid-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-visual-fragmentation.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-014.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/source-order-valid.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-fixed-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-column-vertical-rl-rtl.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-full-width-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-fixed-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-008.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-auto-flow-reading-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-018.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-focusable-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-pseudo-elements.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dense-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-006.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-visual-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-columns-fragmentation.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-002.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-popover.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-fragmented-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-position-absolute.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-focusable-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-004.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-row-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-row-vertical-rl-rtl.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-019.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-owning-seed-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-column-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-003.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-descendants-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-002.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-reverse-unassignable-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-fallback-default-tabindex.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-navigation-scroller-delegatesFocus.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-navigation-scroller-tabindex.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-scroller-layout-update.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-navigation-scroller-interactive-child.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested-2levels.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-with-delegatesFocus.html`
- `external/wpt/shadow-dom/focus-navigation/focus-nested-unassignable-slots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-unassignable-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-radio-group-shadow-roots.html`
- `external/wpt/shadow-dom/focus-navigation/delegatesFocus-highlight-sibling.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-with-tabindex.html`
- `external/wpt/shadow-dom/focus-navigation/focus-negative-tabindex-at-end-of-shadow-tree.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slots-in-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-web-component-radio.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-fallback.html`
- `external/wpt/shadow-dom/focus-navigation/focus-nested-slots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-shadow-in-fallback.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested.html`
- `wpt_internal/toolbar-element/current-item.html`
- `wpt_internal/toolbar-element/element.html`
- `wpt_internal/toolbar-element/items.html`
- `wpt_internal/toolbar-element/orientation.html`
- `wpt_internal/toolbar-element/accessibility.html`
- `wpt_internal/toolbar-element/target.html`
- `accessibility/table-with-hidden-head-section.html`
- `accessibility/set-selection-whitespace.html`
- `accessibility/description-calc-aria-describedby.html`
- `accessibility/continuation2.html`
- `accessibility/adjacent-continuations-cause-assertion-failure.html`
- `accessibility/listbox-focus.html`
- `accessibility/canvas-fallback-content-labels.html`
- `accessibility/image-map-bounds.html`
- `accessibility/input-type-range-aria-value.html`
- `accessibility/non-data-table-cell-title-ui-element.html`
- `accessibility/hidden-document-lang-change-on-removed-form-crash.html`
- `accessibility/img-srcset-1x.html`
- `accessibility/presentation-owned-elements.html`
- `accessibility/aria-checkbox-checked-mixed.html`
- `accessibility/label-for-control-hittest.html`
- `accessibility/aria-activedescendant-events.html`
- `accessibility/aria-owns-dynamic-changes-2.html`
- `accessibility/img-fallsback-to-title.html`
- `accessibility/interest-for.html`
- `accessibility/table-caption.html`
- `accessibility/aria-label.html`
- `accessibility/name-calc-aria-owns.html`
- `accessibility/aria-readonly.html`
- `accessibility/continuation.html`
- `accessibility/table-detection.html`
- `accessibility/option-removed-from-shadow-dom-crash.html`
- `accessibility/ariaActiveDescendantElement.html`
- `accessibility/aria-checkbox-checked.html`
- `accessibility/svg-table-role-change-detach-crash.html`
- `accessibility/image-map-usemap-removed-crash.html`
- `accessibility/element-internals-aria-activedescendant.html`
- `accessibility/input-aria-required.html`
- `accessibility/color-changed.html`
- `accessibility/role-hidden-element.html`
- `accessibility/focusable-span.html`
- `accessibility/aria-hidden-update.html`
- `accessibility/table-with-aria-role.html`
- `accessibility/platform-name.html`
- `accessibility/selection-states.html`
- `accessibility/table-with-empty-thead-causes-crash.html`
- `accessibility/is-richly-editable.html`
- `accessibility/press-works-on-control-types.html`
- `accessibility/button-title-uses-inner-img-alt.html`
- `accessibility/selection-change-notification-textarea.html`
- `accessibility/animation-policy.html`
- `accessibility/in-page-link-target.html`
- `accessibility/name-calc-native-markup-buttons.html`
- `accessibility/non-native-image-crash.html`
- `accessibility/input-mixed.html`
- `accessibility/aria-labelledby-stay-within.html`
- `accessibility/inline-text-bounds-for-range.html`
- `accessibility/anchor-linked-anonymous-block-crash.html`
- `accessibility/table-with-grid-roles.html`
- `accessibility/aria-flowto.html`
- `accessibility/table-cells.html`
- `accessibility/menu-item-crash.html`
- `accessibility/computed-role.html`
- `accessibility/scroll-to-global-point-nested.html`
- `accessibility/contenteditable-selection.html`
- `accessibility/css-first-letter-children.html`
- `accessibility/description-calc-table-caption.html`
- `accessibility/draw-element-with-drawable-and-non-drawable.html`
- `accessibility/svg-path-crash.html`
- `accessibility/aria-owns-finalizing-tree-dirty-relation-cache.html`
- `accessibility/nested-layout-crash.html`
- `accessibility/css-styles.html`
- `accessibility/slider-crash.html`
- `accessibility/image-map-aria-owns-001.html`
- `accessibility/aria-scrollbar-role.html`
- `accessibility/change-to-whitespace.html`
- `accessibility/aria1.1-combo-box-with-delay.html`
- `accessibility/draw-element-image-figure.html`
- `accessibility/noscript-name-contribution.html`
- `accessibility/clickable-with-handler-on-body.html`
- `accessibility/aria-controls.html`
- `accessibility/name-calc-group-inside-treeitem.html`
- `accessibility/presentational-leaf.html`
- `accessibility/element-internals-aria.html`
- `accessibility/inline-text-changes.html`
- `accessibility/image-inside-link.html`
- `accessibility/aria-labelledby-elements-reflection.html`
- `accessibility/container-node-delete-causes-crash.html`
- `accessibility/aria-owns-modal-dialog-pruning.html`
- `accessibility/scroll-to-make-visible-div-overflow.html`
- `accessibility/table-with-th-role-gridcell-crash.html`
- `accessibility/dimensions-include-descendants.html`
- `accessibility/crash-adopt-node-from-new-document.html`
- `accessibility/shadow-dom-detached-crash.html`
- `accessibility/font-changed.html`
- `accessibility/no-crash-modifying-dom-in-notification-callback.html`
- `accessibility/aria-checkbox-sends-notification.html`
- `accessibility/input-type-text-selection.html`
- `accessibility/focusable-div.html`
- `accessibility/nochildren-elements.html`
- `accessibility/first-letter-text-transform-causes-crash.html`
- `accessibility/other-aria-attribute-change-sends-notification.html`
- `accessibility/aria-hidden-children-not-in-text-from-content.html`
- `accessibility/scroll-window-sends-notification.html`
- `accessibility/aria-controls-with-tabs.html`
- `accessibility/anonymous-render-block-in-continuation-causes-crash.html`
- `accessibility/content-changed-notification-causes-crash.html`
- `accessibility/name-calc-ariaLabelledByElements.html`
- `accessibility/selection-change-notification-on-selection-removed.html`
- `accessibility/aria-none-role.html`
- `accessibility/aria-tab-roles.html`
- `accessibility/calling-accessibility-methods-with-pending-layout-causes-crash.html`
- `accessibility/table-destroyed-crash.html`
- `accessibility/scroll-to-global-point-main-window.html`
- `accessibility/name-calc-img.html`
- `accessibility/aria-toggle-button-with-title.html`
- `accessibility/draw-focus-if-needed.html`
- `accessibility/inline-text-change-style.html`
- `accessibility/multiple-text-nodes.html`
- `accessibility/removed-continuation-element-causes-crash.html`
- `accessibility/appearance-affects-role.html`
- `accessibility/document-element-display-none-crash.html`
- `accessibility/editable-root.html`
- `accessibility/aria-owns-deferred-restore-cycle-check.html`
- `accessibility/aria-combo-box-with-delay.html`
- `accessibility/aria-used-on-image-maps.html`
- `accessibility/disabled-controls.html`
- `accessibility/block-in-inline.html`
- `accessibility/title-ui-element-correctness.html`
- `accessibility/clickable-with-handler-on-document.html`
- `accessibility/insert-adjacent-html-causes-crash.xhtml`
- `accessibility/image-map-identifier-changed-002.html`
- `accessibility/input-type-text-value-change-event.html`
- `accessibility/aria-hidden-hides-all-elements.html`
- `accessibility/selection-change-notification-contenteditable.html`
- `accessibility/canvas-fallback-content.html`
- `accessibility/image-map-name-changed-crash.html`
- `accessibility/language-meta-tag-dynamically-changing.html`
- `accessibility/table-detection-display-flex.html`
- `accessibility/name-calc-inputs.html`
- `accessibility/accessibility-object-detached.html`
- `accessibility/updating-attribute-in-table-causes-crash.html`
- `accessibility/inline-text-word-boundary-causes-crash.html`
- `accessibility/css-generated-content.html`
- `accessibility/image-map-title-causes-crash.html`
- `accessibility/aria-fallback-roles.html`
- `accessibility/content-visibility-auto-grid-nested-size-container.html`
- `accessibility/image-map-inserted-or-removed-001.html`
- `accessibility/aria-describedby-on-input.html`
- `accessibility/image-link.html`
- `accessibility/input-type-password-value-and-selection.html`
- `accessibility/img-alt-tag-only-whitespace.html`
- `accessibility/menu-list-open.html`
- `accessibility/spinbutton-value.html`
- `accessibility/aria-slider-increment-decrement.html`
- `accessibility/scroll-to-make-visible-with-subfocus.html`
- `accessibility/link-inside-button-accessible-text.html`
- `accessibility/move-before-list-marker-crash.html`
- `accessibility/aria-multiselect-state.html`
- `accessibility/description-calc-native-markup-input-buttons.html`
- `accessibility/display-table-cell-causes-crash.html`
- `accessibility/dirty-descendants-ignored-ancestor-gap-crash.html`
- `accessibility/label-element-press.html`
- `accessibility/accessibility-beforematch-marker-crash.html`
- `accessibility/meter-value.html`
- `accessibility/reparent-crash.html`
- `accessibility/slider-keydown-crash.html`
- `accessibility/name-calc-aria-labelledby.html`
- `accessibility/aria-labelledby-overrides-label.html`
- `accessibility/aria-presentational-role.html`
- `accessibility/name-calc-figure.html`
- `accessibility/show-context-menu-crash.html`
- `accessibility/aria-owns-sends-notification.html`
- `accessibility/name-calc-recursive.html`
- `accessibility/form-role-updated-after-label-change.html`
- `accessibility/animation-policy-background-image.html`
- `accessibility/display-none-change.html`
- `accessibility/textarea-caret-position.html`
- `accessibility/duplicate-child-nodes.html`
- `accessibility/sparse-attributes.html`
- `accessibility/table-modification-crash.html`
- `accessibility/text-CSS-generated-content-default-action.html`
- `accessibility/show-context-menu.html`
- `accessibility/aria-hidden-updates-alldescendants.html`
- `accessibility/accname-recursive-combobox.html`
- `accessibility/textarea-selection.html`
- `accessibility/aria-list-and-listitem.html`
- `accessibility/press-works-on-text-fields.html`
- `accessibility/aria-owns.html`
- `accessibility/table-cell-for-column-and-row-crash.html`
- `accessibility/inline-text-bidi-bounds-for-range.html`
- `accessibility/presentational-elements-with-focus.html`
- `accessibility/contenteditable-selection-with-ignored-nodes.html`
- `accessibility/aria-setsize-posinset.html`
- `accessibility/aria-role-menu-with-shadow-root-parent-crashes.html`
- `accessibility/table-dynamic-properties.html`
- `accessibility/aria-owns-grid.html`
- `accessibility/scroll-to-make-visible-nested.html`
- `accessibility/hang-in-isignored.html`
- `accessibility/aria-combo-box.html`
- `accessibility/ariaControlsElements-elementInternals-with-tabs.html`
- `accessibility/element-role-mapping-focusable.html`
- `accessibility/press-works-on-control-types-pointer-events.html`
- `accessibility/image-map-update-parent-crash.html`
- `accessibility/list-with-selection.html`
- `accessibility/contenteditable-caret-position.html`
- `accessibility/clickable-with-handler-on-document-element.html`
- `accessibility/aria-owns-parentless-ancestor-cycle.html`
- `accessibility/canvas-accessibilitynodeobject.html`
- `accessibility/aria-tables.html`
- `accessibility/role-change.html`
- `accessibility/not-ignore-landmark-roles.html`
- `accessibility/image-map-usemap-removed-successive-images.html`
- `accessibility/svg-bounds.html`
- `accessibility/name-calc-control-in-label.html`
- `accessibility/contenteditable-hidden-div.html`
- `accessibility/name-calc-presentational.html`
- `accessibility/clickable.html`
- `accessibility/selection-follows-focus.html`
- `accessibility/media-controls.html`
- `accessibility/aria-modal.html`
- `accessibility/reach-and-scroll-overflow-div-without-mouse.html`
- `accessibility/table-notbody.html`
- `accessibility/default-language.html`
- `accessibility/crash-determining-aria-role-when-label-present.html`
- `accessibility/set-selection-link.html`
- `accessibility/table-row-with-aria-role.html`
- `accessibility/aria-owns-presentational-node-edge-cases.html`
- `accessibility/img-srcset-2x.html`
- `accessibility/contenteditable-table-check-causes-crash.html`
- `accessibility/clickable-with-handler-on-window.html`
- `accessibility/radio-button-title-label.html`
- `accessibility/crash-on-accessing-properties-at-initial-state.html`
- `accessibility/background-image-loaded-events.html`
- `accessibility/heading-level.html`
- `accessibility/image-map-inserted-or-removed-004.html`
- `accessibility/table-cells-with-colspan.html`
- `accessibility/accessibility-hit-test-crash.html`
- `accessibility/corresponding-control-deleted-crash.html`
- `accessibility/language-in-canvas.html`
- `accessibility/add-to-menu-list-crashes.html`
- `accessibility/main-element.html`
- `accessibility/name-calc-native-markup-input-buttons.html`
- `accessibility/aria-owns-dynamic-changes.html`
- `accessibility/crashing-a-tag-in-map.html`
- `accessibility/get-selection-images.html`
- `accessibility/input-type-range-value-change-event.html`
- `accessibility/editable-anonymous-block.html`
- `accessibility/menu-list-selection-changed.html`
- `accessibility/element-role-mapping-normal.html`
- `accessibility/contenteditable-notifications.html`
- `accessibility/inline-text-bounds-for-range-br.html`
- `accessibility/aria-relations-should-ignore-hidden-targets.html`
- `accessibility/dl-role.html`
- `accessibility/font-size-with-zoom-enabled.html`
- `accessibility/canvas-description-and-role.html`
- `accessibility/selection-change-notification-input.html`
- `accessibility/canvas-fallback-content-2.html`
- `accessibility/aria-option-role.html`
- `accessibility/text-changes-with-relations.html`
- `accessibility/parent-is-included-in-tree.html`
- `accessibility/table-remove-cell-crash.html`
- `accessibility/image-map1.html`
- `accessibility/disabled-controls-not-focusable.html`
- `accessibility/table-header-column-row.html`
- `accessibility/accname-empty-textbox-with-placeholder.html`
- `accessibility/inline-text-box-next-on-line.html`
- `accessibility/table-with-presentation-role.html`
- `accessibility/scroll-to-make-visible-main-window.html`
- `accessibility/svg-g-not-ignored.html`
- `accessibility/aria-hidden-with-elements.html`
- `accessibility/click-event.html`
- `accessibility/aria-owns-ignores-leafs.html`
- `accessibility/named-section-or-region.html`
- `accessibility/svg-g-ignored.html`
- `accessibility/image-link-inline-cont.html`
- `accessibility/createAttributeNS06-crash.html`
- `accessibility/name-calc-summary.html`
- `accessibility/name-calc-svg.html`
- `accessibility/image-map-identifier-changed-001.html`
- `accessibility/display-inline-block-crash.html`
- `accessibility/menu-list-sends-change-notification.html`
- `accessibility/img-map-text-change-crash.html`
- `accessibility/aria-owns-modal-dialog-image-map.html`
- `accessibility/image-map-aria-owns-002.html`
- `accessibility/language-attribute-and-meta-tag.html`
- `accessibility/aria-hidden.html`
- `accessibility/name-calc-visibility.html`
- `accessibility/aria1.1-combo-box.html`
- `accessibility/selection-affinity.html`
- `accessibility/selection-dom-events.html`
- `accessibility/set-selection-images.html`
- `accessibility/ellipsis-text.html`
- `accessibility/whitespace-in-name-calc.html`
- `accessibility/aria-treeitem-checkable.html`
- `accessibility/image-loaded-events.html`
- `accessibility/aria-activedescendant.html`
- `accessibility/legend.html`
- `accessibility/select-option-click.html`
- `accessibility/aria-labelledby-on-input.html`
- `accessibility/img-aria-button-alt-tag.html`
- `accessibility/image-map-with-indirect-area-crash.html`
- `accessibility/set-selection-child-offset.html`
- `accessibility/aria-grid-readonly-propagation.html`
- `accessibility/aria-meter-value.html`
- `accessibility/table-nofirstbody.html`
- `accessibility/br-element-has-correct-title.html`
- `accessibility/inline-text-textarea.html`
- `accessibility/table-with-aria-hidden-ancestor-toggle.html`
- `accessibility/chromium-only-roles.html`
- `accessibility/children-changed-in-canvas.html`
- `accessibility/image-map-inserted-or-removed-003.html`
- `accessibility/svg-image.html`
- `accessibility/idref-newlines.html`
- `accessibility/native-slider-synthesized-events-on-action.html`
- `accessibility/aria-owns-crash.html`
- `accessibility/removed-anonymous-block-child-causes-crash.html`
- `accessibility/listitem-presentation-inherited.html`
- `accessibility/details-summary-crash.html`
- `accessibility/image-map-usemap-changed-001.html`
- `accessibility/input-date-time-default-action.html`
- `accessibility/image-map-inserted-or-removed-002.html`
- `accessibility/inline-continuations.html`
- `accessibility/input-type-range-value-change.html`
- `accessibility/button-press-action.html`
- `accessibility/first-letter-text-transform.html`
- `accessibility/scroll-marker-pseudo-element-reparent-crash.html`
- `accessibility/description-calc-inputs.html`
- `accessibility/scroll-window-horiz-sends-notification.html`
- `accessibility/table-row-role-crash.html`
- `accessibility/table-cell-spans.html`
- `accessibility/computed-text-with-height-0.html`
- `accessibility/aria-owns-deferred-parent-restoration.html`
- `accessibility/aria-labelledby-overrides-aria-labeledby.html`
- `accessibility/link-inside-label.html`
- `accessibility/readonly.html`
- `accessibility/text-change-notification.html`
- `accessibility/ariaControlsElements-with-tabs.html`
- `accessibility/long-text.html`
- `accessibility/table-with-rules.html`
- `accessibility/table-column-track-merging.html`
- `accessibility/name-calc-button-inside-option.html`
- `accessibility/table-one-cell.html`
- `accessibility/listbox-enabled-states.html`
- `accessibility/crash-with-noelement-selectbox.html`
- `accessibility/input-type-text-caret-position.html`
- `accessibility/aria-disabled.html`
- `accessibility/aria-row-name.html`
- `accessibility/aria-roles.html`
- `accessibility/ariaControlsElements.html`
- `accessibility/input-image-alt.html`
- `accessibility/aria-owns-radio-button-group-removal.html`
- `accessibility/description-calc-ariaDescribedByElements.html`
- `accessibility/aria-orientation.html`
- `accessibility/display-contents.html`
- `accessibility/selection-change-notification-aria-textbox.html`
- `accessibility/image-map-usemap-changed-002.html`
- `accessibility/secure-textfield-title-ui.html`
- `accessibility/div-within-anchors-causes-crash.html`
- `accessibility/multiselect-list-reports-active-option.html`
- `accessibility/disabled-not-selectable.html`
- `accessibility/svg-is-part-of-same-line.html`
- `accessibility/description-calc-summary.html`
- `accessibility/adopt-node-causes-crash.html`
- `accessibility/continuation4.html`
- `accessibility/computed-name.html`
- `accessibility/option-aria-checked.html`
- `accessibility/scroll-to-make-visible-nested-2.html`
- `accessibility/name-calc-aria-label.html`
- `accessibility/aria-slider-value.html`
- `accessibility/insert-selected-option-into-select-causes-crash.html`
- `accessibility/textbox-role-on-contenteditable-crash.html`
- `accessibility/aria-labelledby-overrides-aria-label.html`
- `accessibility/element-internals-role.html`
- `accessibility/name-calc-aria-hidden.html`
- `accessibility/parent-element-of-detached-object-crash.html`
- `accessibility/table-headers.html`
- `accessibility/menu-list-popup-reuses-objects.html`
- `accessibility/animated-image-loaded-events.html`
- `accessibility/color-well.html`
- `accessibility/selection-change-notification-statictext.html`
- `accessibility/is-ignored-change-sends-notification.html`
- `accessibility/bounds-calc.html`
- `accessibility/aria-owns-focus-inside-aria-hidden.html`
- `accessibility/image-map2.html`
- `accessibility/aria-owns-hidden-owner.html`
- `accessibility/image-loaded-crash.html`

</details>

### Regressions: Passed

804 tests ran as expected, 6 didn't: 6 of them also fail without the feature.

Ran 2026-12-26 06:40 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

907 tests: 793 passed, 97 skipped, 11 expected failures, 6 known failures.

#### Didn't pass or didn't run

- `accessibility/inline-text-input.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  Demonstrates that accessible inline text boxes can be found within an input type=text.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  FAIL axInlineTextBox.role should be AXRole: AXInlineTextBox. Was AXRole: AXGenericContainer.
  FAIL axInlineTextBox.name should be Value. Was .
  PASS successfullyParsed is true
  TEST COMPLETE</pre>

  </details>
- `accessibility/spelling-markers.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Spelling markers should be reported in input text fields.
    assert_equals: expected 1 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/role-attribute.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  Explicit Item 1
  Explicit Item 2
  Explicit Item 3
  Implicit Item 1
  Implicit Item 2
  Implicit Item 3
  Explicit Option 1
  Explicit Option 2
  Implicit Option 1
  Implicit Option 2
  Explicit dropdown 1
  Explicit dropdown 2
  Implicit dropdown 1
  Implicit dropdown 2
  This tests that the role attribute is not missed.</pre>

  </details>
- `accessibility/native-select-activedescendant.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] An active descendant should be exposed on the menu list popup when an option is selected and the select element is focused.
    assert_equals: expected 1 but got 2
  [FAIL] An active descendant should not be exposed on the menu list popup when the select element is not focused.
    assert_equals: expected 1 but got 2
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/interaction/focus/sequential-focus-navigation-starting-point.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Focus navigation starting point should be used when it&#39;s a descendant of the focused element.
    assert_equals: Forwards sequential focus navigation should go to BUTTON#button2 expected Element node &lt;button data-next=&quot;&quot; id=&quot;button2&quot; tabindex=&quot;0&quot;&gt;button 2&lt;/... but got Element node &lt;button data-prev=&quot;&quot; id=&quot;button1&quot; tabindex=&quot;0&quot;&gt;button 1&lt;/...
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/input-file-causes-crash.html`: **known failure** (CRASH CRASH CRASH CRASH). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [50880:50824:1225/221305.584:FATAL:third_party\blink\renderer\platform\wtf\casting.h:139] Check failed: IsA&lt;Derived&gt;(from). 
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
  STDERR: 	blink_modules!blink::WebAXObject::GetName [0x7ffebe1147a7+e7]</pre>

  </details>
- `accessibility/show-context-menu-shadowdom.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT CRASH PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] can use accessibility to show context menu on element that&#39;s obscured behind another
    Cannot read properties of undefined (reading &#39;role&#39;)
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
- `external/wpt/html/interaction/focus/document-level-focus-apis/document-has-system-focus.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/html/interaction/focus/the-autofocus-attribute/update-the-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] &quot;Flush autofocus candidates&quot; should be happen before a scroll event and animation frame callbacks
    assert_array_equals: scroll,animationFrame lengths differ, expected array [&quot;autofocus&quot;, &quot;scroll&quot;, &quot;animationFrame&quot;] length 3, got [&quot;scroll&quot;, &quot;animationFrame&quot;] length 2
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/slot-poison.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000002FC021100A8 URL: about:blank?reset-web-test</pre>

  </details>
- `accessibility/customizable-select-option-hidden-text-replaced-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [51380:54972:1225/221359.589:FATAL:third_party\blink\renderer\modules\accessibility\ax_object_cache_impl.cc:4706] DCHECK failed: !ax_object-&gt;IsMissingParent(). Tree update: kChildrenChanged on &quot;GenericContainer&quot; axid#5178 &lt;slot&gt; needsToUpdateCachedValues inUserAgentShadowRoot:&lt;option.dirty#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 isMissingParent missingLayout inLabelOrDesc
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffefd186195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffefd160e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffefcfbeb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffefcfbea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffefcf8956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffefcf88bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_modules!blink::AXObjectCacheImpl::FireTreeUpdatedEventForAXID [0x7ffebdae1c29+689]
  STDERR: 	blink_modules!blink::AXObjectCacheImpl::ProcessCleanLayoutCallbacks [0x7ffebdad7180+350]
  STDERR: 	blink_modules!blink::AXObjectCacheImpl::CommitAXUpdates [0x7ffebdad4113+4d3]
  STDERR: 	blink_modules!blink::AXObjectCacheImpl::FlushLifecycleAndCommitAXUpdates [0x7ffebdab78d8+1c8]
  STDERR: 	blink_modules!blink::AXObjectCacheImpl::UpdateAXForAllDocuments [0x7ffebdab7cb7+127]
  STDERR: 	content_shell!content::AccessibilityController::AccessibleElementById [0x7ff6cdb4ffff+3f] (o:\content\web_test\renderer\accessibility_controller.cc:290)</pre>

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
- `accessibility/customizable-select-option-element-removed-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: FAIL CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [36976:47980:1225/221322.540:FATAL:third_party\blink\renderer\modules\accessibility\ax_relation_cache.cc:465] DCHECK failed: false. Unowned child should have natural parent:
  STDERR: * Child: &quot;GenericContainer&quot; axid#5584 &lt;slot&gt; inUserAgentShadowRoot:&lt;option#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=2 missingLayout inLabelOrDesc
  STDERR: * Actual parent: &quot;MenuListOption&quot; axid#5585 &lt;option#opt&gt; focusable hasShadowRoot inMenuList isHiddenViaCSS #children=1 hasDirtyDescendants missingLayout inLabelOrDesc
  STDERR: * Natural ax parent: &lt;AXObject nullptr&gt;
  STDERR: * Natural dom parent: null #0
  STDERR: * Owners to update:
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffefd186195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffefd160e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffefcfbeb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffefcfbea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffefcf8956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffefcf88bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_modules!blink::AXRelationCache::IsAriaOwned [0x7ffebdb595d2+942]</pre>

  </details>
- `accessibility/scroll-containers.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT CRASH PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Test scroll container APIs.
    assert_true: expected true got undefined
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/aria-combo-box-with-delay-add.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT CRASH PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] An option with an activedescendant pointing to it is selected.
    assert_true: Combo box should be focused. expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/customizable-select-option-text-replaced-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [52324:52396:1225/221247.098:FATAL:third_party\blink\renderer\modules\accessibility\ax_relation_cache.cc:465] DCHECK failed: false. Unowned child should have natural parent:
  STDERR: * Child: &quot;GenericContainer&quot; axid#305 &lt;slot&gt; childCachedValuesNeedUpdate inUserAgentShadowRoot:&lt;option#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 missingLayout
  STDERR: * Actual parent: &quot;MenuListOption&quot; axid#306 &lt;option#opt&gt; focusable hasShadowRoot inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 hasDirtyDescendants missingLayout
  STDERR: * Natural ax parent: &lt;AXObject nullptr&gt;
  STDERR: * Natural dom parent: null #0
  STDERR: * Owners to update:
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffefd186195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffefd160e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffefcfbeb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffefcfbea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffefcf8956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffefcf88bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_modules!blink::AXRelationCache::IsAriaOwned [0x7ffebdb595d2+942]</pre>

  </details>
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/multiple-legends-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-float-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-role-group-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/close-watcher/basic.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/event-properties.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/esc-key/not-user-activation.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/inside-event-listeners.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/esc-key/keyup.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/esc-key/keydown.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/esc-key/synthetic-keyboard-event.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/esc-key/keypress.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/iframes/dialog-cross-origin-ynyn.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/iframes/dialog-same-origin-ynn.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/iframes/dialog-cross-origin-nn.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/frame-removal.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/flexbox-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-role-presentation-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/aria-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/interaction/focus/focus-02.html`: **skipped**. Chromium's NeverFixTests skips it (`external/wpt/html/interaction/focus/focus-02.html [ Skip ]`)
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/baseline-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-abspos-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-child-visibility-hidden-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/title-attribute-and-empty-legend-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/role-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/shadow-dom-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-role-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/grid-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/close-watcher/iframes/dialog-same-origin-nn.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-child-display-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-appearance-none-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-visibility-collapse-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/fieldset-div-display-contents-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-fieldset-element/accessibility/legend-visibility-collapse-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/close-watcher/iframes/dialog-same-origin-ynyn.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/abortsignal.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yy.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yn.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-destroy-n.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyyn-dialog.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-activate.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yyy-CloseWatcher-dialog-popover.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyn-popovers.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/ynn-dialog.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yn-activate.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nnn-dialog.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yyy-activate-CloseWatcher-dialog-popover.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/y.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yy.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yyy.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/y.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yyy.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nnn-CloseWatcher.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yyn.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/y-preventDefault-consume-transient-activation.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyn.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyyyn-dialog.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-activate-preventDefault.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nnn-popovers.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/ynn-CloseWatcher.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yyy-popovers.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nn-activate-CloseWatcher.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-activate-preventDefault.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-destroy-n.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/y-preventDefault-consume-transient-activation.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nnn-CloseWatcher-dialog-popover.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/ny-activate-preventDefault.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/ny.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nynn-destroy.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyyn-CloseWatcher.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/y-dialog-disconnected.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nynn.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nynn.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nn-activate-dialog.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/ny.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-activate.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nn-dialog.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-closerequest-n.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nn-CloseWatcher.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yyn.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/y-popover-disconnected.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nynn-destroy.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yn-activate.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyn.html?CloseWatcher`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/ny-activate-preventDefault.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/nyyyn-CloseWatcher.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/yn.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/iframes/dialog-cross-origin-ynn.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/close-watcher/user-activation/n-closerequest-n.html?dialog`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>793 passed</summary>

- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-willvalidate.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-nested-legend.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-001.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-validity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/remove-child-with-focused-disabled-legend-control-crash.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-validationmessage.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/HTMLFieldSetElement.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-002.xhtml`
- `external/wpt/html/semantics/forms/the-fieldset-element/fieldset-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-fieldset-element/disabled-003.html`
- `external/wpt/html/semantics/forms/the-label-element/labels-live-attribute-changes.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-noninteractive-labelable-content.html`
- `external/wpt/html/semantics/forms/the-label-element/labels-live-label-removal.html`
- `external/wpt/html/semantics/forms/the-label-element/label-attributes.sub.html`
- `external/wpt/html/semantics/forms/the-label-element/label-inside-anchor.html`
- `external/wpt/html/semantics/forms/the-label-element/disabled-labeled-control.html`
- `external/wpt/html/semantics/forms/the-label-element/forward-focus-to-associated-element.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-interactive-content.html`
- `external/wpt/html/semantics/forms/the-label-element/proxy-click-to-associated-element.html`
- `external/wpt/html/semantics/forms/the-label-element/move-label-into-form-and-then-move-form-into-ancestor-crash.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-noninteractive-unlabelable-content.html`
- `external/wpt/html/semantics/forms/the-label-element/control-active-with-multiple-clicks.html`
- `external/wpt/html/semantics/forms/the-label-element/labelable-elements.html`
- `external/wpt/html/semantics/forms/the-label-element/move-form-associated-element-into-label-crash.html`
- `external/wpt/html/semantics/forms/the-label-element/label-forwarded-click-pointer-properties.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/disabled.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/focus-autofocus.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-indeterminate.window.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/valid-invalid-fieldset-disconnected.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/valid-invalid.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-radio.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-after-clone.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/placeholder-shown-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir01.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/required-optional-hidden.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/inrange-outofrange.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/readwrite-readonly-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/readwrite-readonly.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/inrange-outofrange-time-reversed.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-radio-group-invalidation.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/link.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir-dynamic.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/invalid-after-clone.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/focus.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/checked-002.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/required-optional.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir-bdi-dynamic-ancestor.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/indeterminate-radio-group.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/enabled.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/inrange-outofrange-type-change.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/input-checkbox-switch.window.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/dir-html-input-dynamic-text.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/active-disabled.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/default.html`
- `external/wpt/html/semantics/selectors/pseudo-classes/autofill.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/wraps-in-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/does-not-ascend-out-of-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/vertical/does-not-wrap-in-orthogonal-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-outside-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/moves-to-previous-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/does-not-wrap-in-orthogonal-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/does-not-ascend-out-of-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/wraps-in-axis.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/horizontal/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/wraps-successfully-complex-case.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-only-one-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-wrap-when-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/skips-non-focusgroup-subtree.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/wraps-successfully.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/skips-root-focusgroup-complex-case.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/skips-root-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/moves-to-previous-item-and-skips-focusable-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-only-one-item-and-wraps.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-on-non-focusgroup-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/backward-navigation/does-not-move-when-on-focusgroup-root.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/nested-focusgroup-is-item-of-parent.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-on-focusgroup-root.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/moves-to-next-item-and-skips-non-focusable.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-only-one-item-and-wraps.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/moves-to-next-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/vertical-writing-mode.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/rtl-wraps-correctly.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/horizontal/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/horizontal/rtl-inline-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/horizontal/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-on-non-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-only-one-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-wrap-when-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/wraps-successfully.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/rtl-direction-reverses-inline.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/mixed-ltr-rtl-visual-order.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/does-not-move-when-outside-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/vertical/moves-when-only-current-axis-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/forward-navigation/vertical/does-not-move-when-axis-not-supported.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-owner.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/focusgroupstart-basic.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-item-elementinternals.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-inner-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/idl-reflection-v2.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-top-layer.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-dialog-excluded.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/css-table-not-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/non-table.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/css-table.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/relayout-before-navigation.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/col-wrap-and-row-flow.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/colspan.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/rowspan.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/simple-case.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/row-wrap-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/col-wrap-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/row-wrap-and-col-flow.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/col-flow-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/does-not-wrap-or-flow.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/wraps-in-both-axes.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/moves-across-table-sections.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/grid-grammar-conflicts.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/empty-spaces.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/row-flow-only.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/simple-case-with-non-focusable-cell-in-the-center.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/grid-navigation/flows-in-both-axes.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/home-end-keys.optional.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/feed-role-inference-owner.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/radiogroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/toolbar.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/none.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/listbox.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/menu.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/tablist.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/menubar.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-tokens/grid.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/opt-out-barriers/none-opt-out-direct-child.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/opt-out-barriers/none-creates-barriers.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/opt-out-barriers/complex-nested-opt-out.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/explicit-visual-reordering.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/nested-containers.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/simple-mixed.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/partial-reordering.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/flex-visual-order-basic.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/reading-flow-navigation/fallback-to-dom-order.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-dynamic-exclusion.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-with-explicit-optout.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-scrollable-container.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-tab-escape.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/nested-focusgroups.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/memory-behavior.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-tab-escape-adjacency.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-text.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-range.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-with-priority.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/dynamic-changes.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-multi-tab-stop.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-textarea.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/guaranteed-tab-stop-priority.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/segment-barrier-tabindex-minus1.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/focusgroup-segments.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/tabindex-minus-one-tab-escape.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-contenteditable.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/empty-and-non-focusable.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-multiple-in-segment.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-only-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-nested-focusgroup.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-select.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/tabindex-minus-one-home-end.optional.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/basic-tab-behavior.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-radio.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/focusgroupstart-shadow-tabindex.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/sequential-navigation/directional-input-handler-number.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-item-elementinternals-nested.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/feed-role-inference-item.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/idl-reflection.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/shadow/shadow-nested-scope.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/shadow/shadow-items-basic.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/shadow/shadow-reattach.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-popover-invoker.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/simple-descendant-test.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/wrapping-with-descendants.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/deeply-nested-items.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/various-element-types.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/descendant-navigation/mixed-content-navigation.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/focusgroupstart-tree-pattern.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/feed-navigation.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-first-requirement.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-children.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/focusgroupstart-scope-owners.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/none-anywhere-opts-out.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/untraversable-tabindex-minus-one.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-item-elementinternals-owner-implied.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/top-layer-popover-excluded.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/ax-role-inference-owner-elementinternals.html`
- `external/wpt/html/interaction/focus/focusgroup/tentative/behavior-token-anywhere.html`
- `external/wpt/html/interaction/focus/focus-01.html`
- `external/wpt/html/interaction/focus/composed.window.html`
- `external/wpt/html/interaction/focus/focus-keyboard-js.html`
- `external/wpt/html/interaction/focus/focus-after-attach-shadow-crash.html`
- `external/wpt/html/interaction/focus/document-level-focus-apis/document-level-apis.html`
- `external/wpt/html/interaction/focus/focus-input-type-switch.html`
- `external/wpt/html/interaction/focus/tab-table-caption.html?caption-side=top`
- `external/wpt/html/interaction/focus/chrome-object-tab-focus-bug.html`
- `external/wpt/html/interaction/focus/focus-selection.html`
- `external/wpt/html/interaction/focus/setSequentialFocusStartingPoint.tentative.html`
- `external/wpt/html/interaction/focus/focus-file-input.html`
- `external/wpt/html/interaction/focus/focus-management/focus-event-targets-simple.html`
- `external/wpt/html/interaction/focus/focus-management/focus-event-view.html`
- `external/wpt/html/interaction/focus/focus-management/focus-events.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-after-disabled.html`
- `external/wpt/html/interaction/focus/processing-model/textarea-scroll-selection.html`
- `external/wpt/html/interaction/focus/processing-model/focusVisible.html`
- `external/wpt/html/interaction/focus/processing-model/preventScroll-nested-scroll-elements.html`
- `external/wpt/html/interaction/focus/processing-model/preventScroll-textarea.html`
- `external/wpt/html/interaction/focus/processing-model/focus-already-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/scrollTo-origin-after-focus.html`
- `external/wpt/html/interaction/focus/processing-model/focus-fixup-rule-disabled.tentative.html`
- `external/wpt/html/interaction/focus/processing-model/legend.html`
- `external/wpt/html/interaction/focus/processing-model/focus-delegatesFocus-already-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/blur-non-focusable.html`
- `external/wpt/html/interaction/focus/processing-model/focus-delegatesFocus-descendant-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/preventScroll.html`
- `external/wpt/html/interaction/focus/processing-model/focus-fixup-rule-one-no-dialogs.html`
- `external/wpt/html/interaction/focus/processing-model/focus-delegatesFocus-scroller-already-focused-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/legend-focusable.html`
- `external/wpt/html/interaction/focus/processing-model/focus-not-focusable-no-scroll.html`
- `external/wpt/html/interaction/focus/processing-model/focusVisible-already-focused.html`
- `external/wpt/html/interaction/focus/processing-model/focus-after-preventScroll-focus-no-scroll.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-negative.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-default-value.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-positive.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-order.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter-frame.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-zero.html`
- `external/wpt/html/interaction/focus/tab-table-caption.html?caption-side=bottom`
- `external/wpt/html/interaction/focus/focused-element-move-documents-crash.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/queue-non-focusable.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first-when-later-but-before.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/not-on-first-task.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-in-not-fully-active-document.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/focusable-area-in-top-document.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/no-cross-origin-autofocus.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-top.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/no-sandboxed-automatic-features.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/skip-not-fully-active.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/no-autofocus-on-changing-input-type.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/spin-by-blocking-style-sheet.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-dialog.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-empty.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first-reconnected.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-removed-target.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first-when-later.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-area.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/same-origin-autofocus.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/skip-another-top-level-browsing-context.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-nonexistent.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/supported-elements.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/first.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-not-processed-when-top-document-has-focused-element.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/document-with-fragment-valid.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/autofocus-on-stable-document.html`
- `external/wpt/html/interaction/focus/the-autofocus-attribute/skip-non-focusable.html`
- `external/wpt/html/interaction/focus/tabindex-focus-flag.html`
- `external/wpt/html/interaction/focus/anchor-element-focus-ring.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-removal-variants.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-moveBefore.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-cancelled-by-focus-update.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-iframe.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-timing.tentative.html`
- `external/wpt/html/interaction/focus/focusreset/focusreset-basic.tentative.html`
- `external/wpt/css/css-display/reading-flow/reading-order-invalid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-grid-lanes-computed.tentative.html`
- `external/wpt/css/css-display/reading-flow/reading-order-valid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-grid-lanes-valid.tentative.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-computed.html`
- `external/wpt/css/css-display/reading-flow/reading-order-computed.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-valid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-invalid.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested-fallback.html`
- `external/wpt/shadow-dom/focus-navigation/menu/tentative/focus-menu-elements.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-navigation-scroller-delegatesFocus.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-navigation-scroller-tabindex.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-scroller-layout-update.html`
- `external/wpt/shadow-dom/focus-navigation/tentative/focus-navigation-scroller-interactive-child.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-shadow-in-fallback.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested.html`
- `external/wpt/shadow-dom/focus-navigation/focus-negative-tabindex-at-end-of-shadow-tree.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-018.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-016.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-fixed-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-row-vertical-rl-rtl.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-020.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-row-vertical-rl-rtl.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-007.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-005.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-009.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-002.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-reading-order-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-006.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-visual-fragmentation.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-absolute-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-visual-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-010.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-focusable-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-001.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-003.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-overlapping-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-columns.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-006.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-full-width-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-position-absolute.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row-fill-reverse-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-focusable-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-fixed-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-017.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-iframe.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-012.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-on-shadow-host.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-fragmented-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/simplified-layout.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-owning-seed-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-absolute-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-row-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/carousel-grid-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-007.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-display-contents.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-negative-margin-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dense-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-fixed-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-across-scopes.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-014.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-011.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-004.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/source-order-invalid.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-position-fixed.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-fragmented-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-pseudo-elements.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-nested-grids.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-dense-column-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-initial-column-vertical-rl-rtl.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-auto-flow-reading-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-columns-fragmentation.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-010.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-absolute-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-001.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-002.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/source-order-valid.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-rows.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-slots.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column-fill-reverse-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-004.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-021.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-non-owning-seed-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-visual-wrapped-fragmentation.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row-track-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-full-width-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-008.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-015.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-fragmented-fixed-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-negative-margin-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/flex-flow.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-auto-placement-column-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-008.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-019.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/normal.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-overlapping-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-column-fill-reverse.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-003.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-row-reading-flow-011.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-order-with-popover.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-spanning-auto-placement-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-column-reading-flow-013.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-descendants-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dense-column.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/reading-flow/grid-lanes-cross-track-reading-flow-oof-dynamic-absolute-row.tentative.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested-delegatesFocus.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-web-component-radio.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-with-tabindex.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-fallback-default-tabindex.html`
- `external/wpt/shadow-dom/focus-navigation/delegatesFocus-highlight-sibling.html`
- `external/wpt/shadow-dom/focus-navigation/focus-unassignable-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-nested-slots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-nested-2levels.html`
- `external/wpt/shadow-dom/focus-navigation/focus-reverse-unassigned-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-nested-unassignable-slots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-radio-group-shadow-roots.html`
- `external/wpt/shadow-dom/focus-navigation/focus-reverse-unassignable-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-with-delegatesFocus.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-shadow-in-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slots-in-slot.html`
- `external/wpt/shadow-dom/focus-navigation/focus-with-negative-index.html`
- `external/wpt/shadow-dom/focus-navigation/focus-navigation-slot-fallback.html`
- `accessibility/accessibility-object-detached.html`
- `accessibility/svg-table-role-change-detach-crash.html`
- `accessibility/name-calc-control-in-label.html`
- `accessibility/name-calc-figure.html`
- `accessibility/selection-change-notification-input.html`
- `accessibility/heading-level.html`
- `accessibility/disabled-not-selectable.html`
- `accessibility/textbox-role-on-contenteditable-crash.html`
- `accessibility/clickable-with-handler-on-document-element.html`
- `accessibility/draw-element-with-drawable-and-non-drawable.html`
- `accessibility/crash-determining-aria-role-when-label-present.html`
- `accessibility/element-role-mapping-focusable.html`
- `accessibility/svg-path-crash.html`
- `accessibility/contenteditable-selection.html`
- `accessibility/image-link.html`
- `accessibility/aria-hidden-hides-all-elements.html`
- `accessibility/reach-and-scroll-overflow-div-without-mouse.html`
- `accessibility/language-meta-tag-dynamically-changing.html`
- `accessibility/ariaControlsElements.html`
- `accessibility/table-caption.html`
- `accessibility/selection-change-notification-on-selection-removed.html`
- `accessibility/image-map1.html`
- `accessibility/aria-multiselect-state.html`
- `accessibility/table-remove-cell-crash.html`
- `accessibility/div-within-anchors-causes-crash.html`
- `accessibility/table-dynamic-properties.html`
- `accessibility/image-loaded-events.html`
- `accessibility/listbox-enabled-states.html`
- `accessibility/aria-owns-hidden-owner.html`
- `accessibility/aria-labelledby-overrides-label.html`
- `accessibility/set-selection-child-offset.html`
- `accessibility/move-before-list-marker-crash.html`
- `accessibility/aria-checkbox-sends-notification.html`
- `accessibility/image-map2.html`
- `accessibility/presentation-owned-elements.html`
- `accessibility/focusable-span.html`
- `accessibility/contenteditable-notifications.html`
- `accessibility/clickable-with-handler-on-body.html`
- `accessibility/img-alt-tag-only-whitespace.html`
- `accessibility/main-element.html`
- `accessibility/contenteditable-table-check-causes-crash.html`
- `accessibility/description-calc-aria-describedby.html`
- `accessibility/scroll-to-make-visible-nested.html`
- `accessibility/first-letter-text-transform.html`
- `accessibility/image-inside-link.html`
- `accessibility/nochildren-elements.html`
- `accessibility/aria-hidden-update.html`
- `accessibility/inline-text-word-boundary-causes-crash.html`
- `accessibility/continuation2.html`
- `accessibility/scroll-to-make-visible-main-window.html`
- `accessibility/scroll-to-make-visible-with-subfocus.html`
- `accessibility/appearance-affects-role.html`
- `accessibility/inline-text-changes.html`
- `accessibility/svg-is-part-of-same-line.html`
- `accessibility/createAttributeNS06-crash.html`
- `accessibility/aria-owns-modal-dialog-image-map.html`
- `accessibility/svg-image.html`
- `accessibility/ellipsis-text.html`
- `accessibility/language-attribute-and-meta-tag.html`
- `accessibility/duplicate-child-nodes.html`
- `accessibility/canvas-fallback-content-2.html`
- `accessibility/aria-labelledby-overrides-aria-labeledby.html`
- `accessibility/draw-focus-if-needed.html`
- `accessibility/aria-owns-radio-button-group-removal.html`
- `accessibility/idref-newlines.html`
- `accessibility/css-styles.html`
- `accessibility/aria-modal.html`
- `accessibility/accessibility-beforematch-marker-crash.html`
- `accessibility/label-element-press.html`
- `accessibility/listitem-presentation-inherited.html`
- `accessibility/selection-change-notification-textarea.html`
- `accessibility/input-type-range-value-change.html`
- `accessibility/named-section-or-region.html`
- `accessibility/description-calc-table-caption.html`
- `accessibility/children-changed-in-canvas.html`
- `accessibility/long-text.html`
- `accessibility/input-date-time-default-action.html`
- `accessibility/table-with-hidden-head-section.html`
- `accessibility/canvas-fallback-content-labels.html`
- `accessibility/aria-presentational-role.html`
- `accessibility/description-calc-native-markup-input-buttons.html`
- `accessibility/table-headers.html`
- `accessibility/aria-readonly.html`
- `accessibility/language-in-canvas.html`
- `accessibility/aria-activedescendant.html`
- `accessibility/color-changed.html`
- `accessibility/aria-meter-value.html`
- `accessibility/aria-row-name.html`
- `accessibility/display-inline-block-crash.html`
- `accessibility/aria-owns-parentless-ancestor-cycle.html`
- `accessibility/svg-g-not-ignored.html`
- `accessibility/aria-role-menu-with-shadow-root-parent-crashes.html`
- `accessibility/aria-labelledby-elements-reflection.html`
- `accessibility/name-calc-summary.html`
- `accessibility/native-slider-synthesized-events-on-action.html`
- `accessibility/details-summary-crash.html`
- `accessibility/animation-policy-background-image.html`
- `accessibility/aria-owns-deferred-parent-restoration.html`
- `accessibility/aria-owns-focus-inside-aria-hidden.html`
- `accessibility/add-to-menu-list-crashes.html`
- `accessibility/select-option-click.html`
- `accessibility/draw-element-image-figure.html`
- `accessibility/name-calc-presentational.html`
- `accessibility/role-hidden-element.html`
- `accessibility/name-calc-aria-labelledby.html`
- `accessibility/is-ignored-change-sends-notification.html`
- `accessibility/legend.html`
- `accessibility/aria1.1-combo-box.html`
- `accessibility/corresponding-control-deleted-crash.html`
- `accessibility/aria-toggle-button-with-title.html`
- `accessibility/aria-owns-finalizing-tree-dirty-relation-cache.html`
- `accessibility/role-change.html`
- `accessibility/image-link-inline-cont.html`
- `accessibility/scroll-window-horiz-sends-notification.html`
- `accessibility/br-element-has-correct-title.html`
- `accessibility/aria-owns-dynamic-changes-2.html`
- `accessibility/aria-option-role.html`
- `accessibility/aria-slider-value.html`
- `accessibility/contenteditable-selection-with-ignored-nodes.html`
- `accessibility/selection-change-notification-aria-textbox.html`
- `accessibility/multiselect-list-reports-active-option.html`
- `accessibility/input-mixed.html`
- `accessibility/hidden-document-lang-change-on-removed-form-crash.html`
- `accessibility/platform-name.html`
- `accessibility/name-calc-native-markup-input-buttons.html`
- `accessibility/aria-owns-grid.html`
- `accessibility/table-one-cell.html`
- `accessibility/computed-text-with-height-0.html`
- `accessibility/image-map-inserted-or-removed-002.html`
- `accessibility/whitespace-in-name-calc.html`
- `accessibility/ariaControlsElements-with-tabs.html`
- `accessibility/text-CSS-generated-content-default-action.html`
- `accessibility/scroll-marker-pseudo-element-reparent-crash.html`
- `accessibility/canvas-fallback-content.html`
- `accessibility/dimensions-include-descendants.html`
- `accessibility/radio-button-title-label.html`
- `accessibility/aria-labelledby-on-input.html`
- `accessibility/presentational-elements-with-focus.html`
- `accessibility/table-with-th-role-gridcell-crash.html`
- `accessibility/aria-checkbox-checked.html`
- `accessibility/description-calc-inputs.html`
- `accessibility/form-role-updated-after-label-change.html`
- `accessibility/show-context-menu.html`
- `accessibility/aria-slider-increment-decrement.html`
- `accessibility/animated-image-loaded-events.html`
- `accessibility/aria-controls.html`
- `accessibility/press-works-on-control-types-pointer-events.html`
- `accessibility/display-contents.html`
- `accessibility/image-map-usemap-removed-crash.html`
- `accessibility/aria-controls-with-tabs.html`
- `accessibility/option-aria-checked.html`
- `accessibility/name-calc-button-inside-option.html`
- `accessibility/title-ui-element-correctness.html`
- `accessibility/image-map-identifier-changed-001.html`
- `accessibility/option-removed-from-shadow-dom-crash.html`
- `accessibility/canvas-accessibilitynodeobject.html`
- `accessibility/table-with-rules.html`
- `accessibility/table-with-presentation-role.html`
- `accessibility/inline-text-box-next-on-line.html`
- `accessibility/table-cells-with-colspan.html`
- `accessibility/image-map-usemap-removed-successive-images.html`
- `accessibility/set-selection-whitespace.html`
- `accessibility/updating-attribute-in-table-causes-crash.html`
- `accessibility/input-type-password-value-and-selection.html`
- `accessibility/nested-layout-crash.html`
- `accessibility/table-row-with-aria-role.html`
- `accessibility/table-destroyed-crash.html`
- `accessibility/first-letter-text-transform-causes-crash.html`
- `accessibility/adjacent-continuations-cause-assertion-failure.html`
- `accessibility/name-calc-ariaLabelledByElements.html`
- `accessibility/display-table-cell-causes-crash.html`
- `accessibility/set-selection-link.html`
- `accessibility/disabled-controls-not-focusable.html`
- `accessibility/table-with-aria-role.html`
- `accessibility/ariaActiveDescendantElement.html`
- `accessibility/slider-keydown-crash.html`
- `accessibility/focusable-div.html`
- `accessibility/multiple-text-nodes.html`
- `accessibility/selection-dom-events.html`
- `accessibility/calling-accessibility-methods-with-pending-layout-causes-crash.html`
- `accessibility/inline-text-change-style.html`
- `accessibility/aria-disabled.html`
- `accessibility/computed-name.html`
- `accessibility/presentational-leaf.html`
- `accessibility/menu-list-selection-changed.html`
- `accessibility/scroll-to-make-visible-nested-2.html`
- `accessibility/press-works-on-control-types.html`
- `accessibility/insert-selected-option-into-select-causes-crash.html`
- `accessibility/scroll-window-sends-notification.html`
- `accessibility/menu-list-sends-change-notification.html`
- `accessibility/computed-role.html`
- `accessibility/font-changed.html`
- `accessibility/anonymous-render-block-in-continuation-causes-crash.html`
- `accessibility/button-press-action.html`
- `accessibility/shadow-dom-detached-crash.html`
- `accessibility/aria-owns-deferred-restore-cycle-check.html`
- `accessibility/removed-continuation-element-causes-crash.html`
- `accessibility/continuation.html`
- `accessibility/svg-g-ignored.html`
- `accessibility/aria-hidden-with-elements.html`
- `accessibility/css-generated-content.html`
- `accessibility/name-calc-aria-owns.html`
- `accessibility/table-with-empty-thead-causes-crash.html`
- `accessibility/image-map-update-parent-crash.html`
- `accessibility/animation-policy.html`
- `accessibility/aria-grid-readonly-propagation.html`
- `accessibility/interest-for.html`
- `accessibility/block-in-inline.html`
- `accessibility/aria1.1-combo-box-with-delay.html`
- `accessibility/contenteditable-caret-position.html`
- `accessibility/crash-with-noelement-selectbox.html`
- `accessibility/selection-states.html`
- `accessibility/aria-treeitem-checkable.html`
- `accessibility/input-type-range-value-change-event.html`
- `accessibility/aria-tables.html`
- `accessibility/aria-owns-crash.html`
- `accessibility/text-changes-with-relations.html`
- `accessibility/readonly.html`
- `accessibility/input-type-range-aria-value.html`
- `accessibility/aria-flowto.html`
- `accessibility/aria-setsize-posinset.html`
- `accessibility/meter-value.html`
- `accessibility/contenteditable-hidden-div.html`
- `accessibility/name-calc-svg.html`
- `accessibility/textarea-caret-position.html`
- `accessibility/table-with-aria-hidden-ancestor-toggle.html`
- `accessibility/img-srcset-1x.html`
- `accessibility/continuation4.html`
- `accessibility/document-element-display-none-crash.html`
- `accessibility/name-calc-img.html`
- `accessibility/set-selection-images.html`
- `accessibility/aria-owns.html`
- `accessibility/inline-continuations.html`
- `accessibility/dl-role.html`
- `accessibility/aria-labelledby-stay-within.html`
- `accessibility/element-internals-role.html`
- `accessibility/accessibility-hit-test-crash.html`
- `accessibility/inline-text-bounds-for-range.html`
- `accessibility/list-with-selection.html`
- `accessibility/not-ignore-landmark-roles.html`
- `accessibility/click-event.html`
- `accessibility/scroll-to-global-point-main-window.html`
- `accessibility/press-works-on-text-fields.html`
- `accessibility/aria-hidden.html`
- `accessibility/crash-on-accessing-properties-at-initial-state.html`
- `accessibility/element-role-mapping-normal.html`
- `accessibility/table-detection-display-flex.html`
- `accessibility/inline-text-bounds-for-range-br.html`
- `accessibility/aria-activedescendant-events.html`
- `accessibility/editable-anonymous-block.html`
- `accessibility/aria-none-role.html`
- `accessibility/container-node-delete-causes-crash.html`
- `accessibility/aria-scrollbar-role.html`
- `accessibility/aria-owns-sends-notification.html`
- `accessibility/image-map-usemap-changed-002.html`
- `accessibility/aria-owns-ignores-leafs.html`
- `accessibility/background-image-loaded-events.html`
- `accessibility/aria-combo-box.html`
- `accessibility/default-language.html`
- `accessibility/aria-tab-roles.html`
- `accessibility/selection-change-notification-contenteditable.html`
- `accessibility/change-to-whitespace.html`
- `accessibility/aria-labelledby-overrides-aria-label.html`
- `accessibility/image-map-aria-owns-002.html`
- `accessibility/show-context-menu-crash.html`
- `accessibility/inline-text-bidi-bounds-for-range.html`
- `accessibility/spinbutton-value.html`
- `accessibility/aria-label.html`
- `accessibility/description-calc-summary.html`
- `accessibility/non-data-table-cell-title-ui-element.html`
- `accessibility/table-cell-for-column-and-row-crash.html`
- `accessibility/noscript-name-contribution.html`
- `accessibility/clickable.html`
- `accessibility/aria-describedby-on-input.html`
- `accessibility/table-row-role-crash.html`
- `accessibility/selection-affinity.html`
- `accessibility/scroll-to-make-visible-div-overflow.html`
- `accessibility/clickable-with-handler-on-window.html`
- `accessibility/menu-list-popup-reuses-objects.html`
- `accessibility/label-for-control-hittest.html`
- `accessibility/anchor-linked-anonymous-block-crash.html`
- `accessibility/font-size-with-zoom-enabled.html`
- `accessibility/image-map-bounds.html`
- `accessibility/content-changed-notification-causes-crash.html`
- `accessibility/listbox-focus.html`
- `accessibility/table-column-track-merging.html`
- `accessibility/image-map-name-changed-crash.html`
- `accessibility/name-calc-visibility.html`
- `accessibility/non-native-image-crash.html`
- `accessibility/crashing-a-tag-in-map.html`
- `accessibility/aria-used-on-image-maps.html`
- `accessibility/chromium-only-roles.html`
- `accessibility/in-page-link-target.html`
- `accessibility/image-map-aria-owns-001.html`
- `accessibility/dirty-descendants-ignored-ancestor-gap-crash.html`
- `accessibility/selection-follows-focus.html`
- `accessibility/name-calc-aria-label.html`
- `accessibility/menu-item-crash.html`
- `accessibility/img-srcset-2x.html`
- `accessibility/table-with-grid-roles.html`
- `accessibility/aria-hidden-updates-alldescendants.html`
- `accessibility/table-nofirstbody.html`
- `accessibility/disabled-controls.html`
- `accessibility/aria-hidden-children-not-in-text-from-content.html`
- `accessibility/editable-root.html`
- `accessibility/aria-owns-dynamic-changes.html`
- `accessibility/img-fallsback-to-title.html`
- `accessibility/name-calc-recursive.html`
- `accessibility/content-visibility-auto-grid-nested-size-container.html`
- `accessibility/image-map-usemap-changed-001.html`
- `accessibility/hang-in-isignored.html`
- `accessibility/accname-empty-textbox-with-placeholder.html`
- `accessibility/aria-orientation.html`
- `accessibility/img-aria-button-alt-tag.html`
- `accessibility/get-selection-images.html`
- `accessibility/adopt-node-causes-crash.html`
- `accessibility/inline-text-textarea.html`
- `accessibility/input-type-text-caret-position.html`
- `accessibility/insert-adjacent-html-causes-crash.xhtml`
- `accessibility/input-type-text-selection.html`
- `accessibility/display-none-change.html`
- `accessibility/element-internals-aria.html`
- `accessibility/secure-textfield-title-ui.html`
- `accessibility/button-title-uses-inner-img-alt.html`
- `accessibility/aria-fallback-roles.html`
- `accessibility/aria-checkbox-checked-mixed.html`
- `accessibility/name-calc-aria-hidden.html`
- `accessibility/link-inside-label.html`
- `accessibility/table-cells.html`
- `accessibility/element-internals-aria-activedescendant.html`
- `accessibility/description-calc-ariaDescribedByElements.html`
- `accessibility/table-header-column-row.html`
- `accessibility/link-inside-button-accessible-text.html`
- `accessibility/input-aria-required.html`
- `accessibility/css-first-letter-children.html`
- `accessibility/scroll-to-global-point-nested.html`
- `accessibility/textarea-selection.html`
- `accessibility/is-richly-editable.html`
- `accessibility/reparent-crash.html`
- `accessibility/image-map-inserted-or-removed-003.html`
- `accessibility/aria-combo-box-with-delay.html`
- `accessibility/sparse-attributes.html`
- `accessibility/input-image-alt.html`
- `accessibility/ariaControlsElements-elementInternals-with-tabs.html`
- `accessibility/aria-list-and-listitem.html`
- `accessibility/no-crash-modifying-dom-in-notification-callback.html`
- `accessibility/accname-recursive-combobox.html`
- `accessibility/image-map-inserted-or-removed-004.html`
- `accessibility/table-notbody.html`
- `accessibility/other-aria-attribute-change-sends-notification.html`
- `accessibility/media-controls.html`
- `accessibility/color-well.html`
- `accessibility/parent-element-of-detached-object-crash.html`
- `accessibility/parent-is-included-in-tree.html`
- `accessibility/image-loaded-crash.html`
- `accessibility/menu-list-open.html`
- `accessibility/image-map-title-causes-crash.html`
- `accessibility/bounds-calc.html`
- `accessibility/aria-relations-should-ignore-hidden-targets.html`
- `accessibility/aria-owns-modal-dialog-pruning.html`
- `accessibility/img-map-text-change-crash.html`
- `accessibility/crash-adopt-node-from-new-document.html`
- `accessibility/selection-change-notification-statictext.html`
- `accessibility/input-type-text-value-change-event.html`
- `accessibility/aria-roles.html`
- `accessibility/table-cell-spans.html`
- `accessibility/name-calc-group-inside-treeitem.html`
- `accessibility/canvas-description-and-role.html`
- `accessibility/image-map-identifier-changed-002.html`
- `accessibility/clickable-with-handler-on-document.html`
- `accessibility/svg-bounds.html`
- `accessibility/table-modification-crash.html`
- `accessibility/name-calc-inputs.html`
- `accessibility/table-detection.html`
- `accessibility/image-map-with-indirect-area-crash.html`
- `accessibility/slider-crash.html`
- `accessibility/aria-owns-presentational-node-edge-cases.html`
- `accessibility/text-change-notification.html`
- `accessibility/removed-anonymous-block-child-causes-crash.html`
- `accessibility/image-map-inserted-or-removed-001.html`
- `accessibility/name-calc-native-markup-buttons.html`

</details>

### Security review: Passed

- Renderer-only, no new IPC or Mojo, nothing across origins: keys in a nested document stay in it, and `Tab` always leaves the toolbar.
- No parsing of untrusted input in C++ beyond comparing attribute values with `EqualIgnoringAsciiCase`; no index arithmetic on raw buffers (`HeapVector` indexes are bounds-checked by `kNotFound` and size tests).
- GC objects are held in `Member<>` (`last_used_item_`, `last_used_place_`, `last_focused_in_target_`), traced, and checked for connection and document before use.
- `Focus()` and `scrollIntoViewWithOptions()` run script (focus events); the code rechecks `isConnected()` and the document afterwards and relies on conservative stack scanning for locals.
- Disabled propagation runs under `EventDispatchForbiddenScope`, as the fieldset code does; the disabled count is kept balanced across attribute changes and `DidMoveToNewDocument`.
- No script runs during style or layout: the keys read computed style at key press time only.

Ran 2026-12-26 06:40 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Pending**

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/toolbar-element`.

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

- Independent review (three passes): ok after fixes.
- Every hook is gated on ToolbarElement and bails out early when no toolbar is connected; the tag is runtimeEnabled.
- Fixed in review:
  - a Range collapsed into a ShadowRoot is mapped to its host before flat-tree calls.
  - the mouse hook no longer returns kHandledSystem (drag, autoscroll and capture keep working; only selection start is suppressed).
  - Esc checks close watchers only with the flag on.
  - the label hook needs a trusted event.
  - a focused toolbar disabled through its fieldset blurs.
  - FindFocusgroupOwner checks for a toolbar inside its loop (a null-parent crash before).
  - the weak toolbar registry is copied into a pre-sized vector.
- Disabled-state work runs inside EventDispatchForbiddenScope and only queues custom element reactions, as fieldset does.
- The new focus_controller hooks always advance, so they can't loop.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
