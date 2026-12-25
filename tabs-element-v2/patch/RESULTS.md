# The `tabs` element, version 2 patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

0/300 proposal tests; web_tests: 12 tests ran as expected, 3 didn't: New failures: wpt_internal/tabs-element-v2/focus.html, wpt_internal/tabs-element-v2/examples.html, wpt_internal/tabs-element-v2/keyboard.html

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

32 tests: 12 passed, 3 skipped, 17 failed.

#### Didn't pass or didn't run

- `tabs-element-v2/tests/accessibility.html`: **failed** (0/8 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the tab strip is a tablist and each tab is a tab, named by its text
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the active panel is a tabpanel named by its tab
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  an author&#39;s aria-label names the tablist
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  only the active panel is a tabpanel, and the wrappers and loose elements have no tab roles
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the names of the tab and the panel follow the tab&#39;s text
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a panel that several tabs name is named by the first of them
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the page&#39;s role and aria attributes override the built-in ones
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  an inactive panel with tabindex isn&#39;t exposed
  assert_true: the tabs element, version 2, is supported expected true got false</pre>

  </details>
- `wpt_internal/tabs-element-v2/focus.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a click focuses the tab, a disabled one too
    assert_equals: Tab: from there into the active panel, then out (#leaving-the-strip) expected &quot;a2&quot; but got &quot;p2&quot;
  [FAIL] the strip is one Tab stop, at the selected tab
    assert_equals: Tab: then the active panel&#39;s link and out (#keyboard, the last note before the keys) expected &quot;a2&quot; but got &quot;p2&quot;
  [FAIL] an explicit tabindex on a tab overrides the roving one
    assert_equals: and tabindex=&quot;-1&quot; takes the selected tab out of the order expected &quot;a2&quot; but got &quot;p2&quot;
  [FAIL] Tab and Shift+Tab start from the selected tab, whichever tab has focus
    assert_equals: Tab: from t1 straight into the active panel, not to the selected tab (#leaving-the-strip) expected &quot;a2&quot; but got &quot;p2&quot;
  [FAIL] leaving the strip fires no focus events at the selected tab
    assert_equals: Tab from t1 starts from the selected tab (#leaving-the-strip) expected &quot;a2&quot; but got &quot;p2&quot;
  [FAIL] the Tab order of tabs along the bottom
    assert_equals: Tab: with the strip after the panels, the panel comes first (#the-tabs-element, the note on tabs along the bottom) expected &quot;a1&quot; but got &quot;p1&quot;
  [FAIL] a panel is focusable only while it is a panel stop, or has a tabindex attribute
    assert_false: with a link in it, it isn&#39;t a panel stop, so it isn&#39;t focusable expected false got true</pre>

  </details>
- `tabs-element-v2/tests/reftests/styled-vertical.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like styled-vertical-ref.html
  The screenshots differ in 3954 places.</pre>

  </details>
- `tabs-element-v2/tests/reftests/styled-strip.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like styled-strip-ref.html
  The screenshots differ in 6490 places.</pre>

  </details>
- `tabs-element-v2/tests/reftests/styled-bottom.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like styled-bottom-ref.html
  The screenshots differ in 9863 places.</pre>

  </details>
- `tabs-element-v2/tests/selection.html`: **failed** (0/35 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  with no tab marked selected, the first tab is selected, and it and its panel get the attributes
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the tab marked selected is selected
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the default skips disabled tabs
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  when every tab is disabled, the first is selected
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a disabled tab marked selected is selected
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  when the markup marks two tabs selected, the first wins and the other loses the attribute
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  setting selected on a tab selects it and takes the attribute from the others
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  removing selected falls back to the default, which always has the attribute
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a default selection is worked out again when tabs are disabled; an explicit one stays
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  inserting a tab marked selected when a tab was already chosen removes the inserted one&#39;s attribute
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  inserting a tab marked selected over a default selection selects it
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the selection is worked out again when tabs are removed or moved
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the active attribute only reports: setting or removing it changes nothing, and it is put back
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a tabs element with no tabs has no selected tab and no active panel
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the attributes change before the call that changed the selection returns, in a tree outside the document
  assert_equals: the first tab and its panel have the attributes, also in a tree outside the document (#reflecting) expected &quot;a / pa&quot; but got &quot;none / none&quot;
  FAIL  when two tabs marked selected are inserted together, the first wins
  assert_equals: the first tab is selected by default expected &quot;a / pa&quot; but got &quot;none / none&quot;
  FAIL  a default selection follows every change in the tabs and in disabled
  assert_equals: the first tab is selected by default expected &quot;a / pa&quot; but got &quot;none / none&quot;
  FAIL  selecting the tab that is selected by default makes it an explicit choice
  assert_equals: the first tab is selected by default expected &quot;a / pa&quot; but got &quot;none / none&quot;
  FAIL  setting the selected attribute on the tab that is selected by default makes it a choice
  assert_equals: the first tab is selected by default expected &quot;a / pa&quot; but got &quot;none / none&quot;
  FAIL  only a selected attribute in no namespace counts, whatever its value
  assert_equals: the tab marked selected expected &quot;b / pb&quot; but got &quot;b / none&quot;
  FAIL  nested tabs elements have selections of their own
  assert_equals: the outer element expected &quot;b / pb&quot; but got &quot;b / none&quot;
  FAIL  tabs that aren&#39;t children of the strip take no part in the selection
  Cannot read properties of undefined (reading &#39;0&#39;)
  FAIL  removing, inserting, and moving the chosen tab
  assert_equals: the tab marked selected expected &quot;b / pb&quot; but got &quot;b / none&quot;
  FAIL  removing and inserting the strip and the group
  assert_equals: the tab marked selected expected &quot;b / pb&quot; but got &quot;b / none&quot;
  FAIL  moving and cloning a whole tabs element
  assert_equals: the second tab is chosen expected &quot;b / pb&quot; but got &quot;none / none&quot;
  FAIL  reflecting the selection changes only the selected and active attributes that are wrong
  assert_equals: the first tab is selected expected &quot;a / pa&quot; but got &quot;none / none&quot;
  FAIL  moving a tab to the front with moveBefore() selects it when nothing was chosen
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  tabs work in a shadow tree
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  inserting a strip that already holds a tab marked selected
  assert_equals: the first tab marked selected in a strip that is inserted with its tabs is chosen (#reflecting, step 2) expected &quot;b / none&quot; but got &quot;b c / none&quot;
  FAIL  a choice survives taking the strip out and putting it back
  assert_equals: without a strip there is no selected tab expected (object) null but got (undefined) undefined
  FAIL  a default stays a default when its tab, its strip, or the tabs element is moved
  assert_equals: the first tab is selected by default expected &quot;a / pa&quot; but got &quot;none / none&quot;
  FAIL  a copy made with cloneNode() keeps the difference between a default and a choice
  assert_equals: the first tab is selected by default expected &quot;a / pa&quot; but got &quot;none / none&quot;
  FAIL  markup set with innerHTML: a default without selected, a choice with it
  assert_equals: the first tab is selected by default expected &quot;a / pa&quot; but got &quot;none / none&quot;
  FAIL  changing selected on a tab while it is out of the strip
  assert_equals: the chosen tab gave up its attribute while it was out, so it isn&#39;t a choice when it is back (#reflecting, step 1) expected &quot;a / pa&quot; but got &quot;none / none&quot;
  FAIL  moving a tab to another tabs element with moveBefore()
  assert_true: the tabs element, version 2, is supported expected true got false</pre>

  </details>
- `wpt_internal/tabs-element-v2/examples.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the panel stop example
    assert_equals: with &quot;Returns&quot; selected, Tab goes from the tab to the link expected &quot;start&quot; but got &quot;returns&quot;
  [FAIL] the example of tabs along the bottom
    assert_equals: the Tab key reaches the content first expected &quot;mail&quot; but got &quot;inbox&quot;
  [FAIL] the example of a selected tab that is disabled
    assert_equals: on &quot;Review&quot;, the Right Arrow key moves to &quot;Publish&quot; and selects it expected &quot;focus publish-tab, selected publish-tab&quot; but got &quot;focus after, selected draft-tab&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `tabs-element-v2/tests/rendering.html`: **failed** (0/20 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  only the active panel&#39;s content shows, and every tab shows
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a horizontal strip shows the tabs in a row above the active panel
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a vertical strip shows the tabs in a column at the inline start of the active panel
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  inactive panels take up no room, whatever they hold
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  tab[selected] and tabpanel[active] match the selected tab and the active panel
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the tab strip can follow the panels, for tabs along the bottom
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the elements have no special rendering outside a tabs element
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  an inactive panel takes no space, whatever its size when it is active
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the strip, the group, and what is in a panel, with a horizontal strip
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the strip, the group, and what is in a panel, with a vertical strip
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the strip in right-to-left tabs
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the strip in a vertical writing mode
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the layout follows the strip&#39;s orientation attribute as it changes
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  tabs that don&#39;t fit stay in one row, unless the page makes the strip wrap
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the default styles are for the parts of a tabs element only, and the page can override them
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  rendering changes nothing in the DOM but the two attributes
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a vertical strip written after the panels goes on the other side
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the hidden attribute hides each part, with a horizontal strip
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the hidden attribute hides each part, with a vertical strip
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a second strip and a second group have no special rendering
  assert_true: the tabs element, version 2, is supported expected true got false</pre>

  </details>
- `tabs-element-v2/tests/revealing.html`: **failed** (0/16 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a link to a panel selects its tab
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a link to an element in an inactive panel selects that panel&#39;s tab
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a link into nested tabs selects a tab in each of them
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a link into a disabled tab&#39;s panel selects it, without change or beforetoggle
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a link into a panel that no tab names selects nothing
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a link to a tab element scrolls to it and does not select it
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a link fires toggle, and no beforetoggle or change
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  which links select a tab
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a link into a panel that two tabs name
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a link into other hidden content in an inactive panel shows both
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  following a link selects the tab, then scrolls to the target
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a link to a panel with nothing to focus, or to a tab, focuses it
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  loading a page with a fragment that names an inactive panel selects its tab
  assert_equals: loading a page with the fragment in its URL selects the tab too, and wins over the tab marked selected (#revealing) expected &quot;t2 / p2&quot; but got &quot;t1 / none&quot;
  FAIL  loading a page with a fragment that names an element in an inactive panel selects its tab
  assert_equals: loading a page with the fragment in its URL selects the tab too, and wins over the tab marked selected (#revealing) expected &quot;t2 / p2&quot; but got &quot;t1 / none&quot;
  FAIL  a link into a panel that no tab names, in an inactive panel, selects the outer tab
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  loading a page with a fragment, where the strip is written after the panels
  assert_equals: the panels were parsed before their tabs, and the browser tries again until the panel has its tab (#revealing) expected &quot;t2 / p2&quot; but got &quot;none / none&quot;</pre>

  </details>
- `tabs-element-v2/tests/pairing.html`: **failed** (0/12 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a tab&#39;s for names its panel by ID
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  for is looked up among the panels of the tab&#39;s own tabs element only
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  with duplicates, the first panel with the ID and the first tab that names a panel are the pair
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a tab without a panel can be selected and shows none; a panel without a tab never shows
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  pairing follows changes to for, to IDs, and to the panels
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  nested tabs elements keep their own tabs, panels, and IDs
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  elements outside the structure take no part
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  for is compared with the whole ID, exactly, and an empty for names nothing
  undefined is not iterable (cannot read property Symbol(Symbol.iterator))
  FAIL  the pairing follows the order of panels with the same ID
  assert_equals: the second tab&#39;s panel is active expected (string) &quot;pb&quot; but got (undefined) undefined
  FAIL  changing for or an ID changes the active panel at once
  assert_equals: the first pair expected &quot;a / pa&quot; but got &quot;none / none&quot;
  FAIL  the same markup twice in a page: each copy pairs its own tabs and panels
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  only children of the first panel group are panels
  Cannot read properties of undefined (reading &#39;1&#39;)</pre>

  </details>
- `tabs-element-v2/tests/keyboard.html`: **failed** (0/60 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the tab strip is one stop in the tab order, at the selected tab, and Tab goes on into the active panel
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  an active panel with nothing in the tab order is itself a stop
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a panel with something to focus is not a stop
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the left and right arrow keys move to the previous and next tab, and select it
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  Home and End move to the first and last tab
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  in a vertical strip the up and down arrow keys move between tabs
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  in right-to-left text the left and right arrow keys swap
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the arrow keys stop on a disabled tab without selecting it
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  with activation=&quot;manual&quot; the arrow keys only move focus, and Enter or Space selects
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  Tab and Shift+Tab from any tab leave the strip as if the selected tab had focus
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  after a canceled switch, focus stays on the tab the user moved to
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a clicked tab takes focus, so the arrow keys work from it
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  each arrow key works in one orientation only
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a vertical strip: wrapping, disabled tabs, Home and End, and manual activation
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  Home, End, and wrapping go to the first and the last tab, disabled or not
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  right to left: wrapping, Home, End, and a vertical strip
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the arrow keys swap with the direction of the strip, not with that of the tabs element
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  dir=&quot;auto&quot; can make the arrow keys swap
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the arrow keys follow the writing mode
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the keys follow the layout: a style that makes a column
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the keys follow the layout: a style that makes a row, with orientation=vertical
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the keys follow the layout: a reversed row
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the keys follow the layout: a reversed row, right to left
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the keys follow the layout: a reversed column
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the keys follow the layout: a column in vertical-rl
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the keys follow the layout: a column in vertical-lr
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the keys follow the layout: a row in vertical-rl, right to left
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the keys follow the layout: a row in sideways-lr
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the keys follow the layout: a row in sideways-lr, right to left
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the keys follow the layout: a column in sideways-rl
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the keys follow the layout: an inline-flex column
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the keys follow the layout: a row that wraps upward
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the keys follow the layout: a grid
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the keys follow the layout: a grid, where flex-direction has no effect
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the keys follow the layout: a grid with orientation=vertical
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the keys go through the tabs in the order of reading-flow
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a reading-flow that does not apply to the layout of the strip changes nothing
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a media query that starts to match changes the keys
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a style that changes while a tab has focus changes the keys, and not the attribute
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  manual activation: every key only moves focus, and a click still selects
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  an arrow key moves focus, then fires the events of the switch
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  Enter and Space select the focused tab in the Automatic state, and do nothing when it is selected
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the keys move only in the strip that has focus, and not from inside a panel
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the keys in a strip with one tab
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  canceling keydown stops the keys
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the keys do nothing to the tabs while Ctrl is held down
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the keys do nothing to the tabs while Alt or Meta is held down, and Shift changes nothing
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  Enter and Space fire a click event, which the page can cancel
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  Enter acts when it is pressed, and Space when it is released
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  Space does nothing if focus moves while it is down, or if the page cancels keydown or keyup
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  moving to a tab scrolls it into view, and scrolls nothing when it already is
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  moving to a tab in a strip that scrolls shows that tab, and scrolls no further
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the arrow keys pass over a hidden tab
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the arrow keys pass over a tab with display: none
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the arrow keys pass over a tab with visibility: hidden
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the arrow keys pass over an inert tab
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  when the open tab is hidden, the Tab key stops at the first one that can be reached
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  when the open tab is visibility: hidden, the Tab key stops at the first one that can be reached
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  when the open tab is inert, the Tab key stops at the first one that can be reached
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the strip stop moves as a style hides tabs and shows them
  assert_true: the tabs element, version 2, is supported expected true got false</pre>

  </details>
- `tabs-element-v2/tests/idl.html`: **failed** (0/18 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the elements have their interfaces
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  tabs.activation reflects, limited to known values
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  tabstrip.orientation reflects, limited to known values
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  tabs.tabs and tabs.panels are live collections
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  selectedIndex, selectedTab, and activePanel read the selection, and selectedIndex sets it
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  tabs.select() selects one of the element&#39;s own tabs
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  tab.selected reads the state and selects
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  tab.htmlFor and tab.disabled reflect
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  tabpanel.active reads the state and can&#39;t be set
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the interfaces inherit from HTMLElement and have the members the IDL says
  HTMLTabsElement is not defined
  FAIL  invalid values of activation and orientation read as the defaults
  assert_equals: the missing value default (#the-tabs-element) expected (string) &quot;auto&quot; but got (undefined) undefined
  FAIL  tabs and panels are HTMLCollections of the element&#39;s own tabs and panels only
  assert_true: tabs is an HTMLCollection (#the-tabs-idl) expected true got false
  FAIL  selectedIndex converts its value to a long
  assert_equals: the first tab is selected expected (number) 0 but got (undefined) undefined
  FAIL  setting selectedIndex to an index with no tab chooses nothing
  assert_equals: the first tab is selected by default expected (number) 0 but got (undefined) undefined
  FAIL  select() takes a tab of the element, and does nothing with any other
  Cannot read properties of undefined (reading &#39;1&#39;)
  FAIL  tab.selected on a tab outside a tabs element
  assert_false: a tab with no tabs element isn&#39;t selected (#the-tab-idl) expected false got undefined
  FAIL  panel, tab, htmlFor, disabled, and active, in and outside a tabs element
  undefined is not iterable (cannot read property Symbol(Symbol.iterator))
  FAIL  the elements can be customized built-in elements, whose reactions run before a setter returns
  assert_true: the tabs element, version 2, is supported expected true got false</pre>

  </details>
- `tabs-element-v2/tests/focus.html`: **failed** (0/35 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  script can focus every tab, and focusing one does not select it
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a click focuses the tab, a disabled one too
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the strip is one Tab stop, at the selected tab
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  an explicit tabindex on a tab overrides the roving one
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  Tab and Shift+Tab start from the selected tab, whichever tab has focus
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  leaving the strip fires no focus events at the selected tab
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the Tab order of tabs along the bottom
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the active panel with nothing to focus can have focus, by script and the Tab key, but not by a click
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a panel is focusable only while it is a panel stop, or has a tabindex attribute
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a panel that has focus keeps it when something focusable is added
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a panel that holds only text is a Tab stop
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a panel that holds nothing is a Tab stop
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a panel that holds a disabled button is a Tab stop
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a panel that holds a button in a disabled fieldset is a Tab stop
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a panel that holds a link with tabindex=&quot;-1&quot; is a Tab stop
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a panel that holds a link that is not displayed is a Tab stop
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a panel that holds a link that is hidden is a Tab stop
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a panel that holds an inert link is a Tab stop
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a panel that holds an a element without href is a Tab stop
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a panel that holds a link is not a Tab stop
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a panel that holds a link that is a child of the panel is not a Tab stop
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a panel that holds a text field is not a Tab stop
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a panel that holds an element with tabindex=&quot;0&quot; is not a Tab stop
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a panel that holds an editable element is not a Tab stop
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a panel that holds a closed details element is not a Tab stop
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the Tab order of nested tabs
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the arrow keys do nothing while the panel has focus
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  nothing in an inactive panel can have focus
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  when the selected tab is disabled, the strip&#39;s Tab stop is the first tab that isn&#39;t
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  Tab and Shift+Tab leave a strip whose selected tab is disabled, from any tab
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a strip whose tabs are all disabled isn&#39;t a Tab stop
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  tabindex=&quot;0&quot; doesn&#39;t make a disabled tab a Tab stop
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  leaving the strip passes a tab with tabindex=&quot;0&quot;
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  tabindex on a panel counts only while the panel is active
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a panel that has focus loses it when it becomes inactive
  assert_true: the tabs element, version 2, is supported expected true got false</pre>

  </details>
- `tabs-element-v2/tests/examples.html`: **failed** (0/12 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the first example
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the script example
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the beforetoggle example
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the panel stop example
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the fragment link example
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the example of a strip that scrolls
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the example of a strip that wraps
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the example of side tabs with manual activation
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the example of tabs along the bottom
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the example of a page&#39;s own layout
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the example of a panel fetched on demand
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the example of a selected tab that is disabled
  assert_true: the tabs element, version 2, is supported expected true got false</pre>

  </details>
- `tabs-element-v2/tests/events.html`: **failed** (0/42 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  selecting from script fires toggle at both panels a task later, and no beforetoggle or change
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a click on a tab fires beforetoggle, selects it, fires change, and then toggle
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a click on the selected tab does nothing
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a click on a disabled tab does nothing
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  canceling beforetoggle at the panel that closes keeps the selection
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  canceling beforetoggle at the panel that opens keeps the selection
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  beforetoggle and toggle fire only at panels that exist
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  toggle events in one task are coalesced
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  removing the active panel fires toggle at it
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the panel that is active at first gets a toggle event
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  change fires at the tabs element and bubbles
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  toggle fires at the panel that closes first, then at the one that opens
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  toggle fires in a task on the same task source as the toggle events of details
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  selecting another tab and going back in one task fires toggle at both panels, with equal states
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  removing the selected tab queues the toggle events at once
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  removing the active panel queues the toggle events at once
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  removing the strip queues the toggle events at once
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  disabling the tab that is selected by default queues the toggle events at once
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  marking another tab selected queues the toggle events at once
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  moving another tab to the front queues the toggle events at once
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  changing the selected tab&#39;s for queues the toggle events at once
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  changing the active panel&#39;s ID queues the toggle events at once
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  toggle fires only when another panel becomes active
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  switching between two tabs that share a panel fires only change
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the targets, interfaces, and flags of beforetoggle, change, and toggle
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the events are trusted
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  beforetoggle fires before the switch, and change after it
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  either panel can refuse the user&#39;s choice, and neither can refuse script
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a beforetoggle listener that selects the chosen tab from the first beforetoggle
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a beforetoggle listener that selects the chosen tab from the second beforetoggle
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a beforetoggle listener that disables the chosen tab from the first beforetoggle
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a beforetoggle listener that disables the chosen tab from the second beforetoggle
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a beforetoggle listener that removes the chosen tab
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a beforetoggle listener that moves the chosen tab to another tabs element
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a beforetoggle listener that removes the selected tab, so that the chosen one is the default
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a beforetoggle listener that selects a third tab
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a beforetoggle listener that removes the panel about to open
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a beforetoggle listener that gives the chosen tab another panel
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the activation behavior of a tab follows the click event
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the events of nested tabs
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  moving the selected tab to another tabs element
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  moving the active panel to another tabs element
  assert_true: the tabs element, version 2, is supported expected true got false</pre>

  </details>
- `tabs-element-v2/tests/parsing.html`: **failed** (0/39 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the parser makes a tabstrip and a tabpanels for tabs and panels written directly in a tabs element
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  each tab written next to its panel is sorted into the strip and the group
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a panel written in the tab strip and a tab written in the panel group go to the right wrapper
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a second tabstrip or tabpanels is merged into the first
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a nested tabs element is sorted on its own
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  complete markup is left as written
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  markup set with innerHTML is sorted too, because it goes through the parser
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  DOM methods don&#39;t move anything: a tab appended to a tabs element stays where it was put
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  panels written before the tabs: the strip still goes first
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a loose tab after a written panel group: the strip goes before the group
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a written strip after a written group stays after it
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  only the wrapper that is needed is made: tabs without panels
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  only the wrapper that is needed is made: panels without tabs
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a tab after the end tag of the strip goes into that strip
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a tab after both wrappers goes into the strip, and a panel after it into the group
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a strip written in an open strip reopens it
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a strip written in the group goes beside it
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  text and elements after a loose tab stay in the strip that is open, and after a loose panel in the group
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  other content before the first tab stays where it is
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a tab inside another element isn&#39;t sorted
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a tab whose end tag is missing holds what follows
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  &lt;/tabs&gt; closes the wrapper that the parser opened
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  &lt;/tabs&gt; closes elements left open in it
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  &lt;/tabpanel&gt; closes a p and a div left open in it
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  &lt;/tabstrip&gt; and &lt;/tabpanels&gt; close a tab and a panel left open
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  an end tag for a wrapper that is no longer open is ignored
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  an end tag in nested tabs never closes a wrapper or a panel of the outer ones
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a tabs start tag ends a paragraph
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a tabs start tag in a button in a paragraph doesn&#39;t end the paragraph
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a b left open before the tabs goes on around them
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a b left open in a panel goes on after it
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  tabs in a table cell
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  tabs in a template
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  tabs nested in a loose panel
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  outside a tabs element nothing is sorted
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the wrappers that the parser makes have no attributes, and merging a wrapper overwrites none
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  every way into the parser sorts, except a fragment whose context is the tabs element or a wrapper
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  a sorted tree serializes to markup that parses to the same tree
  assert_true: the tabs element, version 2, is supported expected true got false
  FAIL  the selection while a page loads
  assert_array_equals: while the page is parsed: first the default, then the first tab marked selected, which stays, and its panel as soon as its start tag is parsed (#example-streaming, #reflecting) expected property 0 to be &quot;a-tab, null: a-tab&quot; but got &quot;undefined, null: &quot; (expected array [&quot;a-tab, null: a-tab&quot;, &quot;b-tab, null: b-tab&quot;, &quot;b-tab, null: b-tab&quot;, &quot;b-tab, null: b-tab&quot;, &quot;b-tab, null: b-tab&quot;, &quot;b-tab, b: b-tab b&quot;, &quot;b-tab, b: b-tab b&quot;] got [&quot;undefined, null: &quot;, &quot;undefined, null: b-tab&quot;, &quot;undefined, null: b-tab c-tab&quot;, &quot;undefined, null: b-tab c-tab&quot;, &quot;undefined, null: b-tab c-tab&quot;, &quot;undefined, null: b-tab c-tab&quot;, &quot;undefined, null: b-tab c-tab&quot;])</pre>

  </details>
- `wpt_internal/tabs-element-v2/keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 6 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] the tab strip is one stop in the tab order, at the selected tab, and Tab goes on into the active panel
    assert_equals: then the link in the active panel expected Element node &lt;a href=&quot;#x&quot; id=&quot;link&quot;&gt;Link&lt;/a&gt; but got Element node &lt;tabpanel id=&quot;p2&quot; active=&quot;&quot;&gt;&lt;p&gt;&lt;a href=&quot;#x&quot; id=&quot;link&quot;&gt;Lin...
  [FAIL] a panel with something to focus is not a stop
    assert_equals: the link, not the panel expected Element node &lt;a href=&quot;#x&quot; id=&quot;link&quot;&gt;Link&lt;/a&gt; but got Element node &lt;button id=&quot;before&quot;&gt;Before&lt;/button&gt;
  [FAIL] Tab and Shift+Tab from any tab leave the strip as if the selected tab had focus
    assert_equals: Tab goes into the active panel, not to the selected tab expected Element node &lt;a href=&quot;#x&quot; id=&quot;link&quot;&gt;Link&lt;/a&gt; but got Element node &lt;tabpanel id=&quot;p2&quot; active=&quot;&quot;&gt;&lt;p&gt;&lt;a href=&quot;#x&quot; id=&quot;link&quot;&gt;Lin...
  [FAIL] the keys do nothing to the tabs while Ctrl is held down
    assert_equals: Ctrl+Left keeps its usual meaning (#keyboard) expected &quot;focus t2, selected t2&quot; but got &quot;focus t1, selected t1&quot;
  [FAIL] the keys do nothing to the tabs while Alt or Meta is held down, and Shift changes nothing
    assert_equals: Alt+Right keeps its usual meaning (#keyboard) expected &quot;focus t1, selected t1&quot; but got &quot;focus t2, selected t2&quot;
  [FAIL] the strip stop moves as a style hides tabs and shows them
    assert_equals: with no tab to reach, the strip isn&#39;t a stop expected &quot;a1&quot; but got &quot;p1&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tabs-element-v2/manual/find-in-page-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/tabs-element-v2/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/tabs-element-v2/manual/drawing-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>12 passed</summary>

- `wpt_internal/tabs-element-v2/pairing.html`
- `wpt_internal/tabs-element-v2/events.html`
- `wpt_internal/tabs-element-v2/revealing.html`
- `wpt_internal/tabs-element-v2/reftests/styled-strip.html`
- `wpt_internal/tabs-element-v2/reftests/styled-vertical.html`
- `wpt_internal/tabs-element-v2/reftests/styled-bottom.html`
- `wpt_internal/tabs-element-v2/idl.html`
- `wpt_internal/tabs-element-v2/rendering.html`
- `wpt_internal/tabs-element-v2/accessibility.html`
- `wpt_internal/tabs-element-v2/edge-cases.html`
- `wpt_internal/tabs-element-v2/selection.html`
- `wpt_internal/tabs-element-v2/parsing.html`

</details>

### Memory safety: Not passed

421 tests ran as expected, 7 didn't: 4 of them also fail without the feature. New failures: wpt_internal/tabs-element-v2/focus.html, wpt_internal/tabs-element-v2/examples.html, wpt_internal/tabs-element-v2/keyboard.html

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

434 tests: 421 passed, 6 skipped, 4 known failures, 3 failed.

#### Didn't pass or didn't run

- `wpt_internal/tabs-element-v2/focus.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a click focuses the tab, a disabled one too
    assert_equals: Tab: from there into the active panel, then out (#leaving-the-strip) expected &quot;a2&quot; but got &quot;p2&quot;
  [FAIL] the strip is one Tab stop, at the selected tab
    assert_equals: Tab: then the active panel&#39;s link and out (#keyboard, the last note before the keys) expected &quot;a2&quot; but got &quot;p2&quot;
  [FAIL] an explicit tabindex on a tab overrides the roving one
    assert_equals: and tabindex=&quot;-1&quot; takes the selected tab out of the order expected &quot;a2&quot; but got &quot;p2&quot;
  [FAIL] Tab and Shift+Tab start from the selected tab, whichever tab has focus
    assert_equals: Tab: from t1 straight into the active panel, not to the selected tab (#leaving-the-strip) expected &quot;a2&quot; but got &quot;p2&quot;
  [FAIL] leaving the strip fires no focus events at the selected tab
    assert_equals: Tab from t1 starts from the selected tab (#leaving-the-strip) expected &quot;a2&quot; but got &quot;p2&quot;
  [FAIL] the Tab order of tabs along the bottom
    assert_equals: Tab: with the strip after the panels, the panel comes first (#the-tabs-element, the note on tabs along the bottom) expected &quot;a1&quot; but got &quot;p1&quot;
  [FAIL] a panel is focusable only while it is a panel stop, or has a tabindex attribute
    assert_false: with a link in it, it isn&#39;t a panel stop, so it isn&#39;t focusable expected false got true</pre>

  </details>
- `wpt_internal/tabs-element-v2/examples.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the panel stop example
    assert_equals: with &quot;Returns&quot; selected, Tab goes from the tab to the link expected &quot;start&quot; but got &quot;returns&quot;
  [FAIL] the example of tabs along the bottom
    assert_equals: the Tab key reaches the content first expected &quot;mail&quot; but got &quot;inbox&quot;
  [FAIL] the example of a selected tab that is disabled
    assert_equals: on &quot;Review&quot;, the Right Arrow key moves to &quot;Publish&quot; and selects it expected &quot;focus publish-tab, selected publish-tab&quot; but got &quot;focus after, selected draft-tab&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tabs-element-v2/keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 6 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] the tab strip is one stop in the tab order, at the selected tab, and Tab goes on into the active panel
    assert_equals: then the link in the active panel expected Element node &lt;a href=&quot;#x&quot; id=&quot;link&quot;&gt;Link&lt;/a&gt; but got Element node &lt;tabpanel id=&quot;p2&quot; active=&quot;&quot;&gt;&lt;p&gt;&lt;a href=&quot;#x&quot; id=&quot;link&quot;&gt;Lin...
  [FAIL] a panel with something to focus is not a stop
    assert_equals: the link, not the panel expected Element node &lt;a href=&quot;#x&quot; id=&quot;link&quot;&gt;Link&lt;/a&gt; but got Element node &lt;button id=&quot;before&quot;&gt;Before&lt;/button&gt;
  [FAIL] Tab and Shift+Tab from any tab leave the strip as if the selected tab had focus
    assert_equals: Tab goes into the active panel, not to the selected tab expected Element node &lt;a href=&quot;#x&quot; id=&quot;link&quot;&gt;Link&lt;/a&gt; but got Element node &lt;tabpanel id=&quot;p2&quot; active=&quot;&quot;&gt;&lt;p&gt;&lt;a href=&quot;#x&quot; id=&quot;link&quot;&gt;Lin...
  [FAIL] the keys do nothing to the tabs while Ctrl is held down
    assert_equals: Ctrl+Left keeps its usual meaning (#keyboard) expected &quot;focus t2, selected t2&quot; but got &quot;focus t1, selected t1&quot;
  [FAIL] the keys do nothing to the tabs while Alt or Meta is held down, and Shift changes nothing
    assert_equals: Alt+Right keeps its usual meaning (#keyboard) expected &quot;focus t1, selected t1&quot; but got &quot;focus t2, selected t2&quot;
  [FAIL] the strip stop moves as a style hides tabs and shows them
    assert_equals: with no tab to reach, the strip isn&#39;t a stop expected &quot;a1&quot; but got &quot;p1&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=plain-text-unsafe`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests19`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests19`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests19`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
- `wpt_internal/tabs-element-v2/manual/find-in-page-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/tabs-element-v2/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/tabs-element-v2/manual/drawing-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `html5lib/generated/run-foreign-fragment-data.html`: **skipped**. Chromium's NeverFixTests skips it: These html5lib parser tests always time out. (`html5lib/generated/run-foreign-fragment-data.html [ Skip ]`)
- `html5lib/generated/run-foreign-fragment-write.html`: **skipped**. Chromium's NeverFixTests skips it: These html5lib parser tests always time out. (`html5lib/generated/run-foreign-fragment-write.html [ Skip ]`)
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting-pagehide.tentative.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>421 passed</summary>

- `wpt_internal/tabs-element-v2/accessibility.html`
- `wpt_internal/tabs-element-v2/reftests/styled-strip.html`
- `wpt_internal/tabs-element-v2/reftests/styled-vertical.html`
- `wpt_internal/tabs-element-v2/reftests/styled-bottom.html`
- `wpt_internal/tabs-element-v2/idl.html`
- `wpt_internal/tabs-element-v2/revealing.html`
- `wpt_internal/tabs-element-v2/edge-cases.html`
- `wpt_internal/tabs-element-v2/rendering.html`
- `wpt_internal/tabs-element-v2/selection.html`
- `wpt_internal/tabs-element-v2/parsing.html`
- `wpt_internal/tabs-element-v2/pairing.html`
- `wpt_internal/tabs-element-v2/events.html`
- `html5lib/generated/run-tests6-data.html`
- `html5lib/generated/run-template-data.html`
- `html5lib/generated/run-tests15-data.html`
- `html5lib/generated/run-noscript01-write.html`
- `html5lib/generated/run-tests24-data.html`
- `html5lib/generated/run-tests16-data.html`
- `html5lib/generated/run-tests12-data.html`
- `html5lib/generated/run-namespace-sensitivity-data.html`
- `html5lib/generated/run-doctype01-write.html`
- `html5lib/generated/run-pending-spec-changes-plain-text-unsafe-data.html`
- `html5lib/generated/run-tests6-write.html`
- `html5lib/generated/run-tests11-write.html`
- `html5lib/generated/run-tests18-data.html`
- `html5lib/generated/run-tests25-write.html`
- `html5lib/generated/run-entities01-write.html`
- `html5lib/generated/run-tests1-data.html`
- `html5lib/generated/run-math-write.html`
- `html5lib/generated/run-tests5-write.html`
- `html5lib/generated/run-adoption01-data.html`
- `html5lib/generated/run-tests23-data.html`
- `html5lib/generated/run-search-element-data.html`
- `html5lib/generated/run-webkit01-write.html`
- `html5lib/generated/run-tests12-write.html`
- `html5lib/generated/run-tables01-write.html`
- `html5lib/generated/run-tests3-data.html`
- `html5lib/generated/run-quirks01-data.html`
- `html5lib/generated/run-tests20-data.html`
- `html5lib/generated/run-main-element-data.html`
- `html5lib/generated/run-webkit01-data.html`
- `html5lib/generated/run-tests16-write.html`
- `html5lib/generated/run-tests17-data.html`
- `html5lib/generated/run-tests10-data.html`
- `html5lib/generated/run-ruby-data.html`
- `html5lib/generated/run-pending-spec-changes-data.html`
- `html5lib/generated/run-comments01-write.html`
- `html5lib/generated/run-adoption02-data.html`
- `html5lib/generated/run-tests21-write.html`
- `html5lib/generated/run-svg-data.html`
- `html5lib/generated/run-plain-text-unsafe-write.html`
- `html5lib/generated/run-tests1-write.html`
- `html5lib/generated/run-tests8-data.html`
- `html5lib/generated/run-tests_innerHTML_1-write.html`
- `html5lib/generated/run-blocks-data.html`
- `html5lib/generated/run-entities02-write.html`
- `html5lib/generated/run-svg-write.html`
- `html5lib/generated/run-main-element-write.html`
- `html5lib/generated/run-tests9-data.html`
- `html5lib/generated/run-scriptdata01-data.html`
- `html5lib/generated/run-menuitem-element-data.html`
- `html5lib/generated/run-tests21-data.html`
- `html5lib/generated/run-doctype01-data.html`
- `html5lib/generated/run-pending-spec-changes-plain-text-unsafe-write.html`
- `html5lib/generated/run-math-data.html`
- `html5lib/generated/run-tests11-data.html`
- `html5lib/generated/run-adoption02-write.html`
- `html5lib/generated/run-tests26-data.html`
- `html5lib/generated/run-tests_innerHTML_1-data.html`
- `html5lib/generated/run-tests23-write.html`
- `html5lib/generated/run-tests14-write.html`
- `html5lib/generated/run-tests24-write.html`
- `html5lib/generated/run-tricky01-data.html`
- `html5lib/generated/run-tests26-write.html`
- `html5lib/generated/run-search-element-write.html`
- `html5lib/generated/run-tests9-write.html`
- `html5lib/generated/run-pending-spec-changes-write.html`
- `html5lib/generated/run-blocks-write.html`
- `html5lib/generated/run-tests4-data.html`
- `html5lib/generated/run-scriptdata01-write.html`
- `html5lib/generated/run-adoption01-write.html`
- `html5lib/generated/run-quirks01-write.html`
- `html5lib/generated/run-template-write.html`
- `html5lib/generated/run-tests8-write.html`
- `html5lib/generated/run-domjs-unsafe-data.html`
- `html5lib/generated/run-isindex-data.html`
- `html5lib/generated/run-ruby-write.html`
- `html5lib/generated/run-comments01-data.html`
- `html5lib/generated/run-tests4-write.html`
- `html5lib/generated/run-plain-text-unsafe-data.html`
- `html5lib/generated/run-tricky01-write.html`
- `html5lib/generated/run-tests3-write.html`
- `html5lib/generated/run-entities01-data.html`
- `html5lib/generated/run-webkit02-write.html`
- `html5lib/generated/run-noscript01-data.html`
- `html5lib/generated/run-tests15-write.html`
- `html5lib/generated/run-tests7-write.html`
- `html5lib/generated/run-domjs-unsafe-write.html`
- `html5lib/generated/run-tests18-write.html`
- `html5lib/generated/run-inbody01-data.html`
- `html5lib/generated/run-tests7-data.html`
- `html5lib/generated/run-tests20-write.html`
- `html5lib/generated/run-tests10-write.html`
- `html5lib/generated/run-tables01-data.html`
- `html5lib/generated/run-tests19-write.html`
- `html5lib/generated/run-tests5-data.html`
- `html5lib/generated/run-tests2-write.html`
- `html5lib/generated/run-isindex-write.html`
- `html5lib/generated/run-tests2-data.html`
- `html5lib/generated/run-entities02-data.html`
- `html5lib/generated/run-tests17-write.html`
- `html5lib/generated/run-html5test-com-data.html`
- `html5lib/generated/run-tests22-data.html`
- `html5lib/generated/run-tests14-data.html`
- `html5lib/generated/run-html5test-com-write.html`
- `html5lib/generated/run-inbody01-write.html`
- `html5lib/generated/run-menuitem-element-write.html`
- `html5lib/generated/run-tests22-write.html`
- `html5lib/generated/run-tests25-data.html`
- `html5lib/generated/run-tests19-data.html`
- `html5lib/generated/run-namespace-sensitivity-write.html`
- `html5lib/generated/run-webkit02-data.html`
- `html5lib/webkit-resumer.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests14`
- `external/wpt/html/syntax/parsing/foreign_content_dom_properties.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests1`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=adoption02`
- `external/wpt/html/syntax/parsing/consecutive-newline-whitespace-in-head.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=webkit02`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests23`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tricky01`
- `external/wpt/html/syntax/parsing/crashtests/reconstruct-active-formatting-elements-001.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-002.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-001.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-swap-empty-list-001.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-cycle-mutation.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-pagehide-reentrant-write.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-custom-furthest-block.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-shift-001.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-bailout-001.html`
- `external/wpt/html/syntax/parsing/template/additions-to-foster-parenting/template-is-not-a-foster-parent-element.html`
- `external/wpt/html/syntax/parsing/template/additions-to-foster-parenting/template-is-a-foster-parent-element.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/ignore-body-token.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/start-tag-body.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/generating-of-implied-end-tags.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/ignore-head-token.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/ignore-html-token.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/ignore-frameset-token.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/template-end-tag-without-start-one.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/start-tag-html.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-frameset-insertion-mode/end-tag-frameset.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-head-insertion-mode/template-end-tag-without-start-one.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-head-insertion-mode/generating-of-implied-end-tags.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-table-insertion-mode/end-tag-table.html`
- `external/wpt/html/syntax/parsing/template/appending-to-a-template/template-child-nodes.html`
- `external/wpt/html/syntax/parsing/template/clearing-the-stack-back-to-a-given-context/clearing-stack-back-to-a-table-row-context.html`
- `external/wpt/html/syntax/parsing/template/clearing-the-stack-back-to-a-given-context/clearing-stack-back-to-a-table-body-context.html`
- `external/wpt/html/syntax/parsing/template/clearing-the-stack-back-to-a-given-context/clearing-stack-back-to-a-table-context.html`
- `external/wpt/html/syntax/parsing/template/creating-an-element-for-the-token/template-owner-document.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests1`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests20`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests23`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=doctype01`
- `external/wpt/html/syntax/parsing/math-parse01.html`
- `external/wpt/html/syntax/parsing/custom-element-reparenting.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=isindex`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=inbody01`
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting-shadow-cycle.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=menuitem-element`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=adoption01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=domjs-unsafe`
- `external/wpt/html/syntax/parsing/Document.getElementsByTagName-foreign-02.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests3`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=pending-spec-changes`
- `external/wpt/html/syntax/parsing/DOMContentLoaded-defer-task-order.tentative.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=html5test-com`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=search-element`
- `external/wpt/html/syntax/parsing/noscript-template-querySelector.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=webkit01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=quirks01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests14`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=inbody01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests2`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests15`
- `external/wpt/html/syntax/parsing/foster-parenting-into-template-element.html`
- `external/wpt/html/syntax/parsing/adoption_agency_check_the_end_tag_name.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=adoption02`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tables01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests3`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=template`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=scripted_webkit01`
- `external/wpt/html/syntax/parsing/newline-normalization-cr-then-lf.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=adoption02`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests15`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests8`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=html5test-com`
- `external/wpt/html/syntax/parsing/insert-into-nonempty-document.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=menuitem-element`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=template`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=plain-text-unsafe`
- `external/wpt/html/syntax/parsing/meta-inhead-insertion-mode.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=inbody01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests22`
- `external/wpt/html/syntax/parsing/parser-text-node-coalescing-and-mutations.html`
- `external/wpt/html/syntax/parsing/custom-element-reparenting-shadow-cycle.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests8`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=scripted_foster01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests10`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=scripted_foster01`
- `external/wpt/html/syntax/parsing/quotes-in-meta.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests21`
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting-inner-loop-cycle.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests_innerHTML_1`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=plain-text-unsafe`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=scripted_webkit01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests14`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests21`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests6`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=search-element`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=entities01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=math`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=webkit01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=scripted_webkit01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests21`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests7`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=pending-spec-changes-plain-text-unsafe`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=template`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests23`
- `external/wpt/html/syntax/parsing/form-element-pointer-in-template.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests18`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests25`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=processing-instructions`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests5`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests12`
- `external/wpt/html/syntax/parsing/doctype-system-identifier-distinction.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tricky01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=scripted_adoption01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests17`
- `external/wpt/html/syntax/parsing/ambiguous-ampersand.html`
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting-template-cycle.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=pending-spec-changes-plain-text-unsafe`
- `external/wpt/html/syntax/parsing/unclosed-svg-script.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests22`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests18`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests25`
- `external/wpt/html/syntax/parsing/custom-element-reparenting-template-cycle.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests16`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests26`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests9`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=entities02`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=namespace-sensitivity`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=blocks`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests10`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=webkit02`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=quirks01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests5`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=processing-instructions`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=ruby`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests26`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=domjs-unsafe`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests17`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=scripted_ark`
- `external/wpt/html/syntax/parsing/math-parse03.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=scripted_ark`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests12`
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting-cycle.html`
- `external/wpt/html/syntax/parsing/html_content_in_foreign_context.html`
- `external/wpt/html/syntax/parsing/processing-instruction-parsing.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=svg`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=void-in-phrasing`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests16`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=entities02`
- `external/wpt/html/syntax/parsing/no-doctype-name.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=domjs-unsafe`
- `external/wpt/html/syntax/parsing/cdata-in-integration-point-fragment.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests26`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests5`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=menuitem-element`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=ruby`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=adoption01`
- `external/wpt/html/syntax/parsing/inhead-noscript-head.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=blocks`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests11`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests25`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests16`
- `external/wpt/html/syntax/parsing/Object-prototype-names.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=foreign-fragment`
- `external/wpt/html/syntax/parsing/named-character-references.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests24`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests15`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests6`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=comments01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=isindex`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests11`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=search-element`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=blocks`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests22`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=entities02`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests24`
- `external/wpt/html/syntax/parsing/zero.html`
- `external/wpt/html/syntax/parsing/Document.getElementsByTagName-foreign-01.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests8`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=scripted_adoption01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests11`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=doctype01`
- `external/wpt/html/syntax/parsing/foster-parenting-into-document-with-element-child.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=comments01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests1`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=namespace-sensitivity`
- `external/wpt/html/syntax/parsing/html-integration-point.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests7`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests24`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests18`
- `external/wpt/html/syntax/parsing/misnested-form-in-template.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=entities01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests2`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tricky01`
- `external/wpt/html/syntax/parsing/DOMContentLoaded-defer.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests17`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=entities01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=ruby`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=scripted_adoption01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=webkit02`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests7`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=main-element`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=comments01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests9`
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=adoption01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests20`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests4`
- `external/wpt/html/syntax/parsing/empty-doctype-ids.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=scripted_ark`
- `external/wpt/html/syntax/parsing/adoption-agency-remove-steps.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=scriptdata01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=scriptdata01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=pending-spec-changes`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests10`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tables01`
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting-document-target.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests9`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tables01`
- `external/wpt/html/syntax/parsing/Element.getElementsByTagName-foreign-01.html`
- `external/wpt/html/syntax/parsing/Element.getElementsByTagName-foreign-02.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=void-in-phrasing`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=isindex`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=void-in-phrasing`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests6`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=html5test-com`
- `external/wpt/html/syntax/parsing/foster-parenting-moved-table.window.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=scriptdata01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=quirks01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=scripted_foster01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=doctype01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests2`
- `external/wpt/html/syntax/parsing/truncated-markup-declaration-at-eof.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=main-element`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=pending-spec-changes-plain-text-unsafe`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests12`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=main-element`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=pending-spec-changes`
- `external/wpt/html/syntax/parsing/the-end.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests20`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=processing-instructions`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=namespace-sensitivity`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=webkit01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests3`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1a.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1f.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-ua-stylesheet.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-2.svg`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-infinite-loop.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1e.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1c.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-scroll-to-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-007.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1g.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-004.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1b.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-and-details.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-005.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1d.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-fragment-navigation.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggleEvent.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-ax-slot-recalc-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/closed-details-layout-apis.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-findstring-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-top-layer-elements-in-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-details-element-fragment.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-cq-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute-dynamic-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source-commandfor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/modified-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-summary-change-after-rendering.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-add-summary.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-name-exclusivity-fragment-insertion.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-content-user-modify.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-window-find-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-keyboard-activation.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-default-value.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter-frame.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-zero.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-positive.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-order.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-negative.html`

</details>

### Regressions: Passed

409 tests ran as expected, 4 didn't: 4 of them also fail without the feature.

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

416 tests: 409 passed, 3 skipped, 4 known failures.

#### Didn't pass or didn't run

- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests19`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=plain-text-unsafe`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests19`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests19`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting-pagehide.tentative.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `html5lib/generated/run-foreign-fragment-write.html`: **skipped**. Chromium's NeverFixTests skips it: These html5lib parser tests always time out. (`html5lib/generated/run-foreign-fragment-write.html [ Skip ]`)
- `html5lib/generated/run-foreign-fragment-data.html`: **skipped**. Chromium's NeverFixTests skips it: These html5lib parser tests always time out. (`html5lib/generated/run-foreign-fragment-data.html [ Skip ]`)

<details markdown="1"><summary>409 passed</summary>

- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/ignore-head-token.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/start-tag-html.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/ignore-frameset-token.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/ignore-html-token.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/start-tag-body.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/template-end-tag-without-start-one.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/generating-of-implied-end-tags.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/ignore-body-token.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-frameset-insertion-mode/end-tag-frameset.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-table-insertion-mode/end-tag-table.html`
- `external/wpt/html/syntax/parsing/template/appending-to-a-template/template-child-nodes.html`
- `external/wpt/html/syntax/parsing/template/clearing-the-stack-back-to-a-given-context/clearing-stack-back-to-a-table-body-context.html`
- `external/wpt/html/syntax/parsing/template/clearing-the-stack-back-to-a-given-context/clearing-stack-back-to-a-table-row-context.html`
- `external/wpt/html/syntax/parsing/template/clearing-the-stack-back-to-a-given-context/clearing-stack-back-to-a-table-context.html`
- `external/wpt/html/syntax/parsing/template/creating-an-element-for-the-token/template-owner-document.html`
- `external/wpt/html/syntax/parsing/template/additions-to-foster-parenting/template-is-a-foster-parent-element.html`
- `external/wpt/html/syntax/parsing/template/additions-to-foster-parenting/template-is-not-a-foster-parent-element.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-head-insertion-mode/generating-of-implied-end-tags.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-head-insertion-mode/template-end-tag-without-start-one.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=html5test-com`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=domjs-unsafe`
- `external/wpt/html/syntax/parsing/form-element-pointer-in-template.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests14`
- `external/wpt/html/syntax/parsing/unclosed-svg-script.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-swap-empty-list-001.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-001.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-002.html`
- `external/wpt/html/syntax/parsing/crashtests/reconstruct-active-formatting-elements-001.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-pagehide-reentrant-write.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-bailout-001.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-custom-furthest-block.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-shift-001.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-cycle-mutation.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=isindex`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests26`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=inbody01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests18`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=blocks`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=pending-spec-changes`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests7`
- `external/wpt/html/syntax/parsing/truncated-markup-declaration-at-eof.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=webkit02`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=search-element`
- `external/wpt/html/syntax/parsing/Document.getElementsByTagName-foreign-02.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=entities01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=adoption01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tricky01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=processing-instructions`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=main-element`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=comments01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=adoption02`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=scriptdata01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests3`
- `external/wpt/html/syntax/parsing/foster-parenting-into-template-element.html`
- `external/wpt/html/syntax/parsing/noscript-template-querySelector.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=doctype01`
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting-shadow-cycle.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests17`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests18`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests26`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests23`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests5`
- `external/wpt/html/syntax/parsing/html-integration-point.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests24`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests8`
- `external/wpt/html/syntax/parsing/foster-parenting-into-document-with-element-child.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests10`
- `external/wpt/html/syntax/parsing/foreign_content_dom_properties.html`
- `external/wpt/html/syntax/parsing/quotes-in-meta.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests1`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests2`
- `external/wpt/html/syntax/parsing/math-parse03.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests6`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=entities02`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests21`
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting-inner-loop-cycle.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=math`
- `external/wpt/html/syntax/parsing/custom-element-reparenting-shadow-cycle.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=plain-text-unsafe`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=menuitem-element`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests3`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests16`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=isindex`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=namespace-sensitivity`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests25`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=scripted_webkit01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests5`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=scripted_webkit01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tricky01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests11`
- `external/wpt/html/syntax/parsing/Element.getElementsByTagName-foreign-01.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests20`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests26`
- `external/wpt/html/syntax/parsing/newline-normalization-cr-then-lf.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=domjs-unsafe`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=search-element`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests11`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=webkit02`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests17`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=inbody01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=entities01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests20`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=scripted_webkit01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tables01`
- `external/wpt/html/syntax/parsing/adoption-agency-remove-steps.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=svg`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=main-element`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests25`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=doctype01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=doctype01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests15`
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting-document-target.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=processing-instructions`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=processing-instructions`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=scriptdata01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=void-in-phrasing`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests10`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=entities02`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=blocks`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=template`
- `external/wpt/html/syntax/parsing/ambiguous-ampersand.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests22`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=search-element`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests6`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=entities02`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests23`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=comments01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=adoption02`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests2`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=foreign-fragment`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests17`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tricky01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests8`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests3`
- `external/wpt/html/syntax/parsing/DOMContentLoaded-defer.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=namespace-sensitivity`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=adoption01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests16`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests1`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests20`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=quirks01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=comments01`
- `external/wpt/html/syntax/parsing/consecutive-newline-whitespace-in-head.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=webkit02`
- `external/wpt/html/syntax/parsing/html_content_in_foreign_context.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests12`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests22`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=scripted_ark`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=scripted_adoption01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests9`
- `external/wpt/html/syntax/parsing/math-parse01.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests9`
- `external/wpt/html/syntax/parsing/processing-instruction-parsing.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=menuitem-element`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=domjs-unsafe`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=webkit01`
- `external/wpt/html/syntax/parsing/Element.getElementsByTagName-foreign-02.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=quirks01`
- `external/wpt/html/syntax/parsing/Document.getElementsByTagName-foreign-01.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests14`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests9`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=scripted_foster01`
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting-template-cycle.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=adoption01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests10`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=ruby`
- `external/wpt/html/syntax/parsing/zero.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=pending-spec-changes-plain-text-unsafe`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=adoption02`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=inbody01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests21`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests16`
- `external/wpt/html/syntax/parsing/the-end.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests_innerHTML_1`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=scripted_ark`
- `external/wpt/html/syntax/parsing/misnested-form-in-template.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests2`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests11`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests4`
- `external/wpt/html/syntax/parsing/foster-parenting-moved-table.window.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=blocks`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=html5test-com`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=ruby`
- `external/wpt/html/syntax/parsing/adoption_agency_check_the_end_tag_name.html`
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting-cycle.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tables01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=ruby`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=isindex`
- `external/wpt/html/syntax/parsing/insert-into-nonempty-document.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=template`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=scriptdata01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests7`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=scripted_foster01`
- `external/wpt/html/syntax/parsing/cdata-in-integration-point-fragment.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests18`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=pending-spec-changes`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests1`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=void-in-phrasing`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=template`
- `external/wpt/html/syntax/parsing/DOMContentLoaded-defer-task-order.tentative.html`
- `external/wpt/html/syntax/parsing/meta-inhead-insertion-mode.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests25`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=pending-spec-changes-plain-text-unsafe`
- `external/wpt/html/syntax/parsing/Object-prototype-names.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests6`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=pending-spec-changes-plain-text-unsafe`
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting.html`
- `external/wpt/html/syntax/parsing/parser-text-node-coalescing-and-mutations.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=void-in-phrasing`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=menuitem-element`
- `external/wpt/html/syntax/parsing/no-doctype-name.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=scripted_ark`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests15`
- `external/wpt/html/syntax/parsing/custom-element-reparenting-template-cycle.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests12`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests21`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests15`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=pending-spec-changes`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests5`
- `external/wpt/html/syntax/parsing/custom-element-reparenting.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=quirks01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests14`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=scripted_foster01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=scripted_adoption01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests8`
- `external/wpt/html/syntax/parsing/inhead-noscript-head.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=plain-text-unsafe`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=entities01`
- `external/wpt/html/syntax/parsing/empty-doctype-ids.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=scripted_adoption01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tables01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests7`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=html5test-com`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=main-element`
- `external/wpt/html/syntax/parsing/doctype-system-identifier-distinction.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests23`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=webkit01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests24`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=namespace-sensitivity`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests24`
- `external/wpt/html/syntax/parsing/named-character-references.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests12`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests22`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=webkit01`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-infinite-loop.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1c.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-002.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-scroll-to-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-001.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1f.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-ua-stylesheet.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-007.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-005.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-fragment-navigation.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1a.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-004.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-2.svg`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-and-details.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1b.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1g.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1e.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1d.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter-frame.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-default-value.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-positive.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-order.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-negative.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-zero.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-keyboard-activation.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/modified-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute-dynamic-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/closed-details-layout-apis.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-details-element-fragment.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-summary-change-after-rendering.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source-commandfor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggleEvent.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-window-find-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-top-layer-elements-in-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-findstring-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-add-summary.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-name-exclusivity-fragment-insertion.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-cq-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-content-user-modify.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-ax-slot-recalc-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details.html`
- `html5lib/generated/run-pending-spec-changes-plain-text-unsafe-write.html`
- `html5lib/generated/run-adoption01-write.html`
- `html5lib/generated/run-tests14-write.html`
- `html5lib/generated/run-blocks-data.html`
- `html5lib/generated/run-tests3-data.html`
- `html5lib/generated/run-tests22-data.html`
- `html5lib/generated/run-tests7-write.html`
- `html5lib/generated/run-svg-write.html`
- `html5lib/generated/run-tests10-write.html`
- `html5lib/generated/run-pending-spec-changes-write.html`
- `html5lib/generated/run-tests11-write.html`
- `html5lib/generated/run-tests1-write.html`
- `html5lib/generated/run-entities02-write.html`
- `html5lib/generated/run-tests18-write.html`
- `html5lib/generated/run-pending-spec-changes-plain-text-unsafe-data.html`
- `html5lib/generated/run-tests22-write.html`
- `html5lib/generated/run-pending-spec-changes-data.html`
- `html5lib/generated/run-tests24-write.html`
- `html5lib/generated/run-domjs-unsafe-data.html`
- `html5lib/generated/run-tricky01-data.html`
- `html5lib/generated/run-adoption01-data.html`
- `html5lib/generated/run-tests7-data.html`
- `html5lib/generated/run-tests10-data.html`
- `html5lib/generated/run-menuitem-element-write.html`
- `html5lib/generated/run-doctype01-data.html`
- `html5lib/generated/run-tricky01-write.html`
- `html5lib/generated/run-blocks-write.html`
- `html5lib/generated/run-tests19-data.html`
- `html5lib/generated/run-tests25-write.html`
- `html5lib/generated/run-tests3-write.html`
- `html5lib/generated/run-tests21-data.html`
- `html5lib/generated/run-tables01-data.html`
- `html5lib/generated/run-tests2-write.html`
- `html5lib/generated/run-tests_innerHTML_1-write.html`
- `html5lib/generated/run-math-write.html`
- `html5lib/generated/run-search-element-data.html`
- `html5lib/generated/run-plain-text-unsafe-write.html`
- `html5lib/generated/run-inbody01-write.html`
- `html5lib/generated/run-entities01-write.html`
- `html5lib/generated/run-tests6-data.html`
- `html5lib/generated/run-webkit01-write.html`
- `html5lib/generated/run-menuitem-element-data.html`
- `html5lib/generated/run-tests16-data.html`
- `html5lib/generated/run-isindex-data.html`
- `html5lib/generated/run-adoption02-write.html`
- `html5lib/generated/run-entities01-data.html`
- `html5lib/generated/run-tests4-data.html`
- `html5lib/generated/run-tests9-data.html`
- `html5lib/generated/run-html5test-com-data.html`
- `html5lib/generated/run-html5test-com-write.html`
- `html5lib/generated/run-tests9-write.html`
- `html5lib/generated/run-webkit02-data.html`
- `html5lib/generated/run-webkit02-write.html`
- `html5lib/generated/run-search-element-write.html`
- `html5lib/generated/run-tests26-data.html`
- `html5lib/generated/run-entities02-data.html`
- `html5lib/generated/run-tests12-data.html`
- `html5lib/generated/run-tests12-write.html`
- `html5lib/generated/run-domjs-unsafe-write.html`
- `html5lib/generated/run-tests8-write.html`
- `html5lib/generated/run-tests_innerHTML_1-data.html`
- `html5lib/generated/run-namespace-sensitivity-write.html`
- `html5lib/generated/run-tests26-write.html`
- `html5lib/generated/run-inbody01-data.html`
- `html5lib/generated/run-scriptdata01-data.html`
- `html5lib/generated/run-tests21-write.html`
- `html5lib/generated/run-adoption02-data.html`
- `html5lib/generated/run-tests20-write.html`
- `html5lib/generated/run-tests6-write.html`
- `html5lib/generated/run-tests16-write.html`
- `html5lib/generated/run-scriptdata01-write.html`
- `html5lib/generated/run-svg-data.html`
- `html5lib/generated/run-tests25-data.html`
- `html5lib/generated/run-ruby-data.html`
- `html5lib/generated/run-isindex-write.html`
- `html5lib/generated/run-tests17-write.html`
- `html5lib/generated/run-tests17-data.html`
- `html5lib/generated/run-tests18-data.html`
- `html5lib/generated/run-main-element-write.html`
- `html5lib/generated/run-namespace-sensitivity-data.html`
- `html5lib/generated/run-tests23-write.html`
- `html5lib/generated/run-webkit01-data.html`
- `html5lib/generated/run-quirks01-write.html`
- `html5lib/generated/run-tables01-write.html`
- `html5lib/generated/run-comments01-data.html`
- `html5lib/generated/run-tests1-data.html`
- `html5lib/generated/run-tests11-data.html`
- `html5lib/generated/run-doctype01-write.html`
- `html5lib/generated/run-tests15-data.html`
- `html5lib/generated/run-tests8-data.html`
- `html5lib/generated/run-tests23-data.html`
- `html5lib/generated/run-tests15-write.html`
- `html5lib/generated/run-tests4-write.html`
- `html5lib/generated/run-tests20-data.html`
- `html5lib/generated/run-math-data.html`
- `html5lib/generated/run-tests24-data.html`
- `html5lib/generated/run-plain-text-unsafe-data.html`
- `html5lib/generated/run-template-data.html`
- `html5lib/generated/run-tests14-data.html`
- `html5lib/generated/run-comments01-write.html`
- `html5lib/generated/run-tests5-write.html`
- `html5lib/generated/run-ruby-write.html`
- `html5lib/generated/run-tests19-write.html`
- `html5lib/generated/run-noscript01-write.html`
- `html5lib/generated/run-template-write.html`
- `html5lib/generated/run-quirks01-data.html`
- `html5lib/generated/run-tests5-data.html`
- `html5lib/generated/run-noscript01-data.html`
- `html5lib/generated/run-main-element-data.html`
- `html5lib/generated/run-tests2-data.html`
- `html5lib/webkit-resumer.html`

</details>

### Security review: Passed

- Rule of 2: the code handles untrusted page input (markup, script, keys) in C++, but only in the sandboxed renderer, with no new IPC, Mojo or browser-process code.
- Parser changes only reorder where HTML elements are inserted and reopen an existing wrapper child as a second body start tag does; the stack depth limit and Attach() checks still apply.
- Attribute writes in insertion and removal steps follow the details element's precedent and dispatch no events.
- beforetoggle listeners can mutate the tree, so select-a-tab-for-the-user re-checks that the tab is still a tab of the element, enabled, and unselected before selecting.
- The focus-navigation loop that skips a strip's tabs moves forward on each step and ends at null.
- The collection_type_ bitfield is widened from 5 to 6 bits so the stacked collection types don't overflow.
- Independent review: ok.
- It found one robustness issue in the new parser code: script that moved an open wrapper under its own tabs element could get that element onto the stack of open elements twice; reopening now skips any element already on the stack.
- Everything else runs only in the sandboxed renderer with no new IPC.
- Attribute merges still go through the Sanitizer, beforetoggle listeners are re-checked before the selection changes, and the focus-skipping loop always moves forward and ends.

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Pending**

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/tabs-element-v2`.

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
