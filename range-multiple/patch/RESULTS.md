# Range inputs with two thumbs patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 135/150 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: New failures: wpt_internal/range-multiple/edge-cases.html, wpt_internal/range-multiple/mingap.html, wpt_internal/range-multiple/styling.html. 7 of the patch's 10 own web test files pass.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/range-multiple`.

Ran 2026-12-26 05:35 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

12 tests: 7 passed, 5 failed.

### Didn't pass or didn't run

- `range-multiple/tests/mingap.html`: **failed** (3/13 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  {&quot;mingap&quot;:&quot;10&quot;,&quot;value&quot;:&quot;50,50&quot;} is sanitized to 50,60
  assert_equals: expected &quot;50,60&quot; but got &quot;50,50&quot;
  FAIL  {&quot;mingap&quot;:&quot;10&quot;,&quot;value&quot;:&quot;95,100&quot;} is sanitized to 90,100
  assert_equals: expected &quot;90,100&quot; but got &quot;95,100&quot;
  FAIL  {&quot;mingap&quot;:&quot;10&quot;,&quot;value&quot;:&quot;100,100&quot;} is sanitized to 90,100
  assert_equals: expected &quot;90,100&quot; but got &quot;100,100&quot;
  FAIL  {&quot;mingap&quot;:&quot;12&quot;,&quot;step&quot;:&quot;5&quot;,&quot;value&quot;:&quot;20,25&quot;} is sanitized to 20,35
  assert_equals: expected &quot;20,35&quot; but got &quot;20,25&quot;
  FAIL  {&quot;mingap&quot;:&quot;500&quot;,&quot;value&quot;:&quot;40,60&quot;} is sanitized to 0,100
  assert_equals: expected &quot;0,100&quot; but got &quot;40,60&quot;
  FAIL  minGap reflects mingap, and changing it sanitizes the value
  assert_equals: no attribute expected (string) &quot;&quot; but got (undefined) undefined
  FAIL  with mingap, the number that was changed is the one that gives way
  assert_equals: only the low number changed, so it stops a gap below the high one expected &quot;70,80&quot; but got &quot;75,80&quot;
  FAIL  a changed value attribute follows the same rule
  assert_equals: the value attribute, while the value is not dirty expected &quot;70,80&quot; but got &quot;75,80&quot;
  FAIL  stepUp and stepDown on a thumb stop at the gap
  assert_equals: mingap moved them apart expected &quot;80,100&quot; but got &quot;90,100&quot;
  FAIL  with mingap the thumbs stop that far apart
  assert_equals: End on the low thumb stops a gap below the high value, on a step expected &quot;65,80&quot; but got &quot;80,80&quot;</pre>

  </details>
- `range-multiple/tests/styling.html`: **failed** (0/5 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  ::slider-thumb(low) and ::slider-thumb(high) parse
  assert_true: ::slider-thumb(low) is a valid selector: ::slider-thumb() takes low or high (#rendering) expected true got false
  FAIL  ::slider-thumb() takes only the keyword low or high
  assert_true: precondition: ::slider-thumb(low) parses (#rendering) expected true got false
  FAIL  :focus, :focus-visible, :hover, and :active can follow ::slider-thumb, ::slider-thumb(low), and ::slider-thumb(high)
  assert_true: precondition: ::slider-thumb(low) parses (#rendering) expected true got false
  FAIL  the styling examples&#39; rules are all kept
  assert_true: precondition: ::slider-thumb(low) parses (#rendering) expected true got false
  FAIL  the keyword of ::slider-thumb() is ASCII case-insensitive
  assert_true: precondition: ::slider-thumb(low) parses (#rendering) expected true got false</pre>

  </details>
- `wpt_internal/range-multiple/edge-cases.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] a reversed range clamps only to the minimum
    assert_equals: min greater than max: the missing numbers are the ends, clamped up to the minimum expected &quot;50,50&quot; but got &quot;50,100&quot;</pre>

  </details>
- `wpt_internal/range-multiple/mingap.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] {&quot;mingap&quot;:&quot;10&quot;,&quot;value&quot;:&quot;50,50&quot;} is sanitized to 50,60
    assert_equals: expected &quot;50,60&quot; but got &quot;50,50&quot;
  [FAIL] {&quot;mingap&quot;:&quot;10&quot;,&quot;value&quot;:&quot;95,100&quot;} is sanitized to 90,100
    assert_equals: expected &quot;90,100&quot; but got &quot;95,100&quot;
  [FAIL] {&quot;mingap&quot;:&quot;10&quot;,&quot;value&quot;:&quot;100,100&quot;} is sanitized to 90,100
    assert_equals: expected &quot;90,100&quot; but got &quot;100,100&quot;
  [FAIL] {&quot;mingap&quot;:&quot;12&quot;,&quot;step&quot;:&quot;5&quot;,&quot;value&quot;:&quot;20,25&quot;} is sanitized to 20,35
    assert_equals: expected &quot;20,35&quot; but got &quot;20,25&quot;
  [FAIL] {&quot;mingap&quot;:&quot;500&quot;,&quot;value&quot;:&quot;40,60&quot;} is sanitized to 0,100
    assert_equals: expected &quot;0,100&quot; but got &quot;40,60&quot;
  [FAIL] minGap reflects mingap, and changing it sanitizes the value
    assert_equals: no attribute expected (string) &quot;&quot; but got (undefined) undefined
  [FAIL] with mingap, the number that was changed is the one that gives way
    assert_equals: only the low number changed, so it stops a gap below the high one expected &quot;70,80&quot; but got &quot;75,80&quot;
  [FAIL] a changed value attribute follows the same rule
    assert_equals: the value attribute, while the value is not dirty expected &quot;70,80&quot; but got &quot;75,80&quot;
  [FAIL] stepUp and stepDown on a thumb stop at the gap
    assert_equals: mingap moved them apart expected &quot;80,100&quot; but got &quot;90,100&quot;
  [FAIL] with mingap the thumbs stop that far apart
    assert_equals: End on the low thumb stops a gap below the high value, on a step expected &quot;65,80&quot; but got &quot;80,80&quot;</pre>

  </details>
- `wpt_internal/range-multiple/styling.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] ::slider-thumb(low) and ::slider-thumb(high) parse
    assert_true: ::slider-thumb(low) is a valid selector: ::slider-thumb() takes low or high (#rendering) expected true got false
  [FAIL] ::slider-thumb() takes only the keyword low or high
    assert_true: precondition: ::slider-thumb(low) parses (#rendering) expected true got false
  [FAIL] :focus, :focus-visible, :hover, and :active can follow ::slider-thumb, ::slider-thumb(low), and ::slider-thumb(high)
    assert_true: precondition: ::slider-thumb(low) parses (#rendering) expected true got false
  [FAIL] the styling examples&#39; rules are all kept
    assert_true: precondition: ::slider-thumb(low) parses (#rendering) expected true got false
  [FAIL] the keyword of ::slider-thumb() is ASCII case-insensitive
    assert_true: precondition: ::slider-thumb(low) parses (#rendering) expected true got false</pre>

  </details>

<details markdown="1"><summary>7 passed</summary>

- `range-multiple/tests/accessibility.html` (2/2 subtests)
- `range-multiple/tests/examples.html` (8/8 subtests)
- `range-multiple/tests/form-submission.html` (7/7 subtests)
- `range-multiple/tests/idl.html` (32/32 subtests)
- `range-multiple/tests/keyboard.html` (16/16 subtests)
- `range-multiple/tests/pointer.html` (11/11 subtests)
- `range-multiple/tests/value.html` (56/56 subtests)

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

- No new IPC, nothing cross-origin.
- The value string is split with WTF::String::Split and parsed with the existing ParseToDecimalForNumberType; indexing the split tokens is guarded by size checks, and Left()/substr() take positions from find(), bounds-safe WTF calls.
- The values setter takes a bindings-converted `Vector<double>` (non-finite numbers are rejected by the bindings) and only builds a string from at most two numbers.
- The cached FrozenArray is a traced Member.
- Keyboard and pointer changes run from event default handlers, as the single range does, not during style or layout; RatioValue (read during layout) only parses the value string.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `mingap.html`: Not copied into wpt_internal/range-multiple.
  - Why: It tests the mingap design, which the spec keeps under Alternate proposals and For later; REQUIREMENTS.md says it is not counted. The patch implements level 1 only.
  - Spec: The mingap design: "#alt-gap" under Alternate proposals, and "For later: a minimum and a maximum gap" (#later-gap).

Config: [known failures on this PC](https://github.com/arronei/web-platform-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
