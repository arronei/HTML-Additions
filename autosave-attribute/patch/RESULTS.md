# The `autosave` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 39/39 proposal tests; web_tests: 0 tests ran as expected, 5 didn't: New failures: wpt_internal/autosave-attribute/edge-cases.html, wpt_internal/autosave-attribute/clearing.html, wpt_internal/autosave-attribute/exclusions.html, wpt_internal/autosave-attribute/idl.html, wpt_internal/autosave-attribute/restore.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/autosave-attribute`.

Ran 2026-12-17 23:48 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.9 minutes.

9 tests: 4 passed, 5 failed.

### Didn't pass or didn't run

- `wpt_internal/autosave-attribute/edge-cases.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [6552:33568:1217/154734.115:FATAL:third_party\blink\renderer\core\css\css_default_style_sheets.cc:213] DCHECK failed: default_html_style_->UniversalRules().empty(). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffff042435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffff01cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffffee7e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffffee7e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::DCheckLogMessage::~DCheckLogMessage [0x7ffffee4956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffffee48bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::CSSDefaultStyleSheets::VerifyUniversalRuleCount [0x7fff9211f73f+15f]
  STDERR: 	blink_core!blink::CSSDefaultStyleSheets::InitializeDefaultStyles [0x7fff9211d811+591]
  STDERR: 	blink_core!blink::CSSDefaultStyleSheets::CSSDefaultStyleSheets [0x7fff9211d00b+2eb]
  STDERR: 	blink_core!blink::MakeGarbageCollected<blink::CSSDefaultStyleSheets> [0x7fff9211c872+32]
  STDERR: 	blink_core!blink::CSSDefaultStyleSheets::Instance [0x7fff9211c7ea+7a]
  STDERR: 	blink_core!blink::CoreInitializer::Initialize [0x7fff91e38e0d+1cd]
  ```
  </details>
- `wpt_internal/autosave-attribute/clearing.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [45292:34756:1217/154736.261:FATAL:third_party\blink\renderer\core\css\css_default_style_sheets.cc:213] DCHECK failed: default_html_style_->UniversalRules().empty(). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffff042435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffff01cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffffee7e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffffee7e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::DCheckLogMessage::~DCheckLogMessage [0x7ffffee4956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffffee48bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::CSSDefaultStyleSheets::VerifyUniversalRuleCount [0x7fff9211f73f+15f]
  STDERR: 	blink_core!blink::CSSDefaultStyleSheets::InitializeDefaultStyles [0x7fff9211d811+591]
  STDERR: 	blink_core!blink::CSSDefaultStyleSheets::CSSDefaultStyleSheets [0x7fff9211d00b+2eb]
  STDERR: 	blink_core!blink::MakeGarbageCollected<blink::CSSDefaultStyleSheets> [0x7fff9211c872+32]
  STDERR: 	blink_core!blink::CSSDefaultStyleSheets::Instance [0x7fff9211c7ea+7a]
  STDERR: 	blink_core!blink::CoreInitializer::Initialize [0x7fff91e38e0d+1cd]
  ```
  </details>
- `wpt_internal/autosave-attribute/exclusions.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [35116:44520:1217/154738.362:FATAL:third_party\blink\renderer\core\css\css_default_style_sheets.cc:213] DCHECK failed: default_html_style_->UniversalRules().empty(). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffff042435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffff01cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffffee7e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffffee7e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::DCheckLogMessage::~DCheckLogMessage [0x7ffffee4956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffffee48bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::CSSDefaultStyleSheets::VerifyUniversalRuleCount [0x7fff9211f73f+15f]
  STDERR: 	blink_core!blink::CSSDefaultStyleSheets::InitializeDefaultStyles [0x7fff9211d811+591]
  STDERR: 	blink_core!blink::CSSDefaultStyleSheets::CSSDefaultStyleSheets [0x7fff9211d00b+2eb]
  STDERR: 	blink_core!blink::MakeGarbageCollected<blink::CSSDefaultStyleSheets> [0x7fff9211c872+32]
  STDERR: 	blink_core!blink::CSSDefaultStyleSheets::Instance [0x7fff9211c7ea+7a]
  STDERR: 	blink_core!blink::CoreInitializer::Initialize [0x7fff91e38e0d+1cd]
  ```
  </details>
- `wpt_internal/autosave-attribute/idl.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [42632:19492:1217/154740.583:FATAL:third_party\blink\renderer\core\css\css_default_style_sheets.cc:213] DCHECK failed: default_html_style_->UniversalRules().empty(). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffff042435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffff01cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffffee7e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffffee7e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::DCheckLogMessage::~DCheckLogMessage [0x7ffffee4956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffffee48bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::CSSDefaultStyleSheets::VerifyUniversalRuleCount [0x7fff9211f73f+15f]
  STDERR: 	blink_core!blink::CSSDefaultStyleSheets::InitializeDefaultStyles [0x7fff9211d811+591]
  STDERR: 	blink_core!blink::CSSDefaultStyleSheets::CSSDefaultStyleSheets [0x7fff9211d00b+2eb]
  ```
  </details>
- `wpt_internal/autosave-attribute/restore.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [15564:21616:1217/154742.703:FATAL:third_party\blink\renderer\core\css\css_default_style_sheets.cc:213] DCHECK failed: default_html_style_->UniversalRules().empty(). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffff042435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffff01cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffffee7e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffffee7e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::DCheckLogMessage::~DCheckLogMessage [0x7ffffee4956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffffee48bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::CSSDefaultStyleSheets::VerifyUniversalRuleCount [0x7fff9211f73f+15f]
  STDERR: 	blink_core!blink::CSSDefaultStyleSheets::InitializeDefaultStyles [0x7fff9211d811+591]
  STDERR: 	blink_core!blink::CSSDefaultStyleSheets::CSSDefaultStyleSheets [0x7fff9211d00b+2eb]
  STDERR: 	blink_core!blink::MakeGarbageCollected<blink::CSSDefaultStyleSheets> [0x7fff9211c872+32]
  STDERR: 	blink_core!blink::CSSDefaultStyleSheets::Instance [0x7fff9211c7ea+7a]
  STDERR: 	blink_core!blink::CoreInitializer::Initialize [0x7fff91e38e0d+1cd]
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
