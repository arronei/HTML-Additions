# The `confirm` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 119/119 proposal tests; web_tests: All 13 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/confirm-attribute`.

Ran 2027-01-01 23:26 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 1.2 minutes.

26 tests: 24 passed, 2 skipped.

### Didn't pass or didn't run

- `wpt_internal/confirm-attribute/manual/prompt-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/confirm-attribute/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>24 passed</summary>

- `confirm-attribute/tests/actions.html` (18/18 subtests)
- `confirm-attribute/tests/activation.html` (2/2 subtests)
- `confirm-attribute/tests/applies.html` (7/7 subtests)
- `confirm-attribute/tests/changes.html` (17/17 subtests)
- `confirm-attribute/tests/events.html` (7/7 subtests)
- `confirm-attribute/tests/idl.html` (19/19 subtests)
- `confirm-attribute/tests/new-tab.html` (6/6 subtests)
- `confirm-attribute/tests/prompt.html` (15/15 subtests)
- `confirm-attribute/tests/styling.html` (11/11 subtests)
- `confirm-attribute/tests/submit.html` (16/16 subtests)
- `confirm-attribute/tests/reftests/backdrop.html` (1/1 subtests)
- `wpt_internal/confirm-attribute/reftests/backdrop.html`
- `wpt_internal/confirm-attribute/styling-edge-cases.html`
- `wpt_internal/confirm-attribute/submit.html`
- `wpt_internal/confirm-attribute/actions.html`
- `wpt_internal/confirm-attribute/applies.html`
- `wpt_internal/confirm-attribute/edge-cases.html`
- `wpt_internal/confirm-attribute/new-tab.html`
- `wpt_internal/confirm-attribute/changes.html`
- `wpt_internal/confirm-attribute/idl.html`
- `wpt_internal/confirm-attribute/prompt.html`
- `wpt_internal/confirm-attribute/styling.html`
- `wpt_internal/confirm-attribute/activation.html`
- `wpt_internal/confirm-attribute/events.html`

</details>

## Memory safety

**Passed**: 173 tests ran as expected (170 passed, 3 didn't), 5 didn't: 5 of them also fail without the feature.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2027-01-01 23:26 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 6.5 minutes.

180 tests: 170 passed, 2 skipped, 3 expected failures, 5 known failures.

### Didn't pass or didn't run

- `external/wpt/html/semantics/links/hyperlink-auditing/headers.optional.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] headers
  +  assert_true: Condition never became true expected true got false
  +Harness: the test ran to completion.</pre>

  </details>
- `webexposed/css-property-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only ConfirmAttribute, CSSRevealedPseudoClass, RevealAttribute on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: event-attribute, event-fire, fit-priority, hit-area, image-placeholder and 11 more, added by scroll-sync, event-state, fit-priority, clearable-attribute, hit-area, image-placeholder-attribute, obstacles, outline-radius, rating-input, switch-element.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +    event-attribute
  +    event-fire
  +    fit-priority
  +    hit-area
  +    image-placeholder
  +    outline-radius
  +    overflow-items
  +    position-avoid
  +    rating-preview
  +    scroll-sync-axis
  +    scroll-sync-mode
  +    scroll-sync-name
  +    scroll-sync-scope
  +    selection
  +    switch-position
  +    scroll-sync
  +        scroll-sync-axis
  +        scroll-sync-mode
  +        scroll-sync-name</pre>

  </details>
- `webexposed/global-interface-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only ConfirmAttribute, CSSRevealedPseudoClass, EnabledbyAttribute, ExternalQueries, FormObjects, RevealAttribute, SelectorObserver, WatchSelector on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: BeforeFilterEvent, query, constructor, onrestore, HTMLAxisElement and 113 more, added by tabs-element-v2, switch-element, filterable-select, tree-element, json-templates, include-element, openable-attribute, chart-element, collector-element, autosave-attribute, fielderror-element, line-numbers, matchvalue-attribute, pending-forms, scrollsync-attribute, toggle-button, format-attribute, highlight-attribute, link-delegation, relation-attribute, toolbar-element, autocurrent-attribute, iframe-poster, select-multiple.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +interface BeforeFilterEvent : Event
  +    attribute @@toStringTag
  +    getter query
  +    method constructor
  +    getter onrestore
  +    setter onrestore
  +interface HTMLAxisElement : HTMLElement
  +    attribute @@toStringTag
  +    getter type
  +    method constructor
  +    setter type
  +interface HTMLBranchElement : HTMLTreeItemElement
  +    attribute @@toStringTag
  +    getter items
  +    getter open
  +    method constructor
  +    setter open
  +    getter isToggle
  +    getter pressed
  +    getter toggleGroupName
  +    setter isToggle
  +    setter pressed
  +    setter toggleGroupName
  +interface HTMLChartElement : HTMLElement
  +    attribute @@toStringTag
  +    getter horizontal
  +    getter stacked
  +    getter type
  +    method constructor
  +    setter horizontal
  +    setter stacked
  +    setter type
  +interface HTMLCollectorElement : HTMLElement
  +    attribute @@toStringTag
  +    getter disabled
  +    getter form
  +    getter formatter
  +    getter labels
  +    getter linked
  +    getter name
  ... and 258 more lines</pre>

  </details>
- `webexposed/element-instance-property-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only ConfirmAttribute, CSSRevealedPseudoClass, EnabledbyAttribute, FormObjects, RevealAttribute, WatchSelector on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: activatesElement, autoCurrent, bindAttrs, closeOpenable, highlight and 88 more, added by collector-element, tabs-element-v2, filterable-select, json-templates, tree-element, openable-attribute, include-element, autosave-attribute, line-numbers, scrollsync-attribute, toggle-button, fielderror-element, format-attribute, link-delegation, matchvalue-attribute, pending-forms, relation-attribute, switch-element, autocurrent-attribute, chart-element, highlight-attribute, iframe-poster, select-multiple, toolbar-element.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +    property activatesElement
  +    property autoCurrent
  +    property bindAttrs
  +    property closeOpenable
  +    property highlight
  +    property lineNumbers
  +    property lineStart
  +    property markLines
  +    property onrestore
  +    property openOpenable
  +    property openable
  +    property openableGroup
  +    property scrollSync
  +    property scrollSyncAxis
  +    property scrollSyncMode
  +    property template
  +    property templateElement
  +    property templateKey
  +    property toggleOpenable
  +html element axis
  +    property type
  +html element branch
  +    property disabled
  +    property items
  +    property level
  +    property open
  +    property parentItem
  +    property isToggle
  +    property pressed
  +    property toggleGroupName
  +html element chart
  +    property horizontal
  +    property stacked
  +    property type
  +html element collector
  +    property checkValidity
  +    property disabled
  +    property form
  +    property formatter
  +    property labels
  ... and 122 more lines</pre>

  </details>
- `webexposed/css-properties-as-js-properties.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only ConfirmAttribute, CSSRevealedPseudoClass, RevealAttribute on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: eventAttribute, eventFire, fitPriority, hitArea, imagePlaceholder and 11 more, added by scrollsync-attribute, clearable-attribute.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +eventAttribute
  +eventFire
  +fitPriority
  +hitArea
  +imagePlaceholder
  +outlineRadius
  +overflowItems
  +positionAvoid
  +ratingPreview
  +scrollSync
  +scrollSyncAxis
  +scrollSyncMode
  +scrollSyncName
  +scrollSyncScope
  +selection
  +switchPosition</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-video-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +Harness Error. harness_status.status = 1 , harness_status.message = Unhandled rejection: The element has no supported sources.
  +[FAIL] invoking video with play-pause action makes video play
  +  assert_false: expected false got true
  +[FAIL] invoking playing video with play-pause action pauses it
  +  assert_false: expected false got true
  +[FAIL] invoking video with play action makes video play
  +  assert_false: expected false got true
  +[FAIL] invoking playing video with play action is a no-op
  +  assert_false: expected false got true
  +[FAIL] invoking playing video with pause action makes it pause
  +  assert_false: expected false got true
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +Harness Error. harness_status.status = 1 , harness_status.message = Unhandled rejection: The play() request was interrupted by a call to pause(). https://goo.gl/LdLk22
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_useractivation_multi_globals.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: TIMEOUT.
- `wpt_internal/confirm-attribute/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/confirm-attribute/manual/prompt-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>170 passed</summary>

- `wpt_internal/confirm-attribute/reftests/backdrop.html`
- `wpt_internal/confirm-attribute/styling-edge-cases.html`
- `wpt_internal/confirm-attribute/submit.html`
- `wpt_internal/confirm-attribute/events.html`
- `wpt_internal/confirm-attribute/actions.html`
- `wpt_internal/confirm-attribute/changes.html`
- `wpt_internal/confirm-attribute/edge-cases.html`
- `wpt_internal/confirm-attribute/new-tab.html`
- `wpt_internal/confirm-attribute/activation.html`
- `wpt_internal/confirm-attribute/prompt.html`
- `wpt_internal/confirm-attribute/styling.html`
- `wpt_internal/confirm-attribute/idl.html`
- `wpt_internal/confirm-attribute/applies.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/toggleevent-source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch-content-attribute.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-close-target-non-dialog-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/commandfor-shadow-host.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-dispatch-shadow.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/generic-eventtarget-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/fullscreen-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=second`
- `external/wpt/html/semantics/forms/the-button-element/controls-inside-link-activation.tentative.html`
- `external/wpt/html/semantics/forms/the-button-element/button-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-form-refers-to-elements-with-duplicate-ids-crash.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-submits-with-commandfor.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-resets-with-commandfor.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-submits.html`
- `external/wpt/html/semantics/forms/the-button-element/button-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validationmessage.html`
- `external/wpt/html/semantics/forms/the-button-element/button-events.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-children.html`
- `external/wpt/html/semantics/forms/the-button-element/button-activate-keyup-prevented.html`
- `external/wpt/html/semantics/forms/the-button-element/active-onblur.html`
- `external/wpt/html/semantics/forms/the-button-element/button-type-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/semantics/forms/the-button-element/button-willvalidate-readonly-attribute.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-children-jssubmit.html`
- `external/wpt/html/semantics/forms/the-button-element/button-activate.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-children.html`
- `external/wpt/html/semantics/forms/the-button-element/button-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-button-element/button-willvalidate.html`
- `external/wpt/html/semantics/forms/the-button-element/button-labels.html`
- `external/wpt/html/semantics/forms/the-button-element/button-type.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-button-element/button-menu-historical.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validation.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-no-referrer-when-downgrade.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy-overrides-document-policy.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-unsafe-url.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-strict-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-no-referrer-when-downgrade.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-strict-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-no-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-no-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy-navigate-event.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-strict-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-strict-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-same-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-unsafe-url.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-same-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy.html`
- `external/wpt/html/semantics/links/following-hyperlinks/activation-behavior.window.html`
- `external/wpt/html/semantics/links/following-hyperlinks/active-document.window.html`
- `external/wpt/html/semantics/links/linktypes/alternate-css.html`
- `external/wpt/html/semantics/links/linktypes/link-type-stylesheet/process-stylesheet-linked-resource-ascii-case-insensitive.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/html-hyperlink-element-utils-href.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_useractivation.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-parsable-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_attribute-getter-setter.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_implicit_noopener_base.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/rel-opener-prevents-browsing-context-group-change.tentative.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_implicit_noopener.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_getter.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-special-opaque-path-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/anchor-src-encoding.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-special-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_noopener.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/rel-attribute-clearing.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/a-href-javascript-url-carriage-return.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/area-without-href-activation-crash.html`
- `webexposed/intl-date-time-format.html`
- `webexposed/event-handler-content-attributes.html`
- `webexposed/intl-duration-format.html`
- `webexposed/event-target-in-prototype.html`
- `webexposed/global-interface-listing-shared-worker.html`
- `webexposed/intl-number-format.html`
- `webexposed/feature-policy-features-platform-specific.html`
- `webexposed/permissions-attribute.html`
- `webexposed/global-interface-listing-dedicated-worker.html`
- `webexposed/nonstable-css-properties.html`
- `webexposed/web-animations-api.html`
- `webexposed/internal-properties-should-not-be-exposed.html`
- `webexposed/webkit-focus-ring-not-exposed-to-standards-mode.html`
- `webexposed/feature-policy-features.html`
- `webexposed/global-interface-listing-platform-specific-shared-worker.html`
- `webexposed/webkit-focus-ring-exposed-to-quirks-mode.html`
- `webexposed/global-constructors-attributes.html`
- `webexposed/global-interface-listing-platform-specific.html`
- `webexposed/global-constructors-attributes-worker.html`
- `webexposed/wake-lock.html`
- `webexposed/global-interface-listing-platform-specific-dedicated-worker.html`

</details>

## Regressions

**Passed**: 160 tests ran as expected (157 passed, 3 didn't), 5 didn't: 5 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2027-01-01 23:26 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 2.8 minutes.

165 tests: 157 passed, 3 expected failures, 5 known failures.

### Didn't pass or didn't run

- `webexposed/css-properties-as-js-properties.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only ConfirmAttribute, CSSRevealedPseudoClass, RevealAttribute on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: eventAttribute, eventFire, fitPriority, hitArea, imagePlaceholder and 11 more, added by scrollsync-attribute, clearable-attribute.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +eventAttribute
  +eventFire
  +fitPriority
  +hitArea
  +imagePlaceholder
  +outlineRadius
  +overflowItems
  +positionAvoid
  +ratingPreview
  +scrollSync
  +scrollSyncAxis
  +scrollSyncMode
  +scrollSyncName
  +scrollSyncScope
  +selection
  +switchPosition</pre>

  </details>
- `webexposed/element-instance-property-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only ConfirmAttribute, CSSRevealedPseudoClass, EnabledbyAttribute, FormObjects, RevealAttribute, WatchSelector on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: activatesElement, autoCurrent, bindAttrs, closeOpenable, highlight and 88 more, added by collector-element, tabs-element-v2, filterable-select, json-templates, tree-element, openable-attribute, include-element, autosave-attribute, line-numbers, scrollsync-attribute, toggle-button, fielderror-element, format-attribute, link-delegation, matchvalue-attribute, pending-forms, relation-attribute, switch-element, autocurrent-attribute, chart-element, highlight-attribute, iframe-poster, select-multiple, toolbar-element.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +    property activatesElement
  +    property autoCurrent
  +    property bindAttrs
  +    property closeOpenable
  +    property highlight
  +    property lineNumbers
  +    property lineStart
  +    property markLines
  +    property onrestore
  +    property openOpenable
  +    property openable
  +    property openableGroup
  +    property scrollSync
  +    property scrollSyncAxis
  +    property scrollSyncMode
  +    property template
  +    property templateElement
  +    property templateKey
  +    property toggleOpenable
  +html element axis
  +    property type
  +html element branch
  +    property disabled
  +    property items
  +    property level
  +    property open
  +    property parentItem
  +    property isToggle
  +    property pressed
  +    property toggleGroupName
  +html element chart
  +    property horizontal
  +    property stacked
  +    property type
  +html element collector
  +    property checkValidity
  +    property disabled
  +    property form
  +    property formatter
  +    property labels
  ... and 122 more lines</pre>

  </details>
- `webexposed/global-interface-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only ConfirmAttribute, CSSRevealedPseudoClass, EnabledbyAttribute, ExternalQueries, FormObjects, RevealAttribute, SelectorObserver, WatchSelector on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: BeforeFilterEvent, query, constructor, onrestore, HTMLAxisElement and 113 more, added by tabs-element-v2, switch-element, filterable-select, tree-element, json-templates, include-element, openable-attribute, chart-element, collector-element, autosave-attribute, fielderror-element, line-numbers, matchvalue-attribute, pending-forms, scrollsync-attribute, toggle-button, format-attribute, highlight-attribute, link-delegation, relation-attribute, toolbar-element, autocurrent-attribute, iframe-poster, select-multiple.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +interface BeforeFilterEvent : Event
  +    attribute @@toStringTag
  +    getter query
  +    method constructor
  +    getter onrestore
  +    setter onrestore
  +interface HTMLAxisElement : HTMLElement
  +    attribute @@toStringTag
  +    getter type
  +    method constructor
  +    setter type
  +interface HTMLBranchElement : HTMLTreeItemElement
  +    attribute @@toStringTag
  +    getter items
  +    getter open
  +    method constructor
  +    setter open
  +    getter isToggle
  +    getter pressed
  +    getter toggleGroupName
  +    setter isToggle
  +    setter pressed
  +    setter toggleGroupName
  +interface HTMLChartElement : HTMLElement
  +    attribute @@toStringTag
  +    getter horizontal
  +    getter stacked
  +    getter type
  +    method constructor
  +    setter horizontal
  +    setter stacked
  +    setter type
  +interface HTMLCollectorElement : HTMLElement
  +    attribute @@toStringTag
  +    getter disabled
  +    getter form
  +    getter formatter
  +    getter labels
  +    getter linked
  +    getter name
  ... and 258 more lines</pre>

  </details>
- `webexposed/css-property-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only ConfirmAttribute, CSSRevealedPseudoClass, RevealAttribute on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: event-attribute, event-fire, fit-priority, hit-area, image-placeholder and 11 more, added by scroll-sync, event-state, fit-priority, clearable-attribute, hit-area, image-placeholder-attribute, obstacles, outline-radius, rating-input, switch-element.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +    event-attribute
  +    event-fire
  +    fit-priority
  +    hit-area
  +    image-placeholder
  +    outline-radius
  +    overflow-items
  +    position-avoid
  +    rating-preview
  +    scroll-sync-axis
  +    scroll-sync-mode
  +    scroll-sync-name
  +    scroll-sync-scope
  +    selection
  +    switch-position
  +    scroll-sync
  +        scroll-sync-axis
  +        scroll-sync-mode
  +        scroll-sync-name</pre>

  </details>
- `external/wpt/html/semantics/links/hyperlink-auditing/headers.optional.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] headers
  +  assert_true: Condition never became true expected true got false
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +Harness Error. harness_status.status = 1 , harness_status.message = Unhandled rejection: The play() request was interrupted by a call to pause(). https://goo.gl/LdLk22
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-video-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +Harness Error. harness_status.status = 1 , harness_status.message = Unhandled rejection: The element has no supported sources.
  +[FAIL] invoking video with play-pause action makes video play
  +  assert_false: expected false got true
  +[FAIL] invoking playing video with play-pause action pauses it
  +  assert_false: expected false got true
  +[FAIL] invoking video with play action makes video play
  +  assert_false: expected false got true
  +[FAIL] invoking playing video with play action is a no-op
  +  assert_false: expected false got true
  +[FAIL] invoking playing video with pause action makes it pause
  +  assert_false: expected false got true
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_useractivation_multi_globals.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: TIMEOUT.

<details markdown="1"><summary>157 passed</summary>

- `webexposed/internal-properties-should-not-be-exposed.html`
- `webexposed/web-animations-api.html`
- `webexposed/webkit-focus-ring-exposed-to-quirks-mode.html`
- `webexposed/event-target-in-prototype.html`
- `webexposed/global-constructors-attributes.html`
- `webexposed/intl-number-format.html`
- `webexposed/event-handler-content-attributes.html`
- `webexposed/webkit-focus-ring-not-exposed-to-standards-mode.html`
- `webexposed/intl-duration-format.html`
- `webexposed/nonstable-css-properties.html`
- `webexposed/global-constructors-attributes-worker.html`
- `webexposed/wake-lock.html`
- `webexposed/permissions-attribute.html`
- `webexposed/global-interface-listing-shared-worker.html`
- `webexposed/feature-policy-features.html`
- `webexposed/feature-policy-features-platform-specific.html`
- `webexposed/global-interface-listing-platform-specific-dedicated-worker.html`
- `webexposed/global-interface-listing-platform-specific.html`
- `webexposed/global-interface-listing-platform-specific-shared-worker.html`
- `webexposed/global-interface-listing-dedicated-worker.html`
- `webexposed/intl-date-time-format.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-dispatch-shadow.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/toggleevent-source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/commandfor-shadow-host.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/fullscreen-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/generic-eventtarget-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch-content-attribute.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-close-target-non-dialog-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validationmessage.html`
- `external/wpt/html/semantics/forms/the-button-element/button-events.html`
- `external/wpt/html/semantics/forms/the-button-element/button-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-willvalidate.html`
- `external/wpt/html/semantics/forms/the-button-element/active-onblur.html`
- `external/wpt/html/semantics/forms/the-button-element/button-activate.html`
- `external/wpt/html/semantics/forms/the-button-element/button-form-refers-to-elements-with-duplicate-ids-crash.html`
- `external/wpt/html/semantics/forms/the-button-element/controls-inside-link-activation.tentative.html`
- `external/wpt/html/semantics/forms/the-button-element/button-untrusted-key-event.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-submits.html`
- `external/wpt/html/semantics/forms/the-button-element/button-willvalidate-readonly-attribute.html`
- `external/wpt/html/semantics/forms/the-button-element/button-menu-historical.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-submits-with-commandfor.html`
- `external/wpt/html/semantics/forms/the-button-element/button-activate-keyup-prevented.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-children.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-jssubmit.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-children.html`
- `external/wpt/html/semantics/forms/the-button-element/button-submit-remove-children-jssubmit.html`
- `external/wpt/html/semantics/forms/the-button-element/button-type-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validity.html`
- `external/wpt/html/semantics/forms/the-button-element/button-click-resets-with-commandfor.html`
- `external/wpt/html/semantics/forms/the-button-element/button-validation.html`
- `external/wpt/html/semantics/forms/the-button-element/button-labels.html`
- `external/wpt/html/semantics/forms/the-button-element/button-type.html`
- `external/wpt/html/semantics/forms/the-button-element/button-setcustomvalidity.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/a-href-javascript-url-carriage-return.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/html-hyperlink-element-utils-href.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-special-opaque-path-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/rel-opener-prevents-browsing-context-group-change.tentative.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_getter.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-parsable-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_useractivation.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/rel-attribute-clearing.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_noopener.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/anchor-src-encoding.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_implicit_noopener.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_attribute-getter-setter.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-special-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_implicit_noopener_base.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/area-without-href-activation-crash.html`
- `external/wpt/html/semantics/links/linktypes/link-type-stylesheet/process-stylesheet-linked-resource-ascii-case-insensitive.html`
- `external/wpt/html/semantics/links/linktypes/alternate-css.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-same-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-strict-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-strict-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-unsafe-url.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy-overrides-document-policy.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-no-referrer-when-downgrade.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy-navigate-event.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-no-referrer-when-downgrade.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-same-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-unsafe-url.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-no-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-strict-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-strict-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-no-referrer.html`
- `external/wpt/html/semantics/links/following-hyperlinks/activation-behavior.window.html`
- `external/wpt/html/semantics/links/following-hyperlinks/active-document.window.html`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy. A story that gives a number only with the feature off fails its suite.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

No new parsing or IPC. The message is set as text content and as an aria-label of user-agent elements in a closed user-agent shadow root, never parsed as markup. The prompt is an ordinary modal `<dialog>` in the page's own document (top layer, inert, close watcher), so it can't show anything a page couldn't show with showModal(), it doesn't look like browser UI, and it doesn't block other pages. Script runs at the same points as before (activation behavior, form submission) plus when the user answers, never during style or layout. Removing an element closes its prompt before the removal starts (from RemoveChild/RemoveChildren, at the point where blur events already run), skipped whenever script or event dispatch is forbidden; RemoveChild re-checks the child's parent afterwards as it already does for blur handlers. Other removals only update a map and post a task to close the dialog. The check for elements that can no longer ask runs from an internal animation frame callback, after the page's own callbacks and before style and layout, works on a copy of the open prompts and re-reads the map after each decline event. All references are Oilpan Members, the posted task holds a Persistent only until it runs, and the controller re-checks state after script: a prompt whose dialog went away is discarded, the confirmed-action pass-through is consumed once, and PrepareForSubmission re-checks the frame and connection as it always does. Nothing is cross-origin.

The last change lets pages style the prompt's message and buttons. A page could already restyle or cover the whole prompt with `::confirm`, so the prompt isn't a trusted indicator. It had an independent review, and what that found is fixed.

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

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
