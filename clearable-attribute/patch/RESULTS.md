# The `clearable` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

207/211 proposal tests; web_tests: 13 tests ran as expected, 7 didn't: New failures: wpt_internal/clearable-attribute/reftests/clear-icon.html, wpt_internal/clearable-attribute/reftests/clear-icon-color.html, wpt_internal/clearable-attribute/edge-cases.html, wpt_internal/clearable-attribute/events.html, wpt_internal/clearable-attribute/styling.html, wpt_internal/clearable-attribute/keyboard.html, wpt_internal/clearable-attribute/types.html

Ran 2026-12-25 05:21 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

43 tests: 27 passed, 5 skipped, 11 failed.

#### Didn't pass or didn't run

- `clearable-attribute/tests/styling.html`: **failed** (7/8 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the inline size of ::clear-icon is the inline size of the slot
  assert_equals: the slot should be as wide as the inline size of ::clear-icon, and the text laid out before it (#rendering-and-styling, #target-size) expected 120 but got 960</pre>

  </details>
- `clearable-attribute/tests/types.html`: **failed** (22/31 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  type=checkbox: no clear button, until the type changes to text
  assert_equals: once the type is text, the attribute applies: a click on the clear button should empty the control (#clearing) expected &quot;&quot; but got &quot;Lisbon&quot;
  FAIL  type=radio: no clear button, until the type changes to text
  assert_equals: once the type is text, the attribute applies: a click on the clear button should empty the control (#clearing) expected &quot;&quot; but got &quot;Lisbon&quot;
  FAIL  type=range: no clear button, until the type changes to text
  assert_equals: once the type is text, the attribute applies: a click on the clear button should empty the control (#clearing) expected &quot;&quot; but got &quot;Lisbon&quot;
  FAIL  type=color: no clear button, until the type changes to text
  assert_equals: once the type is text, the attribute applies: a click on the clear button should empty the control (#clearing) expected &quot;&quot; but got &quot;Lisbon&quot;
  FAIL  type=button: no clear button, until the type changes to text
  assert_equals: once the type is text, the attribute applies: a click on the clear button should empty the control (#clearing) expected &quot;&quot; but got &quot;Lisbon&quot;
  FAIL  type=submit: no clear button, until the type changes to text
  assert_equals: once the type is text, the attribute applies: a click on the clear button should empty the control (#clearing) expected &quot;&quot; but got &quot;Lisbon&quot;
  FAIL  type=reset: no clear button, until the type changes to text
  assert_equals: once the type is text, the attribute applies: a click on the clear button should empty the control (#clearing) expected &quot;&quot; but got &quot;Lisbon&quot;
  FAIL  type=image: no clear button, until the type changes to text
  assert_equals: once the type is text, the attribute applies: a click on the clear button should empty the control (#clearing) expected &quot;&quot; but got &quot;Lisbon&quot;
  FAIL  type=hidden: no clear button, until the type changes to text
  assert_equals: once the type is text, the attribute applies: a click on the clear button should empty the control (#clearing) expected &quot;&quot; but got &quot;Lisbon&quot;</pre>

  </details>
- `clearable-attribute/tests/reftests/clear-icon-color.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like clear-icon-color-ref.html
  The screenshots differ in 144 places.</pre>

  </details>
- `clearable-attribute/tests/reftests/clear-icon.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like clear-icon-ref.html
  The screenshots differ in 108 places.</pre>

  </details>
- `wpt_internal/clearable-attribute/reftests/clear-icon.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000019C02105C48 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/clearable-attribute/reftests/clear-icon-color.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000019C02103CA8 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/clearable-attribute/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] nesting: a control in a shadow tree
    promise_test: Unhandled rejection with value: object &quot;Error: element in different document or iframe&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/clearable-attribute/events.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] in a shadow tree, beforeinput and input reach the host, and change does not
    promise_test: Unhandled rejection with value: object &quot;Error: element in different document or iframe&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/clearable-attribute/styling.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the inline size of ::clear-icon is the inline size of the slot
    assert_equals: the slot should be as wide as the inline size of ::clear-icon, and the text laid out before it (#rendering-and-styling, #target-size) expected 120 but got 960
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/clearable-attribute/keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [PRECONDITION_FAILED] a text control: clearing is one step in the undo history (should)
    one undo should bring the whole value back (a &quot;should&quot;, #clearing); the value is &quot;z&quot;
  [PRECONDITION_FAILED] a textarea: clearing is one step in the undo history (should)
    one undo should bring the whole value back (a &quot;should&quot;, #clearing); the value is &quot;z&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/clearable-attribute/types.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] type=checkbox: no clear button, until the type changes to text
    assert_equals: once the type is text, the attribute applies: a click on the clear button should empty the control (#clearing) expected &quot;&quot; but got &quot;Lisbon&quot;
  [FAIL] type=radio: no clear button, until the type changes to text
    assert_equals: once the type is text, the attribute applies: a click on the clear button should empty the control (#clearing) expected &quot;&quot; but got &quot;Lisbon&quot;
  [FAIL] type=range: no clear button, until the type changes to text
    assert_equals: once the type is text, the attribute applies: a click on the clear button should empty the control (#clearing) expected &quot;&quot; but got &quot;Lisbon&quot;
  [FAIL] type=color: no clear button, until the type changes to text
    assert_equals: once the type is text, the attribute applies: a click on the clear button should empty the control (#clearing) expected &quot;&quot; but got &quot;Lisbon&quot;
  [FAIL] type=button: no clear button, until the type changes to text
    assert_equals: once the type is text, the attribute applies: a click on the clear button should empty the control (#clearing) expected &quot;&quot; but got &quot;Lisbon&quot;
  [FAIL] type=submit: no clear button, until the type changes to text
    assert_equals: once the type is text, the attribute applies: a click on the clear button should empty the control (#clearing) expected &quot;&quot; but got &quot;Lisbon&quot;
  [FAIL] type=reset: no clear button, until the type changes to text
    assert_equals: once the type is text, the attribute applies: a click on the clear button should empty the control (#clearing) expected &quot;&quot; but got &quot;Lisbon&quot;</pre>

  </details>
- `clearable-attribute/tests/keyboard.html`: **skipped**. Couldn't run in Chrome here: every subtest's precondition failed.
  <details><summary>Log excerpt</summary>

  <pre>PRECONDITION_FAILED  a text control: clearing is one step in the undo history (should)
  one undo should bring the whole value back (a &quot;should&quot;, #clearing); the value is &quot;&quot;
  PRECONDITION_FAILED  a textarea: clearing is one step in the undo history (should)
  one undo should bring the whole value back (a &quot;should&quot;, #clearing); the value is &quot;&quot;</pre>

  </details>
- `wpt_internal/clearable-attribute/manual/interaction-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/clearable-attribute/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/clearable-attribute/manual/add-files-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/clearable-attribute/manual/rendering-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>27 passed</summary>

- `clearable-attribute/tests/accessibility.html` (4/4 subtests)
- `clearable-attribute/tests/clear.html` (20/20 subtests)
- `clearable-attribute/tests/events.html` (32/32 subtests)
- `clearable-attribute/tests/examples.html` (6/6 subtests)
- `clearable-attribute/tests/file-list.html` (12/12 subtests)
- `clearable-attribute/tests/file.html` (10/10 subtests)
- `clearable-attribute/tests/files.html` (16/16 subtests)
- `clearable-attribute/tests/idl.html` (13/13 subtests)
- `clearable-attribute/tests/pointer.html` (14/14 subtests)
- `clearable-attribute/tests/select.html` (24/24 subtests)
- `clearable-attribute/tests/slot.html` (8/8 subtests)
- `clearable-attribute/tests/textarea.html` (9/9 subtests)
- `clearable-attribute/tests/reftests/clear-icon-select.html` (1/1 subtests)
- `clearable-attribute/tests/reftests/slot.html` (1/1 subtests)
- `wpt_internal/clearable-attribute/file.html`
- `wpt_internal/clearable-attribute/reftests/clear-icon-select.html`
- `wpt_internal/clearable-attribute/reftests/slot.html`
- `wpt_internal/clearable-attribute/slot.html`
- `wpt_internal/clearable-attribute/examples.html`
- `wpt_internal/clearable-attribute/accessibility.html`
- `wpt_internal/clearable-attribute/files.html`
- `wpt_internal/clearable-attribute/textarea.html`
- `wpt_internal/clearable-attribute/idl.html`
- `wpt_internal/clearable-attribute/select.html`
- `wpt_internal/clearable-attribute/file-list.html`
- `wpt_internal/clearable-attribute/clear.html`
- `wpt_internal/clearable-attribute/pointer.html`

</details>

### Memory safety: Not passed

522 tests ran as expected, 36 didn't: 29 of them also fail without the feature. New failures: wpt_internal/clearable-attribute/events.html, wpt_internal/clearable-attribute/reftests/clear-icon.html, wpt_internal/clearable-attribute/reftests/clear-icon-color.html, wpt_internal/clearable-attribute/keyboard.html, wpt_internal/clearable-attribute/edge-cases.html, wpt_internal/clearable-attribute/styling.html, wpt_internal/clearable-attribute/types.html

Ran 2026-12-25 05:21 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

568 tests: 502 passed, 10 skipped, 20 expected failures, 29 known failures, 7 failed.

#### Didn't pass or didn't run

- `wpt_internal/clearable-attribute/reftests/clear-icon.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02104020 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/clearable-attribute/keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [PRECONDITION_FAILED] a text control: clearing is one step in the undo history (should)
    one undo should bring the whole value back (a &quot;should&quot;, #clearing); the value is &quot;z&quot;
  [PRECONDITION_FAILED] a textarea: clearing is one step in the undo history (should)
    one undo should bring the whole value back (a &quot;should&quot;, #clearing); the value is &quot;z&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/clearable-attribute/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] nesting: a control in a shadow tree
    promise_test: Unhandled rejection with value: object &quot;Error: element in different document or iframe&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/clearable-attribute/styling.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the inline size of ::clear-icon is the inline size of the slot
    assert_equals: the slot should be as wide as the inline size of ::clear-icon, and the text laid out before it (#rendering-and-styling, #target-size) expected 120 but got 960
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/clearable-attribute/types.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] type=checkbox: no clear button, until the type changes to text
    assert_equals: once the type is text, the attribute applies: a click on the clear button should empty the control (#clearing) expected &quot;&quot; but got &quot;Lisbon&quot;
  [FAIL] type=radio: no clear button, until the type changes to text
    assert_equals: once the type is text, the attribute applies: a click on the clear button should empty the control (#clearing) expected &quot;&quot; but got &quot;Lisbon&quot;
  [FAIL] type=range: no clear button, until the type changes to text
    assert_equals: once the type is text, the attribute applies: a click on the clear button should empty the control (#clearing) expected &quot;&quot; but got &quot;Lisbon&quot;
  [FAIL] type=color: no clear button, until the type changes to text
    assert_equals: once the type is text, the attribute applies: a click on the clear button should empty the control (#clearing) expected &quot;&quot; but got &quot;Lisbon&quot;
  [FAIL] type=button: no clear button, until the type changes to text
    assert_equals: once the type is text, the attribute applies: a click on the clear button should empty the control (#clearing) expected &quot;&quot; but got &quot;Lisbon&quot;
  [FAIL] type=submit: no clear button, until the type changes to text
    assert_equals: once the type is text, the attribute applies: a click on the clear button should empty the control (#clearing) expected &quot;&quot; but got &quot;Lisbon&quot;
  [FAIL] type=reset: no clear button, until the type changes to text
    assert_equals: once the type is text, the attribute applies: a click on the clear button should empty the control (#clearing) expected &quot;&quot; but got &quot;Lisbon&quot;</pre>

  </details>
- `wpt_internal/clearable-attribute/reftests/clear-icon-color.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210BF30 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/clearable-attribute/events.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] in a shadow tree, beforeinput and input reach the host, and change does not
    promise_test: Unhandled rejection with value: object &quot;Error: element in different document or iframe&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `fast/forms/select/menulist-clip.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC024437B8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-text-autospace.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC021079B0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-display-none-style-resolve.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC02111598 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/basic-selects.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02448DE8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/menulist-deselect-update.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02449A28 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/file/file-appearance-basic.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402111050 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/disabled-select-change-index.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402112580 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/menulist-option-wrap.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC021040F0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/option-text-clip.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC02107DD0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-block-background.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC021104B0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-disabled-appearance.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02443C78 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-visual-hebrew.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC02103968 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-item-background-clip.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC02108E28 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/option-index.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC0210E0C0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/listbox-bidi-align.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC0244F7E0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/menulist-appearance-none.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC021037B8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-writing-direction-natural.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02110B38 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-change-listbox-size.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC0210BD58 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-style.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC0210D5E0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/option-strip-whitespace.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC024B0010 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-autofilled.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC024A3A70 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/menulist-popup-type-ahead-style-change.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC02113038 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-multiple-rtl.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC02109330 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/listbox-scrollbar-incremental-load.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC02110B18 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/click-user-gesture.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Fails on this PC without any patch (checked 2026-12-16: pointer and drag input tests on the-input-element, failing in builds with and without matchvalue.)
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
- `external/wpt/input-events/input-events-cut-paste.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Event order and data on textarea.
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] Event order and dataTransfer on contenteditable.
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] preventDefault() should prevent DOM modification but allow clipboard updates.
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Actions other than deletion should have current selection as target ranges.
    assert_array_equals: Expected: test2-5-test2-5,test2a-0-test2a-6,b-0-b-1; Actual: test2-0-test2-0,atest2-0-atest2-6,b-0-b-1. expected property 0 to be &quot;test2-5-test2-5&quot; but got &quot;test2-0-test2-0&quot; (expected array [&quot;test2-5-test2-5&quot;, &quot;test2a-0-test2a-6&quot;, &quot;b-0-b-1&quot;] got [&quot;test2-0-test2-0&quot;, &quot;atest2-0-atest2-6&quot;, &quot;b-0-b-1&quot;])
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur-with-click.html`: **known failure** (FAIL FAIL FAIL FAIL). Fails on this PC without any patch (checked 2026-12-16: pointer and drag input tests on the-input-element, failing in builds with and without matchvalue.)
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
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-02.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC0232BE38 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/menulist-appearance-rtl.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02448618 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Delete,ul`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: TIMEOUT CRASH FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-during-and-after-dispatch.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check consistency of getTargetRanges() result between during propagation and after propagation
    assert_equals: getTargetRanges() of beforeinput event should keep returning the same array of ranges even after its propagation expected &quot;[{(#text \\&quot;ac\\&quot;, 1) - (#text \\&quot;ac\\&quot;, 2)},]&quot; but got &quot;[]&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-forwarddelete.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 92 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] Delete at &quot;&lt;p&gt;a[]&lt;span&gt;b&lt;/span&gt;c&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;a\\&quot;, 1) - (&lt;p&gt;, 2)&quot; but got &quot;(#text \\&quot;b\\&quot;, 0) - (#text \\&quot;b\\&quot;, 1)&quot;
  [FAIL] Delete at &quot;&lt;p&gt;a&lt;span&gt;[]b&lt;/span&gt;c&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(&lt;p&gt;, 1) - (&lt;p&gt;, 2)&quot; but got &quot;(#text \\&quot;b\\&quot;, 0) - (#text \\&quot;b\\&quot;, 1)&quot;
  [FAIL] Delete at &quot;&lt;p&gt;ab[]c &lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;ab\\&quot;, 2) - (#text \\&quot;ab\\&quot;, 4)&quot; but got &quot;(#text \\&quot;ab\\&quot;, 2) - (#text \\&quot;ab\\&quot;, 3)&quot;
  [FAIL] Delete at &quot;&lt;p&gt;abc[]&lt;/p&gt;&lt;p&gt;def&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 3) - (&lt;p&gt;, 0)&quot;
  [FAIL] Delete at &quot;&lt;p&gt;abc[]   &lt;/p&gt;&lt;p&gt;   def&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  [FAIL] Delete at &quot;&lt;p&gt;abc []  &lt;/p&gt;&lt;p&gt;   def&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  [FAIL] Delete at &quot;&lt;p&gt;abc  [] &lt;/p&gt;&lt;p&gt;   def&lt;/p&gt;&quot;</pre>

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
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-elements.tentative.html?Backspace`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-non-collapsed-selection.tentative.html?TypingA`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-non-collapsed-selection.tentative.html?Delete`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Backspace,ol`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: TIMEOUT CRASH FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-backspace.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 91 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] Backspace at &quot;&lt;p&gt;a&lt;span&gt;b&lt;/span&gt;[]c&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(&lt;p&gt;, 1) - (#text \\&quot;c\\&quot;, 0)&quot; but got &quot;(#text \\&quot;b\\&quot;, 0) - (#text \\&quot;b\\&quot;, 1)&quot;
  [FAIL] Backspace at &quot;&lt;p&gt;a&lt;span&gt;b[]&lt;/span&gt;c&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(&lt;p&gt;, 1) - (&lt;p&gt;, 2)&quot; but got &quot;(#text \\&quot;b\\&quot;, 0) - (#text \\&quot;b\\&quot;, 1)&quot;
  [FAIL] Backspace at &quot;&lt;p&gt; a[]bc&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;bc\\&quot;, 0) - (#text \\&quot;bc\\&quot;, 2)&quot; but got &quot;(#text \\&quot;bc\\&quot;, 1) - (#text \\&quot;bc\\&quot;, 2)&quot;
  [FAIL] Backspace at &quot;&lt;p&gt;abc&lt;/p&gt;&lt;p&gt;[]def&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 3) - (&lt;p&gt;, 0)&quot;
  [FAIL] Backspace at &quot;&lt;p&gt;abc   &lt;/p&gt;&lt;p&gt;   []def&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  [FAIL] Backspace at &quot;&lt;p&gt;abc   &lt;/p&gt;&lt;p&gt;  [] def&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  [FAIL] Backspace at &quot;&lt;p&gt;abc   &lt;/p&gt;&lt;p&gt; []  def&lt;/p&gt;&quot;</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Delete,ol`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: TIMEOUT CRASH FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-element-and-another-list.tentative.html?Delete`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `fast/forms/file/file-appearance-bidi-filenames.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF4021112C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-element-and-another-list.tentative.html?Backspace`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/input-events/input-events-typing.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] It triggers beforeinput and input events on typing DELETE with no pre-existing content
    assert_equals: expected 2 but got 1
  [FAIL] It triggers beforeinput and input events on typing BACK_SPACE with no pre-existing content
    assert_equals: expected 2 but got 1
  [FAIL] InputEvents have correct data/order when typing on textarea and contenteditable
    assert_equals: expected &quot;plain-keydown-B&quot; but got &quot;plain-keydown-b&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Backspace,ul`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: TIMEOUT CRASH FAIL.
- `fast/forms/select/input-select-after-resize.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT PASS CRASH FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC021121A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-elements.tentative.html?Delete`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/input-events/input-events-get-target-ranges-non-collapsed-selection.tentative.html?Backspace`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/html/semantics/forms/the-input-element/selection-pointer.html`: **skipped**. Chromium's TestExpectations skips it: Disable top flakes trigger step failure on builders (`crbug.com/1386214 [ Win ] external/wpt/html/semantics/forms/the-input-element/selection-pointer.html [ Skip Timeout ]`)
- `external/wpt/html/semantics/forms/the-input-element/disabled-click-picker-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/event-select-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/clearable-attribute/manual/add-files-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-placeholder-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/clearable-attribute/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/clearable-attribute/manual/interaction-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/clearable-attribute/manual/rendering-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-select-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/file-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>502 passed</summary>

- `external/wpt/html/semantics/forms/the-input-element/input-type-change-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/input-importNode-to-detached-document-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update.html`
- `external/wpt/html/semantics/forms/the-input-element/change-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-text-to-file-to-text.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-file-to-text-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-height.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-groupname-case.html`
- `external/wpt/html/semantics/forms/the-input-element/button.html`
- `external/wpt/html/semantics/forms/the-input-element/defaultValue-clobbering.html`
- `external/wpt/html/semantics/forms/the-input-element/input-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-focusable-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/input-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-input-element/input-seconds-leading-zeroes.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/file-input-reset-shared-file-list.html`
- `external/wpt/html/semantics/forms/the-input-element/number-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/change-to-empty-value.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden-charset-case-sensitive.html`
- `external/wpt/html/semantics/forms/the-input-element/range-remove-on-mousedown.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-first-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/range.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/hidden.html`
- `external/wpt/html/semantics/forms/the-input-element/input-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-activation.window.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-during-activation-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/password.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/selection.html`
- `external/wpt/html/semantics/forms/the-input-element/time-datalist-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/date-time-with-trusted-types.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-remove-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/url.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner-reset.html`
- `external/wpt/html/semantics/forms/the-input-element/week.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-keyboard-navigation-order.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/radio.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password-when-parent-has-spellcheck-attr-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-nan.html`
- `external/wpt/html/semantics/forms/the-input-element/range-setattribute-value.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password.html`
- `external/wpt/html/semantics/forms/the-input-element/input-willvalidate.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-user-gesture.html`
- `external/wpt/html/semantics/forms/the-input-element/required_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update-no-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-text-overflow-ellipsis-scroll.html`
- `external/wpt/html/semantics/forms/the-input-element/number-renders-even-if-invalid-typed.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-null.html`
- `external/wpt/html/semantics/forms/the-input-element/date.html`
- `external/wpt/html/semantics/forms/the-input-element/time-2.html`
- `external/wpt/html/semantics/forms/the-input-element/input-disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state.html`
- `external/wpt/html/semantics/forms/the-input-element/color.window.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-submit.html`
- `external/wpt/html/semantics/forms/the-input-element/telephone.html`
- `external/wpt/html/semantics/forms/the-input-element/input-whitespace.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/dynamic-value-update.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-untrusted-event.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-number-rtl-invalid-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-cross-origin-iframe.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-empty-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/clone.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-float.html`
- `external/wpt/html/semantics/forms/the-input-element/number.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-disabled-readonly.html`
- `external/wpt/html/semantics/forms/the-input-element/number-constraint-validation.html`
- `external/wpt/html/semantics/forms/the-input-element/email-value-idn.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-crlf.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode.html`
- `external/wpt/html/semantics/forms/the-input-element/range-touch-events-without-touches-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-04.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown.html`
- `external/wpt/html/semantics/forms/the-input-element/input-labels.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/range-option-value-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/color-attributes.window.html`
- `external/wpt/html/semantics/forms/the-input-element/time-focus-dynamic-value-change.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-button.html`
- `external/wpt/html/semantics/forms/the-input-element/range-2.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/radio-morphed.html`
- `external/wpt/html/semantics/forms/the-input-element/cloning-steps.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-multiple-selected.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-checked.html`
- `external/wpt/html/semantics/forms/the-input-element/input-width.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/invalid-datalist-options-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/email.html`
- `external/wpt/html/semantics/forms/the-input-element/large-step-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/number-does-not-render-if-invalid-value.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/radio-double-activate-pseudo.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/minlength.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validationmessage.html`
- `external/wpt/html/semantics/forms/the-input-element/reset.html`
- `external/wpt/html/semantics/forms/the-input-element/image-click-form-data.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-add-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-02.html`
- `external/wpt/html/semantics/forms/the-input-element/checked.xhtml`
- `external/wpt/html/semantics/forms/the-input-element/files.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-disconnected-group-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validity.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-realignment.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/range-restore-oninput-onchange-event.https.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber.html`
- `external/wpt/html/semantics/forms/the-input-element/number-lang-change.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/disabled-attempt-focus-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-cr.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-trailing-zeros.html`
- `external/wpt/html/semantics/forms/the-input-element/number-invalid-scientific-key-events.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-05.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-nonexistent.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focused-and-scrolled-into-view.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-same-type.html`
- `external/wpt/html/semantics/forms/the-input-element/input-form-detach-style-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-added-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/text.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/disabled-file-input-click-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute_v_flag.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-being-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/range-list-duplicate-id-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/password-delete-space.html`
- `external/wpt/html/semantics/forms/the-input-element/image01.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/type-change-in-keypress-listener.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-dirty-flag.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder.html`
- `external/wpt/html/semantics/forms/the-input-element/selection-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/auto-direction-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-does-not-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-prevented-default.html`
- `external/wpt/html/semantics/forms/the-input-element/input-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-input-element/email-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/time.html`
- `external/wpt/html/semantics/forms/the-input-element/default-type.html`
- `external/wpt/html/semantics/forms/the-input-element/date-readonly-keyboard.html`
- `external/wpt/html/semantics/forms/the-input-element/month.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/range-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-reentrant-blur.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/search_input.html`
- `external/wpt/html/semantics/forms/the-input-element/input-list.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength.html`
- `external/wpt/html/semantics/forms/the-input-element/color.html`
- `external/wpt/html/semantics/forms/the-input-element/range-drag-after-selection.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepup.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength-number.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-01.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-defaultIndeterminate.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-03.html`
- `external/wpt/html/semantics/forms/the-input-element/image-width-height.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch.window.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-input-cancel.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-1`
- `external/wpt/html/semantics/forms/the-textarea-element/change-to-empty-value.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-textLength.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-newline-bidi.html`
- `external/wpt/html/semantics/forms/the-textarea-element/text-area-disconnected-firefox-bug-1933919-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/multiline-placeholder-cr.html`
- `external/wpt/html/semantics/forms/the-textarea-element/selection-after-whitespace-change.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-update-default-value-in-shadow-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/value-defaultValue-textContent-xhtml.xhtml`
- `external/wpt/html/semantics/forms/the-textarea-element/wrapping-transformation.window.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-textarea-element/wrap-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/semantics/forms/the-textarea-element/multiline-placeholder.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-text-overflow-ellipsis-scroll.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-splittext-with-range-simple-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-maxlength.html`
- `external/wpt/html/semantics/forms/the-textarea-element/multiline-placeholder-crlf.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-selection-range-intersects-character-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-validity-valueMissing-inside-datalist.html`
- `external/wpt/html/semantics/forms/the-textarea-element/value-defaultValue-textContent.html`
- `external/wpt/html/semantics/forms/the-textarea-element/wrap-reflect-1b.html`
- `external/wpt/html/semantics/forms/the-textarea-element/placeholder-white-space.tentative.html`
- `external/wpt/html/semantics/forms/the-textarea-element/wrap-reflect-1a.html`
- `external/wpt/html/semantics/forms/the-textarea-element/cloning-steps.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-splittext-with-range-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-type.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-placeholder-lineheight.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-validity-clone.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-minlength.html`
- `external/wpt/input-events/input-events-arrow-key-on-number-input-prevent-default.html`
- `external/wpt/input-events/contenteditable-insertfrompaste-type-inputevent-data.html`
- `external/wpt/input-events/input-events-spin-button-click-on-number-input-prevent-default.html`
- `external/wpt/input-events/idlharness.window.html`
- `external/wpt/input-events/textarea-insertfrompaste-type-inputevent-data-withnewline-atstart.html`
- `external/wpt/input-events/input-events-get-target-ranges-shadow-dom.html`
- `external/wpt/input-events/input-events-spin-button-click-on-number-input.html`
- `external/wpt/input-events/input-events-get-target-ranges-deleting-range-across-editing-host-boundaries.tentative.html`
- `external/wpt/input-events/input-events-delete-selection.html`
- `external/wpt/input-events/input-events-range-exceptions.tentative.html`
- `external/wpt/input-events/table-selection-crash.html`
- `external/wpt/input-events/input-events-arrow-key-on-number-input.html`
- `external/wpt/input-events/input-events-spin-button-click-on-number-input-delete-document.html`
- `external/wpt/input-events/input-events-exec-command.html`
- `external/wpt/input-events/select-event-drag-remove.html`
- `external/wpt/input-events/textarea-insertfrompaste-type-inputevent-data.html`
- `external/wpt/input-events/input-events-arrow-key-on-number-input-delete-document.html`
- `external/wpt/input-events/textarea-insertfrompaste-type-inputevent-data-withnewline-atend.html`
- `wpt_internal/clearable-attribute/reftests/clear-icon-select.html`
- `wpt_internal/clearable-attribute/reftests/slot.html`
- `wpt_internal/clearable-attribute/textarea.html`
- `wpt_internal/clearable-attribute/idl.html`
- `wpt_internal/clearable-attribute/slot.html`
- `wpt_internal/clearable-attribute/files.html`
- `wpt_internal/clearable-attribute/clear.html`
- `wpt_internal/clearable-attribute/accessibility.html`
- `wpt_internal/clearable-attribute/pointer.html`
- `wpt_internal/clearable-attribute/file.html`
- `wpt_internal/clearable-attribute/select.html`
- `wpt_internal/clearable-attribute/file-list.html`
- `wpt_internal/clearable-attribute/examples.html`
- `fast/forms/file/file-input-reset.html`
- `fast/forms/file/display-none-upload-button.html`
- `fast/forms/file/file-reset-in-change.html`
- `fast/forms/file/input-file-value.html`
- `fast/forms/file/file-input-empty-validation.html`
- `fast/forms/file/input-file-entries.html`
- `fast/forms/file/file-crash-by-display-none-button.html`
- `fast/forms/file/file-crash-by-pseudo-after-with-padding.html`
- `fast/forms/file/file-appearance-no-default-width.html`
- `fast/forms/file/file-text-overflow-string.html`
- `fast/forms/file/file-input-change-event.html`
- `fast/forms/file/file-input-pressed-state.html`
- `fast/forms/file/get-file-upload.html`
- `fast/forms/file/file-style-inheritance.html`
- `fast/forms/file/file-field-sizing.html`
- `fast/forms/file/input-file-value-with-zoom.html`
- `fast/forms/file/input-file-label.html`
- `fast/forms/file/file-truncation-crash.html`
- `fast/forms/file/file-setrangetext.html`
- `fast/forms/file/file-user-selection.html`
- `fast/forms/file/intrinsic-min-width-overrides-width.html`
- `fast/forms/file/selected-files-from-history-state.html`
- `fast/forms/file/file-input-direction.html`
- `fast/forms/file/input-file-write-files.html`
- `fast/forms/file/file-cloneNode.html`
- `fast/forms/file/file-display.html`
- `fast/forms/file/input-file-not-open-without-gesture.html`
- `fast/forms/file/file-appearance-transform-no-effects.html`
- `fast/forms/file/file-input-change-event-on-back-forward.html`
- `fast/forms/file/input-file-re-render.html`
- `fast/forms/file/file-vertical-padding-border.html`
- `fast/forms/file/disabling-file-busy-loop.html`
- `fast/forms/file/file-input-hit-test.html`
- `fast/forms/file/hidden-input-file.html`
- `fast/forms/file/file-input-reset-validation.html`
- `fast/forms/file/recover-file-input-in-unposted-form.html`
- `fast/forms/file/file-input-capture.html`
- `fast/forms/file/sibling-of-disabled-file-input.html`
- `fast/forms/select/option-dirtiness.html`
- `fast/forms/select/menulist-update-text-popup.html`
- `fast/forms/select/select-empty-optgroup.html`
- `fast/forms/select/select-overflow-scroll.html`
- `fast/forms/select/customizable-select/nested-select-console-message.html`
- `fast/forms/select/customizable-select/allowed-select-descendants-console-message.html`
- `fast/forms/select/customizable-select/button-or-datalist-in-select-usecounter.html`
- `fast/forms/select/customizable-select/new-structure-in-appearance-auto.html`
- `fast/forms/select/customizable-select/input-in-select-usecounter.html`
- `fast/forms/select/customizable-select/appearance-base-select-usecounter.html`
- `fast/forms/select/selected-false.html`
- `fast/forms/select/select-script-onchange.html`
- `fast/forms/select/listbox-in-multi-column.html`
- `fast/forms/select/listbox-with-display-none-option.html`
- `fast/forms/select/listbox-tap-input-change-event.html`
- `fast/forms/select/listbox-nooverlay-scrollbar.html`
- `fast/forms/select/004.html`
- `fast/forms/select/HTMLOptionElement_label02.html`
- `fast/forms/select/options-indexed-properties.html`
- `fast/forms/select/listbox-height-with-before.html`
- `fast/forms/select/listbox-appearance-basic.html`
- `fast/forms/select/listbox-selection-2.html`
- `fast/forms/select/select-change-listbox-to-popup-roundtrip.html`
- `fast/forms/select/option-mouseevents.html`
- `fast/forms/select/HTMLOptionElement_label04.html`
- `fast/forms/select/intrinsic-min-width-applies-with-fixed-width.html`
- `fast/forms/select/select-popup-close-no-crash.html`
- `fast/forms/select/popup-closes-on-blur.html`
- `fast/forms/select/select-set-length-optgroup.html`
- `fast/forms/select/003.html`
- `fast/forms/select/hidden-listbox.html`
- `fast/forms/select/menulist-focusable-items.html`
- `fast/forms/select/listbox-width-change.html`
- `fast/forms/select/select-popover-usecounter.html`
- `fast/forms/select/select-state-restore.html`
- `fast/forms/select/select-size.html`
- `fast/forms/select/select-initial-position.html`
- `fast/forms/select/option-selecting.html`
- `fast/forms/select/listbox-onchange.html`
- `fast/forms/select/select-empty-optgroup-crash.html`
- `fast/forms/select/change-multiple-preserve-selection.html`
- `fast/forms/select/listbox-scroll-after-options-removed.html`
- `fast/forms/select/select-ask-for-reset.html`
- `fast/forms/select/select-selected.html`
- `fast/forms/select/multiselect-in-listbox-via-keyboard.html`
- `fast/forms/select/select-typeahead-with-spacekey.html`
- `fast/forms/select/listbox-typeahead-empty.html`
- `fast/forms/select/select-option-accesskey-crash.html`
- `fast/forms/select/popup-with-display-none-optgroup.html`
- `fast/forms/select/optgroup-rendering.html`
- `fast/forms/select/listbox-clear-restore.html`
- `fast/forms/select/select-autofill-scroll-oracle.html`
- `fast/forms/select/select-replace-option.html`
- `fast/forms/select/listbox-overlay-scrollbar.html`
- `fast/forms/select/listbox-deselect-scroll.html`
- `fast/forms/select/option-relayout-modified-text.html`
- `fast/forms/select/select-selectedIndex-multiple.html`
- `fast/forms/select/select-with-display-none-options.html`
- `fast/forms/select/select-namedItem.html`
- `fast/forms/select/select-change-layout-object-crash.html`
- `fast/forms/select/listbox-typeahead-cyrillic.html`
- `fast/forms/select/listbox-disabled-scroll-no-onchange.html`
- `fast/forms/select/option-value-trim-html-spaces.html`
- `fast/forms/select/menulist-selection-reset.html`
- `fast/forms/select/select-clientheight-with-multiple-attr.html`
- `fast/forms/select/menulist-popup-crash.html`
- `fast/forms/select/menulist-popup-item-style.html`
- `fast/forms/select/select-remove-option-single.html`
- `fast/forms/select/listbox-drag-in-from-outside.html`
- `fast/forms/select/option-constructor-selected.html`
- `fast/forms/select/select-text-transform.html`
- `fast/forms/select/multiselect-in-listbox-keyboard-focusring.html`
- `fast/forms/select/select-accesskey-change-event.html`
- `fast/forms/select/set-option-index-text.html`
- `fast/forms/select/select-selectedIndex-noAnchorIndex-crash.html`
- `fast/forms/select/option-label-trim-html-spaces.html`
- `fast/forms/select/select-assign-null.html`
- `fast/forms/select/menulist-no-renderer-onmousedown.html`
- `fast/forms/select/option-value-and-label.html`
- `fast/forms/select/multiple-selected-options-innerHTML.html`
- `fast/forms/select/option-change-single-selected.html`
- `fast/forms/select/options-collection-detached.html`
- `fast/forms/select/listbox-hit-test-zoomed.html`
- `fast/forms/select/listbox-select-all.html`
- `fast/forms/select/select-dirty-parent-pref-widths.html`
- `fast/forms/select/menulist-type-ahead-find.html`
- `fast/forms/select/select-size-invalid.html`
- `fast/forms/select/optgroup-disabled.html`
- `fast/forms/select/select-remove-option.html`
- `fast/forms/select/exceptions.html`
- `fast/forms/select/collection-setter-getter.html`
- `fast/forms/select/options-default-white-space.html`
- `fast/forms/select/menulist-separator-painting.html`
- `fast/forms/select/menulist-dynamic-style-change.html`
- `fast/forms/select/ignore-keydown-with-modifiers.html`
- `fast/forms/select/option-script.html`
- `fast/forms/select/select-popup-pagekeys.html`
- `fast/forms/select/listbox-select-reset.html`
- `fast/forms/select/select-appearance-content-model-issues-usecounter.html`
- `fast/forms/select/menulist-field-sizing-autofill.html`
- `fast/forms/select/select-change-type-on-focus.html`
- `fast/forms/select/select-appearance-none-usecounter.html`
- `fast/forms/select/option-innertext.html`
- `fast/forms/select/select-no-name.html`
- `fast/forms/select/select-clientheight-large-size.html`
- `fast/forms/select/listbox-typeahead-greek.html`
- `fast/forms/select/select-multiple-elements-with-mouse-drag.html`
- `fast/forms/select/length-not-overridden.html`
- `fast/forms/select/listbox-line-height.html`
- `fast/forms/select/select-index-setter.html`
- `fast/forms/select/listbox-drag-in-non-multiple.html`
- `fast/forms/select/select-appearance-multiple.html`
- `fast/forms/select/add-selected-option.html`
- `fast/forms/select/selected-index-value.html`
- `fast/forms/select/options-collection-set-string-length.html`
- `fast/forms/select/option-strip-unicode-spaces.html`
- `fast/forms/select/select-set-length.html`
- `fast/forms/select/listbox-selection.html`
- `fast/forms/select/select-autofill-popover-preview.html`
- `fast/forms/select/menulist-width-change.html`
- `fast/forms/select/select-selectedIndex-bug-12942.html`
- `fast/forms/select/HTMLOptionElement_selected3.html`
- `fast/forms/select/menulist-restrict-line-height.html`
- `fast/forms/select/select-type-ahead-non-latin.html`
- `fast/forms/select/listbox-oninput-fired.html`
- `fast/forms/select/HTMLOptionElement_selected.html`
- `fast/forms/select/select-live-pseudo-selectors.html`
- `fast/forms/select/select-add.html`
- `fast/forms/select/select-element-item-argument.html`
- `fast/forms/select/selected-index-preserved-when-option-text-changes.html`
- `fast/forms/select/select-listbox-focus-displaynone.html`
- `fast/forms/select/selectlist-minsize.html`
- `fast/forms/select/select-selection-reset-by-option-text.html`
- `fast/forms/select/option-defaultselected.html`
- `fast/forms/select/select-appearance.html`
- `fast/forms/select/select-baseline.html`
- `fast/forms/select/select-list-box-mouse-focus.html`
- `fast/forms/select/menulist-disabled-option.html`
- `fast/forms/select/option-prototype.html`
- `fast/forms/select/select-width-font-change.html`
- `fast/forms/select/multiselect-in-listbox-mouse-release-outside.html`
- `fast/forms/select/select-change-popup-to-listbox.html`
- `fast/forms/select/select-empty-option-height.html`
- `fast/forms/select/select-typeahead-crash.html`
- `fast/forms/select/menulist-appearance-basic.html`
- `fast/forms/select/select-double-onchange.html`
- `fast/forms/select/select-multiple-keyoperation.html`
- `fast/forms/select/select-empty-list.html`
- `fast/forms/select/optgroup-clicking.html`
- `fast/forms/select/select-percent-width.html`
- `fast/forms/select/menulist-onchange-fired-with-key-up-down.html`
- `fast/forms/select/selected-index-assert.html`
- `fast/forms/select/select-type-ahead-list-box-no-selection.html`
- `fast/forms/select/select-reset-multiple-selections-4-single-selection.html`
- `fast/forms/select/select-validation-assertion.html`
- `fast/forms/select/select-change-type-on-mousedown-focus.html`
- `fast/forms/select/menulist-submit-without-selection.html`
- `fast/forms/select/select-open-pseudo.html`
- `fast/forms/select/listbox-disabled-no-autoscroll.html`
- `fast/forms/select/menulist-remove-option-onchange.html`
- `fast/forms/select/select-set-inner.html`
- `fast/forms/select/select-overflow-baseline.html`
- `fast/forms/select/listbox-intrinsic-min-width-applies-with-fixed-width.html`
- `fast/forms/select/select-show-picker.html`
- `fast/forms/select/select-change-listbox-to-popup.html`
- `fast/forms/select/select-change-popup-to-listbox-roundtrip.html`
- `fast/forms/select/HTMLOptionElement_selected2.html`
- `fast/forms/select/menulist-disabled-selected-option.html`
- `fast/forms/select/menulist-emptify-option.html`
- `fast/forms/select/select-align.html`
- `fast/forms/select/listbox-focusable-items.html`
- `fast/forms/select/listbox-click-on-scrollbar.html`
- `fast/forms/select/menulist-contenteditable.html`
- `fast/forms/select/menulist-popup-mutation-crash.html`
- `fast/forms/select/select-disabled.html`
- `fast/forms/select/select-max-length.html`
- `fast/forms/select/option-value-and-label-changed-by-js.html`
- `fast/forms/select/menulist-narrow-width.html`
- `fast/forms/select/select-overflow-scroll-inherited.html`
- `fast/forms/select/menulist-no-renderer-for-unexpected-children.html`
- `fast/forms/select/select-user-valid.html`
- `fast/forms/select/select-value-null.html`
- `fast/forms/select/select-list-box-with-height.html`
- `fast/forms/select/select-selectedOptions.html`
- `fast/forms/select/listbox-clip.html`
- `fast/forms/select/select-out-of-bounds-index.html`
- `fast/forms/select/styling-option-checked.html`
- `fast/forms/select/menulist-popup-outside-viewport.html`
- `fast/forms/select/remove-element-from-within-focus-handler-crash.html`
- `fast/forms/select/option-display-none-computed-style.html`
- `fast/forms/select/listbox-appearance-separator.html`
- `fast/forms/select/setting-to-invalid-value.html`
- `fast/forms/select/remove-option.html`
- `fast/forms/select/select-generated-content.html`
- `fast/forms/select/menulist-style-color.html`
- `fast/forms/select/select-reset.html`
- `fast/forms/select/select-add-assertion.html`
- `fast/forms/select/listbox-scroll-to-selection.html`
- `fast/forms/select/appearance-menulist-crash.html`
- `fast/forms/select/menulist-baseline-with-emoji.html`
- `fast/forms/select/menulist-oninput-fired.html`
- `fast/forms/select/select-selectedIndex.html`
- `fast/forms/select/listbox-typeahead-scroll.html`
- `fast/forms/select/select-multiple-elements-with-mouse-drag-with-options-less-than-size.html`
- `fast/forms/select/menulist-no-overflow.html`
- `fast/forms/select/select-change-popup-to-listbox-in-event-handler.html`
- `fast/forms/select/select-cache-desynchronization.html`
- `fast/forms/select/select-background-none.html`
- `fast/forms/select/menulist-type-ahead-find-original-item.html`
- `fast/forms/select/select-accesskey.html`
- `fast/forms/select/listbox-group-indent.html`
- `fast/forms/select/select-listbox-multiple-no-focusring.html`
- `fast/forms/select/menulist-change-event-with-reset-blur.html`
- `fast/forms/select/option-in-optgroup-removal.html`
- `fast/forms/select/click-size-zero-no-crash.html`

</details>

### Regressions: Passed

509 tests ran as expected, 29 didn't: 29 of them also fail without the feature.

Ran 2026-12-25 05:21 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

544 tests: 489 passed, 6 skipped, 20 expected failures, 29 known failures.

#### Didn't pass or didn't run

- `fast/forms/file/file-appearance-basic.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000382C0210E4B8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-display-none-style-resolve.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000673402107EC8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/menulist-appearance-none.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000673402109C10 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-item-background-clip.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000673402112990 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-disabled-appearance.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006734021081F8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/menulist-deselect-update.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000673402103868 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-visual-hebrew.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000673402109110 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-multiple-rtl.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000067340210AAC8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/menulist-popup-type-ahead-style-change.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000673402117020 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/disabled-select-change-index.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000067340248E7B0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-autofilled.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006734024927C0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/menulist-clip.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000673402483770 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-text-autospace.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000673402489728 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/listbox-scrollbar-incremental-load.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006734024841C0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/option-text-clip.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007CE40210DF40 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/menulist-option-wrap.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007CE40236FCF8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/listbox-bidi-align.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007CE40236B520 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-block-background.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007CE40236FDC8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/basic-selects.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007CE40236CE90 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/option-strip-whitespace.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007CE4023640E0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-style.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007CE402370D40 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/option-index.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007CE402363828 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select/select-writing-direction-natural.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002B3C02113C20 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Actions other than deletion should have current selection as target ranges.
    assert_array_equals: Expected: test2-5-test2-5,test2a-0-test2a-6,b-0-b-1; Actual: test2-0-test2-0,atest2-0-atest2-6,b-0-b-1. expected property 0 to be &quot;test2-5-test2-5&quot; but got &quot;test2-0-test2-0&quot; (expected array [&quot;test2-5-test2-5&quot;, &quot;test2a-0-test2a-6&quot;, &quot;b-0-b-1&quot;] got [&quot;test2-0-test2-0&quot;, &quot;atest2-0-atest2-6&quot;, &quot;b-0-b-1&quot;])
  Harness: the test ran to completion.</pre>

  </details>
- `fast/forms/select/select-change-listbox-size.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002B3C021120F0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/click-user-gesture.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Fails on this PC without any patch (checked 2026-12-16: pointer and drag input tests on the-input-element, failing in builds with and without matchvalue.)
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur-with-click.html`: **known failure** (FAIL FAIL FAIL FAIL). Fails on this PC without any patch (checked 2026-12-16: pointer and drag input tests on the-input-element, failing in builds with and without matchvalue.)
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
- `external/wpt/input-events/input-events-cut-paste.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Event order and data on textarea.
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] Event order and dataTransfer on contenteditable.
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] preventDefault() should prevent DOM modification but allow clipboard updates.
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-backspace.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 91 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] Backspace at &quot;&lt;p&gt;a&lt;span&gt;b&lt;/span&gt;[]c&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(&lt;p&gt;, 1) - (#text \\&quot;c\\&quot;, 0)&quot; but got &quot;(#text \\&quot;b\\&quot;, 0) - (#text \\&quot;b\\&quot;, 1)&quot;
  [FAIL] Backspace at &quot;&lt;p&gt;a&lt;span&gt;b[]&lt;/span&gt;c&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(&lt;p&gt;, 1) - (&lt;p&gt;, 2)&quot; but got &quot;(#text \\&quot;b\\&quot;, 0) - (#text \\&quot;b\\&quot;, 1)&quot;
  [FAIL] Backspace at &quot;&lt;p&gt; a[]bc&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;bc\\&quot;, 0) - (#text \\&quot;bc\\&quot;, 2)&quot; but got &quot;(#text \\&quot;bc\\&quot;, 1) - (#text \\&quot;bc\\&quot;, 2)&quot;
  [FAIL] Backspace at &quot;&lt;p&gt;abc&lt;/p&gt;&lt;p&gt;[]def&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 3) - (&lt;p&gt;, 0)&quot;
  [FAIL] Backspace at &quot;&lt;p&gt;abc   &lt;/p&gt;&lt;p&gt;   []def&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  [FAIL] Backspace at &quot;&lt;p&gt;abc   &lt;/p&gt;&lt;p&gt;  [] def&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentBackward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  [FAIL] Backspace at &quot;&lt;p&gt;abc   &lt;/p&gt;&lt;p&gt; []  def&lt;/p&gt;&quot;</pre>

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
- `fast/forms/select/menulist-appearance-rtl.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007CE402377050 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-02.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003C9402203AB0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Backspace,ol`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-elements.tentative.html?Delete`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-forwarddelete.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 92 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] Delete at &quot;&lt;p&gt;a[]&lt;span&gt;b&lt;/span&gt;c&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;a\\&quot;, 1) - (&lt;p&gt;, 2)&quot; but got &quot;(#text \\&quot;b\\&quot;, 0) - (#text \\&quot;b\\&quot;, 1)&quot;
  [FAIL] Delete at &quot;&lt;p&gt;a&lt;span&gt;[]b&lt;/span&gt;c&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(&lt;p&gt;, 1) - (&lt;p&gt;, 2)&quot; but got &quot;(#text \\&quot;b\\&quot;, 0) - (#text \\&quot;b\\&quot;, 1)&quot;
  [FAIL] Delete at &quot;&lt;p&gt;ab[]c &lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;ab\\&quot;, 2) - (#text \\&quot;ab\\&quot;, 4)&quot; but got &quot;(#text \\&quot;ab\\&quot;, 2) - (#text \\&quot;ab\\&quot;, 3)&quot;
  [FAIL] Delete at &quot;&lt;p&gt;abc[]&lt;/p&gt;&lt;p&gt;def&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 0)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 3) - (&lt;p&gt;, 0)&quot;
  [FAIL] Delete at &quot;&lt;p&gt;abc[]   &lt;/p&gt;&lt;p&gt;   def&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  [FAIL] Delete at &quot;&lt;p&gt;abc []  &lt;/p&gt;&lt;p&gt;   def&lt;/p&gt;&quot;
    assert_equals: gBeforeinput[0].getTargetRanges()[0] should return expected range (inputType is &quot;deleteContentForward&quot;) expected &quot;(#text \\&quot;abcdef\\&quot;, 3) - (#text \\&quot;\\&quot;, 3)&quot; but got &quot;(#text \\&quot;abcdef\\&quot;, 6) - (&lt;p&gt;, 0)&quot;
  [FAIL] Delete at &quot;&lt;p&gt;abc  [] &lt;/p&gt;&lt;p&gt;   def&lt;/p&gt;&quot;</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-non-collapsed-selection.tentative.html?TypingA`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-element-and-another-list.tentative.html?Backspace`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Delete,ol`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-element-and-another-list.tentative.html?Delete`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-non-collapsed-selection.tentative.html?Backspace`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `fast/forms/file/file-appearance-bidi-filenames.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000382C021068B0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/input-events/input-events-get-target-ranges-non-collapsed-selection.tentative.html?Delete`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Delete,ul`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-joining-dl-elements.tentative.html?Backspace`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-deleting-in-list-items.tentative.html?Backspace,ul`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH FAIL TIMEOUT.
- `external/wpt/input-events/input-events-get-target-ranges-during-and-after-dispatch.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check consistency of getTargetRanges() result between during propagation and after propagation
    assert_equals: getTargetRanges() of beforeinput event should keep returning the same array of ranges even after its propagation expected &quot;[{(#text \\&quot;ac\\&quot;, 1) - (#text \\&quot;ac\\&quot;, 2)},]&quot; but got &quot;[]&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `fast/forms/select/input-select-after-resize.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: CRASH FAIL TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006734021096A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/input-events/input-events-typing.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] It triggers beforeinput and input events on typing DELETE with no pre-existing content
    assert_equals: expected 2 but got 1
  [FAIL] It triggers beforeinput and input events on typing BACK_SPACE with no pre-existing content
    assert_equals: expected 2 but got 1
  [FAIL] InputEvents have correct data/order when typing on textarea and contenteditable
    assert_equals: expected &quot;plain-keydown-B&quot; but got &quot;plain-keydown-b&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/event-select-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/selection-pointer.html`: **skipped**. Chromium's TestExpectations skips it: Disable top flakes trigger step failure on builders (`crbug.com/1386214 [ Win ] external/wpt/html/semantics/forms/the-input-element/selection-pointer.html [ Skip Timeout ]`)
- `external/wpt/html/semantics/forms/the-input-element/disabled-click-picker-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/file-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-placeholder-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-select-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>489 passed</summary>

- `external/wpt/html/semantics/forms/the-textarea-element/textarea-textLength.html`
- `external/wpt/html/semantics/forms/the-textarea-element/multiline-placeholder-cr.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-textarea-element/cloning-steps.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-newline-bidi.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-update-default-value-in-shadow-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-selection-range-intersects-character-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/value-defaultValue-textContent.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-validity-clone.html`
- `external/wpt/html/semantics/forms/the-textarea-element/wrap-reflect-1a.html`
- `external/wpt/html/semantics/forms/the-textarea-element/multiline-placeholder-crlf.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-type.html`
- `external/wpt/html/semantics/forms/the-textarea-element/selection-after-whitespace-change.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-placeholder-lineheight.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-splittext-with-range-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-text-overflow-ellipsis-scroll.html`
- `external/wpt/html/semantics/forms/the-textarea-element/wrap-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-splittext-with-range-simple-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/text-area-disconnected-firefox-bug-1933919-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/placeholder-white-space.tentative.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-minlength.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-validity-valueMissing-inside-datalist.html`
- `external/wpt/html/semantics/forms/the-textarea-element/multiline-placeholder.html`
- `external/wpt/html/semantics/forms/the-textarea-element/wrapping-transformation.window.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-maxlength.html`
- `external/wpt/html/semantics/forms/the-textarea-element/wrap-reflect-1b.html`
- `external/wpt/html/semantics/forms/the-textarea-element/change-to-empty-value.html`
- `external/wpt/html/semantics/forms/the-textarea-element/value-defaultValue-textContent-xhtml.xhtml`
- `external/wpt/html/semantics/forms/the-input-element/week.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-null.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength.html`
- `external/wpt/html/semantics/forms/the-input-element/selection.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-multiple-selected.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepup.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-cr.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/time-datalist-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-cross-origin-iframe.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/files.html`
- `external/wpt/html/semantics/forms/the-input-element/number-renders-even-if-invalid-typed.html`
- `external/wpt/html/semantics/forms/the-input-element/file-input-reset-shared-file-list.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/input-value-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-input-cancel.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update-no-value.html`
- `external/wpt/html/semantics/forms/the-input-element/checked.xhtml`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch.window.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-defaultIndeterminate.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-duplicate-id-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/clone.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-04.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/cloning-steps.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime.html`
- `external/wpt/html/semantics/forms/the-input-element/range-restore-oninput-onchange-event.https.html`
- `external/wpt/html/semantics/forms/the-input-element/image-click-form-data.html`
- `external/wpt/html/semantics/forms/the-input-element/input-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/text.html`
- `external/wpt/html/semantics/forms/the-input-element/date.html`
- `external/wpt/html/semantics/forms/the-input-element/number-lang-change.html`
- `external/wpt/html/semantics/forms/the-input-element/defaultValue-clobbering.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-text-to-file-to-text.html`
- `external/wpt/html/semantics/forms/the-input-element/input-text-overflow-ellipsis-scroll.html`
- `external/wpt/html/semantics/forms/the-input-element/input-seconds-leading-zeroes.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/password-delete-space.html`
- `external/wpt/html/semantics/forms/the-input-element/range.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validationmessage.html`
- `external/wpt/html/semantics/forms/the-input-element/time.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/range-list-added-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-value.html`
- `external/wpt/html/semantics/forms/the-input-element/reset.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-user-gesture.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-does-not-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-first-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/input-height.html`
- `external/wpt/html/semantics/forms/the-input-element/image01.html`
- `external/wpt/html/semantics/forms/the-input-element/range-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/input-willvalidate.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-file-input-click-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/large-step-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/range-list-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-submit.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-morphed.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-nonexistent.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-reentrant-blur.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/auto-direction-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/input-step-float.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validity.html`
- `external/wpt/html/semantics/forms/the-input-element/minlength.html`
- `external/wpt/html/semantics/forms/the-input-element/required_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-realignment.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-number-rtl-invalid-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-checked.html`
- `external/wpt/html/semantics/forms/the-input-element/change-to-empty-value.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-value-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-same-type.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-double-activate-pseudo.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/radio-groupname-case.html`
- `external/wpt/html/semantics/forms/the-input-element/dynamic-value-update.html`
- `external/wpt/html/semantics/forms/the-input-element/change-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/range-remove-on-mousedown.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-add-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute_v_flag.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode.html`
- `external/wpt/html/semantics/forms/the-input-element/input-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/search_input.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-being-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password-when-parent-has-spellcheck-attr-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/selection-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/input-importNode-to-detached-document-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-touch-events-without-touches-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/color.window.html`
- `external/wpt/html/semantics/forms/the-input-element/number.html`
- `external/wpt/html/semantics/forms/the-input-element/input-form-detach-style-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/email-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/button.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-activation.window.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-01.html`
- `external/wpt/html/semantics/forms/the-input-element/email-value-idn.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-attempt-focus-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/number-does-not-render-if-invalid-value.html`
- `external/wpt/html/semantics/forms/the-input-element/number-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/input-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-input-element/telephone.html`
- `external/wpt/html/semantics/forms/the-input-element/date-readonly-keyboard.html`
- `external/wpt/html/semantics/forms/the-input-element/date-time-with-trusted-types.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-crlf.html`
- `external/wpt/html/semantics/forms/the-input-element/url.html`
- `external/wpt/html/semantics/forms/the-input-element/color-attributes.window.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-remove-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/time-2.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-disabled-readonly.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/password.html`
- `external/wpt/html/semantics/forms/the-input-element/input-labels.html`
- `external/wpt/html/semantics/forms/the-input-element/time-focus-dynamic-value-change.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber.html`
- `external/wpt/html/semantics/forms/the-input-element/input-width.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-dirty-flag.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-disconnected-group-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-02.html`
- `external/wpt/html/semantics/forms/the-input-element/input-list.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-empty-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner-reset.html`
- `external/wpt/html/semantics/forms/the-input-element/input-whitespace.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/range-setattribute-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/color.html`
- `external/wpt/html/semantics/forms/the-input-element/month.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change.html`
- `external/wpt/html/semantics/forms/the-input-element/input-disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/input-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-keyboard-navigation-order.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength-number.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-focusable-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/range-2.html`
- `external/wpt/html/semantics/forms/the-input-element/radio.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/number-constraint-validation.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-during-activation-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-untrusted-event.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-05.html`
- `external/wpt/html/semantics/forms/the-input-element/email.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-trailing-zeros.html`
- `external/wpt/html/semantics/forms/the-input-element/number-invalid-scientific-key-events.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-nan.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur.html`
- `external/wpt/html/semantics/forms/the-input-element/invalid-datalist-options-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focused-and-scrolled-into-view.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-prevented-default.html`
- `external/wpt/html/semantics/forms/the-input-element/range-drag-after-selection.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-button.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-file-to-text-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/default-type.html`
- `external/wpt/html/semantics/forms/the-input-element/image-width-height.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden-charset-case-sensitive.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-in-keypress-listener.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-03.html`
- `external/wpt/input-events/input-events-get-target-ranges-deleting-range-across-editing-host-boundaries.tentative.html`
- `external/wpt/input-events/input-events-arrow-key-on-number-input-prevent-default.html`
- `external/wpt/input-events/textarea-insertfrompaste-type-inputevent-data-withnewline-atend.html`
- `external/wpt/input-events/textarea-insertfrompaste-type-inputevent-data.html`
- `external/wpt/input-events/table-selection-crash.html`
- `external/wpt/input-events/input-events-arrow-key-on-number-input.html`
- `external/wpt/input-events/select-event-drag-remove.html`
- `external/wpt/input-events/input-events-get-target-ranges-shadow-dom.html`
- `external/wpt/input-events/contenteditable-insertfrompaste-type-inputevent-data.html`
- `external/wpt/input-events/input-events-spin-button-click-on-number-input.html`
- `external/wpt/input-events/textarea-insertfrompaste-type-inputevent-data-withnewline-atstart.html`
- `external/wpt/input-events/input-events-range-exceptions.tentative.html`
- `external/wpt/input-events/idlharness.window.html`
- `external/wpt/input-events/input-events-spin-button-click-on-number-input-prevent-default.html`
- `external/wpt/input-events/input-events-spin-button-click-on-number-input-delete-document.html`
- `external/wpt/input-events/input-events-arrow-key-on-number-input-delete-document.html`
- `external/wpt/input-events/input-events-exec-command.html`
- `external/wpt/input-events/input-events-delete-selection.html`
- `fast/forms/file/display-none-upload-button.html`
- `fast/forms/file/file-input-direction.html`
- `fast/forms/file/hidden-input-file.html`
- `fast/forms/file/sibling-of-disabled-file-input.html`
- `fast/forms/file/file-style-inheritance.html`
- `fast/forms/file/file-truncation-crash.html`
- `fast/forms/file/file-appearance-no-default-width.html`
- `fast/forms/file/file-user-selection.html`
- `fast/forms/file/file-crash-by-pseudo-after-with-padding.html`
- `fast/forms/file/file-appearance-transform-no-effects.html`
- `fast/forms/file/input-file-not-open-without-gesture.html`
- `fast/forms/file/file-reset-in-change.html`
- `fast/forms/file/file-crash-by-display-none-button.html`
- `fast/forms/file/input-file-label.html`
- `fast/forms/file/file-text-overflow-string.html`
- `fast/forms/file/file-input-empty-validation.html`
- `fast/forms/file/input-file-value.html`
- `fast/forms/file/file-vertical-padding-border.html`
- `fast/forms/file/input-file-value-with-zoom.html`
- `fast/forms/file/file-display.html`
- `fast/forms/file/file-field-sizing.html`
- `fast/forms/file/input-file-entries.html`
- `fast/forms/file/file-setrangetext.html`
- `fast/forms/file/input-file-re-render.html`
- `fast/forms/file/file-input-reset.html`
- `fast/forms/file/disabling-file-busy-loop.html`
- `fast/forms/file/get-file-upload.html`
- `fast/forms/file/file-input-change-event-on-back-forward.html`
- `fast/forms/file/intrinsic-min-width-overrides-width.html`
- `fast/forms/file/file-cloneNode.html`
- `fast/forms/file/file-input-reset-validation.html`
- `fast/forms/file/file-input-capture.html`
- `fast/forms/file/file-input-hit-test.html`
- `fast/forms/file/file-input-pressed-state.html`
- `fast/forms/file/selected-files-from-history-state.html`
- `fast/forms/file/file-input-change-event.html`
- `fast/forms/file/input-file-write-files.html`
- `fast/forms/file/recover-file-input-in-unposted-form.html`
- `fast/forms/select/listbox-selection.html`
- `fast/forms/select/option-relayout-modified-text.html`
- `fast/forms/select/select-typeahead-with-spacekey.html`
- `fast/forms/select/select-assign-null.html`
- `fast/forms/select/listbox-select-all.html`
- `fast/forms/select/customizable-select/button-or-datalist-in-select-usecounter.html`
- `fast/forms/select/customizable-select/input-in-select-usecounter.html`
- `fast/forms/select/customizable-select/allowed-select-descendants-console-message.html`
- `fast/forms/select/customizable-select/appearance-base-select-usecounter.html`
- `fast/forms/select/customizable-select/nested-select-console-message.html`
- `fast/forms/select/customizable-select/new-structure-in-appearance-auto.html`
- `fast/forms/select/select-overflow-baseline.html`
- `fast/forms/select/select-clientheight-large-size.html`
- `fast/forms/select/select-user-valid.html`
- `fast/forms/select/menulist-onchange-fired-with-key-up-down.html`
- `fast/forms/select/select-selection-reset-by-option-text.html`
- `fast/forms/select/select-baseline.html`
- `fast/forms/select/menulist-update-text-popup.html`
- `fast/forms/select/menulist-emptify-option.html`
- `fast/forms/select/select-list-box-with-height.html`
- `fast/forms/select/select-no-name.html`
- `fast/forms/select/select-cache-desynchronization.html`
- `fast/forms/select/select-reset.html`
- `fast/forms/select/popup-with-display-none-optgroup.html`
- `fast/forms/select/menulist-popup-crash.html`
- `fast/forms/select/select-set-length.html`
- `fast/forms/select/listbox-typeahead-greek.html`
- `fast/forms/select/listbox-drag-in-non-multiple.html`
- `fast/forms/select/menulist-dynamic-style-change.html`
- `fast/forms/select/option-in-optgroup-removal.html`
- `fast/forms/select/select-size.html`
- `fast/forms/select/menulist-restrict-line-height.html`
- `fast/forms/select/multiselect-in-listbox-via-keyboard.html`
- `fast/forms/select/listbox-disabled-scroll-no-onchange.html`
- `fast/forms/select/select-index-setter.html`
- `fast/forms/select/select-live-pseudo-selectors.html`
- `fast/forms/select/select-appearance-content-model-issues-usecounter.html`
- `fast/forms/select/select-double-onchange.html`
- `fast/forms/select/select-autofill-popover-preview.html`
- `fast/forms/select/length-not-overridden.html`
- `fast/forms/select/select-change-popup-to-listbox-in-event-handler.html`
- `fast/forms/select/select-replace-option.html`
- `fast/forms/select/click-size-zero-no-crash.html`
- `fast/forms/select/option-constructor-selected.html`
- `fast/forms/select/select-add-assertion.html`
- `fast/forms/select/menulist-no-renderer-for-unexpected-children.html`
- `fast/forms/select/select-script-onchange.html`
- `fast/forms/select/select-overflow-scroll.html`
- `fast/forms/select/menulist-narrow-width.html`
- `fast/forms/select/options-default-white-space.html`
- `fast/forms/select/listbox-clear-restore.html`
- `fast/forms/select/listbox-in-multi-column.html`
- `fast/forms/select/remove-element-from-within-focus-handler-crash.html`
- `fast/forms/select/option-dirtiness.html`
- `fast/forms/select/select-set-inner.html`
- `fast/forms/select/HTMLOptionElement_label02.html`
- `fast/forms/select/option-value-trim-html-spaces.html`
- `fast/forms/select/select-background-none.html`
- `fast/forms/select/selected-index-value.html`
- `fast/forms/select/select-set-length-optgroup.html`
- `fast/forms/select/option-change-single-selected.html`
- `fast/forms/select/option-script.html`
- `fast/forms/select/select-autofill-scroll-oracle.html`
- `fast/forms/select/listbox-onchange.html`
- `fast/forms/select/select-element-item-argument.html`
- `fast/forms/select/select-remove-option-single.html`
- `fast/forms/select/ignore-keydown-with-modifiers.html`
- `fast/forms/select/select-appearance.html`
- `fast/forms/select/hidden-listbox.html`
- `fast/forms/select/add-selected-option.html`
- `fast/forms/select/remove-option.html`
- `fast/forms/select/menulist-submit-without-selection.html`
- `fast/forms/select/select-open-pseudo.html`
- `fast/forms/select/menulist-disabled-selected-option.html`
- `fast/forms/select/select-change-popup-to-listbox-roundtrip.html`
- `fast/forms/select/menulist-disabled-option.html`
- `fast/forms/select/select-remove-option.html`
- `fast/forms/select/optgroup-clicking.html`
- `fast/forms/select/listbox-oninput-fired.html`
- `fast/forms/select/change-multiple-preserve-selection.html`
- `fast/forms/select/styling-option-checked.html`
- `fast/forms/select/selected-index-preserved-when-option-text-changes.html`
- `fast/forms/select/option-strip-unicode-spaces.html`
- `fast/forms/select/listbox-with-display-none-option.html`
- `fast/forms/select/select-out-of-bounds-index.html`
- `fast/forms/select/multiselect-in-listbox-mouse-release-outside.html`
- `fast/forms/select/popup-closes-on-blur.html`
- `fast/forms/select/select-change-popup-to-listbox.html`
- `fast/forms/select/option-value-and-label.html`
- `fast/forms/select/select-empty-optgroup-crash.html`
- `fast/forms/select/menulist-change-event-with-reset-blur.html`
- `fast/forms/select/options-indexed-properties.html`
- `fast/forms/select/select-selectedOptions.html`
- `fast/forms/select/select-disabled.html`
- `fast/forms/select/option-prototype.html`
- `fast/forms/select/menulist-appearance-basic.html`
- `fast/forms/select/select-multiple-elements-with-mouse-drag.html`
- `fast/forms/select/select-change-listbox-to-popup.html`
- `fast/forms/select/appearance-menulist-crash.html`
- `fast/forms/select/select-change-layout-object-crash.html`
- `fast/forms/select/HTMLOptionElement_label04.html`
- `fast/forms/select/select-clientheight-with-multiple-attr.html`
- `fast/forms/select/collection-setter-getter.html`
- `fast/forms/select/menulist-contenteditable.html`
- `fast/forms/select/select-appearance-multiple.html`
- `fast/forms/select/menulist-selection-reset.html`
- `fast/forms/select/003.html`
- `fast/forms/select/option-label-trim-html-spaces.html`
- `fast/forms/select/listbox-click-on-scrollbar.html`
- `fast/forms/select/multiselect-in-listbox-keyboard-focusring.html`
- `fast/forms/select/listbox-nooverlay-scrollbar.html`
- `fast/forms/select/listbox-drag-in-from-outside.html`
- `fast/forms/select/select-list-box-mouse-focus.html`
- `fast/forms/select/select-state-restore.html`
- `fast/forms/select/menulist-remove-option-onchange.html`
- `fast/forms/select/option-defaultselected.html`
- `fast/forms/select/listbox-width-change.html`
- `fast/forms/select/004.html`
- `fast/forms/select/listbox-appearance-separator.html`
- `fast/forms/select/listbox-appearance-basic.html`
- `fast/forms/select/listbox-scroll-after-options-removed.html`
- `fast/forms/select/listbox-selection-2.html`
- `fast/forms/select/select-add.html`
- `fast/forms/select/select-overflow-scroll-inherited.html`
- `fast/forms/select/select-listbox-multiple-no-focusring.html`
- `fast/forms/select/option-innertext.html`
- `fast/forms/select/HTMLOptionElement_selected.html`
- `fast/forms/select/menulist-popup-item-style.html`
- `fast/forms/select/option-value-and-label-changed-by-js.html`
- `fast/forms/select/menulist-separator-painting.html`
- `fast/forms/select/select-typeahead-crash.html`
- `fast/forms/select/select-selectedIndex-noAnchorIndex-crash.html`
- `fast/forms/select/optgroup-disabled.html`
- `fast/forms/select/select-popup-close-no-crash.html`
- `fast/forms/select/select-namedItem.html`
- `fast/forms/select/select-with-display-none-options.html`
- `fast/forms/select/select-listbox-focus-displaynone.html`
- `fast/forms/select/select-multiple-elements-with-mouse-drag-with-options-less-than-size.html`
- `fast/forms/select/select-align.html`
- `fast/forms/select/select-width-font-change.html`
- `fast/forms/select/menulist-field-sizing-autofill.html`
- `fast/forms/select/select-selectedIndex-bug-12942.html`
- `fast/forms/select/listbox-deselect-scroll.html`
- `fast/forms/select/listbox-line-height.html`
- `fast/forms/select/select-empty-option-height.html`
- `fast/forms/select/options-collection-detached.html`
- `fast/forms/select/listbox-intrinsic-min-width-applies-with-fixed-width.html`
- `fast/forms/select/listbox-typeahead-empty.html`
- `fast/forms/select/select-text-transform.html`
- `fast/forms/select/selectlist-minsize.html`
- `fast/forms/select/menulist-type-ahead-find-original-item.html`
- `fast/forms/select/menulist-no-renderer-onmousedown.html`
- `fast/forms/select/select-multiple-keyoperation.html`
- `fast/forms/select/select-selected.html`
- `fast/forms/select/set-option-index-text.html`
- `fast/forms/select/listbox-select-reset.html`
- `fast/forms/select/options-collection-set-string-length.html`
- `fast/forms/select/menulist-oninput-fired.html`
- `fast/forms/select/selected-false.html`
- `fast/forms/select/menulist-baseline-with-emoji.html`
- `fast/forms/select/exceptions.html`
- `fast/forms/select/listbox-group-indent.html`
- `fast/forms/select/select-max-length.html`
- `fast/forms/select/option-mouseevents.html`
- `fast/forms/select/select-reset-multiple-selections-4-single-selection.html`
- `fast/forms/select/select-accesskey-change-event.html`
- `fast/forms/select/multiple-selected-options-innerHTML.html`
- `fast/forms/select/select-accesskey.html`
- `fast/forms/select/select-popup-pagekeys.html`
- `fast/forms/select/select-type-ahead-list-box-no-selection.html`
- `fast/forms/select/select-validation-assertion.html`
- `fast/forms/select/setting-to-invalid-value.html`
- `fast/forms/select/select-percent-width.html`
- `fast/forms/select/intrinsic-min-width-applies-with-fixed-width.html`
- `fast/forms/select/select-show-picker.html`
- `fast/forms/select/listbox-height-with-before.html`
- `fast/forms/select/select-empty-list.html`
- `fast/forms/select/select-selectedIndex-multiple.html`
- `fast/forms/select/HTMLOptionElement_selected2.html`
- `fast/forms/select/select-initial-position.html`
- `fast/forms/select/optgroup-rendering.html`
- `fast/forms/select/listbox-focusable-items.html`
- `fast/forms/select/menulist-popup-mutation-crash.html`
- `fast/forms/select/listbox-scroll-to-selection.html`
- `fast/forms/select/menulist-type-ahead-find.html`
- `fast/forms/select/selected-index-assert.html`
- `fast/forms/select/option-selecting.html`
- `fast/forms/select/select-option-accesskey-crash.html`
- `fast/forms/select/select-change-type-on-focus.html`
- `fast/forms/select/select-selectedIndex.html`
- `fast/forms/select/select-ask-for-reset.html`
- `fast/forms/select/select-value-null.html`
- `fast/forms/select/select-size-invalid.html`
- `fast/forms/select/menulist-style-color.html`
- `fast/forms/select/select-type-ahead-non-latin.html`
- `fast/forms/select/select-dirty-parent-pref-widths.html`
- `fast/forms/select/option-display-none-computed-style.html`
- `fast/forms/select/listbox-hit-test-zoomed.html`
- `fast/forms/select/select-appearance-none-usecounter.html`
- `fast/forms/select/listbox-clip.html`
- `fast/forms/select/menulist-popup-outside-viewport.html`
- `fast/forms/select/menulist-width-change.html`
- `fast/forms/select/select-generated-content.html`
- `fast/forms/select/listbox-typeahead-cyrillic.html`
- `fast/forms/select/select-empty-optgroup.html`
- `fast/forms/select/HTMLOptionElement_selected3.html`
- `fast/forms/select/select-change-type-on-mousedown-focus.html`
- `fast/forms/select/listbox-disabled-no-autoscroll.html`
- `fast/forms/select/listbox-overlay-scrollbar.html`
- `fast/forms/select/listbox-typeahead-scroll.html`
- `fast/forms/select/listbox-tap-input-change-event.html`
- `fast/forms/select/select-popover-usecounter.html`
- `fast/forms/select/menulist-no-overflow.html`
- `fast/forms/select/select-change-listbox-to-popup-roundtrip.html`
- `fast/forms/select/menulist-focusable-items.html`

</details>

### Security review: Passed

- Memory and script safety look fine: no new parsing of untrusted input, no IPC, nothing cross-origin.
- The clear and remove-a-file algorithms run script (beforeinput, input, change) only from a default event handler on a trusted click or key, never during style or layout; after beforeinput they re-check that the button is shown, or that the file is still in the list, and every object they touch is garbage-collected and held on the stack.
- The file list is rebuilt in the user agent shadow tree only from SetFiles, the multiple and clearable attributes, focus, blur and the arrow keys; DisabledAttributeChanged, which can run while a fieldset's descendants are walked, only restyles the remove buttons.
- The style callbacks only read the host's state and the clear button's computed style.
- The StyleResolver change only keeps collecting outer-scope rules for elements in a ::file-item's shadow tree, behind the flag.
- Writer's finding: a page can style ::file-item and replace a remove button's `content` with any string, so it can draw text beside or over a real file's name, and the forced ellipsis can be bypassed (overflow, white-space and others aren't locked).
- Independent review: ok, with conditions.
- A page can draw any text or image in a ::file-item (its ::before/::after, its content, or its remove button's content), beside or in place of the real name, and can cut a name off with no ellipsis.
- That adds no new power: a page can already make the file control show any name by setting input.files to files it made, draw text in the control with input[type=file]::before, or replace the control with its own; the names a file control draws are not a trusted record of what the user picked, the OS file picker is.
- The remove and clear buttons act only on trusted input, behind a cancelable beforeinput, and can only remove files, never add one or open the picker.
- Conditions: (1) the html.css comment now says the !important only matches the control's own rule (done); (2) the spec's Security and privacy considerations should say drawn names and ::file-list/::file-item are author-stylable presentation, not a trusted indicator (done in the spec, d41dc69).

Ran 2026-12-25 05:21 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Pending**

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/clearable-attribute`.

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
