# The `<chart>` element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Pending

Couldn't run: no test results

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

### Memory safety: Not passed

301 tests ran as expected, 23 didn't: New failures: wpt_internal/chart-element/point-text.html, wpt_internal/chart-element/reftests/legend-pie.html, wpt_internal/chart-element/reftests/legend-swatches.html, wpt_internal/chart-element/reftests/legend-order.html, wpt_internal/chart-element/reftests/ignored-attributes.html, wpt_internal/chart-element/reftests/dynamic.html, wpt_internal/chart-element/reftests/labels-color.html, wpt_internal/chart-element/reftests/hidden.html, wpt_internal/chart-element/reftests/ignored-content.html, wpt_internal/chart-element/reftests/fallback-styles.html, wpt_internal/chart-element/reftests/legend-pie-swatches.html, wpt_internal/chart-element/reftests/legend-names.html, wpt_internal/chart-element/layout.html, wpt_internal/chart-element/hit-testing.html, wpt_internal/chart-element/accessibility.html, wpt_internal/chart-element/chart-areas.html, wpt_internal/chart-element/legend.html, wpt_internal/chart-element/marks.html, wpt_internal/chart-element/ua-styles.html, wpt_internal/chart-element/keyboard.html, wpt_internal/chart-element/hidden.html, wpt_internal/chart-element/edge-cases.html, wpt_internal/chart-element/dynamic.html

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

328 tests: 294 passed, 4 skipped, 7 expected failures, 23 failed.

#### Didn't pass or didn't run

- `wpt_internal/chart-element/hit-testing.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [25316:13212:1224/224719.088:FATAL:third_party\blink\renderer\core\layout\fragment_builder.cc:162] DCHECK failed: is_new_fc_ == node_.CreatesNewFormattingContext() (1 vs. 0). Forgot to call builder.SetIsNewFormattingContext
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::FragmentBuilder::GetBoxType [0x7ff680747be9+559]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff6805784cf+73f]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::LayoutInlineChild [0x7ff68057cd76+186]</pre>

  </details>
- `wpt_internal/chart-element/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] chart styles apply only inside a chart
    assert_not_equals: series outside a chart only gets currentColor got disallowed value &quot;rgb(42, 120, 214)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/chart-element/hidden.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [55680:44220:1224/224816.595:FATAL:third_party\blink\renderer\core\layout\fragment_builder.cc:162] DCHECK failed: is_new_fc_ == node_.CreatesNewFormattingContext() (1 vs. 0). Forgot to call builder.SetIsNewFormattingContext
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::FragmentBuilder::GetBoxType [0x7ff680747be9+559]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff6805784cf+73f]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff680576b98+f8]</pre>

  </details>
- `wpt_internal/chart-element/keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the keys do nothing while a modifier key is held
    promise_test: Unhandled rejection with value: object &quot;TypeError: Invalid web code.&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/chart-element/ua-styles.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [30280:8380:1224/224758.014:FATAL:third_party\blink\renderer\core\layout\fragment_builder.cc:162] DCHECK failed: is_new_fc_ == node_.CreatesNewFormattingContext() (1 vs. 0). Forgot to call builder.SetIsNewFormattingContext
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::FragmentBuilder::GetBoxType [0x7ff680747be9+559]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff6805784cf+73f]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::LayoutInlineChild [0x7ff68057cd76+186]</pre>

  </details>
- `wpt_internal/chart-element/marks.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [34776:21860:1224/224750.568:FATAL:third_party\blink\renderer\core\layout\fragment_builder.cc:162] DCHECK failed: is_new_fc_ == node_.CreatesNewFormattingContext() (1 vs. 0). Forgot to call builder.SetIsNewFormattingContext
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::FragmentBuilder::GetBoxType [0x7ff680747be9+559]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff6805784cf+73f]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::LayoutInlineChild [0x7ff68057cd76+186]</pre>

  </details>
- `wpt_internal/chart-element/legend.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [54304:38372:1224/224742.840:FATAL:third_party\blink\renderer\core\layout\fragment_builder.cc:162] DCHECK failed: is_new_fc_ == node_.CreatesNewFormattingContext() (1 vs. 0). Forgot to call builder.SetIsNewFormattingContext
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::FragmentBuilder::GetBoxType [0x7ff680747be9+559]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff6805784cf+73f]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff680576b98+f8]</pre>

  </details>
- `wpt_internal/chart-element/chart-areas.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [55320:56004:1224/224735.765:FATAL:third_party\blink\renderer\core\layout\fragment_builder.cc:162] DCHECK failed: is_new_fc_ == node_.CreatesNewFormattingContext() (1 vs. 0). Forgot to call builder.SetIsNewFormattingContext
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::FragmentBuilder::GetBoxType [0x7ff680747be9+559]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff6805784cf+73f]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::LayoutInlineChild [0x7ff68057cd76+186]</pre>

  </details>
- `wpt_internal/chart-element/accessibility.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [22848:17416:1224/224726.298:FATAL:third_party\blink\renderer\core\layout\fragment_builder.cc:162] DCHECK failed: is_new_fc_ == node_.CreatesNewFormattingContext() (1 vs. 0). Forgot to call builder.SetIsNewFormattingContext
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::FragmentBuilder::GetBoxType [0x7ff680747be9+559]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff6805784cf+73f]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::LayoutInlineChild [0x7ff68057cd76+186]</pre>

  </details>
- `wpt_internal/chart-element/layout.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [48788:39656:1224/224708.325:FATAL:third_party\blink\renderer\core\layout\fragment_builder.cc:162] DCHECK failed: is_new_fc_ == node_.CreatesNewFormattingContext() (1 vs. 0). Forgot to call builder.SetIsNewFormattingContext
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::FragmentBuilder::GetBoxType [0x7ff680747be9+559]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff6805784cf+73f]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::LayoutInlineChild [0x7ff68057cd76+186]</pre>

  </details>
- `wpt_internal/chart-element/reftests/legend-names.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [27268:52428:1224/224823.919:FATAL:third_party\blink\renderer\core\layout\fragment_builder.cc:162] DCHECK failed: is_new_fc_ == node_.CreatesNewFormattingContext() (1 vs. 0). Forgot to call builder.SetIsNewFormattingContext
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::FragmentBuilder::GetBoxType [0x7ff680747be9+559]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff6805784cf+73f]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff680576b98+f8]</pre>

  </details>
- `wpt_internal/chart-element/dynamic.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [53120:51320:1224/224824.985:FATAL:third_party\blink\renderer\core\layout\fragment_builder.cc:162] DCHECK failed: is_new_fc_ == node_.CreatesNewFormattingContext() (1 vs. 0). Forgot to call builder.SetIsNewFormattingContext
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::FragmentBuilder::GetBoxType [0x7ff680747be9+559]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff6805784cf+73f]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::LayoutInlineChild [0x7ff68057cd76+186]</pre>

  </details>
- `wpt_internal/chart-element/reftests/legend-pie-swatches.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [56236:13104:1224/224817.908:FATAL:third_party\blink\renderer\core\layout\fragment_builder.cc:162] DCHECK failed: is_new_fc_ == node_.CreatesNewFormattingContext() (1 vs. 0). Forgot to call builder.SetIsNewFormattingContext
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::FragmentBuilder::GetBoxType [0x7ff680747be9+559]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff6805784cf+73f]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff680576b98+f8]</pre>

  </details>
- `wpt_internal/chart-element/reftests/ignored-content.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [20168:15500:1224/224805.595:FATAL:third_party\blink\renderer\core\layout\fragment_builder.cc:162] DCHECK failed: is_new_fc_ == node_.CreatesNewFormattingContext() (1 vs. 0). Forgot to call builder.SetIsNewFormattingContext
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::FragmentBuilder::GetBoxType [0x7ff680747be9+559]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff6805784cf+73f]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::LayoutInlineChild [0x7ff68057cd76+186]</pre>

  </details>
- `wpt_internal/chart-element/reftests/hidden.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [51292:51684:1224/224758.807:FATAL:third_party\blink\renderer\core\layout\fragment_builder.cc:162] DCHECK failed: is_new_fc_ == node_.CreatesNewFormattingContext() (1 vs. 0). Forgot to call builder.SetIsNewFormattingContext
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::FragmentBuilder::GetBoxType [0x7ff680747be9+559]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff6805784cf+73f]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff680576b98+f8]</pre>

  </details>
- `wpt_internal/chart-element/reftests/labels-color.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC4021056B0 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/chart-element/reftests/dynamic.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [34440:4852:1224/224747.387:FATAL:third_party\blink\renderer\core\layout\fragment_builder.cc:162] DCHECK failed: is_new_fc_ == node_.CreatesNewFormattingContext() (1 vs. 0). Forgot to call builder.SetIsNewFormattingContext
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::FragmentBuilder::GetBoxType [0x7ff680747be9+559]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff6805784cf+73f]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::LayoutInlineChild [0x7ff68057cd76+186]</pre>

  </details>
- `wpt_internal/chart-element/reftests/ignored-attributes.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [5468:56288:1224/224737.992:FATAL:third_party\blink\renderer\core\layout\fragment_builder.cc:162] DCHECK failed: is_new_fc_ == node_.CreatesNewFormattingContext() (1 vs. 0). Forgot to call builder.SetIsNewFormattingContext
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::FragmentBuilder::GetBoxType [0x7ff680747be9+559]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff6805784cf+73f]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::LayoutInlineChild [0x7ff68057cd76+186]</pre>

  </details>
- `wpt_internal/chart-element/reftests/legend-order.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [51740:30248:1224/224725.157:FATAL:third_party\blink\renderer\core\layout\fragment_builder.cc:162] DCHECK failed: is_new_fc_ == node_.CreatesNewFormattingContext() (1 vs. 0). Forgot to call builder.SetIsNewFormattingContext
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::FragmentBuilder::GetBoxType [0x7ff680747be9+559]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff6805784cf+73f]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff680576b98+f8]</pre>

  </details>
- `wpt_internal/chart-element/reftests/legend-swatches.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [21312:30596:1224/224718.232:FATAL:third_party\blink\renderer\core\layout\fragment_builder.cc:162] DCHECK failed: is_new_fc_ == node_.CreatesNewFormattingContext() (1 vs. 0). Forgot to call builder.SetIsNewFormattingContext
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::FragmentBuilder::GetBoxType [0x7ff680747be9+559]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff6805784cf+73f]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff680576b98+f8]
  STDERR: 	content_shell!blink::LayoutObject::IsMulticolContainer [0x7ff6789e55d4+774]
  STDERR: 	content_shell!blink::BlockNode::Layout [0x7ff6789b6be0+2b70]
  STDERR: 	content_shell!blink::ChartLayoutAlgorithm::LayoutChild [0x7ff680512145+3e5]</pre>

  </details>
- `wpt_internal/chart-element/reftests/legend-pie.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [55944:7988:1224/224706.814:FATAL:third_party\blink\renderer\core\layout\fragment_builder.cc:162] DCHECK failed: is_new_fc_ == node_.CreatesNewFormattingContext() (1 vs. 0). Forgot to call builder.SetIsNewFormattingContext
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::FragmentBuilder::GetBoxType [0x7ff680747be9+559]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff6805784cf+73f]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff680576b98+f8]</pre>

  </details>
- `wpt_internal/chart-element/point-text.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] tall contents don&#39;t cover a line marker or the position of an area point
    assert_approx_equals: precondition: the contents are tall expected 60 +/- 1.5 but got 8
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/chart-element/reftests/fallback-styles.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [6528:44372:1224/224812.022:FATAL:third_party\blink\renderer\core\layout\fragment_builder.cc:162] DCHECK failed: is_new_fc_ == node_.CreatesNewFormattingContext() (1 vs. 0). Forgot to call builder.SetIsNewFormattingContext
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::FragmentBuilder::GetBoxType [0x7ff680747be9+559]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::Layout [0x7ff6805784cf+73f]
  STDERR: 	content_shell!blink::BlockLayoutAlgorithm::LayoutInlineChild [0x7ff68057cd76+186]</pre>

  </details>
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-block-margins-2.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02104CE8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-display-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC021106A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-resize.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02110028 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-painting-order.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC021035D8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-block-margins.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02113DB0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-tall.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02107360 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/dom/elements/global-attributes/dir-auto-form-associated.window.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: FAIL CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [17108:22404:1224/224800.144:FATAL:third_party\blink\renderer\core\dom\text_diff_range.cc:18] DCHECK failed: StringView(old_text, 0, offset) == StringView(new_text, 0, offset) (&quot;&quot; vs. &lt;null&gt;). &quot;\u05D0&quot; =&gt; &lt;null&gt;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::TextDiffRange::CheckValid [0x7ff681565240+6e0]
  STDERR: 	content_shell!blink::CharacterData::SetDataAndUpdate [0x7ff67a4d37a0+270]
  STDERR: 	content_shell!blink::CharacterData::setData [0x7ff67a4d343a+1fa]
  STDERR: 	content_shell!blink::BaseButtonInputType::ValueAttributeChanged [0x7ff681b34095+145]
  STDERR: 	content_shell!blink::HTMLInputElement::ParseAttribute [0x7ff673b71eb3+1d83]
  STDERR: 	content_shell!blink::Element::AttributeChanged [0x7ff673c3fb9b+18b]</pre>

  </details>
- `external/wpt/html/dom/elements/global-attributes/title-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/chart-element/manual/drawing-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/chart-element/manual/tooltip-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/chart-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>294 passed</summary>

- `wpt_internal/chart-element/reftests/implied-series.html`
- `wpt_internal/chart-element/reftests/painting-line-joins.html`
- `wpt_internal/chart-element/reftests/value-labels.html`
- `wpt_internal/chart-element/reftests/painting-marks.html`
- `wpt_internal/chart-element/reftests/category-labels.html`
- `wpt_internal/chart-element/reftests/painting-areas.html`
- `wpt_internal/chart-element/reftests/painting-gridlines.html`
- `wpt_internal/chart-element/reftests/painting-lines.html`
- `wpt_internal/chart-element/pointer.html`
- `wpt_internal/chart-element/data-model.html`
- `wpt_internal/chart-element/interface.html`
- `external/wpt/html/dom/elements/global-attributes/lang-xyzzy.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-08.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-42.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-get-invalid-names.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-008.html`
- `external/wpt/html/dom/elements/global-attributes/lang-xmllang-01.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-007.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-set.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-008.html`
- `external/wpt/html/dom/elements/global-attributes/mapped-attribute-adopt-001.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-not-changed-text-input-typing.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-06.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-36.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-09.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-textarea-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-004.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-29.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-20.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-prototype.html`
- `external/wpt/html/dom/elements/global-attributes/dir-assorted.window.html`
- `external/wpt/html/dom/elements/global-attributes/translate-non-html-translation-mode.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-delete.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-19.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-007.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-03.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-41.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-style-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-22.html`
- `external/wpt/html/dom/elements/global-attributes/dir-bdi-script.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-009.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-12.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-changes.window.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-binding.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-28.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-006.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/document-dir.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-04.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-14.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-27.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-11.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-002.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-15.html`
- `external/wpt/html/dom/elements/global-attributes/translate-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-010.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-isolate.html`
- `external/wpt/html/dom/elements/global-attributes/cdata-dir_auto.html`
- `external/wpt/html/dom/elements/global-attributes/dir-slots-directionality.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-10.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-011.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-003.html`
- `external/wpt/html/dom/elements/global-attributes/translate-inherit-no-parent-element.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-get.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-16.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-div-append-child.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-05.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-001.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-13.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/data_unicode_attr.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/custom-attrs.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-bdi-R.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-enumeration.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-25.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-07.html`
- `external/wpt/html/dom/elements/global-attributes/dataset.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-script-R.html`
- `external/wpt/html/dom/elements/global-attributes/id-attribute.html`
- `external/wpt/html/dom/elements/global-attributes/style-01.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-011.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-40.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-26.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-30.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-39.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-textContent.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-34.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-23.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-38.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-bdi-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-dataChange.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-18.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-009.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-010.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-31.html`
- `external/wpt/html/dom/elements/global-attributes/id-name.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir_auto-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-012.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-17.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-35.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-005.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-textarea-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-21.html`
- `external/wpt/html/dom/elements/global-attributes/id-name-specialcase.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-style-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-01.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-33.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-02.html`
- `external/wpt/html/dom/elements/global-attributes/classlist-nonstring.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-32.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir_auto-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-replace.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute-document-element-replacement.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute-shadow.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-script-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-24.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-37.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-N-between-Rs.html`
- `external/wpt/html/dom/elements/elements-in-the-dom/click-in-progress-flag.html`
- `external/wpt/html/dom/elements/elements-in-the-dom/historical.html`
- `external/wpt/html/dom/elements/name-content-attribute-and-property.html`
- `external/wpt/html/dom/elements/images/bypass-cache-revalidation.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-optgroup-document-child-crash.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-setter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/getter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/outertext-setter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/multiple-text-nodes.window.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-zero-size-svg.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/dynamic-getter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-whitespace-pre-line.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-domnoderemoved-crash.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-svg-never-rendered.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/getter-first-letter-marker-multicol.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-004c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-005c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-009a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-007a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-001a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-006b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-003a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-006c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-005b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-007c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-001b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-002a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-008a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-002c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-003c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-002b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-006a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-009c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-008c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-005a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-004a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-009b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-008b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-003b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-001c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-007b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-004b.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-display-ruby.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-inline-position-with-fieldset-padding.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/crashtests/fieldset-middleclick.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-content-box-rule-overlap.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-transform-translatez.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/second-legend-becomes-rendered-legend-crash.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-multicol-only-column-count.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-baseline.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-list-item-numbering.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/grid-template-propagation.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-abspos-in-scrollable-legend-and-fieldset-crash.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-list-item.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-border-gap-position-relative.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/absolute-fixed-in-legend.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-containing-block.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-align.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-display.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-block-formatting-context.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-list-item.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-float-abspos.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-border-gap-negative-margin.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-percentage-padding.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-margin-inline.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-painting-order.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/sticky-content-crash.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-hover.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/sticky-content.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-overflow-cssomview.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-display-none.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-float.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-sticky-crash.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-multicol-column-height.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-content-before-legend.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-default-style.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-percentage-block-size.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-block-size.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/empty-scrollable.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/insert-legend-in-multicol-fieldset-crash.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-content-box-column-rule.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-dynamic-baseline.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-dynamic-oof-container-crash.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-sans-fieldset-display-ruby.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-content-box-rule-visibility-items.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-with-overhanging-legend-on-a-line.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-position-relative.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-flexbox.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-overflow.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-block-formatting-context.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-sans-fieldset-display.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-calculating-min-max-content.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-content-box-rule-inset.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-content-box-gap.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-vertical.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-generated-content.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-max-block-size.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-position-relative-2.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-align-text-align.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-dynamic-pseudo.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-display.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-in-slot.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-block-position-centering.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-border-radius-hittest.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-auto-margins.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-multicol.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/multicol-legend-becomes-floated-crash.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-display-none-rendering.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-display-ruby.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-content-box-rule.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-grid-flex-multicol.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/flex-legend-float-abspos.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-content-percentage-size.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-crash.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-grid.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-border-radius-with-alpha.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-align-justify-self.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/min-inline-size.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-overflow-hidden.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-content-rtl.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-multicol-only-column-width.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-abspos-containing-block.tentative.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-content-box-rule-break.html`
- `external/wpt/custom-elements/htmlconstructor/newtarget-customized-builtins.html`
- `external/wpt/custom-elements/htmlconstructor/newtarget.html`

</details>

### Regressions: Passed

All 290 tests ran as expected.

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

291 tests: 283 passed, 1 skipped, 7 expected failures.

#### Didn't pass or didn't run

- `external/wpt/html/dom/elements/global-attributes/dir-auto-form-associated.window.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [13352:2440:1224/222550.425:FATAL:third_party\blink\renderer\core\dom\text_diff_range.cc:18] DCHECK failed: StringView(old_text, 0, offset) == StringView(new_text, 0, offset) (&quot;&quot; vs. &lt;null&gt;). &quot;\u05D0&quot; =&gt; &lt;null&gt;
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff82f4e6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff82f4c0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff82f31eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff82f31ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff82f2e956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff82f2e8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::TextDiffRange::CheckValid [0x7fffca71656f+19f]
  STDERR: 	blink_core!blink::CharacterData::SetDataAndUpdate [0x7fffca4fbfa7+f7]
  STDERR: 	blink_core!blink::CharacterData::setData [0x7fffca4fbe5f+9f]
  STDERR: 	blink_core!blink::BaseButtonInputType::ValueAttributeChanged [0x7fffcb061d9d+6d]
  STDERR: 	blink_core!blink::HTMLInputElement::ParseAttribute [0x7fffcd0d1ea5+995]
  STDERR: 	blink_core!blink::Element::AttributeChanged [0x7fffcd03d6eb+3b]</pre>

  </details>
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-display-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000020CC02111FB0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-block-margins.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000020CC02112B70 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-painting-order.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000020CC021074F8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-tall.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000020CC02103668 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-resize.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000020CC02107030 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-block-margins-2.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000020CC021086B0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/dom/elements/global-attributes/title-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>283 passed</summary>

- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir_auto-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-008.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-assorted.window.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-007.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-bdi-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-35.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-20.html`
- `external/wpt/html/dom/elements/global-attributes/dir-slots-directionality.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-006.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-07.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-12.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-05.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-011.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-22.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-11.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-10.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-27.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute-shadow.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-09.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-26.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-01.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-36.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-changes.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-dataChange.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-div-append-child.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-delete.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-isolate.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-30.html`
- `external/wpt/html/dom/elements/global-attributes/id-attribute.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-32.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-binding.window.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-002.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-style-R.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-enumeration.html`
- `external/wpt/html/dom/elements/global-attributes/classlist-nonstring.html`
- `external/wpt/html/dom/elements/global-attributes/lang-xyzzy.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-39.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-textarea-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-41.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-02.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-38.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-28.html`
- `external/wpt/html/dom/elements/global-attributes/document-dir.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-L.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-get.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-prototype.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-style-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-script-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-009.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-011.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-21.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-18.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-14.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/id-name-specialcase.html`
- `external/wpt/html/dom/elements/global-attributes/lang-xmllang-01.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-34.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-set.html`
- `external/wpt/html/dom/elements/global-attributes/dir-bdi-script.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-23.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-33.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-012.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/id-name.html`
- `external/wpt/html/dom/elements/global-attributes/translate-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/dom/elements/global-attributes/dir-not-changed-text-input-typing.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-08.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-005.html`
- `external/wpt/html/dom/elements/global-attributes/dataset.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-textContent.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-010.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-001.html`
- `external/wpt/html/dom/elements/global-attributes/translate-non-html-translation-mode.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-15.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-13.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir-L.html`
- `external/wpt/html/dom/elements/global-attributes/mapped-attribute-adopt-001.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-42.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-17.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-24.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-29.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-31.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-007.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-25.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-06.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-get-invalid-names.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-16.html`
- `external/wpt/html/dom/elements/global-attributes/cdata-dir_auto.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-19.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-37.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-bdi-R.html`
- `external/wpt/html/dom/elements/global-attributes/style-01.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-003.html`
- `external/wpt/html/dom/elements/global-attributes/data_unicode_attr.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-script-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-008.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute-document-element-replacement.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir_auto-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-40.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-010.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-009.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-replace.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-04.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-03.html`
- `external/wpt/html/dom/elements/global-attributes/custom-attrs.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-textarea-R.html`
- `external/wpt/html/dom/elements/global-attributes/translate-inherit-no-parent-element.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-004.html`
- `external/wpt/html/dom/elements/images/bypass-cache-revalidation.html`
- `external/wpt/html/dom/elements/name-content-attribute-and-property.html`
- `external/wpt/html/dom/elements/elements-in-the-dom/historical.html`
- `external/wpt/html/dom/elements/elements-in-the-dom/click-in-progress-flag.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/outertext-setter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/getter-first-letter-marker-multicol.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-domnoderemoved-crash.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-whitespace-pre-line.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-svg-never-rendered.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-zero-size-svg.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-setter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/multiple-text-nodes.window.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/getter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-optgroup-document-child-crash.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/dynamic-getter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-009c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-008b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-008a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-004a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-006c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-004c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-007b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-007c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-003a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-009b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-002c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-003b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-001b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-007a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-009a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-002b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-006a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-008c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-004b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-001a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-006b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-005b.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-001c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-002a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-003c.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-005a.html`
- `external/wpt/html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/dir-isolation-005c.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/crashtests/fieldset-middleclick.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-sticky-crash.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-border-radius-with-alpha.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-content-box-rule-break.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-abspos-in-scrollable-legend-and-fieldset-crash.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-inline-position-with-fieldset-padding.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-hover.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-display-ruby.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-dynamic-pseudo.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-flexbox.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-align.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-dynamic-oof-container-crash.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-transform-translatez.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-float.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/insert-legend-in-multicol-fieldset-crash.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-align-justify-self.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-content-box-column-rule.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-block-formatting-context.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-block-size.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-content-box-rule-visibility-items.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-position-relative.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/flex-legend-float-abspos.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-list-item-numbering.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-overflow.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-overflow-cssomview.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-display-none.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/sticky-content-crash.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-content-box-rule-overlap.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-auto-margins.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/second-legend-becomes-rendered-legend-crash.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-border-radius-hittest.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-max-block-size.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-content-before-legend.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-overflow-hidden.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-content-box-rule.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-block-position-centering.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-default-style.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-dynamic-baseline.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-multicol-column-height.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-margin-inline.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/multicol-legend-becomes-floated-crash.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-display.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-containing-block.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-list-item.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-content-box-rule-inset.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-sans-fieldset-display.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-sans-fieldset-display-ruby.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-content-rtl.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-percentage-block-size.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-list-item.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-block-formatting-context.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-align-text-align.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-grid.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-in-slot.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-baseline.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/sticky-content.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-with-overhanging-legend-on-a-line.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-border-gap-position-relative.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-display.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-multicol-only-column-count.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-display-none-rendering.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-border-gap-negative-margin.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-painting-order.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-percentage-padding.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-content-box-gap.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-float-abspos.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/empty-scrollable.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-crash.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-grid-flex-multicol.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-generated-content.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-multicol.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-position-relative-2.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-display-ruby.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/min-inline-size.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-content-percentage-size.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend-abspos-containing-block.tentative.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/legend.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/grid-template-propagation.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-calculating-min-max-content.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/absolute-fixed-in-legend.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-multicol-only-column-width.html`
- `external/wpt/html/rendering/non-replaced-elements/the-fieldset-and-legend-elements/fieldset-vertical.html`
- `external/wpt/custom-elements/htmlconstructor/newtarget-customized-builtins.html`
- `external/wpt/custom-elements/htmlconstructor/newtarget.html`

</details>

### Security review: Passed

- Rule of 2: the code handles untrusted input (page DOM and styles) in the renderer, which is sandboxed, and is written in C++, so it must not add a third risk factor such as running outside the sandbox; it doesn't.
- It adds no IPC, no network or file access, and nothing cross-origin.
- The value attribute is parsed with the existing ParseHTMLFloatingPointNumber, and non-finite values are treated as missing; the scale guards against an empty or zero range, so there is no division by zero.
- Layout and painting index only vectors they size from the same model (points, series, categories), and the grid lookup checks its bounds.
- All references to DOM nodes from the model, the layout data, and the focus state are traced Members or WeakPersistent (the posted focus task), so a removed chart or point can't be used after it is freed.
- The layout data is read by painting and hit testing only through the chart's own LayoutChart.
- Focus is only moved after a trusted keydown, or to replace a focused point that stopped being drawn, and through the normal Element::Focus path.
- Everything is gated on the ChartElement runtime feature.

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Not passed**: 32/62 proposal tests; web_tests: 2 tests ran as expected, 6 didn't: New failures: wpt_internal/chart-element/dynamic.html, wpt_internal/chart-element/layout.html, wpt_internal/chart-element/hit-testing.html, wpt_internal/chart-element/keyboard.html, wpt_internal/chart-element/edge-cases.html, wpt_internal/chart-element/accessibility.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/chart-element`.

Ran 2026-12-18 05:16 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.8 minutes.

15 tests: 4 passed, 11 failed.

### Didn't pass or didn't run

- `chart-element/tests/accessibility.html`: **failed** (0/2 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a chart is a graphics-document named by its caption
  assert_equals: role expected &quot;graphics-document&quot; but got &quot;generic&quot;
  FAIL  series are graphics-objects, and drawn points are graphics-symbols named by series, name, and value
  assert_equals: series role expected &quot;graphics-object&quot; but got &quot;none&quot;</pre>

  </details>
- `chart-element/tests/dynamic.html`: **failed** (0/3 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  changing points redraws the chart
  assert_approx_equals: drawn to scale expected 51 +/- 1.5 but got 17
  FAIL  changing the chart&#39;s attributes redraws it
  assert_array_equals: pie expected property 1 to be 21.34375 but got 0 (expected array [21.34375, 21.34375] got [21.34375, 0])
  FAIL  when the focused point stops being drawn, focus moves to the point in its place
  assert_equals: focused expected Element node &lt;data id=&quot;p2&quot; value=&quot;2&quot;&gt;B&lt;/data&gt; but got Element node &lt;body&gt;</pre>

  </details>
- `chart-element/tests/hit-testing.html`: **failed** (1/4 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a pointer over a bar targets its data element, and elsewhere the chart
  assert_equals: above a bar expected Element node &lt;chart type=&quot;bar&quot; style=&quot;row-gap: 0; column-gap: 0&quot;&gt;
  FAIL  pie wedges start at the top and run clockwise, and each takes only the pointer inside its shape
  assert_equals: top left expected Element node &lt;data id=&quot;p2&quot; value=&quot;1&quot;&gt;B&lt;/data&gt; but got Element node &lt;data id=&quot;p1&quot; value=&quot;3&quot;&gt;A&lt;/data&gt;
  FAIL  a pointer over a series&#39; line targets the series element
  assert_equals: the line between markers expected Element node &lt;series id=&quot;s&quot;&gt;&lt;data id=&quot;m1&quot; value=&quot;1&quot;&gt;A&lt;/data&gt;&lt;data id=&quot;... but got Element node &lt;data id=&quot;m2&quot; value=&quot;3&quot;&gt;B&lt;/data&gt;</pre>

  </details>
- `chart-element/tests/keyboard.html`: **failed** (1/9 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a chart is one stop in the tab order
  assert_equals: Tab focuses the first drawn point expected &quot;a1&quot; but got &quot;after&quot;
  FAIL  arrow keys, Home, and End move between points
  assert_array_equals: ArrowRight: next category, then stop expected property 0 to be &quot;a2&quot; but got &quot;after&quot; (expected array [&quot;a2&quot;, &quot;a3&quot;, &quot;a3&quot;] got [&quot;after&quot;, &quot;after&quot;, &quot;after&quot;])
  FAIL  in a horizontal chart, ArrowDown and ArrowUp move between categories
  assert_array_equals: expected property 0 to be &quot;a2&quot; but got &quot;after&quot; (expected array [&quot;a2&quot;, &quot;c2&quot;, &quot;c1&quot;, &quot;b1&quot;] got [&quot;after&quot;, &quot;after&quot;, &quot;after&quot;, &quot;after&quot;])
  FAIL  in a pie chart, the arrow keys move through the drawn points in order
  assert_equals: first expected &quot;p1&quot; but got &quot;after&quot;
  FAIL  the first drawn point is the first one focused
  assert_equals: expected &quot;d&quot; but got &quot;after&quot;
  FAIL  focus returns to the active point
  assert_array_equals: leave expected property 0 to be &quot;after&quot; but got &quot;before&quot; (expected array [&quot;after&quot;] got [&quot;before&quot;])
  FAIL  keydown fires at the focused point, then focus moves to the next point
  assert_array_equals: lengths differ, expected array [&quot;keydown a1 ArrowRight&quot;, &quot;blur a1&quot;, &quot;focus a2&quot;] length 3, got [] length 0
  FAIL  canceling keydown stops the move
  assert_equals: expected &quot;a1&quot; but got &quot;after&quot;</pre>

  </details>
- `chart-element/tests/layout.html`: **failed** (1/15 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  bars sit side by side in each category, with lengths proportional to their values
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
  FAIL  a pie draws the first series&#39; positive values, each in the same square
  assert_false: not drawn expected false got true
  FAIL  line markers are centered on each category and value
  assert_array_equals: 0.5em markers expected property 0 to be 8 but got 10.671875 (expected array [8, 8] got [10.671875, 17])
  FAIL  area bands
  assert_approx_equals: stacked: from the series&#39; baseline expected 321 +/- 1.5 but got 338
  FAIL  the first caption is drawn at the top, the first legend at the bottom, and nothing else
  assert_approx_equals: the caption is at the top expected 20 +/- 1.5 but got 60
  FAIL  the chart layout ignores geometry properties on points
  assert_array_equals: a1 expected property 0 to be 21.34375 but got 1005 (expected array [21.34375, 17] got [1005, 11])</pre>

  </details>
- `wpt_internal/chart-element/dynamic.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] changing points redraws the chart
    assert_approx_equals: drawn to scale expected 54 +/- 1.5 but got 18
  [FAIL] changing the chart&#39;s attributes redraws it
    assert_array_equals: pie expected property 1 to be 21 but got 0 (expected array [21, 21] got [21, 0])
  [FAIL] when the focused point stops being drawn, focus moves to the point in its place
    assert_equals: focused expected Element node &lt;data id=&quot;p2&quot; value=&quot;2&quot;&gt;B&lt;/data&gt; but got Element node &lt;button id=&quot;before&quot;&gt;Before&lt;/button&gt;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/chart-element/layout.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] bars sit side by side in each category, with lengths proportional to their values
    assert_approx_equals: series 2 follows series 1 expected 46 +/- 1.5 but got 21
  [FAIL] row-gap separates categories, and column-gap separates series
    assert_approx_equals: column-gap between series expected 10 +/- 1.5 but got 25
  [FAIL] stacked bars start where the previous series ended
    assert_approx_equals: the second series starts where the first ended expected 1 +/- 1.5 but got 19
  [FAIL] stacked positive and negative values stack away from zero in opposite directions
    assert_approx_equals: positive values stack up expected 1 +/- 1.5 but got 19
  [FAIL] negative bars run from zero the other way
    assert_approx_equals: baseline expected 19 +/- 1.5 but got 1
  [FAIL] horizontal bars grow along the inline axis
    assert_approx_equals: lengths are proportional expected 42 +/- 1.5 but got 21
  [FAIL] categories are collected from each series in turn
    assert_approx_equals: A is the first category in both series expected 11 +/- 1.5 but got 38</pre>

  </details>
- `wpt_internal/chart-element/hit-testing.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a pointer over a bar targets its data element, and elsewhere the chart
    assert_equals: above a bar expected Element node &lt;chart type=&quot;bar&quot; style=&quot;row-gap: 0; column-gap: 0&quot;&gt;\n    ... but got Element node &lt;figcaption id=&quot;caption&quot;&gt;Revenue&lt;/figcaption&gt;
  [FAIL] pie wedges start at the top and run clockwise, and each takes only the pointer inside its shape
    assert_equals: top left expected Element node &lt;data id=&quot;p2&quot; value=&quot;1&quot;&gt;B&lt;/data&gt; but got Element node &lt;data id=&quot;p1&quot; value=&quot;3&quot;&gt;A&lt;/data&gt;
  [FAIL] a pointer over a series&#39; line targets the series element
    assert_equals: the line between markers expected Element node &lt;series id=&quot;s&quot;&gt;&lt;data id=&quot;m1&quot; value=&quot;1&quot;&gt;A&lt;/data&gt;&lt;data id=&quot;... but got Element node &lt;data id=&quot;m2&quot; value=&quot;3&quot;&gt;B&lt;/data&gt;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/chart-element/keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a chart is one stop in the tab order
    assert_equals: Tab focuses the first drawn point expected &quot;a1&quot; but got &quot;after&quot;
  [FAIL] arrow keys, Home, and End move between points
    assert_array_equals: ArrowRight: next category, then stop expected property 0 to be &quot;a2&quot; but got &quot;after&quot; (expected array [&quot;a2&quot;, &quot;a3&quot;, &quot;a3&quot;] got [&quot;after&quot;, &quot;after&quot;, &quot;after&quot;])
  [FAIL] in a horizontal chart, ArrowDown and ArrowUp move between categories
    assert_array_equals: expected property 0 to be &quot;a2&quot; but got &quot;after&quot; (expected array [&quot;a2&quot;, &quot;c2&quot;, &quot;c1&quot;, &quot;b1&quot;] got [&quot;after&quot;, &quot;after&quot;, &quot;after&quot;, &quot;after&quot;])
  [FAIL] in a pie chart, the arrow keys move through the drawn points in order
    assert_equals: first expected &quot;p1&quot; but got &quot;after&quot;
  [FAIL] the first drawn point is the first one focused
    assert_equals: expected &quot;d&quot; but got &quot;after&quot;
  [FAIL] focus returns to the active point
    assert_array_equals: leave expected property 0 to be &quot;after&quot; but got &quot;before&quot; (expected array [&quot;after&quot;] got [&quot;before&quot;])
  [FAIL] keydown fires at the focused point, then focus moves to the next point
    assert_array_equals: lengths differ, expected array [&quot;keydown a1 ArrowRight&quot;, &quot;blur a1&quot;, &quot;focus a2&quot;] length 3, got [] length 0</pre>

  </details>
- `wpt_internal/chart-element/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] chart styles apply only inside a chart
    assert_not_equals: series outside a chart only gets currentColor got disallowed value &quot;rgb(42, 120, 214)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/chart-element/accessibility.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a chart is a graphics-document named by its caption
    assert_equals: role expected &quot;graphics-document&quot; but got &quot;generic&quot;
  [FAIL] series are graphics-objects, and drawn points are graphics-symbols named by series, name, and value
    assert_equals: series role expected &quot;graphics-object&quot; but got &quot;none&quot;
  Harness: the test ran to completion.</pre>

  </details>

<details markdown="1"><summary>4 passed</summary>

- `chart-element/tests/interface.html` (22/22 subtests)
- `chart-element/tests/ua-styles.html` (7/7 subtests)
- `wpt_internal/chart-element/ua-styles.html`
- `wpt_internal/chart-element/interface.html`

</details>

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again.

This check is still running, or hasn't run yet for this version of the patch.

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

- No new parsing of untrusted input in C++: the type attributes are matched by generated [ReflectOnly] bindings against fixed keywords.
- The three element classes hold no members and no raw pointers, run no script, add no IPC, and touch nothing cross-origin.
- Element creation goes through the generated factory, which falls back to HTMLUnknownElement when the feature is off.
- The style sheet rules are gated by @supports blink-feature(ChartElement).

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/chart-element/edge-cases.html`: 'chart styles apply only inside a chart' looks up the elements outside the chart with `:scope > div data` (and `axis`, `series`) instead of `div data`.
  - Why: Harness bug in the patch's own test: the fixture container is itself a div, so `div data` matched the chart's own point first and the test read the wrong element.

Config: [confirmed flaky tests](https://github.com/arronei/project-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
