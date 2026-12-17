# The `autocurrent` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 33/33 proposal tests; web_tests: All 5 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/autocurrent-attribute`.

Ran 2026-12-17 07:07 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 2.2 minutes.

9 tests: 9 passed.

<details><summary>9 passed</summary>

- `autocurrent-attribute/tests/author.html` (6/6 subtests)
- `autocurrent-attribute/tests/idl.html` (12/12 subtests)
- `autocurrent-attribute/tests/matching.html` (8/8 subtests)
- `autocurrent-attribute/tests/updates.html` (7/7 subtests)
- `wpt_internal/autocurrent-attribute/edge-cases.html`
- `wpt_internal/autocurrent-attribute/updates.html`
- `wpt_internal/autocurrent-attribute/author.html`
- `wpt_internal/autocurrent-attribute/idl.html`
- `wpt_internal/autocurrent-attribute/matching.html`

</details>

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Passed**: 153 tests ran as expected (152 passed, 1 didn't), 2 didn't: 1 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

Ran 2026-12-17 07:07 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 10.6 minutes.

159 tests: 152 passed, 4 skipped, 1 unexpected pass, 1 expected failure, 1 known failure.

### Didn't pass or didn't run

- `external/wpt/html/semantics/links/hyperlink-auditing/headers.optional.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] headers
    assert_true: Condition never became true expected true got false
  Harness: the test ran to completion.
  ```
  </details>
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_useractivation_multi_globals.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/html/browsers/history/the-history-interface/001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/html/browsers/history/the-history-interface/non-automated/traverse_the_history_unload_prompt_1-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/browsers/history/the-history-interface/non-automated/traverse_the_history_unload_prompt_2-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/browsers/history/the-history-interface/non-automated/traverse_the_session_history_unload_prompt_1-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_unload_1.html`: **skipped**. Chromium's NeverFixTests skips it (`crbug.com/1488371 external/wpt/html/browsers/history/the-history-interface/traverse_the_history_unload_1.html [ Skip ]`)

<details><summary>152 passed</summary>

- `external/wpt/html/browsers/history/the-history-interface/combination_history_002.html`
- `external/wpt/html/browsers/history/the-history-interface/pushstate-replacestate-empty-string/replacestate.html`
- `external/wpt/html/browsers/history/the-history-interface/pushstate-replacestate-empty-string/replacestate-whitespace.html`
- `external/wpt/html/browsers/history/the-history-interface/pushstate-replacestate-empty-string/pushstate-whitespace.html`
- `external/wpt/html/browsers/history/the-history-interface/pushstate-replacestate-empty-string/pushstate.html`
- `external/wpt/html/browsers/history/the-history-interface/pushstate-replacestate-empty-string/pushstate-base.html`
- `external/wpt/html/browsers/history/the-history-interface/pushstate-replacestate-empty-string/replacestate-base.html`
- `external/wpt/html/browsers/history/the-history-interface/joint_session_history/001.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_zero_which_document.window.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate_nooptionalparam.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_2.html`
- `external/wpt/html/browsers/history/the-history-interface/history_back.html`
- `external/wpt/html/browsers/history/the-history-interface/history_state.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_too_many_calls.optional.html`
- `external/wpt/html/browsers/history/the-history-interface/combination_history_001.html`
- `external/wpt/html/browsers/history/the-history-interface/010.html`
- `external/wpt/html/browsers/history/the-history-interface/009.html`
- `external/wpt/html/browsers/history/the-history-interface/combination_history_005.html`
- `external/wpt/html/browsers/history/the-history-interface/history_replacestate_nooptionalparam.html`
- `external/wpt/html/browsers/history/the-history-interface/history-associated-with-document.window.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate_url.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_zero.html`
- `external/wpt/html/browsers/history/the-history-interface/004.html`
- `external/wpt/html/browsers/history/the-history-interface/history_forward_cross_realm_method.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_cross_realm_method.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_4.html`
- `external/wpt/html/browsers/history/the-history-interface/replacestate-replaces-current-entry.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_plus.html`
- `external/wpt/html/browsers/history/the-history-interface/combination_history_007.html`
- `external/wpt/html/browsers/history/the-history-interface/006.html`
- `external/wpt/html/browsers/history/the-history-interface/011.html`
- `external/wpt/html/browsers/history/the-history-interface/008.html`
- `external/wpt/html/browsers/history/the-history-interface/history_replacestate_too_many_calls.optional.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_write_onload_2.html`
- `external/wpt/html/browsers/history/the-history-interface/combination_history_003.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_5.html`
- `external/wpt/html/browsers/history/the-history-interface/history_replacestate_too_many_calls_ordering.optional.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate.html`
- `external/wpt/html/browsers/history/the-history-interface/iframe_history_go_0.html`
- `external/wpt/html/browsers/history/the-history-interface/history_back_1.html`
- `external/wpt/html/browsers/history/the-history-interface/history_replacestate.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate_too_many_calls_ordering.optional.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_to_uri.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_no_argument.html`
- `external/wpt/html/browsers/history/the-history-interface/history_forward.html`
- `external/wpt/html/browsers/history/the-history-interface/005.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_write_onload_1.html`
- `external/wpt/html/browsers/history/the-history-interface/history_properties_only_fully_active.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse-during-unload.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate_url_rewriting.html`
- `external/wpt/html/browsers/history/the-history-interface/007.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_undefined.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate_too_many_calls.optional.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_write_after_load_2.html`
- `external/wpt/html/browsers/history/the-history-interface/002.html`
- `external/wpt/html/browsers/history/the-history-interface/history-state-after-fragment-navigation.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_minus.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_3.html`
- `external/wpt/html/browsers/history/the-history-interface/history_replacestate_err.html`
- `external/wpt/html/browsers/history/the-history-interface/history_forward_1.html`
- `external/wpt/html/browsers/history/the-history-interface/history-state-after-bfcache.window.html`
- `external/wpt/html/browsers/history/the-history-interface/combination_history_004.html`
- `external/wpt/html/browsers/history/the-history-interface/012.html`
- `external/wpt/html/browsers/history/the-history-interface/history_back_cross_realm_method.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate_err.html`
- `external/wpt/html/browsers/history/the-history-interface/back-pushstate-back-history-state.html`
- `external/wpt/html/browsers/history/the-history-interface/combination_history_006.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse-during-beforeunload.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_about_blank.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base-data.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_target_does_not_affect_location_assignment.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/crashtests/base-clone-with-speculation-rules-onerror.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/crashtests/base-with-speculation-rules-onerror.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_href_specified.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_multiple.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_srcdoc.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_target_does_not_affect_iframe_src_navigation.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_href_unspecified.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base-javascript.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_href_empty.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_href_invalid.html`
- `external/wpt/html/semantics/links/following-hyperlinks/activation-behavior.window.html`
- `external/wpt/html/semantics/links/following-hyperlinks/active-document.window.html`
- `external/wpt/html/semantics/links/linktypes/alternate-css.html`
- `external/wpt/html/semantics/links/linktypes/link-type-stylesheet/process-stylesheet-linked-resource-ascii-case-insensitive.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-no-referrer-when-downgrade.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-no-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy-navigate-event.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-strict-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-unsafe-url.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-no-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-strict-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy-overrides-document-policy.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-same-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-same-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-unsafe-url.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-no-referrer-when-downgrade.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-strict-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-strict-origin.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_noopener.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-special-opaque-path-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/area-without-href-activation-crash.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_useractivation.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_implicit_noopener_base.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-parsable-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/a-href-javascript-url-carriage-return.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/rel-opener-prevents-browsing-context-group-change.tentative.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/rel-attribute-clearing.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_attribute-getter-setter.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/anchor-src-encoding.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-special-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_implicit_noopener.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/html-hyperlink-element-utils-href.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_getter.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-type.historical.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-download-click.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-download-click-redirect-to-javascript.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-click-handler-with-null-browsing-context-crash.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a.text-getter-01.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a.text-setter-01.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-stringifier.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-download-click-404.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-search.html`
- `fast/dom/HTMLAnchorElement/get-text.html`
- `fast/dom/HTMLAnchorElement/anchor-download.html`
- `fast/dom/HTMLAnchorElement/update-href-of-focused-anchor.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-hostname.html`
- `fast/dom/HTMLAnchorElement/anchor-nodownload.html`
- `fast/dom/HTMLAnchorElement/set-text.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-protocol.html`
- `fast/dom/HTMLAnchorElement/anchor-no-multiple-windows.html`
- `fast/dom/HTMLAnchorElement/anchor-ismap-crash.html`
- `fast/dom/HTMLAnchorElement/get-href-attribute-port.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-hash.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-rebase.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-port.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-pathname.html`
- `fast/dom/HTMLAnchorElement/remove-and-add-href-from-focused-anchor.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-prevents-rebase.html`
- `fast/dom/HTMLAnchorElement/anchor-in-noscroll-iframe.html`
- `fast/dom/HTMLAnchorElement/click-and-href-timing-with-javascript-urls.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-whitespace.html`
- `fast/dom/HTMLAnchorElement/anchor-nodownload-set.html`
- `fast/dom/HTMLAnchorElement/anchor-download-unset.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-host.html`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**: No new parser: URLs are resolved with the existing Document::CompleteURL and compared as KURL serializations and path strings using WTF String methods, with no raw indexing. The only new state is a GarbageCollected Supplement<Document> holding a traced HeapHashSet<Member<HTMLAnchorElementBase>>, and the microtask is bound with WrapWeakPersistent, so no dangling pointers. The update runs in a microtask, never during style or layout; it collects links into a HeapVector before setting or removing aria-current, so attribute changes can't disturb the traversal, and a re-entrancy flag keeps its own changes from counting as author changes. It only reads the document's own URL and writes aria-current on its own elements: no IPC, no fetching, nothing cross-origin, and iframes are compared with their own document's URL. All hooks are behind RuntimeEnabledFeatures::AutocurrentAttributeEnabled().

The patch writer's review against Chromium's security guidelines.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
