# The `<chart>` element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 32/62 proposal tests; web_tests: 0 tests ran as expected, 8 didn't: New failures: wpt_internal/chart-element/edge-cases.html, wpt_internal/chart-element/ua-styles.html, wpt_internal/chart-element/keyboard.html, wpt_internal/chart-element/layout.html, wpt_internal/chart-element/hit-testing.html, wpt_internal/chart-element/interface.html, wpt_internal/chart-element/dynamic.html, wpt_internal/chart-element/accessibility.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/chart-element`.

Ran 2026-12-17 23:23 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 1.3 minutes.

15 tests: 2 passed, 13 failed.

### Didn't pass or didn't run

- `chart-element/tests/accessibility.html`: **failed** (0/2 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  a chart is a graphics-document named by its caption
  assert_equals: role expected "graphics-document" but got "generic"
  FAIL  series are graphics-objects, and drawn points are graphics-symbols named by series, name, and value
  assert_equals: series role expected "graphics-object" but got "none"
  ```
  </details>
- `chart-element/tests/dynamic.html`: **failed** (0/3 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  changing points redraws the chart
  assert_approx_equals: drawn to scale expected 51 +/- 1.5 but got 17
  FAIL  changing the chart's attributes redraws it
  assert_array_equals: pie expected property 1 to be 21.34375 but got 0 (expected array [21.34375, 21.34375] got [21.34375, 0])
  FAIL  when the focused point stops being drawn, focus moves to the point in its place
  assert_equals: focused expected Element node <data id="p2" value="2">B</data> but got Element node <body>
  ```
  </details>
- `chart-element/tests/hit-testing.html`: **failed** (1/4 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  a pointer over a bar targets its data element, and elsewhere the chart
  assert_equals: above a bar expected Element node <chart type="bar" style="row-gap: 0; column-gap: 0">
  FAIL  pie wedges start at the top and run clockwise, and each takes only the pointer inside its shape
  assert_equals: top left expected Element node <data id="p2" value="1">B</data> but got Element node <data id="p1" value="3">A</data>
  FAIL  a pointer over a series' line targets the series element
  assert_equals: the line between markers expected Element node <series id="s"><data id="m1" value="1">A</data><data id="... but got Element node <data id="m2" value="3">B</data>
  ```
  </details>
- `chart-element/tests/keyboard.html`: **failed** (1/9 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  a chart is one stop in the tab order
  assert_equals: Tab focuses the first drawn point expected "a1" but got "after"
  FAIL  arrow keys, Home, and End move between points
  assert_array_equals: ArrowRight: next category, then stop expected property 0 to be "a2" but got "after" (expected array ["a2", "a3", "a3"] got ["after", "after", "after"])
  FAIL  in a horizontal chart, ArrowDown and ArrowUp move between categories
  assert_array_equals: expected property 0 to be "a2" but got "after" (expected array ["a2", "c2", "c1", "b1"] got ["after", "after", "after", "after"])
  FAIL  in a pie chart, the arrow keys move through the drawn points in order
  assert_equals: first expected "p1" but got "after"
  FAIL  the first drawn point is the first one focused
  assert_equals: expected "d" but got "after"
  FAIL  focus returns to the active point
  assert_array_equals: leave expected property 0 to be "after" but got "before" (expected array ["after"] got ["before"])
  FAIL  keydown fires at the focused point, then focus moves to the next point
  assert_array_equals: lengths differ, expected array ["keydown a1 ArrowRight", "blur a1", "focus a2"] length 3, got [] length 0
  FAIL  canceling keydown stops the move
  assert_equals: expected "a1" but got "after"
  ```
  </details>
- `chart-element/tests/layout.html`: **failed** (1/15 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  bars sit side by side in each category, with lengths proportional to their values
  assert_approx_equals: series 2 follows series 1 expected 47.140625 +/- 1.5 but got 21.34375
  FAIL  row-gap separates categories, and column-gap separates series
  assert_approx_equals: column-gap between series expected 10 +/- 1.5 but got 25.796875
  FAIL  stacked bars start where the previous series ended
  assert_approx_equals: the second series starts where the first ended expected 21 +/- 1.5 but got 38
  FAIL  stacked positive and negative values stack away from zero in opposite directions
  assert_approx_equals: positive values stack up expected 21 +/- 1.5 but got 38
  FAIL  negative bars run from zero the other way
  assert_approx_equals: baseline expected 38 +/- 1.5 but got 21
  FAIL  horizontal bars grow along the inline axis
  assert_approx_equals: lengths are proportional expected 42.6875 +/- 1.5 but got 21.34375
  FAIL  categories are collected from each series in turn
  assert_approx_equals: A is the first category in both series expected 10.671875 +/- 1.5 but got 37.359375
  FAIL  points with missing values, and later points for the same category, are not drawn
  assert_false: missing values expected false got true
  FAIL  when a chart has series, points directly in it are not drawn
  assert_false: loose point expected false got true
  FAIL  a pie draws the first series' positive values, each in the same square
  assert_false: not drawn expected false got true
  FAIL  line markers are centered on each category and value
  assert_array_equals: 0.5em markers expected property 0 to be 8 but got 10.671875 (expected array [8, 8] got [10.671875, 17])
  FAIL  area bands
  assert_approx_equals: stacked: from the series' baseline expected 321 +/- 1.5 but got 338
  FAIL  the first caption is drawn at the top, the first legend at the bottom, and nothing else
  assert_approx_equals: the caption is at the top expected 20 +/- 1.5 but got 60
  FAIL  the chart layout ignores geometry properties on points
  assert_array_equals: a1 expected property 0 to be 21.34375 but got 1005 (expected array [21.34375, 17] got [1005, 11])
  ```
  </details>
- `wpt_internal/chart-element/edge-cases.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [33316:22100:1217/152243.233:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffff462435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffff43cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffff29e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffff29e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::NotReachedLogMessage::~NotReachedLogMessage [0x7fffff2696eb+5b] (o:\base\check.cc:170)
  STDERR: 	base!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7fffff26917b+b] (o:\base\check.cc:459)
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fff924bc9ea+113a]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0f95+105]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0e22+52]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b12a3+c3]
  STDERR: 	blink_core!blink::RuleSet::MatchMediaForAddRules [0x7fff927b395e+3e]
  STDERR: 	blink_core!blink::RuleSet::AddChildRules [0x7fff927b1acb+5ab]
  ```
  </details>
- `wpt_internal/chart-element/ua-styles.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [44332:44756:1217/152245.205:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffff462435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffff43cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffff29e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffff29e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::NotReachedLogMessage::~NotReachedLogMessage [0x7fffff2696eb+5b] (o:\base\check.cc:170)
  STDERR: 	base!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7fffff26917b+b] (o:\base\check.cc:459)
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fff924bc9ea+113a]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0f95+105]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0e22+52]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b12a3+c3]
  STDERR: 	blink_core!blink::RuleSet::MatchMediaForAddRules [0x7fff927b395e+3e]
  STDERR: 	blink_core!blink::RuleSet::AddChildRules [0x7fff927b1acb+5ab]
  ```
  </details>
- `wpt_internal/chart-element/keyboard.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [28352:42956:1217/152247.254:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffff462435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffff43cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffff29e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffff29e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::NotReachedLogMessage::~NotReachedLogMessage [0x7fffff2696eb+5b] (o:\base\check.cc:170)
  STDERR: 	base!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7fffff26917b+b] (o:\base\check.cc:459)
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fff924bc9ea+113a]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0f95+105]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0e22+52]
  ```
  </details>
- `wpt_internal/chart-element/layout.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [43944:12756:1217/152249.225:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffff462435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffff43cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffff29e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffff29e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::NotReachedLogMessage::~NotReachedLogMessage [0x7fffff2696eb+5b] (o:\base\check.cc:170)
  STDERR: 	base!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7fffff26917b+b] (o:\base\check.cc:459)
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fff924bc9ea+113a]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0f95+105]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0e22+52]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b12a3+c3]
  STDERR: 	blink_core!blink::RuleSet::MatchMediaForAddRules [0x7fff927b395e+3e]
  STDERR: 	blink_core!blink::RuleSet::AddChildRules [0x7fff927b1acb+5ab]
  ```
  </details>
- `wpt_internal/chart-element/hit-testing.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [3816:32408:1217/152251.272:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffff462435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffff43cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffff29e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffff29e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::NotReachedLogMessage::~NotReachedLogMessage [0x7fffff2696eb+5b] (o:\base\check.cc:170)
  STDERR: 	base!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7fffff26917b+b] (o:\base\check.cc:459)
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fff924bc9ea+113a]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0f95+105]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0e22+52]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b12a3+c3]
  STDERR: 	blink_core!blink::RuleSet::MatchMediaForAddRules [0x7fff927b395e+3e]
  STDERR: 	blink_core!blink::RuleSet::AddChildRules [0x7fff927b1acb+5ab]
  ```
  </details>
- `wpt_internal/chart-element/interface.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [39996:32376:1217/152253.226:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffff462435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffff43cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffff29e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffff29e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::NotReachedLogMessage::~NotReachedLogMessage [0x7fffff2696eb+5b] (o:\base\check.cc:170)
  STDERR: 	base!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7fffff26917b+b] (o:\base\check.cc:459)
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fff924bc9ea+113a]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0f95+105]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0e22+52]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b12a3+c3]
  STDERR: 	blink_core!blink::RuleSet::MatchMediaForAddRules [0x7fff927b395e+3e]
  STDERR: 	blink_core!blink::RuleSet::AddChildRules [0x7fff927b1acb+5ab]
  ```
  </details>
- `wpt_internal/chart-element/dynamic.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [36360:28064:1217/152255.227:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffff462435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffff43cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffff29e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffff29e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::NotReachedLogMessage::~NotReachedLogMessage [0x7fffff2696eb+5b] (o:\base\check.cc:170)
  STDERR: 	base!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7fffff26917b+b] (o:\base\check.cc:459)
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fff924bc9ea+113a]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0f95+105]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0e22+52]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b12a3+c3]
  STDERR: 	blink_core!blink::RuleSet::MatchMediaForAddRules [0x7fff927b395e+3e]
  STDERR: 	blink_core!blink::RuleSet::AddChildRules [0x7fff927b1acb+5ab]
  ```
  </details>
- `wpt_internal/chart-element/accessibility.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [28508:640:1217/152257.186:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffff462435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffff43cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffff29e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffff29e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::NotReachedLogMessage::~NotReachedLogMessage [0x7fffff2696eb+5b] (o:\base\check.cc:170)
  STDERR: 	base!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7fffff26917b+b] (o:\base\check.cc:459)
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fff924bc9ea+113a]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0f95+105]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0e22+52]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b12a3+c3]
  STDERR: 	blink_core!blink::RuleSet::MatchMediaForAddRules [0x7fff927b395e+3e]
  STDERR: 	blink_core!blink::RuleSet::AddChildRules [0x7fff927b1acb+5ab]
  ```
  </details>

<details><summary>2 passed</summary>

- `chart-element/tests/interface.html` (22/22 subtests)
- `chart-element/tests/ua-styles.html` (7/7 subtests)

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

**Passed**: No new parsing of untrusted input in C++: the type attributes are matched by generated [ReflectOnly] bindings against fixed keywords. The three element classes hold no members and no raw pointers, run no script, add no IPC, and touch nothing cross-origin. Element creation goes through the generated factory, which falls back to HTMLUnknownElement when the feature is off. The style sheet rules are gated by @supports blink-feature(ChartElement).

The patch writer's review against Chromium's security guidelines.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
