# The `tabs` element, version 2 patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

271/300 proposal tests; web_tests: 12 tests ran as expected, 3 didn't: New failures: wpt_internal/tabs-element-v2/examples.html, wpt_internal/tabs-element-v2/focus.html, wpt_internal/tabs-element-v2/keyboard.html

Ran 2026-12-25 09:06 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

32 tests: 24 passed, 3 skipped, 5 failed.

#### Didn't pass or didn't run

- `tabs-element-v2/tests/examples.html`: **failed** (11/12 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the example of a page&#39;s own layout
  assert_equals: the keys follow the layout: Down goes to the next tab, with no orientation attribute expected &quot;focus t2, selected t2&quot; but got &quot;focus t1, selected t1&quot;</pre>

  </details>
- `tabs-element-v2/tests/keyboard.html`: **failed** (32/60 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the arrow keys swap with the direction of the strip, not with that of the tabs element
  assert_equals: after Left: the CSS direction property lays the tabs out from the right, so it swaps them too expected &quot;focus t1, selected t1&quot; but got &quot;focus t2, selected t2&quot;
  FAIL  the arrow keys follow the writing mode
  assert_equals: after Right: the row runs down the screen, and so do the keys (#keyboard) expected &quot;focus t1, selected t1&quot; but got &quot;focus t2, selected t2&quot;
  FAIL  the keys follow the layout: a style that makes a column
  assert_equals: after Down: (#the-tabstrip-element, #keyboard) expected &quot;focus t2, selected t2&quot; but got &quot;focus t1, selected t1&quot;
  FAIL  the keys follow the layout: a style that makes a row, with orientation=vertical
  assert_equals: after Right: (#the-tabstrip-element, #keyboard) expected &quot;focus t2, selected t2&quot; but got &quot;focus t1, selected t1&quot;
  FAIL  the keys follow the layout: a reversed row
  assert_equals: after Left: (#the-tabstrip-element, #keyboard) expected &quot;focus t2, selected t2&quot; but got &quot;focus t3, selected t3&quot;
  FAIL  the keys follow the layout: a reversed row, right to left
  assert_equals: after Right: (#the-tabstrip-element, #keyboard) expected &quot;focus t2, selected t2&quot; but got &quot;focus t3, selected t3&quot;
  FAIL  the keys follow the layout: a reversed column
  assert_equals: after Up: (#the-tabstrip-element, #keyboard) expected &quot;focus t2, selected t2&quot; but got &quot;focus t1, selected t1&quot;
  FAIL  the keys follow the layout: a column in vertical-rl
  assert_equals: after Left: (#the-tabstrip-element, #keyboard) expected &quot;focus t2, selected t2&quot; but got &quot;focus t1, selected t1&quot;
  FAIL  the keys follow the layout: a column in vertical-lr
  assert_equals: after Right: (#the-tabstrip-element, #keyboard) expected &quot;focus t2, selected t2&quot; but got &quot;focus t1, selected t1&quot;
  FAIL  the keys follow the layout: a row in vertical-rl, right to left
  assert_equals: after Up: (#the-tabstrip-element, #keyboard) expected &quot;focus t2, selected t2&quot; but got &quot;focus t1, selected t1&quot;
  FAIL  the keys follow the layout: a row in sideways-lr
  assert_equals: after Up: (#the-tabstrip-element, #keyboard) expected &quot;focus t2, selected t2&quot; but got &quot;focus t1, selected t1&quot;
  FAIL  the keys follow the layout: a row in sideways-lr, right to left
  assert_equals: after Down: (#the-tabstrip-element, #keyboard) expected &quot;focus t2, selected t2&quot; but got &quot;focus t1, selected t1&quot;
  FAIL  the keys follow the layout: a column in sideways-rl
  assert_equals: after Left: (#the-tabstrip-element, #keyboard) expected &quot;focus t2, selected t2&quot; but got &quot;focus t1, selected t1&quot;
  FAIL  the keys follow the layout: an inline-flex column
  assert_equals: after Down: (#the-tabstrip-element, #keyboard) expected &quot;focus t2, selected t2&quot; but got &quot;focus t1, selected t1&quot;
  FAIL  the keys go through the tabs in the order of reading-flow
  assert_equals: after Left: with reading-flow: flex-visual the keys go through the tabs in the order they are seen (#keyboard, forward key and move to a tab) expected &quot;focus t2, selected t2&quot; but got &quot;focus t3, selected t3&quot;
  FAIL  a media query that starts to match changes the keys
  assert_equals: after Down: now it matches, so the strip is a column (#keyboard) expected &quot;focus t3, selected t3&quot; but got &quot;focus t2, selected t2&quot;
  FAIL  a style that changes while a tab has focus changes the keys, and not the attribute
  assert_equals: after Down: the style at the time of the key press counts (#keyboard) expected &quot;focus t2, selected t2&quot; but got &quot;focus t1, selected t1&quot;
  FAIL  Space does nothing if focus moves while it is down, or if the page cancels keydown or keyup
  assert_equals: nor when focus went away and came back while Space was down expected 0 but got 1
  FAIL  moving to a tab scrolls it into view, and scrolls nothing when it already is
  assert_approx_equals: from below it, the page scrolls up until the tab is just in view, at the top (#keyboard, move to a tab, step 4) expected 0 +/- 1 but got 370.796875
  FAIL  moving to a tab in a strip that scrolls shows that tab, and scrolls no further
  assert_approx_equals: the strip scrolls until the end of the second tab shows, and no further (#keyboard, move to a tab, step 4) expected 258 +/- 1 but got 408
  FAIL  the arrow keys pass over a hidden tab
  assert_equals: Right passes over it (#keyboard, move to a tab: only tabs that are reachable) expected Element node &lt;tab id=&quot;t3&quot; for=&quot;p3&quot;&gt;Three&lt;/tab&gt; but got Element node &lt;tab id=&quot;t1&quot; for=&quot;p1&quot;&gt;One&lt;/tab&gt;
  FAIL  the arrow keys pass over a tab with display: none
  assert_equals: Right passes over it (#keyboard, move to a tab: only tabs that are reachable) expected Element node &lt;tab id=&quot;t3&quot; for=&quot;p3&quot;&gt;Three&lt;/tab&gt; but got Element node &lt;tab id=&quot;t1&quot; for=&quot;p1&quot;&gt;One&lt;/tab&gt;
  FAIL  the arrow keys pass over a tab with visibility: hidden
  assert_equals: Right passes over it (#keyboard, move to a tab: only tabs that are reachable) expected Element node &lt;tab id=&quot;t3&quot; for=&quot;p3&quot;&gt;Three&lt;/tab&gt; but got Element node &lt;tab id=&quot;t1&quot; for=&quot;p1&quot;&gt;One&lt;/tab&gt;
  FAIL  the arrow keys pass over an inert tab
  assert_equals: Right passes over it (#keyboard, move to a tab: only tabs that are reachable) expected Element node &lt;tab id=&quot;t3&quot; for=&quot;p3&quot;&gt;Three&lt;/tab&gt; but got Element node &lt;tab id=&quot;t1&quot; for=&quot;p1&quot;&gt;One&lt;/tab&gt;
  FAIL  when the open tab is hidden, the Tab key stops at the first one that can be reached
  assert_equals: the strip stop is then the first tab that can be reached (#keyboard, strip stop) expected Element node &lt;tab id=&quot;t2&quot; for=&quot;p2&quot;&gt;Two&lt;/tab&gt; but got Element node &lt;tabpanel id=&quot;p1&quot; active=&quot;&quot;&gt;&lt;p&gt;&lt;span id=&quot;c1&quot;&gt;First panel&lt;...
  FAIL  when the open tab is visibility: hidden, the Tab key stops at the first one that can be reached
  assert_equals: the strip stop is then the first tab that can be reached (#keyboard, strip stop) expected Element node &lt;tab id=&quot;t2&quot; for=&quot;p2&quot;&gt;Two&lt;/tab&gt; but got Element node &lt;tabpanel id=&quot;p1&quot; active=&quot;&quot;&gt;&lt;p&gt;&lt;span id=&quot;c1&quot;&gt;First panel&lt;...
  FAIL  when the open tab is inert, the Tab key stops at the first one that can be reached
  assert_equals: the strip stop is then the first tab that can be reached (#keyboard, strip stop) expected Element node &lt;tab id=&quot;t2&quot; for=&quot;p2&quot;&gt;Two&lt;/tab&gt; but got Element node &lt;tabpanel id=&quot;p1&quot; active=&quot;&quot;&gt;&lt;p&gt;&lt;span id=&quot;c1&quot;&gt;First panel&lt;...
  FAIL  the strip stop moves as a style hides tabs and shows them
  assert_equals: the strip stop follows the style that applies now (#keyboard, strip stop) expected &quot;t2&quot; but got &quot;a1&quot;</pre>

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
- `wpt_internal/tabs-element-v2/keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the tab strip is one stop in the tab order, at the selected tab, and Tab goes on into the active panel
    assert_equals: then the link in the active panel expected Element node &lt;a href=&quot;#x&quot; id=&quot;link&quot;&gt;Link&lt;/a&gt; but got Element node &lt;tabpanel id=&quot;p2&quot; active=&quot;&quot;&gt;&lt;p&gt;&lt;a href=&quot;#x&quot; id=&quot;link&quot;&gt;Lin...
  [FAIL] a panel with something to focus is not a stop
    assert_equals: the link, not the panel expected Element node &lt;a href=&quot;#x&quot; id=&quot;link&quot;&gt;Link&lt;/a&gt; but got Element node &lt;button id=&quot;before&quot;&gt;Before&lt;/button&gt;
  [FAIL] Tab and Shift+Tab from any tab leave the strip as if the selected tab had focus
    assert_equals: Tab goes into the active panel, not to the selected tab expected Element node &lt;a href=&quot;#x&quot; id=&quot;link&quot;&gt;Link&lt;/a&gt; but got Element node &lt;tabpanel id=&quot;p2&quot; active=&quot;&quot;&gt;&lt;p&gt;&lt;a href=&quot;#x&quot; id=&quot;link&quot;&gt;Lin...
  [FAIL] the keys do nothing to the tabs while Ctrl is held down
    assert_equals: Ctrl+Left keeps its usual meaning (#keyboard) expected &quot;focus t2, selected t2&quot; but got &quot;focus t1, selected t1&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tabs-element-v2/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/tabs-element-v2/manual/drawing-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/tabs-element-v2/manual/find-in-page-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>24 passed</summary>

- `tabs-element-v2/tests/accessibility.html` (8/8 subtests)
- `tabs-element-v2/tests/events.html` (42/42 subtests)
- `tabs-element-v2/tests/focus.html` (35/35 subtests)
- `tabs-element-v2/tests/idl.html` (18/18 subtests)
- `tabs-element-v2/tests/pairing.html` (12/12 subtests)
- `tabs-element-v2/tests/parsing.html` (39/39 subtests)
- `tabs-element-v2/tests/rendering.html` (20/20 subtests)
- `tabs-element-v2/tests/revealing.html` (16/16 subtests)
- `tabs-element-v2/tests/selection.html` (35/35 subtests)
- `tabs-element-v2/tests/reftests/styled-bottom.html` (1/1 subtests)
- `tabs-element-v2/tests/reftests/styled-strip.html` (1/1 subtests)
- `tabs-element-v2/tests/reftests/styled-vertical.html` (1/1 subtests)
- `wpt_internal/tabs-element-v2/pairing.html`
- `wpt_internal/tabs-element-v2/reftests/styled-bottom.html`
- `wpt_internal/tabs-element-v2/reftests/styled-strip.html`
- `wpt_internal/tabs-element-v2/reftests/styled-vertical.html`
- `wpt_internal/tabs-element-v2/idl.html`
- `wpt_internal/tabs-element-v2/edge-cases.html`
- `wpt_internal/tabs-element-v2/parsing.html`
- `wpt_internal/tabs-element-v2/selection.html`
- `wpt_internal/tabs-element-v2/rendering.html`
- `wpt_internal/tabs-element-v2/events.html`
- `wpt_internal/tabs-element-v2/accessibility.html`
- `wpt_internal/tabs-element-v2/revealing.html`

</details>

### Memory safety: Not passed

421 tests ran as expected, 7 didn't: 4 of them also fail without the feature. New failures: wpt_internal/tabs-element-v2/keyboard.html, wpt_internal/tabs-element-v2/focus.html, wpt_internal/tabs-element-v2/examples.html

Ran 2026-12-25 09:06 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

434 tests: 421 passed, 6 skipped, 4 known failures, 3 failed.

#### Didn't pass or didn't run

- `wpt_internal/tabs-element-v2/keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the tab strip is one stop in the tab order, at the selected tab, and Tab goes on into the active panel
    assert_equals: then the link in the active panel expected Element node &lt;a href=&quot;#x&quot; id=&quot;link&quot;&gt;Link&lt;/a&gt; but got Element node &lt;tabpanel id=&quot;p2&quot; active=&quot;&quot;&gt;&lt;p&gt;&lt;a href=&quot;#x&quot; id=&quot;link&quot;&gt;Lin...
  [FAIL] a panel with something to focus is not a stop
    assert_equals: the link, not the panel expected Element node &lt;a href=&quot;#x&quot; id=&quot;link&quot;&gt;Link&lt;/a&gt; but got Element node &lt;button id=&quot;before&quot;&gt;Before&lt;/button&gt;
  [FAIL] Tab and Shift+Tab from any tab leave the strip as if the selected tab had focus
    assert_equals: Tab goes into the active panel, not to the selected tab expected Element node &lt;a href=&quot;#x&quot; id=&quot;link&quot;&gt;Link&lt;/a&gt; but got Element node &lt;tabpanel id=&quot;p2&quot; active=&quot;&quot;&gt;&lt;p&gt;&lt;a href=&quot;#x&quot; id=&quot;link&quot;&gt;Lin...
  [FAIL] the keys do nothing to the tabs while Ctrl is held down
    assert_equals: Ctrl+Left keeps its usual meaning (#keyboard) expected &quot;focus t2, selected t2&quot; but got &quot;focus t1, selected t1&quot;
  Harness: the test ran to completion.</pre>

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
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests19`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests19`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests19`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=plain-text-unsafe`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `wpt_internal/tabs-element-v2/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/tabs-element-v2/manual/drawing-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/tabs-element-v2/manual/find-in-page-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `html5lib/generated/run-foreign-fragment-write.html`: **skipped**. Chromium's NeverFixTests skips it: These html5lib parser tests always time out. (`html5lib/generated/run-foreign-fragment-write.html [ Skip ]`)
- `html5lib/generated/run-foreign-fragment-data.html`: **skipped**. Chromium's NeverFixTests skips it: These html5lib parser tests always time out. (`html5lib/generated/run-foreign-fragment-data.html [ Skip ]`)
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting-pagehide.tentative.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>421 passed</summary>

- `wpt_internal/tabs-element-v2/accessibility.html`
- `wpt_internal/tabs-element-v2/revealing.html`
- `wpt_internal/tabs-element-v2/parsing.html`
- `wpt_internal/tabs-element-v2/pairing.html`
- `wpt_internal/tabs-element-v2/reftests/styled-vertical.html`
- `wpt_internal/tabs-element-v2/reftests/styled-strip.html`
- `wpt_internal/tabs-element-v2/reftests/styled-bottom.html`
- `wpt_internal/tabs-element-v2/idl.html`
- `wpt_internal/tabs-element-v2/edge-cases.html`
- `wpt_internal/tabs-element-v2/selection.html`
- `wpt_internal/tabs-element-v2/rendering.html`
- `wpt_internal/tabs-element-v2/events.html`
- `html5lib/generated/run-tests24-data.html`
- `html5lib/generated/run-tests6-data.html`
- `html5lib/generated/run-tests6-write.html`
- `html5lib/generated/run-quirks01-write.html`
- `html5lib/generated/run-pending-spec-changes-write.html`
- `html5lib/generated/run-entities01-write.html`
- `html5lib/generated/run-tests8-write.html`
- `html5lib/generated/run-tests4-data.html`
- `html5lib/generated/run-tests12-data.html`
- `html5lib/generated/run-tests11-write.html`
- `html5lib/generated/run-template-data.html`
- `html5lib/generated/run-tests11-data.html`
- `html5lib/generated/run-tests14-write.html`
- `html5lib/generated/run-tricky01-data.html`
- `html5lib/generated/run-blocks-data.html`
- `html5lib/generated/run-tests10-write.html`
- `html5lib/generated/run-tests10-data.html`
- `html5lib/generated/run-entities02-write.html`
- `html5lib/generated/run-pending-spec-changes-data.html`
- `html5lib/generated/run-tests25-write.html`
- `html5lib/generated/run-menuitem-element-write.html`
- `html5lib/generated/run-search-element-write.html`
- `html5lib/generated/run-template-write.html`
- `html5lib/generated/run-tests9-write.html`
- `html5lib/generated/run-tests7-write.html`
- `html5lib/generated/run-tests3-write.html`
- `html5lib/generated/run-tests16-data.html`
- `html5lib/generated/run-comments01-data.html`
- `html5lib/generated/run-tests24-write.html`
- `html5lib/generated/run-tests17-data.html`
- `html5lib/generated/run-svg-write.html`
- `html5lib/generated/run-tests1-write.html`
- `html5lib/generated/run-domjs-unsafe-write.html`
- `html5lib/generated/run-pending-spec-changes-plain-text-unsafe-write.html`
- `html5lib/generated/run-entities02-data.html`
- `html5lib/generated/run-tests_innerHTML_1-write.html`
- `html5lib/generated/run-webkit02-write.html`
- `html5lib/generated/run-tests2-data.html`
- `html5lib/generated/run-entities01-data.html`
- `html5lib/generated/run-tests15-data.html`
- `html5lib/generated/run-isindex-write.html`
- `html5lib/generated/run-tests9-data.html`
- `html5lib/generated/run-tests12-write.html`
- `html5lib/generated/run-menuitem-element-data.html`
- `html5lib/generated/run-noscript01-data.html`
- `html5lib/generated/run-tests26-write.html`
- `html5lib/generated/run-tests20-write.html`
- `html5lib/generated/run-doctype01-write.html`
- `html5lib/generated/run-inbody01-data.html`
- `html5lib/generated/run-tests7-data.html`
- `html5lib/generated/run-webkit02-data.html`
- `html5lib/generated/run-tests19-write.html`
- `html5lib/generated/run-main-element-write.html`
- `html5lib/generated/run-quirks01-data.html`
- `html5lib/generated/run-tests5-data.html`
- `html5lib/generated/run-tricky01-write.html`
- `html5lib/generated/run-tests_innerHTML_1-data.html`
- `html5lib/generated/run-math-data.html`
- `html5lib/generated/run-tests17-write.html`
- `html5lib/generated/run-doctype01-data.html`
- `html5lib/generated/run-scriptdata01-write.html`
- `html5lib/generated/run-scriptdata01-data.html`
- `html5lib/generated/run-tests3-data.html`
- `html5lib/generated/run-noscript01-write.html`
- `html5lib/generated/run-html5test-com-write.html`
- `html5lib/generated/run-main-element-data.html`
- `html5lib/generated/run-tests21-write.html`
- `html5lib/generated/run-webkit01-write.html`
- `html5lib/generated/run-ruby-data.html`
- `html5lib/generated/run-adoption02-write.html`
- `html5lib/generated/run-tests25-data.html`
- `html5lib/generated/run-tests4-write.html`
- `html5lib/generated/run-tests22-data.html`
- `html5lib/generated/run-plain-text-unsafe-write.html`
- `html5lib/generated/run-tests15-write.html`
- `html5lib/generated/run-math-write.html`
- `html5lib/generated/run-tests20-data.html`
- `html5lib/generated/run-tests21-data.html`
- `html5lib/generated/run-adoption01-write.html`
- `html5lib/generated/run-svg-data.html`
- `html5lib/generated/run-tests22-write.html`
- `html5lib/generated/run-adoption01-data.html`
- `html5lib/generated/run-plain-text-unsafe-data.html`
- `html5lib/generated/run-tests18-data.html`
- `html5lib/generated/run-ruby-write.html`
- `html5lib/generated/run-domjs-unsafe-data.html`
- `html5lib/generated/run-tests14-data.html`
- `html5lib/generated/run-search-element-data.html`
- `html5lib/generated/run-blocks-write.html`
- `html5lib/generated/run-tests8-data.html`
- `html5lib/generated/run-tests5-write.html`
- `html5lib/generated/run-inbody01-write.html`
- `html5lib/generated/run-tests23-data.html`
- `html5lib/generated/run-html5test-com-data.html`
- `html5lib/generated/run-tests23-write.html`
- `html5lib/generated/run-tests18-write.html`
- `html5lib/generated/run-tests26-data.html`
- `html5lib/generated/run-tests2-write.html`
- `html5lib/generated/run-webkit01-data.html`
- `html5lib/generated/run-tables01-data.html`
- `html5lib/generated/run-tests1-data.html`
- `html5lib/generated/run-comments01-write.html`
- `html5lib/generated/run-adoption02-data.html`
- `html5lib/generated/run-tests16-write.html`
- `html5lib/generated/run-pending-spec-changes-plain-text-unsafe-data.html`
- `html5lib/generated/run-isindex-data.html`
- `html5lib/generated/run-namespace-sensitivity-write.html`
- `html5lib/generated/run-tests19-data.html`
- `html5lib/generated/run-namespace-sensitivity-data.html`
- `html5lib/generated/run-tables01-write.html`
- `html5lib/webkit-resumer.html`
- `external/wpt/html/syntax/parsing/crashtests/reconstruct-active-formatting-elements-001.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-custom-furthest-block.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-cycle-mutation.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-001.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-002.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-swap-empty-list-001.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-pagehide-reentrant-write.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-bailout-001.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-shift-001.html`
- `external/wpt/html/syntax/parsing/template/additions-to-foster-parenting/template-is-not-a-foster-parent-element.html`
- `external/wpt/html/syntax/parsing/template/additions-to-foster-parenting/template-is-a-foster-parent-element.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/start-tag-body.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/generating-of-implied-end-tags.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/start-tag-html.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/ignore-html-token.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/ignore-frameset-token.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/ignore-body-token.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/ignore-head-token.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/template-end-tag-without-start-one.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-frameset-insertion-mode/end-tag-frameset.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-head-insertion-mode/template-end-tag-without-start-one.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-head-insertion-mode/generating-of-implied-end-tags.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-table-insertion-mode/end-tag-table.html`
- `external/wpt/html/syntax/parsing/template/appending-to-a-template/template-child-nodes.html`
- `external/wpt/html/syntax/parsing/template/clearing-the-stack-back-to-a-given-context/clearing-stack-back-to-a-table-context.html`
- `external/wpt/html/syntax/parsing/template/clearing-the-stack-back-to-a-given-context/clearing-stack-back-to-a-table-body-context.html`
- `external/wpt/html/syntax/parsing/template/clearing-the-stack-back-to-a-given-context/clearing-stack-back-to-a-table-row-context.html`
- `external/wpt/html/syntax/parsing/template/creating-an-element-for-the-token/template-owner-document.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=processing-instructions`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=comments01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests6`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=adoption01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests17`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests10`
- `external/wpt/html/syntax/parsing/custom-element-reparenting.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests22`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=webkit01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests16`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests21`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=scripted_ark`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=isindex`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=pending-spec-changes`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=void-in-phrasing`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests2`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests24`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=webkit02`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests7`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=quirks01`
- `external/wpt/html/syntax/parsing/parser-text-node-coalescing-and-mutations.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=html5test-com`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=doctype01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=comments01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests11`
- `external/wpt/html/syntax/parsing/unclosed-svg-script.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests26`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=main-element`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests3`
- `external/wpt/html/syntax/parsing/custom-element-reparenting-shadow-cycle.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests6`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests15`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=adoption02`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests9`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=adoption01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests15`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=template`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests1`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=plain-text-unsafe`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=pending-spec-changes`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests9`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests25`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=adoption01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=webkit01`
- `external/wpt/html/syntax/parsing/no-doctype-name.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=blocks`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests11`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests3`
- `external/wpt/html/syntax/parsing/the-end.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=scripted_foster01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests10`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=search-element`
- `external/wpt/html/syntax/parsing/Document.getElementsByTagName-foreign-02.html`
- `external/wpt/html/syntax/parsing/processing-instruction-parsing.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests7`
- `external/wpt/html/syntax/parsing/doctype-system-identifier-distinction.html`
- `external/wpt/html/syntax/parsing/empty-doctype-ids.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=namespace-sensitivity`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests23`
- `external/wpt/html/syntax/parsing/DOMContentLoaded-defer-task-order.tentative.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests_innerHTML_1`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=entities02`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests21`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests10`
- `external/wpt/html/syntax/parsing/custom-element-reparenting-template-cycle.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=inbody01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=scripted_adoption01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=pending-spec-changes-plain-text-unsafe`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=pending-spec-changes`
- `external/wpt/html/syntax/parsing/foster-parenting-into-document-with-element-child.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests22`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests17`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=webkit01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=domjs-unsafe`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=domjs-unsafe`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests26`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests25`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=scripted_webkit01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=inbody01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=scripted_ark`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=foreign-fragment`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests6`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tricky01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests1`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=void-in-phrasing`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=entities02`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=processing-instructions`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=webkit02`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests8`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests20`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=html5test-com`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=template`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=scriptdata01`
- `external/wpt/html/syntax/parsing/html_content_in_foreign_context.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=menuitem-element`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=search-element`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=svg`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests21`
- `external/wpt/html/syntax/parsing/foster-parenting-moved-table.window.html`
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting-cycle.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=scripted_adoption01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests5`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=entities01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=main-element`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=scripted_ark`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests18`
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting-template-cycle.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests18`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests8`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tricky01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests18`
- `external/wpt/html/syntax/parsing/Document.getElementsByTagName-foreign-01.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=scriptdata01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests14`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests17`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=pending-spec-changes-plain-text-unsafe`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=void-in-phrasing`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=adoption02`
- `external/wpt/html/syntax/parsing/math-parse01.html`
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting-shadow-cycle.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=comments01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests15`
- `external/wpt/html/syntax/parsing/inhead-noscript-head.html`
- `external/wpt/html/syntax/parsing/DOMContentLoaded-defer.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=search-element`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=template`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tables01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=blocks`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=math`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=adoption02`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests2`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=blocks`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=inbody01`
- `external/wpt/html/syntax/parsing/form-element-pointer-in-template.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tables01`
- `external/wpt/html/syntax/parsing/newline-normalization-cr-then-lf.html`
- `external/wpt/html/syntax/parsing/misnested-form-in-template.html`
- `external/wpt/html/syntax/parsing/foreign_content_dom_properties.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=doctype01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=namespace-sensitivity`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests7`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=processing-instructions`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests24`
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting-document-target.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests20`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests23`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests16`
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests12`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=ruby`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=menuitem-element`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=ruby`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests23`
- `external/wpt/html/syntax/parsing/consecutive-newline-whitespace-in-head.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests8`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=plain-text-unsafe`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=domjs-unsafe`
- `external/wpt/html/syntax/parsing/Object-prototype-names.html`
- `external/wpt/html/syntax/parsing/truncated-markup-declaration-at-eof.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=scripted_webkit01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests9`
- `external/wpt/html/syntax/parsing/noscript-template-querySelector.html`
- `external/wpt/html/syntax/parsing/Element.getElementsByTagName-foreign-01.html`
- `external/wpt/html/syntax/parsing/html-integration-point.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=isindex`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests22`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tricky01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests5`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=menuitem-element`
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting-inner-loop-cycle.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=html5test-com`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests26`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests14`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=scriptdata01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=namespace-sensitivity`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=entities01`
- `external/wpt/html/syntax/parsing/adoption-agency-remove-steps.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests14`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=quirks01`
- `external/wpt/html/syntax/parsing/cdata-in-integration-point-fragment.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=doctype01`
- `external/wpt/html/syntax/parsing/insert-into-nonempty-document.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=main-element`
- `external/wpt/html/syntax/parsing/adoption_agency_check_the_end_tag_name.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=scripted_webkit01`
- `external/wpt/html/syntax/parsing/foster-parenting-into-template-element.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tables01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests2`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests20`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests3`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests4`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests1`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=quirks01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=scripted_foster01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests16`
- `external/wpt/html/syntax/parsing/named-character-references.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests12`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=scripted_adoption01`
- `external/wpt/html/syntax/parsing/math-parse03.html`
- `external/wpt/html/syntax/parsing/quotes-in-meta.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=isindex`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=pending-spec-changes-plain-text-unsafe`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests24`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=webkit02`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests11`
- `external/wpt/html/syntax/parsing/meta-inhead-insertion-mode.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=ruby`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=entities01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests12`
- `external/wpt/html/syntax/parsing/ambiguous-ampersand.html`
- `external/wpt/html/syntax/parsing/zero.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests5`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=scripted_foster01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests25`
- `external/wpt/html/syntax/parsing/Element.getElementsByTagName-foreign-02.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=entities02`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter-frame.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-positive.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-zero.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-negative.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-default-value.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-order.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1d.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1a.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-and-details.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-2.svg`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-007.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1b.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1e.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-004.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1f.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-fragment-navigation.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1c.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-001.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1g.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-infinite-loop.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-005.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-ua-stylesheet.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-scroll-to-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-002.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-keyboard-activation.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/modified-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-details-element-fragment.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-summary-change-after-rendering.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggleEvent.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-cq-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-ax-slot-recalc-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-add-summary.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-top-layer-elements-in-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-content-user-modify.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-name-exclusivity-fragment-insertion.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-findstring-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute-dynamic-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/closed-details-layout-apis.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source-commandfor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-window-find-crash.html`

</details>

### Regressions: Passed

409 tests ran as expected, 4 didn't: 4 of them also fail without the feature.

Ran 2026-12-25 09:06 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

416 tests: 409 passed, 3 skipped, 4 known failures.

#### Didn't pass or didn't run

- `external/wpt/html/syntax/parsing/html5lib_url.html?file=plain-text-unsafe`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests19`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests19`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests19`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting-pagehide.tentative.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `html5lib/generated/run-foreign-fragment-data.html`: **skipped**. Chromium's NeverFixTests skips it: These html5lib parser tests always time out. (`html5lib/generated/run-foreign-fragment-data.html [ Skip ]`)
- `html5lib/generated/run-foreign-fragment-write.html`: **skipped**. Chromium's NeverFixTests skips it: These html5lib parser tests always time out. (`html5lib/generated/run-foreign-fragment-write.html [ Skip ]`)

<details markdown="1"><summary>409 passed</summary>

- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-bailout-001.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-001.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-shift-001.html`
- `external/wpt/html/syntax/parsing/crashtests/reconstruct-active-formatting-elements-001.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-swap-empty-list-001.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-pagehide-reentrant-write.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-cycle-mutation.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-custom-furthest-block.html`
- `external/wpt/html/syntax/parsing/crashtests/adoption-agency-002.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-frameset-insertion-mode/end-tag-frameset.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-head-insertion-mode/generating-of-implied-end-tags.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-head-insertion-mode/template-end-tag-without-start-one.html`
- `external/wpt/html/syntax/parsing/template/additions-to-foster-parenting/template-is-a-foster-parent-element.html`
- `external/wpt/html/syntax/parsing/template/additions-to-foster-parenting/template-is-not-a-foster-parent-element.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/generating-of-implied-end-tags.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/ignore-head-token.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/start-tag-html.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/ignore-body-token.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/start-tag-body.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/ignore-frameset-token.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/template-end-tag-without-start-one.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-body-insertion-mode/ignore-html-token.html`
- `external/wpt/html/syntax/parsing/template/clearing-the-stack-back-to-a-given-context/clearing-stack-back-to-a-table-body-context.html`
- `external/wpt/html/syntax/parsing/template/clearing-the-stack-back-to-a-given-context/clearing-stack-back-to-a-table-row-context.html`
- `external/wpt/html/syntax/parsing/template/clearing-the-stack-back-to-a-given-context/clearing-stack-back-to-a-table-context.html`
- `external/wpt/html/syntax/parsing/template/additions-to-the-in-table-insertion-mode/end-tag-table.html`
- `external/wpt/html/syntax/parsing/template/appending-to-a-template/template-child-nodes.html`
- `external/wpt/html/syntax/parsing/template/creating-an-element-for-the-token/template-owner-document.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests21`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=adoption02`
- `external/wpt/html/syntax/parsing/adoption-agency-remove-steps.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=processing-instructions`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests11`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=domjs-unsafe`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests22`
- `external/wpt/html/syntax/parsing/Element.getElementsByTagName-foreign-01.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=template`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=pending-spec-changes-plain-text-unsafe`
- `external/wpt/html/syntax/parsing/misnested-form-in-template.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=entities02`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=scripted_ark`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=adoption01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests14`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=adoption01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=scripted_adoption01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=menuitem-element`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=template`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=webkit01`
- `external/wpt/html/syntax/parsing/cdata-in-integration-point-fragment.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=svg`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=ruby`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=scripted_foster01`
- `external/wpt/html/syntax/parsing/quotes-in-meta.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=scripted_adoption01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=foreign-fragment`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests2`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tricky01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=main-element`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests6`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=webkit01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=domjs-unsafe`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests6`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=doctype01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=ruby`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests8`
- `external/wpt/html/syntax/parsing/inhead-noscript-head.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests_innerHTML_1`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests10`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=adoption01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=blocks`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=entities02`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests8`
- `external/wpt/html/syntax/parsing/foster-parenting-into-document-with-element-child.html`
- `external/wpt/html/syntax/parsing/foster-parenting-moved-table.window.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=adoption02`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=scripted_foster01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests14`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=scriptdata01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=comments01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests2`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests21`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=scripted_webkit01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests5`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=isindex`
- `external/wpt/html/syntax/parsing/Document.getElementsByTagName-foreign-02.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests15`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests24`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests9`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests1`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=template`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=pending-spec-changes`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests15`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=webkit02`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=scripted_foster01`
- `external/wpt/html/syntax/parsing/foster-parenting-into-template-element.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests3`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=entities02`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests1`
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting-inner-loop-cycle.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests18`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests9`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests23`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=isindex`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=inbody01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=blocks`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests26`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests26`
- `external/wpt/html/syntax/parsing/form-element-pointer-in-template.html`
- `external/wpt/html/syntax/parsing/Document.getElementsByTagName-foreign-01.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests17`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=scriptdata01`
- `external/wpt/html/syntax/parsing/truncated-markup-declaration-at-eof.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests3`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=namespace-sensitivity`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=menuitem-element`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests25`
- `external/wpt/html/syntax/parsing/named-character-references.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=webkit02`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=pending-spec-changes`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests15`
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting-document-target.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests7`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=void-in-phrasing`
- `external/wpt/html/syntax/parsing/ambiguous-ampersand.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests12`
- `external/wpt/html/syntax/parsing/adoption_agency_check_the_end_tag_name.html`
- `external/wpt/html/syntax/parsing/math-parse03.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=entities01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=quirks01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=namespace-sensitivity`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=void-in-phrasing`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests22`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=scripted_ark`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=search-element`
- `external/wpt/html/syntax/parsing/insert-into-nonempty-document.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=webkit01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests6`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=entities01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=domjs-unsafe`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests12`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests5`
- `external/wpt/html/syntax/parsing/processing-instruction-parsing.html`
- `external/wpt/html/syntax/parsing/empty-doctype-ids.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=processing-instructions`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=comments01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tricky01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests23`
- `external/wpt/html/syntax/parsing/zero.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests1`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=blocks`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests9`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests11`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests14`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests17`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=math`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests7`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=main-element`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=void-in-phrasing`
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting-cycle.html`
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting-template-cycle.html`
- `external/wpt/html/syntax/parsing/Element.getElementsByTagName-foreign-02.html`
- `external/wpt/html/syntax/parsing/math-parse01.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests23`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=html5test-com`
- `external/wpt/html/syntax/parsing/newline-normalization-cr-then-lf.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=comments01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tables01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=quirks01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=scripted_ark`
- `external/wpt/html/syntax/parsing/no-doctype-name.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=plain-text-unsafe`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=html5test-com`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=isindex`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests12`
- `external/wpt/html/syntax/parsing/noscript-template-querySelector.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=ruby`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=webkit02`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=inbody01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests2`
- `external/wpt/html/syntax/parsing/html_content_in_foreign_context.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=menuitem-element`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests7`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=search-element`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=pending-spec-changes`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=scriptdata01`
- `external/wpt/html/syntax/parsing/html-integration-point.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=inbody01`
- `external/wpt/html/syntax/parsing/consecutive-newline-whitespace-in-head.html`
- `external/wpt/html/syntax/parsing/parser-text-node-coalescing-and-mutations.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests4`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=html5test-com`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=quirks01`
- `external/wpt/html/syntax/parsing/the-end.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=doctype01`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=processing-instructions`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests16`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests21`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests18`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=pending-spec-changes-plain-text-unsafe`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tables01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests18`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=adoption02`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests17`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests20`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests24`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=plain-text-unsafe`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests22`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests25`
- `external/wpt/html/syntax/parsing/meta-inhead-insertion-mode.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests16`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=scripted_webkit01`
- `external/wpt/html/syntax/parsing/Object-prototype-names.html`
- `external/wpt/html/syntax/parsing/unclosed-svg-script.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests8`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=namespace-sensitivity`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests20`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tricky01`
- `external/wpt/html/syntax/parsing/custom-element-reparenting-template-cycle.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests10`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests24`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests16`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=tests10`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tables01`
- `external/wpt/html/syntax/parsing/custom-element-reparenting-shadow-cycle.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=search-element`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=pending-spec-changes-plain-text-unsafe`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests3`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=entities01`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=scripted_webkit01`
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting-shadow-cycle.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=doctype01`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests20`
- `external/wpt/html/syntax/parsing/adoption-agency-reparenting.html`
- `external/wpt/html/syntax/parsing/html5lib_url.html?file=scripted_adoption01`
- `external/wpt/html/syntax/parsing/DOMContentLoaded-defer.html`
- `external/wpt/html/syntax/parsing/foreign_content_dom_properties.html`
- `external/wpt/html/syntax/parsing/doctype-system-identifier-distinction.html`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests26`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests5`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=main-element`
- `external/wpt/html/syntax/parsing/html5lib_write.html?file=tests11`
- `external/wpt/html/syntax/parsing/custom-element-reparenting.html`
- `external/wpt/html/syntax/parsing/html5lib_write_single.html?file=tests25`
- `external/wpt/html/syntax/parsing/DOMContentLoaded-defer-task-order.tentative.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-positive.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-negative.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-default-value.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter-frame.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/tabindex-getter.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-zero.html`
- `external/wpt/html/interaction/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-order.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-top-layer-elements-in-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-ax-slot-recalc-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-cq-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-content-user-modify.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-summary-change-after-rendering.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-keyboard-activation.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-details-element-fragment.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source-commandfor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggleEvent.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-window-find-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-findstring-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/closed-details-layout-apis.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute-dynamic-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/modified-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-name-exclusivity-fragment-insertion.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-add-summary.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-ua-stylesheet.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-scroll-to-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1e.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1d.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1g.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-and-details.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-005.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-infinite-loop.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-2.svg`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1c.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-007.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1a.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-004.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1f.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-fragment-navigation.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1b.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-002.html`
- `html5lib/generated/run-tests4-write.html`
- `html5lib/generated/run-tests1-write.html`
- `html5lib/generated/run-namespace-sensitivity-data.html`
- `html5lib/generated/run-tests23-data.html`
- `html5lib/generated/run-html5test-com-data.html`
- `html5lib/generated/run-tests4-data.html`
- `html5lib/generated/run-isindex-data.html`
- `html5lib/generated/run-tests23-write.html`
- `html5lib/generated/run-tests12-write.html`
- `html5lib/generated/run-math-data.html`
- `html5lib/generated/run-tests19-write.html`
- `html5lib/generated/run-webkit01-data.html`
- `html5lib/generated/run-inbody01-write.html`
- `html5lib/generated/run-adoption01-write.html`
- `html5lib/generated/run-blocks-data.html`
- `html5lib/generated/run-main-element-write.html`
- `html5lib/generated/run-template-write.html`
- `html5lib/generated/run-pending-spec-changes-write.html`
- `html5lib/generated/run-template-data.html`
- `html5lib/generated/run-pending-spec-changes-plain-text-unsafe-write.html`
- `html5lib/generated/run-webkit01-write.html`
- `html5lib/generated/run-tests19-data.html`
- `html5lib/generated/run-tests10-write.html`
- `html5lib/generated/run-quirks01-data.html`
- `html5lib/generated/run-tables01-data.html`
- `html5lib/generated/run-tests11-write.html`
- `html5lib/generated/run-menuitem-element-data.html`
- `html5lib/generated/run-tests15-write.html`
- `html5lib/generated/run-tests7-write.html`
- `html5lib/generated/run-tests18-write.html`
- `html5lib/generated/run-tricky01-data.html`
- `html5lib/generated/run-tests25-data.html`
- `html5lib/generated/run-plain-text-unsafe-data.html`
- `html5lib/generated/run-pending-spec-changes-plain-text-unsafe-data.html`
- `html5lib/generated/run-tests8-write.html`
- `html5lib/generated/run-tests26-write.html`
- `html5lib/generated/run-namespace-sensitivity-write.html`
- `html5lib/generated/run-tests14-data.html`
- `html5lib/generated/run-entities01-write.html`
- `html5lib/generated/run-math-write.html`
- `html5lib/generated/run-quirks01-write.html`
- `html5lib/generated/run-scriptdata01-write.html`
- `html5lib/generated/run-tests14-write.html`
- `html5lib/generated/run-adoption02-data.html`
- `html5lib/generated/run-tests21-data.html`
- `html5lib/generated/run-tests17-data.html`
- `html5lib/generated/run-tests22-write.html`
- `html5lib/generated/run-tests17-write.html`
- `html5lib/generated/run-tests15-data.html`
- `html5lib/generated/run-comments01-write.html`
- `html5lib/generated/run-tests16-data.html`
- `html5lib/generated/run-tests21-write.html`
- `html5lib/generated/run-webkit02-write.html`
- `html5lib/generated/run-tests20-data.html`
- `html5lib/generated/run-html5test-com-write.html`
- `html5lib/generated/run-tests8-data.html`
- `html5lib/generated/run-svg-write.html`
- `html5lib/generated/run-tests9-write.html`
- `html5lib/generated/run-domjs-unsafe-write.html`
- `html5lib/generated/run-svg-data.html`
- `html5lib/generated/run-tests7-data.html`
- `html5lib/generated/run-tests6-data.html`
- `html5lib/generated/run-tests25-write.html`
- `html5lib/generated/run-tests5-write.html`
- `html5lib/generated/run-tests10-data.html`
- `html5lib/generated/run-tests26-data.html`
- `html5lib/generated/run-tests2-data.html`
- `html5lib/generated/run-plain-text-unsafe-write.html`
- `html5lib/generated/run-adoption01-data.html`
- `html5lib/generated/run-tests20-write.html`
- `html5lib/generated/run-domjs-unsafe-data.html`
- `html5lib/generated/run-entities02-write.html`
- `html5lib/generated/run-pending-spec-changes-data.html`
- `html5lib/generated/run-tests_innerHTML_1-data.html`
- `html5lib/generated/run-entities01-data.html`
- `html5lib/generated/run-menuitem-element-write.html`
- `html5lib/generated/run-tricky01-write.html`
- `html5lib/generated/run-tests9-data.html`
- `html5lib/generated/run-entities02-data.html`
- `html5lib/generated/run-tests3-write.html`
- `html5lib/generated/run-tests24-data.html`
- `html5lib/generated/run-tests1-data.html`
- `html5lib/generated/run-scriptdata01-data.html`
- `html5lib/generated/run-tests22-data.html`
- `html5lib/generated/run-tests6-write.html`
- `html5lib/generated/run-doctype01-data.html`
- `html5lib/generated/run-search-element-data.html`
- `html5lib/generated/run-tests5-data.html`
- `html5lib/generated/run-main-element-data.html`
- `html5lib/generated/run-blocks-write.html`
- `html5lib/generated/run-webkit02-data.html`
- `html5lib/generated/run-adoption02-write.html`
- `html5lib/generated/run-tests16-write.html`
- `html5lib/generated/run-inbody01-data.html`
- `html5lib/generated/run-search-element-write.html`
- `html5lib/generated/run-comments01-data.html`
- `html5lib/generated/run-tests12-data.html`
- `html5lib/generated/run-tests11-data.html`
- `html5lib/generated/run-tests2-write.html`
- `html5lib/generated/run-ruby-data.html`
- `html5lib/generated/run-tests3-data.html`
- `html5lib/generated/run-isindex-write.html`
- `html5lib/generated/run-tests18-data.html`
- `html5lib/generated/run-tests24-write.html`
- `html5lib/generated/run-tests_innerHTML_1-write.html`
- `html5lib/generated/run-tables01-write.html`
- `html5lib/generated/run-noscript01-data.html`
- `html5lib/generated/run-ruby-write.html`
- `html5lib/generated/run-noscript01-write.html`
- `html5lib/generated/run-doctype01-write.html`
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

Ran 2026-12-25 09:06 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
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
