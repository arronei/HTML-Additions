# Link delegation patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 145/147 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 5 tests ran as expected, 3 didn't: New failures: wpt_internal/link-delegation/delegation.html, wpt_internal/link-delegation/edge-cases.html, wpt_internal/link-delegation/events.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/link-delegation`.

Ran 2026-12-26 14:00 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

10 tests: 5 passed, 5 failed.

### Didn't pass or didn't run

- `link-delegation/tests/buttons.html`: **failed** (15/16 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  selecting text in the area leaves the popover open
  assert_not_equals: precondition: text is selected got disallowed value &quot;&quot;</pre>

  </details>
- `link-delegation/tests/delegation.html`: **failed** (66/67 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  selecting text does not follow the link
  assert_not_equals: precondition: text is selected got disallowed value &quot;&quot;</pre>

  </details>
- `wpt_internal/link-delegation/delegation.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  Found 6 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] shadow trees in the area
    promise_test: Unhandled rejection with value: object &quot;Error: element in different document or iframe&quot;
  [FAIL] a list box in the area keeps its click, too
    assert_equals: precondition: it was clicked expected 1 but got 0
  [FAIL] the shapes of an image map keep their clicks
    assert_array_equals: the rest of the area delegates (#finding-the-area) expected property 0 to be 1 but got 0 (expected array [1, 1] got [0, 1])
  [FAIL] slots and shadow trees are followed in the flat tree
    promise_test: Unhandled rejection with value: object &quot;Error: element in different document or iframe&quot;
  [FAIL] a button in a closed shadow tree keeps its click
    promise_test: Unhandled rejection with value: object &quot;Error: element in different document or iframe&quot;
  [FAIL] an area in a shadow tree
    promise_test: Unhandled rejection with value: object &quot;Error: element in different document or iframe&quot;</pre>

  </details>
- `wpt_internal/link-delegation/edge-cases.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] Shift+click in an area
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [PRECONDITION_FAILED] an element with activation behavior in an area
    MathML links</pre>

  </details>
- `wpt_internal/link-delegation/events.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] the target attribute of the link applies
    assert_true: the link loads in the frame (#activation) expected true got false</pre>

  </details>

<details markdown="1"><summary>5 passed</summary>

- `link-delegation/tests/accessibility.html` (4/4 subtests)
- `link-delegation/tests/events.html` (27/27 subtests)
- `link-delegation/tests/idl.html` (12/12 subtests)
- `link-delegation/tests/nesting.html` (10/10 subtests)
- `link-delegation/tests/rendering.html` (11/11 subtests)

</details>

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Passed**: 1413 tests ran as expected, 6 didn't: 4 of them also fail with every proposal feature off, and json-templates, which was in the same build, causes the other two.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

Ran 2026-12-26 10:30 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

6 tests: 6 known failures.

### Didn't pass or didn't run

- `external/wpt/html/semantics/links/hyperlink-auditing/headers.optional.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/semantics/popovers/popover-hide-inactive-document.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/dom/events/scrolling/wheel-event-no-scroll-after-prevent-default.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/semantics/popovers/popover-focus-source-contenteditable.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `fast/events/tabindex-focus-chain.html`: **known failure** (FAIL). Caused by the json-templates patch, which was in the same build, not by this one.
- `fast/events/window-open-after-keypress.html`: **known failure** (FAIL). Caused by the json-templates patch, which was in the same build, not by this one.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

The patch adds no new IPC and nothing that crosses origins. It parses no input in C++, and every GC pointer is traced or on the stack.

**Input and parsing**

- `activates` is an ID, looked up through the tree scope's ID map. Nothing is parsed by hand.
- The pseudo-class names are compared as whole strings.

**Lifetimes**

- `:delegate-hover` and `:delegate-active` targets are `WeakMember`s in a `Supplement<Document>`.
- The scope that holds the press and the release is `STACK_ALLOCATED`, with raw pointers that live only on the stack during one click's dispatch.
- The area found before dispatch is a stack pointer, so Oilpan keeps it alive.
- A disposed pseudo-element is never followed to its element (independent review finding, fixed).

**Script and lifecycle**

- The delegated event is dispatched after the first one's post-processing, outside any script-forbidden scope.
- Style is brought up to date only where events are handled, never during style or layout. At the start of a frame the pseudo-classes read the style there is and force nothing.
- A delegated click can't delegate again, because its target is a built-in control. An element with its own activation behavior in an area stops the delegation, so one click activates one thing.
- Light dismiss maps a node to its button only for the invoker lookup, with no recursion.

**Origins and trust**

- An ID only finds a target in the area's own tree, and an element set by script is returned only while it is in that tree or one around it. Markup can't reach into a shadow tree or another document.
- The delegated event is trusted only when the user's click was, so script can't make a trusted click.
- The context menu passes on the link's `download` and `rel=noreferrer`.

**Independent review**

- OK after four fixes: the disposed pseudo-element, the context menu's referrer policy, a selection made before the press, and a style update on every click with no popover open.
- OK after a second review's six fixes: the popover lookup, the drag threshold, double activation, the modifiers, the per-frame style update and the cost with the flag off.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/link-delegation/edge-cases.html`: The Shift+click in 'edge-cases.html' uses eventSender in Chromium's own test runner. No assertion changed.
  - Why: testdriver there can't mix keys and the pointer in one sequence.
- `link-delegation/tests/delegation.html`: The image map subtest is now the last in its file. No assertion changed.
  - Why: Its middle click opens a tab, and Chromium's own test runner then loses the next subtest's first click.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
