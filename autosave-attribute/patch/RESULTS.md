# The `autosave` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

145/169 proposal tests; web_tests: 6 tests ran as expected, 6 didn't: New failures: wpt_internal/autosave-attribute/stale.html, wpt_internal/autosave-attribute/saving.html, wpt_internal/autosave-attribute/restore-timing.html, wpt_internal/autosave-attribute/exclusions.html, wpt_internal/autosave-attribute/keys.html, wpt_internal/autosave-attribute/restore-values.html

Ran 2026-12-25 05:21 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

24 tests: 12 passed, 1 skipped, 11 failed.

#### Didn't pass or didn't run

- `autosave-attribute/tests/exclusions.html`: **failed** (30/32 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a control with the invalid autocomplete value &quot;cc-foo&quot; is saved
  assert_array_equals: the autofill field name of a control with the invalid value &quot;cc-foo&quot; is &quot;on&quot; in a form without autocomplete=off, so it should be saved (#saveable-controls) expected property 0 to be &quot;x&quot; but got &quot;&quot; (expected array [&quot;x&quot;, &quot;saved&quot;] got [&quot;&quot;, &quot;saved&quot;])
  FAIL  a control with the invalid autocomplete value &quot;shipping off&quot; is saved
  assert_array_equals: the autofill field name of a control with the invalid value &quot;shipping off&quot; is &quot;on&quot; in a form without autocomplete=off, so it should be saved (#saveable-controls) expected property 0 to be &quot;x&quot; but got &quot;&quot; (expected array [&quot;x&quot;, &quot;saved&quot;] got [&quot;&quot;, &quot;saved&quot;])</pre>

  </details>
- `autosave-attribute/tests/keys.html`: **failed** (11/12 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a frame embedded by another site has drafts of its own
  assert_equals: the same origin as a top-level page should not get the draft its third-party frame saved: &quot;a third-party iframe gets separate drafts on each top-level site&quot; (#security-privacy) expected &quot;&quot; but got &quot;third party&quot;</pre>

  </details>
- `autosave-attribute/tests/restore-timing.html`: **failed** (11/12 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  going back to a page, the draft is still the value after the page has loaded
  assert_equals: after the page has loaded, the draft should still be the value: a user agent that restores persisted user state from session history &quot;must do so before it restores a draft, so the draft ... wins&quot; (#other-restoration) expected &quot;from the draft&quot; but got &quot;from history&quot;</pre>

  </details>
- `autosave-attribute/tests/saving.html`: **failed** (8/23 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  type=text is saved
  assert_equals: an input whose type attribute is in the text state should be a saveable control (#saveable-controls) expected &quot;text&quot; but got &quot;&quot;
  FAIL  type=search is saved
  assert_equals: an input whose type attribute is in the search state should be a saveable control (#saveable-controls) expected &quot;search&quot; but got &quot;&quot;
  FAIL  type=tel is saved
  assert_equals: an input whose type attribute is in the tel state should be a saveable control (#saveable-controls) expected &quot;+1 555 0100&quot; but got &quot;&quot;
  FAIL  type=url is saved
  assert_equals: an input whose type attribute is in the url state should be a saveable control (#saveable-controls) expected &quot;https://example.com/&quot; but got &quot;&quot;
  FAIL  type=email is saved
  assert_equals: an input whose type attribute is in the email state should be a saveable control (#saveable-controls) expected &quot;ada@example.com&quot; but got &quot;&quot;
  FAIL  type=date is saved
  assert_equals: an input whose type attribute is in the date state should be a saveable control (#saveable-controls) expected &quot;2026-12-22&quot; but got &quot;&quot;
  FAIL  type=month is saved
  assert_equals: an input whose type attribute is in the month state should be a saveable control (#saveable-controls) expected &quot;2026-12&quot; but got &quot;&quot;
  FAIL  type=week is saved
  assert_equals: an input whose type attribute is in the week state should be a saveable control (#saveable-controls) expected &quot;2026-W52&quot; but got &quot;&quot;
  FAIL  type=time is saved
  assert_equals: an input whose type attribute is in the time state should be a saveable control (#saveable-controls) expected &quot;13:45&quot; but got &quot;&quot;
  FAIL  type=datetime-local is saved
  assert_equals: an input whose type attribute is in the datetime-local state should be a saveable control (#saveable-controls) expected &quot;2026-12-22T13:45&quot; but got &quot;&quot;
  FAIL  type=number is saved
  assert_equals: an input whose type attribute is in the number state should be a saveable control (#saveable-controls) expected &quot;42&quot; but got &quot;&quot;
  FAIL  type=range is saved
  assert_equals: an input whose type attribute is in the range state should be a saveable control (#saveable-controls) expected &quot;7&quot; but got &quot;5&quot;
  FAIL  type=color is saved
  assert_equals: an input whose type attribute is in the color state should be a saveable control (#saveable-controls) expected &quot;#336699&quot; but got &quot;#000000&quot;
  FAIL  changes made by script, with no events, are saved
  assert_array_equals: a value, checkedness, or selectedness changed by script should set the pending flag (#saving), and the setters set the dirty flags, so the controls are changed (#saveable-controls) expected property 0 to be &quot;set&quot; but got &quot;&quot; (expected array [&quot;set&quot;, true, &quot;y&quot;, &quot;q&quot;, &quot;set too&quot;] got [&quot;&quot;, false, &quot;x&quot;, &quot;&quot;, &quot;&quot;])
  FAIL  saving a form with no changed control removes its draft
  assert_equals: saving a form with no changed saveable control should remove its draft: &quot;If entries is empty, then remove store[key]&quot; (#saving, step 7) expected &quot;&quot; but got &quot;draft&quot;</pre>

  </details>
- `autosave-attribute/tests/stale.html`: **failed** (5/10 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a draft is restored when the page&#39;s values have not changed
  assert_array_equals: when the page gives every control the value it had when the draft was saved, the whole draft is restored (#stale-values) expected property 2 to be &quot;guide&quot; but got &quot;news&quot; (expected array [&quot;Old title!&quot;, &quot;Old body!&quot;, &quot;guide&quot;, &quot;mine&quot;] got [&quot;Old title!&quot;, &quot;Old body!&quot;, &quot;news&quot;, &quot;mine&quot;])
  FAIL  an input whose value attribute the server changed keeps the new value
  assert_array_equals: a control whose page value differs from the one in the draft should keep the value the page gave it; the others are restored (#stale-values) expected property 2 to be &quot;guide&quot; but got &quot;news&quot; (expected array [&quot;New title&quot;, &quot;Old body!&quot;, &quot;guide&quot;, &quot;mine&quot;] got [&quot;New title&quot;, &quot;Old body!&quot;, &quot;news&quot;, &quot;mine&quot;])
  FAIL  a textarea whose content the server changed keeps the new content
  assert_array_equals: a textarea&#39;s page value is its child text content (#saveable-controls) expected property 2 to be &quot;guide&quot; but got &quot;news&quot; (expected array [&quot;Old title!&quot;, &quot;New body&quot;, &quot;guide&quot;, &quot;mine&quot;] got [&quot;Old title!&quot;, &quot;New body&quot;, &quot;news&quot;, &quot;mine&quot;])
  FAIL  a control the server now fills in keeps the server&#39;s value
  assert_array_equals: a control that had no value attribute has the empty string as its page value, so a value attribute added later is a change (#saveable-controls) expected property 2 to be &quot;guide&quot; but got &quot;news&quot; (expected array [&quot;Old title!&quot;, &quot;Old body!&quot;, &quot;guide&quot;, &quot;from the server&quot;] got [&quot;Old title!&quot;, &quot;Old body!&quot;, &quot;news&quot;, &quot;from the server&quot;])
  FAIL  an entry that was dropped because the page&#39;s value changed is not saved again
  assert_array_equals: precondition: the title&#39;s entry was dropped, and the others were restored (#stale-values) expected property 2 to be &quot;guide&quot; but got &quot;news&quot; (expected array [&quot;New title&quot;, &quot;Old body!&quot;, &quot;guide&quot;, &quot;mine&quot;] got [&quot;New title&quot;, &quot;Old body!&quot;, &quot;news&quot;, &quot;mine&quot;])</pre>

  </details>
- `wpt_internal/autosave-attribute/stale.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a draft is restored when the page&#39;s values have not changed
    assert_array_equals: when the page gives every control the value it had when the draft was saved, the whole draft is restored (#stale-values) expected property 0 to be &quot;Old title!&quot; but got &quot;!Old title&quot; (expected array [&quot;Old title!&quot;, &quot;Old body!&quot;, &quot;guide&quot;, &quot;mine&quot;] got [&quot;!Old title&quot;, &quot;!Old body&quot;, &quot;news&quot;, &quot;mine&quot;])
  [FAIL] an input whose value attribute the server changed keeps the new value
    assert_array_equals: a control whose page value differs from the one in the draft should keep the value the page gave it; the others are restored (#stale-values) expected property 1 to be &quot;Old body!&quot; but got &quot;!Old body&quot; (expected array [&quot;New title&quot;, &quot;Old body!&quot;, &quot;guide&quot;, &quot;mine&quot;] got [&quot;New title&quot;, &quot;!Old body&quot;, &quot;news&quot;, &quot;mine&quot;])
  [FAIL] a textarea whose content the server changed keeps the new content
    assert_array_equals: a textarea&#39;s page value is its child text content (#saveable-controls) expected property 0 to be &quot;Old title!&quot; but got &quot;!Old title&quot; (expected array [&quot;Old title!&quot;, &quot;New body&quot;, &quot;guide&quot;, &quot;mine&quot;] got [&quot;!Old title&quot;, &quot;New body&quot;, &quot;news&quot;, &quot;mine&quot;])
  [FAIL] a select whose selected option the server changed keeps the new option
    assert_array_equals: a select&#39;s page value is the values of its options with a selected attribute (#saveable-controls) expected property 0 to be &quot;Old title!&quot; but got &quot;!Old title&quot; (expected array [&quot;Old title!&quot;, &quot;Old body!&quot;, &quot;review&quot;, &quot;mine&quot;] got [&quot;!Old title&quot;, &quot;!Old body&quot;, &quot;review&quot;, &quot;mine&quot;])
  [FAIL] a control the server now fills in keeps the server&#39;s value
    assert_array_equals: a control that had no value attribute has the empty string as its page value, so a value attribute added later is a change (#saveable-controls) expected property 0 to be &quot;Old title!&quot; but got &quot;!Old title&quot; (expected array [&quot;Old title!&quot;, &quot;Old body!&quot;, &quot;guide&quot;, &quot;from the server&quot;] got [&quot;!Old title&quot;, &quot;!Old body&quot;, &quot;news&quot;, &quot;from the server&quot;])
  [FAIL] a checkbox and an input that the user changed back keep the values the server now gives them
    assert_array_equals: precondition: the user changed a and b, and changed them back expected property 0 to be &quot;old&quot; but got &quot;dold&quot; (expected array [&quot;old&quot;, false] got [&quot;dold&quot;, false])
  [FAIL] an entry that was dropped because the page&#39;s value changed is not saved again
    assert_array_equals: precondition: the title&#39;s entry was dropped, and the others were restored (#stale-values) expected property 1 to be &quot;Old body!&quot; but got &quot;!Old body&quot; (expected array [&quot;New title&quot;, &quot;Old body!&quot;, &quot;guide&quot;, &quot;mine&quot;] got [&quot;New title&quot;, &quot;!Old body&quot;, &quot;news&quot;, &quot;mine&quot;])</pre>

  </details>
- `wpt_internal/autosave-attribute/saving.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] type=text is saved
    assert_equals: an input whose type attribute is in the text state should be a saveable control (#saveable-controls) expected &quot;text&quot; but got &quot;&quot;
  [FAIL] type=search is saved
    assert_equals: an input whose type attribute is in the search state should be a saveable control (#saveable-controls) expected &quot;search&quot; but got &quot;&quot;
  [FAIL] type=tel is saved
    assert_equals: an input whose type attribute is in the tel state should be a saveable control (#saveable-controls) expected &quot;+1 555 0100&quot; but got &quot;&quot;
  [FAIL] type=url is saved
    assert_equals: an input whose type attribute is in the url state should be a saveable control (#saveable-controls) expected &quot;https://example.com/&quot; but got &quot;&quot;
  [FAIL] type=email is saved
    assert_equals: an input whose type attribute is in the email state should be a saveable control (#saveable-controls) expected &quot;ada@example.com&quot; but got &quot;&quot;
  [FAIL] type=date is saved
    assert_equals: an input whose type attribute is in the date state should be a saveable control (#saveable-controls) expected &quot;2026-12-22&quot; but got &quot;&quot;
  [FAIL] type=month is saved
    assert_equals: an input whose type attribute is in the month state should be a saveable control (#saveable-controls) expected &quot;2026-12&quot; but got &quot;&quot;</pre>

  </details>
- `wpt_internal/autosave-attribute/restore-timing.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] going back to a page, the draft is still the value after the page has loaded
    assert_equals: after the page has loaded, the draft should still be the value: a user agent that restores persisted user state from session history &quot;must do so before it restores a draft, so the draft ... wins&quot; (#other-restoration) expected &quot;from the draft&quot; but got &quot;from history&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/autosave-attribute/exclusions.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a control with the invalid autocomplete value &quot;cc-foo&quot; is saved
    assert_array_equals: the autofill field name of a control with the invalid value &quot;cc-foo&quot; is &quot;on&quot; in a form without autocomplete=off, so it should be saved (#saveable-controls) expected property 0 to be &quot;x&quot; but got &quot;&quot; (expected array [&quot;x&quot;, &quot;saved&quot;] got [&quot;&quot;, &quot;saved&quot;])
  [FAIL] a control with the invalid autocomplete value &quot;shipping off&quot; is saved
    assert_array_equals: the autofill field name of a control with the invalid value &quot;shipping off&quot; is &quot;on&quot; in a form without autocomplete=off, so it should be saved (#saveable-controls) expected property 0 to be &quot;x&quot; but got &quot;&quot; (expected array [&quot;x&quot;, &quot;saved&quot;] got [&quot;&quot;, &quot;saved&quot;])
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/autosave-attribute/keys.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a frame embedded by another site has drafts of its own
    assert_equals: the same origin as a top-level page should not get the draft its third-party frame saved: &quot;a third-party iframe gets separate drafts on each top-level site&quot; (#security-privacy) expected &quot;&quot; but got &quot;third party&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/autosave-attribute/restore-values.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] restored values are sanitized as the value setter does
    assert_equals: an email input should strip the spaces, as the value setter sanitizes (#restoring, step 12.4.2) expected &quot;ada@example.com&quot; but got &quot;ada@examplecom&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/autosave-attribute/manual/persistence-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>12 passed</summary>

- `autosave-attribute/tests/clearing.html` (15/15 subtests)
- `autosave-attribute/tests/idl.html` (10/10 subtests)
- `autosave-attribute/tests/late-controls.html` (21/21 subtests)
- `autosave-attribute/tests/recommendations.optional.html` (2/2 subtests)
- `autosave-attribute/tests/restore-values.html` (20/20 subtests)
- `autosave-attribute/tests/restore.html` (12/12 subtests)
- `wpt_internal/autosave-attribute/recommendations.optional.html`
- `wpt_internal/autosave-attribute/edge-cases.html`
- `wpt_internal/autosave-attribute/restore.html`
- `wpt_internal/autosave-attribute/clearing.html`
- `wpt_internal/autosave-attribute/idl.html`
- `wpt_internal/autosave-attribute/late-controls.html`

</details>

### Memory safety: Not passed

295 tests ran as expected, 9 didn't: 3 of them also fail without the feature. New failures: wpt_internal/autosave-attribute/keys.html, wpt_internal/autosave-attribute/stale.html, wpt_internal/autosave-attribute/exclusions.html, wpt_internal/autosave-attribute/saving.html, wpt_internal/autosave-attribute/restore-values.html, wpt_internal/autosave-attribute/restore-timing.html

Ran 2026-12-25 05:21 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

311 tests: 293 passed, 7 skipped, 2 expected failures, 3 known failures, 6 failed.

#### Didn't pass or didn't run

- `wpt_internal/autosave-attribute/restore-timing.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] going back to a page, the draft is still the value after the page has loaded
    assert_equals: after the page has loaded, the draft should still be the value: a user agent that restores persisted user state from session history &quot;must do so before it restores a draft, so the draft ... wins&quot; (#other-restoration) expected &quot;from the draft&quot; but got &quot;from history&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/autosave-attribute/saving.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] type=text is saved
    assert_equals: an input whose type attribute is in the text state should be a saveable control (#saveable-controls) expected &quot;text&quot; but got &quot;&quot;
  [FAIL] type=search is saved
    assert_equals: an input whose type attribute is in the search state should be a saveable control (#saveable-controls) expected &quot;search&quot; but got &quot;&quot;
  [FAIL] type=tel is saved
    assert_equals: an input whose type attribute is in the tel state should be a saveable control (#saveable-controls) expected &quot;+1 555 0100&quot; but got &quot;&quot;
  [FAIL] type=url is saved
    assert_equals: an input whose type attribute is in the url state should be a saveable control (#saveable-controls) expected &quot;https://example.com/&quot; but got &quot;&quot;
  [FAIL] type=email is saved
    assert_equals: an input whose type attribute is in the email state should be a saveable control (#saveable-controls) expected &quot;ada@example.com&quot; but got &quot;&quot;
  [FAIL] type=date is saved
    assert_equals: an input whose type attribute is in the date state should be a saveable control (#saveable-controls) expected &quot;2026-12-22&quot; but got &quot;&quot;
  [FAIL] type=month is saved
    assert_equals: an input whose type attribute is in the month state should be a saveable control (#saveable-controls) expected &quot;2026-12&quot; but got &quot;&quot;</pre>

  </details>
- `wpt_internal/autosave-attribute/exclusions.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a control with the invalid autocomplete value &quot;cc-foo&quot; is saved
    assert_array_equals: the autofill field name of a control with the invalid value &quot;cc-foo&quot; is &quot;on&quot; in a form without autocomplete=off, so it should be saved (#saveable-controls) expected property 0 to be &quot;x&quot; but got &quot;&quot; (expected array [&quot;x&quot;, &quot;saved&quot;] got [&quot;&quot;, &quot;saved&quot;])
  [FAIL] a control with the invalid autocomplete value &quot;shipping off&quot; is saved
    assert_array_equals: the autofill field name of a control with the invalid value &quot;shipping off&quot; is &quot;on&quot; in a form without autocomplete=off, so it should be saved (#saveable-controls) expected property 0 to be &quot;x&quot; but got &quot;&quot; (expected array [&quot;x&quot;, &quot;saved&quot;] got [&quot;&quot;, &quot;saved&quot;])
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/autosave-attribute/stale.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a draft is restored when the page&#39;s values have not changed
    assert_array_equals: when the page gives every control the value it had when the draft was saved, the whole draft is restored (#stale-values) expected property 0 to be &quot;Old title!&quot; but got &quot;!Old title&quot; (expected array [&quot;Old title!&quot;, &quot;Old body!&quot;, &quot;guide&quot;, &quot;mine&quot;] got [&quot;!Old title&quot;, &quot;!Old body&quot;, &quot;news&quot;, &quot;mine&quot;])
  [FAIL] an input whose value attribute the server changed keeps the new value
    assert_array_equals: a control whose page value differs from the one in the draft should keep the value the page gave it; the others are restored (#stale-values) expected property 1 to be &quot;Old body!&quot; but got &quot;!Old body&quot; (expected array [&quot;New title&quot;, &quot;Old body!&quot;, &quot;guide&quot;, &quot;mine&quot;] got [&quot;New title&quot;, &quot;!Old body&quot;, &quot;news&quot;, &quot;mine&quot;])
  [FAIL] a textarea whose content the server changed keeps the new content
    assert_array_equals: a textarea&#39;s page value is its child text content (#saveable-controls) expected property 0 to be &quot;Old title!&quot; but got &quot;!Old title&quot; (expected array [&quot;Old title!&quot;, &quot;New body&quot;, &quot;guide&quot;, &quot;mine&quot;] got [&quot;!Old title&quot;, &quot;New body&quot;, &quot;news&quot;, &quot;mine&quot;])
  [FAIL] a select whose selected option the server changed keeps the new option
    assert_array_equals: a select&#39;s page value is the values of its options with a selected attribute (#saveable-controls) expected property 0 to be &quot;Old title!&quot; but got &quot;!Old title&quot; (expected array [&quot;Old title!&quot;, &quot;Old body!&quot;, &quot;review&quot;, &quot;mine&quot;] got [&quot;!Old title&quot;, &quot;!Old body&quot;, &quot;review&quot;, &quot;mine&quot;])
  [FAIL] a control the server now fills in keeps the server&#39;s value
    assert_array_equals: a control that had no value attribute has the empty string as its page value, so a value attribute added later is a change (#saveable-controls) expected property 0 to be &quot;Old title!&quot; but got &quot;!Old title&quot; (expected array [&quot;Old title!&quot;, &quot;Old body!&quot;, &quot;guide&quot;, &quot;from the server&quot;] got [&quot;!Old title&quot;, &quot;!Old body&quot;, &quot;news&quot;, &quot;from the server&quot;])
  [FAIL] a checkbox and an input that the user changed back keep the values the server now gives them
    assert_array_equals: precondition: the user changed a and b, and changed them back expected property 0 to be &quot;old&quot; but got &quot;dold&quot; (expected array [&quot;old&quot;, false] got [&quot;dold&quot;, false])
  [FAIL] an entry that was dropped because the page&#39;s value changed is not saved again
    assert_array_equals: precondition: the title&#39;s entry was dropped, and the others were restored (#stale-values) expected property 1 to be &quot;Old body!&quot; but got &quot;!Old body&quot; (expected array [&quot;New title&quot;, &quot;Old body!&quot;, &quot;guide&quot;, &quot;mine&quot;] got [&quot;New title&quot;, &quot;!Old body&quot;, &quot;news&quot;, &quot;mine&quot;])</pre>

  </details>
- `wpt_internal/autosave-attribute/restore-values.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] restored values are sanitized as the value setter does
    assert_equals: an email input should strip the spaces, as the value setter sanitizes (#restoring, step 12.4.2) expected &quot;ada@example.com&quot; but got &quot;ada@examplecom&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/autosave-attribute/keys.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a frame embedded by another site has drafts of its own
    assert_equals: the same origin as a top-level page should not get the draft its third-party frame saved: &quot;a third-party iframe gets separate drafts on each top-level site&quot; (#security-privacy) expected &quot;&quot; but got &quot;third party&quot;
  Harness: the test ran to completion.</pre>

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
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-02.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402450E38 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT PASS.
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-placeholder-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-select-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/file-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/event-select-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/disabled-click-picker-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/autosave-attribute/manual/persistence-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/selection-pointer.html`: **skipped**. Chromium's TestExpectations skips it: Disable top flakes trigger step failure on builders (`crbug.com/1386214 [ Win ] external/wpt/html/semantics/forms/the-input-element/selection-pointer.html [ Skip Timeout ]`)

<details markdown="1"><summary>293 passed</summary>

- `external/wpt/html/semantics/forms/the-input-element/image-click-form-data.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-add-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/password-delete-space.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/disabled-file-input-click-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/image01.html`
- `external/wpt/html/semantics/forms/the-input-element/color.window.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-float.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepup.html`
- `external/wpt/html/semantics/forms/the-input-element/time-datalist-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-value.html`
- `external/wpt/html/semantics/forms/the-input-element/checked.xhtml`
- `external/wpt/html/semantics/forms/the-input-element/image-width-height.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/radio-input-cancel.html`
- `external/wpt/html/semantics/forms/the-input-element/range-2.html`
- `external/wpt/html/semantics/forms/the-input-element/required_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/email.html`
- `external/wpt/html/semantics/forms/the-input-element/input-form-detach-style-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/invalid-datalist-options-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update-no-value.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-02.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/range-restore-oninput-onchange-event.https.html`
- `external/wpt/html/semantics/forms/the-input-element/input-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/date-readonly-keyboard.html`
- `external/wpt/html/semantics/forms/the-input-element/change-to-empty-value.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/email-value-idn.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime.html`
- `external/wpt/html/semantics/forms/the-input-element/reset.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/number.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-disabled-readonly.html`
- `external/wpt/html/semantics/forms/the-input-element/time-2.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/radio-double-activate-pseudo.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-05.html`
- `external/wpt/html/semantics/forms/the-input-element/dynamic-value-update.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/number-lang-change.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-attempt-focus-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/files.html`
- `external/wpt/html/semantics/forms/the-input-element/range-touch-events-without-touches-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/type-change-text-to-file-to-text.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/selection-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/range-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden-charset-case-sensitive.html`
- `external/wpt/html/semantics/forms/the-input-element/change-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-same-type.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/input-step-realignment.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute_v_flag.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-trailing-zeros.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-dirty-flag.html`
- `external/wpt/html/semantics/forms/the-input-element/range.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-user-gesture.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-remove-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-untrusted-event.html`
- `external/wpt/html/semantics/forms/the-input-element/number-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-duplicate-id-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-nan.html`
- `external/wpt/html/semantics/forms/the-input-element/search_input.html`
- `external/wpt/html/semantics/forms/the-input-element/large-step-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/week.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch.window.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-activation.window.html`
- `external/wpt/html/semantics/forms/the-input-element/input-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-number-rtl-invalid-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/file-input-reset-shared-file-list.html`
- `external/wpt/html/semantics/forms/the-input-element/selection.html`
- `external/wpt/html/semantics/forms/the-input-element/input-height.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-checked.html`
- `external/wpt/html/semantics/forms/the-input-element/range-setattribute-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/number-constraint-validation.html`
- `external/wpt/html/semantics/forms/the-input-element/month.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/radio-keyboard-navigation-order.html`
- `external/wpt/html/semantics/forms/the-input-element/email-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/text.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validity.html`
- `external/wpt/html/semantics/forms/the-input-element/input-text-overflow-ellipsis-scroll.html`
- `external/wpt/html/semantics/forms/the-input-element/url.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focused-and-scrolled-into-view.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-first-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-04.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-focusable-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/telephone.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/input-disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/button.html`
- `external/wpt/html/semantics/forms/the-input-element/input-labels.html`
- `external/wpt/html/semantics/forms/the-input-element/auto-direction-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-null.html`
- `external/wpt/html/semantics/forms/the-input-element/input-willvalidate.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-morphed.html`
- `external/wpt/html/semantics/forms/the-input-element/range-drag-after-selection.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-during-activation-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-03.html`
- `external/wpt/html/semantics/forms/the-input-element/color-attributes.window.html`
- `external/wpt/html/semantics/forms/the-input-element/input-whitespace.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-prevented-default.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/range-option-value-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/radio.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validationmessage.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password-when-parent-has-spellcheck-attr-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/valueMode-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-defaultIndeterminate.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/time.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-added-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-list.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-crlf.html`
- `external/wpt/html/semantics/forms/the-input-element/cloning-steps.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-multiple-selected.html`
- `external/wpt/html/semantics/forms/the-input-element/minlength.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-does-not-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-being-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/number-renders-even-if-invalid-typed.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-file-to-text-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/number-does-not-render-if-invalid-value.html`
- `external/wpt/html/semantics/forms/the-input-element/clone.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-nonexistent.html`
- `external/wpt/html/semantics/forms/the-input-element/date-time-with-trusted-types.html`
- `external/wpt/html/semantics/forms/the-input-element/default-type.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-reentrant-blur.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/range-remove-on-mousedown.html`
- `external/wpt/html/semantics/forms/the-input-element/color.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-cross-origin-iframe.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-submit.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/type-change-in-keypress-listener.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-disconnected-group-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/password.html`
- `external/wpt/html/semantics/forms/the-input-element/number-invalid-scientific-key-events.html`
- `external/wpt/html/semantics/forms/the-input-element/input-seconds-leading-zeroes.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change.html`
- `external/wpt/html/semantics/forms/the-input-element/input-importNode-to-detached-document-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-button.html`
- `external/wpt/html/semantics/forms/the-input-element/date.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/time-focus-dynamic-value-change.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength-number.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-groupname-case.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner-reset.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-cr.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/input-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-01.html`
- `external/wpt/html/semantics/forms/the-input-element/defaultValue-clobbering.html`
- `external/wpt/html/semantics/forms/the-input-element/input-width.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-empty-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength.html`
- `external/wpt/html/semantics/forms/the-textarea-element/wrapping-transformation.window.html`
- `external/wpt/html/semantics/forms/the-textarea-element/placeholder-white-space.tentative.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-validity-valueMissing-inside-datalist.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-update-default-value-in-shadow-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/text-area-disconnected-firefox-bug-1933919-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-type.html`
- `external/wpt/html/semantics/forms/the-textarea-element/wrap-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-text-overflow-ellipsis-scroll.html`
- `external/wpt/html/semantics/forms/the-textarea-element/value-defaultValue-textContent-xhtml.xhtml`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-textLength.html`
- `external/wpt/html/semantics/forms/the-textarea-element/wrap-reflect-1a.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-minlength.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-splittext-with-range-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-placeholder-lineheight.html`
- `external/wpt/html/semantics/forms/the-textarea-element/selection-after-whitespace-change.html`
- `external/wpt/html/semantics/forms/the-textarea-element/value-defaultValue-textContent.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-selection-range-intersects-character-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/wrap-reflect-1b.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-maxlength.html`
- `external/wpt/html/semantics/forms/the-textarea-element/multiline-placeholder-crlf.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-newline-bidi.html`
- `external/wpt/html/semantics/forms/the-textarea-element/multiline-placeholder.html`
- `external/wpt/html/semantics/forms/the-textarea-element/change-to-empty-value.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-validity-clone.html`
- `external/wpt/html/semantics/forms/the-textarea-element/cloning-steps.html`
- `external/wpt/html/semantics/forms/the-textarea-element/multiline-placeholder-cr.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-splittext-with-range-simple-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-controls-id-removal-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-matches.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-submission.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-submission-with-base-url.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-nameditem-01.html`
- `external/wpt/html/semantics/forms/the-form-element/form-controls-nested-id-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-nameditem-02.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-form-owner.html`
- `external/wpt/html/semantics/forms/the-form-element/form-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-reflection.html`
- `external/wpt/html/semantics/forms/the-form-element/form-indexed-element.html`
- `external/wpt/html/semantics/forms/the-form-element/form-attribute-form-owner.html`
- `external/wpt/html/semantics/forms/the-form-element/form-indexed-property-names.html`
- `external/wpt/html/semantics/forms/the-form-element/form-length.html`
- `external/wpt/html/semantics/forms/the-form-element/form-autocomplete.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-in-inactive-document-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-interfaces-01.html`
- `external/wpt/html/semantics/forms/the-form-element/form-indexed-element-shadow.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-filter.html`
- `external/wpt/html/semantics/forms/the-form-element/form-nameditem.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-sameobject.html`
- `external/wpt/html/semantics/forms/the-form-element/form-check-validity-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-reflection-with-base-url.html`
- `external/wpt/html/semantics/forms/the-form-element/form-requestsubmit.html`
- `external/wpt/html/semantics/forms/resetting-a-form/form-attribute-detach-crash.html`
- `external/wpt/html/semantics/forms/resetting-a-form/reset-event.html`
- `external/wpt/html/semantics/forms/resetting-a-form/reset-form.html`
- `external/wpt/html/semantics/forms/resetting-a-form/reset-form-2.html`
- `external/wpt/html/semantics/forms/resetting-a-form/reset-form-event-realm.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html` (TIMEOUT TIMEOUT TIMEOUT TIMEOUT (alone: PASS))
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `wpt_internal/autosave-attribute/clearing.html`
- `wpt_internal/autosave-attribute/restore.html`
- `wpt_internal/autosave-attribute/late-controls.html`
- `wpt_internal/autosave-attribute/recommendations.optional.html`
- `wpt_internal/autosave-attribute/idl.html`
- `wpt_internal/autosave-attribute/edge-cases.html`

</details>

### Regressions: Passed

289 tests ran as expected, 3 didn't: 3 of them also fail without the feature.

Ran 2026-12-25 05:21 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

298 tests: 288 passed, 6 skipped, 1 expected failure, 3 known failures.

#### Didn't pass or didn't run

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
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-02.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000282C0230FEB0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-input-element/selection-pointer.html`: **skipped**. Chromium's TestExpectations skips it: Disable top flakes trigger step failure on builders (`crbug.com/1386214 [ Win ] external/wpt/html/semantics/forms/the-input-element/selection-pointer.html [ Skip Timeout ]`)
- `external/wpt/html/semantics/forms/the-input-element/disabled-click-picker-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/event-select-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-input-element/file-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-select-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-placeholder-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>288 passed</summary>

- `external/wpt/html/semantics/forms/the-input-element/time-2.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/range-2.html`
- `external/wpt/html/semantics/forms/the-input-element/text.html`
- `external/wpt/html/semantics/forms/the-input-element/number-renders-even-if-invalid-typed.html`
- `external/wpt/html/semantics/forms/the-input-element/date-time-with-trusted-types.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/invalid-datalist-options-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-file-to-text-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/time.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner-reset.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-double-activate-pseudo.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/color.html`
- `external/wpt/html/semantics/forms/the-input-element/input-willvalidate.html`
- `external/wpt/html/semantics/forms/the-input-element/month.html`
- `external/wpt/html/semantics/forms/the-input-element/email-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/reset.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-05.html`
- `external/wpt/html/semantics/forms/the-input-element/color-attributes.window.html`
- `external/wpt/html/semantics/forms/the-input-element/input-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-during-activation-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-step-float.html`
- `external/wpt/html/semantics/forms/the-input-element/number-invalid-scientific-key-events.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-prevented-default.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/number-constraint-validation.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-file-input-click-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/clone.html`
- `external/wpt/html/semantics/forms/the-input-element/files.html`
- `external/wpt/html/semantics/forms/the-input-element/range-intrinsic-size.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state.html`
- `external/wpt/html/semantics/forms/the-input-element/range-remove-on-mousedown.html`
- `external/wpt/html/semantics/forms/the-input-element/default-type.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-first-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/search_input.html`
- `external/wpt/html/semantics/forms/the-input-element/password-delete-space.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-04.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-disconnected-group-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/selection.html`
- `external/wpt/html/semantics/forms/the-input-element/change-set-value.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-cr.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-button.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden-charset-case-sensitive.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-3`
- `external/wpt/html/semantics/forms/the-input-element/button.html`
- `external/wpt/html/semantics/forms/the-input-element/selection-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/color.window.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-nonexistent.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-input-cancel.html`
- `external/wpt/html/semantics/forms/the-input-element/range-restore-oninput-onchange-event.https.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/image01.html`
- `external/wpt/html/semantics/forms/the-input-element/dynamic-value-update.html`
- `external/wpt/html/semantics/forms/the-input-element/number-does-not-render-if-invalid-value.html`
- `external/wpt/html/semantics/forms/the-input-element/number.html`
- `external/wpt/html/semantics/forms/the-input-element/date.html`
- `external/wpt/html/semantics/forms/the-input-element/input-seconds-leading-zeroes.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-does-not-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/email-value-idn.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/time-datalist-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-importNode-to-detached-document-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-touch-events-without-touches-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/pattern_attribute_v_flag.html`
- `external/wpt/html/semantics/forms/the-input-element/telephone.html`
- `external/wpt/html/semantics/forms/the-input-element/minlength.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-form-owner.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/hidden.html`
- `external/wpt/html/semantics/forms/the-input-element/file-input-reset-shared-file-list.html`
- `external/wpt/html/semantics/forms/the-input-element/number-lang-change.html`
- `external/wpt/html/semantics/forms/the-input-element/image-width-height.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-onblur.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-same-type.html`
- `external/wpt/html/semantics/forms/the-input-element/input-form-detach-style-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-group-focusable-focus.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validity.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-trailing-zeros.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-invalidstateerr.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/type-change-text-to-file-to-text.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-keyboard-navigation-order.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-0`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/input-height.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch.window.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepdown-02.html`
- `external/wpt/html/semantics/forms/the-input-element/range-setattribute-value.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-remove-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/image-click-form-data.html`
- `external/wpt/html/semantics/forms/the-input-element/date-readonly-keyboard.html`
- `external/wpt/html/semantics/forms/the-input-element/input-value-dirty-flag.html`
- `external/wpt/html/semantics/forms/the-input-element/input-labels.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-in-keypress-listener.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime-local-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/multiline-placeholder-crlf.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-4`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-user-gesture.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-multiple-selected.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-add-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-submit.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-stepping.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-added-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-morphed.html`
- `external/wpt/html/semantics/forms/the-input-element/week.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber.html`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-03.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-nan.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/auto-direction-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/checked.xhtml`
- `external/wpt/html/semantics/forms/the-input-element/radio-focused-and-scrolled-into-view.html`
- `external/wpt/html/semantics/forms/the-input-element/time-focus-dynamic-value-change.html`
- `external/wpt/html/semantics/forms/the-input-element/defaultValue-clobbering.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/input-step-realignment.html`
- `external/wpt/html/semantics/forms/the-input-element/url.html`
- `external/wpt/html/semantics/forms/the-input-element/input-text-overflow-ellipsis-scroll.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-to-password-when-parent-has-spellcheck-attr-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/email.html`
- `external/wpt/html/semantics/forms/the-input-element/checkbox-defaultIndeterminate.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/input-list.html`
- `external/wpt/html/semantics/forms/the-input-element/disabled-attempt-focus-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/input-width.html`
- `external/wpt/html/semantics/forms/the-input-element/input-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-4`
- `external/wpt/html/semantics/forms/the-input-element/password.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-change-empty-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/range-option-value-change-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-disabled-readonly.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-focus-navigation-checked.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-number-rtl-invalid-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/large-step-crash.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-1`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=to-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/radio.html`
- `external/wpt/html/semantics/forms/the-input-element/input-stepup.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-click-events.html`
- `external/wpt/html/semantics/forms/the-input-element/change-to-empty-value.html`
- `external/wpt/html/semantics/forms/the-input-element/valueMode.html`
- `external/wpt/html/semantics/forms/the-input-element/range-drag-after-selection.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate-null.html`
- `external/wpt/html/semantics/forms/the-input-element/input-whitespace.html`
- `external/wpt/html/semantics/forms/the-input-element/input-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-1`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-activation.window.html`
- `external/wpt/html/semantics/forms/the-input-element/input-validationmessage.html`
- `external/wpt/html/semantics/forms/the-input-element/datetime.html`
- `external/wpt/html/semantics/forms/the-input-element/radio-groupname-case.html`
- `external/wpt/html/semantics/forms/the-input-element/cloning-steps.html`
- `external/wpt/html/semantics/forms/the-input-element/range-list-duplicate-id-repaint.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-being-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update-no-value.html`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasnumber-typeerror.html`
- `external/wpt/html/semantics/forms/the-input-element/input-type-checkbox.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-reentrant-blur.tentative.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-3`
- `external/wpt/html/semantics/forms/the-input-element/range-tick-marks-01.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-2`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-true-0`
- `external/wpt/html/semantics/forms/the-input-element/number-disabled.html`
- `external/wpt/html/semantics/forms/the-input-element/input-disabled-fieldset-dynamic.html`
- `external/wpt/html/semantics/forms/the-input-element/type-change-state-weekmonth.html`
- `external/wpt/html/semantics/forms/the-input-element/checkable-active-space-key-untrusted-event.html`
- `external/wpt/html/semantics/forms/the-input-element/maxlength-number.html`
- `external/wpt/html/semantics/forms/the-input-element/placeholder-update.html`
- `external/wpt/html/semantics/forms/the-input-element/focus-dynamic-type-change-on-blur.html?include=from-text-false-2`
- `external/wpt/html/semantics/forms/the-input-element/input-valueasdate.html`
- `external/wpt/html/semantics/forms/the-input-element/show-picker-cross-origin-iframe.html`
- `external/wpt/html/semantics/forms/the-input-element/required_attribute.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-placeholder-lineheight.html`
- `external/wpt/html/semantics/forms/the-textarea-element/value-defaultValue-textContent.html`
- `external/wpt/html/semantics/forms/the-textarea-element/placeholder-white-space.tentative.html`
- `external/wpt/html/semantics/forms/the-textarea-element/wrap-reflect-1b.html`
- `external/wpt/html/semantics/forms/the-textarea-element/wrap-reflect-1a.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-textarea-element/wrapping-transformation.window.html`
- `external/wpt/html/semantics/forms/the-textarea-element/text-area-disconnected-firefox-bug-1933919-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-update-default-value-in-shadow-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/multiline-placeholder-cr.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-splittext-with-range-simple-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-validity-clone.html`
- `external/wpt/html/semantics/forms/the-textarea-element/change-to-empty-value.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-text-overflow-ellipsis-scroll.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-maxlength.html`
- `external/wpt/html/semantics/forms/the-textarea-element/multiline-placeholder-crlf.html`
- `external/wpt/html/semantics/forms/the-textarea-element/wrap-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-minlength.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-validity-valueMissing-inside-datalist.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-type.html`
- `external/wpt/html/semantics/forms/the-textarea-element/multiline-placeholder.html`
- `external/wpt/html/semantics/forms/the-textarea-element/value-defaultValue-textContent-xhtml.xhtml`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-selection-range-intersects-character-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/selection-after-whitespace-change.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-splittext-with-range-crash.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-textLength.html`
- `external/wpt/html/semantics/forms/the-textarea-element/cloning-steps.html`
- `external/wpt/html/semantics/forms/the-textarea-element/textarea-newline-bidi.html`
- `external/wpt/html/semantics/forms/resetting-a-form/reset-event.html`
- `external/wpt/html/semantics/forms/resetting-a-form/reset-form.html`
- `external/wpt/html/semantics/forms/resetting-a-form/reset-form-event-realm.html`
- `external/wpt/html/semantics/forms/resetting-a-form/reset-form-2.html`
- `external/wpt/html/semantics/forms/resetting-a-form/form-attribute-detach-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-reflection.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-nameditem-01.html`
- `external/wpt/html/semantics/forms/the-form-element/form-indexed-element-shadow.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-filter.html`
- `external/wpt/html/semantics/forms/the-form-element/form-check-validity-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-nameditem.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-in-inactive-document-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-indexed-element.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-sameobject.html`
- `external/wpt/html/semantics/forms/the-form-element/form-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-form-element/form-autocomplete.html`
- `external/wpt/html/semantics/forms/the-form-element/form-controls-id-removal-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-requestsubmit.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-matches.html`
- `external/wpt/html/semantics/forms/the-form-element/form-indexed-property-names.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-interfaces-01.html`
- `external/wpt/html/semantics/forms/the-form-element/form-attribute-form-owner.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-submission-with-base-url.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-nameditem-02.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-form-owner.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-reflection-with-base-url.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-submission.html`
- `external/wpt/html/semantics/forms/the-form-element/form-length.html`
- `external/wpt/html/semantics/forms/the-form-element/form-controls-nested-id-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`

</details>

### Security review: Passed

- No new IPC and nothing cross-origin: drafts are kept in a renderer-local map keyed by the document's serialized origin, and opaque origins have no store, so a page reads only drafts its own origin saved in the same renderer process.
- No untrusted input is parsed in C++ beyond attribute strings handled with WTF String helpers (no raw buffers or indexing).
- GC objects are held in Member/HeapVector/HeapHashMap locals, and the save microtask holds the form with WrapWeakPersistent.
- Script runs only where the spec fires events: the restore, input and change events, dispatched just before DOMContentLoaded and from DidNotifySubtreeInsertionsToDocument, never during style or layout; the restore loop works on copies of the draft entries and the control list.
- Drafts persist in memory until the renderer exits, which on a shared profile matches the spec's shared-device note.

Ran 2026-12-25 05:21 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Passed**: 39/39 proposal tests; web_tests: All 5 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/autosave-attribute`.

Ran 2026-12-18 05:15 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.3 minutes.

9 tests: 9 passed.

<details markdown="1"><summary>9 passed</summary>

- `autosave-attribute/tests/clearing.html` (9/9 subtests)
- `autosave-attribute/tests/exclusions.html` (17/17 subtests)
- `autosave-attribute/tests/idl.html` (3/3 subtests)
- `autosave-attribute/tests/restore.html` (10/10 subtests)
- `wpt_internal/autosave-attribute/exclusions.html`
- `wpt_internal/autosave-attribute/edge-cases.html`
- `wpt_internal/autosave-attribute/restore.html`
- `wpt_internal/autosave-attribute/clearing.html`
- `wpt_internal/autosave-attribute/idl.html`

</details>

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Pending**

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

This check is still running, or hasn't run yet for this version of the patch.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No new IPC and nothing cross-origin: drafts are kept in a renderer-local map keyed by the document's serialized origin, and opaque origins have no store, so a page reads only drafts its own origin saved in the same renderer process.
- No untrusted input is parsed in C++ beyond attribute strings handled with WTF String helpers (no raw buffers or indexing).
- GC objects are held in Member/HeapVector/HeapHashMap locals, and the save microtask holds the form with WrapWeakPersistent.
- Script runs only where the spec fires events: the restore, input and change events, dispatched just before DOMContentLoaded and from DidNotifySubtreeInsertionsToDocument, never during style or layout; the restore loop works on copies of the draft entries and the control list.
- Drafts persist in memory until the renderer exits, which on a shared profile matches the spec's shared-device note.

Config: [confirmed flaky tests](https://github.com/arronei/project-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
