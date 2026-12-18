# The `tabs` element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 37/51 proposal tests; web_tests: 0 tests ran as expected, 8 didn't: New failures: wpt_internal/tabs-element/selection.html, wpt_internal/tabs-element/rendering.html, wpt_internal/tabs-element/events.html, wpt_internal/tabs-element/keyboard.html, wpt_internal/tabs-element/idl.html, wpt_internal/tabs-element/revealing.html, wpt_internal/tabs-element/edge-cases.html, wpt_internal/tabs-element/accessibility.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/tabs-element`.

Ran 2026-12-18 01:17 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 3.4 minutes.

15 tests: 2 passed, 13 failed.

### Didn't pass or didn't run

- `tabs-element/tests/accessibility.html`: **failed** (0/0 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  harness TIMEOUT: The runner timed out.
  ```
  </details>
- `tabs-element/tests/events.html`: **failed** (8/12 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  choosing a tab fires beforetoggle at the open tab, then at the chosen tab, then change
  assert_array_equals: lengths differ, expected array ["t1 before open>closed at 0", "t2 before closed>open at 0", "change"] length 3, got ["change"] length 1
  FAIL  canceling beforetoggle at the tab about to close keeps it open
  assert_array_equals: no second beforetoggle, change or toggle lengths differ, expected array ["t1 before open>closed at 0"] length 1, got ["change 1", "t1 open>closed", "t2 closed>open"] length 3
  FAIL  canceling beforetoggle at the tab about to open keeps the open tab
  assert_array_equals: lengths differ, expected array ["t1 before open>closed at 0", "t3 before closed>open at 0"] length 2, got ["change 2", "t1 open>closed", "t3 closed>open"] length 3
  FAIL  a tab disabled by a beforetoggle listener does not open
  assert_equals: not opened expected 0 but got 1
  ```
  </details>
- `tabs-element/tests/idl.html`: **failed** (8/10 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  tabs and tab elements have their own interfaces
  assert_true: HTMLTabsElement.activation expected true got false
  FAIL  activation reflects its content attribute, limited to known values
  assert_equals: missing expected (string) "auto" but got (undefined) undefined
  ```
  </details>
- `tabs-element/tests/keyboard.html`: **failed** (7/14 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  the arrow keys stop on a disabled tab without opening it
  assert_equals: focus stops on the disabled tab expected Element node <label>Two</label> but got Element node <label>Three</label>
  FAIL  Home and End go to the first and last tab, disabled or not
  assert_equals: Home goes to a disabled first tab expected Element node <label>One</label> but got Element node <label>Two</label>
  FAIL  with activation="manual", the arrow keys, Home and End move focus and do not open a tab
  assert_equals: the open tab is unchanged expected 0 but got 1
  FAIL  with activation="manual", Enter and Space open the focused tab
  assert_equals: still the second tab expected 1 but got 2
  FAIL  with activation="manual", the tab stop stays at the open tab's label
  assert_equals: the stop is still the open tab's label expected Element node <label>One</label> but got Element node <label>Three</label>
  FAIL  the activation attribute is ASCII case-insensitive, and an invalid value means automatic
  assert_equals: manual, in any case expected 0 but got 1
  FAIL  an arrow key whose switch is canceled moves focus and keeps the open tab
  assert_equals: the first tab stays open expected 0 but got 1
  ```
  </details>
- `tabs-element/tests/rendering.html`: **failed** (5/6 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  ::tab-list and ::tab-panel are supported selectors
  assert_true: ::tab-list expected true got false
  ```
  </details>
- `wpt_internal/tabs-element/selection.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [18452:43164:1217/171559.790:FATAL:third_party\blink\renderer\modules\accessibility\ax_node_object.cc:7037] DCHECK failed: !result. Expected to disallow children for:
  STDERR: * Node: LABEL
  STDERR: * Layout Object: 0x5864021212f8:LayoutBlockFlow (children-inline)	LABEL
  STDERR: * Native role: kTab
  STDERR: * Aria role: kUnknown
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffff462435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffff43cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffff29e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffff29e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::DCheckLogMessage::~DCheckLogMessage [0x7fffff26956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7fffff268bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_modules!blink::AXNodeObject::CanHaveChildren [0x7fff7e6f27f8+548]
  STDERR: 	blink_modules!blink::AXObject::OnInheritedCachedValuesChanged [0x7fff7e74d578+28]
  ```
  </details>
- `wpt_internal/tabs-element/rendering.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [20212:41044:1217/171602.335:FATAL:third_party\blink\renderer\modules\accessibility\ax_node_object.cc:7037] DCHECK failed: !result. Expected to disallow children for:
  STDERR: * Node: LABEL
  STDERR: * Layout Object: 0x49ec021212f8:LayoutBlockFlow (children-inline)	LABEL
  STDERR: * Native role: kTab
  STDERR: * Aria role: kUnknown
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffff462435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffff43cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffff29e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffff29e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::DCheckLogMessage::~DCheckLogMessage [0x7fffff26956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7fffff268bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_modules!blink::AXNodeObject::CanHaveChildren [0x7fff7e6f27f8+548]
  STDERR: 	blink_modules!blink::AXObject::OnInheritedCachedValuesChanged [0x7fff7e74d578+28]
  ```
  </details>
- `wpt_internal/tabs-element/events.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [16136:36432:1217/171604.611:FATAL:third_party\blink\renderer\modules\accessibility\ax_node_object.cc:7037] DCHECK failed: !result. Expected to disallow children for:
  STDERR: * Node: LABEL
  STDERR: * Layout Object: 0xdcc021212f8:LayoutBlockFlow (children-inline)	LABEL
  STDERR: * Native role: kTab
  STDERR: * Aria role: kUnknown
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffff462435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffff43cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffff29e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffff29e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::DCheckLogMessage::~DCheckLogMessage [0x7fffff26956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7fffff268bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_modules!blink::AXNodeObject::CanHaveChildren [0x7fff7e6f27f8+548]
  STDERR: 	blink_modules!blink::AXObject::OnInheritedCachedValuesChanged [0x7fff7e74d578+28]
  ```
  </details>
- `wpt_internal/tabs-element/keyboard.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [18568:26692:1217/171606.883:FATAL:third_party\blink\renderer\modules\accessibility\ax_node_object.cc:7037] DCHECK failed: !result. Expected to disallow children for:
  STDERR: * Node: LABEL
  STDERR: * Layout Object: 0x159c02121528:LayoutBlockFlow (children-inline)	LABEL
  STDERR: * Native role: kTab
  STDERR: * Aria role: kUnknown
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffff462435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffff43cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffff29e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffff29e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::DCheckLogMessage::~DCheckLogMessage [0x7fffff26956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7fffff268bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_modules!blink::AXNodeObject::CanHaveChildren [0x7fff7e6f27f8+548]
  STDERR: 	blink_modules!blink::AXObject::OnInheritedCachedValuesChanged [0x7fff7e74d578+28]
  ```
  </details>
- `wpt_internal/tabs-element/idl.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [19876:43812:1217/171609.178:FATAL:third_party\blink\renderer\modules\accessibility\ax_node_object.cc:7037] DCHECK failed: !result. Expected to disallow children for:
  STDERR: * Node: LABEL
  STDERR: * Layout Object: 0x555c021212f8:LayoutBlockFlow (children-inline)	LABEL
  STDERR: * Native role: kTab
  STDERR: * Aria role: kUnknown
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffff462435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffff43cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffff29e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffff29e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::DCheckLogMessage::~DCheckLogMessage [0x7fffff26956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7fffff268bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_modules!blink::AXNodeObject::CanHaveChildren [0x7fff7e6f27f8+548]
  STDERR: 	blink_modules!blink::AXObject::OnInheritedCachedValuesChanged [0x7fff7e74d578+28]
  ```
  </details>
- `wpt_internal/tabs-element/revealing.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [38700:35632:1217/171611.410:FATAL:third_party\blink\renderer\modules\accessibility\ax_node_object.cc:7037] DCHECK failed: !result. Expected to disallow children for:
  STDERR: * Node: LABEL
  STDERR: * Layout Object: 0x17c4021212f8:LayoutBlockFlow (children-inline)	LABEL
  STDERR: * Native role: kTab
  STDERR: * Aria role: kUnknown
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffff462435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffff43cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffff29e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffff29e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::DCheckLogMessage::~DCheckLogMessage [0x7fffff26956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7fffff268bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_modules!blink::AXNodeObject::CanHaveChildren [0x7fff7e6f27f8+548]
  STDERR: 	blink_modules!blink::AXObject::OnInheritedCachedValuesChanged [0x7fff7e74d578+28]
  ```
  </details>
- `wpt_internal/tabs-element/edge-cases.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [24996:9080:1217/171613.668:FATAL:third_party\blink\renderer\modules\accessibility\ax_node_object.cc:7037] DCHECK failed: !result. Expected to disallow children for:
  STDERR: * Node: LABEL
  STDERR: * Layout Object: 0x6c54021212f8:LayoutBlockFlow (children-inline)	LABEL
  STDERR: * Native role: kTab
  STDERR: * Aria role: kUnknown
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffff462435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffff43cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffff29e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffff29e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::DCheckLogMessage::~DCheckLogMessage [0x7fffff26956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7fffff268bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_modules!blink::AXNodeObject::CanHaveChildren [0x7fff7e6f27f8+548]
  STDERR: 	blink_modules!blink::AXObject::OnInheritedCachedValuesChanged [0x7fff7e74d578+28]
  ```
  </details>
- `wpt_internal/tabs-element/accessibility.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  ```text
  Crash log:
  crash log for renderer (pid <unknown>):
  STDOUT: #CRASHED - renderer
  STDERR: [33444:30384:1217/171615.856:FATAL:third_party\blink\renderer\modules\accessibility\ax_node_object.cc:7037] DCHECK failed: !result. Expected to disallow children for:
  STDERR: * Node: LABEL
  STDERR: * Layout Object: 0x14f4021212f8:LayoutBlockFlow (children-inline)	LABEL
  STDERR: * Native role: kTab
  STDERR: * Aria role: kUnknown
  STDERR: 	base!base::debug::CollectStackTrace [0x7fffff462435+15] (o:\base\debug\stack_trace_win.cc:413)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fffff43cf92+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fffff29e5be+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fffff29e499+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace'::DCheckLogMessage::~DCheckLogMessage [0x7fffff26956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7fffff268bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_modules!blink::AXNodeObject::CanHaveChildren [0x7fff7e6f27f8+548]
  STDERR: 	blink_modules!blink::AXObject::OnInheritedCachedValuesChanged [0x7fff7e74d578+28]
  ```
  </details>

<details><summary>2 passed</summary>

- `tabs-element/tests/revealing.html` (4/4 subtests)
- `tabs-element/tests/selection.html` (5/5 subtests)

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

**Passed**: Renderer-only DOM, style and accessibility code with no new IPC, parsing of untrusted bytes or cross-origin access. GC objects are held with Member<> and traced (the last selected tab, the pending ToggleEvent); the toggle task binds WrapPersistent(this) and is cancelled by replacing its TaskHandle, as details does. Script runs only from events dispatched outside style and layout: toggle in a posted task, change synchronously from a user click or key in a default event handler, as select does. Attribute changes made during insertion (removing a duplicate open attribute) follow details' exclusivity code. Index arithmetic in the keyboard code works on a bounds-checked HeapVector with a non-zero count. With the feature off the tags create HTMLUnknownElement and the UA styles are inside @supports blink-feature(TabsElement), so behaviour is unchanged.

The patch writer's review against Chromium's security guidelines.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
