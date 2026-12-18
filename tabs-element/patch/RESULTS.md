# The `tabs` element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 51/54 proposal tests; web_tests: 5 tests ran as expected, 3 didn't: New failures: wpt_internal/tabs-element/keyboard.html, wpt_internal/tabs-element/rendering.html, wpt_internal/tabs-element/accessibility.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/tabs-element`.

Ran 2026-12-18 05:37 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.6 minutes.

15 tests: 10 passed, 5 failed.

### Didn't pass or didn't run

- `tabs-element/tests/accessibility.html`: **failed** (1/3 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  the open tab is a tabpanel named by its label
  assert_equals: role expected "tabpanel" but got "generic"
  FAIL  a tab without a label gets one from the browser
  assert_equals: the label the browser provides expected "Tab 2" but got ""
  ```
  </details>
- `tabs-element/tests/rendering.html`: **failed** (5/6 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  ::tab-list and ::tab-panel are supported selectors
  assert_true: ::tab-list expected true got false
  ```
  </details>
- `wpt_internal/tabs-element/keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] Tab from the label goes into the open panel
    assert_equals: the link in the open panel expected Element node <a href="#x" id="link">Link</a> but got Element node <button id="after">After</button>
  Harness: the test ran to completion.
  ```
  </details>
- `wpt_internal/tabs-element/rendering.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] ::tab-list and ::tab-panel are supported selectors
    assert_true: ::tab-list expected true got false
  Harness: the test ran to completion.
  ```
  </details>
- `wpt_internal/tabs-element/accessibility.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] the open tab is a tabpanel named by its label
    assert_equals: role expected "tabpanel" but got "generic"
  [FAIL] a tab without a label gets one from the browser
    assert_equals: the label the browser provides expected "Tab 2" but got ""
  Harness: the test ran to completion.
  ```
  </details>

<details><summary>10 passed</summary>

- `tabs-element/tests/events.html` (12/12 subtests)
- `tabs-element/tests/idl.html` (10/10 subtests)
- `tabs-element/tests/keyboard.html` (14/14 subtests)
- `tabs-element/tests/revealing.html` (4/4 subtests)
- `tabs-element/tests/selection.html` (5/5 subtests)
- `wpt_internal/tabs-element/revealing.html`
- `wpt_internal/tabs-element/events.html`
- `wpt_internal/tabs-element/idl.html`
- `wpt_internal/tabs-element/edge-cases.html`
- `wpt_internal/tabs-element/selection.html`

</details>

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

**Passed**: Renderer-only DOM, style and accessibility code with no new IPC, parsing of untrusted bytes or cross-origin access. GC objects are held with Member<> and traced (the last selected tab, the pending ToggleEvent); the toggle task binds WrapPersistent(this) and is cancelled by replacing its TaskHandle, as details does. Script runs only from events dispatched outside style and layout: toggle in a posted task, change synchronously from a user click or key in a default event handler, as select does. Attribute changes made during insertion (removing a duplicate open attribute) follow details' exclusivity code. Index arithmetic in the keyboard code works on a bounds-checked HeapVector with a non-zero count. With the feature off the tags create HTMLUnknownElement and the UA styles are inside @supports blink-feature(TabsElement), so behaviour is unchanged.

The patch writer's review against Chromium's security guidelines.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
