# The `autocurrent` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

74/75 proposal tests; web_tests: 5 tests ran as expected, 2 didn't: New failures: wpt_internal/autocurrent-attribute/candidate-links-in-a-document-tree.html, wpt_internal/autocurrent-attribute/edge-cases.html

Ran 2026-12-25 18:29 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

14 tests: 10 passed, 1 skipped, 3 failed.

#### Didn't pass or didn't run

- `autocurrent-attribute/tests/candidate-links-in-a-document-tree.html`: **failed** (3/4 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a link in another document is compared with that document&#39;s URL, and an opaque path is compared whole
  assert_equals: &lt;a href=&quot;about:blank&quot;&gt;x&lt;/a&gt; in a document whose URL is about:blank, while this document is on /docs/intro: links in a document tree are candidate links (#the-content-attribute) compared with their node document&#39;s URL (#current-values, #security-privacy); an opaque path is compared whole (#comparing-urls) should match :current-page (automatic current state &quot;page&quot;) (#current-values, #the-pseudo-classes) expected &quot;page&quot; but got &quot;&quot;</pre>

  </details>
- `wpt_internal/autocurrent-attribute/candidate-links-in-a-document-tree.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a link in another document is compared with that document&#39;s URL, and an opaque path is compared whole
    assert_equals: &lt;a href=&quot;about:blank&quot;&gt;x&lt;/a&gt; in a document whose URL is about:blank, while this document is on /docs/intro: links in a document tree are candidate links (#the-content-attribute) compared with their node document&#39;s URL (#current-values, #security-privacy); an opaque path is compared whole (#comparing-urls) should match :current-page (automatic current state &quot;page&quot;) (#current-values, #the-pseudo-classes) expected &quot;page&quot; but got &quot;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/autocurrent-attribute/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] links in template contents and in another document
    assert_equals: linking to about:blank in that document, should match :current-page (automatic current state &quot;page&quot;) (#current-values, #the-pseudo-classes) expected &quot;page&quot; but got &quot;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/autocurrent-attribute/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>10 passed</summary>

- `autocurrent-attribute/tests/author.html` (13/13 subtests)
- `autocurrent-attribute/tests/examples.html` (7/7 subtests)
- `autocurrent-attribute/tests/idl.html` (16/16 subtests)
- `autocurrent-attribute/tests/matching.html` (22/22 subtests)
- `autocurrent-attribute/tests/updates.html` (13/13 subtests)
- `wpt_internal/autocurrent-attribute/matching.html`
- `wpt_internal/autocurrent-attribute/idl.html`
- `wpt_internal/autocurrent-attribute/author.html`
- `wpt_internal/autocurrent-attribute/updates.html`
- `wpt_internal/autocurrent-attribute/examples.html`

</details>

### Memory safety: Not passed

159 tests ran as expected, 4 didn't: 1 of them also fail without the feature. New failures: wpt_internal/autocurrent-attribute/edge-cases.html, wpt_internal/autocurrent-attribute/candidate-links-in-a-document-tree.html

Ran 2026-12-25 18:29 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

168 tests: 157 passed, 5 skipped, 1 unexpected pass, 1 expected failure, 1 known failure, 1 flaky, 2 failed.

#### Didn't pass or didn't run

- `wpt_internal/autocurrent-attribute/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] links in template contents and in another document
    assert_equals: linking to about:blank in that document, should match :current-page (automatic current state &quot;page&quot;) (#current-values, #the-pseudo-classes) expected &quot;page&quot; but got &quot;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/autocurrent-attribute/candidate-links-in-a-document-tree.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a link in another document is compared with that document&#39;s URL, and an opaque path is compared whole
    assert_equals: &lt;a href=&quot;about:blank&quot;&gt;x&lt;/a&gt; in a document whose URL is about:blank, while this document is on /docs/intro: links in a document tree are candidate links (#the-content-attribute) compared with their node document&#39;s URL (#current-values, #security-privacy); an opaque path is compared whole (#comparing-urls) should match :current-page (automatic current state &quot;page&quot;) (#current-values, #the-pseudo-classes) expected &quot;page&quot; but got &quot;&quot;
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
- `external/wpt/html/semantics/links/hyperlink-auditing/headers.optional.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] headers
    assert_true: Condition never became true expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_useractivation_multi_globals.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/html/browsers/history/the-history-interface/001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/html/browsers/history/the-history-interface/non-automated/traverse_the_session_history_unload_prompt_1-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/browsers/history/the-history-interface/non-automated/traverse_the_history_unload_prompt_1-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/browsers/history/the-history-interface/non-automated/traverse_the_history_unload_prompt_2-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_unload_1.html`: **skipped**. Chromium's NeverFixTests skips it (`crbug.com/1488371 external/wpt/html/browsers/history/the-history-interface/traverse_the_history_unload_1.html [ Skip ]`)
- `wpt_internal/autocurrent-attribute/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>157 passed</summary>

- `external/wpt/html/browsers/history/the-history-interface/pushstate-replacestate-empty-string/pushstate-whitespace.html`
- `external/wpt/html/browsers/history/the-history-interface/pushstate-replacestate-empty-string/pushstate.html`
- `external/wpt/html/browsers/history/the-history-interface/pushstate-replacestate-empty-string/pushstate-base.html`
- `external/wpt/html/browsers/history/the-history-interface/pushstate-replacestate-empty-string/replacestate.html`
- `external/wpt/html/browsers/history/the-history-interface/pushstate-replacestate-empty-string/replacestate-whitespace.html`
- `external/wpt/html/browsers/history/the-history-interface/pushstate-replacestate-empty-string/replacestate-base.html`
- `external/wpt/html/browsers/history/the-history-interface/joint_session_history/001.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_no_argument.html`
- `external/wpt/html/browsers/history/the-history-interface/history_properties_only_fully_active.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_cross_realm_method.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_zero_which_document.window.html`
- `external/wpt/html/browsers/history/the-history-interface/002.html`
- `external/wpt/html/browsers/history/the-history-interface/back-pushstate-back-history-state.html`
- `external/wpt/html/browsers/history/the-history-interface/combination_history_001.html`
- `external/wpt/html/browsers/history/the-history-interface/combination_history_003.html`
- `external/wpt/html/browsers/history/the-history-interface/replacestate-replaces-current-entry.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_minus.html`
- `external/wpt/html/browsers/history/the-history-interface/history_state.html`
- `external/wpt/html/browsers/history/the-history-interface/history_replacestate_too_many_calls_ordering.optional.html`
- `external/wpt/html/browsers/history/the-history-interface/history_replacestate_too_many_calls.optional.html`
- `external/wpt/html/browsers/history/the-history-interface/history_replacestate.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_undefined.html`
- `external/wpt/html/browsers/history/the-history-interface/history_back_cross_realm_method.html`
- `external/wpt/html/browsers/history/the-history-interface/012.html`
- `external/wpt/html/browsers/history/the-history-interface/history_forward.html`
- `external/wpt/html/browsers/history/the-history-interface/history-associated-with-document.window.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_4.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_zero.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate_err.html`
- `external/wpt/html/browsers/history/the-history-interface/005.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_5.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse-during-unload.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate_url_rewriting.html`
- `external/wpt/html/browsers/history/the-history-interface/history-state-after-bfcache.window.html`
- `external/wpt/html/browsers/history/the-history-interface/combination_history_004.html`
- `external/wpt/html/browsers/history/the-history-interface/008.html`
- `external/wpt/html/browsers/history/the-history-interface/combination_history_007.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_write_after_load_2.html`
- `external/wpt/html/browsers/history/the-history-interface/history_forward_cross_realm_method.html`
- `external/wpt/html/browsers/history/the-history-interface/007.html`
- `external/wpt/html/browsers/history/the-history-interface/combination_history_002.html`
- `external/wpt/html/browsers/history/the-history-interface/iframe_history_go_0.html`
- `external/wpt/html/browsers/history/the-history-interface/history_replacestate_nooptionalparam.html`
- `external/wpt/html/browsers/history/the-history-interface/history_forward_1.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_too_many_calls.optional.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate_nooptionalparam.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_plus.html`
- `external/wpt/html/browsers/history/the-history-interface/history-state-after-fragment-navigation.html`
- `external/wpt/html/browsers/history/the-history-interface/004.html`
- `external/wpt/html/browsers/history/the-history-interface/010.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate_too_many_calls.optional.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate_url.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_write_onload_2.html`
- `external/wpt/html/browsers/history/the-history-interface/006.html`
- `external/wpt/html/browsers/history/the-history-interface/history_back_1.html`
- `external/wpt/html/browsers/history/the-history-interface/combination_history_005.html`
- `external/wpt/html/browsers/history/the-history-interface/history-pushstate-should-compare-percent-encoded-username-and-password.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_to_uri.html`
- `external/wpt/html/browsers/history/the-history-interface/combination_history_006.html`
- `external/wpt/html/browsers/history/the-history-interface/009.html`
- `external/wpt/html/browsers/history/the-history-interface/history_replacestate_err.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_3.html`
- `external/wpt/html/browsers/history/the-history-interface/011.html`
- `external/wpt/html/browsers/history/the-history-interface/history_back.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_write_onload_1.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_2.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate_too_many_calls_ordering.optional.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse-during-beforeunload.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_href_unspecified.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/crashtests/base-with-speculation-rules-onerror.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/crashtests/base-clone-with-speculation-rules-onerror.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_target_does_not_affect_location_assignment.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_href_invalid.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base-data.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base-javascript.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_target_does_not_affect_iframe_src_navigation.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_href_empty.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_multiple.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_about_blank.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_srcdoc.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_href_specified.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy-overrides-document-policy.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-strict-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-same-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy-navigate-event.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-no-referrer-when-downgrade.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-strict-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-strict-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-strict-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-unsafe-url.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-unsafe-url.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-no-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-no-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-no-referrer-when-downgrade.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-same-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-origin.html`
- `external/wpt/html/semantics/links/following-hyperlinks/active-document.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/a-href-javascript-url-carriage-return.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/anchor-src-encoding.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_noopener.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_implicit_noopener.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_getter.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/html-hyperlink-element-utils-href.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-parsable-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/area-without-href-activation-crash.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/rel-opener-prevents-browsing-context-group-change.tentative.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-special-opaque-path-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_attribute-getter-setter.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_useractivation.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-special-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_implicit_noopener_base.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/rel-attribute-clearing.html`
- `external/wpt/html/semantics/links/linktypes/alternate-css.html`
- `external/wpt/html/semantics/links/linktypes/link-type-stylesheet/process-stylesheet-linked-resource-ascii-case-insensitive.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-type.historical.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-download-click.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a.text-getter-01.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a.text-setter-01.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-stringifier.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-download-click-404.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-click-handler-with-null-browsing-context-crash.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-download-click-redirect-to-javascript.html`
- `wpt_internal/autocurrent-attribute/updates.html`
- `wpt_internal/autocurrent-attribute/matching.html`
- `wpt_internal/autocurrent-attribute/idl.html`
- `wpt_internal/autocurrent-attribute/examples.html`
- `wpt_internal/autocurrent-attribute/author.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-pathname.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-rebase.html`
- `fast/dom/HTMLAnchorElement/anchor-download.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-search.html`
- `fast/dom/HTMLAnchorElement/anchor-nodownload-set.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-host.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-hostname.html`
- `fast/dom/HTMLAnchorElement/anchor-no-multiple-windows.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-protocol.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-whitespace.html`
- `fast/dom/HTMLAnchorElement/anchor-nodownload.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-prevents-rebase.html`
- `fast/dom/HTMLAnchorElement/remove-and-add-href-from-focused-anchor.html`
- `fast/dom/HTMLAnchorElement/click-and-href-timing-with-javascript-urls.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-hash.html`
- `fast/dom/HTMLAnchorElement/anchor-ismap-crash.html`
- `fast/dom/HTMLAnchorElement/anchor-in-noscroll-iframe.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-port.html`
- `fast/dom/HTMLAnchorElement/set-text.html`
- `fast/dom/HTMLAnchorElement/get-text.html`
- `fast/dom/HTMLAnchorElement/anchor-download-unset.html`
- `fast/dom/HTMLAnchorElement/get-href-attribute-port.html`
- `fast/dom/HTMLAnchorElement/update-href-of-focused-anchor.html`

</details>

### Regressions: Passed

154 tests ran as expected, 2 didn't: 1 of them also fail without the feature.

Ran 2026-12-25 18:29 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

160 tests: 151 passed, 4 skipped, 1 unexpected pass, 1 expected failure, 1 known failure, 2 flaky.

#### Didn't pass or didn't run

- `fast/dom/HTMLAnchorElement/anchor-download.html`: **flaky** (TIMEOUT PASS). Passed on a retry: TIMEOUT PASS.
- `fast/dom/HTMLAnchorElement/anchor-nodownload-set.html`: **flaky** (TIMEOUT PASS). Passed on a retry: TIMEOUT PASS.
- `external/wpt/html/semantics/links/hyperlink-auditing/headers.optional.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] headers
    assert_true: Condition never became true expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_useractivation_multi_globals.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/html/browsers/history/the-history-interface/001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/html/browsers/history/the-history-interface/non-automated/traverse_the_session_history_unload_prompt_1-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/browsers/history/the-history-interface/non-automated/traverse_the_history_unload_prompt_1-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/browsers/history/the-history-interface/non-automated/traverse_the_history_unload_prompt_2-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_unload_1.html`: **skipped**. Chromium's NeverFixTests skips it (`crbug.com/1488371 external/wpt/html/browsers/history/the-history-interface/traverse_the_history_unload_1.html [ Skip ]`)

<details markdown="1"><summary>151 passed</summary>

- `external/wpt/html/browsers/history/the-history-interface/combination_history_002.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate_too_many_calls_ordering.optional.html`
- `external/wpt/html/browsers/history/the-history-interface/joint_session_history/001.html`
- `external/wpt/html/browsers/history/the-history-interface/pushstate-replacestate-empty-string/replacestate-whitespace.html`
- `external/wpt/html/browsers/history/the-history-interface/pushstate-replacestate-empty-string/replacestate-base.html`
- `external/wpt/html/browsers/history/the-history-interface/pushstate-replacestate-empty-string/pushstate-whitespace.html`
- `external/wpt/html/browsers/history/the-history-interface/pushstate-replacestate-empty-string/replacestate.html`
- `external/wpt/html/browsers/history/the-history-interface/pushstate-replacestate-empty-string/pushstate.html`
- `external/wpt/html/browsers/history/the-history-interface/pushstate-replacestate-empty-string/pushstate-base.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_to_uri.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_5.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate_url.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_2.html`
- `external/wpt/html/browsers/history/the-history-interface/history_replacestate_nooptionalparam.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_too_many_calls.optional.html`
- `external/wpt/html/browsers/history/the-history-interface/012.html`
- `external/wpt/html/browsers/history/the-history-interface/replacestate-replaces-current-entry.html`
- `external/wpt/html/browsers/history/the-history-interface/history-associated-with-document.window.html`
- `external/wpt/html/browsers/history/the-history-interface/002.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse-during-unload.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_plus.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_4.html`
- `external/wpt/html/browsers/history/the-history-interface/history_back_cross_realm_method.html`
- `external/wpt/html/browsers/history/the-history-interface/history_back_1.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate_url_rewriting.html`
- `external/wpt/html/browsers/history/the-history-interface/history_forward_1.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate_nooptionalparam.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse-during-beforeunload.html`
- `external/wpt/html/browsers/history/the-history-interface/history_replacestate_too_many_calls.optional.html`
- `external/wpt/html/browsers/history/the-history-interface/combination_history_007.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_write_onload_2.html`
- `external/wpt/html/browsers/history/the-history-interface/history_replacestate_err.html`
- `external/wpt/html/browsers/history/the-history-interface/history-pushstate-should-compare-percent-encoded-username-and-password.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_zero_which_document.window.html`
- `external/wpt/html/browsers/history/the-history-interface/history_replacestate.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_cross_realm_method.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate_too_many_calls.optional.html`
- `external/wpt/html/browsers/history/the-history-interface/006.html`
- `external/wpt/html/browsers/history/the-history-interface/history_back.html`
- `external/wpt/html/browsers/history/the-history-interface/008.html`
- `external/wpt/html/browsers/history/the-history-interface/history_state.html`
- `external/wpt/html/browsers/history/the-history-interface/combination_history_001.html`
- `external/wpt/html/browsers/history/the-history-interface/007.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_write_onload_1.html`
- `external/wpt/html/browsers/history/the-history-interface/history_replacestate_too_many_calls_ordering.optional.html`
- `external/wpt/html/browsers/history/the-history-interface/009.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_undefined.html`
- `external/wpt/html/browsers/history/the-history-interface/005.html`
- `external/wpt/html/browsers/history/the-history-interface/history_forward.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_zero.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_3.html`
- `external/wpt/html/browsers/history/the-history-interface/history_forward_cross_realm_method.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate_err.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_write_after_load_2.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_no_argument.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_minus.html`
- `external/wpt/html/browsers/history/the-history-interface/history-state-after-bfcache.window.html`
- `external/wpt/html/browsers/history/the-history-interface/history_properties_only_fully_active.html`
- `external/wpt/html/browsers/history/the-history-interface/combination_history_006.html`
- `external/wpt/html/browsers/history/the-history-interface/010.html`
- `external/wpt/html/browsers/history/the-history-interface/combination_history_003.html`
- `external/wpt/html/browsers/history/the-history-interface/011.html`
- `external/wpt/html/browsers/history/the-history-interface/004.html`
- `external/wpt/html/browsers/history/the-history-interface/history-state-after-fragment-navigation.html`
- `external/wpt/html/browsers/history/the-history-interface/back-pushstate-back-history-state.html`
- `external/wpt/html/browsers/history/the-history-interface/combination_history_004.html`
- `external/wpt/html/browsers/history/the-history-interface/combination_history_005.html`
- `external/wpt/html/browsers/history/the-history-interface/iframe_history_go_0.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base-data.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_href_specified.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_href_unspecified.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_href_invalid.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_multiple.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_href_empty.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/crashtests/base-clone-with-speculation-rules-onerror.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/crashtests/base-with-speculation-rules-onerror.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_about_blank.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base-javascript.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_target_does_not_affect_iframe_src_navigation.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_srcdoc.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_target_does_not_affect_location_assignment.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_attribute-getter-setter.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_getter.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_implicit_noopener_base.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_noopener.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_implicit_noopener.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/rel-attribute-clearing.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_useractivation.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/anchor-src-encoding.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-special-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/area-without-href-activation-crash.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-parsable-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/html-hyperlink-element-utils-href.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/rel-opener-prevents-browsing-context-group-change.tentative.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/a-href-javascript-url-carriage-return.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-special-opaque-path-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/following-hyperlinks/active-document.window.html`
- `external/wpt/html/semantics/links/following-hyperlinks/activation-behavior.window.html`
- `external/wpt/html/semantics/links/linktypes/link-type-stylesheet/process-stylesheet-linked-resource-ascii-case-insensitive.html`
- `external/wpt/html/semantics/links/linktypes/alternate-css.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-no-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-no-referrer-when-downgrade.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-strict-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-strict-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-unsafe-url.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-same-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-unsafe-url.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-same-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-strict-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-strict-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy-navigate-event.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-no-referrer-when-downgrade.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy-overrides-document-policy.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-no-referrer.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-click-handler-with-null-browsing-context-crash.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-stringifier.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-download-click-404.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a.text-getter-01.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-download-click.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a.text-setter-01.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-type.historical.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-download-click-redirect-to-javascript.html`
- `fast/dom/HTMLAnchorElement/get-href-attribute-port.html`
- `fast/dom/HTMLAnchorElement/anchor-download-unset.html`
- `fast/dom/HTMLAnchorElement/update-href-of-focused-anchor.html`
- `fast/dom/HTMLAnchorElement/anchor-in-noscroll-iframe.html`
- `fast/dom/HTMLAnchorElement/click-and-href-timing-with-javascript-urls.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-host.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-protocol.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-hash.html`
- `fast/dom/HTMLAnchorElement/anchor-ismap-crash.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-pathname.html`
- `fast/dom/HTMLAnchorElement/anchor-nodownload.html`
- `fast/dom/HTMLAnchorElement/set-text.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-prevents-rebase.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-rebase.html`
- `fast/dom/HTMLAnchorElement/remove-and-add-href-from-focused-anchor.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-port.html`
- `fast/dom/HTMLAnchorElement/get-text.html`
- `fast/dom/HTMLAnchorElement/anchor-no-multiple-windows.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-hostname.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-whitespace.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-search.html`

</details>

### Security review: Passed

- No new parser: URLs are resolved with the existing HTMLAnchorElementBase::Href() (Document::CompleteURL) and compared as KURL serializations and path strings using WTF String methods, with no raw indexing.
- The state is computed on demand during selector matching and accessibility queries: it only reads attributes, ancestors and the node document's own URL, runs no script and changes no DOM.
- The only new object is an empty GarbageCollected `Supplement<Document>` marker.
- Invalidation calls PseudoStateChanged and AXObjectCache::HandleAttributeChanged from attribute changes, adoption, and URL/base URL updates, none of which run during style or layout.
- No IPC, no fetching, nothing cross-origin; links in iframes and other documents are compared with their own document's URL.
- All hooks are behind RuntimeEnabledFeatures::AutocurrentAttributeEnabled().

Ran 2026-12-25 18:29 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Passed**: 33/33 proposal tests; web_tests: All 5 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/autocurrent-attribute`.

Ran 2026-12-17 23:19 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 2.2 minutes.

9 tests: 9 passed.

<details markdown="1"><summary>9 passed</summary>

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

**Not passed**: 157 tests ran as expected (156 passed, 1 didn't), 3 didn't: New failures: external/wpt/html/semantics/links/hyperlink-auditing/headers.optional.html

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

Ran 2026-12-17 23:19 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 4 minutes.

164 tests: 156 passed, 4 skipped, 1 unexpected pass, 1 expected failure, 1 flaky, 1 failed.

### Didn't pass or didn't run

- `external/wpt/html/semantics/links/hyperlink-auditing/headers.optional.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] headers
    assert_true: Condition never became true expected true got false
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
- `external/wpt/html/browsers/history/the-history-interface/001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_unload_1.html`: **skipped**. Chromium's NeverFixTests skips it (`crbug.com/1488371 external/wpt/html/browsers/history/the-history-interface/traverse_the_history_unload_1.html [ Skip ]`)
- `external/wpt/html/browsers/history/the-history-interface/non-automated/traverse_the_history_unload_prompt_1-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/browsers/history/the-history-interface/non-automated/traverse_the_session_history_unload_prompt_1-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/browsers/history/the-history-interface/non-automated/traverse_the_history_unload_prompt_2-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>156 passed</summary>

- `external/wpt/html/browsers/history/the-history-interface/pushstate-replacestate-empty-string/replacestate.html`
- `external/wpt/html/browsers/history/the-history-interface/pushstate-replacestate-empty-string/replacestate-whitespace.html`
- `external/wpt/html/browsers/history/the-history-interface/pushstate-replacestate-empty-string/pushstate-base.html`
- `external/wpt/html/browsers/history/the-history-interface/pushstate-replacestate-empty-string/pushstate.html`
- `external/wpt/html/browsers/history/the-history-interface/pushstate-replacestate-empty-string/pushstate-whitespace.html`
- `external/wpt/html/browsers/history/the-history-interface/pushstate-replacestate-empty-string/replacestate-base.html`
- `external/wpt/html/browsers/history/the-history-interface/history_forward_cross_realm_method.html`
- `external/wpt/html/browsers/history/the-history-interface/joint_session_history/001.html`
- `external/wpt/html/browsers/history/the-history-interface/002.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_too_many_calls.optional.html`
- `external/wpt/html/browsers/history/the-history-interface/008.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_3.html`
- `external/wpt/html/browsers/history/the-history-interface/back-pushstate-back-history-state.html`
- `external/wpt/html/browsers/history/the-history-interface/combination_history_005.html`
- `external/wpt/html/browsers/history/the-history-interface/history_back_cross_realm_method.html`
- `external/wpt/html/browsers/history/the-history-interface/history_properties_only_fully_active.html`
- `external/wpt/html/browsers/history/the-history-interface/012.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate_nooptionalparam.html`
- `external/wpt/html/browsers/history/the-history-interface/replacestate-replaces-current-entry.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_no_argument.html`
- `external/wpt/html/browsers/history/the-history-interface/combination_history_001.html`
- `external/wpt/html/browsers/history/the-history-interface/history_forward_1.html`
- `external/wpt/html/browsers/history/the-history-interface/history_state.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_minus.html`
- `external/wpt/html/browsers/history/the-history-interface/005.html`
- `external/wpt/html/browsers/history/the-history-interface/history-state-after-bfcache.window.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_undefined.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_write_onload_1.html`
- `external/wpt/html/browsers/history/the-history-interface/history_replacestate_too_many_calls.optional.html`
- `external/wpt/html/browsers/history/the-history-interface/history_replacestate_err.html`
- `external/wpt/html/browsers/history/the-history-interface/combination_history_003.html`
- `external/wpt/html/browsers/history/the-history-interface/004.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_to_uri.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_2.html`
- `external/wpt/html/browsers/history/the-history-interface/history_back.html`
- `external/wpt/html/browsers/history/the-history-interface/combination_history_007.html`
- `external/wpt/html/browsers/history/the-history-interface/combination_history_002.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_write_onload_2.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate_url_rewriting.html`
- `external/wpt/html/browsers/history/the-history-interface/combination_history_004.html`
- `external/wpt/html/browsers/history/the-history-interface/history_replacestate.html`
- `external/wpt/html/browsers/history/the-history-interface/iframe_history_go_0.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_5.html`
- `external/wpt/html/browsers/history/the-history-interface/history_forward.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate_err.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate_too_many_calls.optional.html`
- `external/wpt/html/browsers/history/the-history-interface/history-associated-with-document.window.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_write_after_load_2.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_4.html`
- `external/wpt/html/browsers/history/the-history-interface/history_replacestate_too_many_calls_ordering.optional.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate_url.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_cross_realm_method.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse-during-beforeunload.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_plus.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_zero.html`
- `external/wpt/html/browsers/history/the-history-interface/history_replacestate_nooptionalparam.html`
- `external/wpt/html/browsers/history/the-history-interface/history_pushstate_too_many_calls_ordering.optional.html`
- `external/wpt/html/browsers/history/the-history-interface/history-state-after-fragment-navigation.html`
- `external/wpt/html/browsers/history/the-history-interface/007.html`
- `external/wpt/html/browsers/history/the-history-interface/009.html`
- `external/wpt/html/browsers/history/the-history-interface/combination_history_006.html`
- `external/wpt/html/browsers/history/the-history-interface/010.html`
- `external/wpt/html/browsers/history/the-history-interface/history_back_1.html`
- `external/wpt/html/browsers/history/the-history-interface/history_go_zero_which_document.window.html`
- `external/wpt/html/browsers/history/the-history-interface/traverse-during-unload.html`
- `external/wpt/html/browsers/history/the-history-interface/011.html`
- `external/wpt/html/browsers/history/the-history-interface/006.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_srcdoc.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_href_unspecified.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_href_empty.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/crashtests/base-clone-with-speculation-rules-onerror.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/crashtests/base-with-speculation-rules-onerror.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_multiple.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_href_invalid.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_href_specified.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_target_does_not_affect_location_assignment.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_target_does_not_affect_iframe_src_navigation.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base-javascript.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base_about_blank.html`
- `external/wpt/html/semantics/document-metadata/the-base-element/base-data.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-no-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-no-referrer-when-downgrade.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-strict-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-strict-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-no-referrer-when-downgrade.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-strict-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-same-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-strict-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy-overrides-document-policy.html`
- `external/wpt/html/semantics/links/downloading-resources/download-referrerpolicy-navigate-event.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-unsafe-url.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-origin-when-cross-origin.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-unsafe-url.html`
- `external/wpt/html/semantics/links/downloading-resources/header-referrer-no-referrer.html`
- `external/wpt/html/semantics/links/downloading-resources/header-origin-same-origin.html`
- `external/wpt/html/semantics/links/following-hyperlinks/active-document.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-parsable-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/anchor-src-encoding.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/html-hyperlink-element-utils-href.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-special-opaque-path-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/area-without-href-activation-crash.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_noopener.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_implicit_noopener.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_getter.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_useractivation.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/target_blank_implicit_noopener_base.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/rel-attribute-clearing.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/non-special-url-getter-setter.window.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/htmlanchorelement_attribute-getter-setter.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/a-href-javascript-url-carriage-return.html`
- `external/wpt/html/semantics/links/links-created-by-a-and-area-elements/rel-opener-prevents-browsing-context-group-change.tentative.html`
- `external/wpt/html/semantics/links/linktypes/alternate-css.html`
- `external/wpt/html/semantics/links/linktypes/link-type-stylesheet/process-stylesheet-linked-resource-ascii-case-insensitive.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-type.historical.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a.text-getter-01.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-download-click-redirect-to-javascript.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-download-click.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a.text-setter-01.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-download-click-404.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-click-handler-with-null-browsing-context-crash.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-stringifier.html`
- `fast/dom/HTMLAnchorElement/anchor-ismap-crash.html`
- `fast/dom/HTMLAnchorElement/set-text.html`
- `fast/dom/HTMLAnchorElement/update-href-of-focused-anchor.html`
- `fast/dom/HTMLAnchorElement/anchor-nodownload.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-rebase.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-host.html`
- `fast/dom/HTMLAnchorElement/anchor-nodownload-set.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-hostname.html`
- `fast/dom/HTMLAnchorElement/get-text.html`
- `fast/dom/HTMLAnchorElement/remove-and-add-href-from-focused-anchor.html`
- `fast/dom/HTMLAnchorElement/get-href-attribute-port.html`
- `fast/dom/HTMLAnchorElement/click-and-href-timing-with-javascript-urls.html`
- `fast/dom/HTMLAnchorElement/anchor-no-multiple-windows.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-whitespace.html`
- `fast/dom/HTMLAnchorElement/anchor-in-noscroll-iframe.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-protocol.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-search.html`
- `fast/dom/HTMLAnchorElement/anchor-download-unset.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-hash.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-port.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-pathname.html`
- `fast/dom/HTMLAnchorElement/set-href-attribute-prevents-rebase.html`
- `fast/dom/HTMLAnchorElement/anchor-download.html`
- `wpt_internal/autocurrent-attribute/author.html`
- `wpt_internal/autocurrent-attribute/updates.html`
- `wpt_internal/autocurrent-attribute/edge-cases.html`
- `wpt_internal/autocurrent-attribute/idl.html`
- `wpt_internal/autocurrent-attribute/matching.html`

</details>

## Regressions

**Passed**: 153 tests ran as expected (152 passed, 1 didn't), 2 didn't: 1 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

Ran 2026-12-17 23:19 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 10.6 minutes.

159 tests: 152 passed, 4 skipped, 1 unexpected pass, 1 expected failure, 1 known failure.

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
- `external/wpt/html/browsers/history/the-history-interface/001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/html/browsers/history/the-history-interface/non-automated/traverse_the_history_unload_prompt_1-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/browsers/history/the-history-interface/non-automated/traverse_the_history_unload_prompt_2-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/browsers/history/the-history-interface/non-automated/traverse_the_session_history_unload_prompt_1-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/browsers/history/the-history-interface/traverse_the_history_unload_1.html`: **skipped**. Chromium's NeverFixTests skips it (`crbug.com/1488371 external/wpt/html/browsers/history/the-history-interface/traverse_the_history_unload_1.html [ Skip ]`)

<details markdown="1"><summary>152 passed</summary>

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

**Passed**: blink_perf.dom -0.3% overall (slowest story modify_element_id_html_1 3%); blink_perf.parser -0.1% overall (slowest story not_in_button_scope_deeply_nested_html_1 2.6%). Medians of 3 rounds on a shared PC; fails above 10%.

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

Ran 2026-12-17 23:19 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 79.8 minutes.

54 stories: 54 passed.

<details markdown="1"><summary>54 passed</summary>

- `blink_perf.dom/select_single_remove_html_1 (select-single-remove)` (0.2%)
- `blink_perf.dom/select_multiple_add_html_1 (select-multiple-add)` (-1.1%)
- `blink_perf.dom/remove_text_nodes_under_subtree_observer_html_1 (remove-text-nodes-under-subtree-observer)` (-1.6%)
- `blink_perf.dom/select_open_picker_html_1 (select-open-picker)` (-0.1%)
- `blink_perf.dom/custom_element_default_style_html_1 (custom-element-default-style)` (-1%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_html_1 (child-list-mutation-with-unrelated-observer)` (0.4%)
- `blink_perf.dom/insert_text_with_dir_auto_html_1 (insert-text-with-dir-auto)` (0%)
- `blink_perf.dom/select_single_add_html_1 (select-single-add)` (-0.3%)
- `blink_perf.dom/clone_node_containing_form_elements_inserted_into_collection_html_1 (clone-node-containing-form-elements-inserted-into-collection)` (-0.1%)
- `blink_perf.dom/customizable_select_single_remove_html_1 (customizable-select-single-remove)` (0%)
- `blink_perf.dom/customizable_select_single_add_html_1 (customizable-select-single-add)` (0.1%)
- `blink_perf.dom/custom_element_default_style_with_shadow_html_1 (custom-element-default-style-with-shadow)` (-0.3%)
- `blink_perf.dom/deep_tree_clonenode_html_1 (deep-tree-clonenode)` (-2%)
- `blink_perf.dom/replace_text_with_dir_auto_html_1 (replace-text-with-dir-auto)` (-0.3%)
- `blink_perf.dom/range_get_client_rects_deep_tree_html_1 (range-get-client-rects-deep-tree)` (-1.3%)
- `blink_perf.dom/modify_element_title_html_1 (modify-element-title)` (-1%)
- `blink_perf.dom/modify_element_id_html_1 (modify-element-id)` (3%)
- `blink_perf.dom/modify_element_classname_html_1 (modify-element-classname)` (-0.2%)
- `blink_perf.dom/long_sibling_list_html_1 (long-sibling-list)` (0.4%)
- `blink_perf.dom/range_select_node_html_1 (range-select-node)` (-0.4%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_connected_html_1 (child-list-mutation-with-unrelated-observer-connected)` (0.3%)
- `blink_perf.parser/xml_parser_svg_sprite_html_1 (xml-parser-svg-sprite)` (0.5%)
- `blink_perf.parser/query_selector_first_html_1 (query-selector-first)` (-0.1%)
- `blink_perf.parser/in_button_scope_deeply_nested_html_1 (in-button-scope-deeply-nested)` (-0.4%)
- `blink_perf.parser/tiny_innerHTML_html_1 (tiny-innerHTML)` (-1.4%)
- `blink_perf.parser/template_for_matched_html_1 (template-for-matched)` (-0.3%)
- `blink_perf.parser/query_selector_all_id_first_html_1 (query-selector-all-id-first)` (0.3%)
- `blink_perf.parser/textarea_parsing_html_1 (textarea-parsing)` (0.4%)
- `blink_perf.parser/query_selector_last_html_1 (query-selector-last)` (0.2%)
- `blink_perf.parser/html5_full_render_html_1 (html5-full-render)` (-1.4%)
- `blink_perf.parser/query_selector_id_last_html_1 (query-selector-id-last)` (-0.1%)
- `blink_perf.parser/query_selector_all_first_html_1 (query-selector-all-first)` (0.3%)
- `blink_perf.parser/query_selector_all_attribute_complex_html_1 (query-selector-all-attribute-complex)` (0.2%)
- `blink_perf.parser/query_selector_all_class_first_html_1 (query-selector-all-class-first)` (0.5%)
- `blink_perf.parser/url_parser_html_1 (url-parser)` (0%)
- `blink_perf.parser/query_selector_id_deep_html_1 (query-selector-id-deep)` (0%)
- `blink_perf.parser/query_selector_deep_html_1 (query-selector-deep)` (0.4%)
- `blink_perf.parser/query_selector_all_id_last_html_1 (query-selector-all-id-last)` (-0.4%)
- `blink_perf.parser/query_selector_all_attribute_html_1 (query-selector-all-attribute)` (-0.1%)
- `blink_perf.parser/query_selector_all_id_deep_html_1 (query-selector-all-id-deep)` (0.3%)
- `blink_perf.parser/iframe_append_remove_html_1 (iframe-append-remove)` (0.3%)
- `blink_perf.parser/html_parser_html_1 (html-parser)` (-0.9%)
- `blink_perf.parser/innerHTML_setter_html_1 (innerHTML-setter)` (-0.5%)
- `blink_perf.parser/query_selector_all_class_last_html_1 (query-selector-all-class-last)` (-0.5%)
- `blink_perf.parser/innerHTML_setter_siblings_html_1 (innerHTML-setter-siblings)` (0%)
- `blink_perf.parser/query_selector_all_class_deep_html_1 (query-selector-all-class-deep)` (-0.7%)
- `blink_perf.parser/query_selector_all_class_html_1 (query-selector-all-class)` (-0.1%)
- `blink_perf.parser/xml_parser_html_1 (xml-parser)` (-0.2%)
- `blink_perf.parser/template_for_unmatched_html_1 (template-for-unmatched)` (-0.1%)
- `blink_perf.parser/query_selector_all_last_html_1 (query-selector-all-last)` (0%)
- `blink_perf.parser/css_parser_yui_html_1 (css-parser-yui)` (-0.5%)
- `blink_perf.parser/query_selector_all_deep_html_1 (query-selector-all-deep)` (-0.6%)
- `blink_perf.parser/not_in_button_scope_deeply_nested_html_1 (not-in-button-scope-deeply-nested)` (2.6%)
- `blink_perf.parser/simple_url_html_1 (simple-url)` (0%)

</details>

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No new parser: URLs are resolved with the existing Document::CompleteURL and compared as KURL serializations and path strings using WTF String methods, with no raw indexing.
- The only new state is a GarbageCollected `Supplement<Document>` holding a traced `HeapHashSet<Member<HTMLAnchorElementBase>>`, and the microtask is bound with WrapWeakPersistent, so no dangling pointers.
- The update runs in a microtask, never during style or layout; it collects links into a HeapVector before setting or removing aria-current, so attribute changes can't disturb the traversal, and a re-entrancy flag keeps its own changes from counting as author changes.
- It only reads the document's own URL and writes aria-current on its own elements: no IPC, no fetching, nothing cross-origin, and iframes are compared with their own document's URL.
- All hooks are behind RuntimeEnabledFeatures::AutocurrentAttributeEnabled().

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
