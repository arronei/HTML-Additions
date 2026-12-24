# The `highlight` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 12/27 proposal tests; web_tests: 3 tests ran as expected, 8 didn't: New failures: wpt_internal/highlight-attribute/token-pseudo-element.html, wpt_internal/highlight-attribute/reftests/dynamic.html, wpt_internal/highlight-attribute/reftests/unknown-language.html, wpt_internal/highlight-attribute/reftests/javascript.html, wpt_internal/highlight-attribute/reftests/css.html, wpt_internal/highlight-attribute/reftests/json.html, wpt_internal/highlight-attribute/reftests/html.html, wpt_internal/highlight-attribute/reftests/typescript.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/highlight-attribute`.

Ran 2026-12-18 05:19 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.9 minutes.

21 tests: 5 passed, 16 failed.

### Didn't pass or didn't run

- `highlight-attribute/tests/token-pseudo-element.html`: **failed** (2/10 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  ::token() is a valid selector for every token category
  assert_true: comment expected true got false
  FAIL  ::token() with a name that is not a token category is still valid
  assert_true: unknown name expected true got false
  FAIL  ::token() takes an optional language, and an unknown language is still valid
  assert_true: ::token(keyword, js) expected true got false
  FAIL  ::token() with a language matches every name of the language
  assert_equals: js expected &quot;rgb(13, 14, 15)&quot; but got &quot;&quot;
  FAIL  an author rule styles ::token()
  assert_equals: expected &quot;rgb(1, 2, 3)&quot; but got &quot;&quot;
  FAIL  ::token() properties that nothing else sets are inherited from the parent element (highlight inheritance)
  assert_equals: expected &quot;rgb(4, 5, 6)&quot; but got &quot;&quot;
  FAIL  the default theme applies to every element, so its color is not inherited from an ancestor&#39;s ::token()
  assert_equals: a descendant selector reaches the code expected &quot;rgb(10, 11, 12)&quot; but got &quot;&quot;
  FAIL  the default theme follows color-scheme
  assert_not_equals: comment got disallowed value &quot;&quot;</pre>

  </details>
- `highlight-attribute/tests/reftests/css.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like css-ref.html
  The screenshots differ in 2470 places.</pre>

  </details>
- `highlight-attribute/tests/reftests/dynamic.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like dynamic-ref.html
  The screenshots differ in 381 places.</pre>

  </details>
- `highlight-attribute/tests/reftests/html.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like html-ref.html
  The screenshots differ in 2641 places.</pre>

  </details>
- `highlight-attribute/tests/reftests/javascript.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like javascript-ref.html
  The screenshots differ in 1950 places.</pre>

  </details>
- `highlight-attribute/tests/reftests/json.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like json-ref.html
  The screenshots differ in 730 places.</pre>

  </details>
- `highlight-attribute/tests/reftests/typescript.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like typescript-ref.html
  The screenshots differ in 1176 places.</pre>

  </details>
- `highlight-attribute/tests/reftests/unknown-language.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like unknown-language-ref.html
  The screenshots differ in 176 places.</pre>

  </details>
- `wpt_internal/highlight-attribute/token-pseudo-element.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] ::token() is a valid selector for every token category
    assert_true: comment expected true got false
  [FAIL] ::token() with a name that is not a token category is still valid
    assert_true: unknown name expected true got false
  [FAIL] ::token() takes an optional language, and an unknown language is still valid
    assert_true: ::token(keyword, js) expected true got false
  [FAIL] ::token() with a language matches every name of the language
    assert_equals: js expected &quot;rgb(13, 14, 15)&quot; but got &quot;&quot;
  [FAIL] an author rule styles ::token()
    assert_equals: expected &quot;rgb(1, 2, 3)&quot; but got &quot;&quot;
  [FAIL] ::token() properties that nothing else sets are inherited from the parent element (highlight inheritance)
    assert_equals: expected &quot;rgb(4, 5, 6)&quot; but got &quot;&quot;
  [FAIL] the default theme applies to every element, so its color is not inherited from an ancestor&#39;s ::token()
    assert_equals: a descendant selector reaches the code expected &quot;rgb(10, 11, 12)&quot; but got &quot;&quot;</pre>

  </details>
- `wpt_internal/highlight-attribute/reftests/dynamic.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000525C021053A8 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/highlight-attribute/reftests/unknown-language.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000525C0210CE50 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/highlight-attribute/reftests/javascript.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000525C021035A8 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/highlight-attribute/reftests/css.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000525C0210BA28 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/highlight-attribute/reftests/json.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000525C02113B90 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/highlight-attribute/reftests/html.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000525C021075F0 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/highlight-attribute/reftests/typescript.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000525C0210F7E8 URL: about:blank?reset-web-test</pre>

  </details>

<details markdown="1"><summary>5 passed</summary>

- `highlight-attribute/tests/dom.html` (4/4 subtests)
- `highlight-attribute/tests/idl.html` (6/6 subtests)
- `wpt_internal/highlight-attribute/edge-cases.html`
- `wpt_internal/highlight-attribute/dom.html`
- `wpt_internal/highlight-attribute/idl.html`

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

**Passed**

The patch writer's review against Chromium's security guidelines.

Only a reflected DOMString attribute (generated bindings, no C++ parsing) and a getter that returns a constant list of strings. No untrusted input parsed in C++, no new pointers or GC members, no IPC, no script during style or layout, nothing cross-origin; the frozen array is cached per CSS namespace object, so per window.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
