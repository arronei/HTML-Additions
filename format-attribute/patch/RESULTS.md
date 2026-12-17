# The `format` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 46/50 proposal tests; web_tests: 0 tests ran as expected, 8 didn't: New failures: wpt_internal/format-attribute/idl.html, wpt_internal/format-attribute/dates.html, wpt_internal/format-attribute/durations.html, wpt_internal/format-attribute/numbers.html, wpt_internal/format-attribute/relative.html, wpt_internal/format-attribute/rendering.html, wpt_internal/format-attribute/edge-cases.html, wpt_internal/format-attribute/locale.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/format-attribute`.

Ran 2026-12-17 23:28 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 1.3 minutes.

15 tests: 6 passed, 9 failed.

### Didn't pass or didn't run

- `format-attribute/tests/dates.html`: **failed** (4/8 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  time shows seconds only when the value has them
  assert_equals: hours and minutes expected "5:30 PM" but got "5:30ΓÇ»PM"
  FAIL  A local date and time is shown as written
  assert_equals: datetime expected "Dec 14, 2026, 5:30 PM" but got "Dec 14, 2026, 5:30ΓÇ»PM"
  FAIL  A global date and time is shown in the reader's time zone
  assert_equals: Z expected "December 14, 2026 at 9:00 AM" but got "December 14, 2026 at 9:00ΓÇ»AM"
  FAIL  A time zone option
  assert_equals: named zone expected "December 14, 2026 at 12:00 PM EST" but got "December 14, 2026 at 12:00ΓÇ»PM EST"
  ```
  </details>
- `wpt_internal/format-attribute/idl.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [29844:44180:1217/152705.678:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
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
- `wpt_internal/format-attribute/dates.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [31704:43660:1217/152707.735:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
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
- `wpt_internal/format-attribute/durations.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [22924:45016:1217/152709.776:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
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
- `wpt_internal/format-attribute/numbers.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [42664:16084:1217/152711.891:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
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
- `wpt_internal/format-attribute/relative.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [34480:16908:1217/152714.006:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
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
- `wpt_internal/format-attribute/rendering.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [29528:18248:1217/152716.091:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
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
- `wpt_internal/format-attribute/edge-cases.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [2992:13376:1217/152718.196:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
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
- `wpt_internal/format-attribute/locale.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [15332:42304:1217/152720.238:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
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

<details><summary>6 passed</summary>

- `format-attribute/tests/durations.html` (4/4 subtests)
- `format-attribute/tests/idl.html` (8/8 subtests)
- `format-attribute/tests/locale.html` (5/5 subtests)
- `format-attribute/tests/numbers.html` (12/12 subtests)
- `format-attribute/tests/relative.html` (6/6 subtests)
- `format-attribute/tests/rendering.html` (7/7 subtests)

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

**Passed**: No new IPC, no script during style or layout, nothing cross-origin. The format attribute and datetime/value strings are parsed in C++ over std::string_view with explicit bounds checks (no raw pointer arithmetic); digit runs are capped so int64 arithmetic can't overflow, exponents are limited to +/-1000 and fraction digits clamped to 0-100 so a short attribute can't request a huge formatted string, and dates outside the ECMAScript range are rejected before ICU sees them. ICU objects are owned by std::unique_ptr; the renderer object is Oilpan-managed (Member/WeakPersistent), its timer is a HeapTaskRunnerTimer, and the shadow tree is only changed from attribute/children/insertion callbacks or a posted task, never during style recalc. The formatted value exposes only navigator.languages, the default time zone and the current time, which script can already read.

The patch writer's review against Chromium's security guidelines.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
