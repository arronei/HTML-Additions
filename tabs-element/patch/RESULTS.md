# The `tabs` element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-24 rebuilt this patch on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

The page crashed while running the proposal's tests. web_tests: 3 tests ran as expected, 12 didn't: New failures: wpt_internal/tabs-element/focus.html, wpt_internal/tabs-element/pseudo-elements.html, wpt_internal/tabs-element/keyboard.html, wpt_internal/tabs-element/selection.html, wpt_internal/tabs-element/edge-cases.html, wpt_internal/tabs-element/examples.html, wpt_internal/tabs-element/idl.html, wpt_internal/tabs-element/label.html, wpt_internal/tabs-element/rendering.html, wpt_internal/tabs-element/accessibility.html, wpt_internal/tabs-element/revealing.html, wpt_internal/tabs-element/events.html

Ran 2026-12-24 13:22 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 3.9 minutes.

19 tests: 3 passed, 3 skipped, 13 failed.

#### Didn't pass or didn't run

- `tabs-element/tests`: **failed** (CRASH). The renderer crashed.
  <details><summary>Log excerpt</summary>

  <pre>    pending.set(id, (message) =&gt; (message.error ? reject(new Error(`${method}: ${message.error.message}`)) : resolve(message.result)));
  Error: Runtime.evaluate: Target crashed</pre>

  </details>
- `wpt_internal/tabs-element/focus.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [37416:16544:1224/052513.811:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4864] DCHECK failed: !has_ax_object_. 0x53f402121438:[DESTROYED] LayoutText	#text &quot;One&quot;
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff808902435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff8088dcf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff80873e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff80873e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff80870956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff808708bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7fffb88dd3b0+1b0]
  STDERR: 	blink_core!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7fffb88f19a8+68]
  STDERR: 	blink_core!blink::LayoutObject::WillBeDestroyed [0x7fffb88dbeaf+14f]
  STDERR: 	blink_core!blink::LayoutBoxModelObject::WillBeDestroyed [0x7fffb888d55b+6b]
  STDERR: 	blink_core!blink::LayoutBox::WillBeDestroyed [0x7fffb8864d2c+ac]
  STDERR: 	blink_core!blink::LayoutBlock::WillBeDestroyed [0x7fffb8858d7a+fa]</pre>

  </details>
- `wpt_internal/tabs-element/pseudo-elements.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [14444:46948:1224/052516.438:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4864] DCHECK failed: !has_ax_object_. 0x6eec02122d00:[DESTROYED] LayoutText	#text &quot;One&quot;
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff808902435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff8088dcf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff80873e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff80873e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff80870956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff808708bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7fffb88dd3b0+1b0]
  STDERR: 	blink_core!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7fffb88f19a8+68]
  STDERR: 	blink_core!blink::LayoutObject::WillBeDestroyed [0x7fffb88dbeaf+14f]
  STDERR: 	blink_core!blink::LayoutBoxModelObject::WillBeDestroyed [0x7fffb888d55b+6b]
  STDERR: 	blink_core!blink::LayoutBox::WillBeDestroyed [0x7fffb8864d2c+ac]
  STDERR: 	blink_core!blink::LayoutBlock::WillBeDestroyed [0x7fffb8858d7a+fa]</pre>

  </details>
- `wpt_internal/tabs-element/keyboard.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [45572:36472:1224/052518.436:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4864] DCHECK failed: !has_ax_object_. 0x8cc02121668:[DESTROYED] LayoutText	#text &quot;One&quot;
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff808902435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff8088dcf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff80873e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff80873e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff80870956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff808708bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7fffb88dd3b0+1b0]
  STDERR: 	blink_core!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7fffb88f19a8+68]
  STDERR: 	blink_core!blink::LayoutObject::WillBeDestroyed [0x7fffb88dbeaf+14f]
  STDERR: 	blink_core!blink::LayoutBoxModelObject::WillBeDestroyed [0x7fffb888d55b+6b]
  STDERR: 	blink_core!blink::LayoutBox::WillBeDestroyed [0x7fffb8864d2c+ac]
  STDERR: 	blink_core!blink::LayoutBlock::WillBeDestroyed [0x7fffb8858d7a+fa]</pre>

  </details>
- `wpt_internal/tabs-element/selection.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [4320:13000:1224/052520.256:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4864] DCHECK failed: !has_ax_object_. 0x606c02121438:[DESTROYED] LayoutText	#text &quot;1&quot;
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff808902435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff8088dcf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff80873e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff80873e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff80870956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff808708bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7fffb88dd3b0+1b0]
  STDERR: 	blink_core!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7fffb88f19a8+68]
  STDERR: 	blink_core!blink::LayoutObject::WillBeDestroyed [0x7fffb88dbeaf+14f]
  STDERR: 	blink_core!blink::LayoutBoxModelObject::WillBeDestroyed [0x7fffb888d55b+6b]
  STDERR: 	blink_core!blink::LayoutBox::WillBeDestroyed [0x7fffb8864d2c+ac]
  STDERR: 	blink_core!blink::LayoutBlock::WillBeDestroyed [0x7fffb8858d7a+fa]</pre>

  </details>
- `wpt_internal/tabs-element/edge-cases.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [32028:25472:1224/052522.242:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4864] DCHECK failed: !has_ax_object_. 0x44fc02121438:[DESTROYED] LayoutText	#text &quot;O1&quot;
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff808902435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff8088dcf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff80873e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff80873e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff80870956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff808708bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7fffb88dd3b0+1b0]
  STDERR: 	blink_core!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7fffb88f19a8+68]
  STDERR: 	blink_core!blink::LayoutObject::WillBeDestroyed [0x7fffb88dbeaf+14f]
  STDERR: 	blink_core!blink::LayoutBoxModelObject::WillBeDestroyed [0x7fffb888d55b+6b]
  STDERR: 	blink_core!blink::LayoutBox::WillBeDestroyed [0x7fffb8864d2c+ac]
  STDERR: 	blink_core!blink::LayoutBlock::WillBeDestroyed [0x7fffb8858d7a+fa]</pre>

  </details>
- `wpt_internal/tabs-element/examples.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [46412:10196:1224/052524.433:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4864] DCHECK failed: !has_ax_object_. 0x273c02121668:[DESTROYED] LayoutText	#text &quot;Overview&quot;
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff808902435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff8088dcf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff80873e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff80873e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff80870956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff808708bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7fffb88dd3b0+1b0]
  STDERR: 	blink_core!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7fffb88f19a8+68]
  STDERR: 	blink_core!blink::LayoutObject::WillBeDestroyed [0x7fffb88dbeaf+14f]
  STDERR: 	blink_core!blink::LayoutBoxModelObject::WillBeDestroyed [0x7fffb888d55b+6b]
  STDERR: 	blink_core!blink::LayoutBox::WillBeDestroyed [0x7fffb8864d2c+ac]
  STDERR: 	blink_core!blink::LayoutBlock::WillBeDestroyed [0x7fffb8858d7a+fa]</pre>

  </details>
- `wpt_internal/tabs-element/idl.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [48416:3452:1224/052526.381:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4864] DCHECK failed: !has_ax_object_. 0x72bc02121bd0:[DESTROYED] LayoutText	#text &quot;One&quot;
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff808902435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff8088dcf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff80873e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff80873e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff80870956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff808708bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7fffb88dd3b0+1b0]
  STDERR: 	blink_core!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7fffb88f19a8+68]
  STDERR: 	blink_core!blink::LayoutObject::WillBeDestroyed [0x7fffb88dbeaf+14f]
  STDERR: 	blink_core!blink::LayoutBoxModelObject::WillBeDestroyed [0x7fffb888d55b+6b]
  STDERR: 	blink_core!blink::LayoutBox::WillBeDestroyed [0x7fffb8864d2c+ac]
  STDERR: 	blink_core!blink::LayoutBlock::WillBeDestroyed [0x7fffb8858d7a+fa]</pre>

  </details>
- `wpt_internal/tabs-element/label.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [18248:43084:1224/052528.224:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4864] DCHECK failed: !has_ax_object_. 0x38c02121578:[DESTROYED] LayoutText	#text &quot;For&quot;
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff808902435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff8088dcf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff80873e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff80873e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff80870956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff808708bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7fffb88dd3b0+1b0]
  STDERR: 	blink_core!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7fffb88f19a8+68]
  STDERR: 	blink_core!blink::LayoutObject::WillBeDestroyed [0x7fffb88dbeaf+14f]
  STDERR: 	blink_core!blink::LayoutBoxModelObject::WillBeDestroyed [0x7fffb888d55b+6b]
  STDERR: 	blink_core!blink::LayoutBox::WillBeDestroyed [0x7fffb8864d2c+ac]
  STDERR: 	blink_core!blink::LayoutBlock::WillBeDestroyed [0x7fffb8858d7a+fa]</pre>

  </details>
- `wpt_internal/tabs-element/rendering.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [23916:600:1224/052530.217:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4864] DCHECK failed: !has_ax_object_. 0x56ac02121438:[DESTROYED] LayoutText	#text &quot;One&quot;
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff808902435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff8088dcf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff80873e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff80873e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff80870956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff808708bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7fffb88dd3b0+1b0]
  STDERR: 	blink_core!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7fffb88f19a8+68]
  STDERR: 	blink_core!blink::LayoutObject::WillBeDestroyed [0x7fffb88dbeaf+14f]
  STDERR: 	blink_core!blink::LayoutBoxModelObject::WillBeDestroyed [0x7fffb888d55b+6b]
  STDERR: 	blink_core!blink::LayoutBox::WillBeDestroyed [0x7fffb8864d2c+ac]
  STDERR: 	blink_core!blink::LayoutBlock::WillBeDestroyed [0x7fffb8858d7a+fa]</pre>

  </details>
- `wpt_internal/tabs-element/accessibility.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [48184:7824:1224/052532.064:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4864] DCHECK failed: !has_ax_object_. 0x4a0c02121438:[DESTROYED] LayoutText	#text &quot;One&quot;
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff808902435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff8088dcf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff80873e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff80873e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff80870956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff808708bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7fffb88dd3b0+1b0]
  STDERR: 	blink_core!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7fffb88f19a8+68]
  STDERR: 	blink_core!blink::LayoutObject::WillBeDestroyed [0x7fffb88dbeaf+14f]
  STDERR: 	blink_core!blink::LayoutBoxModelObject::WillBeDestroyed [0x7fffb888d55b+6b]
  STDERR: 	blink_core!blink::LayoutBox::WillBeDestroyed [0x7fffb8864d2c+ac]
  STDERR: 	blink_core!blink::LayoutBlock::WillBeDestroyed [0x7fffb8858d7a+fa]</pre>

  </details>
- `wpt_internal/tabs-element/revealing.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [23680:16420:1224/052534.054:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4864] DCHECK failed: !has_ax_object_. 0x396c02121438:[DESTROYED] LayoutText	#text &quot;One&quot;
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff808902435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff8088dcf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff80873e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff80873e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff80870956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff808708bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7fffb88dd3b0+1b0]
  STDERR: 	blink_core!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7fffb88f19a8+68]
  STDERR: 	blink_core!blink::LayoutObject::WillBeDestroyed [0x7fffb88dbeaf+14f]
  STDERR: 	blink_core!blink::LayoutBoxModelObject::WillBeDestroyed [0x7fffb888d55b+6b]
  STDERR: 	blink_core!blink::LayoutBox::WillBeDestroyed [0x7fffb8864d2c+ac]
  STDERR: 	blink_core!blink::LayoutBlock::WillBeDestroyed [0x7fffb8858d7a+fa]</pre>

  </details>
- `wpt_internal/tabs-element/events.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [42824:37224:1224/052535.891:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4864] DCHECK failed: !has_ax_object_. 0x78e402121438:[DESTROYED] LayoutText	#text &quot;One&quot;
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff808902435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff8088dcf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff80873e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff80873e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff80870956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff808708bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7fffb88dd3b0+1b0]
  STDERR: 	blink_core!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7fffb88f19a8+68]
  STDERR: 	blink_core!blink::LayoutObject::WillBeDestroyed [0x7fffb88dbeaf+14f]
  STDERR: 	blink_core!blink::LayoutBoxModelObject::WillBeDestroyed [0x7fffb888d55b+6b]
  STDERR: 	blink_core!blink::LayoutBox::WillBeDestroyed [0x7fffb8864d2c+ac]
  STDERR: 	blink_core!blink::LayoutBlock::WillBeDestroyed [0x7fffb8858d7a+fa]</pre>

  </details>
- `wpt_internal/tabs-element/manual/drawing-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/tabs-element/manual/find-in-page-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/tabs-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>3 passed</summary>

- `wpt_internal/tabs-element/reftests/styled-vertical.html`
- `wpt_internal/tabs-element/reftests/styled-strip.html`
- `wpt_internal/tabs-element/parsing.html`

</details>

### Memory safety: Not passed

389 tests ran as expected (387 passed, 2 didn't), 15 didn't: 3 of them also fail without the feature. New failures: wpt_internal/tabs-element/accessibility.html, wpt_internal/tabs-element/edge-cases.html, wpt_internal/tabs-element/selection.html, wpt_internal/tabs-element/revealing.html, wpt_internal/tabs-element/keyboard.html, wpt_internal/tabs-element/label.html, wpt_internal/tabs-element/events.html, wpt_internal/tabs-element/rendering.html, wpt_internal/tabs-element/idl.html, wpt_internal/tabs-element/focus.html, wpt_internal/tabs-element/pseudo-elements.html, wpt_internal/tabs-element/examples.html

Ran 2026-12-24 13:22 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 6 minutes.

415 tests: 387 passed, 11 skipped, 2 expected failures, 3 known failures, 12 failed.

#### Didn't pass or didn't run

- `wpt_internal/tabs-element/examples.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [14108:25076:1224/052853.508:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4864] DCHECK failed: !has_ax_object_. 0x7e8c02121668:[DESTROYED] LayoutText	#text &quot;Overview&quot;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6a135fdaa+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:413)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6a1384e0b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6a1593b63+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6a1593656+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6a15f4b5c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6a15f39e8+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::LayoutObject::Destroy [0x7ff6a437e992+462]
  STDERR: 	content_shell!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ff6aa038b88+68]
  STDERR: 	content_shell!blink::LayoutObject::WillBeDestroyed [0x7ff6a437a6bb+3ab]
  STDERR: 	content_shell!blink::LayoutBoxModelObject::WillBeDestroyed [0x7ff6a43cc085+1b5]
  STDERR: 	content_shell!blink::LayoutBox::WillBeDestroyed [0x7ff6a43e9823+1d3]
  STDERR: 	content_shell!blink::LayoutBlock::WillBeDestroyed [0x7ff6a9ea3658+248]</pre>

  </details>
- `wpt_internal/tabs-element/selection.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [24204:26856:1224/052804.504:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4864] DCHECK failed: !has_ax_object_. 0x7eac021224f8:[DESTROYED] LayoutText	#text &quot;1&quot;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6a135fdaa+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:413)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6a1384e0b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6a1593b63+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6a1593656+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6a15f4b5c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6a15f39e8+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::LayoutObject::Destroy [0x7ff6a437e992+462]
  STDERR: 	content_shell!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ff6aa038b88+68]
  STDERR: 	content_shell!blink::LayoutObject::WillBeDestroyed [0x7ff6a437a6bb+3ab]
  STDERR: 	content_shell!blink::LayoutBoxModelObject::WillBeDestroyed [0x7ff6a43cc085+1b5]
  STDERR: 	content_shell!blink::LayoutBox::WillBeDestroyed [0x7ff6a43e9823+1d3]
  STDERR: 	content_shell!blink::LayoutBlock::WillBeDestroyed [0x7ff6a9ea3658+248]</pre>

  </details>
- `wpt_internal/tabs-element/pseudo-elements.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [9296:30632:1224/052847.558:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4864] DCHECK failed: !has_ax_object_. 0x7ee402121d10:[DESTROYED] LayoutText	#text &quot;One&quot;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6a135fdaa+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:413)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6a1384e0b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6a1593b63+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6a1593656+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6a15f4b5c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6a15f39e8+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::LayoutObject::Destroy [0x7ff6a437e992+462]
  STDERR: 	content_shell!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ff6aa038b88+68]
  STDERR: 	content_shell!blink::LayoutObject::WillBeDestroyed [0x7ff6a437a6bb+3ab]</pre>

  </details>
- `wpt_internal/tabs-element/edge-cases.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [24392:27956:1224/052757.183:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4864] DCHECK failed: !has_ax_object_. 0x7eec02121ce8:[DESTROYED] LayoutText	#text &quot;One&quot;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6a135fdaa+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:413)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6a1384e0b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6a1593b63+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6a1593656+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6a15f4b5c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6a15f39e8+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::LayoutObject::Destroy [0x7ff6a437e992+462]
  STDERR: 	content_shell!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ff6aa038b88+68]
  STDERR: 	content_shell!blink::LayoutObject::WillBeDestroyed [0x7ff6a437a6bb+3ab]</pre>

  </details>
- `wpt_internal/tabs-element/revealing.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [35752:22952:1224/052810.536:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4864] DCHECK failed: !has_ax_object_. 0x128c02121438:[DESTROYED] LayoutText	#text &quot;One&quot;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6a135fdaa+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:413)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6a1384e0b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6a1593b63+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6a1593656+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6a15f4b5c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6a15f39e8+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::LayoutObject::Destroy [0x7ff6a437e992+462]
  STDERR: 	content_shell!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ff6aa038b88+68]
  STDERR: 	content_shell!blink::LayoutObject::WillBeDestroyed [0x7ff6a437a6bb+3ab]</pre>

  </details>
- `wpt_internal/tabs-element/keyboard.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [41468:13344:1224/052815.442:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4864] DCHECK failed: !has_ax_object_. 0x7ec402121668:[DESTROYED] LayoutText	#text &quot;One&quot;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6a135fdaa+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:413)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6a1384e0b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6a1593b63+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6a1593656+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6a15f4b5c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6a15f39e8+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::LayoutObject::Destroy [0x7ff6a437e992+462]
  STDERR: 	content_shell!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ff6aa038b88+68]
  STDERR: 	content_shell!blink::LayoutObject::WillBeDestroyed [0x7ff6a437a6bb+3ab]</pre>

  </details>
- `wpt_internal/tabs-element/accessibility.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [25076:42968:1224/052747.318:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4864] DCHECK failed: !has_ax_object_. 0x7e94021239d8:[DESTROYED] LayoutText	#text &quot;One&quot;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6a135fdaa+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:413)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6a1384e0b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6a1593b63+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6a1593656+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6a15f4b5c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6a15f39e8+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::LayoutObject::Destroy [0x7ff6a437e992+462]
  STDERR: 	content_shell!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ff6aa038b88+68]
  STDERR: 	content_shell!blink::LayoutObject::WillBeDestroyed [0x7ff6a437a6bb+3ab]</pre>

  </details>
- `wpt_internal/tabs-element/events.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [14552:22272:1224/052826.666:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4864] DCHECK failed: !has_ax_object_. 0x7e8402121438:[DESTROYED] LayoutText	#text &quot;One&quot;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6a135fdaa+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:413)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6a1384e0b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6a1593b63+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6a1593656+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6a15f4b5c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6a15f39e8+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::LayoutObject::Destroy [0x7ff6a437e992+462]
  STDERR: 	content_shell!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ff6aa038b88+68]
  STDERR: 	content_shell!blink::LayoutObject::WillBeDestroyed [0x7ff6a437a6bb+3ab]</pre>

  </details>
- `wpt_internal/tabs-element/rendering.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [45772:16504:1224/052831.612:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4864] DCHECK failed: !has_ax_object_. 0x7eac02121438:[DESTROYED] LayoutText	#text &quot;One&quot;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6a135fdaa+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:413)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6a1384e0b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6a1593b63+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6a1593656+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6a15f4b5c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6a15f39e8+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::LayoutObject::Destroy [0x7ff6a437e992+462]
  STDERR: 	content_shell!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ff6aa038b88+68]
  STDERR: 	content_shell!blink::LayoutObject::WillBeDestroyed [0x7ff6a437a6bb+3ab]</pre>

  </details>
- `wpt_internal/tabs-element/idl.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [5740:5312:1224/052836.652:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4864] DCHECK failed: !has_ax_object_. 0x7eac02121bd0:[DESTROYED] LayoutText	#text &quot;One&quot;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6a135fdaa+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:413)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6a1384e0b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6a1593b63+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6a1593656+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6a15f4b5c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6a15f39e8+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::LayoutObject::Destroy [0x7ff6a437e992+462]
  STDERR: 	content_shell!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ff6aa038b88+68]
  STDERR: 	content_shell!blink::LayoutObject::WillBeDestroyed [0x7ff6a437a6bb+3ab]</pre>

  </details>
- `wpt_internal/tabs-element/focus.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [22956:42252:1224/052842.604:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4864] DCHECK failed: !has_ax_object_. 0x7e9c02121f78:[DESTROYED] LayoutText	#text &quot;One&quot;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6a135fdaa+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:413)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6a1384e0b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6a1593b63+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6a1593656+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6a15f4b5c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6a15f39e8+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::LayoutObject::Destroy [0x7ff6a437e992+462]
  STDERR: 	content_shell!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ff6aa038b88+68]
  STDERR: 	content_shell!blink::LayoutObject::WillBeDestroyed [0x7ff6a437a6bb+3ab]</pre>

  </details>
- `wpt_internal/tabs-element/label.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [44904:30328:1224/052821.676:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4864] DCHECK failed: !has_ax_object_. 0x7e9c02123738:[DESTROYED] LayoutText	#text &quot;One&quot;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6a135fdaa+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:413)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6a1384e0b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6a1593b63+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6a1593656+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6a15f4b5c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6a15f39e8+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::LayoutObject::Destroy [0x7ff6a437e992+462]
  STDERR: 	content_shell!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ff6aa038b88+68]
  STDERR: 	content_shell!blink::LayoutObject::WillBeDestroyed [0x7ff6a437a6bb+3ab]</pre>

  </details>
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-light-dismiss-drag.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Dialog should not light dismiss when clicking inside the dialog and dragging outside of it.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-toggle-source.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] ToggleEvent.source on &lt;dialog&gt; elements: open with button, close with light dismiss.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-corner-cases.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Pressing escape, when focusin calls showModal, modeless
    assert_equals: Dialog should respond to ESC expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-label-element/proxy-modifier-click-to-associated-element.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] label with for attribute should proxy click events to the associated element on shift click
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] label with for attribute should proxy click events to the associated element on alt click
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] label with for attribute should proxy click events to the associated element on meta click
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/selectors/invalidation/has-complexity.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: CRASH PASS TIMEOUT FAIL.
- `wpt_internal/tabs-element/manual/drawing-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/tabs-element/manual/find-in-page-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/interactive-elements/commands/legend/first-input-before-legend-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/interactive-elements/commands/legend/input-outside-fieldset-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/interactive-elements/commands/legend/first-input-inside-legend-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/interactive-elements/commands/legend/focusable-legend-sibling-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/interactive-elements/commands/legend/label-sibling-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/interactive-elements/commands/legend/first-input-after-legend-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/interactive-elements/commands/legend/no-fieldset-parent-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/tabs-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/interactive-elements/commands/legend/focusable-legend-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>387 passed</summary>

- `external/wpt/html/semantics/interactive-elements/commands/option/option-accesskey-dirtiness.html`
- `external/wpt/html/semantics/interactive-elements/commands/option/option-accesskey.html`
- `external/wpt/html/semantics/interactive-elements/contextmenu-historical.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-findstring-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggleEvent.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-top-layer-elements-in-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-details-element-fragment.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source-commandfor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-content-user-modify.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-name-exclusivity-fragment-insertion.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/modified-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-summary-change-after-rendering.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-window-find-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-ax-slot-recalc-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-keyboard-activation.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-cq-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute-dynamic-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-add-summary.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/closed-details-layout-apis.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-display-contents.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-popover-closedby-complex.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-no-throw-requested-state.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-dynamic-display-none.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close-event.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-cancel-preventDefault.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-synthetic-keydown.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focusing-steps-prevent-autofocus.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-stacking-dynamic.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/non-modal-canceling.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-audio-video-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-keydown-preventDefault.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-slotted-host-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/showmodal-in-shadow-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/simulated-click-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-object.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/removed-element-is-removed-from-top-layer.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-setup-cleanup-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-stacking-order.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-overflow-scroll.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-visibility-hidden.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/non-modal-dialog-does-not-block-mouse-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-removal-invalidates-ua-styles.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/toggle-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-overlay.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/show-modal-focusing-steps.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-receives-element-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/element-removed-from-top-layer-has-original-position.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open-2.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focus-shadow.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-does-not-match-disabled-selector.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-2.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-form-submission-unusual.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-show-stacked.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-generated-content.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-focus-in-frames.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open-add-closedby-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-overflow-hidden.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/form-submit-dialog-shadow.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-stacking.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inertness-with-modal-dialogs-and-iframes.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-2-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-overflow-clip.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/popover-dialog-does-not-block-mouse-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/default-color.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-showModal.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-position.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-3-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dont-share-style-to-top-layer.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-popover-overlay.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-node-is-uneditable.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-filter.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focusability.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-5-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/non-modal-dialog-layout.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-cancel-with-input.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-cancel-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-showModal-inert-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-svg-hittest.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-sibling.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-in-flow.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/fixed-position-child-with-will-change-ancestor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focusing-steps-disconnected.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-autofocus-just-once.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/multiple-centered-dialogs.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focus-previous-outside.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-light-dismiss-touch.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/synthetic-click-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/centering.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-inherits.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-popover-closedby-simple.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-position-relative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-closedby.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-3.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-showModal-remove.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-selection.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-autofocus-multiple-times.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/showmodal-shadow-sibling-frame-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/child-sequential-focus.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/remove-dialog-should-unblock-document.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close-event-async.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open-movebefore-setup.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-table-column.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-overlay-re-add-during-transition.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-not-in-tree-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close-via-attribute.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close-focus-no-previous.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-4-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-scroll-height.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-inlines.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-insert-disconnected-node-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/closed-dialog-does-not-block-mouse-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closewatcher-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-display-none.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-active-document.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-canceling.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-position-static.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open-pseudo-invalidation.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-node-is-unfocusable.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-backdrop-remove-add-ordering.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialogs-with-no-backdrop.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-containing-block.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/abspos-dialog-layout.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-remove-popover-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-dynamic-style-change.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focusing-steps-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-mask.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-transform.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focus-shadow-double-nested.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-bounds-clicking.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-light-dismiss-pointer-capture.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-6-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-node-is-not-highlighted.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/fixed-position-child-with-transformed-ancestor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/focus-previous-iframe.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-return-value.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-label-focus.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-opacity.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-enabled.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-replaced-renderer.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-backdrop.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-start-open.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/fixed-position-child-with-contain-ancestor.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-cancel-with-select.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-recurse.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-set-open-twice-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-remove-open-attr-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-blocks-mouse-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/fixed-position-child-with-fo-ancestor.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-form-submission.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-nesting.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-backdrop-opacity.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-iframe.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-stacking-correct-order-remove-readd.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-descendant-selector.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-ancestor-is-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-autofocus.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/submit-dialog-close-event.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-node-is-unselectable.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/focus-after-close.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-clip.html`
- `external/wpt/html/semantics/interactive-elements/the-summary-element/interactive-content.html`
- `external/wpt/html/semantics/interactive-elements/the-summary-element/click-behavior-optional.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-summary-element/anchor-without-link.html`
- `external/wpt/html/semantics/interactive-elements/the-summary-element/anchor-with-inline-element.html`
- `external/wpt/html/semantics/interactive-elements/the-summary-element/summary-untrusted-key-event.html`
- `external/wpt/html/semantics/interactive-elements/the-summary-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-summary-element/activation-behavior.html`
- `external/wpt/html/semantics/forms/the-label-element/move-label-into-form-and-then-move-form-into-ancestor-crash.html`
- `external/wpt/html/semantics/forms/the-label-element/label-inside-anchor.html`
- `external/wpt/html/semantics/forms/the-label-element/label-attributes.sub.html`
- `external/wpt/html/semantics/forms/the-label-element/labelable-elements.html`
- `external/wpt/html/semantics/forms/the-label-element/disabled-labeled-control.html`
- `external/wpt/html/semantics/forms/the-label-element/labels-live-label-removal.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-interactive-content.html`
- `external/wpt/html/semantics/forms/the-label-element/move-form-associated-element-into-label-crash.html`
- `external/wpt/html/semantics/forms/the-label-element/forward-focus-to-associated-element.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-noninteractive-unlabelable-content.html`
- `external/wpt/html/semantics/forms/the-label-element/label-forwarded-click-pointer-properties.html`
- `external/wpt/html/semantics/forms/the-label-element/labels-live-attribute-changes.html`
- `external/wpt/html/semantics/forms/the-label-element/control-active-with-multiple-clicks.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-noninteractive-labelable-content.html`
- `external/wpt/html/semantics/forms/the-label-element/proxy-click-to-associated-element.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/003.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/002.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/replacement-enabled.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-position-vertical-lr.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-frag-percent-encoded.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-anchor-name-quirks-case.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/004.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/html-fragment-in-svg-foreign-object-scrolls-ancestors.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/embedded-svg-document-fragment-does-not-scroll-parent.tentative.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/005.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-id-top.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/forward-triggers-hashchange.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-position.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/focus-changes-after-scroll-to-fragment.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/fragment-and-encoding.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/006.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-position-inline-nearest.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/embedded-svg-document-fragment-does-not-scroll-svg-document.tentative.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/007.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/target-pseudo-after-reinsertion.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-position-vertical-rl.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/001.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-fragid-from-link-is-synchronous.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-anchor-name.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/fragment-and-encoding-2.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-restore-on-reload-non-ascii-fragment.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/target-pseudo-after-adoption.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-frag-non-utf8-encoded-document.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-top.html`
- `external/wpt/css/selectors/invalidation/crashtests/has-pseudoclass-only-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/nth-child-of-attribute-crash.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/option-disabled-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-unstyled.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-hover.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element-subject-child-mutation.html`
- `external/wpt/css/selectors/invalidation/where.html`
- `external/wpt/css/selectors/invalidation/has-non-identifying-compound-insertion.html`
- `external/wpt/css/selectors/invalidation/has-in-ancestor-position.html`
- `external/wpt/css/selectors/invalidation/any-link-attribute-removal.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-002.html`
- `external/wpt/css/selectors/invalidation/focus-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-004.html`
- `external/wpt/css/selectors/invalidation/nth-of-namespace-class-invalidation-crash.html`
- `external/wpt/css/selectors/invalidation/id-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/placeholder-shown.html`
- `external/wpt/css/selectors/invalidation/negated-nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-first-of-type-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/state-in-has.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-002-crash.html`
- `external/wpt/css/selectors/invalidation/sheet-attribute-selector.html`
- `external/wpt/css/selectors/invalidation/media-loading-pseudo-classes-in-has.sub.html`
- `external/wpt/css/selectors/invalidation/input-in-range-with-disabled.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-multiple-document-elements.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree-002.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute-xml.xhtml`
- `external/wpt/css/selectors/invalidation/nth-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/nth-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-complex.html`
- `external/wpt/css/selectors/invalidation/class-id-attr.html`
- `external/wpt/css/selectors/invalidation/user-action-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/host-context-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-has.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-in-sibling-position.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-document-element.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo.html`
- `external/wpt/css/selectors/invalidation/hover-active-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/part-dir.html`
- `external/wpt/css/selectors/invalidation/has-sibling.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/attribute.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-003-crash.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-first-in-sibling-chain.html`
- `external/wpt/css/selectors/invalidation/has-sibling-propagation.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/has-in-parent-position.html`
- `external/wpt/css/selectors/invalidation/not-002.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/is.html`
- `external/wpt/css/selectors/invalidation/has-sibling-insertion-removal.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-003.html`
- `external/wpt/css/selectors/invalidation/input-in-range-disabled-crash.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-001-crash.html`
- `external/wpt/css/selectors/invalidation/media-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/modal-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/location-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class.html`
- `external/wpt/css/selectors/invalidation/part-pseudo.html`
- `external/wpt/css/selectors/invalidation/negated-last-of-type-invalidation.html`
- `external/wpt/css/selectors/invalidation/attribute-or-elemental-selectors-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-subject-position.html`
- `external/wpt/css/selectors/invalidation/subject-has-invalidation-with-display-none-anchor-element.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/dir-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/defined.html`
- `external/wpt/css/selectors/invalidation/has-with-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/first-child-last-child.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-checked.html`
- `external/wpt/css/selectors/invalidation/has-with-not.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr-largedom.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-is.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-xhtml.xhtml`
- `external/wpt/css/selectors/invalidation/user-valid-user-invalid.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-for-wiping-an-element.html`
- `external/wpt/css/selectors/invalidation/enabled-disabled.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has-display-none.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/input-in-range-in-has-with-readonly.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/attribute-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-001.html`
- `external/wpt/css/selectors/invalidation/has-append-first-node.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo-and-never-matching.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree.html`
- `external/wpt/css/selectors/invalidation/not-001.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/has-in-adjacent-position.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child-sibling-remove.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-headingoffset.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-has.html`
- `external/wpt/css/selectors/invalidation/has-pseudoclass-only.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/target-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-002.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/has-css-nesting-shared.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class.html`
- `external/wpt/css/selectors/invalidation/input-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/sibling.html`
- `external/wpt/css/selectors/invalidation/fullscreen-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/defined-in-has.html`
- `external/wpt/css/selectors/invalidation/host-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/selectorText-dynamic-001.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-is-child-combinator.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/open-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-after-removing-non-first-element.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-001.html`
- `external/wpt/css/selectors/invalidation/has-in-is-non-subject-compound.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-is.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-slot-reassignment.html`
- `external/wpt/css/selectors/invalidation/quirks-mode-stylesheet-dynamic-add-001.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/has-shared-argument-multiple-rules.html`
- `external/wpt/css/selectors/invalidation/has-side-effect.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/any-link-pseudo.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-child-changes.html`
- `external/wpt/css/selectors/invalidation/negated-has-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/part-lang.html`
- `external/wpt/css/selectors/invalidation/input-children-changed.html`
- `external/wpt/css/selectors/invalidation/typed-child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `wpt_internal/tabs-element/reftests/styled-vertical.html`
- `wpt_internal/tabs-element/reftests/styled-strip.html`
- `wpt_internal/tabs-element/parsing.html`

</details>

### Regressions: Passed

386 tests ran as expected (385 passed, 1 didn't), 3 didn't: 3 of them also fail without the feature.

Ran 2026-12-24 13:22 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 1.9 minutes.

397 tests: 385 passed, 8 skipped, 1 expected failure, 3 known failures.

#### Didn't pass or didn't run

- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-toggle-source.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] ToggleEvent.source on &lt;dialog&gt; elements: open with button, close with light dismiss.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-light-dismiss-drag.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Dialog should not light dismiss when clicking inside the dialog and dragging outside of it.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-corner-cases.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Pressing escape, when focusin calls showModal, modeless
    assert_equals: Dialog should respond to ESC expected true but got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-label-element/proxy-modifier-click-to-associated-element.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] label with for attribute should proxy click events to the associated element on shift click
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] label with for attribute should proxy click events to the associated element on alt click
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] label with for attribute should proxy click events to the associated element on meta click
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/interactive-elements/commands/legend/focusable-legend-sibling-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/interactive-elements/commands/legend/focusable-legend-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/interactive-elements/commands/legend/no-fieldset-parent-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/interactive-elements/commands/legend/label-sibling-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/interactive-elements/commands/legend/first-input-inside-legend-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/interactive-elements/commands/legend/input-outside-fieldset-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/interactive-elements/commands/legend/first-input-after-legend-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/interactive-elements/commands/legend/first-input-before-legend-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>385 passed</summary>

- `external/wpt/html/semantics/interactive-elements/commands/option/option-accesskey-dirtiness.html`
- `external/wpt/html/semantics/interactive-elements/commands/option/option-accesskey.html`
- `external/wpt/html/semantics/interactive-elements/contextmenu-historical.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-top-layer-elements-in-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute-dynamic-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-details-element-fragment.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/closed-details-layout-apis.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-keyboard-activation.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/modified-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-summary-change-after-rendering.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-window-find-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source-commandfor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-add-summary.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-cq-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-name-exclusivity-fragment-insertion.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-findstring-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-content-user-modify.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggleEvent.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-ax-slot-recalc-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-summary-element/anchor-with-inline-element.html`
- `external/wpt/html/semantics/interactive-elements/the-summary-element/anchor-without-link.html`
- `external/wpt/html/semantics/interactive-elements/the-summary-element/summary-untrusted-key-event.html`
- `external/wpt/html/semantics/interactive-elements/the-summary-element/activation-behavior.html`
- `external/wpt/html/semantics/interactive-elements/the-summary-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-summary-element/interactive-content.html`
- `external/wpt/html/semantics/interactive-elements/the-summary-element/click-behavior-optional.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-stacking-dynamic.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/simulated-click-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open-movebefore-setup.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/show-modal-focusing-steps.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/default-color.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-2-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-show-stacked.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-overlay-re-add-during-transition.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-keydown-preventDefault.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-opacity.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-overlay.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-table-column.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-receives-element-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/fixed-position-child-with-fo-ancestor.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dont-share-style-to-top-layer.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-not-in-tree-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open-add-closedby-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-replaced-renderer.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-start-open.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-overflow-scroll.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-enabled.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focusing-steps-disconnected.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focus-shadow.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/non-modal-dialog-does-not-block-mouse-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-popover-closedby-simple.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-3.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-node-is-unfocusable.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-6-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-3-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/popover-dialog-does-not-block-mouse-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/non-modal-dialog-layout.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-return-value.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focusability.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/fixed-position-child-with-will-change-ancestor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/remove-dialog-should-unblock-document.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-5-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-ancestor-is-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focus-previous-outside.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-canceling.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-does-not-match-disabled-selector.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/element-removed-from-top-layer-has-original-position.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/form-submit-dialog-shadow.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-active-document.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-cancel-with-select.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-light-dismiss-touch.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closewatcher-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open-pseudo-invalidation.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-form-submission.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-containing-block.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-display-contents.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-in-flow.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/submit-dialog-close-event.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-set-open-twice-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/non-modal-canceling.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-cancel-preventDefault.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-dynamic-style-change.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-stacking.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open-2.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-nesting.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-selection.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/closed-dialog-does-not-block-mouse-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-stacking-correct-order-remove-readd.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-autofocus.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-overflow-hidden.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/fixed-position-child-with-transformed-ancestor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-no-throw-requested-state.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/showmodal-shadow-sibling-frame-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-iframe.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-popover-overlay.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-backdrop-opacity.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-focus-in-frames.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-setup-cleanup-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-sibling.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-autofocus-just-once.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close-via-attribute.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-node-is-not-highlighted.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/focus-previous-iframe.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-cancel-with-input.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/synthetic-click-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-popover-closedby-complex.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-audio-video-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-showModal-remove.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-backdrop.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-clip.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-dynamic-display-none.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/focus-after-close.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/toggle-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-node-is-unselectable.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-position-relative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-inherits.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close-focus-no-previous.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inertness-with-modal-dialogs-and-iframes.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-position-static.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focus-shadow-double-nested.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-object.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/removed-element-is-removed-from-top-layer.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-descendant-selector.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-inlines.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-transform.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/multiple-centered-dialogs.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-svg-hittest.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-remove-open-attr-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close-event-async.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-node-is-uneditable.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-visibility-hidden.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-generated-content.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-removal-invalidates-ua-styles.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-mask.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-bounds-clicking.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-synthetic-keydown.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-remove-popover-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-autofocus-multiple-times.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-slotted-host-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-closedby.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-display-none.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-recurse.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-form-submission-unusual.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/inert-label-focus.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-filter.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-4-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focusing-steps-inert.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-parent-overflow-clip.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-close-event.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-requestclose-2.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/centering.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialogs-with-no-backdrop.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/child-sequential-focus.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-showModal-inert-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/fixed-position-child-with-contain-ancestor.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-backdrop-remove-add-ordering.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-closedby-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-open.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-cancel-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/top-layer-position.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-focusing-steps-prevent-autofocus.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/abspos-dialog-layout.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-scroll-height.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-light-dismiss-pointer-capture.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-insert-disconnected-node-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/modal-dialog-blocks-mouse-events.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/dialog-showModal.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/showmodal-in-shadow-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-dialog-element/backdrop-stacking-order.html`
- `external/wpt/html/semantics/forms/the-label-element/control-active-with-multiple-clicks.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-noninteractive-labelable-content.html`
- `external/wpt/html/semantics/forms/the-label-element/labels-live-attribute-changes.html`
- `external/wpt/html/semantics/forms/the-label-element/move-label-into-form-and-then-move-form-into-ancestor-crash.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-interactive-content.html`
- `external/wpt/html/semantics/forms/the-label-element/label-forwarded-click-pointer-properties.html`
- `external/wpt/html/semantics/forms/the-label-element/forward-focus-to-associated-element.html`
- `external/wpt/html/semantics/forms/the-label-element/move-form-associated-element-into-label-crash.html`
- `external/wpt/html/semantics/forms/the-label-element/clicking-noninteractive-unlabelable-content.html`
- `external/wpt/html/semantics/forms/the-label-element/label-inside-anchor.html`
- `external/wpt/html/semantics/forms/the-label-element/label-attributes.sub.html`
- `external/wpt/html/semantics/forms/the-label-element/labels-live-label-removal.html`
- `external/wpt/html/semantics/forms/the-label-element/labelable-elements.html`
- `external/wpt/html/semantics/forms/the-label-element/proxy-click-to-associated-element.html`
- `external/wpt/html/semantics/forms/the-label-element/disabled-labeled-control.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/focus-changes-after-scroll-to-fragment.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-position-vertical-rl.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-position-inline-nearest.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-frag-non-utf8-encoded-document.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/html-fragment-in-svg-foreign-object-scrolls-ancestors.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/002.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/003.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/embedded-svg-document-fragment-does-not-scroll-parent.tentative.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-position-vertical-lr.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-anchor-name-quirks-case.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/005.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-restore-on-reload-non-ascii-fragment.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-anchor-name.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/forward-triggers-hashchange.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-frag-percent-encoded.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-top.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-fragid-from-link-is-synchronous.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/target-pseudo-after-reinsertion.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/001.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-to-id-top.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/004.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/scroll-position.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/006.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/embedded-svg-document-fragment-does-not-scroll-svg-document.tentative.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/007.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/fragment-and-encoding-2.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/target-pseudo-after-adoption.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/fragment-and-encoding.html`
- `external/wpt/html/browsers/browsing-the-web/scroll-to-fragid/replacement-enabled.html`
- `external/wpt/css/selectors/invalidation/any-link-pseudo.html`
- `external/wpt/css/selectors/invalidation/crashtests/nth-child-of-attribute-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/has-pseudoclass-only-crash.html`
- `external/wpt/css/selectors/invalidation/focus-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-001.html`
- `external/wpt/css/selectors/invalidation/has-pseudoclass-only.html`
- `external/wpt/css/selectors/invalidation/has-unstyled.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-headingoffset.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-hover.html`
- `external/wpt/css/selectors/invalidation/has-in-parent-position.html`
- `external/wpt/css/selectors/invalidation/nth-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/fullscreen-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/hover-active-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/defined-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/has-non-identifying-compound-insertion.html`
- `external/wpt/css/selectors/invalidation/media-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/enabled-disabled.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-for-wiping-an-element.html`
- `external/wpt/css/selectors/invalidation/attribute-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-in-sibling-position.html`
- `external/wpt/css/selectors/invalidation/has-with-is-child-combinator.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-xhtml.xhtml`
- `external/wpt/css/selectors/invalidation/has-in-adjacent-position.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-complex.html`
- `external/wpt/css/selectors/invalidation/has-shared-argument-multiple-rules.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class.html`
- `external/wpt/css/selectors/invalidation/subject-has-invalidation-with-display-none-anchor-element.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child-sibling-remove.html`
- `external/wpt/css/selectors/invalidation/input-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-first-in-sibling-chain.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-003.html`
- `external/wpt/css/selectors/invalidation/sheet-attribute-selector.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-multiple-document-elements.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has-display-none.html`
- `external/wpt/css/selectors/invalidation/dir-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-css-nesting-shared.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-003-crash.html`
- `external/wpt/css/selectors/invalidation/media-loading-pseudo-classes-in-has.sub.html`
- `external/wpt/css/selectors/invalidation/input-in-range-disabled-crash.html`
- `external/wpt/css/selectors/invalidation/input-in-range-with-disabled.html`
- `external/wpt/css/selectors/invalidation/negated-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/first-child-last-child.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child.html`
- `external/wpt/css/selectors/invalidation/part-dir.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute-xml.xhtml`
- `external/wpt/css/selectors/invalidation/modal-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/not-002.html`
- `external/wpt/css/selectors/invalidation/has-with-not.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-is.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-last-of-type-invalidation.html`
- `external/wpt/css/selectors/invalidation/host-context-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-in-ancestor-position.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-child-changes.html`
- `external/wpt/css/selectors/invalidation/negated-first-of-type-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-002-crash.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/user-action-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/any-link-attribute-removal.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-subject-position.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/negated-nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/option-disabled-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/negated-has-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/has-with-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/not-001.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/part-pseudo.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class.html`
- `external/wpt/css/selectors/invalidation/selectorText-dynamic-001.html`
- `external/wpt/css/selectors/invalidation/class-id-attr.html`
- `external/wpt/css/selectors/invalidation/is.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element-subject-child-mutation.html`
- `external/wpt/css/selectors/invalidation/part-lang.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree.html`
- `external/wpt/css/selectors/invalidation/sibling.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-has.html`
- `external/wpt/css/selectors/invalidation/has-side-effect.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/placeholder-shown.html`
- `external/wpt/css/selectors/invalidation/has-in-is-non-subject-compound.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/input-in-range-in-has-with-readonly.html`
- `external/wpt/css/selectors/invalidation/quirks-mode-stylesheet-dynamic-add-001.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-002.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/user-valid-user-invalid.html`
- `external/wpt/css/selectors/invalidation/target-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/has-append-first-node.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-is.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/host-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-document-element.html`
- `external/wpt/css/selectors/invalidation/state-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/negated-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/has-sibling-propagation.html`
- `external/wpt/css/selectors/invalidation/nth-of-namespace-class-invalidation-crash.html`
- `external/wpt/css/selectors/invalidation/attribute-or-elemental-selectors-in-has.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-slot-reassignment.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-001-crash.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-checked.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo-and-never-matching.html`
- `external/wpt/css/selectors/invalidation/open-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/location-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-004.html`
- `external/wpt/css/selectors/invalidation/has-sibling-insertion-removal.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-002.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-has.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-001.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/defined.html`
- `external/wpt/css/selectors/invalidation/child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-complexity.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree-002.html`
- `external/wpt/css/selectors/invalidation/has-sibling.html`
- `external/wpt/css/selectors/invalidation/typed-child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/input-children-changed.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/where.html`
- `external/wpt/css/selectors/invalidation/id-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/attribute.html`
- `external/wpt/css/selectors/invalidation/nth-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr-largedom.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-after-removing-non-first-element.html`

</details>

### Performance: Passed

- blink_perf.dom -0.4% overall (slowest story deep_tree_clonenode_html_1 4.9%); blink_perf.css 1.9% overall (slowest story MixinInvalidationManyShadows_html_1 144.6%).
- Medians of 3 rounds on a shared PC; fails above 10%.
- Cut short so the full build could start: blink_perf.dom ran all 3 rounds, blink_perf.css only 1 round each way.

Ran 2026-12-24 13:22 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 90.7 minutes.

166 stories: 153 passed, 13 slower.

#### Didn't pass or didn't run

- `blink_perf.css/MixinInvalidationManyShadows_html_1 (StyleSheetCollection::updateMixins)`: **slower** (77.4%). More than 10% slower with the feature on.
- `blink_perf.css/LoadBootstrapBlog_html_1 (CSSParserImpl::parseStyleSheet.parse)`: **slower** (16.7%). More than 10% slower with the feature on.
- `blink_perf.css/ChangeStyleUniversalSelector_html_1 (Document::updateStyle)`: **slower** (24.8%). More than 10% slower with the feature on.
- `blink_perf.css/LoadBootstrapBlog_html_1 (Document::recalcStyle)`: **slower** (14.5%). More than 10% slower with the feature on.
- `blink_perf.css/ScrollbarPseudoSelector_html_1 (ScrollbarPseudoSelector)`: **slower** (33.3%). More than 10% slower with the feature on.
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (Document::updateStyle)`: **slower** (20.7%). More than 10% slower with the feature on.
- `blink_perf.css/LoadBootstrapBlog_html_1 (Document::updateStyle)`: **slower** (13.2%). More than 10% slower with the feature on.
- `blink_perf.css/ChangeStyleChildClassSelector_html_1 (Document::updateStyle)`: **slower** (17.9%). More than 10% slower with the feature on.
- `blink_perf.css/ChangeStyleUniversalSelector_html_1 (Document::recalcStyle)`: **slower** (24.9%). More than 10% slower with the feature on.
- `blink_perf.css/ChangeStyleChildClassSelector_html_1 (Document::recalcStyle)`: **slower** (18.2%). More than 10% slower with the feature on.
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (Document::recalcStyle)`: **slower** (20.8%). More than 10% slower with the feature on.
- `blink_perf.css/ChangeStyleUniversalSelector_html_1 (ChangeStyleUniversalSelector)`: **slower** (25.3%). More than 10% slower with the feature on.
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (StyleEngine::invalidateMixinDependentTreeScopes)`: **slower** (144.6%). More than 10% slower with the feature on.

<details markdown="1"><summary>153 passed</summary>

- `blink_perf.dom/select_single_remove_html_1 (select-single-remove)` (-4.5%)
- `blink_perf.dom/range_get_client_rects_deep_tree_html_1 (range-get-client-rects-deep-tree)` (2.4%)
- `blink_perf.dom/customizable_select_single_remove_html_1 (customizable-select-single-remove)` (0.7%)
- `blink_perf.dom/custom_element_default_style_html_1 (custom-element-default-style)` (-1.6%)
- `blink_perf.dom/clone_node_containing_form_elements_inserted_into_collection_html_1 (clone-node-containing-form-elements-inserted-into-collection)` (0.5%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_connected_html_1 (child-list-mutation-with-unrelated-observer-connected)` (3.6%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_html_1 (child-list-mutation-with-unrelated-observer)` (2.7%)
- `blink_perf.dom/range_select_node_html_1 (range-select-node)` (-0.2%)
- `blink_perf.dom/deep_tree_clonenode_html_1 (deep-tree-clonenode)` (4.9%)
- `blink_perf.dom/replace_text_with_dir_auto_html_1 (replace-text-with-dir-auto)` (-3%)
- `blink_perf.dom/modify_element_title_html_1 (modify-element-title)` (-0.1%)
- `blink_perf.dom/select_open_picker_html_1 (select-open-picker)` (-0.8%)
- `blink_perf.dom/modify_element_classname_html_1 (modify-element-classname)` (-1.4%)
- `blink_perf.dom/insert_text_with_dir_auto_html_1 (insert-text-with-dir-auto)` (1.1%)
- `blink_perf.dom/remove_text_nodes_under_subtree_observer_html_1 (remove-text-nodes-under-subtree-observer)` (-2.1%)
- `blink_perf.dom/modify_element_id_html_1 (modify-element-id)` (-1.9%)
- `blink_perf.dom/select_single_add_html_1 (select-single-add)` (-3.2%)
- `blink_perf.dom/custom_element_default_style_with_shadow_html_1 (custom-element-default-style-with-shadow)` (0.2%)
- `blink_perf.dom/customizable_select_single_add_html_1 (customizable-select-single-add)` (-0.8%)
- `blink_perf.dom/long_sibling_list_html_1 (long-sibling-list)` (-1.1%)
- `blink_perf.dom/select_multiple_add_html_1 (select-multiple-add)` (-3.4%)
- `blink_perf.css/ChangeStyleMultipleClassSelector_html_1 (ChangeStyleMultipleClassSelector)` (0.4%)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (Document::updateStyle)` (2.4%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (Document::recalcStyle)` (3.5%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (ChangeStyleSinglePseudoSelector)` (-4.6%)
- `blink_perf.css/ChangeStyleChildElementSelectors_html_1 (ChangeStyleChildElementSelectors)` (-0.8%)
- `blink_perf.css/ChangeStyleUnrelatedAttributeSelector_html_1 (ChangeStyleUnrelatedAttributeSelector)` (1.7%)
- `blink_perf.css/HasDescendantInvalidation_html_1 (HasDescendantInvalidation)` (-0%)
- `blink_perf.css/AtScope_html_1 (AtScope)` (-7.2%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (Document::recalcStyle)` (-1.6%)
- `blink_perf.css/ChangeStyleUnrelatedAttributeSelector_html_1 (Document::recalcStyle)` (1.6%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (StyleSheetContents::rebuildRuleSetForMixins)` (2.1%)
- `blink_perf.css/ChangeStyleSingleClassSelector_html_1 (ChangeStyleSingleClassSelector)` (-1.2%)
- `blink_perf.css/ChangeStyleShallowTree_html_1 (Document::recalcStyle)` (0%)
- `blink_perf.css/ChangeStyleShallowTree_html_1 (ChangeStyleShallowTree)` (-0.2%)
- `blink_perf.css/CustomPropertiesIdenticalSets_html_1 (CustomPropertiesIdenticalSets)` (-1.4%)
- `blink_perf.css/ImplicitAtScope_html_1 (ImplicitAtScope)` (0.4%)
- `blink_perf.css/ChangeStylePairOfNthChildSelector_html_1 (Document::recalcStyle)` (7%)
- `blink_perf.css/ImplicitAtScopeInsertion_html_1 (ImplicitAtScopeInsertion)` (2.1%)
- `blink_perf.css/ChangeStyleNewRuleInExistingStylesheet_html_1 (ChangeStyleNewRuleInExistingStylesheet)` (-0%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (LoadSemanticPageExample)` (4%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (MixinInvalidationManyShadows)` (0.9%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (Document::rebuildLayoutTree)` (-1%)
- `blink_perf.css/CustomPropertiesNonRootInheritance_html_1 (CustomPropertiesNonRootInheritance)` (-0.1%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (Document::rebuildLayoutTree)` (-2.1%)
- `blink_perf.css/ChangeStyleElementSelector_html_1 (Document::recalcStyle)` (2.9%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (Document::recalcStyle)` (3.2%)
- `blink_perf.css/ModifySelectorText_html_1 (ModifySelectorText)` (1.9%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (Document::updateStyle)` (-2%)
- `blink_perf.css/HasDescendantInAncestorPositionInvalidation_html_1 (HasDescendantInAncestorPositionInvalidation)` (-0%)
- `blink_perf.css/ExplicitInheritance_html_1 (ExplicitInheritance)` (-10.9%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (Document::updateStyle)` (3.2%)
- `blink_perf.css/CustomPropertiesDependency_html_1 (CustomPropertiesDependency)` (-0.8%)
- `blink_perf.css/NestingIdentKnownProperty_html_1 (NestingIdentKnownProperty)` (-9.9%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeSelector_html_1 (Document::updateStyle)` (-14.6%)
- `blink_perf.css/ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector_html_1 (Document::recalcStyle)` (1.4%)
- `blink_perf.css/SelectorCountScaling_html_1 (SelectorCountScaling)` (1.4%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (Document::updateStyle)` (-7.1%)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (Document::recalcStyle)` (2.5%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (StyleSheetCollection::updateMixins)` (8.3%)
- `blink_perf.css/ChangeStyleMultipleClassSelector_html_1 (Document::updateStyle)` (-0.7%)
- `blink_perf.css/MixinUnrelatedStyleChange_html_1 (StyleSheetCollection::updateMixins)` (6.7%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (Document::recalcStyle)` (-24.8%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (Document::recalcStyle)` (-2.6%)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (ChangeStyleGrandChildElementSelector)` (4.1%)
- `blink_perf.css/ChangeStylePairOfNthChildSelector_html_1 (ChangeStylePairOfNthChildSelector)` (1.4%)
- `blink_perf.css/CustomPropertiesCascade_html_1 (CustomPropertiesCascade)` (0.3%)
- `blink_perf.css/CustomPropertiesPendingSubstitution_html_1 (CustomPropertiesPendingSubstitution)` (1.3%)
- `blink_perf.css/HasDescendantInvalidationWith1NonMatchingHasRule_html_1 (HasDescendantInvalidationWith1NonMatchingHasRule)` (0.2%)
- `blink_perf.css/ChangeStyleElementSelector_html_1 (Document::updateStyle)` (3.1%)
- `blink_perf.css/ImplicitAtScopeMatching_html_1 (ImplicitAtScopeMatching)` (-1%)
- `blink_perf.css/ClassDescendantSelector_html_1 (ClassDescendantSelector)` (0.4%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (Document::rebuildLayoutTree)` (0.6%)
- `blink_perf.css/NestingIdentInvalidValue_html_1 (NestingIdentInvalidValue)` (0.3%)
- `blink_perf.css/ChangeStyleNewRuleInExistingStylesheet_html_1 (Document::updateStyle)` (-3.4%)
- `blink_perf.css/CustomPropertiesLargeRootSet_html_1 (CustomPropertiesLargeRootSet)` (-1.8%)
- `blink_perf.css/HasSiblingInvalidation_html_1 (HasSiblingInvalidation)` (-0.2%)
- `blink_perf.css/ClassInvalidation_html_1 (ClassInvalidation)` (-0.8%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeSelector_html_1 (ChangeStyleQualifiedDataAttributeSelector)` (-1.5%)
- `blink_perf.css/HasInvalidationFiltering_html_1 (HasInvalidationFiltering)` (-0.2%)
- `blink_perf.css/CSSQuotesCreate_html_1 (CSSQuotesCreate)` (-17.9%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (Document::recalcStyle)` (-8.2%)
- `blink_perf.css/BigContainerQuery_html_1 (BigContainerQuery)` (-2.4%)
- `blink_perf.css/ChangeStyleCSSVariableRecalc_html_1 (ChangeStyleCSSVariableRecalc)` (-0.3%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeSelector_html_1 (Document::recalcStyle)` (1.1%)
- `blink_perf.css/CSSCountersReversedCreate3_html_1 (CSSCountersReversedCreate3)` (0.7%)
- `blink_perf.css/HasDescendantInvalidationWithoutNonMatchingHasRule_html_1 (HasDescendantInvalidationWithoutNonMatchingHasRule)` (0.6%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (ChangeStyleUnqualifiedDataAttributeWithValueSelector)` (0.8%)
- `blink_perf.css/AttributeDescendantSelector_html_1 (AttributeDescendantSelector)` (-1.3%)
- `blink_perf.css/ChangeStyleChildElementSelectors_html_1 (Document::recalcStyle)` (-1.6%)
- `blink_perf.css/ChangeStylePartialAttributeMatchingSelector_html_1 (Document::recalcStyle)` (1.7%)
- `blink_perf.css/CustomPropertiesRootInheritance_html_1 (CustomPropertiesRootInheritance)` (-0.6%)
- `blink_perf.css/ChangeStylePairOfNthChildSelector_html_1 (Document::updateStyle)` (8.4%)
- `blink_perf.css/CSSPropertyUpdateValue_html_1 (CSSPropertyUpdateValue)` (-0.9%)
- `blink_perf.css/PseudoClassSelectors_html_1 (PseudoClassSelectors)` (1%)
- `blink_perf.css/MixinUnrelatedStyleChange_html_1 (MixinUnrelatedStyleChange)` (0.9%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (Document::rebuildLayoutTree)` (1.8%)
- `blink_perf.css/ChangeStyleShallowTree_html_1 (Document::updateStyle)` (-1.7%)
- `blink_perf.css/ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector_html_1 (Document::updateStyle)` (1.4%)
- `blink_perf.css/ChangeStyleSingleNthChildSelector_html_1 (ChangeStyleSingleNthChildSelector)` (1.5%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (ChangeStyleQualifiedDataAttributeWithValueSelector)` (3.8%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (MixinInvalidationOneShadow)` (1%)
- `blink_perf.css/ChangeStyleMultipleClassSelector_html_1 (Document::recalcStyle)` (-0.6%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (Document::updateStyle)` (3.6%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (Document::updateStyle)` (1.8%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeSelector_html_1 (Document::recalcStyle)` (-14.5%)
- `blink_perf.css/ChangeStylePartialAttributeMatchingSelector_html_1 (ChangeStylePartialAttributeMatchingSelector)` (2.5%)
- `blink_perf.css/CSSLogicalDirection_html_1 (CSSLogicalDirection)` (0.8%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (HighlightInheritanceSelected)` (-1.8%)
- `blink_perf.css/AtScopeInsertion_html_1 (AtScopeInsertion)` (-27.3%)
- `blink_perf.css/ImplicitScopeShared_html_1 (ImplicitScopeShared)` (2.1%)
- `blink_perf.css/ChangeStyleSingleClassSelector_html_1 (Document::updateStyle)` (-1.2%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (LoadMaterializeStarterPage)` (8%)
- `blink_perf.css/NamedContainerLookup_html_1 (NamedContainerLookup)` (-5.7%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (Document::recalcStyle)` (1.7%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (CSSParserImpl::parseStyleSheet.parse)` (-0.3%)
- `blink_perf.css/CustomPropertiesVarAlias_html_1 (CustomPropertiesVarAlias)` (-5.1%)
- `blink_perf.css/ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector_html_1 (ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector)` (1.2%)
- `blink_perf.css/ChangeStyleChildClassSelector_html_1 (ChangeStyleChildClassSelector)` (2.1%)
- `blink_perf.css/NestingIdentNonProperty_html_1 (NestingIdentNonProperty)` (3.1%)
- `blink_perf.css/CSSPropertySetterGetter_html_1 (CSSPropertySetterGetter)` (0.9%)
- `blink_perf.css/ChangeStyleUnrelatedAttributeSelector_html_1 (Document::updateStyle)` (-0.3%)
- `blink_perf.css/ChangeStyleCustomPropertyDeclaration_html_1 (ChangeStyleCustomPropertyDeclaration)` (-2%)
- `blink_perf.css/FocusUpdate_html_1 (FocusUpdate)` (-0.4%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (Document::recalcStyle)` (-5.9%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeSelector_html_1 (ChangeStyleUnqualifiedDataAttributeSelector)` (4.4%)
- `blink_perf.css/HasSiblingDescendantInvalidationAllSubjects_html_1 (HasSiblingDescendantInvalidationAllSubjects)` (-1.1%)
- `blink_perf.css/CSSCountersReversedCreate2_html_1 (CSSCountersReversedCreate2)` (0.5%)
- `blink_perf.css/ChangeStyleSingleNthChildSelector_html_1 (Document::updateStyle)` (1.4%)
- `blink_perf.css/HasSiblingInvalidationAllSubjects_html_1 (HasSiblingInvalidationAllSubjects)` (-1.2%)
- `blink_perf.css/ChangeStyleSingleNthChildSelector_html_1 (Document::recalcStyle)` (1.3%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (CSSParserImpl::parseStyleSheet.parse)` (3.5%)
- `blink_perf.css/ChangeStylePartialAttributeMatchingSelector_html_1 (Document::updateStyle)` (1.8%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeSelector_html_1 (Document::updateStyle)` (1.3%)
- `blink_perf.css/HasSiblingDescendantInvalidation_html_1 (HasSiblingDescendantInvalidation)` (-0.7%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (ChangeStyleNestedPseudoSelector)` (-7.5%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (LocalFrameView::RunPaintLifecyclePhase)` (-0.7%)
- `blink_perf.css/ChangeStyleElementSelector_html_1 (ChangeStyleElementSelector)` (1.6%)
- `blink_perf.css/AtScopeAncestor_html_1 (AtScopeAncestor)` (-0.2%)
- `blink_perf.css/CSSCountersReversedCreate1_html_1 (CSSCountersReversedCreate1)` (-0.4%)
- `blink_perf.css/CSSPropertySetterGetterMethods_html_1 (CSSPropertySetterGetterMethods)` (0.1%)
- `blink_perf.css/NestingIdentLeadingBraces_html_1 (NestingIdentLeadingBraces)` (4.9%)
- `blink_perf.css/HighlightInheritanceRecalc_html_1 (HighlightInheritanceRecalc)` (-1%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (StyleSheetContents::rebuildRuleSetForMixins)` (0.7%)
- `blink_perf.css/ChangeStyleSingleClassSelector_html_1 (Document::recalcStyle)` (-1.2%)
- `blink_perf.css/CSSCountersCreate_html_1 (CSSCountersCreate)` (-0.3%)
- `blink_perf.css/HasDescendantInvalidationAllSubjects_html_1 (HasDescendantInvalidationAllSubjects)` (-0.5%)
- `blink_perf.css/HasDescendantInvalidationMultipleSubjects_html_1 (HasDescendantInvalidationMultipleSubjects)` (0.3%)
- `blink_perf.css/ChangeStyleChildElementSelectors_html_1 (Document::updateStyle)` (-1.6%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (LoadBootstrapBlog)` (10%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (StyleEngine::invalidateMixinDependentTreeScopes)` (2.1%)
- `blink_perf.css/HasDescendantInvalidationWithMultipleNonMatchingHasRules_html_1 (HasDescendantInvalidationWithMultipleNonMatchingHasRules)` (-0.3%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (Document::updateStyle)` (-2.6%)

</details>

### Security review: Not passed

- Renderer-only DOM, style, layout, focus and accessibility code: no new IPC, no parsing of untrusted bytes, nothing cross-origin.
- GC objects are held with `Member<>` and traced (last selected tab, pending ToggleEvent, the ::tab-list div and the slots of both UA shadow roots); the toggle task binds WrapPersistent(this) and is cancelled by replacing its TaskHandle, as details does.
- Script runs only from events dispatched outside style and layout.
- New UA shadow roots on tabs and tab use manual slot assignment like details; ManuallyAssignSlots reads only DOM children and the parent, and the tab marks its shadow root for assignment recalc on parent changes.
- Not ok because of the layout reparenting, which no Blink code does for slotted elements and which hasn't been built or run under ASan: the label slot's content is attached under the ::tab-list box (LayoutTreeBuilderTraversal::LayoutParent/NextSiblingLayoutObject, Element::AttachLayoutTree), and other siblings skip those boxes.
- If any path inserts a label box next to a sibling with another parent, or keeps a stale LayoutObject pointer, it is a memory-safety bug.
- Known detach-order risk: when the tabs element detaches, the ::tab-list box is destroyed before the labels detach, so their boxes are freed by LayoutObjectChildList::DestroyLeftoverChildren (which clears each node's LayoutObject pointer) rather than by their own DetachLayoutTree.
- A ::tab-list reattach on its own is prevented by marking the whole tabs element for reattach from Node::SetNeedsReattachLayoutTree.
- The FocusController wrapper (Tab/Shift+Tab only) re-runs the existing scope searches from a different start element; every loop moves strictly forward or backward, so it can't loop forever, and it only returns elements the searches found or tab labels and tabs of the same tabs element.
- The panel stop returns FocusableState::kKeyboardFocusableScroller with IsKeyboardFocusableSlow overridden so the scroller code never runs; whether it is a stop is a flat-tree walk of the panel slot calling IsKeyboardFocusableSlow, which may update style and layout unless the caller passes a no-update behavior.
- With the feature off the tags create HTMLUnknownElement, ::tab-list and ::tab-panel don't parse, every new branch checks RuntimeEnabledFeatures::TabsElementEnabled(), and tabs.css is never loaded, so behavior is unchanged.
- Independent review of the parser, reveal and keydown changes: ok.
- The parser changes apply only when TabsElement is on; with the flag off the tag lookup returns kUnknown and parsing is unchanged.
- Revealing a closed tab for find-in-page or a fragment link checks again, after any beforematch script runs, that the tab is still a closed tab of a tabs element, so script that moves or opens it can't make the browser open the wrong tab.

Ran 2026-12-24 13:22 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Not passed**: 51/54 proposal tests; web_tests: 5 tests ran as expected, 3 didn't: New failures: wpt_internal/tabs-element/keyboard.html, wpt_internal/tabs-element/rendering.html, wpt_internal/tabs-element/accessibility.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/tabs-element`.

Ran 2026-12-18 05:37 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.6 minutes.

15 tests: 10 passed, 5 failed.

### Didn't pass or didn't run

- `tabs-element/tests/accessibility.html`: **failed** (1/3 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the open tab is a tabpanel named by its label
  assert_equals: role expected &quot;tabpanel&quot; but got &quot;generic&quot;
  FAIL  a tab without a label gets one from the browser
  assert_equals: the label the browser provides expected &quot;Tab 2&quot; but got &quot;&quot;</pre>

  </details>
- `tabs-element/tests/rendering.html`: **failed** (5/6 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  ::tab-list and ::tab-panel are supported selectors
  assert_true: ::tab-list expected true got false</pre>

  </details>
- `wpt_internal/tabs-element/keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Tab from the label goes into the open panel
    assert_equals: the link in the open panel expected Element node &lt;a href=&quot;#x&quot; id=&quot;link&quot;&gt;Link&lt;/a&gt; but got Element node &lt;button id=&quot;after&quot;&gt;After&lt;/button&gt;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tabs-element/rendering.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] ::tab-list and ::tab-panel are supported selectors
    assert_true: ::tab-list expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tabs-element/accessibility.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the open tab is a tabpanel named by its label
    assert_equals: role expected &quot;tabpanel&quot; but got &quot;generic&quot;
  [FAIL] a tab without a label gets one from the browser
    assert_equals: the label the browser provides expected &quot;Tab 2&quot; but got &quot;&quot;
  Harness: the test ran to completion.</pre>

  </details>

<details markdown="1"><summary>10 passed</summary>

- `tabs-element/tests/events.html` (12/12 subtests)
- `tabs-element/tests/idl.html` (10/10 subtests)
- `tabs-element/tests/keyboard.html` (14/14 subtests)
- `tabs-element/tests/revealing.html` (4/4 subtests)
- `tabs-element/tests/selection.html` (5/5 subtests)
- `wpt_internal/tabs-element/revealing.html`
- `wpt_internal/tabs-element/events.html`
- `wpt_internal/tabs-element/idl.html`
- `wpt_internal/tabs-element/edge-cases.html`
- `wpt_internal/tabs-element/selection.html`

</details>

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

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

- Renderer-only DOM, style and accessibility code with no new IPC, parsing of untrusted bytes or cross-origin access.
- GC objects are held with `Member<>` and traced (the last selected tab, the pending ToggleEvent); the toggle task binds WrapPersistent(this) and is cancelled by replacing its TaskHandle, as details does.
- Script runs only from events dispatched outside style and layout: toggle in a posted task, change synchronously from a user click or key in a default event handler, as select does.
- Attribute changes made during insertion (removing a duplicate open attribute) follow details' exclusivity code.
- Index arithmetic in the keyboard code works on a bounds-checked HeapVector with a non-zero count.
- With the feature off the tags create HTMLUnknownElement and the UA styles are inside @supports blink-feature(TabsElement), so behaviour is unchanged.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
