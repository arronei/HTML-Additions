# Link delegation patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 157/159 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 8 tests ran as expected. Two proposal tests didn't pass, both about selecting text: in this one-off build's browser, dragging over the text selected nothing. They passed when the last version of the patch was tested, on Chromium 82d80ef58c. 1 couldn't be fully checked, because of a precondition: edge-cases.html.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/link-delegation`.

Ran 2026-12-29 19:53 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

19 tests: 14 passed, 3 skipped, 2 failed.

### Didn't pass or didn't run

- `link-delegation/tests/buttons.html`: **failed** (15/16 subtests). The check isn't reached: in this one-off build's browser, dragging over the text selected nothing. Both text selection checks passed when the last version of the patch was tested, on Chromium 82d80ef58c.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  selecting text in the area leaves the popover open
  assert_not_equals: precondition: text is selected got disallowed value &quot;&quot;</pre>

  </details>
- `link-delegation/tests/delegation.html`: **failed** (66/67 subtests). The check isn't reached: in this one-off build's browser, dragging over the text selected nothing. Both text selection checks passed when the last version of the patch was tested, on Chromium 82d80ef58c.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  selecting text does not follow the link
  assert_not_equals: precondition: text is selected got disallowed value &quot;&quot;</pre>

  </details>
- `wpt_internal/link-delegation/edge-cases.html`: **skipped**. Couldn't be checked here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).
- `wpt_internal/link-delegation/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/link-delegation/manual/other-ways-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>14 passed</summary>

- `link-delegation/tests/accessibility.html` (4/4 subtests)
- `link-delegation/tests/delegates.html` (12/12 subtests)
- `link-delegation/tests/events.html` (27/27 subtests)
- `link-delegation/tests/idl.html` (12/12 subtests)
- `link-delegation/tests/nesting.html` (10/10 subtests)
- `link-delegation/tests/rendering.html` (11/11 subtests)
- `wpt_internal/link-delegation/accessibility.html`
- `wpt_internal/link-delegation/buttons.html`
- `wpt_internal/link-delegation/delegates.html`
- `wpt_internal/link-delegation/delegation.html`
- `wpt_internal/link-delegation/events.html`
- `wpt_internal/link-delegation/idl.html`
- `wpt_internal/link-delegation/nesting.html`
- `wpt_internal/link-delegation/rendering.html`

</details>

## Memory safety

**Passed**: No crashes, no memory errors, and no leaks under AddressSanitizer, in a one-off build with other patches and all their features on. 157 of 159 proposal subtests and 8 of the patch's own web tests passed; leaks were looked for in the patch's own tests. The 2 others, both about selecting text, also fail without AddressSanitizer, and 1 of the patch's own tests has a precondition that does too. Chromium's related tests haven't run under AddressSanitizer with this version yet.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2026-12-30 00:50 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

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

The last change adds `:delegates`, which matches an area that has a target. It tells a page only what its own attributes and tree say. It had an independent review, and what that found is fixed.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/link-delegation/edge-cases.html`: The Shift+click in 'edge-cases.html' uses eventSender in Chromium's own test runner. No assertion changed.
  - Why: testdriver there can't mix keys and the pointer in one sequence.
- `link-delegation/tests/delegation.html`: The image map subtest is now the last in its file. No assertion changed.
  - Why: Its middle click opens a tab, and Chromium's own test runner then loses the next subtest's first click.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
