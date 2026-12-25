# The `note` element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

143/147 proposal tests; web_tests: 6 tests ran as expected, 7 didn't: New failures: wpt_internal/note-element/edge-cases.html, wpt_internal/note-element/keyboard.html, wpt_internal/note-element/interface.html, wpt_internal/note-element/rendering.html, wpt_internal/note-element/dynamic.html, wpt_internal/note-element/focus.html, wpt_internal/note-element/calls.html

Ran 2026-12-25 06:11 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

29 tests: 13 passed, 4 skipped, 12 failed.

#### Didn't pass or didn't run

- `note-element/tests/calls.html`: **failed** (16/17 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the footnote counter has the note number in the call and in the marker, and authors can restyle both
  assert_approx_equals: in the marker, the footnote counter has the value of the note number: counter(footnote, ticks) &quot;.&quot; on the third note shows &quot;iii.&quot; (#calls-and-markers) expected 37.78125 +/- 1.5 but got 33.375</pre>

  </details>
- `note-element/tests/dynamic.html`: **failed** (0/0 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>harness TIMEOUT: The runner timed out.</pre>

  </details>
- `note-element/tests/focus.html`: **failed** (0/0 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>harness TIMEOUT: The runner timed out.</pre>

  </details>
- `note-element/tests/interface.html`: **failed** (7/9 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  ::footnote-call is a pseudo-element that author style sheets can select
  assert_equals: an author rule for note::footnote-call styles the pseudo-element (#calls-and-markers, #example-call-styles) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  ::footnote-marker is a pseudo-element that author style sheets can select
  assert_equals: an author rule for note::footnote-marker styles the pseudo-element (#calls-and-markers, #example-call-styles) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(0, 0, 0)&quot;</pre>

  </details>
- `note-element/tests/keyboard.html`: **failed** (3/4 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the call goes to the footnote, and the marker comes back
  assert_true: Enter on the call scrolls to the note expected true got false</pre>

  </details>
- `wpt_internal/note-element/edge-cases.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [50668:16848:1224/213903.978:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4895] DCHECK failed: !has_ax_object_. 0x36640212b320:[DESTROYED] LayoutTextFragment (anonymous) &quot;1&quot; 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff82f4e6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff82f4c0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff82f31eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff82f31ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff82f2e956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff82f2e8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7fffcbe8d9c0+1b0]
  STDERR: 	blink_core!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7fffcbea1888+68]
  STDERR: 	blink_core!blink::LayoutObject::WillBeDestroyed [0x7fffcbe8c4b7+157]
  STDERR: 	blink_core!blink::LayoutBoxModelObject::WillBeDestroyed [0x7fffcbe3b64b+6b]
  STDERR: 	blink_core!blink::LayoutInline::WillBeDestroyed [0x7fffcbe637ba+11a]
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7fffcbe8d948+138]</pre>

  </details>
- `wpt_internal/note-element/keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the call goes to the footnote, and the marker comes back
    assert_true: Enter on the call scrolls to the note expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-element/interface.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] ::footnote-call is a pseudo-element that author style sheets can select
    assert_equals: an author rule for note::footnote-call styles the pseudo-element (#calls-and-markers, #example-call-styles) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(0, 0, 0)&quot;
  [FAIL] ::footnote-marker is a pseudo-element that author style sheets can select
    assert_equals: an author rule for note::footnote-marker styles the pseudo-element (#calls-and-markers, #example-call-styles) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-element/rendering.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [3004:27808:1224/213916.636:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4895] DCHECK failed: !has_ax_object_. 0x473c0214b590:[DESTROYED] LayoutTextFragment (anonymous) &quot;2&quot; 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff82f4e6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff82f4c0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff82f31eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff82f31ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff82f2e956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff82f2e8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7fffcbe8d9c0+1b0]
  STDERR: 	blink_core!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7fffcbea1888+68]
  STDERR: 	blink_core!blink::LayoutObject::WillBeDestroyed [0x7fffcbe8c4b7+157]
  STDERR: 	blink_core!blink::LayoutBoxModelObject::WillBeDestroyed [0x7fffcbe3b64b+6b]
  STDERR: 	blink_core!blink::LayoutInline::WillBeDestroyed [0x7fffcbe637ba+11a]
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7fffcbe8d948+138]</pre>

  </details>
- `wpt_internal/note-element/dynamic.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [46832:48660:1224/213927.482:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4895] DCHECK failed: !has_ax_object_. 0x1e4023e6498:[DESTROYED] LayoutTextFragment (anonymous) &quot;1&quot; 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff82f4e6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff82f4c0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff82f31eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff82f31ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff82f2e956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff82f2e8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7fffcbe8d9c0+1b0]
  STDERR: 	blink_core!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7fffcbea1888+68]
  STDERR: 	blink_core!blink::LayoutObject::WillBeDestroyed [0x7fffcbe8c4b7+157]
  STDERR: 	blink_core!blink::LayoutBoxModelObject::WillBeDestroyed [0x7fffcbe3b64b+6b]
  STDERR: 	blink_core!blink::LayoutInline::WillBeDestroyed [0x7fffcbe637ba+11a]
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7fffcbe8d948+138]</pre>

  </details>
- `wpt_internal/note-element/focus.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [54812:31936:1224/213938.630:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4895] DCHECK failed: !has_ax_object_. 0x305402128ce8:[DESTROYED] LayoutBlockFlow	NOTE id=&quot;n&quot;
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff82f4e6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff82f4c0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff82f31eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff82f31ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff82f2e956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff82f2e8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7fffcbe8d9c0+1b0]
  STDERR: 	blink_core!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7fffcbea1888+68]
  STDERR: 	blink_core!blink::LayoutObject::WillBeDestroyed [0x7fffcbe8c4b7+157]
  STDERR: 	blink_core!blink::LayoutBoxModelObject::WillBeDestroyed [0x7fffcbe3b64b+6b]
  STDERR: 	blink_core!blink::LayoutBox::WillBeDestroyed [0x7fffcbe137fc+ac]
  STDERR: 	blink_core!blink::LayoutBlock::WillBeDestroyed [0x7fffcbe077fa+fa]</pre>

  </details>
- `wpt_internal/note-element/calls.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the footnote counter has the note number in the call and in the marker, and authors can restyle both
    assert_approx_equals: in the marker, the footnote counter has the value of the note number: counter(footnote, ticks) &quot;.&quot; on the third note shows &quot;iii.&quot; (#calls-and-markers) expected 35 +/- 1.5 but got 33
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-element/manual/print-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-element/manual/copying-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-element/manual/focus-ring-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>13 passed</summary>

- `note-element/tests/accessibility.html` (8/8 subtests)
- `note-element/tests/copying.https.html` (5/5 subtests)
- `note-element/tests/dom.html` (5/5 subtests)
- `note-element/tests/nested.html` (8/8 subtests)
- `note-element/tests/numbering.html` (47/47 subtests)
- `note-element/tests/parsing.html` (7/7 subtests)
- `note-element/tests/rendering.html` (37/37 subtests)
- `wpt_internal/note-element/parsing.html`
- `wpt_internal/note-element/dom.html`
- `wpt_internal/note-element/copying.https.html`
- `wpt_internal/note-element/accessibility.html`
- `wpt_internal/note-element/nested.html`
- `wpt_internal/note-element/numbering.html`

</details>

### Memory safety: Not passed

470 tests ran as expected, 9 didn't: 2 of them also fail without the feature. New failures: wpt_internal/note-element/calls.html, wpt_internal/note-element/edge-cases.html, wpt_internal/note-element/keyboard.html, wpt_internal/note-element/focus.html, wpt_internal/note-element/rendering.html, wpt_internal/note-element/dynamic.html, wpt_internal/note-element/interface.html

Ran 2026-12-25 06:11 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

494 tests: 458 passed, 15 skipped, 12 expected failures, 2 known failures, 7 failed.

#### Didn't pass or didn't run

- `wpt_internal/note-element/interface.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] ::footnote-call is a pseudo-element that author style sheets can select
    assert_equals: an author rule for note::footnote-call styles the pseudo-element (#calls-and-markers, #example-call-styles) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(0, 0, 0)&quot;
  [FAIL] ::footnote-marker is a pseudo-element that author style sheets can select
    assert_equals: an author rule for note::footnote-marker styles the pseudo-element (#calls-and-markers, #example-call-styles) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-element/dynamic.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [21404:55696:1224/215443.974:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4895] DCHECK failed: !has_ax_object_. 0x7ebc02126990:[DESTROYED] LayoutTextFragment (anonymous) &quot;1&quot; 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::LayoutObject::Destroy [0x7ff672e3e6d2+462]
  STDERR: 	content_shell!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ff678c92a58+68]
  STDERR: 	content_shell!blink::LayoutObject::WillBeDestroyed [0x7ff672e3a3eb+3bb]</pre>

  </details>
- `wpt_internal/note-element/rendering.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [20988:1108:1224/215436.020:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4895] DCHECK failed: !has_ax_object_. 0x7ec402363bc0:[DESTROYED] LayoutTextFragment (anonymous) &quot;2&quot; 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::LayoutObject::Destroy [0x7ff672e3e6d2+462]
  STDERR: 	content_shell!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ff678c92a58+68]
  STDERR: 	content_shell!blink::LayoutObject::WillBeDestroyed [0x7ff672e3a3eb+3bb]</pre>

  </details>
- `wpt_internal/note-element/calls.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the footnote counter has the note number in the call and in the marker, and authors can restyle both
    assert_approx_equals: in the marker, the footnote counter has the value of the note number: counter(footnote, ticks) &quot;.&quot; on the third note shows &quot;iii.&quot; (#calls-and-markers) expected 35 +/- 1.5 but got 33
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-element/edge-cases.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [46420:50952:1224/215410.714:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4895] DCHECK failed: !has_ax_object_. 0x7eec021290e8:[DESTROYED] LayoutTextFragment (anonymous) &quot;1&quot; 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::LayoutObject::Destroy [0x7ff672e3e6d2+462]
  STDERR: 	content_shell!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ff678c92a58+68]
  STDERR: 	content_shell!blink::LayoutObject::WillBeDestroyed [0x7ff672e3a3eb+3bb]</pre>

  </details>
- `wpt_internal/note-element/keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the call goes to the footnote, and the marker comes back
    assert_true: Enter on the call scrolls to the note expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-element/focus.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [13428:15292:1224/215423.429:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4895] DCHECK failed: !has_ax_object_. 0x7ed40212ca50:[DESTROYED] LayoutBlockFlow	NOTE id=&quot;n&quot;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::LayoutObject::Destroy [0x7ff672e3e6d2+462]
  STDERR: 	content_shell!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ff678c92a58+68]
  STDERR: 	content_shell!blink::LayoutObject::WillBeDestroyed [0x7ff672e3a3eb+3bb]</pre>

  </details>
- `external/wpt/html-aam/accname-computation-by-element/other-form-elements.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [50664:52084:1224/215358.033:FATAL:third_party\blink\renderer\platform\wtf\casting.h:139] Check failed: IsA&lt;Derived&gt;(from). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::CheckLogMessage::~CheckLogMessage [0x7ff670048ab0+b0] (D:\src\chromium\src\base\check.cc:205)
  STDERR: 	content_shell!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7ff67004838b+b] (D:\src\chromium\src\base\check.cc:378)
  STDERR: 	content_shell!blink::To&lt;blink::HTMLInputElement,blink::Element&gt; [0x7ff67bdf9a97+177]
  STDERR: 	content_shell!blink::AXNodeObject::NativeTextAlternative [0x7ff67c394c92+5952]
  STDERR: 	content_shell!blink::AXNodeObject::TextAlternative [0x7ff67c38a7d6+1cb6]</pre>

  </details>
- `external/wpt/html-aam/roles.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] el-tbody
    assert_equals: &lt;tbody data-testname=&quot;el-tbody&quot; data-expectedrole=&quot;rowgroup&quot; class=&quot;ex&quot;&gt;\n    &lt;tr&gt;\n      &lt;th&gt;1&lt;/th&gt;\n      &lt;td&gt;2&lt;/td&gt;\n      &lt;td&gt;3&lt;/td&gt;\n    &lt;/tr&gt;\n    &lt;tr&gt;\n      &lt;th&gt;4&lt;/th&gt;\n      &lt;td&gt;5&lt;/td&gt;\n      &lt;td&gt;6&lt;/td&gt;\n    &lt;/tr&gt;\n  &lt;/tbody&gt; expected &quot;rowgroup&quot; but got &quot;none&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/CSS2/floats/float-nowrap-7.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02107478 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule3-outside-left-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC0210B320 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule7-outside-left-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210B310 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule3-outside-right-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02103930 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-006.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02107598 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/float-nowrap-9.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02107508 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-009.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210B560 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-006.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC02116490 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule7-outside-right-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210F120 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-008.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC0210EF90 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-007.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02103818 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/float-nowrap-8.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC021036F8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats-clear/floats-131.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-129.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-126.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-137.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-128.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-130.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-109.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-108.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-127.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-110.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `wpt_internal/note-element/manual/focus-ring-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-element/manual/print-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/CSS2/floats-clear/floating-replaced-height-008.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `wpt_internal/note-element/manual/copying-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>458 passed</summary>

- `wpt_internal/note-element/copying.https.html`
- `wpt_internal/note-element/dom.html`
- `wpt_internal/note-element/parsing.html`
- `wpt_internal/note-element/numbering.html`
- `wpt_internal/note-element/nested.html`
- `wpt_internal/note-element/accessibility.html`
- `external/wpt/css/CSS2/floats-clear/clear-clearance-calculation-004.xht`
- `external/wpt/css/CSS2/floats-clear/floats-138.xht`
- `external/wpt/css/CSS2/floats-clear/floats-024.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-017.xht`
- `external/wpt/css/CSS2/floats-clear/floats-120.xht`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-balancing-001.html`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-008.xht`
- `external/wpt/css/CSS2/floats-clear/floats-029.xht`
- `external/wpt/css/CSS2/floats-clear/floats-031.xht`
- `external/wpt/css/CSS2/floats-clear/clear-on-parent-with-margins.html`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-001.xht`
- `external/wpt/css/CSS2/floats-clear/floats-145.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-009.xht`
- `external/wpt/css/CSS2/floats-clear/clear-initial-001.xht`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-balancing-000.html`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-014.xht`
- `external/wpt/css/CSS2/floats-clear/floats-118.xht`
- `external/wpt/css/CSS2/floats-clear/floats-003.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-007.xht`
- `external/wpt/css/CSS2/floats-clear/negative-clearance-after-bottom-margin.html`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-001.html`
- `external/wpt/css/CSS2/floats-clear/clear-with-top-margin-after-cleared-empty-block.html`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-003.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-003.xht`
- `external/wpt/css/CSS2/floats-clear/floats-113.xht`
- `external/wpt/css/CSS2/floats-clear/floats-004.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-006.xht`
- `external/wpt/css/CSS2/floats-clear/second-float-inside-empty-cleared-block.html`
- `external/wpt/css/CSS2/floats-clear/floats-015.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-134.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-002.xht`
- `external/wpt/css/CSS2/floats-clear/clearance-containing-fragmented-float-crash.html`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-003.xht`
- `external/wpt/css/CSS2/floats-clear/floats-008.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-123.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-009.xht`
- `external/wpt/css/CSS2/floats-clear/clear-004.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-001a.xht`
- `external/wpt/css/CSS2/floats-clear/clear-on-child-with-margins-2.html`
- `external/wpt/css/CSS2/floats-clear/clear-inline-001.xht`
- `external/wpt/css/CSS2/floats-clear/clear-001.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-023.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-001.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-007.xht`
- `external/wpt/css/CSS2/floats-clear/floats-111.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-004.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-004.xht`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-002.html`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-003.html`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-004.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-004.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-013.xht`
- `external/wpt/css/CSS2/floats-clear/floats-002.xht`
- `external/wpt/css/CSS2/floats-clear/floats-001.xht`
- `external/wpt/css/CSS2/floats-clear/adjacent-floats-001.xht`
- `external/wpt/css/CSS2/floats-clear/floats-115.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-004.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-034.xht`
- `external/wpt/css/CSS2/floats-clear/clear-on-parent.html`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-003.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-158.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-005.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-007.xht`
- `external/wpt/css/CSS2/floats-clear/negative-clearance-after-adjoining-float.html`
- `external/wpt/css/CSS2/floats-clear/clear-clearance-calculation-005.xht`
- `external/wpt/css/CSS2/floats-clear/floats-014.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-height-001.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-003.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-008.xht`
- `external/wpt/css/CSS2/floats-clear/floats-142.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-015.xht`
- `external/wpt/css/CSS2/floats-clear/table-among-floats-001.html`
- `external/wpt/css/CSS2/floats-clear/clear-no-interpolation.html`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-121.xht`
- `external/wpt/css/CSS2/floats-clear/floats-123.xht`
- `external/wpt/css/CSS2/floats-clear/float-003.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-135.xht`
- `external/wpt/css/CSS2/floats-clear/floats-036.xht`
- `external/wpt/css/CSS2/floats-clear/nested-clearance-new-formatting-context.html`
- `external/wpt/css/CSS2/floats-clear/clear-float-002.xht`
- `external/wpt/css/CSS2/floats-clear/floats-117.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-009.xht`
- `external/wpt/css/CSS2/floats-clear/floats-019.xht`
- `external/wpt/css/CSS2/floats-clear/clear-005.xht`
- `external/wpt/css/CSS2/floats-clear/floats-125.xht`
- `external/wpt/css/CSS2/floats-clear/floats-134.xht`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-nested-forced-clearance.html`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-011.xht`
- `external/wpt/css/CSS2/floats-clear/floats-135.xht`
- `external/wpt/css/CSS2/floats-clear/floats-122.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-014.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-005.xht`
- `external/wpt/css/CSS2/floats-clear/floats-bfc-003.html`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-008.xht`
- `external/wpt/css/CSS2/floats-clear/floats-121.xht`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-balancing-002.html`
- `external/wpt/css/CSS2/floats-clear/floats-025.xht`
- `external/wpt/css/CSS2/floats-clear/floats-101.xht`
- `external/wpt/css/CSS2/floats-clear/floats-119.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-007.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-157.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-122.xht`
- `external/wpt/css/CSS2/floats-clear/no-clearance-due-to-large-margin.html`
- `external/wpt/css/CSS2/floats-clear/clear-after-top-margin.html`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-007.xht`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-000.html`
- `external/wpt/css/CSS2/floats-clear/floats-116.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-002.xht`
- `external/wpt/css/CSS2/floats-clear/floats-153.xht`
- `external/wpt/css/CSS2/floats-clear/floats-038.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-009.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-001.xht`
- `external/wpt/css/CSS2/floats-clear/floats-041.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-015.xht`
- `external/wpt/css/CSS2/floats-clear/floats-028.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-003.xht`
- `external/wpt/css/CSS2/floats-clear/clear-002.xht`
- `external/wpt/css/CSS2/floats-clear/floats-141.xht`
- `external/wpt/css/CSS2/floats-clear/clear-on-parent-and-child.html`
- `external/wpt/css/CSS2/floats-clear/clear-clearance-calculation-003.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-008a.xht`
- `external/wpt/css/CSS2/floats-clear/clear-on-replaced-element.html`
- `external/wpt/css/CSS2/floats-clear/floats-043.xht`
- `external/wpt/css/CSS2/floats-clear/floats-023.xht`
- `external/wpt/css/CSS2/floats-clear/floats-027.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-031.xht`
- `external/wpt/css/CSS2/floats-clear/floats-143.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-003.xht`
- `external/wpt/css/CSS2/floats-clear/floats-150.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-008.xht`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-nested-forced-clearance-002.html`
- `external/wpt/css/CSS2/floats-clear/clear-float-008.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-007.xht`
- `external/wpt/css/CSS2/floats-clear/floats-006.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-012.xht`
- `external/wpt/css/CSS2/floats-clear/clear-clearance-calculation-001.xht`
- `external/wpt/css/CSS2/floats-clear/float-005.xht`
- `external/wpt/css/CSS2/floats-clear/floats-112.xht`
- `external/wpt/css/CSS2/floats-clear/floats-133.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-033.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-000.xht`
- `external/wpt/css/CSS2/floats-clear/floats-009.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-005.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-012.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-166.xht`
- `external/wpt/css/CSS2/floats-clear/clear-default-inheritance-001.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-005.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-002.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-015.xht`
- `external/wpt/css/CSS2/floats-clear/floats-bfc-001.xht`
- `external/wpt/css/CSS2/floats-clear/floats-005.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-009.xht`
- `external/wpt/css/CSS2/floats-clear/floats-144.xht`
- `external/wpt/css/CSS2/floats-clear/floats-022.xht`
- `external/wpt/css/CSS2/floats-clear/floats-154.xht`
- `external/wpt/css/CSS2/floats-clear/floats-040.xht`
- `external/wpt/css/CSS2/floats-clear/float-006.xht`
- `external/wpt/css/CSS2/floats-clear/floats-149.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-013.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-001.xht`
- `external/wpt/css/CSS2/floats-clear/floats-124.xht`
- `external/wpt/css/CSS2/floats-clear/floats-147.xht`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-nested-forced-clearance-003.html`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-011.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-004.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-142.xht`
- `external/wpt/css/CSS2/floats-clear/floats-139.xht`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-new-fc-crash.html`
- `external/wpt/css/CSS2/floats-clear/clear-on-child-with-margins.html`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-013.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-002.xht`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-balancing-003.html`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-new-fc.html`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-before-clearance.html`
- `external/wpt/css/CSS2/floats-clear/clear-003.xht`
- `external/wpt/css/CSS2/floats-clear/floats-030.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-006.xht`
- `external/wpt/css/CSS2/floats-clear/floats-007.xht`
- `external/wpt/css/CSS2/floats-clear/clearance-006.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-010.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-006.xht`
- `external/wpt/css/CSS2/floats-clear/floats-136.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-005.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-009.xht`
- `external/wpt/css/CSS2/floats-clear/floats-114.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-012.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-014.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-002.xht`
- `external/wpt/css/CSS2/floats-clear/floats-026.xht`
- `external/wpt/css/CSS2/floats-clear/clear-on-parent-with-margins-no-clearance.html`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-006.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-002.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-165.xht`
- `external/wpt/css/CSS2/floats-clear/floats-132.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-001.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-035.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-004a.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-005.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-001.xht`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-nested-forced-clearance-004.html`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-012.xht`
- `external/wpt/css/CSS2/floats-clear/floats-039.xht`
- `external/wpt/css/CSS2/floats-clear/clear-clearance-calculation-002.xht`
- `external/wpt/css/CSS2/floats-clear/floats-146.xht`
- `external/wpt/css/CSS2/floats-clear/second-float-inside-empty-cleared-block-after-margin.html`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-016.xht`
- `external/wpt/css/CSS2/floats-clear/no-clearance-adjoining-opposite-float.html`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-018.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-008.xht`
- `external/wpt/css/CSS2/floats-clear/floats-bfc-002.xht`
- `external/wpt/css/CSS2/floats-clear/no-clearance-due-to-large-margin-after-left-right.html`
- `external/wpt/css/CSS2/floats-clear/floats-152.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-006.xht`
- `external/wpt/css/CSS2/floats-clear/remove-block-before-self-collapsing-sibling-with-clearance.html`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-024.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-027.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-125.xht`
- `external/wpt/css/CSS2/floats/float-in-block-in-inline-001.html`
- `external/wpt/css/CSS2/floats/remove-block-between-inline-and-float.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-001r.xht`
- `external/wpt/css/CSS2/floats/float-nowrap-2.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-adjoining-float-2.html`
- `external/wpt/css/CSS2/floats/float-in-inline-anonymous-block-with-overflow-hidden.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-012.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-right-overflow.xht`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-8.html`
- `external/wpt/css/CSS2/floats/crashtests/float-rewind-parallel-flow-3-crash.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-1.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-7.html`
- `external/wpt/css/CSS2/floats/crashtests/float-rewind-parallel-flow-2-crash.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904409.html`
- `external/wpt/css/CSS2/floats/crashtests/float-append-child.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-3.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-2.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-5.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904421.html`
- `external/wpt/css/CSS2/floats/crashtests/float-rewind-parallel-flow-1-crash.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904419.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1906768.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904428.html`
- `external/wpt/css/CSS2/floats/crashtests/huge-width-after-float.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-6.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-4.html`
- `external/wpt/css/CSS2/floats/float-stops-intruding-formatting-context-root-dynamic.html`
- `external/wpt/css/CSS2/floats/floats-placement-002.html`
- `external/wpt/css/CSS2/floats/float-after-wrapped-out-of-flow-box.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-001c.xht`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float-2.html`
- `external/wpt/css/CSS2/floats/adjoining-floats-dynamic.html`
- `external/wpt/css/CSS2/floats/negative-block-margin-pushing-float-out-of-block-formatting-context.html`
- `external/wpt/css/CSS2/floats/hit-test-floats-005.html`
- `external/wpt/css/CSS2/floats/table-sizing-with-adjacent-floats.html`
- `external/wpt/css/CSS2/floats/float-dynamic-formatting-context.html`
- `external/wpt/css/CSS2/floats/float-no-interpolation.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-float-with-margin.html`
- `external/wpt/css/CSS2/floats/float-stops-intruding-flex-grid-table-dynamic.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-left-table.xht`
- `external/wpt/css/CSS2/floats/floats-line-wrap-shifted-001.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-006.html`
- `external/wpt/css/CSS2/floats/hit-test-floats-002.html`
- `external/wpt/css/CSS2/floats/non-overhanging-float-paint-order.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-011.html`
- `external/wpt/css/CSS2/floats/float-nowrap-3.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float.html`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-003.html`
- `external/wpt/css/CSS2/floats/block-in-inline-become-float.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-005.html`
- `external/wpt/css/CSS2/floats/new-fc-relayout.html`
- `external/wpt/css/CSS2/floats/float-backface-visibility-change-overhanging.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-003.html`
- `external/wpt/css/CSS2/floats/float-after-block-with-collapsed-margin-inside-inline.html`
- `external/wpt/css/CSS2/floats/floats-zero-height-wrap-001.xht`
- `external/wpt/css/CSS2/floats/float-nowrap-4.html`
- `external/wpt/css/CSS2/floats/float-nowrap-3-ref.html`
- `external/wpt/css/CSS2/floats/zero-width-floats.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-right-table.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-010.html`
- `external/wpt/css/CSS2/floats/overhanging-float-paint-order.html`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-002.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-008.html`
- `external/wpt/css/CSS2/floats/floats-placement-003.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-right-table.xht`
- `external/wpt/css/CSS2/floats/float-table-align-left-quirk.html`
- `external/wpt/css/CSS2/floats/hit-test-floats-003.html`
- `external/wpt/css/CSS2/floats/float-in-inline-001.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-004-ref.xht`
- `external/wpt/css/CSS2/floats/floats-placement-004.html`
- `external/wpt/css/CSS2/floats/float-nowrap-5.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-003.xht`
- `external/wpt/css/CSS2/floats/floats-saturated-position-crash.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-adjoining-float.html`
- `external/wpt/css/CSS2/floats/float-after-float-with-negative-margin-avoids-earlier-float.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-left-table.xht`
- `external/wpt/css/CSS2/floats/float-wider-than-line-inside-inline-with-block.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-004.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-outside-001.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-005.html`
- `external/wpt/css/CSS2/floats/floats-in-table-caption-001.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-007.xht`
- `external/wpt/css/CSS2/floats/overflow-scroll-float-paint-order.html`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-001.html`
- `external/wpt/css/CSS2/floats/list-item-taller-than-opportunity-001.html`
- `external/wpt/css/CSS2/floats/float-root.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float-4.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-001b.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-003.tentative.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-003l.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-left-overflow.xht`
- `external/wpt/css/CSS2/floats/remove-float-in-first-line.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-009.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-float-with-margin-rtl.html`
- `external/wpt/css/CSS2/floats/hit-test-floats-004.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-left-table.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-003l.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-001a.tentative.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-004.xht`
- `external/wpt/css/CSS2/floats/float-in-block-inside-inline-paint-order.html`
- `external/wpt/css/CSS2/floats/floats-zero-height-wrap-002.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-004.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-001.html`
- `external/wpt/css/CSS2/floats/floats-rule3-outside-left-001.xht`
- `external/wpt/css/CSS2/floats/line-pushed-by-floats-crash.html`
- `external/wpt/css/CSS2/floats/float-with-absolutely-positioned-child-with-static-inset.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-002r.xht`
- `external/wpt/css/CSS2/floats/floats-rule3-outside-right-001.xht`
- `external/wpt/css/CSS2/floats/floats-placement-007.html`
- `external/wpt/css/CSS2/floats/float-nowrap-6.html`
- `external/wpt/css/CSS2/floats/float-no-content-beside-001.html`
- `external/wpt/css/CSS2/floats/float-avoider-next-to-float-with-fractional-height.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-004-ref2.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-002.tentative.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float-3.html`
- `external/wpt/css/CSS2/floats/inheritance.html`
- `external/wpt/css/CSS2/floats/floats-in-inline-content-intrinsic-size-001.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-002l.xht`
- `external/wpt/css/CSS2/floats/floats-placement-008.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-008.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-right-table.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-001l.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-001l.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-left-overflow.xht`
- `external/wpt/css/CSS2/floats/float-below-float-with-fractional-height.html`
- `external/wpt/css/CSS2/floats/float-avoider-next-to-float-with-empty-margin-box.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-005.xht`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-001a.xht`
- `external/wpt/css/CSS2/floats/float-in-self-painting-inline.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-002.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-float-with-min-width.html`
- `external/wpt/css/CSS2/floats/float-nowrap-hyphen-rewind-1.html`
- `external/wpt/css/CSS2/floats/computed-float-position-absolute.html`
- `external/wpt/css/CSS2/floats/negative-margin-float-positioning.html`
- `external/wpt/css/CSS2/floats/floats-placement-001.html`
- `external/wpt/css/CSS2/floats/float-in-nested-multicol-001.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-002r.xht`
- `external/wpt/css/CSS2/floats/float-under-flatten-under-preserve-3d.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-010.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-004.html`
- `external/wpt/css/CSS2/floats/hit-test-floats-001.html`
- `external/wpt/css/CSS2/floats/floated-table-wider-than-specified.html`
- `external/wpt/css/CSS2/floats/zero-available-space-float-positioning.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-002l.xht`
- `external/wpt/css/CSS2/floats/remove-float-then-abspos-in-inline.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-right-overflow.xht`
- `external/wpt/css/CSS2/floats/zero-width-floats-positioning.tentative.html`
- `external/wpt/css/CSS2/floats/floats-placement-005.html`
- `external/wpt/css/CSS2/floats/float-in-inline-002.html`
- `external/wpt/css/CSS2/floats/float-paint-relayout.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-003r.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-003r.xht`
- `external/wpt/css/CSS2/floats/floats-placement-006.html`
- `external/wpt/css/CSS2/floats/float-in-block-in-inline-position-001.html`
- `external/wpt/css/CSS2/floats/intrinsic-size-float-and-line.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-001r.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-007.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-001.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-right-overflow.xht`
- `external/wpt/css/CSS2/floats/float-wider-than-containing-block-next-to-float-taking-no-room.html`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-004.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-left-overflow.xht`
- `external/wpt/css/CSS2/floats/float-nowrap-1.html`
- `external/wpt/html-aam/roles-generic.html`
- `external/wpt/html-aam/accname-computation-by-element/iframe.html`
- `external/wpt/html-aam/accname-computation-by-element/summary.html`
- `external/wpt/html-aam/accname-computation-by-element/section-and-grouping-elements.html`
- `external/wpt/html-aam/accname-computation-by-element/button.html`
- `external/wpt/html-aam/accname-computation-by-element/output.html`
- `external/wpt/html-aam/accname-computation-by-element/inputs-with-placeholders.html`
- `external/wpt/html-aam/accname-computation-by-element/input-image.html`
- `external/wpt/html-aam/accname-computation-by-element/input-button-submit-reset.html`
- `external/wpt/html-aam/accname-computation-by-element/area.html`
- `external/wpt/html-aam/accname-computation-by-element/a.html`
- `external/wpt/html-aam/accname-computation-by-element/fieldset.html`
- `external/wpt/html-aam/accname-computation-by-element/phrasing-elements.html`
- `external/wpt/html-aam/accname-computation-by-element/img.html`
- `external/wpt/html-aam/accname-computation-by-element/figure.html`
- `external/wpt/html-aam/accname-computation-by-element/table.html`
- `external/wpt/html-aam/accname-computation-by-element/tr-td-th.tentative.html`
- `external/wpt/html-aam/area-role.html`
- `external/wpt/html-aam/roles-contextual.html`
- `external/wpt/html-aam/table-roles.html`
- `external/wpt/html-aam/figure-name-no-figcaption.tentative.html`
- `external/wpt/html-aam/roles-contextual.tentative.html`
- `external/wpt/html-aam/hidden-names.html`
- `external/wpt/html-aam/aside-in-prefixed-article.html`
- `external/wpt/html-aam/dir-role.tentative.html`
- `external/wpt/html-aam/roles-dynamic-switch.window.html`
- `external/wpt/html-aam/roles-minimum.tentative.html`
- `external/wpt/html-aam/names.html`
- `external/wpt/html-aam/optgroup-role.tentative.html`
- `external/wpt/html-aam/heading/invalid-nesting.html`
- `external/wpt/html-aam/img-src-srcset-roles.tentative.html`
- `external/wpt/html-aam/summary.html`
- `external/wpt/html-aam/roles.html`
- `external/wpt/html-aam/roles-generic.tentative.html`
- `external/wpt/html-aam/optgroup-name.tentative.html`
- `external/wpt/html/semantics/text-level-semantics/crashtests/q-empty.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-type.historical.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a.text-setter-01.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-stringifier.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-download-click-redirect-to-javascript.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-download-click.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-download-click-404.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-click-handler-with-null-browsing-context-crash.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a.text-getter-01.html`
- `external/wpt/html/semantics/text-level-semantics/historical.html`
- `external/wpt/html/semantics/text-level-semantics/the-b-element/b-usage.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdo-element/bdo-child.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdo-element/bdo-override.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdo-element/bdo-ltr.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdo-element/bidi-001.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-letter-preceding-2.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-surrounding-run.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-number-following-1.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-letter-following-2.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-separate.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-another-bdi-1.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-missing-pdf.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-number-following-2.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-wrapped.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-letter-preceding-1.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-letter-following-1.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-another-bdi-2.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-paragraph-level-container.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-auto-dir-default.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-nested.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-number.html`
- `external/wpt/html/semantics/text-level-semantics/the-ruby-element/rt-without-ruby-crash.html`
- `external/wpt/html/semantics/text-level-semantics/the-ruby-element/ruby-usage.html`
- `external/wpt/html/semantics/text-level-semantics/the-time-element/001.html`
- `external/wpt/html/semantics/text-level-semantics/the-br-element/br-bidi-in-inline-ancestors.html`
- `external/wpt/html/semantics/text-level-semantics/the-br-element/br-bidi.html`
- `external/wpt/html/semantics/text-level-semantics/the-wbr-element/wbr-element.html`

</details>

### Regressions: Passed

464 tests ran as expected, 2 didn't: 2 of them also fail without the feature.

Ran 2026-12-25 06:11 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

477 tests: 452 passed, 11 skipped, 12 expected failures, 2 known failures.

#### Didn't pass or didn't run

- `external/wpt/html-aam/roles.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] el-tbody
    assert_equals: &lt;tbody data-testname=&quot;el-tbody&quot; data-expectedrole=&quot;rowgroup&quot; class=&quot;ex&quot;&gt;\n    &lt;tr&gt;\n      &lt;th&gt;1&lt;/th&gt;\n      &lt;td&gt;2&lt;/td&gt;\n      &lt;td&gt;3&lt;/td&gt;\n    &lt;/tr&gt;\n    &lt;tr&gt;\n      &lt;th&gt;4&lt;/th&gt;\n      &lt;td&gt;5&lt;/td&gt;\n      &lt;td&gt;6&lt;/td&gt;\n    &lt;/tr&gt;\n  &lt;/tbody&gt; expected &quot;rowgroup&quot; but got &quot;none&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html-aam/accname-computation-by-element/other-form-elements.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [54636:30516:1224/213858.869:FATAL:third_party\blink\renderer\platform\wtf\casting.h:139] Check failed: IsA&lt;Derived&gt;(from). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff82f4e6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff82f4c0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff82f31eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff82f31ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::CheckLogMessage::~CheckLogMessage [0x7ff82f2e91db+5b] (o:\base\check.cc:205)
  STDERR: 	base!logging::CheckNoreturnError::~CheckNoreturnError [0x7ff82f2e8c4b+b] (o:\base\check.cc:373)
  STDERR: 	blink_modules!blink::To&lt;blink::HTMLInputElement,blink::Element&gt; [0x7fffb28d2078+78]
  STDERR: 	blink_modules!blink::AXNodeObject::NativeTextAlternative [0x7fffb28b9420+2350]
  STDERR: 	blink_modules!blink::AXNodeObject::TextAlternative [0x7fffb28b548e+b7e]
  STDERR: 	blink_modules!blink::AXObject::GetName [0x7fffb292e24c+cc]
  STDERR: 	blink_modules!blink::AXNodeObject::GetName [0x7fffb28b40e6+56]
  STDERR: 	content_shell!blink::InternalsAccessibility::getComputedLabel [0x7ff6cfe23718+d8] (o:\third_party\blink\renderer\modules\accessibility\testing\internals_accessibility.cc:170)</pre>

  </details>
- `external/wpt/css/CSS2/floats/float-nowrap-9.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000650402113440 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/float-nowrap-7.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006504021128C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-006.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000065040210DB28 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule3-outside-right-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000065040210B3C0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-006.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006504021037D0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule7-outside-right-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000650402107628 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-009.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006504021037D0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-007.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000042740210B6E8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule3-outside-left-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000427402107608 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-008.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000427402112F28 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule7-outside-left-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000427402113050 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/float-nowrap-8.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000427402112C20 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats-clear/floats-109.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-127.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-129.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-128.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-137.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-108.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-110.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floating-replaced-height-008.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-126.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-131.xht`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/CSS2/floats-clear/floats-130.xht`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>452 passed</summary>

- `external/wpt/css/CSS2/floats-clear/no-clearance-due-to-large-margin-after-left-right.html`
- `external/wpt/css/CSS2/floats-clear/floats-028.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-002.xht`
- `external/wpt/css/CSS2/floats-clear/floats-132.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-006.xht`
- `external/wpt/css/CSS2/floats-clear/clear-default-inheritance-001.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-011.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-011.xht`
- `external/wpt/css/CSS2/floats-clear/floats-031.xht`
- `external/wpt/css/CSS2/floats-clear/floats-bfc-003.html`
- `external/wpt/css/CSS2/floats-clear/clear-on-child-with-margins-2.html`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-balancing-001.html`
- `external/wpt/css/CSS2/floats-clear/floats-114.xht`
- `external/wpt/css/CSS2/floats-clear/clear-no-interpolation.html`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-001.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-005.xht`
- `external/wpt/css/CSS2/floats-clear/floats-022.xht`
- `external/wpt/css/CSS2/floats-clear/floats-111.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-003.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-height-001.xht`
- `external/wpt/css/CSS2/floats-clear/clear-clearance-calculation-003.xht`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-nested-forced-clearance.html`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-nested-forced-clearance-003.html`
- `external/wpt/css/CSS2/floats-clear/clear-005.xht`
- `external/wpt/css/CSS2/floats-clear/floats-027.xht`
- `external/wpt/css/CSS2/floats-clear/floats-bfc-001.xht`
- `external/wpt/css/CSS2/floats-clear/floats-008.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-024.xht`
- `external/wpt/css/CSS2/floats-clear/floats-025.xht`
- `external/wpt/css/CSS2/floats-clear/floats-001.xht`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-balancing-003.html`
- `external/wpt/css/CSS2/floats-clear/floats-015.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-121.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-012.xht`
- `external/wpt/css/CSS2/floats-clear/clearance-006.xht`
- `external/wpt/css/CSS2/floats-clear/floats-118.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-031.xht`
- `external/wpt/css/CSS2/floats-clear/floats-143.xht`
- `external/wpt/css/CSS2/floats-clear/floats-026.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-006.xht`
- `external/wpt/css/CSS2/floats-clear/floats-004.xht`
- `external/wpt/css/CSS2/floats-clear/floats-036.xht`
- `external/wpt/css/CSS2/floats-clear/floats-023.xht`
- `external/wpt/css/CSS2/floats-clear/floats-141.xht`
- `external/wpt/css/CSS2/floats-clear/floats-122.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-122.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-003.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-016.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-003.xht`
- `external/wpt/css/CSS2/floats-clear/table-among-floats-001.html`
- `external/wpt/css/CSS2/floats-clear/clear-on-parent.html`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-005.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-007.xht`
- `external/wpt/css/CSS2/floats-clear/floats-bfc-002.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-009.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-001.xht`
- `external/wpt/css/CSS2/floats-clear/floats-119.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-009.xht`
- `external/wpt/css/CSS2/floats-clear/floats-038.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-008.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-166.xht`
- `external/wpt/css/CSS2/floats-clear/floats-101.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-015.xht`
- `external/wpt/css/CSS2/floats-clear/floats-007.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-007.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-006.xht`
- `external/wpt/css/CSS2/floats-clear/nested-clearance-new-formatting-context.html`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-007.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-142.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-009.xht`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-002.html`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-134.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-009.xht`
- `external/wpt/css/CSS2/floats-clear/floats-123.xht`
- `external/wpt/css/CSS2/floats-clear/floats-135.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-125.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-008.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-003.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-014.xht`
- `external/wpt/css/CSS2/floats-clear/floats-146.xht`
- `external/wpt/css/CSS2/floats-clear/floats-030.xht`
- `external/wpt/css/CSS2/floats-clear/floats-125.xht`
- `external/wpt/css/CSS2/floats-clear/floats-040.xht`
- `external/wpt/css/CSS2/floats-clear/floats-112.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-009.xht`
- `external/wpt/css/CSS2/floats-clear/floats-041.xht`
- `external/wpt/css/CSS2/floats-clear/clear-clearance-calculation-001.xht`
- `external/wpt/css/CSS2/floats-clear/floats-117.xht`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-nested-forced-clearance-002.html`
- `external/wpt/css/CSS2/floats-clear/floats-147.xht`
- `external/wpt/css/CSS2/floats-clear/adjacent-floats-001.xht`
- `external/wpt/css/CSS2/floats-clear/second-float-inside-empty-cleared-block-after-margin.html`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-002.xht`
- `external/wpt/css/CSS2/floats-clear/floats-149.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-004.xht`
- `external/wpt/css/CSS2/floats-clear/floats-138.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-018.xht`
- `external/wpt/css/CSS2/floats-clear/clear-on-child-with-margins.html`
- `external/wpt/css/CSS2/floats-clear/clear-clearance-calculation-004.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-158.xht`
- `external/wpt/css/CSS2/floats-clear/floats-150.xht`
- `external/wpt/css/CSS2/floats-clear/clear-after-top-margin.html`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-157.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-003.xht`
- `external/wpt/css/CSS2/floats-clear/floats-019.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-004.xht`
- `external/wpt/css/CSS2/floats-clear/floats-116.xht`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-000.html`
- `external/wpt/css/CSS2/floats-clear/floats-043.xht`
- `external/wpt/css/CSS2/floats-clear/remove-block-before-self-collapsing-sibling-with-clearance.html`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-014.xht`
- `external/wpt/css/CSS2/floats-clear/clear-004.xht`
- `external/wpt/css/CSS2/floats-clear/clear-on-replaced-element.html`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-008.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-003.xht`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-balancing-000.html`
- `external/wpt/css/CSS2/floats-clear/floats-006.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-033.xht`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-003.html`
- `external/wpt/css/CSS2/floats-clear/float-005.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-002.xht`
- `external/wpt/css/CSS2/floats-clear/floats-014.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-123.xht`
- `external/wpt/css/CSS2/floats-clear/floats-139.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-007.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-010.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-002.xht`
- `external/wpt/css/CSS2/floats-clear/floats-002.xht`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-new-fc.html`
- `external/wpt/css/CSS2/floats-clear/clearance-containing-fragmented-float-crash.html`
- `external/wpt/css/CSS2/floats-clear/clear-with-top-margin-after-cleared-empty-block.html`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-008.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-004.xht`
- `external/wpt/css/CSS2/floats-clear/clear-on-parent-with-margins.html`
- `external/wpt/css/CSS2/floats-clear/clear-float-001.xht`
- `external/wpt/css/CSS2/floats-clear/clear-on-parent-and-child.html`
- `external/wpt/css/CSS2/floats-clear/floats-003.xht`
- `external/wpt/css/CSS2/floats-clear/clear-clearance-calculation-005.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-004.xht`
- `external/wpt/css/CSS2/floats-clear/floats-005.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-012.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-005.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-001.xht`
- `external/wpt/css/CSS2/floats-clear/floats-121.xht`
- `external/wpt/css/CSS2/floats-clear/second-float-inside-empty-cleared-block.html`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-nested-forced-clearance-004.html`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-009.xht`
- `external/wpt/css/CSS2/floats-clear/clear-002.xht`
- `external/wpt/css/CSS2/floats-clear/clear-on-parent-with-margins-no-clearance.html`
- `external/wpt/css/CSS2/floats-clear/clear-float-005.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-008.xht`
- `external/wpt/css/CSS2/floats-clear/floats-136.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-034.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-006.xht`
- `external/wpt/css/CSS2/floats-clear/clear-inline-001.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-014.xht`
- `external/wpt/css/CSS2/floats-clear/floats-024.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-003.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-013.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-007.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-008a.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-165.xht`
- `external/wpt/css/CSS2/floats-clear/floats-009.xht`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-balancing-002.html`
- `external/wpt/css/CSS2/floats-clear/clear-clearance-calculation-002.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-027.xht`
- `external/wpt/css/CSS2/floats-clear/floats-120.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-023.xht`
- `external/wpt/css/CSS2/floats-clear/floats-153.xht`
- `external/wpt/css/CSS2/floats-clear/negative-clearance-after-adjoining-float.html`
- `external/wpt/css/CSS2/floats-clear/clear-001.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-008.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-015.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-004.xht`
- `external/wpt/css/CSS2/floats-clear/floats-029.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-002.xht`
- `external/wpt/css/CSS2/floats-clear/clear-003.xht`
- `external/wpt/css/CSS2/floats-clear/clear-initial-001.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-001a.xht`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-before-clearance.html`
- `external/wpt/css/CSS2/floats-clear/float-replaced-width-005.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-015.xht`
- `external/wpt/css/CSS2/floats-clear/floats-133.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-001.xht`
- `external/wpt/css/CSS2/floats-clear/floats-124.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-002.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-017.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-013.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-001.xht`
- `external/wpt/css/CSS2/floats-clear/floats-152.xht`
- `external/wpt/css/CSS2/floats-clear/negative-clearance-after-bottom-margin.html`
- `external/wpt/css/CSS2/floats-clear/floats-clear-multicol-001.html`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-000.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-004a.xht`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-007.xht`
- `external/wpt/css/CSS2/floats-clear/adjoining-float-new-fc-crash.html`
- `external/wpt/css/CSS2/floats-clear/floats-113.xht`
- `external/wpt/css/CSS2/floats-clear/floats-134.xht`
- `external/wpt/css/CSS2/floats-clear/floats-039.xht`
- `external/wpt/css/CSS2/floats-clear/float-replaced-height-005.xht`
- `external/wpt/css/CSS2/floats-clear/floats-142.xht`
- `external/wpt/css/CSS2/floats-clear/floats-115.xht`
- `external/wpt/css/CSS2/floats-clear/no-clearance-adjoining-opposite-float.html`
- `external/wpt/css/CSS2/floats-clear/float-003.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-012.xht`
- `external/wpt/css/CSS2/floats-clear/floats-144.xht`
- `external/wpt/css/CSS2/floats-clear/floats-154.xht`
- `external/wpt/css/CSS2/floats-clear/clear-float-006.xht`
- `external/wpt/css/CSS2/floats-clear/float-applies-to-004.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-135.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-clear-013.xht`
- `external/wpt/css/CSS2/floats-clear/margin-collapse-035.xht`
- `external/wpt/css/CSS2/floats-clear/floats-145.xht`
- `external/wpt/css/CSS2/floats-clear/no-clearance-due-to-large-margin.html`
- `external/wpt/css/CSS2/floats-clear/float-non-replaced-width-012.xht`
- `external/wpt/css/CSS2/floats-clear/float-006.xht`
- `external/wpt/css/CSS2/floats-clear/clear-applies-to-002.xht`
- `external/wpt/css/CSS2/floats/float-backface-visibility-change-overhanging.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-7.html`
- `external/wpt/css/CSS2/floats/crashtests/float-append-child.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-5.html`
- `external/wpt/css/CSS2/floats/crashtests/float-rewind-parallel-flow-1-crash.html`
- `external/wpt/css/CSS2/floats/crashtests/huge-width-after-float.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-4.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1906768.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-1.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-3.html`
- `external/wpt/css/CSS2/floats/crashtests/float-rewind-parallel-flow-3-crash.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904428.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904419.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-2.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904421.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-8.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904409.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-6.html`
- `external/wpt/css/CSS2/floats/crashtests/float-rewind-parallel-flow-2-crash.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-002r.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-010.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-left-table.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-003.html`
- `external/wpt/css/CSS2/floats/intrinsic-size-float-and-line.html`
- `external/wpt/css/CSS2/floats/floats-rule3-outside-right-001.xht`
- `external/wpt/css/CSS2/floats/float-in-inline-anonymous-block-with-overflow-hidden.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float-2.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-right-overflow.xht`
- `external/wpt/css/CSS2/floats/floats-placement-006.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-005.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-011.html`
- `external/wpt/css/CSS2/floats/float-table-align-left-quirk.html`
- `external/wpt/css/CSS2/floats/float-in-inline-002.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-003l.xht`
- `external/wpt/css/CSS2/floats/floats-rule3-outside-left-001.xht`
- `external/wpt/css/CSS2/floats/float-paint-relayout.html`
- `external/wpt/css/CSS2/floats/float-nowrap-5.html`
- `external/wpt/css/CSS2/floats/float-stops-intruding-flex-grid-table-dynamic.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-001r.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-003.tentative.html`
- `external/wpt/css/CSS2/floats/float-in-block-in-inline-001.html`
- `external/wpt/css/CSS2/floats/floats-saturated-position-crash.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-006.html`
- `external/wpt/css/CSS2/floats/floats-placement-003.html`
- `external/wpt/css/CSS2/floats/float-nowrap-2.html`
- `external/wpt/css/CSS2/floats/float-nowrap-1.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-001b.xht`
- `external/wpt/css/CSS2/floats/computed-float-position-absolute.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-float-with-min-width.html`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-003.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float.html`
- `external/wpt/css/CSS2/floats/adjoining-floats-dynamic.html`
- `external/wpt/css/CSS2/floats/negative-block-margin-pushing-float-out-of-block-formatting-context.html`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-002.html`
- `external/wpt/css/CSS2/floats/float-with-absolutely-positioned-child-with-static-inset.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-003r.xht`
- `external/wpt/css/CSS2/floats/hit-test-floats-001.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-float-with-margin-rtl.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-001r.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-right-table.xht`
- `external/wpt/css/CSS2/floats/floats-placement-007.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-004-ref.xht`
- `external/wpt/css/CSS2/floats/zero-width-floats-positioning.tentative.html`
- `external/wpt/css/CSS2/floats/float-after-float-with-negative-margin-avoids-earlier-float.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-005.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-004.html`
- `external/wpt/css/CSS2/floats/float-nowrap-6.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-right-overflow.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-001.html`
- `external/wpt/css/CSS2/floats/remove-float-then-abspos-in-inline.html`
- `external/wpt/css/CSS2/floats/negative-margin-float-positioning.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-right-table.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-002r.xht`
- `external/wpt/css/CSS2/floats/floated-table-wider-than-specified.html`
- `external/wpt/css/CSS2/floats/float-in-nested-multicol-001.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-012.html`
- `external/wpt/css/CSS2/floats/floats-in-table-caption-001.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-adjoining-float-2.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-float-with-margin.html`
- `external/wpt/css/CSS2/floats/hit-test-floats-002.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-002l.xht`
- `external/wpt/css/CSS2/floats/block-in-inline-become-float.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-007.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-left-table.xht`
- `external/wpt/css/CSS2/floats/floats-placement-002.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-003.xht`
- `external/wpt/css/CSS2/floats/floats-zero-height-wrap-001.xht`
- `external/wpt/css/CSS2/floats/hit-test-floats-005.html`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-004.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-left-table.xht`
- `external/wpt/css/CSS2/floats/float-no-interpolation.html`
- `external/wpt/css/CSS2/floats/float-stops-intruding-formatting-context-root-dynamic.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-002.html`
- `external/wpt/css/CSS2/floats/float-in-block-in-inline-position-001.html`
- `external/wpt/css/CSS2/floats/line-pushed-by-floats-crash.html`
- `external/wpt/css/CSS2/floats/float-in-block-inside-inline-paint-order.html`
- `external/wpt/css/CSS2/floats/table-sizing-with-adjacent-floats.html`
- `external/wpt/css/CSS2/floats/floats-placement-004.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float-4.html`
- `external/wpt/css/CSS2/floats/float-nowrap-3-ref.html`
- `external/wpt/css/CSS2/floats/non-overhanging-float-paint-order.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-010.html`
- `external/wpt/css/CSS2/floats/zero-available-space-float-positioning.html`
- `external/wpt/css/CSS2/floats/float-nowrap-4.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-009.html`
- `external/wpt/css/CSS2/floats/float-nowrap-hyphen-rewind-1.html`
- `external/wpt/css/CSS2/floats/hit-test-floats-004.html`
- `external/wpt/css/CSS2/floats/float-under-flatten-under-preserve-3d.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-outside-001.xht`
- `external/wpt/css/CSS2/floats/float-root.html`
- `external/wpt/css/CSS2/floats/float-wider-than-line-inside-inline-with-block.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-005.xht`
- `external/wpt/css/CSS2/floats/float-nowrap-3.html`
- `external/wpt/css/CSS2/floats/floats-zero-height-wrap-002.xht`
- `external/wpt/css/CSS2/floats/new-fc-relayout.html`
- `external/wpt/css/CSS2/floats/floats-placement-008.html`
- `external/wpt/css/CSS2/floats/float-after-wrapped-out-of-flow-box.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-004.xht`
- `external/wpt/css/CSS2/floats/new-fc-beside-adjoining-float.html`
- `external/wpt/css/CSS2/floats/float-avoider-next-to-float-with-fractional-height.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-left-overflow.xht`
- `external/wpt/css/CSS2/floats/inheritance.html`
- `external/wpt/css/CSS2/floats/floats-placement-005.html`
- `external/wpt/css/CSS2/floats/list-item-taller-than-opportunity-001.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-004-ref2.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-003r.xht`
- `external/wpt/css/CSS2/floats/hit-test-floats-003.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-001a.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-left-overflow.xht`
- `external/wpt/css/CSS2/floats/float-no-content-beside-001.html`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-001.html`
- `external/wpt/css/CSS2/floats/floats-placement-001.html`
- `external/wpt/css/CSS2/floats/float-after-block-with-collapsed-margin-inside-inline.html`
- `external/wpt/css/CSS2/floats/float-wider-than-containing-block-next-to-float-taking-no-room.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-001.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-008.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-right-overflow.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-002.tentative.html`
- `external/wpt/css/CSS2/floats/float-in-self-painting-inline.html`
- `external/wpt/css/CSS2/floats/float-in-inline-001.html`
- `external/wpt/css/CSS2/floats/overhanging-float-paint-order.html`
- `external/wpt/css/CSS2/floats/remove-block-between-inline-and-float.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-left-overflow.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-right-table.xht`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float-3.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-001a.tentative.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-001c.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-003l.xht`
- `external/wpt/css/CSS2/floats/floats-line-wrap-shifted-001.html`
- `external/wpt/css/CSS2/floats/float-below-float-with-fractional-height.html`
- `external/wpt/css/CSS2/floats/zero-width-floats.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-001l.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-008.html`
- `external/wpt/css/CSS2/floats/floats-in-inline-content-intrinsic-size-001.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-002l.xht`
- `external/wpt/css/CSS2/floats/float-dynamic-formatting-context.html`
- `external/wpt/css/CSS2/floats/remove-float-in-first-line.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-004.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-004.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-001l.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-007.html`
- `external/wpt/css/CSS2/floats/float-avoider-next-to-float-with-empty-margin-box.html`
- `external/wpt/css/CSS2/floats/overflow-scroll-float-paint-order.html`
- `external/wpt/html-aam/accname-computation-by-element/fieldset.html`
- `external/wpt/html-aam/accname-computation-by-element/button.html`
- `external/wpt/html-aam/accname-computation-by-element/area.html`
- `external/wpt/html-aam/accname-computation-by-element/phrasing-elements.html`
- `external/wpt/html-aam/accname-computation-by-element/input-image.html`
- `external/wpt/html-aam/accname-computation-by-element/a.html`
- `external/wpt/html-aam/accname-computation-by-element/input-button-submit-reset.html`
- `external/wpt/html-aam/accname-computation-by-element/figure.html`
- `external/wpt/html-aam/accname-computation-by-element/summary.html`
- `external/wpt/html-aam/accname-computation-by-element/img.html`
- `external/wpt/html-aam/accname-computation-by-element/section-and-grouping-elements.html`
- `external/wpt/html-aam/accname-computation-by-element/inputs-with-placeholders.html`
- `external/wpt/html-aam/accname-computation-by-element/table.html`
- `external/wpt/html-aam/accname-computation-by-element/output.html`
- `external/wpt/html-aam/accname-computation-by-element/iframe.html`
- `external/wpt/html-aam/accname-computation-by-element/tr-td-th.tentative.html`
- `external/wpt/html-aam/summary.html`
- `external/wpt/html-aam/roles-contextual.html`
- `external/wpt/html-aam/dir-role.tentative.html`
- `external/wpt/html-aam/roles-minimum.tentative.html`
- `external/wpt/html-aam/figure-name-no-figcaption.tentative.html`
- `external/wpt/html-aam/optgroup-name.tentative.html`
- `external/wpt/html-aam/area-role.html`
- `external/wpt/html-aam/optgroup-role.tentative.html`
- `external/wpt/html-aam/roles.html`
- `external/wpt/html-aam/roles-generic.tentative.html`
- `external/wpt/html-aam/roles-contextual.tentative.html`
- `external/wpt/html-aam/img-src-srcset-roles.tentative.html`
- `external/wpt/html-aam/names.html`
- `external/wpt/html-aam/aside-in-prefixed-article.html`
- `external/wpt/html-aam/table-roles.html`
- `external/wpt/html-aam/roles-generic.html`
- `external/wpt/html-aam/roles-dynamic-switch.window.html`
- `external/wpt/html-aam/hidden-names.html`
- `external/wpt/html-aam/heading/invalid-nesting.html`
- `external/wpt/html/semantics/text-level-semantics/the-br-element/br-bidi-in-inline-ancestors.html`
- `external/wpt/html/semantics/text-level-semantics/the-br-element/br-bidi.html`
- `external/wpt/html/semantics/text-level-semantics/crashtests/q-empty.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-stringifier.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-download-click-404.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-download-click-redirect-to-javascript.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-type.historical.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-download-click.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a.text-setter-01.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a.text-getter-01.html`
- `external/wpt/html/semantics/text-level-semantics/the-a-element/a-click-handler-with-null-browsing-context-crash.html`
- `external/wpt/html/semantics/text-level-semantics/the-time-element/001.html`
- `external/wpt/html/semantics/text-level-semantics/the-wbr-element/wbr-element.html`
- `external/wpt/html/semantics/text-level-semantics/historical.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdo-element/bdo-override.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdo-element/bidi-001.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdo-element/bdo-ltr.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdo-element/bdo-child.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-separate.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-letter-preceding-2.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-auto-dir-default.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-letter-following-2.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-paragraph-level-container.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-number-following-2.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-wrapped.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-number-following-1.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-letter-following-1.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-surrounding-run.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-nested.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-number.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-missing-pdf.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-another-bdi-2.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-another-bdi-1.html`
- `external/wpt/html/semantics/text-level-semantics/the-bdi-element/bdi-neutral-to-letter-preceding-1.html`
- `external/wpt/html/semantics/text-level-semantics/the-b-element/b-usage.html`
- `external/wpt/html/semantics/text-level-semantics/the-ruby-element/rt-without-ruby-crash.html`
- `external/wpt/html/semantics/text-level-semantics/the-ruby-element/ruby-usage.html`

</details>

### Security review: Passed

- No new parsing of untrusted input in C++ beyond one fixed CSS keyword (`footnote`) handled by the generated keyword parser, and two tag names added to the generated tag tables.
- The accessibility code walks the DOM tree of the note's footnote scope with ElementTraversal (stack-local raw pointers, no stored pointers, no script during the walk) and generates a counter representation with the existing CounterStyle code.
- No new IPC, no cross-origin behavior, no script runs during style or layout.
- Numbering a note is O(n) in the size of its scope, so computing names for many notes is O(n^2): a performance, not a memory-safety, concern.

Ran 2026-12-25 06:11 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Not passed**: 11/21 proposal tests; web_tests: 3 tests ran as expected, 3 didn't: New failures: wpt_internal/note-element/keyboard.html, wpt_internal/note-element/dynamic.html, wpt_internal/note-element/rendering.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/note-element`.

Ran 2026-12-18 05:32 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.5 minutes.

11 tests: 5 passed, 6 failed.

### Didn't pass or didn't run

- `note-element/tests/dynamic.html`: **failed** (2/4 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  changing styles changes the presentation and the mark
  assert_greater_than_equal: a footnote, below the text expected a number greater than or equal to 39 but got 21
  FAIL  removing the text a note was written in removes the note
  assert_equals: only the remaining note is shown expected 17 but got 0</pre>

  </details>
- `note-element/tests/keyboard.html`: **failed** (1/3 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the call goes to the footnote, and the marker comes back
  assert_true: Enter on the call scrolls to the note expected true got false
  FAIL  the call is in the tab order where the note was written, and the marker where it is shown
  assert_equals: the content after the call expected Element node &lt;button id=&quot;mid&quot;&gt;Mid&lt;/button&gt; but got Element node &lt;button id=&quot;after&quot;&gt;After&lt;/button&gt;</pre>

  </details>
- `note-element/tests/rendering.html`: **failed** (2/8 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  by default a note is a footnote at the end of its footnote scope
  assert_greater_than_equal: below the last child expected a number greater than or equal to 39 but got 1
  FAIL  a note goes to the first notes element after it in its scope
  assert_greater_than_equal: top expected a number greater than or equal to 39 but got 21
  FAIL  each notes element collects the notes written since the one before it
  assert_greater_than_equal: the first note is in the first notes element: top expected a number greater than or equal to 39 but got 21
  FAIL  a note after every notes element goes to the last one
  assert_greater_than_equal: a note before both: top expected a number greater than or equal to 39 but got 21
  FAIL  a single notes element shows every footnote of its scope, wherever it is
  assert_less_than_equal: the first note: bottom expected a number less than or equal to 21 but got 38
  FAIL  adding a notes element moves the notes before it
  assert_greater_than_equal: with one notes element, the first note is in it: top expected a number greater than or equal to 59 but got 21</pre>

  </details>
- `wpt_internal/note-element/keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the call goes to the footnote, and the marker comes back
    assert_true: Enter on the call scrolls to the note expected true got false
  [FAIL] the call is in the tab order where the note was written, and the marker where it is shown
    assert_equals: the content after the call expected Element node &lt;button id=&quot;mid&quot;&gt;Mid&lt;/button&gt; but got Element node &lt;button id=&quot;after&quot;&gt;After&lt;/button&gt;
  [FAIL] the call toggles a popover note
    assert_true: Enter shows it expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-element/dynamic.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] changing styles changes the presentation and the mark
    assert_greater_than_equal: below the text expected a number greater than or equal to 19 but got 1
  [FAIL] removing the text a note was written in removes the note
    assert_equals: only the remaining note is shown expected 18 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-element/rendering.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] by default a note is a footnote at the end of its footnote scope
    assert_greater_than_equal: below the last child expected a number greater than or equal to 39 but got 1
  [FAIL] the first notes element in a scope is its notes area
    assert_greater_than_equal: top expected a number greater than or equal to 19 but got 1
  [FAIL] float: sidenote puts the note in the inline-end margin, beside its call
    assert_greater_than_equal: a second sidenote moves down expected a number greater than or equal to 19 but got 0
  Harness: the test ran to completion.</pre>

  </details>

<details markdown="1"><summary>5 passed</summary>

- `note-element/tests/accessibility.html` (3/3 subtests)
- `note-element/tests/parsing.html` (3/3 subtests)
- `wpt_internal/note-element/parsing.html`
- `wpt_internal/note-element/edge-cases.html`
- `wpt_internal/note-element/accessibility.html`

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

- No new parsing of untrusted input in C++ beyond one fixed CSS keyword (`footnote`) handled by the generated keyword parser, and two tag names added to the generated tag tables.
- The accessibility code walks the DOM tree of the note's footnote scope with ElementTraversal (stack-local raw pointers, no stored pointers, no script during the walk) and generates a counter representation with the existing CounterStyle code.
- No new IPC, no cross-origin behavior, no script runs during style or layout.
- Numbering a note is O(n) in the size of its scope, so computing names for many notes is O(n^2): a performance, not a memory-safety, concern.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
