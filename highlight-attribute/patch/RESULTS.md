# The `highlight` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 12/27 proposal tests; web_tests: 0 tests ran as expected, 11 didn't: New failures: wpt_internal/highlight-attribute/edge-cases.html, wpt_internal/highlight-attribute/reftests/javascript.html, wpt_internal/highlight-attribute/reftests/unknown-language.html, wpt_internal/highlight-attribute/reftests/typescript.html, wpt_internal/highlight-attribute/reftests/json.html, wpt_internal/highlight-attribute/reftests/dynamic.html, wpt_internal/highlight-attribute/reftests/html.html, wpt_internal/highlight-attribute/reftests/css.html, wpt_internal/highlight-attribute/dom.html, wpt_internal/highlight-attribute/idl.html, wpt_internal/highlight-attribute/token-pseudo-element.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/highlight-attribute`.

Ran 2026-12-17 23:29 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 1.3 minutes.

21 tests: 2 passed, 19 failed.

### Didn't pass or didn't run

- `highlight-attribute/tests/token-pseudo-element.html`: **failed** (2/10 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  ::token() is a valid selector for every token category
  assert_true: comment expected true got false
  FAIL  ::token() with a name that is not a token category is still valid
  assert_true: unknown name expected true got false
  FAIL  ::token() takes an optional language, and an unknown language is still valid
  assert_true: ::token(keyword, js) expected true got false
  FAIL  ::token() with a language matches every name of the language
  assert_equals: js expected "rgb(13, 14, 15)" but got ""
  FAIL  an author rule styles ::token()
  assert_equals: expected "rgb(1, 2, 3)" but got ""
  FAIL  ::token() properties that nothing else sets are inherited from the parent element (highlight inheritance)
  assert_equals: expected "rgb(4, 5, 6)" but got ""
  FAIL  the default theme applies to every element, so its color is not inherited from an ancestor's ::token()
  assert_equals: a descendant selector reaches the code expected "rgb(10, 11, 12)" but got ""
  FAIL  the default theme follows color-scheme
  assert_not_equals: comment got disallowed value ""
  ```
  </details>
- `wpt_internal/highlight-attribute/dom.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [41464:9056:1217/152835.725:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffe8a82435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffe8a5cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffe88be5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffe88be499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::NotReachedLogMessage::~NotReachedLogMessage [0x7fffe88896eb+5b] (o:\base\check.cc:170)
  STDERR: 	base!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7fffe888917b+b] (o:\base\check.cc:459)
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fff924bc9ea+113a]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0f95+105]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0e22+52]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b12a3+c3]
  STDERR: 	blink_core!blink::RuleSet::MatchMediaForAddRules [0x7fff927b395e+3e]
  STDERR: 	blink_core!blink::RuleSet::AddChildRules [0x7fff927b1acb+5ab]
  ```
  </details>
- `wpt_internal/highlight-attribute/reftests/css.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [34268:26280:1217/152847.401:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffe8a82435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffe8a5cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffe88be5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffe88be499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::NotReachedLogMessage::~NotReachedLogMessage [0x7fffe88896eb+5b] (o:\base\check.cc:170)
  STDERR: 	base!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7fffe888917b+b] (o:\base\check.cc:459)
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fff924bc9ea+113a]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0f95+105]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0e22+52]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b12a3+c3]
  STDERR: 	blink_core!blink::RuleSet::MatchMediaForAddRules [0x7fff927b395e+3e]
  STDERR: 	blink_core!blink::RuleSet::AddChildRules [0x7fff927b1acb+5ab]
  ```
  </details>
- `wpt_internal/highlight-attribute/reftests/html.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [1856:16356:1217/152845.090:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffe8a82435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffe8a5cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffe88be5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffe88be499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::NotReachedLogMessage::~NotReachedLogMessage [0x7fffe88896eb+5b] (o:\base\check.cc:170)
  STDERR: 	base!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7fffe888917b+b] (o:\base\check.cc:459)
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fff924bc9ea+113a]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0f95+105]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0e22+52]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b12a3+c3]
  STDERR: 	blink_core!blink::RuleSet::MatchMediaForAddRules [0x7fff927b395e+3e]
  STDERR: 	blink_core!blink::RuleSet::AddChildRules [0x7fff927b1acb+5ab]
  ```
  </details>
- `wpt_internal/highlight-attribute/reftests/dynamic.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [38448:22612:1217/152842.917:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffe8a82435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffe8a5cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffe88be5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffe88be499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::NotReachedLogMessage::~NotReachedLogMessage [0x7fffe88896eb+5b] (o:\base\check.cc:170)
  STDERR: 	base!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7fffe888917b+b] (o:\base\check.cc:459)
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fff924bc9ea+113a]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0f95+105]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0e22+52]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b12a3+c3]
  STDERR: 	blink_core!blink::RuleSet::MatchMediaForAddRules [0x7fff927b395e+3e]
  STDERR: 	blink_core!blink::RuleSet::AddChildRules [0x7fff927b1acb+5ab]
  ```
  </details>
- `wpt_internal/highlight-attribute/reftests/json.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [35468:43896:1217/152840.567:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffe8a82435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffe8a5cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffe88be5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffe88be499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::NotReachedLogMessage::~NotReachedLogMessage [0x7fffe88896eb+5b] (o:\base\check.cc:170)
  STDERR: 	base!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7fffe888917b+b] (o:\base\check.cc:459)
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fff924bc9ea+113a]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0f95+105]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0e22+52]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b12a3+c3]
  STDERR: 	blink_core!blink::RuleSet::MatchMediaForAddRules [0x7fff927b395e+3e]
  STDERR: 	blink_core!blink::RuleSet::AddChildRules [0x7fff927b1acb+5ab]
  ```
  </details>
- `wpt_internal/highlight-attribute/reftests/typescript.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [35360:43364:1217/152838.155:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffe8a82435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffe8a5cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffe88be5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffe88be499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::NotReachedLogMessage::~NotReachedLogMessage [0x7fffe88896eb+5b] (o:\base\check.cc:170)
  STDERR: 	base!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7fffe888917b+b] (o:\base\check.cc:459)
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fff924bc9ea+113a]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0f95+105]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0e22+52]
  ```
  </details>
- `wpt_internal/highlight-attribute/reftests/unknown-language.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [16164:28508:1217/152835.809:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffe8a82435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffe8a5cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffe88be5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffe88be499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::NotReachedLogMessage::~NotReachedLogMessage [0x7fffe88896eb+5b] (o:\base\check.cc:170)
  STDERR: 	base!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7fffe888917b+b] (o:\base\check.cc:459)
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fff924bc9ea+113a]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0f95+105]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0e22+52]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b12a3+c3]
  STDERR: 	blink_core!blink::RuleSet::MatchMediaForAddRules [0x7fff927b395e+3e]
  STDERR: 	blink_core!blink::RuleSet::AddChildRules [0x7fff927b1acb+5ab]
  ```
  </details>
- `wpt_internal/highlight-attribute/idl.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [14020:27952:1217/152838.052:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffe8a82435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffe8a5cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffe88be5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffe88be499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::NotReachedLogMessage::~NotReachedLogMessage [0x7fffe88896eb+5b] (o:\base\check.cc:170)
  STDERR: 	base!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7fffe888917b+b] (o:\base\check.cc:459)
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fff924bc9ea+113a]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0f95+105]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0e22+52]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b12a3+c3]
  STDERR: 	blink_core!blink::RuleSet::MatchMediaForAddRules [0x7fff927b395e+3e]
  STDERR: 	blink_core!blink::RuleSet::AddChildRules [0x7fff927b1acb+5ab]
  ```
  </details>
- `wpt_internal/highlight-attribute/reftests/javascript.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [38120:18452:1217/152833.379:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffe8a82435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffe8a5cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffe88be5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffe88be499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::NotReachedLogMessage::~NotReachedLogMessage [0x7fffe88896eb+5b] (o:\base\check.cc:170)
  STDERR: 	base!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7fffe888917b+b] (o:\base\check.cc:459)
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fff924bc9ea+113a]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0f95+105]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0e22+52]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b12a3+c3]
  STDERR: 	blink_core!blink::RuleSet::MatchMediaForAddRules [0x7fff927b395e+3e]
  STDERR: 	blink_core!blink::RuleSet::AddChildRules [0x7fff927b1acb+5ab]
  ```
  </details>
- `highlight-attribute/tests/reftests/unknown-language.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  looks like unknown-language-ref.html
  The screenshots differ in 176 places.
  ```
  </details>
- `highlight-attribute/tests/reftests/typescript.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  looks like typescript-ref.html
  The screenshots differ in 1176 places.
  ```
  </details>
- `highlight-attribute/tests/reftests/json.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  looks like json-ref.html
  The screenshots differ in 730 places.
  ```
  </details>
- `highlight-attribute/tests/reftests/javascript.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  looks like javascript-ref.html
  The screenshots differ in 1950 places.
  ```
  </details>
- `highlight-attribute/tests/reftests/html.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  looks like html-ref.html
  The screenshots differ in 2641 places.
  ```
  </details>
- `highlight-attribute/tests/reftests/dynamic.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  looks like dynamic-ref.html
  The screenshots differ in 381 places.
  ```
  </details>
- `highlight-attribute/tests/reftests/css.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  looks like css-ref.html
  The screenshots differ in 2470 places.
  ```
  </details>
- `wpt_internal/highlight-attribute/edge-cases.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [11680:13924:1217/152833.334:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffe8a82435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffe8a5cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffe88be5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffe88be499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::NotReachedLogMessage::~NotReachedLogMessage [0x7fffe88896eb+5b] (o:\base\check.cc:170)
  STDERR: 	base!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7fffe888917b+b] (o:\base\check.cc:459)
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fff924bc9ea+113a]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0f95+105]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0e22+52]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b12a3+c3]
  STDERR: 	blink_core!blink::RuleSet::MatchMediaForAddRules [0x7fff927b395e+3e]
  STDERR: 	blink_core!blink::RuleSet::AddChildRules [0x7fff927b1acb+5ab]
  ```
  </details>
- `wpt_internal/highlight-attribute/token-pseudo-element.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [22896:44456:1217/152840.537:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffe8a82435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffe8a5cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffe88be5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffe88be499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::NotReachedLogMessage::~NotReachedLogMessage [0x7fffe88896eb+5b] (o:\base\check.cc:170)
  STDERR: 	base!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7fffe888917b+b] (o:\base\check.cc:459)
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fff924bc9ea+113a]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0f95+105]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b0e22+52]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fff924b12a3+c3]
  STDERR: 	blink_core!blink::RuleSet::MatchMediaForAddRules [0x7fff927b395e+3e]
  STDERR: 	blink_core!blink::RuleSet::AddChildRules [0x7fff927b1acb+5ab]
  ```
  </details>

<details><summary>2 passed</summary>

- `highlight-attribute/tests/dom.html` (4/4 subtests)
- `highlight-attribute/tests/idl.html` (6/6 subtests)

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

**Passed**: Only a reflected DOMString attribute (generated bindings, no C++ parsing) and a getter that returns a constant list of strings. No untrusted input parsed in C++, no new pointers or GC members, no IPC, no script during style or layout, nothing cross-origin; the frozen array is cached per CSS namespace object, so per window.

The patch writer's review against Chromium's security guidelines.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
