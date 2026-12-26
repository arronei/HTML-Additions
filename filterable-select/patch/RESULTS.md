# Filterable select patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-26 rebuilt this patch on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

103/117 proposal tests; web_tests: 4 tests ran as expected, 5 didn't: New failures: wpt_internal/filterable-select/keyboard.html, wpt_internal/filterable-select/message-and-clear.html, wpt_internal/filterable-select/accessibility.html, wpt_internal/filterable-select/filtering.html, wpt_internal/filterable-select/events.html

Ran 2026-12-26 03:00 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

19 tests: 7 passed, 1 skipped, 11 failed.

#### Didn't pass or didn't run

- `filterable-select/tests/accessibility.html`: **failed** (2/3 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the filter is a search field
  assert_equals: (#accessibility) expected &quot;searchbox&quot; but got &quot;generic&quot;</pre>

  </details>
- `filterable-select/tests/events.html`: **failed** (11/13 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the beforefilter event has the query
  assert_array_equals: (#beforefilter) lengths differ, expected array [&quot;BeforeFilterEvent,g,true,false&quot;, &quot;BeforeFilterEvent,gr,true,false&quot;] length 2, got [&quot;BeforeFilterEvent,,true,false&quot;, &quot;BeforeFilterEvent,g,true,false&quot;, &quot;BeforeFilterEvent,gr,true,false&quot;] length 3
  FAIL  the events of an edit
  assert_array_equals: typing on the closed select (#typing) lengths differ, expected array [&quot;beforeinput,true,insertText,r,false,false&quot;, &quot;input,true,insertText,r,false,false&quot;] length 2, got [&quot;input,true,insertText,r,false,false&quot;] length 1</pre>

  </details>
- `filterable-select/tests/filtering.html`: **failed** (25/27 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a list box
  assert_equals: the list is filtered (#filtering) expected &quot;Grape&quot; but got &quot;Apple Banana Grape Pineapple&quot;
  FAIL  removing the filter brings the options back
  assert_equals: all the options are back (#filtering) expected &quot;Apple Banana Grape Pineapple&quot; but got &quot;&quot;</pre>

  </details>
- `filterable-select/tests/keyboard.html`: **failed** (38/41 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the keys in a list box
  assert_equals: the choice (#keyboard) expected &quot;Pineapple&quot; but got &quot;&quot;
  FAIL  the filter of a disabled list box
  assert_true: precondition: it can have the focus expected true got false
  FAIL  when the page scrolls to the highlighted option
  assert_true: precondition: the filter has the focus expected true got false</pre>

  </details>
- `filterable-select/tests/message-and-clear.html`: **failed** (4/7 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the clear button empties only the filter
  assert_equals: the text (#clearing) expected &quot;&quot; but got &quot;gr&quot;
  FAIL  the box of ::no-matches
  assert_approx_equals: content: none takes it away (#no-matches) expected 0 +/- 2 but got 90
  FAIL  the clear button with no text, and canceling it
  assert_array_equals: and no input event fires (#clearing) lengths differ, expected array [&quot;beforeinput deleteContent false&quot;] length 1, got [] length 0</pre>

  </details>
- `filterable-select/tests/multiple.html`: **failed** (0/3 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  Enter chooses and removes options, and keeps the picker open
  assert_equals: with the text (#keyboard) expected &quot;app&quot; but got &quot;&quot;
  FAIL  filtering out an option does not deselect it
  assert_equals: precondition: Banana is filtered out expected &quot;Grape&quot; but got &quot;Apple Banana Grape Pineapple&quot;
  FAIL  the events, and a click on an option
  assert_equals: the text stays (#keyboard) expected &quot;app&quot; but got &quot;&quot;</pre>

  </details>
- `wpt_internal/filterable-select/keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the keys in a list box
    assert_equals: the choice (#keyboard) expected &quot;Pineapple&quot; but got &quot;&quot;
  [FAIL] the filter of a disabled list box
    assert_true: precondition: it can have the focus expected true got false
  [FAIL] when the page scrolls to the highlighted option
    assert_true: precondition: the filter has the focus expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/filterable-select/message-and-clear.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the box of ::no-matches
    assert_approx_equals: content: none takes it away (#no-matches) expected 0 +/- 2 but got 90
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/filterable-select/accessibility.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the filter is a search field
    assert_equals: (#accessibility) expected &quot;searchbox&quot; but got &quot;generic&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/filterable-select/filtering.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a list box
    assert_equals: the list is filtered (#filtering) expected &quot;Grape&quot; but got &quot;Apple Banana Grape Pineapple&quot;
  [FAIL] removing the filter brings the options back
    assert_equals: all the options are back (#filtering) expected &quot;Apple Banana Grape Pineapple&quot; but got &quot;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/filterable-select/events.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the beforefilter event has the query
    assert_array_equals: (#beforefilter) lengths differ, expected array [&quot;BeforeFilterEvent,g,true,false&quot;, &quot;BeforeFilterEvent,gr,true,false&quot;] length 2, got [&quot;BeforeFilterEvent,,true,false&quot;, &quot;BeforeFilterEvent,g,true,false&quot;, &quot;BeforeFilterEvent,gr,true,false&quot;] length 3
  [FAIL] the events of an edit
    assert_array_equals: typing on the closed select (#typing) lengths differ, expected array [&quot;beforeinput,true,insertText,r,false,false&quot;, &quot;input,true,insertText,r,false,false&quot;] length 2, got [&quot;input,true,insertText,r,false,false&quot;] length 1
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/filterable-select/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>7 passed</summary>

- `filterable-select/tests/classic.html` (3/3 subtests)
- `filterable-select/tests/element.html` (16/16 subtests)
- `filterable-select/tests/rendering.html` (4/4 subtests)
- `wpt_internal/filterable-select/multiple.html`
- `wpt_internal/filterable-select/element.html`
- `wpt_internal/filterable-select/rendering.html`
- `wpt_internal/filterable-select/classic.html`

</details>

### Memory safety: Not passed

1585 tests ran as expected, 39 didn't: 32 of them also fail without the feature. New failures: wpt_internal/filterable-select/keyboard.html, wpt_internal/filterable-select/message-and-clear.html, wpt_internal/filterable-select/events.html, wpt_internal/filterable-select/filtering.html, wpt_internal/filterable-select/accessibility.html

Ran 2026-12-26 03:00 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

1638 tests: 1557 passed, 14 skipped, 2 unexpected pass, 28 expected failures, 32 known failures, 5 failed.

#### Didn't pass or didn't run

- `wpt_internal/filterable-select/events.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the beforefilter event has the query
    assert_array_equals: (#beforefilter) lengths differ, expected array [&quot;BeforeFilterEvent,g,true,false&quot;, &quot;BeforeFilterEvent,gr,true,false&quot;] length 2, got [&quot;BeforeFilterEvent,,true,false&quot;, &quot;BeforeFilterEvent,g,true,false&quot;, &quot;BeforeFilterEvent,gr,true,false&quot;] length 3
  [FAIL] the events of an edit
    assert_array_equals: typing on the closed select (#typing) lengths differ, expected array [&quot;beforeinput,true,insertText,r,false,false&quot;, &quot;input,true,insertText,r,false,false&quot;] length 2, got [&quot;input,true,insertText,r,false,false&quot;] length 1
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/filterable-select/accessibility.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the filter is a search field
    assert_equals: (#accessibility) expected &quot;searchbox&quot; but got &quot;generic&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/filterable-select/filtering.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a list box
    assert_equals: the list is filtered (#filtering) expected &quot;Grape&quot; but got &quot;Apple Banana Grape Pineapple&quot;
  [FAIL] removing the filter brings the options back
    assert_equals: all the options are back (#filtering) expected &quot;Apple Banana Grape Pineapple&quot; but got &quot;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/filterable-select/keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the keys in a list box
    assert_equals: the choice (#keyboard) expected &quot;Pineapple&quot; but got &quot;&quot;
  [FAIL] the filter of a disabled list box
    assert_true: precondition: it can have the focus expected true got false
  [FAIL] when the page scrolls to the highlighted option
    assert_true: precondition: the filter has the focus expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/filterable-select/message-and-clear.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the box of ::no-matches
    assert_approx_equals: content: none takes it away (#no-matches) expected 0 +/- 2 but got 90
  Harness: the test ran to completion.</pre>

  </details>
- `fast/forms/select/option-text-clip.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC024ABCF8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-display-none-style-resolve.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02107D80 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-disabled-appearance.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC021146A8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/menulist-appearance-none.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210EA90 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/menulist-popup-type-ahead-style-change.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC021144C8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/menulist-clip.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC0210C070 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/option-index.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210B190 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/selectors/active-after-relayouts.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with every proposal feature turned off in this build, so no proposal caused it.
- `fast/forms/select/disabled-select-change-index.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC024A9C88 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/basic-selects.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC02108E00 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-writing-direction-natural.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC021062A8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-style.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC02104AC8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/menulist-option-wrap.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC021091D8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-autofilled.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC02107EA0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/menulist-deselect-update.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC024AC2F8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/listbox-scrollbar-incremental-load.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC024A4220 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-multiple-rtl.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC024AAA88 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-text-autospace.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC024A7320 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-change-listbox-size.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC024A8108 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-listbox/customizable-select-listbox-mouse-behavior.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] mouse: input behavior for base appearance &lt;select size=4&gt;
    assert_equals: There should still be one selected option after third click. expected 1 but got 0
  [FAIL] touch: input behavior for base appearance &lt;select multiple&gt;
    assert_equals: Disabled option should not be checkable. expected 1 but got 2
  [FAIL] touch: input behavior for base appearance &lt;select size=4&gt;
    assert_equals: There should still be one selected option after third click. expected 1 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-option-overlap.optional.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Clicking the select and dragging to an option selects the option and closes the picker.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `fast/forms/select/listbox-bidi-align.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC024B7880 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-block-background.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02103788 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-hover-after-picking.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-drag-option.optional.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Clicking the invoker button and dragging to an option should choose that option and close the picker.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  [FAIL] mouse: Releasing the pointer on an option positioned on top of the invoker button should not close the picker.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur-with-click.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Checkboxes should clear :active when the user tabs away from them while pressing it with a pointing device
    assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Radios should clear :active when the user tabs away from them while pressing it with a pointing device
    assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Checkboxes should clear :active when the user tabs away from them while pressing the parent label with a pointing device
    assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Radios should clear :active when the user tabs away from them while pressing the parent label with a pointing device
    assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Checkboxes should clear :active when the user tabs away from them while pressing the following label with a pointing device
    assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Radios should clear :active when the user tabs away from them while pressing the following label with a pointing device
    assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/click-user-gesture.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Fails on this PC without any patch (checked 2026-12-16: pointer and drag input tests on the-input-element, failing in builds with and without matchvalue.)
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pick-option-dirtiness.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Picking an option that is already selected sets its dirtiness.
    assert_equals: expected &quot;two&quot; but got &quot;one&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-drag.optional.window.html`: **known failure** (FAIL FAIL FAIL FAIL). Fails on this PC without any patch (checked 2026-12-16: pointer and drag input tests on the-input-element, failing in builds with and without matchvalue.)
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Dragging the thumb to the other end and releasing outside the switch toggles it
    assert_true: expected true got false
  [FAIL] Dragging the thumb of a switch that is on to the other end and releasing outside the switch toggles it
    assert_false: expected false got true
  [FAIL] Dragging the thumb to the other end and back does not fire a click event
    assert_false: expected false got true
  [FAIL] Setting checked during a drag stops the drag
    assert_true: expected true got false
  [FAIL] Dragging the thumb of a right-to-left switch from right to left toggles it
    assert_true: expected true got false
  [FAIL] Dragging the thumb of a vertical switch from top to bottom toggles it
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `fast/forms/select/select-item-background-clip.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02463E60 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-visual-hebrew.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC02109498 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/option-strip-whitespace.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC02104140 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/listbox-tap.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  Tapping on listbox items should toggle selection.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  PASS getSelectedValues(select) is &quot;&quot;
  PASS getSelectedValues(select) is &quot;1&quot;
  PASS getSelectedValues(select) is &quot;1,2&quot;
  PASS getSelectedValues(select) is &quot;1,2,3&quot;
  FAIL getSelectedValues(select) should be 1,2,3. Was 1,2.
  FAIL getSelectedValues(select) should be 1,3. Was 1.
  FAIL getSelectedValues(select) should be 3. Was .
  FAIL getSelectedValues(select) should be . Was 3.
  PASS successfullyParsed is true
  TEST COMPLETE
  1
  2
  3</pre>

  </details>
- `external/wpt/css/selectors/focus-within-shadow-008.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC02107A30 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-legend-not-first.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402109C18 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-optgroup-no-shadow-tree.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402111788 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-auto-button-mutation.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402110BB8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-option-no-shadow-tree.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402109468 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-button-text-and-icon-clipping.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE4021126F8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-legend-label.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402113CB8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-02.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC021136E0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-selection.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC40252CEF0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/selectors/focus-within-shadow-007.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402108D50 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/selectors/invalidation/has-complexity.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: CRASH TIMEOUT PASS FAIL.
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-optgroup-no-shadow-tree-after-select.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C021135B8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-option-no-shadow-tree-after-select.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210B858 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-first-child-button-change-after-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02107A40 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-auto-button.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC402534210 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/select-popover-position-with-zoom.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] The popover should be bottom left positioned
    assert_true: Expected 48 but got 50 expected true got false
  [FAIL] The popover should be top left positioned
    assert_true: Expected 564 but got 1126 expected true got false
  [FAIL] The popover should be bottom right positioned
    assert_true: Expected 72 but got 75 expected true got false
  [FAIL] The popover should be top right positioned
    assert_true: Expected 504 but got 750 expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/select-validity-option-descendants.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: FAIL CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [40392:7984:1225/181642.271:FATAL:third_party\blink\renderer\core\html\forms\listed_element.cc:786] DCHECK failed: is_valid_ == (!WillValidate() || Valid()) (0 vs. 1). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6609f866a+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff660a1d80b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff660c2af33+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff660c2aa26+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff660c8bd8c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff660c8ac18+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ListedElement::IsValidElement [0x7ff66a4a3a83+703]
  STDERR: 	content_shell!blink::ListedElement::IsNotCandidateOrValid [0x7ff66a4a266f+20f]
  STDERR: 	content_shell!blink::ListedElement::checkValidity [0x7ff66a4a1bc6+f6]</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-option-hover-while-dragging.optional.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] An option matches :hover while the pointer is dragged over it with the button held.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  [FAIL] Dragging out of the picker does not leave an element matching :hover.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/select-placeholder-label-option.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: FAIL CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: &lt;empty&gt;
  STDERR: [31972:8516:1225/181650.715:FATAL:third_party\blink\renderer\core\html\forms\listed_element.cc:786] DCHECK failed: is_valid_ == (!WillValidate() || Valid()) (0 vs. 1). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6609f866a+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff660a1d80b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff660c2af33+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff660c2aa26+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff660c8bd8c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff660c8ac18+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ListedElement::IsValidElement [0x7ff66a4a3a83+703]
  STDERR: 	content_shell!blink::ListedElement::IsNotCandidateOrValid [0x7ff66a4a266f+20f]
  STDERR: 	content_shell!blink::ListedElement::checkValidity [0x7ff66a4a1bc6+f6]
  STDERR: 	content_shell!blink::V8HTMLSelectElement::InstallContextIndependentProperties [0x7ff664c1b2ae+564e]
  STDERR: 	content_shell!Builtins_CallApiCallbackGeneric [0x7ff67dbfd4a0+a0]
  STDERR: 	content_shell!Builtins_InterpreterEntryTrampoline [0x7ff67dbfade9+169]</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-base-display.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC4021144C0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-auto-button-descendant-mutation.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC402112598 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-target-text.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE40210C2B0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/input-select-after-resize.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT PASS FAIL CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02109B60 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/menulist-appearance-rtl.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02111398 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/selectors/active-observable.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-icon-content-image.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC40210BE80 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/select-many-options.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] The popover should be bottom left positioned
    assert_equals: expected 35 but got 30
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-option-element/dynamic-img-alt-change-rendering.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-appearance-ordering.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/selectors/old-tests/css3-modsel-16.xml`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/selectors/partitioned-visited-manual.tentative.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/selectors/focus-visible-018-2.html`: **skipped**. Chromium's TestExpectations skips it: Disable top flakes trigger step failure on builders (`crbug.com/1385919 [ Win ] external/wpt/css/selectors/focus-visible-018-2.html [ Skip Timeout ]`)
- `external/wpt/css/selectors/old-tests/css3-modsel-17.xml`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/selectors/old-tests/css3-modsel-61.xml`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/selectors/old-tests/css3-modsel-62.xml`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/selectors/hover-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/selectors/focus-visible-002.html`: **skipped**. Chromium's TestExpectations skips it: Disable top flakes trigger step failure on builders (`crbug.com/1385919 [ Win ] external/wpt/css/selectors/focus-visible-002.html [ Skip Timeout ]`)
- `external/wpt/html/semantics/forms/the-option-element/option-disabled-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/selection-pointer.html`: **skipped**. Chromium's TestExpectations skips it: Disable top flakes trigger step failure on builders (`crbug.com/1386214 [ Win ] external/wpt/html/semantics/forms/the-input-element/selection-pointer.html [ Skip Timeout ]`)
- `external/wpt/html/semantics/forms/the-input-element/file-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/disabled-click-picker-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/filterable-select/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/event-select-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>1557 passed</summary>

- `external/wpt/html/semantics/forms/the-input-element/radio.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-01.html`
- `external/wpt/html/semantics/forms/the-input-element/range-drag-after-selection.html`
- `external/wpt/html/semantics/forms/the-input-element/text.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-nonexistent.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepup.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-realignment.html`
- `external/wpt/html/semantics/forms/the-input-element/default-type.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-remove-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-04.html`
- `external/wpt/html/semantics/forms/the-input-element/minlength.html`
- `external/wpt/html/semantics/forms/the-input-element/reset.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-user-gesture.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-during-activation-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/color-attributes.window.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-cr.html`
- `external/wpt/html/semantics/forms/the-input-element/time.html`
- `external/wpt/html/semantics/forms/the-input-element/time-focus-dynamic-value-change.html`
- `external/wpt/html/semantics/forms/the-input-element/telephone.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/color.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-03.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-does-not-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/input-text-overflow-ellipsis-scroll.html`
- `external/wpt/html/semantics/forms/the-input-element/range-touch-events-without-touches-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/invalid-datalist-options-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/range-setattribute-value.html`
- `external/wpt/html/semantics/forms/the-input-element/range-2.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/image01.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/number-constraint-validation.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-dirty-flag.html`
- `external/wpt/html/semantics/forms/the-input-element/input-willvalidate.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/week.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validationmessage.html`
- `external/wpt/html/semantics/forms/the-input-element/defaultValue-clobbering.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-groupname-case.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-double-activate-pseudo.html`
- `external/wpt/html/semantics/forms/the-input-element/selection.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-keyboard-navigation-order.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-first-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-duplicate-id-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/checked.xhtml`
- `external/wpt/html/semantics/forms/the-input-element/input-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-prevented-default.html`
- `external/wpt/html/semantics/forms/the-input-element/time-datalist-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/password.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-empty-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength-number.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-number-rtl-invalid-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/selection-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/change-to-empty-value.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update-no-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-width.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focused-and-scrolled-into-view.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/type-change-file-to-text-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-focusable-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-disabled-readonly.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-null.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-defaultIndeterminate.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/change-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/clone.html`
- `external/wpt/html/semantics/forms/the-input-element/number-renders-even-if-invalid-typed.html`
- `external/wpt/html/semantics/forms/the-input-element/number-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner-reset.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-value.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-attempt-focus-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-trailing-zeros.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-untrusted-event.html`
- `external/wpt/html/semantics/forms/the-input-element/color.window.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-file-input-click-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/file-input-reset-shared-file-list.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-float.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength.html`
- `external/wpt/html/semantics/forms/the-input-element/image-click-form-data.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-same-type.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-checked.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-being-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update.html`
- `external/wpt/html/semantics/forms/the-input-element/email.html`
- `external/wpt/html/semantics/forms/the-input-element/dynamic-value-update.html`
- `external/wpt/html/semantics/forms/the-input-element/number-does-not-render-if-invalid-value.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-multiple-selected.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-button.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-disconnected-group-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-in-keypress-listener.html`
- `external/wpt/html/semantics/forms/the-input-element/input-form-detach-style-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/button.html`
- `external/wpt/html/semantics/forms/the-input-element/month.html`
- `external/wpt/html/semantics/forms/the-input-element/date.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute_v_flag.html`
- `external/wpt/html/semantics/forms/the-input-element/url.html`
- `external/wpt/html/semantics/forms/the-input-element/image-width-height.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-reentrant-blur.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/input-height.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime.html`
- `external/wpt/html/semantics/forms/the-input-element/email-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-importNode-to-detached-document-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local.html`
- `external/wpt/html/semantics/forms/the-input-element/range.html`
- `external/wpt/html/semantics/forms/the-input-element/date-time-with-trusted-types.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-add-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-added-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/range-restore-oninput-onchange-event.https.html`
- `external/wpt/html/semantics/forms/the-input-element/input-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-input-element/input-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/email-value-idn.html`
- `external/wpt/html/semantics/forms/the-input-element/number-invalid-scientific-key-events.html`
- `external/wpt/html/semantics/forms/the-input-element/cloning-steps.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-input-cancel.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown.html`
- `external/wpt/html/semantics/forms/the-input-element/input-disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/input-whitespace.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-value-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-nan.html`
- `external/wpt/html/semantics/forms/the-input-element/input-list.html`
- `external/wpt/html/semantics/forms/the-input-element/date-readonly-keyboard.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/required_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password-when-parent-has-spellcheck-attr-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/auto-direction-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode.html`
- `external/wpt/html/semantics/forms/the-input-element/large-step-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-seconds-leading-zeroes.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden-charset-case-sensitive.html`
- `external/wpt/html/semantics/forms/the-input-element/time-2.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/input-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch.window.html`
- `external/wpt/html/semantics/forms/the-input-element/range-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-input-element/password-delete-space.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-02.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/number-lang-change.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-crlf.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-text-to-file-to-text.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-submit.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/files.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-05.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/input-labels.html`
- `external/wpt/html/semantics/forms/the-input-element/search_input.html`
- `external/wpt/html/semantics/forms/the-input-element/number.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validity.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-cross-origin-iframe.html`
- `external/wpt/html/semantics/forms/the-input-element/range-remove-on-mousedown.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-activation.window.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-morphed.html`
- `external/wpt/html/semantics/forms/the-option-element/option-index.html`
- `external/wpt/html/semantics/forms/the-option-element/option-text-backslash.html`
- `external/wpt/html/semantics/forms/the-option-element/option-selected.html`
- `external/wpt/html/semantics/forms/the-option-element/option-element-constructor.html`
- `external/wpt/html/semantics/forms/the-option-element/option-label.html`
- `external/wpt/html/semantics/forms/the-option-element/option-text-spaces.html`
- `external/wpt/html/semantics/forms/the-option-element/option-form.html`
- `external/wpt/html/semantics/forms/the-option-element/option-text-recurse.html`
- `external/wpt/html/semantics/forms/the-option-element/dynamic-content-change-rendering.html`
- `external/wpt/html/semantics/forms/the-option-element/option-text-label.html`
- `external/wpt/html/semantics/forms/the-option-element/option-value.html`
- `external/wpt/html/semantics/forms/the-option-element/option-text-image.html`
- `external/wpt/html/semantics/forms/the-option-element/option-text-setter.html`
- `external/wpt/html/semantics/forms/the-select-element/select-csp-style-src-attr.html`
- `external/wpt/html/semantics/forms/the-select-element/select-in-table-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/option-selectedness-script-mutation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-icon-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-list-wrapped-optgroup.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-movebefore.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-clipping.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-backdrop.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-active.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-ordering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-open-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-legend-label-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-left.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-option-with-label.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-add-multiple-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-top-layer.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-right.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-size-change.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-icon-and-slotted.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-wrong-picker-argument.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-appearance-writing-modes.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/placeholder-label-option-wrapper.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-value-selectedOption.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-nested.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-selectedness-wrapper.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/uses-label-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-and-slotted.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-option-insertion.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-right.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-custom-button.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-multiple-mousemove-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-parsing.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-arrow-keys-picker-closed.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-before-after.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-legend-and-label.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-disabled-optgroup.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-animations.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-left.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-tabindex-order.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-color.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-synthetic-events.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-restore.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-accessibility-minimum-target-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-tabindex-focus.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-grid-before-after.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-dark-mode.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-disabled-optgroup-wrapper.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-does-not-clone-omitted-subtrees.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-writing-mode-vertical-rl.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-iterate-before-beginning.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-icon-color.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-only-button-opt-in.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-light-dismiss-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-base-toggle-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/switch-picker-appearance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-and-slotted-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontentelement-attr.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pick-option-keydown.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-arrow-keys.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-keyboard-behavior.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-writing-mode-vertical-lr.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-cloned-option-is-not-an-option.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-box-type.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-button-after-span.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-hover-active-pseudo.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-popover-open-invalid.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-dialog-mode-focus.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-removal-csp-strict-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-script-runs-once.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/base-appearance-inheritance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-option-arrow-scroll.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-list-box-pick.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-display.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-script-csp-strict-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-inside-top-layer.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-right-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-font-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-picker-select-border.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-right-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/button-in-popover.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/checkmark-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-disabled-option.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-size-multiple-new-content.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-highlight.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-nested-select.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/all-revert-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-button-behaviors.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-adoption-agency.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pagedown-pageup-alternative.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-type-to-search.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-initial-focus-display-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-overflow.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-disabled.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-list.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-highlight-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-first-letter-first-line.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/appearance-base-and-base-select.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-mouse-behavior.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-mixing.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-popover-exit-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-home-end-pagedown-pageup.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-removal-script-runs-once.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-home-end-pagedown-pageup-detailed.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-picker-light-dismiss.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-legend.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-custom-element-reactions.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-omits-scripts-frames-and-plugins.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-option-animation-reopens.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/switch-picker-appearance-hover-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-listitems-hr-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-color-inheritance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/switch-picker-appearance-timing.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-icon-animation-002.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-sizing-in-flex.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-left-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-interactive-element-focus.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-exit-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/border-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-switching-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-multiple-removed.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-icon-content-none.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-mousedown-slot-mutation.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-ask-for-reset-base-appearance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/nested-select-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-events-2.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-button-after-text.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-events.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-focus-visible-with-mouse.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-attribute-change.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-option-hover-styles.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-label-in-shadow-tree.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-multiple-keydown-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-display-block.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-clone-timing.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-single-base-appearance-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/appearance-base-select-other-elements.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-keyboard-focus-change-for-hidden-options.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/closed-listbox-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-second-child-button.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-explicit-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-vertical-writing-mode-navigation.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-only-picker-opt-in.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-option-optgroup-client-rects.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-in-option-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/checkmark-animation-002.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-input-parsing.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selected-option-parser-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-starting-style.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-subtree-mutations.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-legend-label-mutation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/nested-options.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-user-modify.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-insertion-removal.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-appearance-computed-style.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-left-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-option-images.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-options-id.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-icon-open-state.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-anchor-regression.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-queued-update.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-default-button.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-move-remove.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-custom-element-registry.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-disabled.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/focus-ring-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-disabled-invalid-nesting.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-listitems-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-text-only.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-button-after-option.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-hover.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-font-inheriting.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-form-ancestor-select.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-listbox/select-listbox-typeahead.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-listbox/select-listbox-home-end-pagedown-pageup.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-listbox/customizable-select-listbox-appearance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-listbox/listbox-hr-appearance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-listbox/customizable-select-listbox-appearance-focused.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-listbox/selectedcontent-listbox.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-listbox/select-listbox-option-optgroup-client-rects.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-listbox/select-appearance-change.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-listbox/customizable-select-listbox-appearance-grid.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-listbox/customizable-select-listbox-keyboard-behavior.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-listbox/customizable-select-listbox-sizing.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-multiple-popup/select-multiple-popup-keyboard-behavior.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-multiple-popup/selectedcontent-multiple-custom-element-registry.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-multiple-popup/select-multiple-popup-appearance.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-multiple-popup/selectedcontent-multiple-updates.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-multiple-popup/selectedcontent-multiple-clone-timing.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-multiple-popup/select-multiple-validity-invalidation.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-multiple-popup/selectedcontent-multiple-option-styles.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-multiple-popup/selectedcontent-multiple.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-multiple-popup/selectedcontent-multiple-parsing.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-multiple-popup/select-multiple-popup-mouse-behavior.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-multiple-popup/selectedcontent-multiple-restore.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/filterable-select/filterable-select-appearance.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/filterable-select/filterable-select-filtered-pseudo.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/filterable-select/filterable-select-keyboard-behavior.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/filterable-select/select-beforefilter.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/options-length-too-large.html`
- `external/wpt/html/semantics/forms/the-select-element/select-value-option.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/select-multiple-resize-does-not-autoscroll.html`
- `external/wpt/html/semantics/forms/the-select-element/select-add-optgroup-before-argument-is-select-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/select-size-reentrant-blur.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/selected-index.html`
- `external/wpt/html/semantics/forms/the-select-element/show-picker-disabled.html`
- `external/wpt/html/semantics/forms/the-select-element/select-listbox-fixed-abspos-child-dynamic-insertion-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/select-restore-invalid-option.html`
- `external/wpt/html/semantics/forms/the-select-element/select-multiple-size-4.html`
- `external/wpt/html/semantics/forms/the-select-element/select-defineProperty.html`
- `external/wpt/html/semantics/forms/the-select-element/select-listbox-selected-hscroll.html`
- `external/wpt/html/semantics/forms/the-select-element/select-validity.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/select-insertion-inherited-style.html`
- `external/wpt/html/semantics/forms/the-select-element/select-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-select-element/show-picker-multiple.html`
- `external/wpt/html/semantics/forms/the-select-element/show-picker-cross-origin-iframe.html`
- `external/wpt/html/semantics/forms/the-select-element/select-multiple.html`
- `external/wpt/html/semantics/forms/the-select-element/select-capitalize-sizing.html`
- `external/wpt/html/semantics/forms/the-select-element/select-marker-end-aligned.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/select-add-option-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/select-selectedOptions-and-selected.html`
- `external/wpt/html/semantics/forms/the-select-element/select-click-does-not-open-picker.html`
- `external/wpt/html/semantics/forms/the-select-element/select-root-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/select-selectedOptions-nesting.window.html`
- `external/wpt/html/semantics/forms/the-select-element/common-HTMLOptionsCollection-namedItem.html`
- `external/wpt/html/semantics/forms/the-select-element/select-hr-listbox.html`
- `external/wpt/html/semantics/forms/the-select-element/select-multiple-size-1.html`
- `external/wpt/html/semantics/forms/the-select-element/select-listbox-touch.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/optgroup-without-label-text-transform-capitalize-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/select-add.html`
- `external/wpt/html/semantics/forms/the-select-element/select-named-getter.html`
- `external/wpt/html/semantics/forms/the-select-element/select-validity-nested-options.html`
- `external/wpt/html/semantics/forms/the-select-element/select-clear-reappend.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/select-willvalidate-readonly-attribute.html`
- `external/wpt/html/semantics/forms/the-select-element/inserted-or-removed.html`
- `external/wpt/html/semantics/forms/the-select-element/show-picker-size.html`
- `external/wpt/html/semantics/forms/the-select-element/select-listbox-abspos-child-dynamic-insertion.html`
- `external/wpt/html/semantics/forms/the-select-element/select-attribute-change-reset.html`
- `external/wpt/html/semantics/forms/the-select-element/combobox-selected-option-text-removal.html`
- `external/wpt/html/semantics/forms/the-select-element/select-option-focusable.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/list-box-important-colors.html`
- `external/wpt/html/semantics/forms/the-select-element/common-HTMLOptionsCollection-add.html`
- `external/wpt/html/semantics/forms/the-select-element/select-overflow-x.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/select-tab-navigation.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/select-add-optgroup.html`
- `external/wpt/html/semantics/forms/the-select-element/select-option-display-inherit.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/select-remove.html`
- `external/wpt/html/semantics/forms/the-select-element/select-selectedOptions.html`
- `external/wpt/html/semantics/forms/the-select-element/option-fieldset-disabled-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/select-attribute-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/multiple-pickers-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/select-dropdown-vs-listbox.html`
- `external/wpt/html/semantics/forms/the-select-element/select-required-attribute.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/show-picker-being-rendered.html`
- `external/wpt/html/semantics/forms/the-select-element/show-picker-being-cv-hidden.html`
- `external/wpt/html/semantics/forms/the-select-element/select-toggle-multiple.html`
- `external/wpt/html/semantics/forms/the-select-element/select-selectedOptions-and-value.html`
- `external/wpt/html/semantics/forms/the-select-element/select-setter-dirtiness.html`
- `external/wpt/html/semantics/forms/the-select-element/select-validity.html`
- `external/wpt/html/semantics/forms/the-select-element/reset-algorithm-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/select-ancestor-subtree-removal.html`
- `external/wpt/html/semantics/forms/the-select-element/show-picker-user-gesture.html`
- `external/wpt/html/semantics/forms/the-select-element/select-value.html`
- `external/wpt/html/semantics/forms/the-select-element/select-label-click.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/select-marker-visible-overflow.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/select-user-selection-dirtiness.html`
- `external/wpt/html/semantics/forms/the-select-element/select-validity-attributes.html`
- `external/wpt/html/semantics/forms/the-select-element/select-ask-for-reset.html`
- `external/wpt/html/semantics/forms/the-select-element/common-HTMLOptionsCollection.html`
- `external/wpt/html/semantics/forms/the-select-element/select-innerHTML-selected.html`
- `external/wpt/css/selectors/old-tests/css3-modsel-7.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-25.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-79.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-166a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-50.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-123b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-105.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-155b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-82.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-131.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-97.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-18c.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-83.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-156b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-139b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-106b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-73b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-41a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-87b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-117b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-33.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-114.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-d4.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-38.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-27.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-140b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-100b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-125b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-144.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-124.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-104b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-d1.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-175b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-168.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-66.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-177a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-145b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-129b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-150.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-107.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-14e.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-181.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-18.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-175c.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-19.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-143.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-2.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-43b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-59.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-3.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-139.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-99b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-18a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-36.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-134.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-66b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-125.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-184f.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-112b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-57.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-151.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-116b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-152.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-177b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-146b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-55.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-184c.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-176.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-153.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-6.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-147a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-122.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-19b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-34.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-173b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-94b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-130b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-28.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-100.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-72.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-141.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-49.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-73.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-155a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-149b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-148.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-102.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-94.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-105b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-175a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-72b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-14.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-53.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-127b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-124b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-167.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-128.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-183.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-116.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-109b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-138.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-136b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-51.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-179a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-82b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-14b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-146a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-27b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-156c.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-76b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-184a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-106.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-167a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-15.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-102b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-172a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-155.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-39.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-142b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-135.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-7b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-174a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-157.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-131b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-184e.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-21.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-137.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-30.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-4.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-d3.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-133.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-168a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-101b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-170d.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-37.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-117.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-130.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-15b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-46b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-170c.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-135b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-178.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-141b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-90.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-88.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-169a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-97b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-182.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-67.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-44d.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-159.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-155d.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-43.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-3a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-44.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-103b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-95.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-132.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-21c.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-10.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-128b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-8.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-77b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-172b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-170b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-147b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-158.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-47.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-109.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-45b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-137b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-110b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-63.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-114b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-70.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-42.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-120.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-118.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-140.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-74.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-92.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-142.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-111b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-54.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-11.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-77.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-103.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-171.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-145a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-112.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-96.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-42a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-87.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-5.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-129.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-20.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-180a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-89.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-126b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-98.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-154.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-45c.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-170.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-41.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-179.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-44b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-160.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-78.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-28b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-127.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-22.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-52.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-123.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-1.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-39a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-133b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-169.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-31.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-184d.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-80.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-29b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-46.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-156.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-136.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-86.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-44c.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-101.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-39b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-104.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-74b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-96b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-98b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-113.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-138b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-108b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-18b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-149.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-119.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-93.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-14c.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-174b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-90b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-75b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-21b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-75.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-57b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-45.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-113b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-170a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-121.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-111.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-65.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-115b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-115.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-d1b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-64.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-35.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-48.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-155c.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-91.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-184b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-88b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-13.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-166.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-32.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-81b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-126.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-9.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-81.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-d2.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-76.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-108.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-132b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-107b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-143b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-134b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-173a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-78b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-110.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-29.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-99.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-60.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-56.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-161.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-39c.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-14d.xml`
- `external/wpt/css/selectors/has-style-sharing-pseudo-008.html`
- `external/wpt/css/selectors/popover-open-with-has-sibling-selector.html`
- `external/wpt/css/selectors/is-specificity-shadow.html`
- `external/wpt/css/selectors/selector-placeholder-shown-emptify-placeholder.html`
- `external/wpt/css/selectors/attribute-selectors/style-attribute-selector.html`
- `external/wpt/css/selectors/attribute-selectors/attribute-case/xhtml-mixed-case-attribute-ancestor.xhtml`
- `external/wpt/css/selectors/attribute-selectors/attribute-case/cssom.html`
- `external/wpt/css/selectors/attribute-selectors/attribute-case/syntax.html`
- `external/wpt/css/selectors/attribute-selectors/attribute-case/semantics.html`
- `external/wpt/css/selectors/attribute-selectors/attribute-case/value-case-sensitivity-svg.html`
- `external/wpt/css/selectors/selector-required.html`
- `external/wpt/css/selectors/xml-class-selector-combinators.xml`
- `external/wpt/css/selectors/focus-visible-024.html`
- `external/wpt/css/selectors/visited-inheritance.html`
- `external/wpt/css/selectors/focus-visible-script-focus-008-b.html`
- `external/wpt/css/selectors/has-style-sharing-pseudo-004.html`
- `external/wpt/css/selectors/has-basic.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-022.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-056.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-049.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-035.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-055.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-006.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-016.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-024.html`
- `external/wpt/css/selectors/i18n/lang-pseudo-class-disconnected.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-021.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-028.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-054.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-012.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-050.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-010.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-002.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-014.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-025.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-029.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-048.html`
- `external/wpt/css/selectors/i18n/lang-pseudo-class-empty-attribute.xhtml`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-011.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-032.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-041.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-009.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-027.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-047.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-015.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-005.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-004.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-031.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-036.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-052.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-007.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-026.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-030.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-045.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-046.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-044.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-008.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-034.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-042.html`
- `external/wpt/css/selectors/i18n/lang-pseudo-class-across-shadow-boundaries.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-051.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-001.html`
- `external/wpt/css/selectors/focus-visible-script-focus-010.html`
- `external/wpt/css/selectors/focus-within-004.html`
- `external/wpt/css/selectors/focus-visible-006.html`
- `external/wpt/css/selectors/class-prefix-selector-queryselector.tentative.html`
- `external/wpt/css/selectors/crashtests/empty-pseudo-with-first-line.html`
- `external/wpt/css/selectors/crashtests/chrome-bug-565742178.html`
- `external/wpt/css/selectors/crashtests/has-sibling-shadow-root-crash.html`
- `external/wpt/css/selectors/crashtests/chrome-bug-594481666.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr-largedom.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-headingoffset.html`
- `external/wpt/css/selectors/invalidation/id-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/has-sibling.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-document-element.html`
- `external/wpt/css/selectors/invalidation/crashtests/has-pseudoclass-only-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/nth-child-of-attribute-crash.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-first-in-sibling-chain.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-001-crash.html`
- `external/wpt/css/selectors/invalidation/has-unstyled.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-004.html`
- `external/wpt/css/selectors/invalidation/first-child-last-child.html`
- `external/wpt/css/selectors/invalidation/enabled-disabled.html`
- `external/wpt/css/selectors/invalidation/negated-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-child-changes.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-001.html`
- `external/wpt/css/selectors/invalidation/negated-last-of-type-invalidation.html`
- `external/wpt/css/selectors/invalidation/child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo.html`
- `external/wpt/css/selectors/invalidation/has-in-adjacent-position.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-checked.html`
- `external/wpt/css/selectors/invalidation/dir-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/typed-child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-sibling-propagation.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child-sibling-remove.html`
- `external/wpt/css/selectors/invalidation/has-non-identifying-compound-insertion.html`
- `external/wpt/css/selectors/invalidation/quirks-mode-stylesheet-dynamic-add-001.html`
- `external/wpt/css/selectors/invalidation/has-in-ancestor-position.html`
- `external/wpt/css/selectors/invalidation/input-in-range-in-has-with-readonly.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-slot-reassignment.html`
- `external/wpt/css/selectors/invalidation/part-dir.html`
- `external/wpt/css/selectors/invalidation/has-shared-argument-multiple-rules.html`
- `external/wpt/css/selectors/invalidation/user-valid-user-invalid.html`
- `external/wpt/css/selectors/invalidation/nth-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/location-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/host-context-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/defined.html`
- `external/wpt/css/selectors/invalidation/fullscreen-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-custom-state-crash.html`
- `external/wpt/css/selectors/invalidation/defined-in-has.html`
- `external/wpt/css/selectors/invalidation/has-maybe-featureless.html`
- `external/wpt/css/selectors/invalidation/selectorText-dynamic-001.html`
- `external/wpt/css/selectors/invalidation/class-id-attr.html`
- `external/wpt/css/selectors/invalidation/attribute.html`
- `external/wpt/css/selectors/invalidation/has-with-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-003-crash.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/hover-active-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-in-parent-position.html`
- `external/wpt/css/selectors/invalidation/negated-has-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/negated-nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/input-in-range-disabled-crash.html`
- `external/wpt/css/selectors/invalidation/not-002.html`
- `external/wpt/css/selectors/invalidation/has-with-not.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/where.html`
- `external/wpt/css/selectors/invalidation/option-disabled-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/any-link-pseudo.html`
- `external/wpt/css/selectors/invalidation/has-css-nesting-shared.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-001.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-after-removing-non-first-element.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute-xml.xhtml`
- `external/wpt/css/selectors/invalidation/part-pseudo.html`
- `external/wpt/css/selectors/invalidation/has-in-is-non-subject-compound.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/negated-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-of-namespace-class-invalidation-crash.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-complex.html`
- `external/wpt/css/selectors/invalidation/state-in-has.html`
- `external/wpt/css/selectors/invalidation/media-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class.html`
- `external/wpt/css/selectors/invalidation/placeholder-shown.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-multiple-document-elements.html`
- `external/wpt/css/selectors/invalidation/not-001.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/any-link-attribute-removal.html`
- `external/wpt/css/selectors/invalidation/attribute-or-elemental-selectors-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/subject-has-invalidation-with-display-none-anchor-element.html`
- `external/wpt/css/selectors/invalidation/has-pseudoclass-only.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element-subject-child-mutation.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has-display-none.html`
- `external/wpt/css/selectors/invalidation/part-lang.html`
- `external/wpt/css/selectors/invalidation/input-in-range-with-disabled.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/has-sibling-insertion-removal.html`
- `external/wpt/css/selectors/invalidation/sibling.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-subject-position.html`
- `external/wpt/css/selectors/invalidation/target-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-hover.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-for-wiping-an-element.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo-and-never-matching.html`
- `external/wpt/css/selectors/invalidation/modal-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/is.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-is.html`
- `external/wpt/css/selectors/invalidation/media-loading-pseudo-classes-in-has.sub.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-xhtml.xhtml`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/sheet-attribute-selector.html`
- `external/wpt/css/selectors/invalidation/input-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-has.html`
- `external/wpt/css/selectors/invalidation/has-side-effect.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/has-in-sibling-position.html`
- `external/wpt/css/selectors/invalidation/nth-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/attribute-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/focus-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/user-action-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-002-crash.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-is.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/input-children-changed.html`
- `external/wpt/css/selectors/invalidation/has-with-is-child-combinator.html`
- `external/wpt/css/selectors/invalidation/open-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/has-append-first-node.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-002.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree-002.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-002.html`
- `external/wpt/css/selectors/invalidation/negated-first-of-type-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-003.html`
- `external/wpt/css/selectors/invalidation/host-pseudo-class-in-has.html`
- `external/wpt/css/selectors/modal-pseudo-class.html`
- `external/wpt/css/selectors/focus-visible-script-focus-019.html`
- `external/wpt/css/selectors/dir-style-04.html`
- `external/wpt/css/selectors/focus-visible-script-focus-020.html`
- `external/wpt/css/selectors/focus-visible-011.html`
- `external/wpt/css/selectors/selector-specificity.html`
- `external/wpt/css/selectors/eof-right-after-selector-crash.html`
- `external/wpt/css/selectors/has-argument-with-explicit-scope.html`
- `external/wpt/css/selectors/media/media-playback-state.html`
- `external/wpt/css/selectors/media/media-loading-state.sub.html`
- `external/wpt/css/selectors/media/sound-state.html`
- `external/wpt/css/selectors/media/media-playing-paused-style-invalidation.html`
- `external/wpt/css/selectors/media/media-loading-state-timing.sub.html`
- `external/wpt/css/selectors/media/sound-state-muted-attribute.html`
- `external/wpt/css/selectors/media/media-playback-state-timing.html`
- `external/wpt/css/selectors/focus-visible-script-focus-011.html`
- `external/wpt/css/selectors/has-style-sharing-001.html`
- `external/wpt/css/selectors/of-type-selectors.xhtml`
- `external/wpt/css/selectors/nth-child-of-has.html`
- `external/wpt/css/selectors/selector-placeholder-shown-type-change-003.html`
- `external/wpt/css/selectors/nth-child-of-pseudo.html`
- `external/wpt/css/selectors/focus-within-006.html`
- `external/wpt/css/selectors/is-where-error-recovery.html`
- `external/wpt/css/selectors/featureless-007.html`
- `external/wpt/css/selectors/is-default-ns-003.html`
- `external/wpt/css/selectors/focus-within-shadow-005.html`
- `external/wpt/css/selectors/featureless-006.html`
- `external/wpt/css/selectors/dir-selector-ltr-003.html`
- `external/wpt/css/selectors/nth-child-specificity-1.html`
- `external/wpt/css/selectors/parsing/invalid-pseudos.html`
- `external/wpt/css/selectors/parsing/parse-has-disallow-nesting-has-inside-has.html`
- `external/wpt/css/selectors/parsing/parse-descendant.html`
- `external/wpt/css/selectors/parsing/parse-is.html`
- `external/wpt/css/selectors/parsing/parse-focus-visible.html`
- `external/wpt/css/selectors/parsing/parse-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-where.html`
- `external/wpt/css/selectors/parsing/parse-has-forgiving-selector.html`
- `external/wpt/css/selectors/parsing/parse-not.html`
- `external/wpt/css/selectors/parsing/parse-child.html`
- `external/wpt/css/selectors/parsing/parse-part.html`
- `external/wpt/css/selectors/parsing/parse-anplusb.html`
- `external/wpt/css/selectors/parsing/parse-has.html`
- `external/wpt/css/selectors/parsing/parse-class.html`
- `external/wpt/css/selectors/parsing/parse-universal.html`
- `external/wpt/css/selectors/parsing/parse-id.html`
- `external/wpt/css/selectors/parsing/parse-attribute.html`
- `external/wpt/css/selectors/parsing/parse-has-slotted.tentative.html`
- `external/wpt/css/selectors/parsing/parse-slotted.html`
- `external/wpt/css/selectors/parsing/parse-sibling.html`
- `external/wpt/css/selectors/parsing/parse-state.html`
- `external/wpt/css/selectors/parsing/parse-has-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-heading.html`
- `external/wpt/css/selectors/parsing/parse-is-where.html`
- `external/wpt/css/selectors/user-valid.html`
- `external/wpt/css/selectors/focus-within-003.html`
- `external/wpt/css/selectors/not-default-ns-001.html`
- `external/wpt/css/selectors/focus-visible-script-focus-013.html`
- `external/wpt/css/selectors/query/query-is.html`
- `external/wpt/css/selectors/query/query-where.html`
- `external/wpt/css/selectors/only-child.html`
- `external/wpt/css/selectors/dir-selector-querySelector.html`
- `external/wpt/css/selectors/selectors-4/lang-004.html`
- `external/wpt/css/selectors/selectors-4/details-open-pseudo-003.html`
- `external/wpt/css/selectors/selectors-4/lang-013.html`
- `external/wpt/css/selectors/selectors-4/lang-011.html`
- `external/wpt/css/selectors/selectors-4/lang-023.html`
- `external/wpt/css/selectors/selectors-4/lang-018.html`
- `external/wpt/css/selectors/selectors-4/lang-025.html`
- `external/wpt/css/selectors/selectors-4/lang-024.html`
- `external/wpt/css/selectors/selectors-4/lang-008.html`
- `external/wpt/css/selectors/selectors-4/lang-012.html`
- `external/wpt/css/selectors/selectors-4/lang-009.html`
- `external/wpt/css/selectors/selectors-4/lang-000.html`
- `external/wpt/css/selectors/selectors-4/lang-007.html`
- `external/wpt/css/selectors/selectors-4/lang-003.html`
- `external/wpt/css/selectors/selectors-4/lang-001.html`
- `external/wpt/css/selectors/selectors-4/details-open-pseudo-001.html`
- `external/wpt/css/selectors/selectors-4/lang-019.html`
- `external/wpt/css/selectors/selectors-4/lang-010.html`
- `external/wpt/css/selectors/selectors-4/lang-022.html`
- `external/wpt/css/selectors/selectors-4/details-open-pseudo-002.html`
- `external/wpt/css/selectors/selectors-4/lang-016.html`
- `external/wpt/css/selectors/selectors-4/lang-014.html`
- `external/wpt/css/selectors/selectors-4/lang-015.html`
- `external/wpt/css/selectors/selectors-4/lang-singleton-subtag-matching.html`
- `external/wpt/css/selectors/selectors-4/lang-002.html`
- `external/wpt/css/selectors/selectors-4/lang-017.html`
- `external/wpt/css/selectors/selectors-4/lang-005.html`
- `external/wpt/css/selectors/selectors-4/lang-006.html`
- `external/wpt/css/selectors/selectors-4/lang-020.html`
- `external/wpt/css/selectors/selectors-4/lang-021.html`
- `external/wpt/css/selectors/has-style-sharing-006.html`
- `external/wpt/css/selectors/link-sharing-crash.html`
- `external/wpt/css/selectors/hover-boundary-events.html`
- `external/wpt/css/selectors/hover-toplayer-001.html`
- `external/wpt/css/selectors/not-default-ns-002.html`
- `external/wpt/css/selectors/nth-last-child-of-complex-selector.html`
- `external/wpt/css/selectors/nth-child-of-complex-selector-many-children.html`
- `external/wpt/css/selectors/class-prefix-selector-pseudo-class-invalidation.tentative.html`
- `external/wpt/css/selectors/scope-selector.html`
- `external/wpt/css/selectors/focus-visible-025.html`
- `external/wpt/css/selectors/has-style-sharing-004.html`
- `external/wpt/css/selectors/focus-within-010.html`
- `external/wpt/css/selectors/is-default-ns-001.html`
- `external/wpt/css/selectors/nth-child-specificity-4.html`
- `external/wpt/css/selectors/class-prefix-selector-invalidation.tentative.html`
- `external/wpt/css/selectors/first-letter-flag-001.html`
- `external/wpt/css/selectors/focus-within-removal.html`
- `external/wpt/css/selectors/selectors-namespace-001.xml`
- `external/wpt/css/selectors/active-inside-link.html`
- `external/wpt/css/selectors/focus-within-013.html`
- `external/wpt/css/selectors/selector-required-type-change-001.html`
- `external/wpt/css/selectors/selector-after-font-family.html`
- `external/wpt/css/selectors/selector-placeholder-shown-type-change-001.html`
- `external/wpt/css/selectors/featureless-003.html`
- `external/wpt/css/selectors/focus-in-focusin-event-001.html`
- `external/wpt/css/selectors/class-prefix-selector-has-invalidation.tentative.html`
- `external/wpt/css/selectors/selectors-attr-many-2.html`
- `external/wpt/css/selectors/x-pseudo-element.html`
- `external/wpt/css/selectors/focus-visible-script-focus-005.html`
- `external/wpt/css/selectors/nth-child-spurious-brace-crash.html`
- `external/wpt/css/selectors/class-prefix-selector-invalidation-quirks.tentative.html`
- `external/wpt/css/selectors/focus-in-focus-event-001.html`
- `external/wpt/css/selectors/last-child.html`
- `external/wpt/css/selectors/visited-in-visited-compound.html`
- `external/wpt/css/selectors/class-prefix-selector-prefix-boundary-invalidation.tentative.html`
- `external/wpt/css/selectors/class-prefix-selector-matching.tentative.html`
- `external/wpt/css/selectors/has-style-sharing-pseudo-007.html`
- `external/wpt/css/selectors/focus-within-007.html`
- `external/wpt/css/selectors/dir-selector-ltr-002.html`
- `external/wpt/css/selectors/focus-visible-010.html`
- `external/wpt/css/selectors/focus-within-shadow-001.html`
- `external/wpt/css/selectors/focus-visible-026.html`
- `external/wpt/css/selectors/pseudo-enabled-disabled.html`
- `external/wpt/css/selectors/nth-child-and-nth-last-child.html`
- `external/wpt/css/selectors/nth-last-child-specificity-1.html`
- `external/wpt/css/selectors/not-complex.html`
- `external/wpt/css/selectors/only-of-type.html`
- `external/wpt/css/selectors/has-where-computed.html`
- `external/wpt/css/selectors/dir-selector-auto-direction-change-001.html`
- `external/wpt/css/selectors/spurious-brace-crash.html`
- `external/wpt/css/selectors/has-style-sharing-pseudo-001.html`
- `external/wpt/css/selectors/valid-invalid-pseudo.html`
- `external/wpt/css/selectors/focus-within-display-none-001.html`
- `external/wpt/css/selectors/focus-visible-018.html`
- `external/wpt/css/selectors/dir-style-02b.html`
- `external/wpt/css/selectors/focus-within-005.html`
- `external/wpt/css/selectors/focus-visible-script-focus-006.tentative.html`
- `external/wpt/css/selectors/has-visited.html`
- `external/wpt/css/selectors/class-prefix-selector-matching-quirks.tentative.html`
- `external/wpt/css/selectors/valid-invalid-form-fieldset.html`
- `external/wpt/css/selectors/focus-visible-007.html`
- `external/wpt/css/selectors/focus-visible-014.html`
- `external/wpt/css/selectors/user-invalid-form-submission-invalidation.html`
- `external/wpt/css/selectors/focus-visible-script-focus-017.tentative.html`
- `external/wpt/css/selectors/focus-visible-script-focus-014.html`
- `external/wpt/css/selectors/nth-last-child-of-tagname.html`
- `external/wpt/css/selectors/nth-child-specificity-3.html`
- `external/wpt/css/selectors/has-shadow-tree-boundary.html`
- `external/wpt/css/selectors/selectors-attr-many.html`
- `external/wpt/css/selectors/focus-within-shadow-004.html`
- `external/wpt/css/selectors/has-specificity.html`
- `external/wpt/css/selectors/focus-visible-015.html`
- `external/wpt/css/selectors/heading.html`
- `external/wpt/css/selectors/xml-class-selector.xml`
- `external/wpt/css/selectors/focus-visible-003.html`
- `external/wpt/css/selectors/first-line-bidi-002.html`
- `external/wpt/css/selectors/is-where-visited.html`
- `external/wpt/css/selectors/nth-last-child-of-style-sharing-2.html`
- `external/wpt/css/selectors/nth-child-of-complex-selector.html`
- `external/wpt/css/selectors/has-style-sharing-003.html`
- `external/wpt/css/selectors/has-style-sharing-pseudo-005.html`
- `external/wpt/css/selectors/selector-read-write-type-change-002.html`
- `external/wpt/css/selectors/dir-selector-change-001.html`
- `external/wpt/css/selectors/backdrop-input-crash.html`
- `external/wpt/css/selectors/nth-child-large-anplusb-clamp.html`
- `external/wpt/css/selectors/focus-visible-016.html`
- `external/wpt/css/selectors/nth-child-of-whole-subtree-invalidation-crash.html`
- `external/wpt/css/selectors/nth-child-of-not.html`
- `external/wpt/css/selectors/nth-last-child-invalid.html`
- `external/wpt/css/selectors/first-line-bidi-001.html`
- `external/wpt/css/selectors/child-indexed-no-parent.html`
- `external/wpt/css/selectors/nth-child-specificity-2.html`
- `external/wpt/css/selectors/not-links.html`
- `external/wpt/css/selectors/nth-last-of-type-namespace.html`
- `external/wpt/css/selectors/selectors-attr-white-space-001.html`
- `external/wpt/css/selectors/eof-some-after-selector-crash.html`
- `external/wpt/css/selectors/dir-pseudo-on-bdi-element.html`
- `external/wpt/css/selectors/nth-child-of-universal-selector.html`
- `external/wpt/css/selectors/floating-first-letter-feff.html`
- `external/wpt/css/selectors/focus-within.html`
- `external/wpt/css/selectors/historical-xmlid.xht`
- `external/wpt/css/selectors/selector-required-type-change-002.html`
- `external/wpt/css/selectors/nth-last-child-specificity-2.html`
- `external/wpt/css/selectors/selection-image-002.html`
- `external/wpt/css/selectors/nth-last-child-specificity-3.html`
- `external/wpt/css/selectors/nth-last-child-of-classname.html`
- `external/wpt/css/selectors/dir-pseudo-update-document-element.html`
- `external/wpt/css/selectors/dir-style-01a.html`
- `external/wpt/css/selectors/focus-visible-script-focus-007.tentative.html`
- `external/wpt/css/selectors/dir-selector-rtl-001.html`
- `external/wpt/css/selectors/focus-within-shadow-003.html`
- `external/wpt/css/selectors/heading-prefixed.html`
- `external/wpt/css/selectors/hash-collision.html`
- `external/wpt/css/selectors/active-toplayer-001.html`
- `external/wpt/css/selectors/not-default-ns-003.html`
- `external/wpt/css/selectors/focus-visible-023.html`
- `external/wpt/css/selectors/focus-visible-021.html`
- `external/wpt/css/selectors/nth-child-of-compound-selector.html`
- `external/wpt/css/selectors/toplayer-transition-001.html`
- `external/wpt/css/selectors/is-where-not.html`
- `external/wpt/css/selectors/focus-visible-script-focus-009.html`
- `external/wpt/css/selectors/focus-visible-019.html`
- `external/wpt/css/selectors/active-display-none-001.html`
- `external/wpt/css/selectors/focus-visible-013.html`
- `external/wpt/css/selectors/is-specificity.html`
- `external/wpt/css/selectors/dir-selector-change-002.html`
- `external/wpt/css/selectors/dir-selector-change-004.html`
- `external/wpt/css/selectors/selector-read-write-type-change-001.html`
- `external/wpt/css/selectors/nth-child-of-nesting.html`
- `external/wpt/css/selectors/visited-part-crash.html`
- `external/wpt/css/selectors/focus-visible-004.html`
- `external/wpt/css/selectors/focus-visible-009.html`
- `external/wpt/css/selectors/floating-first-letter-05d0.html`
- `external/wpt/css/selectors/user-valid-user-invalid-multifield-inputs.tentative.html`
- `external/wpt/css/selectors/has-relative-argument.html`
- `external/wpt/css/selectors/nth-last-child-of-no-space-after-of.html`
- `external/wpt/css/selectors/root-siblings.html`
- `external/wpt/css/selectors/focus-visible-005.html`
- `external/wpt/css/selectors/missing-right-token.html`
- `external/wpt/css/selectors/has-style-sharing-007.html`
- `external/wpt/css/selectors/user-invalid.html`
- `external/wpt/css/selectors/focus-within-011.html`
- `external/wpt/css/selectors/is-where-shadow.html`
- `external/wpt/css/selectors/dir-selector-white-space-001.html`
- `external/wpt/css/selectors/focus-visible-script-focus-015.html`
- `external/wpt/css/selectors/nth-child-of-classname.html`
- `external/wpt/css/selectors/nth-child-of-classname-002.html`
- `external/wpt/css/selectors/class-prefix-selector-shadow-dom-invalidation.tentative.html`
- `external/wpt/css/selectors/focus-visible-script-focus-008.html`
- `external/wpt/css/selectors/nth-of-selector-before.html`
- `external/wpt/css/selectors/focus-visible-020.html`
- `external/wpt/css/selectors/has-style-sharing-pseudo-003.html`
- `external/wpt/css/selectors/focus-within-002.html`
- `external/wpt/css/selectors/focus-within-shadow-002.html`
- `external/wpt/css/selectors/focus-visible-script-focus-018.html`
- `external/wpt/css/selectors/focus-display-none-001.html`
- `external/wpt/css/selectors/placeholder-shown.html`
- `external/wpt/css/selectors/focus-visible-script-focus-001.html`
- `external/wpt/css/selectors/is-nested-adjacent-backtracking.html`
- `external/wpt/css/selectors/focus-within-shadow-006.html`
- `external/wpt/css/selectors/text-stroke-color-visited-inheritance.html`
- `external/wpt/css/selectors/first-child.html`
- `external/wpt/css/selectors/nth-last-child-of-nesting.html`
- `external/wpt/css/selectors/quirks-mode-import.html`
- `external/wpt/css/selectors/has-display-none-checked.html`
- `external/wpt/css/selectors/nth-child-of-attribute.html`
- `external/wpt/css/selectors/focus-within-focus-move.html`
- `external/wpt/css/selectors/text-fill-color-visited-inheritance.html`
- `external/wpt/css/selectors/dir-selector-change-003.html`
- `external/wpt/css/selectors/featureless-005.html`
- `external/wpt/css/selectors/child-indexed-during-parse.html`
- `external/wpt/css/selectors/dir-style-03a.html`
- `external/wpt/css/selectors/not-specificity.html`
- `external/wpt/css/selectors/has-focus-display-change.html`
- `external/wpt/css/selectors/focus-visible-028.html`
- `external/wpt/css/selectors/dir-pseudo-in-has.html`
- `external/wpt/css/selectors/open-pseudo.html`
- `external/wpt/css/selectors/has-style-sharing-005.html`
- `external/wpt/css/selectors/focus-visible-001.html`
- `external/wpt/css/selectors/dir-style-02a.html`
- `external/wpt/css/selectors/selectors-empty-001.xml`
- `external/wpt/css/selectors/focus-visible-script-focus-003.tentative.html`
- `external/wpt/css/selectors/active-shadow-host.html`
- `external/wpt/css/selectors/has-sibling-chrome-crash.html`
- `external/wpt/css/selectors/focus-within-012.html`
- `external/wpt/css/selectors/remove-hovered-element.html`
- `external/wpt/css/selectors/focus-visible-script-focus-004.html`
- `external/wpt/css/selectors/focus-within-001.html`
- `external/wpt/css/selectors/focus-visible-022.tentative.html`
- `external/wpt/css/selectors/has-style-sharing-pseudo-006.html`
- `external/wpt/css/selectors/sharing-in-svg-use.html`
- `external/wpt/css/selectors/nth-last-child-of-style-sharing-1.html`
- `external/wpt/css/selectors/nth-of-invalid.html`
- `external/wpt/css/selectors/nth-last-child-specificity-4.html`
- `external/wpt/css/selectors/has-matches-to-uninserted-elements.html`
- `external/wpt/css/selectors/webkit-pseudo-element.html`
- `external/wpt/css/selectors/class-selector-escape-exclamation.html`
- `external/wpt/css/selectors/nth-child-large-negative-b-no-overflow.html`
- `external/wpt/css/selectors/dir-selector-auto.html`
- `external/wpt/css/selectors/is-default-ns-002.html`
- `external/wpt/css/selectors/is-where-basic.html`
- `external/wpt/css/selectors/hover-002.html`
- `external/wpt/css/selectors/has-style-sharing-002.html`
- `external/wpt/css/selectors/scope-without-scoping.html`
- `external/wpt/css/selectors/focus-within-toplayer-001.html`
- `external/wpt/css/selectors/focus-visible-027.html`
- `external/wpt/css/selectors/class-prefix-selector-has-matching.tentative.html`
- `external/wpt/css/selectors/focus-within-008.html`
- `external/wpt/css/selectors/user-action-pseudo-top-layer.html`
- `external/wpt/css/selectors/has-style-sharing-pseudo-002.html`
- `external/wpt/css/selectors/child-indexed-pseudo-class.html`
- `external/wpt/css/selectors/featureless-002.html`
- `external/wpt/css/selectors/focus-within-009.html`
- `external/wpt/css/selectors/nth-child-of-nth-child.html`
- `external/wpt/css/selectors/selection-image-001.html`
- `external/wpt/css/selectors/focus-visible-script-focus-002.tentative.html`
- `external/wpt/css/selectors/last-of-type.html`
- `external/wpt/css/selectors/attribute-selector-escape.html`
- `external/wpt/css/selectors/nth-child-of-no-space-after-of.html`
- `external/wpt/css/selectors/focus-visible-017-2.html`
- `external/wpt/css/selectors/focus-visible-017.html`
- `external/wpt/css/selectors/visited-nested.html`
- `external/wpt/css/selectors/is-nested.html`
- `external/wpt/css/selectors/nth-of-type-namespace.html`
- `external/wpt/css/selectors/class-selector-change.html`
- `external/wpt/css/selectors/has-nth-of-crash.html`
- `external/wpt/css/selectors/is-where-pseudo-classes.html`
- `external/wpt/css/selectors/dir-style-01b.html`
- `external/wpt/css/selectors/has-featureless-mixed.html`
- `external/wpt/css/selectors/text-emphasis-visited-inheritance.html`
- `external/wpt/css/selectors/caret-color-visited-inheritance.html`
- `external/wpt/css/selectors/dir-pseudo-on-input-element.html`
- `external/wpt/css/selectors/hash-collision-cssom.html`
- `external/wpt/css/selectors/featureless-001.html`
- `external/wpt/css/selectors/focus-visible-012.html`
- `external/wpt/css/selectors/dir-selector-ltr-001.html`
- `external/wpt/css/selectors/featureless-004.html`
- `external/wpt/css/selectors/is-where-pseudo-elements.html`
- `external/wpt/css/selectors/focus-visible-008.html`
- `external/wpt/css/selectors/chrome-40257746-crash.html`
- `external/wpt/css/selectors/dir-style-03b.html`
- `external/wpt/css/selectors/first-of-type.html`
- `external/wpt/css/selectors/focus-visible-script-focus-012.html`
- `external/wpt/css/selectors/selectors-case-sensitive-001.html`
- `external/wpt/css/selectors/focus-visible-script-focus-016.tentative.html`
- `external/wpt/css/selectors/is-where-error-crash.html`
- `external/wpt/css/selectors/nth-last-child-of-compound-selector.html`
- `external/wpt/css/selectors/forgiving-selector-list-comma-in-block.html`
- `external/wpt/css/selectors/nth-child-of-complex-selector-many-children-2.html`
- `external/wpt/css/selectors/selector-structural-pseudo-root.html`
- `external/wpt/css/selectors/pseudo-where-crash.html`
- `external/wpt/css/selectors/nth-child-of-tagname.html`
- `external/wpt/css/selectors/selector-placeholder-shown-type-change-002.html`
- `wpt_internal/filterable-select/multiple.html`
- `wpt_internal/filterable-select/element.html`
- `wpt_internal/filterable-select/classic.html`
- `wpt_internal/filterable-select/rendering.html`
- `fast/forms/select/menulist-remove-option-onchange.html`
- `fast/forms/select/select-selection-reset-by-option-text.html`
- `fast/forms/select/length-not-overridden.html`
- `fast/forms/select/select-reset-multiple-selections-4-single-selection.html`
- `fast/forms/select/select-selectedIndex-noAnchorIndex-crash.html`
- `fast/forms/select/select-baseline.html`
- `fast/forms/select/customizable-select/button-or-datalist-in-select-usecounter.html`
- `fast/forms/select/customizable-select/appearance-base-select-usecounter.html`
- `fast/forms/select/customizable-select/new-structure-in-appearance-auto.html`
- `fast/forms/select/customizable-select/allowed-select-descendants-console-message.html`
- `fast/forms/select/customizable-select/nested-select-console-message.html`
- `fast/forms/select/customizable-select/input-in-select-usecounter.html`
- `fast/forms/select/menulist-no-overflow.html`
- `fast/forms/select/selectlist-minsize.html`
- `fast/forms/select/listbox-line-height.html`
- `fast/forms/select/HTMLOptionElement_label04.html`
- `fast/forms/select/select-empty-list.html`
- `fast/forms/select/select-autofill-popover-preview.html`
- `fast/forms/select/select-user-valid.html`
- `fast/forms/select/select-reset.html`
- `fast/forms/select/listbox-nooverlay-scrollbar.html`
- `fast/forms/select/appearance-menulist-crash.html`
- `fast/forms/select/options-collection-set-string-length.html`
- `fast/forms/select/select-list-box-mouse-focus.html`
- `fast/forms/select/select-overflow-scroll-inherited.html`
- `fast/forms/select/menulist-popup-item-style.html`
- `fast/forms/select/select-script-onchange.html`
- `fast/forms/select/menulist-separator-painting.html`
- `fast/forms/select/option-strip-unicode-spaces.html`
- `fast/forms/select/select-change-layout-object-crash.html`
- `fast/forms/select/menulist-dynamic-style-change.html`
- `fast/forms/select/options-indexed-properties.html`
- `fast/forms/select/select-selectedIndex.html`
- `fast/forms/select/select-popup-close-no-crash.html`
- `fast/forms/select/select-selected.html`
- `fast/forms/select/menulist-selection-reset.html`
- `fast/forms/select/select-overflow-baseline.html`
- `fast/forms/select/optgroup-rendering.html`
- `fast/forms/select/popup-with-display-none-optgroup.html`
- `fast/forms/select/select-no-name.html`
- `fast/forms/select/select-dirty-parent-pref-widths.html`
- `fast/forms/select/menulist-no-renderer-onmousedown.html`
- `fast/forms/select/menulist-narrow-width.html`
- `fast/forms/select/setting-to-invalid-value.html`
- `fast/forms/select/select-percent-width.html`
- `fast/forms/select/HTMLOptionElement_selected3.html`
- `fast/forms/select/select-typeahead-crash.html`
- `fast/forms/select/HTMLOptionElement_label02.html`
- `fast/forms/select/select-align.html`
- `fast/forms/select/select-popover-usecounter.html`
- `fast/forms/select/option-change-single-selected.html`
- `fast/forms/select/select-remove-option-single.html`
- `fast/forms/select/listbox-select-all.html`
- `fast/forms/select/select-initial-position.html`
- `fast/forms/select/listbox-group-indent.html`
- `fast/forms/select/option-dirtiness.html`
- `fast/forms/select/select-empty-optgroup.html`
- `fast/forms/select/select-live-pseudo-selectors.html`
- `fast/forms/select/select-change-type-on-mousedown-focus.html`
- `fast/forms/select/listbox-tap-input-change-event.html`
- `fast/forms/select/menulist-contenteditable.html`
- `fast/forms/select/listbox-intrinsic-min-width-applies-with-fixed-width.html`
- `fast/forms/select/menulist-type-ahead-find.html`
- `fast/forms/select/select-selectedIndex-multiple.html`
- `fast/forms/select/select-type-ahead-non-latin.html`
- `fast/forms/select/select-accesskey-change-event.html`
- `fast/forms/select/menulist-update-text-popup.html`
- `fast/forms/select/listbox-select-reset.html`
- `fast/forms/select/select-cache-desynchronization.html`
- `fast/forms/select/exceptions.html`
- `fast/forms/select/option-defaultselected.html`
- `fast/forms/select/select-change-listbox-to-popup-roundtrip.html`
- `fast/forms/select/select-ask-for-reset.html`
- `fast/forms/select/listbox-typeahead-scroll.html`
- `fast/forms/select/select-accesskey.html`
- `fast/forms/select/select-appearance-multiple.html`
- `fast/forms/select/listbox-scroll-to-selection.html`
- `fast/forms/select/select-overflow-scroll.html`
- `fast/forms/select/option-value-and-label-changed-by-js.html`
- `fast/forms/select/change-multiple-preserve-selection.html`
- `fast/forms/select/listbox-disabled-no-autoscroll.html`
- `fast/forms/select/menulist-style-color.html`
- `fast/forms/select/option-constructor-selected.html`
- `fast/forms/select/listbox-with-display-none-option.html`
- `fast/forms/select/listbox-onchange.html`
- `fast/forms/select/select-change-type-on-focus.html`
- `fast/forms/select/multiselect-in-listbox-mouse-release-outside.html`
- `fast/forms/select/set-option-index-text.html`
- `fast/forms/select/option-prototype.html`
- `fast/forms/select/option-innertext.html`
- `fast/forms/select/listbox-appearance-basic.html`
- `fast/forms/select/select-max-length.html`
- `fast/forms/select/remove-option.html`
- `fast/forms/select/menulist-restrict-line-height.html`
- `fast/forms/select/listbox-typeahead-empty.html`
- `fast/forms/select/select-popup-pagekeys.html`
- `fast/forms/select/select-validation-assertion.html`
- `fast/forms/select/menulist-disabled-selected-option.html`
- `fast/forms/select/listbox-oninput-fired.html`
- `fast/forms/select/listbox-selection.html`
- `fast/forms/select/select-change-popup-to-listbox-in-event-handler.html`
- `fast/forms/select/select-change-popup-to-listbox-roundtrip.html`
- `fast/forms/select/select-out-of-bounds-index.html`
- `fast/forms/select/menulist-oninput-fired.html`
- `fast/forms/select/menulist-width-change.html`
- `fast/forms/select/select-width-font-change.html`
- `fast/forms/select/ignore-keydown-with-modifiers.html`
- `fast/forms/select/options-collection-detached.html`
- `fast/forms/select/menulist-no-renderer-for-unexpected-children.html`
- `fast/forms/select/selected-index-value.html`
- `fast/forms/select/select-option-accesskey-crash.html`
- `fast/forms/select/menulist-onchange-fired-with-key-up-down.html`
- `fast/forms/select/listbox-width-change.html`
- `fast/forms/select/select-remove-option.html`
- `fast/forms/select/listbox-hit-test-zoomed.html`
- `fast/forms/select/multiselect-in-listbox-keyboard-focusring.html`
- `fast/forms/select/selected-false.html`
- `fast/forms/select/listbox-typeahead-cyrillic.html`
- `fast/forms/select/select-clientheight-large-size.html`
- `fast/forms/select/menulist-baseline-with-emoji.html`
- `fast/forms/select/select-typeahead-with-spacekey.html`
- `fast/forms/select/select-autofill-scroll-oracle.html`
- `fast/forms/select/HTMLOptionElement_selected2.html`
- `fast/forms/select/menulist-field-sizing-autofill.html`
- `fast/forms/select/select-background-none.html`
- `fast/forms/select/select-empty-optgroup-crash.html`
- `fast/forms/select/listbox-selection-2.html`
- `fast/forms/select/select-add-assertion.html`
- `fast/forms/select/optgroup-disabled.html`
- `fast/forms/select/select-with-display-none-options.html`
- `fast/forms/select/menulist-focusable-items.html`
- `fast/forms/select/option-value-and-label.html`
- `fast/forms/select/optgroup-clicking.html`
- `fast/forms/select/menulist-appearance-basic.html`
- `fast/forms/select/listbox-drag-in-non-multiple.html`
- `fast/forms/select/add-selected-option.html`
- `fast/forms/select/listbox-appearance-separator.html`
- `fast/forms/select/select-size.html`
- `fast/forms/select/select-change-listbox-to-popup.html`
- `fast/forms/select/select-listbox-focus-displaynone.html`
- `fast/forms/select/select-set-inner.html`
- `fast/forms/select/004.html`
- `fast/forms/select/selected-index-preserved-when-option-text-changes.html`
- `fast/forms/select/listbox-drag-in-from-outside.html`
- `fast/forms/select/listbox-height-with-before.html`
- `fast/forms/select/option-mouseevents.html`
- `fast/forms/select/listbox-overlay-scrollbar.html`
- `fast/forms/select/option-display-none-computed-style.html`
- `fast/forms/select/listbox-deselect-scroll.html`
- `fast/forms/select/option-label-trim-html-spaces.html`
- `fast/forms/select/menulist-popup-outside-viewport.html`
- `fast/forms/select/listbox-in-multi-column.html`
- `fast/forms/select/select-double-onchange.html`
- `fast/forms/select/select-size-invalid.html`
- `fast/forms/select/menulist-popup-mutation-crash.html`
- `fast/forms/select/menulist-submit-without-selection.html`
- `fast/forms/select/select-clientheight-with-multiple-attr.html`
- `fast/forms/select/select-assign-null.html`
- `fast/forms/select/option-value-trim-html-spaces.html`
- `fast/forms/select/select-multiple-keyoperation.html`
- `fast/forms/select/select-appearance-content-model-issues-usecounter.html`
- `fast/forms/select/select-show-picker.html`
- `fast/forms/select/select-value-null.html`
- `fast/forms/select/select-selectedOptions.html`
- `fast/forms/select/options-default-white-space.html`
- `fast/forms/select/option-in-optgroup-removal.html`
- `fast/forms/select/listbox-clear-restore.html`
- `fast/forms/select/menulist-emptify-option.html`
- `fast/forms/select/hidden-listbox.html`
- `fast/forms/select/select-state-restore.html`
- `fast/forms/select/option-selecting.html`
- `fast/forms/select/remove-element-from-within-focus-handler-crash.html`
- `fast/forms/select/select-listbox-multiple-no-focusring.html`
- `fast/forms/select/listbox-focusable-items.html`
- `fast/forms/select/select-selectedIndex-bug-12942.html`
- `fast/forms/select/select-replace-option.html`
- `fast/forms/select/menulist-disabled-option.html`
- `fast/forms/select/003.html`
- `fast/forms/select/select-appearance-none-usecounter.html`
- `fast/forms/select/select-add.html`
- `fast/forms/select/select-empty-option-height.html`
- `fast/forms/select/listbox-disabled-scroll-no-onchange.html`
- `fast/forms/select/select-change-popup-to-listbox.html`
- `fast/forms/select/menulist-popup-crash.html`
- `fast/forms/select/menulist-change-event-with-reset-blur.html`
- `fast/forms/select/select-text-transform.html`
- `fast/forms/select/intrinsic-min-width-applies-with-fixed-width.html`
- `fast/forms/select/multiple-selected-options-innerHTML.html`
- `fast/forms/select/select-multiple-elements-with-mouse-drag.html`
- `fast/forms/select/select-generated-content.html`
- `fast/forms/select/option-script.html`
- `fast/forms/select/listbox-scroll-after-options-removed.html`
- `fast/forms/select/selected-index-assert.html`
- `fast/forms/select/select-open-pseudo.html`
- `fast/forms/select/select-list-box-with-height.html`
- `fast/forms/select/multiselect-in-listbox-via-keyboard.html`
- `fast/forms/select/listbox-typeahead-greek.html`
- `fast/forms/select/listbox-click-on-scrollbar.html`
- `fast/forms/select/option-relayout-modified-text.html`
- `fast/forms/select/select-multiple-elements-with-mouse-drag-with-options-less-than-size.html`
- `fast/forms/select/collection-setter-getter.html`
- `fast/forms/select/menulist-type-ahead-find-original-item.html`
- `fast/forms/select/select-element-item-argument.html`
- `fast/forms/select/select-set-length-optgroup.html`
- `fast/forms/select/select-namedItem.html`
- `fast/forms/select/click-size-zero-no-crash.html`
- `fast/forms/select/select-type-ahead-list-box-no-selection.html`
- `fast/forms/select/select-disabled.html`
- `fast/forms/select/select-index-setter.html`
- `fast/forms/select/popup-closes-on-blur.html`
- `fast/forms/select/HTMLOptionElement_selected.html`
- `fast/forms/select/select-appearance.html`
- `fast/forms/select/select-set-length.html`
- `fast/forms/select/listbox-clip.html`
- `fast/forms/select/styling-option-checked.html`

</details>

### Regressions: Passed

1581 tests ran as expected, 34 didn't: 32 of them also fail without the feature.

Ran 2026-12-26 03:00 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

1628 tests: 1553 passed, 13 skipped, 2 unexpected pass, 27 expected failures, 32 known failures, 1 flaky.

#### Didn't pass or didn't run

- `fast/forms/select/customizable-select/button-or-datalist-in-select-usecounter.html`: **flaky** (TIMEOUT PASS). Passed on a retry: TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE WARNING: An &lt;input&gt; tag was parsed within an open &lt;select&gt; tag. Previous versions of this browser automatically inserted a &lt;/select&gt; end tag before the &lt;input&gt;, but this browser now keeps the &lt;input&gt; inside the &lt;select&gt;. If the &lt;input&gt; is not meant to be inside the &lt;select&gt;, please add the missing &lt;/select&gt; end tag before it. This warning is temporary and will be removed in a future version of this browser.</pre>

  </details>
- `fast/forms/select/option-index.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000288C023A3840 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-listbox/customizable-select-listbox-mouse-behavior.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] mouse: input behavior for base appearance &lt;select size=4&gt;
    assert_equals: There should still be one selected option after third click. expected 1 but got 0
  [FAIL] touch: input behavior for base appearance &lt;select multiple&gt;
    assert_equals: Disabled option should not be checkable. expected 1 but got 2
  [FAIL] touch: input behavior for base appearance &lt;select size=4&gt;
    assert_equals: There should still be one selected option after third click. expected 1 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `fast/forms/select/select-visual-hebrew.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000288C0210C830 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/basic-selects.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000288C023AD020 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-block-background.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000107402463740 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/menulist-deselect-update.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000107402472868 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-style.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000107402473478 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-display-none-style-resolve.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000010740246E408 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-item-background-clip.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000107402473D70 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/selectors/active-after-relayouts.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with every proposal feature turned off in this build, so no proposal caused it.
- `fast/forms/select/disabled-select-change-index.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000B6402109F38 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/menulist-clip.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000B6402111AB8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-text-autospace.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000B64021036C0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-writing-direction-natural.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000B640210D468 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/menulist-appearance-none.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000B6402107880 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-multiple-rtl.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000B6402111710 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-change-listbox-size.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000B64021115E8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/option-text-clip.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000B64021143E8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/menulist-option-wrap.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000107402109C08 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/listbox-bidi-align.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000010740210B538 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/listbox-scrollbar-incremental-load.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001074024641D8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pick-option-dirtiness.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Picking an option that is already selected sets its dirtiness.
    assert_equals: expected &quot;two&quot; but got &quot;one&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `fast/forms/select/select-autofilled.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000107402468208 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/click-user-gesture.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Fails on this PC without any patch (checked 2026-12-16: pointer and drag input tests on the-input-element, failing in builds with and without matchvalue.)
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-option-overlap.optional.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Clicking the select and dragging to an option selects the option and closes the picker.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `fast/forms/select/menulist-popup-type-ahead-style-change.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000288C023B0238 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/option-strip-whitespace.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000288C023A40F8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-disabled-appearance.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000288C02103C48 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur-with-click.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Checkboxes should clear :active when the user tabs away from them while pressing it with a pointing device
    assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Radios should clear :active when the user tabs away from them while pressing it with a pointing device
    assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Checkboxes should clear :active when the user tabs away from them while pressing the parent label with a pointing device
    assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Radios should clear :active when the user tabs away from them while pressing the parent label with a pointing device
    assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Checkboxes should clear :active when the user tabs away from them while pressing the following label with a pointing device
    assert_equals: Checkboxes should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  [FAIL] Radios should clear :active when the user tabs away from them while pressing the following label with a pointing device
    assert_equals: Radios should not be :active after tab is used to change focus. expected null but got Element node &lt;html&gt;&lt;head&gt;\n&lt;meta charset=&quot;utf-8&quot;&gt;\n&lt;script src=&quot;/resourc...
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-drag.optional.window.html`: **known failure** (FAIL FAIL FAIL FAIL). Fails on this PC without any patch (checked 2026-12-16: pointer and drag input tests on the-input-element, failing in builds with and without matchvalue.)
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Dragging the thumb to the other end and releasing outside the switch toggles it
    assert_true: expected true got false
  [FAIL] Dragging the thumb of a switch that is on to the other end and releasing outside the switch toggles it
    assert_false: expected false got true
  [FAIL] Dragging the thumb to the other end and back does not fire a click event
    assert_false: expected false got true
  [FAIL] Setting checked during a drag stops the drag
    assert_true: expected true got false
  [FAIL] Dragging the thumb of a right-to-left switch from right to left toggles it
    assert_true: expected true got false
  [FAIL] Dragging the thumb of a vertical switch from top to bottom toggles it
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-hover-after-picking.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-drag-option.optional.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Clicking the invoker button and dragging to an option should choose that option and close the picker.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  [FAIL] mouse: Releasing the pointer on an option positioned on top of the invoker button should not close the picker.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/selectors/active-observable.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/selectors/focus-within-shadow-008.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000130402103BF8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-optgroup-no-shadow-tree.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000714021119A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-target-text.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003FC402949328 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/listbox-tap.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  Tapping on listbox items should toggle selection.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  PASS getSelectedValues(select) is &quot;&quot;
  PASS getSelectedValues(select) is &quot;1&quot;
  PASS getSelectedValues(select) is &quot;1,2&quot;
  PASS getSelectedValues(select) is &quot;1,2,3&quot;
  FAIL getSelectedValues(select) should be 1,2,3. Was 1,2.
  FAIL getSelectedValues(select) should be 1,3. Was 1.
  FAIL getSelectedValues(select) should be 3. Was .
  FAIL getSelectedValues(select) should be . Was 3.
  PASS successfullyParsed is true
  TEST COMPLETE
  1
  2
  3</pre>

  </details>
- `external/wpt/css/selectors/focus-within-shadow-007.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000213402111028 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-02.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004C740236F598 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/input-select-after-resize.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT PASS FAIL CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000107402114F40 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/select-popover-position-with-zoom.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] The popover should be bottom left positioned
    assert_true: Expected 48 but got 50 expected true got false
  [FAIL] The popover should be top left positioned
    assert_true: Expected 564 but got 1126 expected true got false
  [FAIL] The popover should be bottom right positioned
    assert_true: Expected 72 but got 75 expected true got false
  [FAIL] The popover should be top right positioned
    assert_true: Expected 504 but got 750 expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `fast/forms/select/menulist-appearance-rtl.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000107402470DE0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-icon-content-image.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000071402107C68 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-first-child-button-change-after-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000071402108AE0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-auto-button-mutation.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003FC4029440C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-legend-label.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003FC402CA8168 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-option-hover-while-dragging.optional.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] An option matches :hover while the pointer is dragged over it with the button held.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  [FAIL] Dragging out of the picker does not leave an element matching :hover.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-base-display.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000060EC02107760 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-optgroup-no-shadow-tree-after-select.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000060EC0210F580 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-auto-button-descendant-mutation.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003FC402948618 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-selection.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000060EC02103D58 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/select-placeholder-label-option.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: FAIL CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [1496:11956:1225/175103.199:FATAL:third_party\blink\renderer\core\html\forms\listed_element.cc:786] DCHECK failed: is_valid_ == (!WillValidate() || Valid()) (0 vs. 1). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffbd7c76195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffbd7c50e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffbd7aaeb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffbd7aaea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffbd7a7956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffbd7a78bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::ListedElement::IsValidElement [0x7ffb3a4e9132+192]
  STDERR: 	blink_core!blink::ListedElement::checkValidity [0x7ffb3a4e866e+ae]
  STDERR: 	blink_core!blink::V8HTMLSelectElement::InstallContextIndependentProperties [0x7ffb3aa27762+1f92]
  STDERR: 	v8!Builtins_CallApiCallbackGeneric [0x7ffb2c64d3a0+a0]
  STDERR: 	v8!Builtins_InterpreterEntryTrampoline [0x7ffb2c64ace9+169]
  STDERR: 	v8!Builtins_InterpreterEntryTrampoline [0x7ffb2c64ace9+169]</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/select-many-options.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] The popover should be bottom left positioned
    assert_equals: expected 35 but got 30
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/select-validity-option-descendants.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: FAIL CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [16032:46352:1225/175137.683:FATAL:third_party\blink\renderer\core\html\forms\listed_element.cc:786] DCHECK failed: is_valid_ == (!WillValidate() || Valid()) (0 vs. 1). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffbd7c76195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffbd7c50e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffbd7aaeb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffbd7aaea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffbd7a7956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffbd7a78bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::ListedElement::IsValidElement [0x7ffb3a4e9132+192]
  STDERR: 	blink_core!blink::ListedElement::checkValidity [0x7ffb3a4e866e+ae]
  STDERR: 	blink_core!blink::V8HTMLSelectElement::InstallContextIndependentProperties [0x7ffb3aa27762+1f92]
  STDERR: 	v8!Builtins_CallApiCallbackGeneric [0x7ffb2c64d3a0+a0]
  STDERR: 	v8!Builtins_InterpreterEntryTrampoline [0x7ffb2c64ace9+169]
  STDERR: 	v8!Builtins_InterpreterEntryTrampoline [0x7ffb2c64ace9+169]</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-auto-button.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003FC402945B28 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-option-no-shadow-tree-after-select.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003FC402950B30 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-button-text-and-icon-clipping.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003FC402944198 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-option-no-shadow-tree.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003FC40294EB08 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-legend-not-first.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000060EC02103E28 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-option-element/dynamic-img-alt-change-rendering.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-appearance-ordering.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/selectors/old-tests/css3-modsel-16.xml`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/selectors/focus-visible-018-2.html`: **skipped**. Chromium's TestExpectations skips it: Disable top flakes trigger step failure on builders (`crbug.com/1385919 [ Win ] external/wpt/css/selectors/focus-visible-018-2.html [ Skip Timeout ]`)
- `external/wpt/css/selectors/partitioned-visited-manual.tentative.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/selectors/old-tests/css3-modsel-61.xml`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/selectors/old-tests/css3-modsel-62.xml`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/selectors/old-tests/css3-modsel-17.xml`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/selectors/hover-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-option-element/option-disabled-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/file-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/disabled-click-picker-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/event-select-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/selectors/focus-visible-002.html`: **skipped**. Chromium's TestExpectations skips it: Disable top flakes trigger step failure on builders (`crbug.com/1385919 [ Win ] external/wpt/css/selectors/focus-visible-002.html [ Skip Timeout ]`)
- `external/wpt/html/semantics/forms/the-input-element/selection-pointer.html`: **skipped**. Chromium's TestExpectations skips it: Disable top flakes trigger step failure on builders (`crbug.com/1386214 [ Win ] external/wpt/html/semantics/forms/the-input-element/selection-pointer.html [ Skip Timeout ]`)

<details markdown="1"><summary>1553 passed</summary>

- `external/wpt/html/semantics/forms/the-input-element/checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/selection-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown.html`
- `external/wpt/html/semantics/forms/the-input-element/change-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/image-click-form-data.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/email-value-idn.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-multiple-selected.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepup.html`
- `external/wpt/html/semantics/forms/the-input-element/input-whitespace.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber.html`
- `external/wpt/html/semantics/forms/the-input-element/input-form-detach-style-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-05.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-morphed.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-dirty-flag.html`
- `external/wpt/html/semantics/forms/the-input-element/selection.html`
- `external/wpt/html/semantics/forms/the-input-element/input-willvalidate.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-nonexistent.html`
- `external/wpt/html/semantics/forms/the-input-element/image-width-height.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/input-validity.html`
- `external/wpt/html/semantics/forms/the-input-element/input-height.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-double-activate-pseudo.html`
- `external/wpt/html/semantics/forms/the-input-element/text.html`
- `external/wpt/html/semantics/forms/the-input-element/range-2.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-realignment.html`
- `external/wpt/html/semantics/forms/the-input-element/invalid-datalist-options-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-01.html`
- `external/wpt/html/semantics/forms/the-input-element/time-datalist-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-setattribute-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-number-rtl-invalid-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-groupname-case.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focused-and-scrolled-into-view.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute_v_flag.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-defaultIndeterminate.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-file-to-text-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/telephone.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch.window.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-disabled-readonly.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-cr.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-nan.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change.html`
- `external/wpt/html/semantics/forms/the-input-element/time-2.html`
- `external/wpt/html/semantics/forms/the-input-element/input-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-prevented-default.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-activation.window.html`
- `external/wpt/html/semantics/forms/the-input-element/date-readonly-keyboard.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner-reset.html`
- `external/wpt/html/semantics/forms/the-input-element/input-labels.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/input-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-value-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/email.html`
- `external/wpt/html/semantics/forms/the-input-element/input-disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/cloning-steps.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-float.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-disconnected-group-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/range-touch-events-without-touches-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/input-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-same-type.html`
- `external/wpt/html/semantics/forms/the-input-element/range.html`
- `external/wpt/html/semantics/forms/the-input-element/minlength.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-trailing-zeros.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-button.html`
- `external/wpt/html/semantics/forms/the-input-element/range-remove-on-mousedown.html`
- `external/wpt/html/semantics/forms/the-input-element/time-focus-dynamic-value-change.html`
- `external/wpt/html/semantics/forms/the-input-element/number-invalid-scientific-key-events.html`
- `external/wpt/html/semantics/forms/the-input-element/required_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-in-keypress-listener.html`
- `external/wpt/html/semantics/forms/the-input-element/input-width.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-04.html`
- `external/wpt/html/semantics/forms/the-input-element/week.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-first-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/email-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-importNode-to-detached-document-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/number.html`
- `external/wpt/html/semantics/forms/the-input-element/date.html`
- `external/wpt/html/semantics/forms/the-input-element/date-time-with-trusted-types.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength-number.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur.html`
- `external/wpt/html/semantics/forms/the-input-element/color.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-duplicate-id-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-focusable-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/url.html`
- `external/wpt/html/semantics/forms/the-input-element/month.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/auto-direction-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-submit.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-empty-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-text-to-file-to-text.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden-charset-case-sensitive.html`
- `external/wpt/html/semantics/forms/the-input-element/change-to-empty-value.html`
- `external/wpt/html/semantics/forms/the-input-element/file-input-reset-shared-file-list.html`
- `external/wpt/html/semantics/forms/the-input-element/checked.xhtml`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/reset.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-crlf.html`
- `external/wpt/html/semantics/forms/the-input-element/files.html`
- `external/wpt/html/semantics/forms/the-input-element/radio.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/number-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/input-seconds-leading-zeroes.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/image01.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-null.html`
- `external/wpt/html/semantics/forms/the-input-element/input-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/range-restore-oninput-onchange-event.https.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/button.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-does-not-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-attempt-focus-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/large-step-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/number-lang-change.html`
- `external/wpt/html/semantics/forms/the-input-element/password.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validationmessage.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/input-text-overflow-ellipsis-scroll.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-add-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/time.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-untrusted-event.html`
- `external/wpt/html/semantics/forms/the-input-element/number-renders-even-if-invalid-typed.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-02.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/color-attributes.window.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/number-does-not-render-if-invalid-value.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-remove-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-file-input-click-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-cross-origin-iframe.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode.html`
- `external/wpt/html/semantics/forms/the-input-element/default-type.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-03.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state.html`
- `external/wpt/html/semantics/forms/the-input-element/clone.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-input-cancel.html`
- `external/wpt/html/semantics/forms/the-input-element/input-list.html`
- `external/wpt/html/semantics/forms/the-input-element/password-delete-space.html`
- `external/wpt/html/semantics/forms/the-input-element/color.window.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-reentrant-blur.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password-when-parent-has-spellcheck-attr-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/defaultValue-clobbering.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-during-activation-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-checked.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password.html`
- `external/wpt/html/semantics/forms/the-input-element/search_input.html`
- `external/wpt/html/semantics/forms/the-input-element/dynamic-value-update.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-added-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/range-drag-after-selection.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-being-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/valueMode-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/range-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update-no-value.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-user-gesture.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-keyboard-navigation-order.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/number-constraint-validation.html`
- `external/wpt/html/semantics/forms/the-option-element/option-text-label.html`
- `external/wpt/html/semantics/forms/the-option-element/option-value.html`
- `external/wpt/html/semantics/forms/the-option-element/option-text-backslash.html`
- `external/wpt/html/semantics/forms/the-option-element/option-text-spaces.html`
- `external/wpt/html/semantics/forms/the-option-element/option-index.html`
- `external/wpt/html/semantics/forms/the-option-element/option-form.html`
- `external/wpt/html/semantics/forms/the-option-element/dynamic-content-change-rendering.html`
- `external/wpt/html/semantics/forms/the-option-element/option-text-recurse.html`
- `external/wpt/html/semantics/forms/the-option-element/option-selected.html`
- `external/wpt/html/semantics/forms/the-option-element/option-label.html`
- `external/wpt/html/semantics/forms/the-option-element/option-element-constructor.html`
- `external/wpt/html/semantics/forms/the-option-element/option-text-image.html`
- `external/wpt/html/semantics/forms/the-option-element/option-text-setter.html`
- `external/wpt/html/semantics/forms/the-select-element/select-multiple.html`
- `external/wpt/html/semantics/forms/the-select-element/select-tab-navigation.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-multiple-popup/select-multiple-popup-keyboard-behavior.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-multiple-popup/select-multiple-popup-appearance.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-multiple-popup/selectedcontent-multiple-restore.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-multiple-popup/selectedcontent-multiple-updates.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-multiple-popup/select-multiple-validity-invalidation.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-multiple-popup/select-multiple-popup-mouse-behavior.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-multiple-popup/selectedcontent-multiple-clone-timing.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-multiple-popup/selectedcontent-multiple-custom-element-registry.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-multiple-popup/selectedcontent-multiple-option-styles.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-multiple-popup/selectedcontent-multiple-parsing.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-multiple-popup/selectedcontent-multiple.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/select-value.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-left.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-exit-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-ask-for-reset-base-appearance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-type-to-search.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-appearance-writing-modes.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-user-modify.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-multiple-keydown-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-label-in-shadow-tree.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-selectedness-wrapper.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/checkmark-animation-002.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-icon-open-state.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-wrong-picker-argument.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-left-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-text-only.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-value-selectedOption.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-and-slotted.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-only-button-opt-in.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-list-box-pick.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-single-base-appearance-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/appearance-base-and-base-select.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-attribute-change.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-icon-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-omits-scripts-frames-and-plugins.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-hover.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-size-multiple-new-content.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-right-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-highlight-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-starting-style.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-explicit-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-popover-open-invalid.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-movebefore.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/switch-picker-appearance-hover-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/uses-label-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-interactive-element-focus.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-disabled-optgroup.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-mixing.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-keyboard-behavior.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-anchor-regression.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-listitems-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-synthetic-events.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-script-csp-strict-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-switching-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-arrow-keys.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-option-images.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-before-after.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-icon-content-none.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-second-child-button.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-legend-label-mutation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/nested-options.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-icon-animation-002.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-events-2.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-subtree-mutations.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-disabled.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-option-arrow-scroll.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-multiple-mousemove-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-backdrop.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-custom-button.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-listitems-hr-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-home-end-pagedown-pageup.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-active.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-legend.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pagedown-pageup-alternative.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-disabled-optgroup-wrapper.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-queued-update.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-top-layer.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-initial-focus-display-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-right.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-box-type.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-option-with-label.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-tabindex-order.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-accessibility-minimum-target-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-list-wrapped-optgroup.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-size-change.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-vertical-writing-mode-navigation.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-popover-exit-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-clipping.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/all-revert-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-right-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-tabindex-focus.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-disabled-option.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-dark-mode.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-mouse-behavior.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-input-parsing.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/nested-select-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-option-insertion.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-focus-visible-with-mouse.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-hover-active-pseudo.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/placeholder-label-option-wrapper.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-mousedown-slot-mutation.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-insertion-removal.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-button-behaviors.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-dialog-mode-focus.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-custom-element-registry.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-option-animation-reopens.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-sizing-in-flex.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/switch-picker-appearance-timing.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-color.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-overflow.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-left.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-adoption-agency.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-font-inheriting.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-grid-before-after.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-and-slotted-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-left-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-font-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-arrow-keys-picker-closed.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selected-option-parser-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-keyboard-focus-change-for-hidden-options.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-form-ancestor-select.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-restore.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/appearance-base-select-other-elements.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-clone-timing.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-light-dismiss-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-open-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-icon-color.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-removal-script-runs-once.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-ordering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-removal-csp-strict-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-move-remove.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-options-id.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-first-letter-first-line.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-events.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-script-runs-once.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-option-hover-styles.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-does-not-clone-omitted-subtrees.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-disabled.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontentelement-attr.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-display.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-animations.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-custom-element-reactions.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-writing-mode-vertical-rl.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-home-end-pagedown-pageup-detailed.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-list.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/switch-picker-appearance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-iterate-before-beginning.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-base-toggle-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-inside-top-layer.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/base-appearance-inheritance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-disabled-invalid-nesting.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-multiple-removed.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-parsing.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-nested-select.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-color-inheritance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-button-after-text.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/closed-listbox-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pick-option-keydown.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/border-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-option-optgroup-client-rects.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-writing-mode-vertical-lr.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-default-button.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-right.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-display-block.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-legend-and-label.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-picker-light-dismiss.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-button-after-span.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-appearance-computed-style.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-highlight.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-cloned-option-is-not-an-option.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-icon-and-slotted.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-button-after-option.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-legend-label-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/focus-ring-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/checkmark-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-picker-select-border.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/button-in-popover.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-nested.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-only-picker-opt-in.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-add-multiple-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-in-option-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/select-ancestor-subtree-removal.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-listbox/customizable-select-listbox-keyboard-behavior.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-listbox/select-listbox-option-optgroup-client-rects.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-listbox/customizable-select-listbox-appearance-grid.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-listbox/select-listbox-home-end-pagedown-pageup.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-listbox/listbox-hr-appearance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-listbox/customizable-select-listbox-appearance-focused.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-listbox/customizable-select-listbox-sizing.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-listbox/selectedcontent-listbox.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-listbox/customizable-select-listbox-appearance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-listbox/select-listbox-typeahead.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select-listbox/select-appearance-change.html`
- `external/wpt/html/semantics/forms/the-select-element/select-label-click.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/option-fieldset-disabled-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/select-listbox-fixed-abspos-child-dynamic-insertion-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/select-insertion-inherited-style.html`
- `external/wpt/html/semantics/forms/the-select-element/combobox-selected-option-text-removal.html`
- `external/wpt/html/semantics/forms/the-select-element/filterable-select/filterable-select-appearance.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/filterable-select/filterable-select-keyboard-behavior.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/filterable-select/filterable-select-filtered-pseudo.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/filterable-select/select-beforefilter.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/multiple-pickers-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/show-picker-user-gesture.html`
- `external/wpt/html/semantics/forms/the-select-element/optgroup-without-label-text-transform-capitalize-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/select-selectedOptions-and-value.html`
- `external/wpt/html/semantics/forms/the-select-element/select-marker-visible-overflow.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/select-defineProperty.html`
- `external/wpt/html/semantics/forms/the-select-element/selected-index.html`
- `external/wpt/html/semantics/forms/the-select-element/select-add-optgroup-before-argument-is-select-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/select-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-select-element/select-listbox-touch.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/options-length-too-large.html`
- `external/wpt/html/semantics/forms/the-select-element/select-root-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/select-hr-listbox.html`
- `external/wpt/html/semantics/forms/the-select-element/show-picker-disabled.html`
- `external/wpt/html/semantics/forms/the-select-element/select-restore-invalid-option.html`
- `external/wpt/html/semantics/forms/the-select-element/select-click-does-not-open-picker.html`
- `external/wpt/html/semantics/forms/the-select-element/select-user-selection-dirtiness.html`
- `external/wpt/html/semantics/forms/the-select-element/select-required-attribute.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/show-picker-size.html`
- `external/wpt/html/semantics/forms/the-select-element/select-in-table-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/select-add.html`
- `external/wpt/html/semantics/forms/the-select-element/inserted-or-removed.html`
- `external/wpt/html/semantics/forms/the-select-element/select-toggle-multiple.html`
- `external/wpt/html/semantics/forms/the-select-element/select-validity-nested-options.html`
- `external/wpt/html/semantics/forms/the-select-element/select-validity-attributes.html`
- `external/wpt/html/semantics/forms/the-select-element/select-multiple-resize-does-not-autoscroll.html`
- `external/wpt/html/semantics/forms/the-select-element/select-dropdown-vs-listbox.html`
- `external/wpt/html/semantics/forms/the-select-element/select-ask-for-reset.html`
- `external/wpt/html/semantics/forms/the-select-element/select-selectedOptions.html`
- `external/wpt/html/semantics/forms/the-select-element/select-csp-style-src-attr.html`
- `external/wpt/html/semantics/forms/the-select-element/select-willvalidate-readonly-attribute.html`
- `external/wpt/html/semantics/forms/the-select-element/select-listbox-abspos-child-dynamic-insertion.html`
- `external/wpt/html/semantics/forms/the-select-element/select-add-option-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/select-innerHTML-selected.html`
- `external/wpt/html/semantics/forms/the-select-element/select-option-display-inherit.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/select-selectedOptions-nesting.window.html`
- `external/wpt/html/semantics/forms/the-select-element/option-selectedness-script-mutation.html`
- `external/wpt/html/semantics/forms/the-select-element/show-picker-cross-origin-iframe.html`
- `external/wpt/html/semantics/forms/the-select-element/select-attribute-change-reset.html`
- `external/wpt/html/semantics/forms/the-select-element/show-picker-being-rendered.html`
- `external/wpt/html/semantics/forms/the-select-element/select-capitalize-sizing.html`
- `external/wpt/html/semantics/forms/the-select-element/select-attribute-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/select-multiple-size-4.html`
- `external/wpt/html/semantics/forms/the-select-element/select-validity.html`
- `external/wpt/html/semantics/forms/the-select-element/list-box-important-colors.html`
- `external/wpt/html/semantics/forms/the-select-element/select-add-optgroup.html`
- `external/wpt/html/semantics/forms/the-select-element/reset-algorithm-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/common-HTMLOptionsCollection-add.html`
- `external/wpt/html/semantics/forms/the-select-element/show-picker-multiple.html`
- `external/wpt/html/semantics/forms/the-select-element/select-value-option.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/select-overflow-x.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/select-option-focusable.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/select-setter-dirtiness.html`
- `external/wpt/html/semantics/forms/the-select-element/select-remove.html`
- `external/wpt/html/semantics/forms/the-select-element/show-picker-being-cv-hidden.html`
- `external/wpt/html/semantics/forms/the-select-element/select-named-getter.html`
- `external/wpt/html/semantics/forms/the-select-element/common-HTMLOptionsCollection.html`
- `external/wpt/html/semantics/forms/the-select-element/select-validity.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/select-multiple-size-1.html`
- `external/wpt/html/semantics/forms/the-select-element/common-HTMLOptionsCollection-namedItem.html`
- `external/wpt/html/semantics/forms/the-select-element/select-marker-end-aligned.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/select-selectedOptions-and-selected.html`
- `external/wpt/html/semantics/forms/the-select-element/select-size-reentrant-blur.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/select-listbox-selected-hscroll.html`
- `external/wpt/html/semantics/forms/the-select-element/select-clear-reappend.tentative.html`
- `external/wpt/css/selectors/old-tests/css3-modsel-25.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-30.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-44b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-10.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-179.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-155d.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-57.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-46.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-64.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-130.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-178.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-132.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-109.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-36.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-114.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-141b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-182.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-109b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-177b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-79.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-135b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-128b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-183.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-117b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-81b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-111.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-70.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-105.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-45.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-86.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-80.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-154.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-d2.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-112b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-3a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-35.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-169.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-175c.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-95.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-96b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-128.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-173b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-98b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-14b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-21.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-111b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-3.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-87b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-142b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-76.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-75.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-19.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-138.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-158.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-151.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-125b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-42.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-50.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-76b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-123.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-32.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-181.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-104b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-13.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-75b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-37.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-139.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-116b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-d3.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-100.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-4.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-140.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-134b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-18c.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-170c.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-124b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-132b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-139b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-133.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-145b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-99.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-87.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-14d.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-129.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-175b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-137b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-174b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-18.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-166.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-180a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-81.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-94.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-65.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-142.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-47.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-90.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-141.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-107b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-44.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-115.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-29.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-72b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-184b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-184a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-78.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-21c.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-130b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-157.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-147a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-41.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-103.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-27.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-129b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-53.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-155.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-74.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-136.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-8.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-73.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-60.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-126b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-170d.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-126.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-107.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-108b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-39b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-d4.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-161.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-11.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-138b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-5.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-174a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-102b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-166a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-2.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-14e.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-18b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-121.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-100b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-19b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-172a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-93.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-148.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-59.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-14.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-103b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-168a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-43.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-120.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-6.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-156.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-143b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-d1.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-155a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-123b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-92.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-7b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-89.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-21b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-184e.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-149.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-169a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-20.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-176.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-49.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-114b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-112.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-153.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-167a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-91.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-83.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-113b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-98.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-155c.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-67.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-170.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-38.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-134.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-175a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-66b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-1.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-77.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-170a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-119.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-15.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-77b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-88.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-41a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-115b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-42a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-15b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-127b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-146a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-106b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-28b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-94b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-131b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-7.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-106.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-125.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-90b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-170b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-66.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-113.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-155b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-104.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-51.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-144.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-177a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-44d.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-156b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-63.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-45b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-171.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-44c.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-43b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-159.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-54.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-9.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-127.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-97b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-140b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-73b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-55.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-88b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-46b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-14c.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-124.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-56.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-18a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-52.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-146b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-99b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-167.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-156c.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-78b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-152.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-172b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-133b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-45c.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-131.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-168.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-184d.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-136b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-173a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-48.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-101b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-27b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-147b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-74b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-137.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-116.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-29b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-145a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-105b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-39a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-82.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-118.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-33.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-72.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-117.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-102.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-101.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-150.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-143.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-122.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-31.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-184f.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-82b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-179a.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-34.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-110.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-57b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-160.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-110b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-96.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-39c.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-97.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-22.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-28.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-149b.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-108.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-135.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-39.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-184c.xml`
- `external/wpt/css/selectors/old-tests/css3-modsel-d1b.xml`
- `external/wpt/css/selectors/attribute-selectors/style-attribute-selector.html`
- `external/wpt/css/selectors/attribute-selectors/attribute-case/syntax.html`
- `external/wpt/css/selectors/attribute-selectors/attribute-case/value-case-sensitivity-svg.html`
- `external/wpt/css/selectors/attribute-selectors/attribute-case/cssom.html`
- `external/wpt/css/selectors/attribute-selectors/attribute-case/xhtml-mixed-case-attribute-ancestor.xhtml`
- `external/wpt/css/selectors/attribute-selectors/attribute-case/semantics.html`
- `external/wpt/css/selectors/media/media-loading-state-timing.sub.html`
- `external/wpt/css/selectors/media/sound-state.html`
- `external/wpt/css/selectors/media/media-playing-paused-style-invalidation.html`
- `external/wpt/css/selectors/media/media-playback-state.html`
- `external/wpt/css/selectors/media/sound-state-muted-attribute.html`
- `external/wpt/css/selectors/media/media-loading-state.sub.html`
- `external/wpt/css/selectors/media/media-playback-state-timing.html`
- `external/wpt/css/selectors/selection-image-001.html`
- `external/wpt/css/selectors/crashtests/chrome-bug-594481666.html`
- `external/wpt/css/selectors/crashtests/chrome-bug-565742178.html`
- `external/wpt/css/selectors/crashtests/empty-pseudo-with-first-line.html`
- `external/wpt/css/selectors/crashtests/has-sibling-shadow-root-crash.html`
- `external/wpt/css/selectors/first-child.html`
- `external/wpt/css/selectors/focus-visible-017-2.html`
- `external/wpt/css/selectors/focus-visible-script-focus-003.tentative.html`
- `external/wpt/css/selectors/selectors-4/lang-018.html`
- `external/wpt/css/selectors/selectors-4/lang-010.html`
- `external/wpt/css/selectors/selectors-4/lang-008.html`
- `external/wpt/css/selectors/selectors-4/lang-012.html`
- `external/wpt/css/selectors/selectors-4/lang-003.html`
- `external/wpt/css/selectors/selectors-4/lang-021.html`
- `external/wpt/css/selectors/selectors-4/lang-016.html`
- `external/wpt/css/selectors/selectors-4/details-open-pseudo-002.html`
- `external/wpt/css/selectors/selectors-4/lang-000.html`
- `external/wpt/css/selectors/selectors-4/lang-006.html`
- `external/wpt/css/selectors/selectors-4/lang-015.html`
- `external/wpt/css/selectors/selectors-4/lang-001.html`
- `external/wpt/css/selectors/selectors-4/lang-023.html`
- `external/wpt/css/selectors/selectors-4/lang-022.html`
- `external/wpt/css/selectors/selectors-4/lang-013.html`
- `external/wpt/css/selectors/selectors-4/lang-014.html`
- `external/wpt/css/selectors/selectors-4/lang-017.html`
- `external/wpt/css/selectors/selectors-4/lang-011.html`
- `external/wpt/css/selectors/selectors-4/lang-020.html`
- `external/wpt/css/selectors/selectors-4/details-open-pseudo-001.html`
- `external/wpt/css/selectors/selectors-4/lang-025.html`
- `external/wpt/css/selectors/selectors-4/lang-singleton-subtag-matching.html`
- `external/wpt/css/selectors/selectors-4/lang-019.html`
- `external/wpt/css/selectors/selectors-4/lang-007.html`
- `external/wpt/css/selectors/selectors-4/lang-002.html`
- `external/wpt/css/selectors/selectors-4/lang-005.html`
- `external/wpt/css/selectors/selectors-4/lang-024.html`
- `external/wpt/css/selectors/selectors-4/lang-004.html`
- `external/wpt/css/selectors/selectors-4/lang-009.html`
- `external/wpt/css/selectors/selectors-4/details-open-pseudo-003.html`
- `external/wpt/css/selectors/focus-within-shadow-005.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-hover.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-is.html`
- `external/wpt/css/selectors/invalidation/part-lang.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr-largedom.html`
- `external/wpt/css/selectors/invalidation/child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-004.html`
- `external/wpt/css/selectors/invalidation/class-id-attr.html`
- `external/wpt/css/selectors/invalidation/modal-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/not-001.html`
- `external/wpt/css/selectors/invalidation/crashtests/nth-child-of-attribute-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/has-pseudoclass-only-crash.html`
- `external/wpt/css/selectors/invalidation/user-action-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/open-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/input-in-range-in-has-with-readonly.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-last-of-type-invalidation.html`
- `external/wpt/css/selectors/invalidation/subject-has-invalidation-with-display-none-anchor-element.html`
- `external/wpt/css/selectors/invalidation/id-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/sheet-attribute-selector.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/input-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-001-crash.html`
- `external/wpt/css/selectors/invalidation/defined-in-has.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-001.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree-002.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/dir-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-in-parent-position.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/first-child-last-child.html`
- `external/wpt/css/selectors/invalidation/has-side-effect.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-has.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute-xml.xhtml`
- `external/wpt/css/selectors/invalidation/link-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-append-first-node.html`
- `external/wpt/css/selectors/invalidation/negated-nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-maybe-featureless.html`
- `external/wpt/css/selectors/invalidation/negated-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-headingoffset.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/has-sibling.html`
- `external/wpt/css/selectors/invalidation/defined.html`
- `external/wpt/css/selectors/invalidation/negated-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/has-unstyled.html`
- `external/wpt/css/selectors/invalidation/option-disabled-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/nth-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/input-in-range-with-disabled.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-has-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/selectorText-dynamic-001.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-child-changes.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child.html`
- `external/wpt/css/selectors/invalidation/has-with-is-child-combinator.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-first-in-sibling-chain.html`
- `external/wpt/css/selectors/invalidation/enabled-disabled.html`
- `external/wpt/css/selectors/invalidation/negated-nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element.html`
- `external/wpt/css/selectors/invalidation/has-css-nesting-shared.html`
- `external/wpt/css/selectors/invalidation/part-pseudo.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree.html`
- `external/wpt/css/selectors/invalidation/has-in-is-non-subject-compound.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-subject-position.html`
- `external/wpt/css/selectors/invalidation/hover-active-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/input-children-changed.html`
- `external/wpt/css/selectors/invalidation/has-with-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/has-in-ancestor-position.html`
- `external/wpt/css/selectors/invalidation/target-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/attribute-or-elemental-selectors-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-in-adjacent-position.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/focus-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/has-pseudoclass-only.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has-display-none.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-xhtml.xhtml`
- `external/wpt/css/selectors/invalidation/has-sibling-insertion-removal.html`
- `external/wpt/css/selectors/invalidation/is.html`
- `external/wpt/css/selectors/invalidation/host-context-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-002-crash.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-slot-reassignment.html`
- `external/wpt/css/selectors/invalidation/input-in-range-disabled-crash.html`
- `external/wpt/css/selectors/invalidation/has-shared-argument-multiple-rules.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-003.html`
- `external/wpt/css/selectors/invalidation/media-loading-pseudo-classes-in-has.sub.html`
- `external/wpt/css/selectors/invalidation/host-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element-subject-child-mutation.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-is.html`
- `external/wpt/css/selectors/invalidation/sibling.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class.html`
- `external/wpt/css/selectors/invalidation/any-link-attribute-removal.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/quirks-mode-stylesheet-dynamic-add-001.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-001.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/where.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child-sibling-remove.html`
- `external/wpt/css/selectors/invalidation/typed-child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-of-namespace-class-invalidation-crash.html`
- `external/wpt/css/selectors/invalidation/negated-first-of-type-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/state-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-not.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-002.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-has.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-checked.html`
- `external/wpt/css/selectors/invalidation/fullscreen-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-custom-state-crash.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/not-002.html`
- `external/wpt/css/selectors/invalidation/any-link-pseudo.html`
- `external/wpt/css/selectors/invalidation/has-complexity.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-002.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-multiple-document-elements.html`
- `external/wpt/css/selectors/invalidation/part-dir.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-document-element.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-003-crash.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-after-removing-non-first-element.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/location-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-non-identifying-compound-insertion.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-for-wiping-an-element.html`
- `external/wpt/css/selectors/invalidation/media-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/has-sibling-propagation.html`
- `external/wpt/css/selectors/invalidation/attribute-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo-and-never-matching.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-complex.html`
- `external/wpt/css/selectors/invalidation/has-in-sibling-position.html`
- `external/wpt/css/selectors/invalidation/user-valid-user-invalid.html`
- `external/wpt/css/selectors/invalidation/attribute.html`
- `external/wpt/css/selectors/invalidation/placeholder-shown.html`
- `external/wpt/css/selectors/has-style-sharing-pseudo-008.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-048.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-046.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-015.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-029.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-049.html`
- `external/wpt/css/selectors/i18n/lang-pseudo-class-empty-attribute.xhtml`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-032.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-004.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-012.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-055.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-007.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-028.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-036.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-014.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-051.html`
- `external/wpt/css/selectors/i18n/lang-pseudo-class-across-shadow-boundaries.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-042.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-008.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-035.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-031.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-054.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-016.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-041.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-006.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-047.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-011.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-044.html`
- `external/wpt/css/selectors/i18n/lang-pseudo-class-disconnected.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-010.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-056.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-026.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-030.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-045.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-052.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-050.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-005.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-021.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-034.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-025.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-009.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-024.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-022.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-002.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-027.html`
- `external/wpt/css/selectors/i18n/css3-selectors-lang-001.html`
- `external/wpt/css/selectors/is-where-pseudo-elements.html`
- `external/wpt/css/selectors/focus-visible-script-focus-017.tentative.html`
- `external/wpt/css/selectors/has-style-sharing-pseudo-006.html`
- `external/wpt/css/selectors/dir-selector-ltr-003.html`
- `external/wpt/css/selectors/text-fill-color-visited-inheritance.html`
- `external/wpt/css/selectors/webkit-pseudo-element.html`
- `external/wpt/css/selectors/focus-within-013.html`
- `external/wpt/css/selectors/focus-visible-007.html`
- `external/wpt/css/selectors/is-where-shadow.html`
- `external/wpt/css/selectors/nth-last-child-of-classname.html`
- `external/wpt/css/selectors/focus-visible-015.html`
- `external/wpt/css/selectors/query/query-where.html`
- `external/wpt/css/selectors/query/query-is.html`
- `external/wpt/css/selectors/nth-last-child-of-style-sharing-2.html`
- `external/wpt/css/selectors/parsing/parse-child.html`
- `external/wpt/css/selectors/parsing/parse-anplusb.html`
- `external/wpt/css/selectors/parsing/parse-attribute.html`
- `external/wpt/css/selectors/parsing/parse-not.html`
- `external/wpt/css/selectors/parsing/parse-focus-visible.html`
- `external/wpt/css/selectors/parsing/parse-state.html`
- `external/wpt/css/selectors/parsing/parse-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-descendant.html`
- `external/wpt/css/selectors/parsing/parse-heading.html`
- `external/wpt/css/selectors/parsing/parse-slotted.html`
- `external/wpt/css/selectors/parsing/parse-is.html`
- `external/wpt/css/selectors/parsing/parse-where.html`
- `external/wpt/css/selectors/parsing/parse-universal.html`
- `external/wpt/css/selectors/parsing/parse-id.html`
- `external/wpt/css/selectors/parsing/parse-part.html`
- `external/wpt/css/selectors/parsing/parse-is-where.html`
- `external/wpt/css/selectors/parsing/parse-class.html`
- `external/wpt/css/selectors/parsing/parse-has-slotted.tentative.html`
- `external/wpt/css/selectors/parsing/parse-has.html`
- `external/wpt/css/selectors/parsing/parse-sibling.html`
- `external/wpt/css/selectors/parsing/invalid-pseudos.html`
- `external/wpt/css/selectors/parsing/parse-has-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-has-forgiving-selector.html`
- `external/wpt/css/selectors/parsing/parse-has-disallow-nesting-has-inside-has.html`
- `external/wpt/css/selectors/focus-visible-025.html`
- `external/wpt/css/selectors/nth-child-of-nesting.html`
- `external/wpt/css/selectors/featureless-007.html`
- `external/wpt/css/selectors/focus-visible-001.html`
- `external/wpt/css/selectors/is-where-not.html`
- `external/wpt/css/selectors/focus-in-focus-event-001.html`
- `external/wpt/css/selectors/has-style-sharing-pseudo-005.html`
- `external/wpt/css/selectors/featureless-002.html`
- `external/wpt/css/selectors/focus-within-009.html`
- `external/wpt/css/selectors/nth-child-of-compound-selector.html`
- `external/wpt/css/selectors/focus-visible-script-focus-009.html`
- `external/wpt/css/selectors/dir-selector-change-001.html`
- `external/wpt/css/selectors/chrome-40257746-crash.html`
- `external/wpt/css/selectors/focus-within-010.html`
- `external/wpt/css/selectors/placeholder-shown.html`
- `external/wpt/css/selectors/sharing-in-svg-use.html`
- `external/wpt/css/selectors/focus-visible-script-focus-005.html`
- `external/wpt/css/selectors/historical-xmlid.xht`
- `external/wpt/css/selectors/modal-pseudo-class.html`
- `external/wpt/css/selectors/selector-structural-pseudo-root.html`
- `external/wpt/css/selectors/not-specificity.html`
- `external/wpt/css/selectors/focus-visible-014.html`
- `external/wpt/css/selectors/toplayer-transition-001.html`
- `external/wpt/css/selectors/nth-last-child-of-nesting.html`
- `external/wpt/css/selectors/featureless-006.html`
- `external/wpt/css/selectors/focus-within-shadow-006.html`
- `external/wpt/css/selectors/nth-child-spurious-brace-crash.html`
- `external/wpt/css/selectors/has-display-none-checked.html`
- `external/wpt/css/selectors/dir-pseudo-on-input-element.html`
- `external/wpt/css/selectors/remove-hovered-element.html`
- `external/wpt/css/selectors/nth-child-of-has.html`
- `external/wpt/css/selectors/focus-visible-005.html`
- `external/wpt/css/selectors/focus-within.html`
- `external/wpt/css/selectors/has-style-sharing-pseudo-004.html`
- `external/wpt/css/selectors/class-prefix-selector-matching-quirks.tentative.html`
- `external/wpt/css/selectors/has-featureless-mixed.html`
- `external/wpt/css/selectors/is-default-ns-001.html`
- `external/wpt/css/selectors/has-basic.html`
- `external/wpt/css/selectors/has-specificity.html`
- `external/wpt/css/selectors/focus-visible-023.html`
- `external/wpt/css/selectors/focus-visible-script-focus-013.html`
- `external/wpt/css/selectors/dir-selector-ltr-001.html`
- `external/wpt/css/selectors/dir-pseudo-on-bdi-element.html`
- `external/wpt/css/selectors/class-prefix-selector-has-invalidation.tentative.html`
- `external/wpt/css/selectors/focus-visible-006.html`
- `external/wpt/css/selectors/active-inside-link.html`
- `external/wpt/css/selectors/focus-visible-008.html`
- `external/wpt/css/selectors/focus-visible-script-focus-001.html`
- `external/wpt/css/selectors/child-indexed-during-parse.html`
- `external/wpt/css/selectors/has-style-sharing-002.html`
- `external/wpt/css/selectors/is-where-error-crash.html`
- `external/wpt/css/selectors/nth-child-and-nth-last-child.html`
- `external/wpt/css/selectors/visited-nested.html`
- `external/wpt/css/selectors/root-siblings.html`
- `external/wpt/css/selectors/dir-pseudo-update-document-element.html`
- `external/wpt/css/selectors/of-type-selectors.xhtml`
- `external/wpt/css/selectors/pseudo-where-crash.html`
- `external/wpt/css/selectors/child-indexed-pseudo-class.html`
- `external/wpt/css/selectors/eof-some-after-selector-crash.html`
- `external/wpt/css/selectors/nth-last-child-of-style-sharing-1.html`
- `external/wpt/css/selectors/visited-in-visited-compound.html`
- `external/wpt/css/selectors/focus-visible-script-focus-016.tentative.html`
- `external/wpt/css/selectors/not-complex.html`
- `external/wpt/css/selectors/nth-child-specificity-1.html`
- `external/wpt/css/selectors/user-valid-user-invalid-multifield-inputs.tentative.html`
- `external/wpt/css/selectors/focus-within-011.html`
- `external/wpt/css/selectors/visited-inheritance.html`
- `external/wpt/css/selectors/focus-visible-027.html`
- `external/wpt/css/selectors/selection-image-002.html`
- `external/wpt/css/selectors/focus-within-006.html`
- `external/wpt/css/selectors/user-invalid.html`
- `external/wpt/css/selectors/hash-collision-cssom.html`
- `external/wpt/css/selectors/nth-of-type-namespace.html`
- `external/wpt/css/selectors/focus-visible-script-focus-019.html`
- `external/wpt/css/selectors/is-where-error-recovery.html`
- `external/wpt/css/selectors/not-default-ns-001.html`
- `external/wpt/css/selectors/is-nested-adjacent-backtracking.html`
- `external/wpt/css/selectors/selectors-empty-001.xml`
- `external/wpt/css/selectors/selectors-case-sensitive-001.html`
- `external/wpt/css/selectors/featureless-005.html`
- `external/wpt/css/selectors/class-prefix-selector-matching.tentative.html`
- `external/wpt/css/selectors/dir-selector-querySelector.html`
- `external/wpt/css/selectors/active-display-none-001.html`
- `external/wpt/css/selectors/nth-child-of-not.html`
- `external/wpt/css/selectors/class-prefix-selector-prefix-boundary-invalidation.tentative.html`
- `external/wpt/css/selectors/focus-within-002.html`
- `external/wpt/css/selectors/valid-invalid-form-fieldset.html`
- `external/wpt/css/selectors/selector-required.html`
- `external/wpt/css/selectors/focus-within-removal.html`
- `external/wpt/css/selectors/nth-child-of-attribute.html`
- `external/wpt/css/selectors/scope-without-scoping.html`
- `external/wpt/css/selectors/visited-part-crash.html`
- `external/wpt/css/selectors/focus-within-004.html`
- `external/wpt/css/selectors/link-sharing-crash.html`
- `external/wpt/css/selectors/has-style-sharing-001.html`
- `external/wpt/css/selectors/selector-required-type-change-002.html`
- `external/wpt/css/selectors/nth-child-of-classname.html`
- `external/wpt/css/selectors/has-style-sharing-007.html`
- `external/wpt/css/selectors/selectors-attr-many.html`
- `external/wpt/css/selectors/nth-last-child-specificity-4.html`
- `external/wpt/css/selectors/class-selector-escape-exclamation.html`
- `external/wpt/css/selectors/focus-visible-004.html`
- `external/wpt/css/selectors/nth-child-of-nth-child.html`
- `external/wpt/css/selectors/has-style-sharing-pseudo-001.html`
- `external/wpt/css/selectors/has-visited.html`
- `external/wpt/css/selectors/attribute-selector-escape.html`
- `external/wpt/css/selectors/focus-within-008.html`
- `external/wpt/css/selectors/has-where-computed.html`
- `external/wpt/css/selectors/focus-visible-012.html`
- `external/wpt/css/selectors/text-emphasis-visited-inheritance.html`
- `external/wpt/css/selectors/hover-002.html`
- `external/wpt/css/selectors/featureless-003.html`
- `external/wpt/css/selectors/focus-visible-024.html`
- `external/wpt/css/selectors/nth-last-child-of-no-space-after-of.html`
- `external/wpt/css/selectors/is-nested.html`
- `external/wpt/css/selectors/dir-selector-auto-direction-change-001.html`
- `external/wpt/css/selectors/heading-prefixed.html`
- `external/wpt/css/selectors/class-prefix-selector-invalidation.tentative.html`
- `external/wpt/css/selectors/hover-toplayer-001.html`
- `external/wpt/css/selectors/caret-color-visited-inheritance.html`
- `external/wpt/css/selectors/selector-read-write-type-change-001.html`
- `external/wpt/css/selectors/focus-visible-028.html`
- `external/wpt/css/selectors/is-where-pseudo-classes.html`
- `external/wpt/css/selectors/featureless-004.html`
- `external/wpt/css/selectors/nth-last-child-specificity-2.html`
- `external/wpt/css/selectors/focus-within-focus-move.html`
- `external/wpt/css/selectors/has-style-sharing-pseudo-003.html`
- `external/wpt/css/selectors/floating-first-letter-05d0.html`
- `external/wpt/css/selectors/selector-placeholder-shown-type-change-002.html`
- `external/wpt/css/selectors/user-action-pseudo-top-layer.html`
- `external/wpt/css/selectors/focus-within-001.html`
- `external/wpt/css/selectors/nth-child-of-complex-selector-many-children.html`
- `external/wpt/css/selectors/focus-visible-026.html`
- `external/wpt/css/selectors/focus-within-shadow-003.html`
- `external/wpt/css/selectors/has-matches-to-uninserted-elements.html`
- `external/wpt/css/selectors/dir-selector-white-space-001.html`
- `external/wpt/css/selectors/dir-style-03b.html`
- `external/wpt/css/selectors/nth-child-of-pseudo.html`
- `external/wpt/css/selectors/focus-within-012.html`
- `external/wpt/css/selectors/nth-child-of-complex-selector-many-children-2.html`
- `external/wpt/css/selectors/focus-visible-016.html`
- `external/wpt/css/selectors/is-where-basic.html`
- `external/wpt/css/selectors/selector-read-write-type-change-002.html`
- `external/wpt/css/selectors/focus-visible-script-focus-014.html`
- `external/wpt/css/selectors/focus-visible-script-focus-011.html`
- `external/wpt/css/selectors/nth-child-of-universal-selector.html`
- `external/wpt/css/selectors/only-child.html`
- `external/wpt/css/selectors/popover-open-with-has-sibling-selector.html`
- `external/wpt/css/selectors/focus-within-toplayer-001.html`
- `external/wpt/css/selectors/missing-right-token.html`
- `external/wpt/css/selectors/focus-visible-017.html`
- `external/wpt/css/selectors/focus-within-005.html`
- `external/wpt/css/selectors/class-prefix-selector-has-matching.tentative.html`
- `external/wpt/css/selectors/focus-visible-script-focus-012.html`
- `external/wpt/css/selectors/first-of-type.html`
- `external/wpt/css/selectors/focus-visible-003.html`
- `external/wpt/css/selectors/dir-style-01b.html`
- `external/wpt/css/selectors/is-default-ns-002.html`
- `external/wpt/css/selectors/nth-child-specificity-4.html`
- `external/wpt/css/selectors/dir-style-04.html`
- `external/wpt/css/selectors/nth-last-child-invalid.html`
- `external/wpt/css/selectors/nth-last-child-specificity-1.html`
- `external/wpt/css/selectors/selector-required-type-change-001.html`
- `external/wpt/css/selectors/pseudo-enabled-disabled.html`
- `external/wpt/css/selectors/is-default-ns-003.html`
- `external/wpt/css/selectors/is-specificity.html`
- `external/wpt/css/selectors/focus-in-focusin-event-001.html`
- `external/wpt/css/selectors/focus-visible-009.html`
- `external/wpt/css/selectors/has-style-sharing-003.html`
- `external/wpt/css/selectors/featureless-001.html`
- `external/wpt/css/selectors/focus-visible-013.html`
- `external/wpt/css/selectors/focus-visible-script-focus-002.tentative.html`
- `external/wpt/css/selectors/forgiving-selector-list-comma-in-block.html`
- `external/wpt/css/selectors/selector-placeholder-shown-type-change-003.html`
- `external/wpt/css/selectors/nth-last-child-of-compound-selector.html`
- `external/wpt/css/selectors/focus-within-shadow-002.html`
- `external/wpt/css/selectors/has-sibling-chrome-crash.html`
- `external/wpt/css/selectors/class-prefix-selector-invalidation-quirks.tentative.html`
- `external/wpt/css/selectors/selectors-attr-many-2.html`
- `external/wpt/css/selectors/has-nth-of-crash.html`
- `external/wpt/css/selectors/floating-first-letter-feff.html`
- `external/wpt/css/selectors/eof-right-after-selector-crash.html`
- `external/wpt/css/selectors/focus-visible-script-focus-007.tentative.html`
- `external/wpt/css/selectors/not-default-ns-003.html`
- `external/wpt/css/selectors/class-selector-change.html`
- `external/wpt/css/selectors/selector-specificity.html`
- `external/wpt/css/selectors/has-relative-argument.html`
- `external/wpt/css/selectors/focus-visible-019.html`
- `external/wpt/css/selectors/has-style-sharing-006.html`
- `external/wpt/css/selectors/xml-class-selector.xml`
- `external/wpt/css/selectors/focus-within-003.html`
- `external/wpt/css/selectors/class-prefix-selector-pseudo-class-invalidation.tentative.html`
- `external/wpt/css/selectors/has-style-sharing-005.html`
- `external/wpt/css/selectors/has-focus-display-change.html`
- `external/wpt/css/selectors/selectors-attr-white-space-001.html`
- `external/wpt/css/selectors/child-indexed-no-parent.html`
- `external/wpt/css/selectors/focus-visible-script-focus-015.html`
- `external/wpt/css/selectors/dir-style-01a.html`
- `external/wpt/css/selectors/selectors-namespace-001.xml`
- `external/wpt/css/selectors/first-letter-flag-001.html`
- `external/wpt/css/selectors/has-style-sharing-pseudo-007.html`
- `external/wpt/css/selectors/spurious-brace-crash.html`
- `external/wpt/css/selectors/nth-child-specificity-3.html`
- `external/wpt/css/selectors/user-invalid-form-submission-invalidation.html`
- `external/wpt/css/selectors/hash-collision.html`
- `external/wpt/css/selectors/dir-selector-auto.html`
- `external/wpt/css/selectors/focus-visible-script-focus-004.html`
- `external/wpt/css/selectors/not-links.html`
- `external/wpt/css/selectors/has-style-sharing-pseudo-002.html`
- `external/wpt/css/selectors/focus-visible-022.tentative.html`
- `external/wpt/css/selectors/heading.html`
- `external/wpt/css/selectors/focus-within-shadow-001.html`
- `external/wpt/css/selectors/valid-invalid-pseudo.html`
- `external/wpt/css/selectors/selector-placeholder-shown-type-change-001.html`
- `external/wpt/css/selectors/nth-child-large-anplusb-clamp.html`
- `external/wpt/css/selectors/x-pseudo-element.html`
- `external/wpt/css/selectors/focus-visible-script-focus-010.html`
- `external/wpt/css/selectors/backdrop-input-crash.html`
- `external/wpt/css/selectors/nth-child-of-complex-selector.html`
- `external/wpt/css/selectors/dir-selector-ltr-002.html`
- `external/wpt/css/selectors/focus-within-shadow-004.html`
- `external/wpt/css/selectors/text-stroke-color-visited-inheritance.html`
- `external/wpt/css/selectors/last-of-type.html`
- `external/wpt/css/selectors/focus-visible-script-focus-008.html`
- `external/wpt/css/selectors/dir-style-02b.html`
- `external/wpt/css/selectors/scope-selector.html`
- `external/wpt/css/selectors/first-line-bidi-002.html`
- `external/wpt/css/selectors/only-of-type.html`
- `external/wpt/css/selectors/xml-class-selector-combinators.xml`
- `external/wpt/css/selectors/focus-visible-script-focus-008-b.html`
- `external/wpt/css/selectors/not-default-ns-002.html`
- `external/wpt/css/selectors/dir-pseudo-in-has.html`
- `external/wpt/css/selectors/nth-child-of-classname-002.html`
- `external/wpt/css/selectors/nth-of-selector-before.html`
- `external/wpt/css/selectors/nth-last-child-specificity-3.html`
- `external/wpt/css/selectors/quirks-mode-import.html`
- `external/wpt/css/selectors/dir-style-02a.html`
- `external/wpt/css/selectors/nth-last-child-of-complex-selector.html`
- `external/wpt/css/selectors/last-child.html`
- `external/wpt/css/selectors/has-shadow-tree-boundary.html`
- `external/wpt/css/selectors/class-prefix-selector-shadow-dom-invalidation.tentative.html`
- `external/wpt/css/selectors/nth-child-of-whole-subtree-invalidation-crash.html`
- `external/wpt/css/selectors/has-style-sharing-004.html`
- `external/wpt/css/selectors/focus-visible-script-focus-006.tentative.html`
- `external/wpt/css/selectors/nth-last-child-of-tagname.html`
- `external/wpt/css/selectors/focus-visible-021.html`
- `external/wpt/css/selectors/dir-selector-change-003.html`
- `external/wpt/css/selectors/nth-child-large-negative-b-no-overflow.html`
- `external/wpt/css/selectors/is-specificity-shadow.html`
- `external/wpt/css/selectors/nth-last-of-type-namespace.html`
- `external/wpt/css/selectors/dir-selector-change-004.html`
- `external/wpt/css/selectors/dir-selector-rtl-001.html`
- `external/wpt/css/selectors/open-pseudo.html`
- `external/wpt/css/selectors/first-line-bidi-001.html`
- `external/wpt/css/selectors/selector-placeholder-shown-emptify-placeholder.html`
- `external/wpt/css/selectors/focus-display-none-001.html`
- `external/wpt/css/selectors/dir-selector-change-002.html`
- `external/wpt/css/selectors/is-where-visited.html`
- `external/wpt/css/selectors/nth-child-of-tagname.html`
- `external/wpt/css/selectors/focus-visible-018.html`
- `external/wpt/css/selectors/nth-child-of-no-space-after-of.html`
- `external/wpt/css/selectors/user-valid.html`
- `external/wpt/css/selectors/selector-after-font-family.html`
- `external/wpt/css/selectors/active-shadow-host.html`
- `external/wpt/css/selectors/focus-visible-script-focus-018.html`
- `external/wpt/css/selectors/nth-child-specificity-2.html`
- `external/wpt/css/selectors/class-prefix-selector-queryselector.tentative.html`
- `external/wpt/css/selectors/nth-of-invalid.html`
- `external/wpt/css/selectors/hover-boundary-events.html`
- `external/wpt/css/selectors/focus-visible-011.html`
- `external/wpt/css/selectors/focus-visible-020.html`
- `external/wpt/css/selectors/dir-style-03a.html`
- `external/wpt/css/selectors/focus-visible-script-focus-020.html`
- `external/wpt/css/selectors/focus-visible-010.html`
- `external/wpt/css/selectors/active-toplayer-001.html`
- `external/wpt/css/selectors/focus-within-007.html`
- `external/wpt/css/selectors/focus-within-display-none-001.html`
- `external/wpt/css/selectors/has-argument-with-explicit-scope.html`
- `fast/forms/select/listbox-drag-in-non-multiple.html`
- `fast/forms/select/menulist-emptify-option.html`
- `fast/forms/select/listbox-width-change.html`
- `fast/forms/select/select-overflow-scroll-inherited.html`
- `fast/forms/select/listbox-typeahead-greek.html`
- `fast/forms/select/options-indexed-properties.html`
- `fast/forms/select/select-multiple-keyoperation.html`
- `fast/forms/select/menulist-type-ahead-find.html`
- `fast/forms/select/select-size-invalid.html`
- `fast/forms/select/selectlist-minsize.html`
- `fast/forms/select/menulist-update-text-popup.html`
- `fast/forms/select/select-set-length.html`
- `fast/forms/select/listbox-disabled-no-autoscroll.html`
- `fast/forms/select/remove-option.html`
- `fast/forms/select/select-appearance-content-model-issues-usecounter.html`
- `fast/forms/select/select-replace-option.html`
- `fast/forms/select/remove-element-from-within-focus-handler-crash.html`
- `fast/forms/select/setting-to-invalid-value.html`
- `fast/forms/select/select-accesskey-change-event.html`
- `fast/forms/select/optgroup-rendering.html`
- `fast/forms/select/listbox-click-on-scrollbar.html`
- `fast/forms/select/select-multiple-elements-with-mouse-drag-with-options-less-than-size.html`
- `fast/forms/select/menulist-remove-option-onchange.html`
- `fast/forms/select/menulist-popup-outside-viewport.html`
- `fast/forms/select/option-selecting.html`
- `fast/forms/select/select-appearance-multiple.html`
- `fast/forms/select/select-appearance-none-usecounter.html`
- `fast/forms/select/select-text-transform.html`
- `fast/forms/select/select-assign-null.html`
- `fast/forms/select/select-user-valid.html`
- `fast/forms/select/select-listbox-focus-displaynone.html`
- `fast/forms/select/select-add.html`
- `fast/forms/select/select-popover-usecounter.html`
- `fast/forms/select/optgroup-clicking.html`
- `fast/forms/select/selected-index-assert.html`
- `fast/forms/select/select-overflow-scroll.html`
- `fast/forms/select/select-empty-optgroup-crash.html`
- `fast/forms/select/select-remove-option.html`
- `fast/forms/select/customizable-select/new-structure-in-appearance-auto.html`
- `fast/forms/select/customizable-select/input-in-select-usecounter.html`
- `fast/forms/select/customizable-select/nested-select-console-message.html`
- `fast/forms/select/customizable-select/allowed-select-descendants-console-message.html`
- `fast/forms/select/customizable-select/appearance-base-select-usecounter.html`
- `fast/forms/select/select-popup-pagekeys.html`
- `fast/forms/select/select-value-null.html`
- `fast/forms/select/select-state-restore.html`
- `fast/forms/select/select-set-length-optgroup.html`
- `fast/forms/select/listbox-group-indent.html`
- `fast/forms/select/listbox-typeahead-cyrillic.html`
- `fast/forms/select/select-script-onchange.html`
- `fast/forms/select/listbox-clip.html`
- `fast/forms/select/HTMLOptionElement_label02.html`
- `fast/forms/select/select-change-type-on-focus.html`
- `fast/forms/select/select-change-listbox-to-popup-roundtrip.html`
- `fast/forms/select/select-double-onchange.html`
- `fast/forms/select/listbox-appearance-separator.html`
- `fast/forms/select/option-value-and-label.html`
- `fast/forms/select/select-align.html`
- `fast/forms/select/select-percent-width.html`
- `fast/forms/select/select-index-setter.html`
- `fast/forms/select/select-max-length.html`
- `fast/forms/select/option-relayout-modified-text.html`
- `fast/forms/select/multiple-selected-options-innerHTML.html`
- `fast/forms/select/listbox-intrinsic-min-width-applies-with-fixed-width.html`
- `fast/forms/select/menulist-no-renderer-for-unexpected-children.html`
- `fast/forms/select/select-change-layout-object-crash.html`
- `fast/forms/select/listbox-overlay-scrollbar.html`
- `fast/forms/select/option-label-trim-html-spaces.html`
- `fast/forms/select/multiselect-in-listbox-keyboard-focusring.html`
- `fast/forms/select/select-set-inner.html`
- `fast/forms/select/select-selectedIndex-multiple.html`
- `fast/forms/select/select-appearance.html`
- `fast/forms/select/select-clientheight-with-multiple-attr.html`
- `fast/forms/select/menulist-popup-crash.html`
- `fast/forms/select/option-change-single-selected.html`
- `fast/forms/select/select-clientheight-large-size.html`
- `fast/forms/select/collection-setter-getter.html`
- `fast/forms/select/option-mouseevents.html`
- `fast/forms/select/select-empty-list.html`
- `fast/forms/select/menulist-oninput-fired.html`
- `fast/forms/select/select-typeahead-crash.html`
- `fast/forms/select/HTMLOptionElement_selected3.html`
- `fast/forms/select/optgroup-disabled.html`
- `fast/forms/select/menulist-focusable-items.html`
- `fast/forms/select/exceptions.html`
- `fast/forms/select/option-script.html`
- `fast/forms/select/select-with-display-none-options.html`
- `fast/forms/select/select-selectedIndex.html`
- `fast/forms/select/select-typeahead-with-spacekey.html`
- `fast/forms/select/listbox-line-height.html`
- `fast/forms/select/menulist-contenteditable.html`
- `fast/forms/select/option-defaultselected.html`
- `fast/forms/select/select-width-font-change.html`
- `fast/forms/select/select-change-listbox-to-popup.html`
- `fast/forms/select/select-selection-reset-by-option-text.html`
- `fast/forms/select/menulist-no-renderer-onmousedown.html`
- `fast/forms/select/select-selectedIndex-noAnchorIndex-crash.html`
- `fast/forms/select/select-selectedIndex-bug-12942.html`
- `fast/forms/select/select-out-of-bounds-index.html`
- `fast/forms/select/menulist-separator-painting.html`
- `fast/forms/select/listbox-selection-2.html`
- `fast/forms/select/select-autofill-popover-preview.html`
- `fast/forms/select/select-reset-multiple-selections-4-single-selection.html`
- `fast/forms/select/options-collection-detached.html`
- `fast/forms/select/select-change-popup-to-listbox-roundtrip.html`
- `fast/forms/select/option-in-optgroup-removal.html`
- `fast/forms/select/menulist-baseline-with-emoji.html`
- `fast/forms/select/listbox-typeahead-empty.html`
- `fast/forms/select/select-multiple-elements-with-mouse-drag.html`
- `fast/forms/select/listbox-height-with-before.html`
- `fast/forms/select/listbox-hit-test-zoomed.html`
- `fast/forms/select/length-not-overridden.html`
- `fast/forms/select/menulist-field-sizing-autofill.html`
- `fast/forms/select/listbox-select-all.html`
- `fast/forms/select/menulist-width-change.html`
- `fast/forms/select/listbox-scroll-after-options-removed.html`
- `fast/forms/select/option-strip-unicode-spaces.html`
- `fast/forms/select/select-change-type-on-mousedown-focus.html`
- `fast/forms/select/options-collection-set-string-length.html`
- `fast/forms/select/multiselect-in-listbox-via-keyboard.html`
- `fast/forms/select/styling-option-checked.html`
- `fast/forms/select/004.html`
- `fast/forms/select/select-ask-for-reset.html`
- `fast/forms/select/select-selected.html`
- `fast/forms/select/option-display-none-computed-style.html`
- `fast/forms/select/select-cache-desynchronization.html`
- `fast/forms/select/add-selected-option.html`
- `fast/forms/select/listbox-select-reset.html`
- `fast/forms/select/select-background-none.html`
- `fast/forms/select/select-dirty-parent-pref-widths.html`
- `fast/forms/select/select-validation-assertion.html`
- `fast/forms/select/menulist-selection-reset.html`
- `fast/forms/select/select-live-pseudo-selectors.html`
- `fast/forms/select/appearance-menulist-crash.html`
- `fast/forms/select/select-popup-close-no-crash.html`
- `fast/forms/select/selected-index-value.html`
- `fast/forms/select/menulist-narrow-width.html`
- `fast/forms/select/menulist-dynamic-style-change.html`
- `fast/forms/select/listbox-in-multi-column.html`
- `fast/forms/select/menulist-type-ahead-find-original-item.html`
- `fast/forms/select/select-size.html`
- `fast/forms/select/select-remove-option-single.html`
- `fast/forms/select/select-listbox-multiple-no-focusring.html`
- `fast/forms/select/select-change-popup-to-listbox-in-event-handler.html`
- `fast/forms/select/select-generated-content.html`
- `fast/forms/select/listbox-nooverlay-scrollbar.html`
- `fast/forms/select/select-disabled.html`
- `fast/forms/select/select-empty-option-height.html`
- `fast/forms/select/selected-false.html`
- `fast/forms/select/selected-index-preserved-when-option-text-changes.html`
- `fast/forms/select/listbox-selection.html`
- `fast/forms/select/listbox-oninput-fired.html`
- `fast/forms/select/select-list-box-with-height.html`
- `fast/forms/select/menulist-submit-without-selection.html`
- `fast/forms/select/listbox-clear-restore.html`
- `fast/forms/select/003.html`
- `fast/forms/select/menulist-disabled-option.html`
- `fast/forms/select/listbox-deselect-scroll.html`
- `fast/forms/select/listbox-with-display-none-option.html`
- `fast/forms/select/hidden-listbox.html`
- `fast/forms/select/listbox-drag-in-from-outside.html`
- `fast/forms/select/option-value-trim-html-spaces.html`
- `fast/forms/select/popup-closes-on-blur.html`
- `fast/forms/select/listbox-typeahead-scroll.html`
- `fast/forms/select/select-initial-position.html`
- `fast/forms/select/menulist-change-event-with-reset-blur.html`
- `fast/forms/select/ignore-keydown-with-modifiers.html`
- `fast/forms/select/select-type-ahead-non-latin.html`
- `fast/forms/select/HTMLOptionElement_label04.html`
- `fast/forms/select/listbox-disabled-scroll-no-onchange.html`
- `fast/forms/select/select-element-item-argument.html`
- `fast/forms/select/select-show-picker.html`
- `fast/forms/select/menulist-popup-item-style.html`
- `fast/forms/select/menulist-restrict-line-height.html`
- `fast/forms/select/option-constructor-selected.html`
- `fast/forms/select/select-change-popup-to-listbox.html`
- `fast/forms/select/select-open-pseudo.html`
- `fast/forms/select/select-autofill-scroll-oracle.html`
- `fast/forms/select/select-selectedOptions.html`
- `fast/forms/select/menulist-disabled-selected-option.html`
- `fast/forms/select/popup-with-display-none-optgroup.html`
- `fast/forms/select/select-empty-optgroup.html`
- `fast/forms/select/option-innertext.html`
- `fast/forms/select/click-size-zero-no-crash.html`
- `fast/forms/select/option-dirtiness.html`
- `fast/forms/select/set-option-index-text.html`
- `fast/forms/select/HTMLOptionElement_selected2.html`
- `fast/forms/select/menulist-popup-mutation-crash.html`
- `fast/forms/select/listbox-scroll-to-selection.html`
- `fast/forms/select/select-list-box-mouse-focus.html`
- `fast/forms/select/menulist-appearance-basic.html`
- `fast/forms/select/options-default-white-space.html`
- `fast/forms/select/listbox-onchange.html`
- `fast/forms/select/change-multiple-preserve-selection.html`
- `fast/forms/select/listbox-focusable-items.html`
- `fast/forms/select/select-type-ahead-list-box-no-selection.html`
- `fast/forms/select/select-add-assertion.html`
- `fast/forms/select/menulist-no-overflow.html`
- `fast/forms/select/option-prototype.html`
- `fast/forms/select/select-no-name.html`
- `fast/forms/select/menulist-style-color.html`
- `fast/forms/select/listbox-appearance-basic.html`
- `fast/forms/select/select-overflow-baseline.html`
- `fast/forms/select/select-option-accesskey-crash.html`
- `fast/forms/select/option-value-and-label-changed-by-js.html`
- `fast/forms/select/intrinsic-min-width-applies-with-fixed-width.html`
- `fast/forms/select/listbox-tap-input-change-event.html`
- `fast/forms/select/select-baseline.html`
- `fast/forms/select/select-accesskey.html`
- `fast/forms/select/select-namedItem.html`
- `fast/forms/select/select-reset.html`
- `fast/forms/select/HTMLOptionElement_selected.html`
- `fast/forms/select/menulist-onchange-fired-with-key-up-down.html`
- `fast/forms/select/multiselect-in-listbox-mouse-release-outside.html`

</details>

### Security review: Not passed

No security review recorded

Ran 2026-12-26 03:00 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Pending**

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/filterable-select`.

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

- Independent review, four passes: ok on the final pass (db3740b5a93b4).
- With SelectFilterElement off, ordinary selects pay only flag checks.
- With it on, the new UA rules key on an internal pseudo-class that matches only selects with a selectfilter, so the FilterableSelect and CustomizableCombobox prototypes are unchanged.
- Fixed after earlier passes:
  - rules that leaked into those prototypes.
  - :filtered invalidation for nested and inserted options.
  - the highlighted option cleared on removal.
  - no value change during node removal.
  - no reachable CHECK in slot assignment during a rebuild.
  - ::no-matches element-backed.
  - the selectfilter lookup cached.
  - one accessible searchbox.
  - the per-frame check no longer dirties style when nothing changed.
  - the weak filter set copied into a pre-sized vector.
- Known divergence: beforefilter from a matchtype or minlength change runs before the attribute change is announced to mutation bookkeeping.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
