# The `confirm` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-26 rebuilt this patch on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

107/113 proposal tests; web_tests: 8 tests ran as expected, 4 didn't: New failures: wpt_internal/confirm-attribute/reftests/backdrop.html, wpt_internal/confirm-attribute/styling.html, wpt_internal/confirm-attribute/new-tab.html, wpt_internal/confirm-attribute/prompt.html

Ran 2026-12-26 00:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

25 tests: 17 passed, 2 skipped, 6 failed.

#### Didn't pass or didn't run

- `confirm-attribute/tests/styling.html`: **failed** (0/5 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  ::confirm and ::confirm::backdrop parse
  assert_true: ::confirm is a pseudo-element selector (#styling) expected true got false
  FAIL  the prompt&#39;s contents aren&#39;t exposed to selectors
  assert_true: precondition: ::confirm parses (#styling) expected true got false
  FAIL  the user agent style sheet styles ::confirm like a modal dialog
  assert_equals: position: fixed (#styling, user agent style sheet) expected &quot;fixed&quot; but got &quot;&quot;
  FAIL  ::confirm inherits from the element that asked
  assert_equals: ::confirm inherits letter-spacing from its originating element (#styling) expected &quot;3px&quot; but got &quot;&quot;
  FAIL  author rules for ::confirm style the prompt
  assert_equals: an author rule for button.danger::confirm applies to the prompt (#styling) expected &quot;16px&quot; but got &quot;&quot;</pre>

  </details>
- `confirm-attribute/tests/reftests/backdrop.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like backdrop-ref.html
  The screenshots differ in 784896 places.</pre>

  </details>
- `wpt_internal/confirm-attribute/reftests/backdrop.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000352402105560 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/confirm-attribute/styling.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] ::confirm and ::confirm::backdrop parse
    assert_true: ::confirm is a pseudo-element selector (#styling) expected true got false
  [FAIL] the prompt&#39;s contents aren&#39;t exposed to selectors
    assert_true: precondition: ::confirm parses (#styling) expected true got false
  [FAIL] the user agent style sheet styles ::confirm like a modal dialog
    assert_equals: position: fixed (#styling, user agent style sheet) expected &quot;fixed&quot; but got &quot;&quot;
  [FAIL] ::confirm inherits from the element that asked
    assert_equals: ::confirm inherits letter-spacing from its originating element (#styling) expected &quot;3px&quot; but got &quot;&quot;
  [FAIL] author rules for ::confirm style the prompt
    assert_equals: an author rule for button.danger::confirm applies to the prompt (#styling) expected &quot;16px&quot; but got &quot;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/confirm-attribute/new-tab.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a link opened with Control and a click asks first, and opens nothing if the user declines
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] a link opened with Control and a click opens elsewhere after the user confirms
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] a link opened with Shift and a click asks first, and opens nothing if the user declines
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] a link opened with Shift and a click opens elsewhere after the user confirms
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/confirm-attribute/prompt.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the rest of the page is inert while the prompt is open
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/confirm-attribute/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/confirm-attribute/manual/prompt-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>17 passed</summary>

- `confirm-attribute/tests/actions.html` (18/18 subtests)
- `confirm-attribute/tests/activation.html` (2/2 subtests)
- `confirm-attribute/tests/applies.html` (7/7 subtests)
- `confirm-attribute/tests/changes.html` (17/17 subtests)
- `confirm-attribute/tests/events.html` (7/7 subtests)
- `confirm-attribute/tests/idl.html` (19/19 subtests)
- `confirm-attribute/tests/new-tab.html` (6/6 subtests)
- `confirm-attribute/tests/prompt.html` (15/15 subtests)
- `confirm-attribute/tests/submit.html` (16/16 subtests)
- `wpt_internal/confirm-attribute/submit.html`
- `wpt_internal/confirm-attribute/activation.html`
- `wpt_internal/confirm-attribute/events.html`
- `wpt_internal/confirm-attribute/applies.html`
- `wpt_internal/confirm-attribute/idl.html`
- `wpt_internal/confirm-attribute/edge-cases.html`
- `wpt_internal/confirm-attribute/actions.html`
- `wpt_internal/confirm-attribute/changes.html`

</details>

### Memory safety: Not passed

145 tests ran as expected, 7 didn't: 3 of them also fail without the feature. New failures: wpt_internal/confirm-attribute/reftests/backdrop.html, wpt_internal/confirm-attribute/prompt.html, wpt_internal/confirm-attribute/new-tab.html, wpt_internal/confirm-attribute/styling.html

Ran 2026-12-26 00:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

154 tests: 143 passed, 2 skipped, 2 expected failures, 3 known failures, 4 failed.

#### Didn't pass or didn't run

- `wpt_internal/confirm-attribute/reftests/backdrop.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC0210CC08 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/confirm-attribute/prompt.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the rest of the page is inert while the prompt is open
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/confirm-attribute/new-tab.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a link opened with Control and a click asks first, and opens nothing if the user declines
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] a link opened with Control and a click opens elsewhere after the user confirms
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] a link opened with Shift and a click asks first, and opens nothing if the user declines
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] a link opened with Shift and a click opens elsewhere after the user confirms
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/confirm-attribute/styling.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] ::confirm and ::confirm::backdrop parse
    assert_true: ::confirm is a pseudo-element selector (#styling) expected true got false
  [FAIL] the prompt&#39;s contents aren&#39;t exposed to selectors
    assert_true: precondition: ::confirm parses (#styling) expected true got false
  [FAIL] the user agent style sheet styles ::confirm like a modal dialog
    assert_equals: position: fixed (#styling, user agent style sheet) expected &quot;fixed&quot; but got &quot;&quot;
  [FAIL] ::confirm inherits from the element that asked
    assert_equals: ::confirm inherits letter-spacing from its originating element (#styling) expected &quot;3px&quot; but got &quot;&quot;
  [FAIL] author rules for ::confirm style the prompt
    assert_equals: an author rule for button.danger::confirm applies to the prompt (#styling) expected &quot;16px&quot; but got &quot;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with every proposal feature turned off in this build, so no proposal caused it.
- `external/wpt/html/semantics/links/following-hyperlinks/activation-behavior.window.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] &lt;a&gt; that is not connected should be followed
    assert_unreached: Reached unreachable code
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
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_useractivation_multi_globals.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-video-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Unhandled rejection: The element has no supported sources.
  [FAIL] invoking video with play-pause action makes video play
    assert_false: expected false got true
  [FAIL] invoking playing video with play-pause action pauses it
    assert_false: expected false got true
  [FAIL] invoking video with play action makes video play
    assert_false: expected false got true
  [FAIL] invoking playing video with play action is a no-op
    assert_false: expected false got true
  [FAIL] invoking playing video with pause action makes it pause
    assert_false: expected false got true
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/confirm-attribute/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/confirm-attribute/manual/prompt-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>143 passed</summary>

- `wpt_internal/confirm-attribute/submit.html`
- `wpt_internal/confirm-attribute/applies.html`
- `wpt_internal/confirm-attribute/activation.html`
- `wpt_internal/confirm-attribute/idl.html`
- `wpt_internal/confirm-attribute/events.html`
- `wpt_internal/confirm-attribute/changes.html`
- `wpt_internal/confirm-attribute/actions.html`
- `wpt_internal/confirm-attribute/edge-cases.html`
- `external/wpt/html/semantics/forms/the-button-element/button-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-button-element/button-menu-historical.html`
- `external/wpt/html/semantics/forms/the-button-element/button-activate.html`
- `external/wpt/html/semantics/forms/the-button-element/controls-inside-link-activation.tentative.html`
- `external/wpt/html/semantics/forms/the-button-element/button-labels.html`
- `external/wpt/html/semantics/forms/the-button-element/button-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-children.html`
- `external/wpt/html/semantics/forms/the-button-element/active-onblur.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-submits-with-commandfor.html`
- `external/wpt/html/semantics/forms/the-button-element/button-type.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validation.html`
- `external/wpt/html/semantics/forms/the-button-element/button-form-refers-to-elements-with-duplicate-ids-crash.html`
- `external/wpt/html/semantics/forms/the-button-element/button-type-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-children-jssubmit.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-children.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-resets-with-commandfor.html`
- `external/wpt/html/semantics/forms/the-button-element/button-willvalidate-readonly-attribute.html`
- `external/wpt/html/semantics/forms/the-button-element/button-willvalidate.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-submits.html`
- `external/wpt/html/semantics/forms/the-button-element/button-events.html`
- `external/wpt/html/semantics/forms/the-button-element/button-activate-keyup-prevented.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validationmessage.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validity.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html` (TIMEOUT (alone: PASS))
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-strict-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-no-referrer-when-downgrade.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-same-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-strict-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-unsafe-url.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-no-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-unsafe-url.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-no-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy-navigate-event.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-same-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-strict-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-strict-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-no-referrer-when-downgrade.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy-overrides-document-policy.html`
- `external/wpt/html/semantics/links/following-hyperlinks/active-document.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_implicit_noopener.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-special-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_getter.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-parsable-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/area-without-href-activation-crash.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_noopener.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/anchor-src-encoding.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/rel-opener-prevents-browsing-context-group-change.tentative.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/html-hyperlink-element-utils-href.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_useractivation.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/rel-attribute-clearing.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_implicit_noopener_base.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-special-opaque-path-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_attribute-getter-setter.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/a-href-javascript-url-carriage-return.html`
- `external/wpt/html/semantics/links/linktypes/link-type-stylesheet/process-stylesheet-linked-resource-ascii-case-insensitive.html`
- `external/wpt/html/semantics/links/linktypes/alternate-css.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/toggleevent-source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/commandfor-shadow-host.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-dispatch-shadow.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch-content-attribute.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-close-target-non-dialog-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/fullscreen-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/generic-eventtarget-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch.html`

</details>

### Regressions: Passed

139 tests ran as expected, 1 didn't: 1 of them also fail without the feature.

Ran 2026-12-26 00:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

140 tests: 136 passed, 3 expected failures, 1 known failure.

#### Didn't pass or didn't run

- `external/wpt/html/semantics/links/hyperlink-auditing/headers.optional.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] headers
    assert_true: Condition never became true expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_useractivation_multi_globals.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Unhandled rejection: The play() request was interrupted by a call to pause(). https://goo.gl/LdLk22
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-video-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Unhandled rejection: The element has no supported sources.
  [FAIL] invoking video with play-pause action makes video play
    assert_false: expected false got true
  [FAIL] invoking playing video with play-pause action pauses it
    assert_false: expected false got true
  [FAIL] invoking video with play action makes video play
    assert_false: expected false got true
  [FAIL] invoking playing video with play action is a no-op
    assert_false: expected false got true
  [FAIL] invoking playing video with pause action makes it pause
    assert_false: expected false got true
  Harness: the test ran to completion.</pre>

  </details>

<details markdown="1"><summary>136 passed</summary>

- `external/wpt/html/semantics/forms/the-button-element/button-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-submits.html`
- `external/wpt/html/semantics/forms/the-button-element/button-labels.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-submits-with-commandfor.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-children.html`
- `external/wpt/html/semantics/forms/the-button-element/button-events.html`
- `external/wpt/html/semantics/forms/the-button-element/button-form-refers-to-elements-with-duplicate-ids-crash.html`
- `external/wpt/html/semantics/forms/the-button-element/button-willvalidate.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-menu-historical.html`
- `external/wpt/html/semantics/forms/the-button-element/button-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-willvalidate-readonly-attribute.html`
- `external/wpt/html/semantics/forms/the-button-element/button-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-button-element/active-onblur.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-button-element/button-type.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validationmessage.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-resets-with-commandfor.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-children-jssubmit.html`
- `external/wpt/html/semantics/forms/the-button-element/button-activate.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validation.html`
- `external/wpt/html/semantics/forms/the-button-element/controls-inside-link-activation.tentative.html`
- `external/wpt/html/semantics/forms/the-button-element/button-type-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-children.html`
- `external/wpt/html/semantics/forms/the-button-element/button-activate-keyup-prevented.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/links/linktypes/link-type-stylesheet/process-stylesheet-linked-resource-ascii-case-insensitive.html`
- `external/wpt/html/semantics/links/linktypes/alternate-css.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/anchor-src-encoding.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/area-without-href-activation-crash.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/a-href-javascript-url-carriage-return.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/rel-attribute-clearing.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_attribute-getter-setter.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_getter.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-parsable-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_useractivation.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_implicit_noopener.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_noopener.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_implicit_noopener_base.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/html-hyperlink-element-utils-href.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-special-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-special-opaque-path-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/rel-opener-prevents-browsing-context-group-change.tentative.html`
- `external/wpt/html/semantics/links/following-hyperlinks/active-document.window.html`
- `external/wpt/html/semantics/links/following-hyperlinks/activation-behavior.window.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-strict-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-strict-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-no-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-no-referrer-when-downgrade.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy-navigate-event.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-strict-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-no-referrer-when-downgrade.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-same-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-no-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-same-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-unsafe-url.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy-overrides-document-policy.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-unsafe-url.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-strict-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch-content-attribute.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-close-target-non-dialog-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/fullscreen-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-dispatch-shadow.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/generic-eventtarget-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/commandfor-shadow-host.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/toggleevent-source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html`

</details>

### Security review: Passed

- No new parsing or IPC.
- The message is set as text content and as an aria-label of user-agent elements in a closed user-agent shadow root, never parsed as markup.
- The prompt is an ordinary modal `<dialog>` in the page's own document (top layer, inert, close watcher), so it can't show anything a page couldn't show with showModal(), it doesn't look like browser UI, and it doesn't block other pages.
- Script runs at the same points as before (activation behavior, form submission) plus when the user answers, never during style or layout.
- Removing an element closes its prompt before the removal starts (from RemoveChild/RemoveChildren, at the point where blur events already run), skipped whenever script or event dispatch is forbidden; RemoveChild re-checks the child's parent afterwards as it already does for blur handlers.
- Other removals only update a map and post a task to close the dialog.
- The check for elements that can no longer ask runs from an internal animation frame callback, after the page's own callbacks and before style and layout, works on a copy of the open prompts and re-reads the map after each decline event.
- All references are Oilpan Members, the posted task holds a Persistent only until it runs, and the controller re-checks state after script: a prompt whose dialog went away is discarded, the confirmed-action pass-through is consumed once, and PrepareForSubmission re-checks the frame and connection as it always does.
- Nothing is cross-origin.

Ran 2026-12-26 00:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Not passed**: 34/34 proposal tests; web_tests: 4 tests ran as expected, 1 didn't: New failures: wpt_internal/confirm-attribute/prompt.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/confirm-attribute`.

Ran 2026-12-18 05:17 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.7 minutes.

9 tests: 8 passed, 1 failed.

### Didn't pass or didn't run

- `wpt_internal/confirm-attribute/prompt.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the rest of the page is inert while the prompt is open
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>

<details markdown="1"><summary>8 passed</summary>

- `confirm-attribute/tests/actions.html` (10/10 subtests)
- `confirm-attribute/tests/idl.html` (8/8 subtests)
- `confirm-attribute/tests/prompt.html` (7/7 subtests)
- `confirm-attribute/tests/submit.html` (9/9 subtests)
- `wpt_internal/confirm-attribute/edge-cases.html`
- `wpt_internal/confirm-attribute/idl.html`
- `wpt_internal/confirm-attribute/actions.html`
- `wpt_internal/confirm-attribute/submit.html`

</details>

## Memory safety

**Not passed**: 139 tests ran as expected (137 passed, 2 didn't), 6 didn't: New failures: external/wpt/html/semantics/links/hyperlink-auditing/headers.optional.html, wpt_internal/confirm-attribute/submit.html, wpt_internal/confirm-attribute/edge-cases.html, wpt_internal/confirm-attribute/actions.html, wpt_internal/confirm-attribute/prompt.html

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

Ran 2026-12-18 05:17 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 3.2 minutes.

145 tests: 137 passed, 2 expected failures, 1 flaky, 5 failed.

### Didn't pass or didn't run

- `external/wpt/html/semantics/links/hyperlink-auditing/headers.optional.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] headers
    assert_true: Condition never became true expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/confirm-attribute/submit.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] declining fires cancel at the button and doesn&#39;t submit
    assert_array_equals: nothing but the click before the answer lengths differ, expected array [&quot;click:b&quot;] length 1, got [&quot;click:b&quot;, &quot;confirm:b&quot;, &quot;submit:f&quot;] length 3
  [FAIL] confirming fires confirm, then submit with the button as submitter
    assert_array_equals: lengths differ, expected array [&quot;click:b&quot;, &quot;confirm:b&quot;, &quot;submit:f&quot;] length 3, got [&quot;click:b&quot;, &quot;confirm:b&quot;, &quot;submit:f&quot;, &quot;click:b&quot;, &quot;confirm:b&quot;, &quot;submit:f&quot;] length 6
  [FAIL] the prompt shows only after constraint validation passes
    assert_array_equals: valid lengths differ, expected array [&quot;click:b&quot;, &quot;confirm:b&quot;, &quot;submit:f&quot;] length 3, got [&quot;click:b&quot;, &quot;confirm:b&quot;, &quot;submit:f&quot;, &quot;click:b&quot;, &quot;confirm:b&quot;, &quot;submit:f&quot;] length 6
  [FAIL] formnovalidate skips validation but still asks
    assert_array_equals: lengths differ, expected array [&quot;click:b&quot;, &quot;confirm:b&quot;, &quot;submit:f&quot;] length 3, got [&quot;click:b&quot;, &quot;confirm:b&quot;, &quot;submit:f&quot;, &quot;click:b&quot;, &quot;confirm:b&quot;, &quot;submit:f&quot;] length 6
  [FAIL] implicit submission asks when the default button has the attribute
    assert_equals: expected &quot;cancel&quot; but got &quot;confirm&quot;
  [FAIL] requestSubmit(button) asks, and requestSubmit() doesn&#39;t
    assert_array_equals: lengths differ, expected array [&quot;confirm:b&quot;, &quot;submit:f&quot;, &quot;submit:f&quot;] length 3, got [&quot;confirm:b&quot;, &quot;submit:f&quot;, &quot;click:b&quot;, &quot;confirm:b&quot;, &quot;submit:f&quot;, &quot;submit:f&quot;] length 6
  [FAIL] input type=submit and type=image ask too
    assert_array_equals: lengths differ, expected array [&quot;click:submit&quot;, &quot;confirm:submit&quot;, &quot;submit:f&quot;, &quot;click:image&quot;, &quot;confirm:image&quot;, &quot;submit:f&quot;] length 6, got [&quot;click:submit&quot;, &quot;confirm:submit&quot;, &quot;submit:f&quot;, &quot;click:image&quot;, &quot;confirm:image&quot;, &quot;submit:f&quot;, &quot;click:image&quot;, &quot;confirm:image&quot;, &quot;submit:f&quot;, &quot;click:submit&quot;, &quot;confirm:submit&quot;, &quot;submit:f&quot;] length 12</pre>

  </details>
- `wpt_internal/confirm-attribute/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a button inside a link asks for itself only
    assert_array_equals: only the button asks lengths differ, expected array [&quot;click:b&quot;, &quot;confirm:b&quot;] length 2, got [&quot;click:b&quot;, &quot;confirm:b&quot;, &quot;confirm:a&quot;] length 3
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/confirm-attribute/actions.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a reset button resets only after the user confirms
    assert_equals: expected &quot;cancel&quot; but got &quot;confirm&quot;
  [FAIL] a custom command fires only after the user confirms
    assert_array_equals: lengths differ, expected array [&quot;click:b&quot;, &quot;cancel:b&quot;, &quot;click:b&quot;, &quot;confirm:b&quot;, &quot;command:list&quot;] length 5, got [&quot;click:b&quot;, &quot;confirm:b&quot;, &quot;command:list&quot;, &quot;click:b&quot;, &quot;confirm:b&quot;, &quot;command:list&quot;, &quot;click:b&quot;, &quot;confirm:b&quot;, &quot;command:list&quot;, &quot;click:b&quot;, &quot;confirm:b&quot;, &quot;command:list&quot;] length 12
  [FAIL] a built-in command runs only after the user confirms
    assert_false: declined expected false got true
  [FAIL] a command button in a form asks before its command, and doesn&#39;t submit
    assert_array_equals: lengths differ, expected array [&quot;click:b&quot;, &quot;confirm:b&quot;, &quot;command:list&quot;] length 3, got [&quot;click:b&quot;, &quot;confirm:b&quot;, &quot;command:list&quot;, &quot;click:b&quot;, &quot;confirm:b&quot;, &quot;command:list&quot;] length 6
  [FAIL] a popover target button shows or hides the popover only after the user confirms
    assert_true: confirmed expected true got false
  [FAIL] a link is followed only after the user confirms
    assert_equals: declined expected &quot;&quot; but got &quot;#signed-out&quot;
  [FAIL] a button with no action of its own asks, and fires confirm or cancel
    assert_equals: expected &quot;confirm&quot; but got &quot;no answer&quot;</pre>

  </details>
- `wpt_internal/confirm-attribute/prompt.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] focus starts on the cancel button, so Enter declines
    assert_equals: expected &quot;cancel&quot; but got &quot;confirm&quot;
  [FAIL] Esc declines
    assert_equals: expected &quot;cancel&quot; but got &quot;no answer&quot;
  [FAIL] focus moves into the prompt, and back to the element when it closes
    assert_not_equals: focus is in the prompt got disallowed value Element node &lt;button type=&quot;button&quot; id=&quot;b&quot; confirm=&quot;Delete this file?&quot;&gt;...
  [FAIL] the rest of the page is inert while the prompt is open
    assert_array_equals: lengths differ, expected array [&quot;click:b&quot;, &quot;cancel:b&quot;] length 2, got [&quot;click:b&quot;, &quot;confirm:b&quot;, &quot;click:other&quot;] length 3
  [FAIL] activating the element again while its prompt is open doesn&#39;t open another
    assert_equals: expected 1 but got 3
  [FAIL] removing the element closes its prompt without an answer
    assert_false: expected false got true
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/links/following-hyperlinks/activation-behavior.window.html`: **flaky** (FAIL PASS). Passed on a retry: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] &lt;a&gt; that is not connected should be followed
    assert_unreached: Reached unreachable code
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_useractivation_multi_globals.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-video-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Unhandled rejection: The element has no supported sources.
  [FAIL] invoking video with play-pause action makes video play
    assert_false: expected false got true
  [FAIL] invoking playing video with play-pause action pauses it
    assert_false: expected false got true
  [FAIL] invoking video with play action makes video play
    assert_false: expected false got true
  [FAIL] invoking playing video with play action is a no-op
    assert_false: expected false got true
  [FAIL] invoking playing video with pause action makes it pause
    assert_false: expected false got true
  Harness: the test ran to completion.</pre>

  </details>

<details markdown="1"><summary>137 passed</summary>

- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/the-button-element/button-activate.html`
- `external/wpt/html/semantics/forms/the-button-element/button-willvalidate-readonly-attribute.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-children-jssubmit.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validation.html`
- `external/wpt/html/semantics/forms/the-button-element/button-labels.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-submits.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-menu-historical.html`
- `external/wpt/html/semantics/forms/the-button-element/button-type.html`
- `external/wpt/html/semantics/forms/the-button-element/button-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-children.html`
- `external/wpt/html/semantics/forms/the-button-element/button-activate-keyup-prevented.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-children.html`
- `external/wpt/html/semantics/forms/the-button-element/button-events.html`
- `external/wpt/html/semantics/forms/the-button-element/button-type-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-submits-with-commandfor.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-resets-with-commandfor.html`
- `external/wpt/html/semantics/forms/the-button-element/button-willvalidate.html`
- `external/wpt/html/semantics/forms/the-button-element/active-onblur.html`
- `external/wpt/html/semantics/forms/the-button-element/button-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-button-element/controls-inside-link-activation.tentative.html`
- `external/wpt/html/semantics/forms/the-button-element/button-form-refers-to-elements-with-duplicate-ids-crash.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validationmessage.html`
- `external/wpt/html/semantics/forms/the-button-element/button-checkvalidity.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-no-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-same-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-same-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy-overrides-document-policy.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-no-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-strict-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-no-referrer-when-downgrade.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-strict-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-strict-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-unsafe-url.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy-navigate-event.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-strict-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-unsafe-url.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-no-referrer-when-downgrade.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/following-hyperlinks/active-document.window.html`
- `external/wpt/html/semantics/links/linktypes/alternate-css.html`
- `external/wpt/html/semantics/links/linktypes/link-type-stylesheet/process-stylesheet-linked-resource-ascii-case-insensitive.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/rel-opener-prevents-browsing-context-group-change.tentative.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-special-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/area-without-href-activation-crash.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_noopener.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_useractivation.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/rel-attribute-clearing.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-parsable-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_attribute-getter-setter.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_getter.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/anchor-src-encoding.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/html-hyperlink-element-utils-href.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-special-opaque-path-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/a-href-javascript-url-carriage-return.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_implicit_noopener.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_implicit_noopener_base.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/commandfor-shadow-host.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-dispatch-shadow.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/toggleevent-source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-close-target-non-dialog-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/fullscreen-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/generic-eventtarget-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch-content-attribute.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-behavior.tentative.html`
- `wpt_internal/confirm-attribute/idl.html`

</details>

## Regressions

**Passed**: 139 tests ran as expected (136 passed, 3 didn't), 1 didn't: 1 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

Ran 2026-12-18 05:17 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 12.5 minutes.

140 tests: 136 passed, 3 expected failures, 1 known failure.

### Didn't pass or didn't run

- `external/wpt/html/semantics/links/hyperlink-auditing/headers.optional.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] headers
    assert_true: Condition never became true expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_useractivation_multi_globals.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-video-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Unhandled rejection: The element has no supported sources.
  [FAIL] invoking video with play-pause action makes video play
    assert_false: expected false got true
  [FAIL] invoking playing video with play-pause action pauses it
    assert_false: expected false got true
  [FAIL] invoking video with play action makes video play
    assert_false: expected false got true
  [FAIL] invoking playing video with play action is a no-op
    assert_false: expected false got true
  [FAIL] invoking playing video with pause action makes it pause
    assert_false: expected false got true
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Unhandled rejection: The play() request was interrupted by a call to pause(). https://goo.gl/LdLk22
  Harness: the test ran to completion.</pre>

  </details>

<details markdown="1"><summary>136 passed</summary>

- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/anchor-src-encoding.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_useractivation.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/rel-attribute-clearing.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/a-href-javascript-url-carriage-return.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/rel-opener-prevents-browsing-context-group-change.tentative.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/html-hyperlink-element-utils-href.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-special-opaque-path-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-parsable-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_noopener.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_implicit_noopener.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-special-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_implicit_noopener_base.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_getter.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_attribute-getter-setter.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/area-without-href-activation-crash.html`
- `external/wpt/html/semantics/links/linktypes/alternate-css.html`
- `external/wpt/html/semantics/links/linktypes/link-type-stylesheet/process-stylesheet-linked-resource-ascii-case-insensitive.html`
- `external/wpt/html/semantics/links/following-hyperlinks/active-document.window.html`
- `external/wpt/html/semantics/links/following-hyperlinks/activation-behavior.window.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy-overrides-document-policy.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-strict-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-no-referrer-when-downgrade.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy-navigate-event.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-unsafe-url.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-no-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-strict-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-unsafe-url.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-no-referrer-when-downgrade.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-no-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-strict-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-strict-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-same-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-same-origin.html`
- `external/wpt/html/semantics/forms/the-button-element/button-labels.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-children-jssubmit.html`
- `external/wpt/html/semantics/forms/the-button-element/button-willvalidate.html`
- `external/wpt/html/semantics/forms/the-button-element/button-activate.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-children.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-submits-with-commandfor.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validation.html`
- `external/wpt/html/semantics/forms/the-button-element/button-willvalidate-readonly-attribute.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validationmessage.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validity.html`
- `external/wpt/html/semantics/forms/the-button-element/controls-inside-link-activation.tentative.html`
- `external/wpt/html/semantics/forms/the-button-element/active-onblur.html`
- `external/wpt/html/semantics/forms/the-button-element/button-events.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-submits.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-resets-with-commandfor.html`
- `external/wpt/html/semantics/forms/the-button-element/button-type.html`
- `external/wpt/html/semantics/forms/the-button-element/button-form-refers-to-elements-with-duplicate-ids-crash.html`
- `external/wpt/html/semantics/forms/the-button-element/button-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-button-element/button-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-menu-historical.html`
- `external/wpt/html/semantics/forms/the-button-element/button-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-activate-keyup-prevented.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-children.html`
- `external/wpt/html/semantics/forms/the-button-element/button-type-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch-content-attribute.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/generic-eventtarget-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/toggleevent-source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-dispatch-shadow.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/commandfor-shadow-host.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-close-target-non-dialog-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/fullscreen-behavior.tentative.html`

</details>

## Performance

**Passed**: blink_perf.events -0.2% overall (slowest story EventsDispatchingInDeeplyNestedV1ShadowTrees_html_1 0.4%); blink_perf.dom 0% overall (slowest story deep_tree_clonenode_html_1 4.7%). Medians of 3 rounds on a shared PC; fails above 10%.

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

Ran 2026-12-18 05:17 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 60.8 minutes.

27 stories: 27 passed.

<details markdown="1"><summary>27 passed</summary>

- `blink_perf.events/hit_test_lots_of_layers_html_1 (hit-test-lots-of-layers)` (-0.7%)
- `blink_perf.events/is_input_pending_include_continuous_events_html_1 (is-input-pending-include-continuous-events)` (-0.2%)
- `blink_perf.events/is_input_pending_default_events_html_1 (is-input-pending-default-events)` (-0.3%)
- `blink_perf.events/EventsDispatchingInV1ShadowTrees_html_1 (EventsDispatchingInV1ShadowTrees)` (-0.4%)
- `blink_perf.events/EventsDispatchingInDeeplyNestedV1ShadowTrees_html_1 (EventsDispatchingInDeeplyNestedV1ShadowTrees)` (0.4%)
- `blink_perf.events/EventsDispatching_html_1 (EventsDispatching)` (0%)
- `blink_perf.dom/select_single_remove_html_1 (select-single-remove)` (-0.5%)
- `blink_perf.dom/select_multiple_add_html_1 (select-multiple-add)` (-0.9%)
- `blink_perf.dom/remove_text_nodes_under_subtree_observer_html_1 (remove-text-nodes-under-subtree-observer)` (0.2%)
- `blink_perf.dom/select_open_picker_html_1 (select-open-picker)` (1%)
- `blink_perf.dom/custom_element_default_style_html_1 (custom-element-default-style)` (-0.2%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_html_1 (child-list-mutation-with-unrelated-observer)` (-0.6%)
- `blink_perf.dom/insert_text_with_dir_auto_html_1 (insert-text-with-dir-auto)` (-0.2%)
- `blink_perf.dom/select_single_add_html_1 (select-single-add)` (-0.4%)
- `blink_perf.dom/clone_node_containing_form_elements_inserted_into_collection_html_1 (clone-node-containing-form-elements-inserted-into-collection)` (0.1%)
- `blink_perf.dom/customizable_select_single_remove_html_1 (customizable-select-single-remove)` (0.1%)
- `blink_perf.dom/customizable_select_single_add_html_1 (customizable-select-single-add)` (0.2%)
- `blink_perf.dom/custom_element_default_style_with_shadow_html_1 (custom-element-default-style-with-shadow)` (-0.6%)
- `blink_perf.dom/deep_tree_clonenode_html_1 (deep-tree-clonenode)` (4.7%)
- `blink_perf.dom/replace_text_with_dir_auto_html_1 (replace-text-with-dir-auto)` (-0.1%)
- `blink_perf.dom/range_get_client_rects_deep_tree_html_1 (range-get-client-rects-deep-tree)` (-1.4%)
- `blink_perf.dom/modify_element_title_html_1 (modify-element-title)` (0.2%)
- `blink_perf.dom/modify_element_id_html_1 (modify-element-id)` (-0%)
- `blink_perf.dom/modify_element_classname_html_1 (modify-element-classname)` (-1.3%)
- `blink_perf.dom/long_sibling_list_html_1 (long-sibling-list)` (0.2%)
- `blink_perf.dom/range_select_node_html_1 (range-select-node)` (-0%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_connected_html_1 (child-list-mutation-with-unrelated-observer-connected)` (0%)

</details>

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No new parsing or IPC.
- The message is set as text content and as an aria-label of user-agent elements in a closed user-agent shadow root, never parsed as markup.
- The prompt is an ordinary modal `<dialog>` in the page's own document (top layer, inert, close watcher), so it can't show anything a page couldn't show with showModal(), it doesn't look like browser UI, and it doesn't block other pages.
- Script runs at the same points as before (activation behavior, form submission) plus when the user answers, never during style or layout.
- Removal from the DOM only updates a map and posts a task to close the dialog, since script and events are forbidden there.
- All references are Oilpan Members, the posted task holds a Persistent only until it runs, and the controller re-checks state after script: a prompt whose dialog went away is discarded, the confirmed-action pass-through is consumed once, and PrepareForSubmission re-checks the frame and connection as it always does.
- Nothing is cross-origin.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/confirm-attribute/edge-cases.html`: Rewritten to answer the prompt with key presses (helpers.js) instead of relying on content_shell answering window.confirm() synchronously with OK; adds cases for cancel's event properties, the prompt not being in the DOM, two open prompts, removing and re-inserting the element, and asking again from a confirm listener. The old 'submitting again from a confirm listener is ignored' and 'removing the element from a confirm listener stops the action' expectations follow the spec now: a new prompt opens, and the action runs but finds no form owner.
  - Why: The patch's own test was written for the old blocking window.confirm() implementation, which the spec doesn't allow; it isn't one of the proposal's tests.
  - Spec: Script keeps running; showing the prompt doesn't block it. ... Set element's confirm prompt to null. ... Fire an event named confirm at element ... Run prompt's action.
- `wpt_internal/confirm-attribute/edge-cases.html`: 'an invalid form doesn't ask' (line 175) passes its event types to record() with 'invalid' added: record(t, ['click', 'confirm', 'cancel', 'submit', 'invalid']). The assertion is unchanged.
  - Why: helpers.js record() no longer listens for invalid by default, so the test couldn't see the invalid event it asserts. A harness fix; the assertion is unchanged.
- `wpt_internal/confirm-attribute/edge-cases.html`: Strengthened the negative tests ('doesn't apply', 'empty attribute', 'canceled click', 'invalid form', 'form.submit()'): after the action they press Esc and wait, so a prompt opened by mistake fires cancel and fails the unchanged assertions. Added tests for the onconfirm content attribute, for clicks on the prompt's buttons not bubbling into the page, and for an activation during the confirmed action asking again.
  - Why: Review feedback: the negative tests never answered a prompt, so one opened by mistake went unnoticed. This only adds checks; no expected value changed.
- `wpt_internal/confirm-attribute/edge-cases.html`: Every `cancel` the patch's own tests expected from a declined prompt is now `decline` (event lists, answers and the 'decline bubbles, can't be canceled, and is trusted' test).
  - Why: The spec renamed the event; this follows the spec, not the code.
  - Spec: If confirmed is false, then fire an event named decline at element, with the bubbles attribute initialized to true, and return.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
