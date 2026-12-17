# The `<collector>` element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 30/52 proposal tests; web_tests: 0 tests ran as expected, 8 didn't: New failures: wpt_internal/collector-element/interface.html, wpt_internal/collector-element/form-submission.html, wpt_internal/collector-element/labels.html, wpt_internal/collector-element/pseudo-classes.html, wpt_internal/collector-element/validation.html, wpt_internal/collector-element/edge-cases.html, wpt_internal/collector-element/value.html, wpt_internal/collector-element/disabled.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/collector-element`.

Ran 2026-12-17 23:25 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 1.2 minutes.

15 tests: 2 passed, 13 failed.

### Didn't pass or didn't run

- `collector-element/tests/form-submission.html`: **failed** (3/5 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  the collector submits its value in tree order, and its collected controls submit nothing
  assert_array_equals: lengths differ, expected array ["before=b", "phone=(206) 5550123", "save=yes", "after=a"] length 4, got ["before=b", "phone=206yes5550123", "after=a"] length 3
  FAIL  empty, partial, disabled, unnamed, and datalist collectors
  assert_array_equals: expected property 1 to be "partial=(206) " but got "partial=206" (expected array ["blank=", "partial=(206) "] got ["blank=", "partial=206"])
  ```
  </details>
- `collector-element/tests/interface.html`: **failed** (6/7 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  name, formatter, disabled, and required reflect their content attributes
  assert_equals: formatter missing expected (string) "" but got (undefined) undefined
  ```
  </details>
- `collector-element/tests/pseudo-classes.html`: **failed** (1/3 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  :user-invalid matches once the user has changed a piece and left the collector
  assert_true: after leaving the collector expected true got false
  FAIL  :user-invalid matches once a submission has been attempted
  assert_true: after expected true got false
  ```
  </details>
- `collector-element/tests/validation.html`: **failed** (9/12 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  a collector with no enabled collected controls has nothing to fill in, so it is barred from constraint validation
  assert_false: unmatched: barred expected false got true
  FAIL  only enabled collected controls roll up
  assert_true: uncollected controls don't count expected true got false
  FAIL  a control in a collector that isn't collected is validated on its own
  assert_array_equals: lengths differ, expected array ["other"] length 1, got [] length 0
  ```
  </details>
- `collector-element/tests/value.html`: **failed** (6/20 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  formatter="({areaCode})" gives "(206)"
  assert_equals: expected "(206)" but got "206"
  FAIL  formatter="{{{areaCode}}}" gives "{206}"
  assert_equals: expected "{206}" but got "206"
  FAIL  formatter="{{areaCode}}-{areaCode}" gives "{areaCode}-206"
  assert_equals: expected "{areaCode}-206" but got "206"
  FAIL  formatter="{areaCode}{areaCode}" gives "206206"
  assert_equals: expected "206206" but got "206"
  FAIL  formatter="{ {areaCode} }{missing}" gives "{ 206 }"
  assert_equals: expected "{ 206 }" but got "206"
  FAIL  formatter="{}-{areaCode}-{areaCode" gives "{}-206-{areaCode"
  assert_equals: expected "{}-206-{areaCode" but got "206"
  FAIL  formatter="}{areaCode}{" gives "}206{"
  assert_equals: expected "}206{" but got "206"
  FAIL  formatter="{{areaCode}{areaCode}" gives "{areaCode}206"
  assert_equals: expected "{areaCode}206" but got "206"
  FAIL  a formatter that names no control collects nothing, so the collector is empty
  assert_equals: expected "" but got "1"
  FAIL  the value follows the controls, and is the empty string when every control is empty
  assert_equals: 206|| expected "(206) -" but got "206"
  FAIL  with a formatter, only the first collectable control with each placeholder's name is collected
  assert_equals: expected "1||" but got "1duplicateunnamednot in the formatter"
  FAIL  a select contributes the value of its first selected option that is not disabled
  assert_equals: expected "07/" but got "07"
  FAIL  a disabled control contributes the empty string
  assert_equals: a disabled control expected "+ 555" but got "555"
  FAIL  the value is computed from the current controls and formatter
  assert_equals: control added expected "1-2" but got "12"
  ```
  </details>
- `wpt_internal/collector-element/interface.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [42468:35168:1217/152406.849:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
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
- `wpt_internal/collector-element/form-submission.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [27744:31728:1217/152408.822:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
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
- `wpt_internal/collector-element/labels.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [10444:28336:1217/152410.867:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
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
- `wpt_internal/collector-element/pseudo-classes.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [46068:34880:1217/152412.896:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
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
- `wpt_internal/collector-element/validation.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [42968:20180:1217/152414.935:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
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
- `wpt_internal/collector-element/edge-cases.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [39432:20992:1217/152416.926:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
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
- `wpt_internal/collector-element/value.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [44812:44304:1217/152418.970:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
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
- `wpt_internal/collector-element/disabled.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [25048:20568:1217/152420.968:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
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

- `collector-element/tests/disabled.html` (2/2 subtests)
- `collector-element/tests/labels.html` (3/3 subtests)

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

**Passed**: The pattern attribute is parsed with bounds-checked indexes into a WTF String (no raw buffers), and placeholders only select controls by exact name; nothing is evaluated or fetched. Collected controls are only looked up in the collector's own tree and form, never across shadow roots or documents. The collector holds no new pointers (lists are recomputed on the stack as HeapVectors), so no dangling references. The new invalidation hooks run during DOM insertion/removal but only update cached will-validate/validity state and pseudo-class invalidation, as fieldsets already do; focus (with a layout update) only moves from reportValidity, interactive validation and label activation, where focusing is already allowed. No IPC and no cross-origin access.

The patch writer's review against Chromium's security guidelines.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
