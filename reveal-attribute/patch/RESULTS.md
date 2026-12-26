# The `reveal` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 193/194 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: New failures: wpt_internal/reveal-attribute/css.html, wpt_internal/reveal-attribute/edge-cases.html, wpt_internal/reveal-attribute/hiding.html. 8 of the patch's 11 own web test files pass.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/reveal-attribute`.

Ran 2026-12-26 05:35 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

13 tests: 9 passed, 4 failed.

### Didn't pass or didn't run

- `reveal-attribute/tests/css.html`: **failed** (7/8 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  author rules with ::reveal style the reveal button, as seen by getComputedStyle()
  assert_equals: ::reveal represents the reveal button, so the author&#39;s color should apply to it (#the-reveal-pseudo-element) expected &quot;rgb(102, 51, 153)&quot; but got &quot;&quot;</pre>

  </details>
- `wpt_internal/reveal-attribute/css.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] author rules with ::reveal style the reveal button, as seen by getComputedStyle()
    assert_equals: ::reveal represents the reveal button, so the author&#39;s color should apply to it (#the-reveal-pseudo-element) expected &quot;rgb(102, 51, 153)&quot; but got &quot;&quot;</pre>

  </details>
- `wpt_internal/reveal-attribute/edge-cases.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] Shift+Tab from the reveal button goes back to the field
    assert_equals: and the one after that the next field expected Element node &lt;input class=&quot;next&quot;&gt;&lt;/input&gt; but got Element node &lt;input type=&quot;password&quot; value=&quot;hunter2&quot; reveal=&quot;&quot;&gt;&lt;/input&gt;
  [FAIL] Space and Enter on the focused reveal button reveal and hide
    assert_true: Space on the focused button reveals expected true got false
  [FAIL] a synthetic Tab keydown doesn&#39;t focus the reveal button
    assert_equals: expected Element node &lt;input class=&quot;next&quot;&gt;&lt;/input&gt; but got Element node &lt;input type=&quot;password&quot; value=&quot;hunter2&quot; reveal=&quot;&quot;&gt;&lt;/input&gt;</pre>

  </details>
- `wpt_internal/reveal-attribute/hiding.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] the password stays revealed while the user types and deletes
    assert_equals: precondition: the typed character is in the value expected &quot;hunter2x&quot; but got &quot;xhunter2&quot;</pre>

  </details>

<details markdown="1"><summary>9 passed</summary>

- `reveal-attribute/tests/events.html` (20/20 subtests)
- `reveal-attribute/tests/examples.html` (8/8 subtests)
- `reveal-attribute/tests/hiding.html` (53/53 subtests)
- `reveal-attribute/tests/idl.html` (34/34 subtests)
- `reveal-attribute/tests/listener-exceptions.html` (3/3 subtests)
- `reveal-attribute/tests/masked.html` (57/57 subtests)
- `reveal-attribute/tests/rendering.html` (3/3 subtests)
- `reveal-attribute/tests/type-clipboard.https.html` (3/3 subtests)
- `reveal-attribute/tests/type.html` (5/5 subtests)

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

**Not passed**

The patch writer's review against Chromium's security guidelines.

- No new IPC and nothing cross-origin.
- The only new parsing is the masked-character property (an ident or a CSS string, through the standard helpers), stored as an AtomicString; LayoutText builds the masked text with StringBuilder and records offset-map entries wherever a mask's length differs from the cluster it replaces, as it already did for clusters.
- The state is a lazily created garbage-collected RevealState traced from HTMLInputElement; the reveal event task holds the input and event with WrapPersistent, as popovers do.
- Script (beforereveal) runs only where events already fire or at the top of an operation before anything changes: the blur dispatch, the reveal button's click and the field's keydown default handlers, the revealed and value setters (before the value changes), form reset after the reset event and before the controls reset (the list is copied first, as before), PrepareForSubmission just before the submit event, form.submit() before the submission is scheduled, the visibility change before visibilitychange, and the reveal event task.
- Paths in the middle of DOM or value changes (ParseAttribute, UpdateType, DisabledAttributeChanged, RemovedFrom, SetValue) only change state and defer beforereveal to the task; they never run script.
- The keydown handler updates the style and layout tree to see whether the button is rendered, outside style and layout.
- Marked not ok because the privacy rule the spec relies on, that an autofilled value can't be shown until the user edits it, depends on HTMLFormControlElement::IsAutofilled() staying set for every autofill and password manager fill path, which I couldn't verify by reading Blink alone, and because a masked text field's autofill preview isn't masked.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
