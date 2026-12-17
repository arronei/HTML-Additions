# The `autosave` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 39/39 proposal tests; web_tests: 0 tests ran as expected, 5 didn't: New failures: wpt_internal/autosave-attribute/idl.html, wpt_internal/autosave-attribute/clearing.html, wpt_internal/autosave-attribute/edge-cases.html, wpt_internal/autosave-attribute/exclusions.html, wpt_internal/autosave-attribute/restore.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/autosave-attribute`.

Ran 2026-12-17 23:22 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 1 minutes.

9 tests: 4 passed, 5 failed.

### Didn't pass or didn't run

- `wpt_internal/autosave-attribute/idl.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [40732:20588:1217/152138.226:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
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
- `wpt_internal/autosave-attribute/clearing.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [37532:17296:1217/152140.828:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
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
- `wpt_internal/autosave-attribute/edge-cases.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [18192:43676:1217/152142.995:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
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
- `wpt_internal/autosave-attribute/exclusions.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [42664:36604:1217/152145.023:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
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
- `wpt_internal/autosave-attribute/restore.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [3484:7164:1217/152147.063:FATAL:third_party\blink\renderer\core\css\media_query_evaluator.cc:1696] NOTREACHED hit. 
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

<details><summary>4 passed</summary>

- `autosave-attribute/tests/clearing.html` (9/9 subtests)
- `autosave-attribute/tests/exclusions.html` (17/17 subtests)
- `autosave-attribute/tests/idl.html` (3/3 subtests)
- `autosave-attribute/tests/restore.html` (10/10 subtests)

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

**Passed**: No new IPC and nothing cross-origin: drafts are kept in a renderer-local map keyed by the document's serialized origin, and opaque origins have no store, so a page reads only drafts its own origin saved in the same renderer process. No untrusted input is parsed in C++ beyond attribute strings handled with WTF String helpers (no raw buffers or indexing). GC objects are held in Member/HeapVector/HeapHashMap locals, and the save microtask holds the form with WrapWeakPersistent. Script runs only where the spec fires events: the restore, input and change events, dispatched just before DOMContentLoaded and from DidNotifySubtreeInsertionsToDocument, never during style or layout; the restore loop works on copies of the draft entries and the control list. Drafts persist in memory until the renderer exits, which on a shared profile matches the spec's shared-device note.

The patch writer's review against Chromium's security guidelines.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
