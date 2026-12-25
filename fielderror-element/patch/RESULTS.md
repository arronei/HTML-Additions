# Fielderror element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

20/213 proposal tests; web_tests: 2 tests ran as expected, 15 didn't: New failures: wpt_internal/fielderror-element/reset.html, wpt_internal/fielderror-element/report-validity.html, wpt_internal/fielderror-element/reftests/browser-message-direction.html, wpt_internal/fielderror-element/reftests/browser-message.html, wpt_internal/fielderror-element/focus.html, wpt_internal/fielderror-element/rendering.html, wpt_internal/fielderror-element/trees.html, wpt_internal/fielderror-element/submission.html, wpt_internal/fielderror-element/pointer.html, wpt_internal/fielderror-element/accessibility.html, wpt_internal/fielderror-element/live-updates.html, wpt_internal/fielderror-element/when.html, wpt_internal/fielderror-element/edge-cases.html, wpt_internal/fielderror-element/which.html, wpt_internal/fielderror-element/what.html

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

35 tests: 4 passed, 2 skipped, 29 failed.

#### Didn't pass or didn't run

- `fielderror-element/tests/accessibility.html`: **failed** (0/4 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a message is not part of its control&#39;s name
  assert_true: precondition: should match :reported expected true got false
  FAIL  the control&#39;s ARIA attributes are not changed while its message shows
  assert_true: precondition: should match :reported expected true got false
  FAIL  the element has no role of its own
  assert_true: precondition: with its own message: should match :reported expected true got false
  FAIL  an aria-describedby attribute that names the message already is not changed
  assert_true: precondition: should match :reported expected true got false</pre>

  </details>
- `wpt_internal/fielderror-element/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] invalid, removed and restored for attributes
    assert_true: precondition: should match :reported expected true got false
  [FAIL] removing the element while it reports, and inserting it again
    assert_true: precondition: should match :reported expected true got false
  [FAIL] removing the control while its message shows
    assert_true: report requested stays with the control: should match :reported expected true got false
  [FAIL] a nested fielderror element
    assert_true: the outer element comes first in tree order expected true got false
  [FAIL] match with odd values
    assert_equals: &quot;valuemissing&quot; expected true but got false
  [FAIL] changing the type of the control, and removing the form
    assert_true: precondition: should match :reported expected true got false
  [FAIL] a very long custom message
    assert_greater_than: a long message is shown expected a number greater than 0 but got 0</pre>

  </details>
- `wpt_internal/fielderror-element/when.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a message shows when the user leaves the field, and goes when the value is valid
    assert_true: after leaving the field: should match :reported expected true got false
  [FAIL] a submission shows every message at once and moves focus to the first
    assert_true: the first: should match :reported expected true got false
  [FAIL] a message does not move a button out from under the pointer
    assert_true: after the click: should match :reported expected true got false
  [FAIL] reportValidity() on the control shows the message
    assert_true: at once: should match :reported expected true got false
  [FAIL] reportValidity() on the form shows the message
    assert_true: at once: should match :reported expected true got false
  [FAIL] requestSubmit() shows the message
    assert_true: at once: should match :reported expected true got false
  [FAIL] canceling the invalid event stops the report of reportValidity(), not of a submission
    assert_true: a submission, which makes :user-invalid match: should match :reported expected true got false</pre>

  </details>
- `wpt_internal/fielderror-element/live-updates.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 52 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] the message follows a change of the control&#39;s value at once
    assert_true: precondition: after the report: should match :reported expected true got false
  [FAIL] the message follows a change of the control&#39;s value attribute at once
    assert_true: precondition: after the report: should match :reported expected true got false
  [FAIL] the message follows a change of the control&#39;s value, with setRangeText() at once
    assert_true: precondition: after the report: should match :reported expected true got false
  [FAIL] the message follows a change of the control&#39;s required attribute at once
    assert_true: precondition: after the report: should match :reported expected true got false
  [FAIL] the message follows a change of the control&#39;s pattern attribute at once
    assert_true: precondition: after the report: should match :reported expected true got false
  [FAIL] the message follows a change of the control&#39;s max attribute at once
    assert_true: precondition: after the report: should match :reported expected true got false
  [FAIL] the message follows a change of the control&#39;s type at once</pre>

  </details>
- `wpt_internal/fielderror-element/accessibility.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a message is not part of its control&#39;s name
    assert_true: precondition: should match :reported expected true got false
  [FAIL] the control&#39;s ARIA attributes are not changed while its message shows
    assert_true: precondition: should match :reported expected true got false
  [FAIL] the element has no role of its own
    assert_true: precondition: with its own message: should match :reported expected true got false
  [FAIL] an aria-describedby attribute that names the message already is not changed
    assert_true: precondition: should match :reported expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/fielderror-element/pointer.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the message is not showing in any event of the click that leaves the field, the click event included
    assert_true: after the click (#when): should match :reported expected true got false
  [FAIL] the message waits as long as the pointer is held down
    assert_true: after the click (#when): should match :reported expected true got false
  [FAIL] the message shows when the pointer is released somewhere else and the button is not clicked
    assert_true: after the release, though no click event was dispatched at the button (#when): should match :reported expected true got false
  [FAIL] the message waits when the press is on something that can&#39;t be focused
    assert_true: after the release (#when): should match :reported expected true got false
  [FAIL] reportValidity() shows the message at once, even while the pointer is pressed
    assert_true: report requested is true, so it doesn&#39;t wait (#when): should match :reported expected true got false
  [FAIL] a message that is showing stays while the user presses somewhere else
    assert_true: precondition: already showing: should match :reported expected true got false
  [FAIL] leaving the field with the Tab key shows the message even if a pointer happens to be pressed
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;</pre>

  </details>
- `wpt_internal/fielderror-element/submission.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] submitting shows the message of a input, and it goes once the control is valid
    assert_true: after the submission (#when): should match :reported expected true got false
  [FAIL] submitting shows the message of a checkbox, and it goes once the control is valid
    assert_true: after the submission (#when): should match :reported expected true got false
  [FAIL] submitting shows the message of a radio button, and it goes once the control is valid
    assert_true: after the submission (#when): should match :reported expected true got false
  [FAIL] submitting shows the message of a file input, and it goes once the control is valid
    assert_true: after the submission (#when): should match :reported expected true got false
  [FAIL] submitting shows the message of a textarea, and it goes once the control is valid
    assert_true: after the submission (#when): should match :reported expected true got false
  [FAIL] submitting shows the message of a select, and it goes once the control is valid
    assert_true: after the submission (#when): should match :reported expected true got false
  [FAIL] submitting shows the message of a button, and it goes once the control is valid
    assert_true: after the submission (#when): should match :reported expected true got false</pre>

  </details>
- `wpt_internal/fielderror-element/trees.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a message works in a shadow tree (open)
    assert_true: a control and a message in the same shadow tree (#which): should match :reported expected true got false
  [FAIL] a message works in a shadow tree (closed)
    assert_true: a control and a message in the same shadow tree (#which): should match :reported expected true got false
  [FAIL] a message never shows for a control in another tree, slotted or not
    assert_true: the message in the control&#39;s own tree (#which): should match :reported expected true got false
  [FAIL] the same ID inside and outside a shadow tree names two controls
    assert_true: the control in the form (#when): should match :reported expected true got false
  [FAIL] an element reports in a tree that is not in the document
    assert_true: reporting depends on the trees, not on whether they are in the document (#which) expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/fielderror-element/rendering.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the default style sheet hides the element until it reports
    assert_equals: reporting expected &quot;block&quot; but got &quot;none&quot;
  [FAIL] author rules win, and can use :reported
    assert_equals: reporting expected &quot;flex&quot; but got &quot;none&quot;
  [FAIL] the default color has a contrast of at least 4.5:1 with Canvas, in light and dark color schemes
    assert_true: precondition: should match :reported expected true got false
  [FAIL] the style sheet in the spec that keeps room for a message
    assert_equals: reporting (#example-reserve-space) expected &quot;visible&quot; but got &quot;hidden&quot;
  [FAIL] :reported works in sibling, :has(), :is() and descendant selectors, and the styles follow at once
    assert_equals: reporting: the sibling, the ancestor with :has(), and the child, at once (#the-reported-pseudo-class) expected &quot;rgb(4, 5, 6); 3px; 400&quot; but got &quot;rgb(1, 2, 3); 0px; 700&quot;
  [FAIL] :reported in the selector APIs, and only as a pseudo-class without arguments
    assert_array_equals: querySelectorAll() (#the-reported-pseudo-class) lengths differ, expected array [Element node &lt;fielderror id=&quot;e&quot; for=&quot;i&quot;&gt;&lt;b id=&quot;b&quot;&gt;m&lt;/b&gt;&lt;/fielderror&gt;] length 1, got object &quot;[object NodeList]&quot; length 0
  [FAIL] an element named fielderror in another namespace is not a fielderror element
    assert_array_equals: only the HTML element is a fielderror element, though the others come first and have the same name (#the-fielderror-element) lengths differ, expected array [Element node &lt;fielderror id=&quot;html&quot; for=&quot;i&quot;&gt;m&lt;/fielderror&gt;] length 1, got object &quot;[object NodeList]&quot; length 0</pre>

  </details>
- `wpt_internal/fielderror-element/focus.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a control without a fielderror still gets the focus
    assert_true: the message of the second: should match :reported expected true got false
  [FAIL] a fielderror in a hidden section reports but is not rendered
    assert_true: a hidden element still reports expected true got false
  [FAIL] scrolling a reported control into view brings its message into view too
    assert_true: precondition: should match :reported expected true got false
  [FAIL] a control with a message still gets the focus after a submission
    assert_true: the control has a message, so the browser shows no bubble for it (#bubble): should match :reported expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/fielderror-element/reftests/browser-message.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000019EC02118A28 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/fielderror-element/reftests/browser-message-direction.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000019EC0210C2F8 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/fielderror-element/report-validity.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] reportValidity() shows the message of a input and leaves :user-invalid as it is; checkValidity() shows nothing
    assert_true: reportValidity() shows the message (#when): should match :reported expected true got false
  [FAIL] reportValidity() shows the message of a textarea and leaves :user-invalid as it is; checkValidity() shows nothing
    assert_true: reportValidity() shows the message (#when): should match :reported expected true got false
  [FAIL] reportValidity() shows the message of a select and leaves :user-invalid as it is; checkValidity() shows nothing
    assert_true: reportValidity() shows the message (#when): should match :reported expected true got false
  [FAIL] reportValidity() shows the message of a button and leaves :user-invalid as it is; checkValidity() shows nothing
    assert_true: reportValidity() shows the message (#when): should match :reported expected true got false
  [FAIL] reportValidity() shows the message of a custom element and leaves :user-invalid as it is; checkValidity() shows nothing
    assert_true: reportValidity() shows the message (#when): should match :reported expected true got false
  [FAIL] form.reportValidity() shows every message, not only that of the control that gets the focus
    assert_true: the first control (#bubble): should match :reported expected true got false
  [FAIL] with form.reportValidity(), canceling the invalid event of one control stops the message of that control only
    assert_true: the control whose invalid event was not canceled (#bubble): should match :reported expected true got false</pre>

  </details>
- `wpt_internal/fielderror-element/reset.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] resetting the form hides the message of a input that is still not valid
    assert_true: after reportValidity(): should match :reported expected true got false
  [FAIL] resetting the form hides the message of a textarea that is still not valid
    assert_true: after reportValidity(): should match :reported expected true got false
  [FAIL] resetting the form hides the message of a select that is still not valid
    assert_true: after reportValidity(): should match :reported expected true got false
  [FAIL] resetting the form hides the message of a form-associated custom element that is still not valid
    assert_true: after reportValidity(): should match :reported expected true got false
  [FAIL] resetting the form hides the message of a button that is still not valid
    assert_true: after reportValidity(): should match :reported expected true got false
  [FAIL] a reset button hides the messages of its own form&#39;s controls only
    assert_true: before the reset: should match :reported expected true got false
  [FAIL] after a reset, a field starts over: no message until the user leaves it with a value that is not valid
    assert_true: after leaving the field: should match :reported expected true got false</pre>

  </details>
- `wpt_internal/fielderror-element/which.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the first element that matches a problem shows, and only that one
    assert_equals: an empty value expected &quot;missing&quot; but got &quot;&quot;
  [FAIL] the order in the document is the order of importance
    assert_equals: document order decides, not how exact the match is expected &quot;any&quot; but got &quot;&quot;
  [FAIL] match is a set of ValidityState names, compared ASCII case-insensitively
    assert_equals: &quot;valueMissing&quot; expected true but got false
  [FAIL] match=&quot;customError&quot; is for setCustomValidity()
    assert_equals: no custom error expected &quot;any&quot; but got &quot;&quot;
  [FAIL] the element follows its for attribute
    assert_true: for a: should match :reported expected true got false
  [FAIL] match=&quot;valueMissing&quot; is for valueMissing and nothing else
    assert_equals: only the element whose token names the flag that is true (#the-match-attribute) expected &quot;valueMissing&quot; but got &quot;&quot;
  [FAIL] match=&quot;typeMismatch&quot; is for typeMismatch and nothing else
    assert_equals: only the element whose token names the flag that is true (#the-match-attribute) expected &quot;typeMismatch&quot; but got &quot;&quot;</pre>

  </details>
- `wpt_internal/fielderror-element/what.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] an element with only white space and comments shows the browser&#39;s message, and its nodes do not change
    assert_true: precondition: should match :reported expected true got false
  [FAIL] an empty element shows validationMessage, and follows setCustomValidity()
    assert_greater_than: a longer message is wider expected a number greater than 0 but got 0
  [FAIL] an element with contents shows those
    assert_greater_than: the browser&#39;s message once it is empty expected a number greater than 0 but got 0
  [FAIL] an empty element child is a message of the element&#39;s own
    assert_approx_equals: precondition: an empty element shows the browser message (#what) expected 312 +/- 1 but got 0
  [FAIL] an element child that is not rendered is a message of the element&#39;s own
    assert_approx_equals: precondition: an empty element shows the browser message (#what) expected 312 +/- 1 but got 0
  [FAIL] an element child between white space is a message of the element&#39;s own
    assert_approx_equals: precondition: an empty element shows the browser message (#what) expected 312 +/- 1 but got 0
  [FAIL] a no-break space is a message of the element&#39;s own
    assert_approx_equals: precondition: an empty element shows the browser message (#what) expected 312 +/- 1 but got 0</pre>

  </details>
- `fielderror-element/tests/reftests/browser-message.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like browser-message-ref.html
  The screenshots differ in 8079 places.</pre>

  </details>
- `fielderror-element/tests/reftests/browser-message-direction.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like browser-message-direction-ref.html
  The screenshots differ in 3566 places.</pre>

  </details>
- `fielderror-element/tests/which.html`: **failed** (0/21 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the first element that matches a problem shows, and only that one
  assert_equals: an empty value expected &quot;missing&quot; but got &quot;&quot;
  FAIL  the order in the document is the order of importance
  assert_equals: document order decides, not how exact the match is expected &quot;any&quot; but got &quot;&quot;
  FAIL  match is a set of ValidityState names, compared ASCII case-insensitively
  assert_equals: &quot;valueMissing&quot; expected true but got false
  FAIL  match=&quot;customError&quot; is for setCustomValidity()
  assert_equals: no custom error expected &quot;any&quot; but got &quot;&quot;
  FAIL  the element follows its for attribute
  assert_true: for a: should match :reported expected true got false
  FAIL  match=&quot;valueMissing&quot; is for valueMissing and nothing else
  assert_equals: only the element whose token names the flag that is true (#the-match-attribute) expected &quot;valueMissing&quot; but got &quot;&quot;
  FAIL  match=&quot;typeMismatch&quot; is for typeMismatch and nothing else
  assert_equals: only the element whose token names the flag that is true (#the-match-attribute) expected &quot;typeMismatch&quot; but got &quot;&quot;
  FAIL  match=&quot;patternMismatch&quot; is for patternMismatch and nothing else
  assert_equals: only the element whose token names the flag that is true (#the-match-attribute) expected &quot;patternMismatch&quot; but got &quot;&quot;
  FAIL  match=&quot;tooLong&quot; is for tooLong and nothing else
  assert_equals: only the element whose token names the flag that is true (#the-match-attribute) expected &quot;tooLong&quot; but got &quot;&quot;
  FAIL  match=&quot;tooShort&quot; is for tooShort and nothing else
  assert_equals: only the element whose token names the flag that is true (#the-match-attribute) expected &quot;tooShort&quot; but got &quot;&quot;
  FAIL  match=&quot;rangeUnderflow&quot; is for rangeUnderflow and nothing else
  assert_equals: only the element whose token names the flag that is true (#the-match-attribute) expected &quot;rangeUnderflow&quot; but got &quot;&quot;
  FAIL  match=&quot;rangeOverflow&quot; is for rangeOverflow and nothing else
  assert_equals: only the element whose token names the flag that is true (#the-match-attribute) expected &quot;rangeOverflow&quot; but got &quot;&quot;
  FAIL  match=&quot;stepMismatch&quot; is for stepMismatch and nothing else
  assert_equals: only the element whose token names the flag that is true (#the-match-attribute) expected &quot;stepMismatch&quot; but got &quot;&quot;
  FAIL  match=&quot;badInput&quot; is for badInput and nothing else
  assert_equals: only the element whose token names the flag that is true (#the-match-attribute) expected &quot;badInput&quot; but got &quot;&quot;
  FAIL  match=&quot;customError&quot; is for customError and nothing else
  assert_equals: only the element whose token names the flag that is true (#the-match-attribute) expected &quot;customError&quot; but got &quot;&quot;
  FAIL  match is split on ASCII whitespace only, and names that are not problems match nothing
  assert_equals: &quot;\tvalueMissing&quot;: a tab separates tokens (#the-match-attribute) expected true but got false
  FAIL  an element that the author hides still counts as the one that shows, and the next one does not take over
  assert_equals: the first that matches, though the author hides it (#which) expected &quot;first&quot; but got &quot;&quot;
  FAIL  the first element in tree order shows, wherever it is displayed, and also before its control
  assert_equals: tree order decides, not where the elements are displayed (#which); they can be before the control (#the-for-attribute) expected &quot;late&quot; but got &quot;&quot;
  FAIL  at most one element shows for each control, and changing for changes both controls
  assert_equals: only the control that was reported (#which) expected &quot;ea&quot; but got &quot;&quot;
  FAIL  one element can be for several kinds of problem, and the choice follows when one problem turns into another
  assert_equals: no value: a problem that match doesn&#39;t name expected &quot;any&quot; but got &quot;&quot;
  FAIL  inserting or moving an element changes which one shows
  assert_equals: precondition expected &quot;any&quot; but got &quot;&quot;</pre>

  </details>
- `fielderror-element/tests/when.html`: **failed** (2/21 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a message shows when the user leaves the field, and goes when the value is valid
  assert_true: after leaving the field: should match :reported expected true got false
  FAIL  a submission shows every message at once and moves focus to the first
  assert_true: the first: should match :reported expected true got false
  FAIL  a message does not move a button out from under the pointer
  assert_true: after the click: should match :reported expected true got false
  FAIL  reportValidity() on the control shows the message
  assert_true: at once: should match :reported expected true got false
  FAIL  reportValidity() on the form shows the message
  assert_true: at once: should match :reported expected true got false
  FAIL  requestSubmit() shows the message
  assert_true: at once: should match :reported expected true got false
  FAIL  canceling the invalid event stops the report of reportValidity(), not of a submission
  assert_true: a submission, which makes :user-invalid match: should match :reported expected true got false
  FAIL  a form reset hides the message
  assert_true: precondition: should match :reported expected true got false
  FAIL  the message follows the control: disabled, read-only, constraints, and value
  assert_true: before disabled: should match :reported expected true got false
  FAIL  one message works for a group of radio buttons
  assert_true: after a submission: should match :reported expected true got false
  FAIL  a form-associated custom element can have a message
  assert_true: after a report: should match :reported expected true got false
  FAIL  a control that is not valid in the markup shows no message until it is reported
  assert_true: input: once it is reported (#bubble): should match :reported expected true got false
  FAIL  a value that script sets, with the events it dispatches, shows no message; the same value from the user does
  assert_true: once the user has typed the same value (#when): should match :reported expected true got false
  FAIL  moving through empty required fields with the Tab key shows nothing, and Enter on the submit button shows every message
  assert_true: after Enter on the submit button (#when): should match :reported expected true got false
  FAIL  leaving a field with the Tab key shows the message by the time the change event is dispatched
  assert_array_equals: in the change event, user validity is already true, so the control already has a problem to report (#when) expected property 0 to be &quot;true,true&quot; but got &quot;true,false&quot; (expected array [&quot;true,true&quot;] got [&quot;true,false&quot;])
  FAIL  the message is gone in the input event of the key that makes the value valid
  assert_true: precondition: should match :reported expected true got false
  FAIL  a message that went away comes back while the user is typing, if the value is not valid again
  assert_true: after leaving the field: should match :reported expected true got false
  FAIL  after what the user does, the message and :user-invalid come and go together
  assert_equals: after leaving the field: together (#when) expected true but got false
  FAIL  a control that is not a candidate for constraint validation never has a message, and is not remembered as reported
  assert_true: read: a candidate, and reported: should match :reported expected true got false</pre>

  </details>
- `fielderror-element/tests/what.html`: **failed** (0/16 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  an element with only white space and comments shows the browser&#39;s message, and its nodes do not change
  assert_true: precondition: should match :reported expected true got false
  FAIL  an empty element shows validationMessage, and follows setCustomValidity()
  assert_greater_than: a longer message is wider expected a number greater than 0 but got 0
  FAIL  an element with contents shows those
  assert_greater_than: the browser&#39;s message once it is empty expected a number greater than 0 but got 0
  FAIL  an empty element child is a message of the element&#39;s own
  assert_approx_equals: precondition: an empty element shows the browser message (#what) expected 322.84375 +/- 1 but got 0
  FAIL  an element child that is not rendered is a message of the element&#39;s own
  assert_approx_equals: precondition: an empty element shows the browser message (#what) expected 322.84375 +/- 1 but got 0
  FAIL  an element child between white space is a message of the element&#39;s own
  assert_approx_equals: precondition: an empty element shows the browser message (#what) expected 322.84375 +/- 1 but got 0
  FAIL  a no-break space is a message of the element&#39;s own
  assert_approx_equals: precondition: an empty element shows the browser message (#what) expected 322.84375 +/- 1 but got 0
  FAIL  a vertical tab is a message of the element&#39;s own
  assert_approx_equals: precondition: an empty element shows the browser message (#what) expected 322.84375 +/- 1 but got 0
  FAIL  text after a comment is a message of the element&#39;s own
  assert_approx_equals: precondition: an empty element shows the browser message (#what) expected 322.84375 +/- 1 but got 0
  FAIL  white space in the element is not displayed with the browser&#39;s message, even with white-space: pre
  assert_true: precondition: should match :reported expected true got false
  FAIL  showing the browser&#39;s message changes nothing in the document
  assert_true: precondition: should match :reported expected true got false
  FAIL  changing the contents of a message that shows switches between its own and the browser&#39;s at once
  assert_approx_equals: the browser message (#what) expected 322.84375 +/- 1 but got 0
  FAIL  the author&#39;s ::before and ::after show with the browser&#39;s message
  assert_true: precondition: should match :reported expected true got false
  FAIL  the browser&#39;s message follows when one problem turns into another while the control stays invalid
  assert_true: precondition: should match :reported expected true got false
  FAIL  an empty element shows the message that a custom element gives setValidity()
  assert_true: precondition: should match :reported expected true got false
  FAIL  the browser&#39;s message is validationMessage alone, without the title of the control
  assert_true: precondition: should match :reported expected true got false</pre>

  </details>
- `fielderror-element/tests/trees.html`: **failed** (0/5 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a message works in a shadow tree (open)
  assert_true: a control and a message in the same shadow tree (#which): should match :reported expected true got false
  FAIL  a message works in a shadow tree (closed)
  assert_true: a control and a message in the same shadow tree (#which): should match :reported expected true got false
  FAIL  a message never shows for a control in another tree, slotted or not
  assert_true: the message in the control&#39;s own tree (#which): should match :reported expected true got false
  FAIL  the same ID inside and outside a shadow tree names two controls
  assert_true: the control in the form (#when): should match :reported expected true got false
  FAIL  an element reports in a tree that is not in the document
  assert_true: reporting depends on the trees, not on whether they are in the document (#which) expected true got false</pre>

  </details>
- `fielderror-element/tests/submission.html`: **failed** (0/23 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  submitting shows the message of a input, and it goes once the control is valid
  assert_true: after the submission (#when): should match :reported expected true got false
  FAIL  submitting shows the message of a checkbox, and it goes once the control is valid
  assert_true: after the submission (#when): should match :reported expected true got false
  FAIL  submitting shows the message of a radio button, and it goes once the control is valid
  assert_true: after the submission (#when): should match :reported expected true got false
  FAIL  submitting shows the message of a file input, and it goes once the control is valid
  assert_true: after the submission (#when): should match :reported expected true got false
  FAIL  submitting shows the message of a textarea, and it goes once the control is valid
  assert_true: after the submission (#when): should match :reported expected true got false
  FAIL  submitting shows the message of a select, and it goes once the control is valid
  assert_true: after the submission (#when): should match :reported expected true got false
  FAIL  submitting shows the message of a button, and it goes once the control is valid
  assert_true: after the submission (#when): should match :reported expected true got false
  FAIL  submitting shows the message of a form-associated custom element, and it goes once the control is valid
  assert_true: after the submission (#when): should match :reported expected true got false
  FAIL  pressing Enter in a field submits the form and shows every message
  assert_true: the first field, after Enter in the second (#when): should match :reported expected true got false
  FAIL  a submission shows the messages of the controls that the form owns, wherever they are, and no others
  assert_true: a control that the form owns through its form attribute, with a message outside the form (#the-for-attribute): should match :reported expected true got false
  FAIL  when a form is submitted, the messages show before the invalid events fire
  assert_array_equals: a submission sets the user validity of every control before it checks them, so all have a problem to report by the first invalid event (#when) expected property 0 to be &quot;true,true&quot; but got &quot;false,false&quot; (expected array [&quot;true,true&quot;, &quot;true,true&quot;] got [&quot;false,false&quot;, &quot;false,false&quot;])
  FAIL  canceling every invalid event of a submission leaves the messages and stops the focus change
  assert_true: a submission shows it whether or not the event is canceled (#other-features): should match :reported expected true got false
  FAIL  a form-associated custom element shows its message after a submission although :user-invalid never matches it
  assert_true: precondition: a submission reports the custom element: should match :reported expected true got false
  FAIL  novalidate: the form still submits, and a control that is not valid shows its message if the page stays
  assert_true: a submission makes user validity true even without checks, and :user-invalid matches (#when, #other-features): should match :reported expected true got false
  FAIL  formnovalidate: the form still submits, and a control that is not valid shows its message if the page stays
  assert_true: a submission makes user validity true even without checks, and :user-invalid matches (#when, #other-features): should match :reported expected true got false
  FAIL  novalidate: a message still shows when the user leaves a field that is not valid
  assert_true: messages still appear while the user fills in the form (#other-features): should match :reported expected true got false
  FAIL  form.submit() shows nothing, and requestSubmit() does
  assert_true: requestSubmit() does both: should match :reported expected true got false
  FAIL  the message of a control that is not rendered shows after a submission
  assert_true: a control that can&#39;t be focused has its report requested like the others (#bubble): should match :reported expected true got false
  FAIL  a submission moves the focus past a control with a message that can&#39;t be focused
  assert_true: precondition: the first control has a problem, and a message: should match :reported expected true got false
  FAIL  a message for the last radio button of a group, without a required attribute of its own, shows and goes with the group
  assert_true: every button in the group has the same problem, so for can name any one of them (#other-features): should match :reported expected true got false
  FAIL  the message of a button shows after a submission also when its invalid event is canceled, and goes with a reset
  assert_true: submitting sets the user validity of every submittable element to true, whether or not the event is canceled (#when): should match :reported expected true got false
  FAIL  the message of a form-associated custom element shows after a submission also when its invalid event is canceled, and goes with a reset
  assert_true: submitting sets the user validity of every submittable element to true, whether or not the event is canceled (#when): should match :reported expected true got false
  FAIL  novalidate: a submission shows the messages of a button and a custom element too
  assert_true: the button: submitting sets its user validity to true, also without checks (#when): should match :reported expected true got false</pre>

  </details>
- `fielderror-element/tests/reset.html`: **failed** (0/8 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  resetting the form hides the message of a input that is still not valid
  assert_true: after reportValidity(): should match :reported expected true got false
  FAIL  resetting the form hides the message of a textarea that is still not valid
  assert_true: after reportValidity(): should match :reported expected true got false
  FAIL  resetting the form hides the message of a select that is still not valid
  assert_true: after reportValidity(): should match :reported expected true got false
  FAIL  resetting the form hides the message of a form-associated custom element that is still not valid
  assert_true: after reportValidity(): should match :reported expected true got false
  FAIL  resetting the form hides the message of a button that is still not valid
  assert_true: after reportValidity(): should match :reported expected true got false
  FAIL  a reset button hides the messages of its own form&#39;s controls only
  assert_true: before the reset: should match :reported expected true got false
  FAIL  after a reset, a field starts over: no message until the user leaves it with a value that is not valid
  assert_true: after leaving the field: should match :reported expected true got false
  FAIL  a reset that is canceled leaves the message of an earlier reportValidity()
  assert_true: precondition: after reportValidity(), so only report requested is true: should match :reported expected true got false</pre>

  </details>
- `fielderror-element/tests/report-validity.html`: **failed** (0/18 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  reportValidity() shows the message of a input and leaves :user-invalid as it is; checkValidity() shows nothing
  assert_true: reportValidity() shows the message (#when): should match :reported expected true got false
  FAIL  reportValidity() shows the message of a textarea and leaves :user-invalid as it is; checkValidity() shows nothing
  assert_true: reportValidity() shows the message (#when): should match :reported expected true got false
  FAIL  reportValidity() shows the message of a select and leaves :user-invalid as it is; checkValidity() shows nothing
  assert_true: reportValidity() shows the message (#when): should match :reported expected true got false
  FAIL  reportValidity() shows the message of a button and leaves :user-invalid as it is; checkValidity() shows nothing
  assert_true: reportValidity() shows the message (#when): should match :reported expected true got false
  FAIL  reportValidity() shows the message of a custom element and leaves :user-invalid as it is; checkValidity() shows nothing
  assert_true: reportValidity() shows the message (#when): should match :reported expected true got false
  FAIL  form.reportValidity() shows every message, not only that of the control that gets the focus
  assert_true: the first control (#bubble): should match :reported expected true got false
  FAIL  with form.reportValidity(), canceling the invalid event of one control stops the message of that control only
  assert_true: the control whose invalid event was not canceled (#bubble): should match :reported expected true got false
  FAIL  with reportValidity(), a control&#39;s message is not showing yet in its own invalid event
  assert_true: when reportValidity() has returned (#bubble): should match :reported expected true got false
  FAIL  fieldset.reportValidity() shows no message for the controls in it
  assert_true: the control&#39;s own reportValidity(): should match :reported expected true got false
  FAIL  reportValidity() on a control that is not rendered shows its message
  assert_true: report requested is set whether or not the browser can focus the control or show a bubble at it (#bubble): should match :reported expected true got false
  FAIL  once reported, a control shows its message again whenever it stops being valid
  assert_true: after reportValidity(): should match :reported expected true got false
  FAIL  a clone of a reported control starts with no message
  assert_true: precondition: the original: should match :reported expected true got false
  FAIL  moving a reported control and its message keeps the message
  assert_true: precondition: should match :reported expected true got false
  FAIL  with form.reportValidity(), no message shows before the last invalid event, also not that of an earlier control
  assert_true: when reportValidity() has returned (#bubble): should match :reported expected true got false
  FAIL  a fielderror element that is inserted after the report shows
  assert_true: report requested belongs to the control, and is set whether or not the control has a fielderror element at that time (#when, #bubble): should match :reported expected true got false
  FAIL  a later report that is canceled doesn&#39;t hide the message
  assert_true: precondition: after a report that was not canceled: should match :reported expected true got false
  FAIL  reportValidity() on a control that is valid doesn&#39;t undo an earlier report
  assert_true: precondition: after a report: should match :reported expected true got false
  FAIL  form.reportValidity() shows the messages in a form with novalidate
  assert_true: novalidate is about submissions, and reportValidity() reports as in any form (#bubble): should match :reported expected true got false</pre>

  </details>
- `fielderror-element/tests/rendering.html`: **failed** (3/10 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the default style sheet hides the element until it reports
  assert_equals: reporting expected &quot;block&quot; but got &quot;none&quot;
  FAIL  author rules win, and can use :reported
  assert_equals: reporting expected &quot;flex&quot; but got &quot;none&quot;
  FAIL  the default color has a contrast of at least 4.5:1 with Canvas, in light and dark color schemes
  assert_true: precondition: should match :reported expected true got false
  FAIL  the style sheet in the spec that keeps room for a message
  assert_equals: reporting (#example-reserve-space) expected &quot;visible&quot; but got &quot;hidden&quot;
  FAIL  :reported works in sibling, :has(), :is() and descendant selectors, and the styles follow at once
  assert_equals: reporting: the sibling, the ancestor with :has(), and the child, at once (#the-reported-pseudo-class) expected &quot;rgb(4, 5, 6); 3px; 400&quot; but got &quot;rgb(1, 2, 3); 0px; 700&quot;
  FAIL  :reported in the selector APIs, and only as a pseudo-class without arguments
  assert_array_equals: querySelectorAll() (#the-reported-pseudo-class) lengths differ, expected array [Element node &lt;fielderror id=&quot;e&quot; for=&quot;i&quot;&gt;&lt;b id=&quot;b&quot;&gt;m&lt;/b&gt;&lt;/fielderror&gt;] length 1, got object &quot;[object NodeList]&quot; length 0
  FAIL  an element named fielderror in another namespace is not a fielderror element
  assert_array_equals: only the HTML element is a fielderror element, though the others come first and have the same name (#the-fielderror-element) lengths differ, expected array [Element node &lt;fielderror id=&quot;html&quot; for=&quot;i&quot;&gt;m&lt;/fielderror&gt;] length 1, got object &quot;[object NodeList]&quot; length 0</pre>

  </details>
- `fielderror-element/tests/pointer.html`: **failed** (0/14 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the message is not showing in any event of the click that leaves the field, the click event included
  assert_true: after the click (#when): should match :reported expected true got false
  FAIL  the message waits as long as the pointer is held down
  assert_true: after the click (#when): should match :reported expected true got false
  FAIL  the message shows when the pointer is released somewhere else and the button is not clicked
  assert_true: after the release, though no click event was dispatched at the button (#when): should match :reported expected true got false
  FAIL  the message waits when the press is on something that can&#39;t be focused
  assert_true: after the release (#when): should match :reported expected true got false
  FAIL  reportValidity() shows the message at once, even while the pointer is pressed
  assert_true: report requested is true, so it doesn&#39;t wait (#when): should match :reported expected true got false
  FAIL  a message that is showing stays while the user presses somewhere else
  assert_true: precondition: already showing: should match :reported expected true got false
  FAIL  leaving the field with the Tab key shows the message even if a pointer happens to be pressed
  assert_array_equals: pointer released, :user-invalid, :reported: the wait is only for a press that itself moved the focus out of the control (#when) expected property 2 to be true but got false (expected array [false, true, true] got [false, true, false])
  FAIL  clicking the submit button straight from a field submits the form, although the message would have moved the button
  assert_true: the field the user just left (#when): should match :reported expected true got false
  FAIL  clicking the next field shows the message of the one before, and the wait ends with the click
  assert_true: the message of the field the user left (#when): should match :reported expected true got false
  FAIL  after a tap that leaves the field, the message waits for the click event, which comes after the finger is lifted
  assert_true: after the click (#when): should match :reported expected true got false
  FAIL  tapping the submit button straight from a field submits the form, although the message would have moved the button
  assert_true: the field the user just left (#when): should match :reported expected true got false
  FAIL  the wait ends when the pointer is canceled, because the press turned into a drag
  assert_array_equals: pointercancel fired, the drag ended, :reported: no click event follows, so the wait ends when the pointer is canceled, not when the drag ends (#when) expected property 2 to be true but got false (expected array [true, false, true] got [true, false, false])
  FAIL  the message waits for the activation behavior of the click too, such as a submission
  assert_true: after the click (#when): should match :reported expected true got false
  FAIL  a message waits for the click also when the message of another control is showing
  assert_true: precondition: the message of another control: should match :reported expected true got false</pre>

  </details>
- `fielderror-element/tests/live-updates.html`: **failed** (0/52 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the message follows a change of the control&#39;s value at once
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the control&#39;s value attribute at once
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the control&#39;s value, with setRangeText() at once
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the control&#39;s required attribute at once
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the control&#39;s pattern attribute at once
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the control&#39;s max attribute at once
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the control&#39;s type at once
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the control&#39;s custom message at once
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the control&#39;s disabled attribute at once
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the control&#39;s readonly attribute at once
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the disabled attribute of a fieldset around the control at once
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the control&#39;s place, into a datalist and out of it at once
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of whether the control is in the tree at once
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the control&#39;s ID at once
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of an earlier element with the control&#39;s ID at once
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the message&#39;s for attribute at once
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the message&#39;s for attribute, with htmlFor at once
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the message&#39;s match attribute at once
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the message&#39;s match attribute, with match at once
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of an earlier message for the same control at once
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the match attribute of an earlier message at once
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of a checkbox at once
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of another radio button of the group at once
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the selected option of a select at once
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the text of a textarea at once
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the validity of a custom element at once
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the control&#39;s value by the next frame
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the control&#39;s value attribute by the next frame
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the control&#39;s value, with setRangeText() by the next frame
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the control&#39;s required attribute by the next frame
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the control&#39;s pattern attribute by the next frame
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the control&#39;s max attribute by the next frame
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the control&#39;s type by the next frame
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the control&#39;s custom message by the next frame
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the control&#39;s disabled attribute by the next frame
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the control&#39;s readonly attribute by the next frame
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the disabled attribute of a fieldset around the control by the next frame
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the control&#39;s place, into a datalist and out of it by the next frame
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of whether the control is in the tree by the next frame
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the control&#39;s ID by the next frame
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of an earlier element with the control&#39;s ID by the next frame
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the message&#39;s for attribute by the next frame
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the message&#39;s for attribute, with htmlFor by the next frame
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the message&#39;s match attribute by the next frame
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the message&#39;s match attribute, with match by the next frame
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of an earlier message for the same control by the next frame
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the match attribute of an earlier message by the next frame
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of a checkbox by the next frame
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of another radio button of the group by the next frame
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the selected option of a select by the next frame
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the text of a textarea by the next frame
  assert_true: precondition: after the report: should match :reported expected true got false
  FAIL  the message follows a change of the validity of a custom element by the next frame
  assert_true: precondition: after the report: should match :reported expected true got false</pre>

  </details>
- `fielderror-element/tests/focus.html`: **failed** (0/4 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a control without a fielderror still gets the focus
  assert_true: the message of the second: should match :reported expected true got false
  FAIL  a fielderror in a hidden section reports but is not rendered
  assert_true: a hidden element still reports expected true got false
  FAIL  scrolling a reported control into view brings its message into view too
  assert_true: precondition: should match :reported expected true got false
  FAIL  a control with a message still gets the focus after a submission
  assert_true: the control has a message, so the browser shows no bubble for it (#bubble): should match :reported expected true got false</pre>

  </details>
- `wpt_internal/fielderror-element/manual/bubble-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/fielderror-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>4 passed</summary>

- `fielderror-element/tests/idl.html` (11/11 subtests)
- `fielderror-element/tests/parsing.html` (4/4 subtests)
- `wpt_internal/fielderror-element/idl.html`
- `wpt_internal/fielderror-element/parsing.html`

</details>

### Memory safety: Not passed

234 tests ran as expected, 15 didn't: New failures: wpt_internal/fielderror-element/trees.html, wpt_internal/fielderror-element/reftests/browser-message.html, wpt_internal/fielderror-element/reftests/browser-message-direction.html, wpt_internal/fielderror-element/pointer.html, wpt_internal/fielderror-element/focus.html, wpt_internal/fielderror-element/accessibility.html, wpt_internal/fielderror-element/edge-cases.html, wpt_internal/fielderror-element/submission.html, wpt_internal/fielderror-element/rendering.html, wpt_internal/fielderror-element/report-validity.html, wpt_internal/fielderror-element/which.html, wpt_internal/fielderror-element/reset.html, wpt_internal/fielderror-element/when.html, wpt_internal/fielderror-element/live-updates.html, wpt_internal/fielderror-element/what.html

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

258 tests: 233 passed, 9 skipped, 1 expected failure, 15 failed.

#### Didn't pass or didn't run

- `wpt_internal/fielderror-element/reftests/browser-message-direction.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE403037040 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/fielderror-element/when.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a message shows when the user leaves the field, and goes when the value is valid
    assert_true: after leaving the field: should match :reported expected true got false
  [FAIL] a submission shows every message at once and moves focus to the first
    assert_true: the first: should match :reported expected true got false
  [FAIL] a message does not move a button out from under the pointer
    assert_true: after the click: should match :reported expected true got false
  [FAIL] reportValidity() on the control shows the message
    assert_true: at once: should match :reported expected true got false
  [FAIL] reportValidity() on the form shows the message
    assert_true: at once: should match :reported expected true got false
  [FAIL] requestSubmit() shows the message
    assert_true: at once: should match :reported expected true got false
  [FAIL] canceling the invalid event stops the report of reportValidity(), not of a submission
    assert_true: a submission, which makes :user-invalid match: should match :reported expected true got false</pre>

  </details>
- `wpt_internal/fielderror-element/reset.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] resetting the form hides the message of a input that is still not valid
    assert_true: after reportValidity(): should match :reported expected true got false
  [FAIL] resetting the form hides the message of a textarea that is still not valid
    assert_true: after reportValidity(): should match :reported expected true got false
  [FAIL] resetting the form hides the message of a select that is still not valid
    assert_true: after reportValidity(): should match :reported expected true got false
  [FAIL] resetting the form hides the message of a form-associated custom element that is still not valid
    assert_true: after reportValidity(): should match :reported expected true got false
  [FAIL] resetting the form hides the message of a button that is still not valid
    assert_true: after reportValidity(): should match :reported expected true got false
  [FAIL] a reset button hides the messages of its own form&#39;s controls only
    assert_true: before the reset: should match :reported expected true got false
  [FAIL] after a reset, a field starts over: no message until the user leaves it with a value that is not valid
    assert_true: after leaving the field: should match :reported expected true got false</pre>

  </details>
- `wpt_internal/fielderror-element/which.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the first element that matches a problem shows, and only that one
    assert_equals: an empty value expected &quot;missing&quot; but got &quot;&quot;
  [FAIL] the order in the document is the order of importance
    assert_equals: document order decides, not how exact the match is expected &quot;any&quot; but got &quot;&quot;
  [FAIL] match is a set of ValidityState names, compared ASCII case-insensitively
    assert_equals: &quot;valueMissing&quot; expected true but got false
  [FAIL] match=&quot;customError&quot; is for setCustomValidity()
    assert_equals: no custom error expected &quot;any&quot; but got &quot;&quot;
  [FAIL] the element follows its for attribute
    assert_true: for a: should match :reported expected true got false
  [FAIL] match=&quot;valueMissing&quot; is for valueMissing and nothing else
    assert_equals: only the element whose token names the flag that is true (#the-match-attribute) expected &quot;valueMissing&quot; but got &quot;&quot;
  [FAIL] match=&quot;typeMismatch&quot; is for typeMismatch and nothing else
    assert_equals: only the element whose token names the flag that is true (#the-match-attribute) expected &quot;typeMismatch&quot; but got &quot;&quot;</pre>

  </details>
- `wpt_internal/fielderror-element/report-validity.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] reportValidity() shows the message of a input and leaves :user-invalid as it is; checkValidity() shows nothing
    assert_true: reportValidity() shows the message (#when): should match :reported expected true got false
  [FAIL] reportValidity() shows the message of a textarea and leaves :user-invalid as it is; checkValidity() shows nothing
    assert_true: reportValidity() shows the message (#when): should match :reported expected true got false
  [FAIL] reportValidity() shows the message of a select and leaves :user-invalid as it is; checkValidity() shows nothing
    assert_true: reportValidity() shows the message (#when): should match :reported expected true got false
  [FAIL] reportValidity() shows the message of a button and leaves :user-invalid as it is; checkValidity() shows nothing
    assert_true: reportValidity() shows the message (#when): should match :reported expected true got false
  [FAIL] reportValidity() shows the message of a custom element and leaves :user-invalid as it is; checkValidity() shows nothing
    assert_true: reportValidity() shows the message (#when): should match :reported expected true got false
  [FAIL] form.reportValidity() shows every message, not only that of the control that gets the focus
    assert_true: the first control (#bubble): should match :reported expected true got false
  [FAIL] with form.reportValidity(), canceling the invalid event of one control stops the message of that control only
    assert_true: the control whose invalid event was not canceled (#bubble): should match :reported expected true got false</pre>

  </details>
- `wpt_internal/fielderror-element/rendering.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the default style sheet hides the element until it reports
    assert_equals: reporting expected &quot;block&quot; but got &quot;none&quot;
  [FAIL] author rules win, and can use :reported
    assert_equals: reporting expected &quot;flex&quot; but got &quot;none&quot;
  [FAIL] the default color has a contrast of at least 4.5:1 with Canvas, in light and dark color schemes
    assert_true: precondition: should match :reported expected true got false
  [FAIL] the style sheet in the spec that keeps room for a message
    assert_equals: reporting (#example-reserve-space) expected &quot;visible&quot; but got &quot;hidden&quot;
  [FAIL] :reported works in sibling, :has(), :is() and descendant selectors, and the styles follow at once
    assert_equals: reporting: the sibling, the ancestor with :has(), and the child, at once (#the-reported-pseudo-class) expected &quot;rgb(4, 5, 6); 3px; 400&quot; but got &quot;rgb(1, 2, 3); 0px; 700&quot;
  [FAIL] :reported in the selector APIs, and only as a pseudo-class without arguments
    assert_array_equals: querySelectorAll() (#the-reported-pseudo-class) lengths differ, expected array [Element node &lt;fielderror id=&quot;e&quot; for=&quot;i&quot;&gt;&lt;b id=&quot;b&quot;&gt;m&lt;/b&gt;&lt;/fielderror&gt;] length 1, got object &quot;[object NodeList]&quot; length 0
  [FAIL] an element named fielderror in another namespace is not a fielderror element
    assert_array_equals: only the HTML element is a fielderror element, though the others come first and have the same name (#the-fielderror-element) lengths differ, expected array [Element node &lt;fielderror id=&quot;html&quot; for=&quot;i&quot;&gt;m&lt;/fielderror&gt;] length 1, got object &quot;[object NodeList]&quot; length 0</pre>

  </details>
- `wpt_internal/fielderror-element/submission.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] submitting shows the message of a input, and it goes once the control is valid
    assert_true: after the submission (#when): should match :reported expected true got false
  [FAIL] submitting shows the message of a checkbox, and it goes once the control is valid
    assert_true: after the submission (#when): should match :reported expected true got false
  [FAIL] submitting shows the message of a radio button, and it goes once the control is valid
    assert_true: after the submission (#when): should match :reported expected true got false
  [FAIL] submitting shows the message of a file input, and it goes once the control is valid
    assert_true: after the submission (#when): should match :reported expected true got false
  [FAIL] submitting shows the message of a textarea, and it goes once the control is valid
    assert_true: after the submission (#when): should match :reported expected true got false
  [FAIL] submitting shows the message of a select, and it goes once the control is valid
    assert_true: after the submission (#when): should match :reported expected true got false
  [FAIL] submitting shows the message of a button, and it goes once the control is valid
    assert_true: after the submission (#when): should match :reported expected true got false</pre>

  </details>
- `wpt_internal/fielderror-element/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] invalid, removed and restored for attributes
    assert_true: precondition: should match :reported expected true got false
  [FAIL] removing the element while it reports, and inserting it again
    assert_true: precondition: should match :reported expected true got false
  [FAIL] removing the control while its message shows
    assert_true: report requested stays with the control: should match :reported expected true got false
  [FAIL] a nested fielderror element
    assert_true: the outer element comes first in tree order expected true got false
  [FAIL] match with odd values
    assert_equals: &quot;valuemissing&quot; expected true but got false
  [FAIL] changing the type of the control, and removing the form
    assert_true: precondition: should match :reported expected true got false
  [FAIL] a very long custom message
    assert_greater_than: a long message is shown expected a number greater than 0 but got 0</pre>

  </details>
- `wpt_internal/fielderror-element/accessibility.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a message is not part of its control&#39;s name
    assert_true: precondition: should match :reported expected true got false
  [FAIL] the control&#39;s ARIA attributes are not changed while its message shows
    assert_true: precondition: should match :reported expected true got false
  [FAIL] the element has no role of its own
    assert_true: precondition: with its own message: should match :reported expected true got false
  [FAIL] an aria-describedby attribute that names the message already is not changed
    assert_true: precondition: should match :reported expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/fielderror-element/focus.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a control without a fielderror still gets the focus
    assert_true: the message of the second: should match :reported expected true got false
  [FAIL] a fielderror in a hidden section reports but is not rendered
    assert_true: a hidden element still reports expected true got false
  [FAIL] scrolling a reported control into view brings its message into view too
    assert_true: precondition: should match :reported expected true got false
  [FAIL] a control with a message still gets the focus after a submission
    assert_true: the control has a message, so the browser shows no bubble for it (#bubble): should match :reported expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/fielderror-element/pointer.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the message is not showing in any event of the click that leaves the field, the click event included
    assert_true: after the click (#when): should match :reported expected true got false
  [FAIL] the message waits as long as the pointer is held down
    assert_true: after the click (#when): should match :reported expected true got false
  [FAIL] the message shows when the pointer is released somewhere else and the button is not clicked
    assert_true: after the release, though no click event was dispatched at the button (#when): should match :reported expected true got false
  [FAIL] the message waits when the press is on something that can&#39;t be focused
    assert_true: after the release (#when): should match :reported expected true got false
  [FAIL] reportValidity() shows the message at once, even while the pointer is pressed
    assert_true: report requested is true, so it doesn&#39;t wait (#when): should match :reported expected true got false
  [FAIL] a message that is showing stays while the user presses somewhere else
    assert_true: precondition: already showing: should match :reported expected true got false
  [FAIL] leaving the field with the Tab key shows the message even if a pointer happens to be pressed
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;</pre>

  </details>
- `wpt_internal/fielderror-element/live-updates.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 52 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] the message follows a change of the control&#39;s value at once
    assert_true: precondition: after the report: should match :reported expected true got false
  [FAIL] the message follows a change of the control&#39;s value attribute at once
    assert_true: precondition: after the report: should match :reported expected true got false
  [FAIL] the message follows a change of the control&#39;s value, with setRangeText() at once
    assert_true: precondition: after the report: should match :reported expected true got false
  [FAIL] the message follows a change of the control&#39;s required attribute at once
    assert_true: precondition: after the report: should match :reported expected true got false
  [FAIL] the message follows a change of the control&#39;s pattern attribute at once
    assert_true: precondition: after the report: should match :reported expected true got false
  [FAIL] the message follows a change of the control&#39;s max attribute at once
    assert_true: precondition: after the report: should match :reported expected true got false
  [FAIL] the message follows a change of the control&#39;s type at once</pre>

  </details>
- `wpt_internal/fielderror-element/what.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] an element with only white space and comments shows the browser&#39;s message, and its nodes do not change
    assert_true: precondition: should match :reported expected true got false
  [FAIL] an empty element shows validationMessage, and follows setCustomValidity()
    assert_greater_than: a longer message is wider expected a number greater than 0 but got 0
  [FAIL] an element with contents shows those
    assert_greater_than: the browser&#39;s message once it is empty expected a number greater than 0 but got 0
  [FAIL] an empty element child is a message of the element&#39;s own
    assert_approx_equals: precondition: an empty element shows the browser message (#what) expected 312 +/- 1 but got 0
  [FAIL] an element child that is not rendered is a message of the element&#39;s own
    assert_approx_equals: precondition: an empty element shows the browser message (#what) expected 312 +/- 1 but got 0
  [FAIL] an element child between white space is a message of the element&#39;s own
    assert_approx_equals: precondition: an empty element shows the browser message (#what) expected 312 +/- 1 but got 0
  [FAIL] a no-break space is a message of the element&#39;s own
    assert_approx_equals: precondition: an empty element shows the browser message (#what) expected 312 +/- 1 but got 0</pre>

  </details>
- `wpt_internal/fielderror-element/trees.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a message works in a shadow tree (open)
    assert_true: a control and a message in the same shadow tree (#which): should match :reported expected true got false
  [FAIL] a message works in a shadow tree (closed)
    assert_true: a control and a message in the same shadow tree (#which): should match :reported expected true got false
  [FAIL] a message never shows for a control in another tree, slotted or not
    assert_true: the message in the control&#39;s own tree (#which): should match :reported expected true got false
  [FAIL] the same ID inside and outside a shadow tree names two controls
    assert_true: the control in the form (#when): should match :reported expected true got false
  [FAIL] an element reports in a tree that is not in the document
    assert_true: reporting depends on the trees, not on whether they are in the document (#which) expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/fielderror-element/reftests/browser-message.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE403028558 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/selectors/invalidation/has-complexity.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT PASS FAIL CRASH.
- `wpt_internal/fielderror-element/manual/bubble-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/fielderror-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-search-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-text-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-password-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-tel-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-url-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-textarea-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-email-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>233 passed</summary>

- `external/wpt/html/semantics/forms/constraints/form-validation-validity-patternMismatch.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeOverflow.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-tooShort.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-tooLong.html`
- `external/wpt/html/semantics/forms/constraints/radio-group-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/using-form-attribute.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valid.html`
- `external/wpt/html/semantics/forms/constraints/radio-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-willValidate.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validate.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-typeMismatch.html`
- `external/wpt/html/semantics/forms/constraints/input-number-validity-dynamic-value-no-change.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-customError.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeUnderflow-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-willValidate-datalist.html`
- `external/wpt/html/semantics/forms/constraints/input-pattern-dynamic-value.html`
- `external/wpt/html/semantics/forms/constraints/reportValidity-crash.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-stepMismatch.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-textarea-defaultValue.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeUnderflow.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valueMissing-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-checkValidity.html`
- `external/wpt/html/semantics/forms/constraints/inputwillvalidate.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeOverflow-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/number-input-lang-validationMessage-crash.html`
- `external/wpt/html/semantics/forms/constraints/input-maxlength-emoji.html`
- `external/wpt/html/semantics/forms/constraints/infinite_backtracking.tentative.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-reportValidity.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valid-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-badInput.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html` (TIMEOUT (alone: PASS))
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html` (TIMEOUT TIMEOUT TIMEOUT TIMEOUT (alone: PASS))
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/css/selectors/invalidation/not-001.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/any-link-pseudo.html`
- `external/wpt/css/selectors/invalidation/nth-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/first-child-last-child.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-001-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/nth-child-of-attribute-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/has-pseudoclass-only-crash.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-multiple-document-elements.html`
- `external/wpt/css/selectors/invalidation/part-pseudo.html`
- `external/wpt/css/selectors/invalidation/has-in-sibling-position.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-last-of-type-invalidation.html`
- `external/wpt/css/selectors/invalidation/input-in-range-in-has-with-readonly.html`
- `external/wpt/css/selectors/invalidation/has-unstyled.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/any-link-attribute-removal.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/has-css-nesting-shared.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/where.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-in-adjacent-position.html`
- `external/wpt/css/selectors/invalidation/has-with-is-child-combinator.html`
- `external/wpt/css/selectors/invalidation/quirks-mode-stylesheet-dynamic-add-001.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-checked.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/has-in-parent-position.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-001.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr-largedom.html`
- `external/wpt/css/selectors/invalidation/nth-of-namespace-class-invalidation-crash.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/fullscreen-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/enabled-disabled.html`
- `external/wpt/css/selectors/invalidation/has-append-first-node.html`
- `external/wpt/css/selectors/invalidation/user-valid-user-invalid.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-sibling.html`
- `external/wpt/css/selectors/invalidation/has-side-effect.html`
- `external/wpt/css/selectors/invalidation/negated-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/input-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-003-crash.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo-and-never-matching.html`
- `external/wpt/css/selectors/invalidation/sheet-attribute-selector.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/media-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/has-custom-state-crash.html`
- `external/wpt/css/selectors/invalidation/dir-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-pseudoclass-only.html`
- `external/wpt/css/selectors/invalidation/negated-nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-is.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child-sibling-remove.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/host-context-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-004.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute-xml.xhtml`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-document-element.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/typed-child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/sibling.html`
- `external/wpt/css/selectors/invalidation/is.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-002-crash.html`
- `external/wpt/css/selectors/invalidation/has-in-is-non-subject-compound.html`
- `external/wpt/css/selectors/invalidation/has-sibling-insertion-removal.html`
- `external/wpt/css/selectors/invalidation/host-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-slot-reassignment.html`
- `external/wpt/css/selectors/invalidation/has-shared-argument-multiple-rules.html`
- `external/wpt/css/selectors/invalidation/attribute-or-elemental-selectors-in-has.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-subject-position.html`
- `external/wpt/css/selectors/invalidation/nth-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/has-sibling-propagation.html`
- `external/wpt/css/selectors/invalidation/has-with-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/user-action-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-003.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element-subject-child-mutation.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/id-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/part-dir.html`
- `external/wpt/css/selectors/invalidation/negated-has-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-complex.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-has.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-002.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/location-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/attribute-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/defined-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree-002.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-for-wiping-an-element.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-child-changes.html`
- `external/wpt/css/selectors/invalidation/class-id-attr.html`
- `external/wpt/css/selectors/invalidation/hover-active-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/focus-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-hover.html`
- `external/wpt/css/selectors/invalidation/modal-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-in-ancestor-position.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-first-in-sibling-chain.html`
- `external/wpt/css/selectors/invalidation/placeholder-shown.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-after-removing-non-first-element.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has-display-none.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/part-lang.html`
- `external/wpt/css/selectors/invalidation/negated-first-of-type-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-is.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-xhtml.xhtml`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-001.html`
- `external/wpt/css/selectors/invalidation/option-disabled-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/open-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/not-002.html`
- `external/wpt/css/selectors/invalidation/negated-nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/defined.html`
- `external/wpt/css/selectors/invalidation/input-in-range-disabled-crash.html`
- `external/wpt/css/selectors/invalidation/input-in-range-with-disabled.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-002.html`
- `external/wpt/css/selectors/invalidation/subject-has-invalidation-with-display-none-anchor-element.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/state-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-not.html`
- `external/wpt/css/selectors/invalidation/has-non-identifying-compound-insertion.html`
- `external/wpt/css/selectors/invalidation/target-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class.html`
- `external/wpt/css/selectors/invalidation/media-loading-pseudo-classes-in-has.sub.html`
- `external/wpt/css/selectors/invalidation/input-children-changed.html`
- `external/wpt/css/selectors/invalidation/negated-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class.html`
- `external/wpt/css/selectors/invalidation/attribute.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-headingoffset.html`
- `external/wpt/css/selectors/invalidation/selectorText-dynamic-001.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/child-indexed-pseudo-classes-in-has.html`
- `wpt_internal/fielderror-element/parsing.html`
- `wpt_internal/fielderror-element/idl.html`

</details>

### Regressions: Passed

All 232 tests ran as expected.

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

239 tests: 232 passed, 7 skipped.

#### Didn't pass or didn't run

- `external/wpt/html/semantics/forms/constraints/tooShort-input-tel-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-search-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-textarea-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-url-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-password-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-email-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/forms/constraints/tooShort-input-text-add-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>232 passed</summary>

- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valid-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/inputwillvalidate.html`
- `external/wpt/html/semantics/forms/constraints/input-pattern-dynamic-value.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-stepMismatch.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validate.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeUnderflow.html`
- `external/wpt/html/semantics/forms/constraints/radio-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeOverflow.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valid.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-checkValidity.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-willValidate.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-textarea-defaultValue.html`
- `external/wpt/html/semantics/forms/constraints/input-number-validity-dynamic-value-no-change.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-willValidate-datalist.html`
- `external/wpt/html/semantics/forms/constraints/infinite_backtracking.tentative.html`
- `external/wpt/html/semantics/forms/constraints/input-maxlength-emoji.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-tooLong.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeOverflow-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-badInput.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-typeMismatch.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-patternMismatch.html`
- `external/wpt/html/semantics/forms/constraints/reportValidity-crash.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-tooShort.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-reportValidity.html`
- `external/wpt/html/semantics/forms/constraints/radio-group-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valueMissing.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-valueMissing-weekmonth.html`
- `external/wpt/html/semantics/forms/constraints/using-form-attribute.html`
- `external/wpt/html/semantics/forms/constraints/number-input-lang-validationMessage-crash.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-customError.html`
- `external/wpt/html/semantics/forms/constraints/form-validation-validity-rangeUnderflow-weekmonth.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-002.html`
- `external/wpt/css/selectors/invalidation/crashtests/has-pseudoclass-only-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/nth-child-of-attribute-crash.html`
- `external/wpt/css/selectors/invalidation/any-link-attribute-removal.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/has-sibling-insertion-removal.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/has-in-sibling-position.html`
- `external/wpt/css/selectors/invalidation/nth-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/has-in-is-non-subject-compound.html`
- `external/wpt/css/selectors/invalidation/has-with-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/has-shared-argument-multiple-rules.html`
- `external/wpt/css/selectors/invalidation/has-non-identifying-compound-insertion.html`
- `external/wpt/css/selectors/invalidation/input-children-changed.html`
- `external/wpt/css/selectors/invalidation/has-css-nesting-shared.html`
- `external/wpt/css/selectors/invalidation/user-action-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-002.html`
- `external/wpt/css/selectors/invalidation/nth-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/sibling.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr-largedom.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class.html`
- `external/wpt/css/selectors/invalidation/part-pseudo.html`
- `external/wpt/css/selectors/invalidation/has-sibling.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-document-element.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/target-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/media-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/has-in-adjacent-position.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/negated-has-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-001.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute-xml.xhtml`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/has-pseudoclass-only.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-001.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree-002.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo-and-never-matching.html`
- `external/wpt/css/selectors/invalidation/input-in-range-with-disabled.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-003-crash.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/hover-active-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-has.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/dir-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/first-child-last-child.html`
- `external/wpt/css/selectors/invalidation/negated-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-last-of-type-invalidation.html`
- `external/wpt/css/selectors/invalidation/has-custom-state-crash.html`
- `external/wpt/css/selectors/invalidation/negated-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/fullscreen-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/modal-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/enabled-disabled.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-002-crash.html`
- `external/wpt/css/selectors/invalidation/attribute-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/has-sibling-propagation.html`
- `external/wpt/css/selectors/invalidation/quirks-mode-stylesheet-dynamic-add-001.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-004.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-is.html`
- `external/wpt/css/selectors/invalidation/part-lang.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/placeholder-shown.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-xhtml.xhtml`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/typed-child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/not-002.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/user-valid-user-invalid.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-is.html`
- `external/wpt/css/selectors/invalidation/has-with-is-child-combinator.html`
- `external/wpt/css/selectors/invalidation/open-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-first-of-type-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element-subject-child-mutation.html`
- `external/wpt/css/selectors/invalidation/state-in-has.html`
- `external/wpt/css/selectors/invalidation/sheet-attribute-selector.html`
- `external/wpt/css/selectors/invalidation/has-with-not.html`
- `external/wpt/css/selectors/invalidation/nth-of-namespace-class-invalidation-crash.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-001-crash.html`
- `external/wpt/css/selectors/invalidation/negated-nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-for-wiping-an-element.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/is.html`
- `external/wpt/css/selectors/invalidation/attribute-or-elemental-selectors-in-has.html`
- `external/wpt/css/selectors/invalidation/has-complexity.html`
- `external/wpt/css/selectors/invalidation/subject-has-invalidation-with-display-none-anchor-element.html`
- `external/wpt/css/selectors/invalidation/part-dir.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-headingoffset.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has-display-none.html`
- `external/wpt/css/selectors/invalidation/defined-in-has.html`
- `external/wpt/css/selectors/invalidation/has-in-parent-position.html`
- `external/wpt/css/selectors/invalidation/location-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-subject-position.html`
- `external/wpt/css/selectors/invalidation/defined.html`
- `external/wpt/css/selectors/invalidation/where.html`
- `external/wpt/css/selectors/invalidation/has-append-first-node.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-003.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-child-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/focus-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-complex.html`
- `external/wpt/css/selectors/invalidation/any-link-pseudo.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-multiple-document-elements.html`
- `external/wpt/css/selectors/invalidation/input-in-range-disabled-crash.html`
- `external/wpt/css/selectors/invalidation/class-id-attr.html`
- `external/wpt/css/selectors/invalidation/has-in-ancestor-position.html`
- `external/wpt/css/selectors/invalidation/host-context-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/attribute.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-after-removing-non-first-element.html`
- `external/wpt/css/selectors/invalidation/media-loading-pseudo-classes-in-has.sub.html`
- `external/wpt/css/selectors/invalidation/selectorText-dynamic-001.html`
- `external/wpt/css/selectors/invalidation/input-in-range-in-has-with-readonly.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-has.html`
- `external/wpt/css/selectors/invalidation/host-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-checked.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-slot-reassignment.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/option-disabled-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-unstyled.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child-sibling-remove.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-hover.html`
- `external/wpt/css/selectors/invalidation/has-side-effect.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/input-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute.html`
- `external/wpt/css/selectors/invalidation/not-001.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-first-in-sibling-chain.html`
- `external/wpt/css/selectors/invalidation/id-added-and-removed.html`

</details>

### Security review: Passed

- No new IPC, no cross-origin data, no parsing of untrusted input in C++ beyond splitting the match attribute with SpaceSplitString and comparing tokens with EqualIgnoringAsciiCase (no indexing).
- GC objects are held with Member/WeakMember and traced; the registry is a `Supplement<Document>`, the wait listener is a NativeEventListener added to and removed from the window, and the end of the wait is posted with WrapWeakPersistent.
- No script runs during style or layout: :reported only reads state, and the shadow text and lang are updated at the start of UpdateStyleAndLayoutTreeForThisDocument (under ScriptForbiddenScope, guarded by StateAllowsTreeMutations), like the scheduled shadow tree creations there; Text changes in a UA shadow tree dispatch no events.
- The bubble decision updates style and layout from ShowValidationMessage, which already updates layout and may focus (and so run script) just before.
- The page learns nothing new: the shown text is validationMessage, which script can already read; the span's lang reveals the browser language, as validationMessage's wording already does (spec #security-privacy).
- Independent review: ok.
- All work stays in the renderer, with no IPC and no new data leaving the page: the browser message it shows is the control's validationMessage, which script can already read.
- It lives in a closed user agent shadow tree, and for resolves only inside the fielderror's own tree scope, so nothing crosses a shadow boundary or origin.
- Garbage-collected state is traced or weak, and DOM changes run under ScriptForbiddenScope at the point where base already builds UA shadow trees.
- The review fixed a redundant accessibility-invalidation loop and a possible DCHECK during accessibility serialization.

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Pending**

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/fielderror-element`.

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
