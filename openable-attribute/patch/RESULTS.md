# Openable attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

0/126 proposal tests; web_tests: 6 tests ran as expected, 1 didn't: New failures: wpt_internal/openable-attribute/groups.html

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

15 tests: 6 passed, 1 skipped, 8 failed.

#### Didn't pass or didn't run

- `openable-attribute/tests/commands.html`: **failed** (0/15 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  toggle opens and closes
  assert_equals: toggle opens a closed element, with no user activation (#commands): the open attribute (#the-open-attribute) expected true but got false
  FAIL  open and close set one state
  assert_equals: close, run twice, leaves it closed (#commands): the open attribute (#the-open-attribute) expected false but got true
  FAIL  The command IDL attribute returns the keywords
  assert_equals: command returns &quot;toggle&quot; in lowercase (#commands) expected &quot;toggle&quot; but got &quot;&quot;
  FAIL  A command event fires first
  assert_equals: one command event fires at the target (#commands) expected 1 but got 0
  FAIL  Canceling the command event stops the command
  assert_equals: positive control: the command event fires (#commands) expected 1 but got 0
  FAIL  The commands are valid only on an openable element
  assert_equals: they are valid as soon as the element is openable (#commands) expected 1 but got 0
  FAIL  A command event listener can make the element not openable
  assert_equals: positive control: it opens the next time: the open attribute (#the-open-attribute) expected true but got false
  FAIL  A disabled button does nothing
  assert_equals: a disabled button does nothing (HTML): whether it is shown (#rendering) expected false but got true
  FAIL  In a form, a command button needs type=button
  assert_equals: in a form, a button with no type runs no command (HTML): whether it is shown (#rendering) expected false but got true
  FAIL  Openable elements inside each other keep their own states
  assert_equals: the outer element closes: the open attribute (#the-open-attribute) expected false but got true
  FAIL  The commands work in a shadow tree
  assert_equals: a button in a shadow tree opens an element there (#commands): the open attribute (#the-open-attribute) expected true but got false
  FAIL  The commands and the popover commands change separate states
  assert_true: toggle opens one that is both (#with-other-attributes) expected true got false
  FAIL  A command event listener can remove the target
  assert_equals: positive control: it opens the next time: the open attribute (#the-open-attribute) expected true but got false
  FAIL  Elements without a group are independent
  assert_equals: without a group, opening one element leaves others open (#groups): the open attribute (#the-open-attribute) expected true but got false
  FAIL  A command event listener can change the state
  assert_equals: toggle goes by the state after the command event, so it closes an element that a listener opened (#commands): whether it is shown (#rendering) expected false but got true</pre>

  </details>
- `openable-attribute/tests/events.html`: **failed** (0/21 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  No event fires for an open element in the page itself
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  A command fires beforetoggle and toggle
  assert_array_equals: beforetoggle fires before it opens, cancelable, with the button as its source; toggle comes in a later task (#opening-and-closing) lengths differ, expected array [&quot;beforetoggle closed-open true open false&quot;] length 1, got [] length 0
  FAIL  Canceling beforetoggle stops opening, not closing
  assert_equals: canceling beforetoggle does not stop closing (#events): the open attribute (#the-open-attribute) expected false but got true
  FAIL  A beforetoggle listener can make the element not openable
  assert_equals: positive control: beforetoggle fired (#events) expected 1 but got 0
  FAIL  A beforetoggle listener can open the element itself
  assert_equals: it is open: the open attribute (#the-open-attribute) expected true but got false
  FAIL  Changing the attribute fires only toggle
  assert_array_equals: adding and removing the attribute fires toggle and no beforetoggle, and changing its value fires nothing (#events) lengths differ, expected array [&quot;toggle o closed-open&quot;, &quot;toggle o open-closed&quot;] length 2, got [] length 0
  FAIL  Toggle events are coalesced
  assert_array_equals: several changes in a row give one toggle event, with the state from before the first (#events) lengths differ, expected array [&quot;beforetoggle o closed-open&quot;, &quot;beforetoggle o open-closed&quot;, &quot;beforetoggle o closed-open&quot;, &quot;toggle o closed-open&quot;] length 4, got [] length 0
  FAIL  No event fires for an element that is open from the start
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  Removing openable from an open element fires toggle
  assert_array_equals: an open element that stops being openable fires toggle and no beforetoggle; a closed one and a dialog fire nothing (#events) lengths differ, expected array [&quot;toggle o open-closed&quot;] length 1, got [] length 0
  FAIL  Adding openable to an element with an open attribute fires toggle
  assert_array_equals: an element with an open attribute that becomes openable fires toggle and no beforetoggle; one without fires nothing (#events) lengths differ, expected array [&quot;toggle o closed-open&quot;] length 1, got [] length 0
  FAIL  The events are trusted
  assert_array_equals: the user agent fires both events (#opening-and-closing, #events) lengths differ, expected array [true, true] length 2, got [] length 0
  FAIL  Removing openable right after opening
  assert_array_equals: an element that opens and at once stops being openable fires one toggle event, which does not say that it is open (#attribute-changes) lengths differ, expected array [&quot;beforetoggle o closed-open&quot;, &quot;toggle o closed-closed&quot;] length 2, got [] length 0
  FAIL  Removing openable and adding it back
  assert_array_equals: the two changes give one event (#attribute-changes) lengths differ, expected array [&quot;toggle o open-open&quot;] length 1, got [] length 0
  FAIL  A coalesced event has the source of the last change
  assert_array_equals: the old state is from before the first change, and the new state and the source are from the last (#attribute-changes) lengths differ, expected array [&quot;closed-closed close&quot;] length 1, got [] length 0
  FAIL  toggle fires in a task
  assert_array_equals: toggle does not fire in a microtask: it is a task of its own (#attribute-changes) lengths differ, expected array [&quot;beforetoggle o closed-open&quot;] length 1, got [] length 0
  FAIL  A beforetoggle listener can call openOpenable()
  assert_equals: it is open: the open attribute (#the-open-attribute) expected true but got false
  FAIL  A beforetoggle listener can remove the element from the document
  assert_true: an element that is taken out of the document during beforetoggle still opens (#opening-and-closing, note) expected true got false
  FAIL  The events do not bubble
  assert_array_equals: the events reach only the element, and are not composed (#events) lengths differ, expected array [&quot;beforetoggle false&quot;, &quot;toggle false&quot;] length 2, got [] length 0
  FAIL  When a beforetoggle listener opens the element, the steps stop
  assert_equals: the listener opened it: the open attribute (#the-open-attribute) expected true but got false
  FAIL  Closing: a beforetoggle listener can make the element not openable
  $(...).closeOpenable is not a function
  FAIL  The source does not outlast the change
  assert_array_equals: a change by the page has no source, whatever button was used before (#opening-and-closing) lengths differ, expected array [&quot;open&quot;, null, &quot;close&quot;, null] length 4, got [] length 0</pre>

  </details>
- `openable-attribute/tests/focus.html`: **failed** (0/16 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  Opening leaves focus on the button
  assert_equals: positive control: it is open: the open attribute (#the-open-attribute) expected true but got false
  FAIL  autofocus
  assert_equals: an element with autofocus gets focus when it opens (#opening-and-closing) expected &quot;i&quot; but got &quot;open&quot;
  FAIL  Closing from the inside returns focus to the button that opened it
  assert_equals: positive control: it is closed: whether it is shown (#rendering) expected false but got true
  FAIL  Closing an element that was open from the start
  assert_equals: with no opener, focus goes to the first button outside that can open it and can have focus (#focus) expected &quot;t&quot; but got &quot;in&quot;
  FAIL  Closing leaves focus elsewhere alone
  promise_test: Unhandled rejection with value: object &quot;TypeError: $(...).closeOpenable is not a function&quot;
  FAIL  The tab order does not change
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  The keyboard and the mouse
  assert_equals: Space on the button opens it (#commands): the open attribute (#the-open-attribute) expected true but got false
  FAIL  Removing the attribute does not return focus
  assert_equals: positive control: it is closed: whether it is shown (#rendering) expected false but got true
  FAIL  Focus in a shadow tree, and a source that is not a button
  promise_test: Unhandled rejection with value: object &quot;TypeError: $(...).openOpenable is not a function&quot;
  FAIL  An opener that is gone
  promise_test: Unhandled rejection with value: object &quot;TypeError: $(...).closeOpenable is not a function&quot;
  FAIL  Returning focus does not scroll
  promise_test: Unhandled rejection with value: object &quot;TypeError: $(...).closeOpenable is not a function&quot;
  FAIL  autofocus on the element itself
  assert_equals: the element itself comes first, if it has autofocus (#opening-and-closing) expected &quot;o&quot; but got &quot;open&quot;
  FAIL  The opener is the one that opened it this time
  promise_test: Unhandled rejection with value: object &quot;TypeError: $(...).closeOpenable is not a function&quot;
  FAIL  Focus on the element itself
  $(...).closeOpenable is not a function
  FAIL  A closed element with hidden=until-found is not focusable
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  An opener that moved to another document
  promise_test: Unhandled rejection with value: object &quot;TypeError: $(...).closeOpenable is not a function&quot;</pre>

  </details>
- `openable-attribute/tests/groups.html`: **failed** (0/16 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  A command that opens one closes the others
  assert_equals: opening one closes the others at once (#groups) expected &quot;b&quot; but got &quot;a&quot;
  FAIL  Setting the attribute or calling a method closes the others
  assert_equals: setting the attribute does the same (#groups) expected &quot;c&quot; but got &quot;ac&quot;
  FAIL  Setting the attribute closes the others at once
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  The last one opened stays open
  assert_equals: of several opened in a row, the last stays open (#groups) expected &quot;c&quot; but got &quot;abc&quot;
  FAIL  The first one in the markup stays open
  assert_equals: of several that are open in the markup, the first stays open (#groups) expected &quot;a&quot; but got &quot;ab&quot;
  FAIL  An open element that joins a group gives way
  assert_equals: an open element that joins by its group name gives way (#groups) expected &quot;a&quot; but got &quot;ad&quot;
  FAIL  What is in a group
  promise_test: Unhandled rejection with value: object &quot;TypeError: root.getElementById(...).openOpenable is not a function&quot;
  FAIL  Canceling beforetoggle leaves the group alone
  promise_test: Unhandled rejection with value: object &quot;TypeError: $(...).openOpenable is not a function&quot;
  FAIL  The order and the source of the toggle events
  assert_array_equals: the toggle event of the one that opens comes first, with the button as its source; the one that closes has no source (#attribute-changes) lengths differ, expected array [&quot;b closed-open x&quot;, &quot;a open-closed null&quot;] length 2, got [] length 0
  FAIL  An element that is closed by its group from the start fires toggle
  assert_equals: the first stays open (#groups) expected &quot;a&quot; but got &quot;ab&quot;
  FAIL  Moving an element, and leaving a group
  promise_test: Unhandled rejection with value: object &quot;TypeError: $(...).openOpenable is not a function&quot;
  FAIL  Groups outside a document
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  Changing the group name
  promise_test: Unhandled rejection with value: object &quot;TypeError: $(...).openOpenable is not a function&quot;
  FAIL  An element that is closed by its group does not return focus
  promise_test: Unhandled rejection with value: object &quot;TypeError: $(...).openOpenable is not a function&quot;
  FAIL  An element that becomes openable and gives way fires one event
  assert_equals: it gives way (#groups) expected &quot;a&quot; but got &quot;ad&quot;
  FAIL  An element that is put back in its group
  promise_test: Unhandled rejection with value: object &quot;TypeError: $(...).openOpenable is not a function&quot;</pre>

  </details>
- `openable-attribute/tests/idl.html`: **failed** (0/10 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  openable and openableGroup reflect their attributes
  assert_equals: openable is false without the attribute (#idl) expected (boolean) false but got (undefined) undefined
  FAIL  There is no open IDL attribute
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  openOpenable() and closeOpenable()
  $(...).openOpenable is not a function
  FAIL  toggleOpenable()
  $(...).toggleOpenable is not a function
  FAIL  The source option
  promise_test: Unhandled rejection with value: object &quot;TypeError: $(...).openOpenable is not a function&quot;
  FAIL  The methods throw on an element that is not openable
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  The methods work outside a document
  div.toggleOpenable is not a function
  FAIL  The source and force options together
  promise_test: Unhandled rejection with value: object &quot;TypeError: $(...).toggleOpenable is not a function&quot;
  FAIL  toggleOpenable() on an element that stops being openable
  $(...).toggleOpenable is not a function
  FAIL  Reflection keeps the value as it is
  assert_equals: openableGroup returns the value as it is (#idl) expected (string) &quot;CheckOut&quot; but got (undefined) undefined</pre>

  </details>
- `openable-attribute/tests/rendering.html`: **failed** (0/32 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  An openable element is closed unless it has an open attribute
  assert_equals: an openable element with no open attribute is closed: whether it is shown (#rendering) expected false but got true
  FAIL  The page can open and close an element with the attribute
  assert_equals: the page removes open: whether it is shown (#rendering) expected false but got true
  FAIL  Removing openable leaves an ordinary element with its open attribute
  assert_true: removing openable leaves open alone (#the-open-attribute, note) expected true got false
  FAIL  An open element matches :open
  assert_true: an open one does (#the-open-attribute) expected true got false
  FAIL  details, dialog, input, and select elements are not openable elements
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  Table parts and list items open with their own display
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  An author display value shows a closed element
  assert_false: positive control: the user agent style hides a closed element (#rendering) expected false got true
  FAIL  hidden and popover are separate states
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  hidden=until-found describes the closed state only
  assert_equals: a table part is not rendered at all (#rendering) expected &quot;none&quot; but got &quot;table-row-group&quot;
  FAIL  A div element can be openable
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  A span element can be openable
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  A section element can be openable
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  A ul element can be openable
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  A table element can be openable
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  A form element can be openable
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  A fieldset element can be openable
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  A textarea element can be openable
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  A button element can be openable
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  A output element can be openable
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  A img element can be openable
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  A canvas element can be openable
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  A iframe element can be openable
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  A label element can be openable
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  A summary element can be openable
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  A unknown element can be openable
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  A x-panel element can be openable
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  SVG and MathML elements are not openable elements
  assert_equals: positive control: an HTML element is closed: whether it is shown (#rendering) expected false but got true
  FAIL  Clones and moved elements keep the state
  assert_equals: a clone of an open element is open (#the-open-attribute): the open attribute (#the-open-attribute) expected true but got false
  FAIL  Table parts and embed have no box while closed, with hidden=until-found
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  hidden=until-found in capitals
  assert_equals: open shows them: whether it is shown (#rendering) expected true but got false
  FAIL  The attribute does not change the role
  assert_equals: positive control: it is closed: whether it is shown (#rendering) expected false but got true
  FAIL  Elements that are never rendered get no box
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false</pre>

  </details>
- `openable-attribute/tests/revealing.html`: **failed** (0/16 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  A link to something inside opens the element
  assert_equals: a link to something inside a closed element opens it (#revealing): the open attribute (#the-open-attribute) expected true but got false
  FAIL  A link to the element itself opens it
  assert_equals: so does a link to the element itself, also a table part (#revealing): the open attribute (#the-open-attribute) expected true but got false
  FAIL  All closed ancestors open
  assert_equals: every closed element around the target opens (#revealing): the open attribute (#the-open-attribute) expected true but got false
  FAIL  An element with hidden=until-found opens, and can be found again
  assert_equals: the element opens (#revealing): the open attribute (#the-open-attribute) expected true but got false
  FAIL  A link into an open element with hidden=until-found changes nothing
  assert_equals: and keeps its hidden attribute (#revealing) expected (string) &quot;until-found&quot; but got (object) null
  FAIL  A link opens one element in a group and closes the other
  assert_equals: the element opens: the open attribute (#the-open-attribute) expected true but got false
  FAIL  A beforematch listener opens one of the ancestors itself
  assert_equals: the inner element opens: the open attribute (#the-open-attribute) expected true but got false
  FAIL  A beforematch listener makes the element not openable
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  A link to slotted content opens an element in the shadow tree
  assert_equals: positive control: it is closed: whether it is shown (#rendering) expected false but got true
  FAIL  A link gives the event no source
  assert_array_equals: the toggle event has no source (#opening-and-closing) lengths differ, expected array [null] length 1, got [] length 0
  FAIL  A text fragment opens an element with hidden=until-found
  assert_true: precondition: the browser supports the openable attribute (#example-detect) expected true got false
  FAIL  Three closed ancestors open
  assert_equals: the inner one of three closed elements opens (#revealing): the open attribute (#the-open-attribute) expected true but got false
  FAIL  A beforematch listener removes the hidden attribute
  assert_equals: the element opens, also when a listener removes its hidden attribute (#revealing): the open attribute (#the-open-attribute) expected true but got false
  FAIL  A beforematch listener opens an outer element with hidden=until-found
  assert_equals: and the inner one opened: the open attribute (#the-open-attribute) expected true but got false
  FAIL  A beforematch listener removes openable, and the outer element still opens
  assert_equals: the element around it still opens (#revealing, note): the open attribute (#the-open-attribute) expected true but got false
  FAIL  A beforematch listener removes openable and hidden, and the outer element still opens
  assert_equals: the element around it still opens (#revealing, note): the open attribute (#the-open-attribute) expected true but got false</pre>

  </details>
- `wpt_internal/openable-attribute/groups.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [12304:29372:1225/113857.644:FATAL:third_party\blink\renderer\core\html\parser\fragment_parser.cc:133] DCHECK failed: CreateMarkup(fragment) == CreateMarkup(fragment2) (&quot;&lt;div id=\&quot;a\&quot; openable=\&quot;\&quot; openablegroup=\&quot;g\&quot; open=\&quot;\&quot;&gt;A&lt;/div&gt;&lt;div id=\&quot;b\&quot; openable=\&quot;\&quot; openablegroup=\&quot;g\&quot; open=\&quot;\&quot;&gt;B&lt;/div&gt;&quot; vs. &quot;&lt;div id=\&quot;a\&quot; openable=\&quot;\&quot; openablegroup=\&quot;g\&quot; open=\&quot;\&quot;&gt;A&lt;/div&gt;&lt;div id=\&quot;b\&quot; openable=\&quot;\&quot; openablegroup=\&quot;g\&quot;&gt;B&lt;/div&gt;&quot;).  supplied value &quot;&lt;div id=\&quot;a\&quot; openable openablegroup=\&quot;g\&quot; open&gt;A&lt;/div&gt;&lt;div id=\&quot;b\&quot; openable openablegroup=\&quot;g\&quot; open&gt;B&lt;/div&gt;&quot;
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffb5f706195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffb5f6e0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffb5f53eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffb5f53ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffb5f50956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffb5f508bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::ParseHTMLFragment [0x7ffb256811ac+77c]
  STDERR: 	blink_core!blink::Element::SetInnerHTMLInternal [0x7ffb255bf3de+19e]
  STDERR: 	blink_core!blink::Element::setInnerHTML [0x7ffb255bf69a+ea]
  STDERR: 	blink_core!blink::V8Element::InstallContextIndependentProperties [0x7ffb25b052a9+1e99]
  STDERR: 	v8!v8::internal::FunctionCallbackArguments::CallOrConstruct [0x7ffb285c8c45+c5]
  STDERR: 	v8!v8::internal::Builtins::InvokeApiFunction [0x7ffb285c77f6+726]</pre>

  </details>
- `wpt_internal/openable-attribute/manual/openable-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>6 passed</summary>

- `wpt_internal/openable-attribute/focus.html`
- `wpt_internal/openable-attribute/idl.html`
- `wpt_internal/openable-attribute/rendering.html`
- `wpt_internal/openable-attribute/revealing.html`
- `wpt_internal/openable-attribute/commands.html`
- `wpt_internal/openable-attribute/events.html`

</details>

### Memory safety: Not passed

606 tests ran as expected, 8 didn't: 7 of them also fail without the feature. New failures: wpt_internal/openable-attribute/groups.html

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

615 tests: 597 passed, 1 skipped, 9 expected failures, 7 known failures, 1 failed.

#### Didn't pass or didn't run

- `wpt_internal/openable-attribute/groups.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [43428:43860:1225/115755.454:FATAL:third_party\blink\renderer\core\html\parser\fragment_parser.cc:133] DCHECK failed: CreateMarkup(fragment) == CreateMarkup(fragment2) (&quot;&lt;div id=\&quot;a\&quot; openable=\&quot;\&quot; openablegroup=\&quot;g\&quot; open=\&quot;\&quot;&gt;A&lt;/div&gt;&lt;div id=\&quot;b\&quot; openable=\&quot;\&quot; openablegroup=\&quot;g\&quot; open=\&quot;\&quot;&gt;B&lt;/div&gt;&quot; vs. &quot;&lt;div id=\&quot;a\&quot; openable=\&quot;\&quot; openablegroup=\&quot;g\&quot; open=\&quot;\&quot;&gt;A&lt;/div&gt;&lt;div id=\&quot;b\&quot; openable=\&quot;\&quot; openablegroup=\&quot;g\&quot;&gt;B&lt;/div&gt;&quot;).  supplied value &quot;&lt;div id=\&quot;a\&quot; openable openablegroup=\&quot;g\&quot; open&gt;A&lt;/div&gt;&lt;div id=\&quot;b\&quot; openable openablegroup=\&quot;g\&quot; open&gt;B&lt;/div&gt;&quot;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ParseHTMLFragment [0x7ff6e6f5bbee+e5e]
  STDERR: 	content_shell!blink::Element::SetInnerHTMLInternal [0x7ff6e06ca8a9+419]
  STDERR: 	content_shell!blink::Element::setInnerHTML [0x7ff6e06caf71+2a1]</pre>

  </details>
- `external/wpt/html/semantics/popovers/popover-focus-source-contenteditable.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Focus navigation goes to popover after contenteditable source.
    assert_equals: Test with contenteditable source.: Step 4 expected Element node &lt;a href=&quot;#&quot; id=&quot;afterSource1&quot;&gt;after source1&lt;/a&gt; but got Element node &lt;div contenteditable=&quot;&quot; id=&quot;source1&quot;&gt;source1&lt;/div&gt;
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/input-file-causes-crash.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [22848:1268:1225/115804.638:FATAL:third_party\blink\renderer\platform\wtf\casting.h:139] Check failed: IsA&lt;Derived&gt;(from). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::CheckLogMessage::~CheckLogMessage [0x7ff6dca6a7e0+b0] (D:\src\chromium\src\base\check.cc:205)
  STDERR: 	content_shell!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7ff6dca6a0bb+b] (D:\src\chromium\src\base\check.cc:378)
  STDERR: 	content_shell!blink::To&lt;blink::HTMLInputElement,blink::Element&gt; [0x7ff6e8884f07+177]
  STDERR: 	content_shell!blink::AXNodeObject::NativeTextAlternative [0x7ff6e8e21f35+5c35]
  STDERR: 	content_shell!blink::AXNodeObject::TextAlternative [0x7ff6e8e17796+1cb6]</pre>

  </details>
- `accessibility/role-attribute.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  Explicit Item 1
  Explicit Item 2
  Explicit Item 3
  Implicit Item 1
  Implicit Item 2
  Implicit Item 3
  Explicit Option 1
  Explicit Option 2
  Implicit Option 1
  Implicit Option 2
  Explicit dropdown 1
  Explicit dropdown 2
  Implicit dropdown 1
  Implicit dropdown 2
  This tests that the role attribute is not missed.</pre>

  </details>
- `accessibility/spelling-markers.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Spelling markers should be reported in input text fields.
    assert_equals: expected 1 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/popovers/popover-hide-inactive-document.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] hidePopover() hides a showing popover=auto once its iframe is removed
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  [FAIL] hidePopover() hides a showing popover=auto once its iframe navigates away
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  [FAIL] hidePopover() hides a showing popover=manual once its iframe is removed
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  [FAIL] hidePopover() hides a showing popover=manual once its iframe navigates away
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/inline-text-input.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  Demonstrates that accessible inline text boxes can be found within an input type=text.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  FAIL axInlineTextBox.role should be AXRole: AXInlineTextBox. Was AXRole: AXGenericContainer.
  FAIL axInlineTextBox.name should be Value. Was .
  PASS successfullyParsed is true
  TEST COMPLETE</pre>

  </details>
- `accessibility/native-select-activedescendant.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] An active descendant should be exposed on the menu list popup when an option is selected and the select element is focused.
    assert_equals: expected 1 but got 2
  [FAIL] An active descendant should not be exposed on the menu list popup when the select element is not focused.
    assert_equals: expected 1 but got 2
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/scroll-containers.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS TIMEOUT CRASH FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Test scroll container APIs.
    assert_true: expected true got undefined
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/customizable-select-option-hidden-text-replaced-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [13644:21676:1225/120215.053:FATAL:third_party\blink\renderer\modules\accessibility\ax_object_cache_impl.cc:4706] DCHECK failed: !ax_object-&gt;IsMissingParent(). Tree update: kChildrenChanged on &quot;GenericContainer&quot; axid#2720 &lt;slot&gt; needsToUpdateCachedValues inUserAgentShadowRoot:&lt;option.dirty#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 isMissingParent missingLayout inLabelOrDesc
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::AXObjectCacheImpl::FireTreeUpdatedEventForAXID [0x7ff6e8848e06+df6]
  STDERR: 	content_shell!blink::AXObjectCacheImpl::ProcessCleanLayoutCallbacks [0x7ff6e88313d4+7c4]
  STDERR: 	content_shell!blink::AXObjectCacheImpl::CommitAXUpdates [0x7ff6e882aa5d+e1d]</pre>

  </details>
- `accessibility/aria-combo-box-with-delay-add.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS TIMEOUT CRASH FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] An option with an activedescendant pointing to it is selected.
    assert_true: State1 should be focusable. expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/customizable-select-option-text-replaced-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [24152:22436:1225/120133.182:FATAL:third_party\blink\renderer\modules\accessibility\ax_relation_cache.cc:465] DCHECK failed: false. Unowned child should have natural parent:
  STDERR: * Child: &quot;GenericContainer&quot; axid#6671 &lt;slot&gt; childCachedValuesNeedUpdate inUserAgentShadowRoot:&lt;option#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 missingLayout
  STDERR: * Actual parent: &quot;MenuListOption&quot; axid#6672 &lt;option#opt&gt; focusable hasShadowRoot inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 hasDirtyDescendants missingLayout
  STDERR: * Natural ax parent: &lt;AXObject nullptr&gt;
  STDERR: * Natural dom parent: null #0
  STDERR: * Owners to update:
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-video-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Unhandled rejection: The element has no supported sources.
  [FAIL] invoking video with play-pause action makes video play
    assert_false: expected false got true
  [FAIL] invoking playing video with play-pause action pauses it
    assert_false: expected false got true
  [FAIL] invoking video with play action makes video play
    assert_false: expected false got true
  [FAIL] invoking playing video with play action is a no-op
    assert_false: expected false got true
  [FAIL] invoking playing video with pause action makes it pause
    assert_false: expected false got true
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/customizable-select-option-element-removed-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [38972:9336:1225/115900.115:FATAL:third_party\blink\renderer\modules\accessibility\ax_relation_cache.cc:465] DCHECK failed: false. Unowned child should have natural parent:
  STDERR: * Child: &quot;GenericContainer&quot; axid#3871 &lt;slot&gt; inUserAgentShadowRoot:&lt;option#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=2 missingLayout inLabelOrDesc
  STDERR: * Actual parent: &quot;MenuListOption&quot; axid#3872 &lt;option#opt&gt; focusable hasShadowRoot inMenuList isHiddenViaCSS #children=1 hasDirtyDescendants missingLayout inLabelOrDesc
  STDERR: * Natural ax parent: &lt;AXObject nullptr&gt;
  STDERR: * Natural dom parent: null #0
  STDERR: * Owners to update:
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)</pre>

  </details>
- `accessibility/show-context-menu-shadowdom.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS TIMEOUT CRASH FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] can use accessibility to show context menu on element that&#39;s obscured behind another
    Cannot read properties of undefined (reading &#39;role&#39;)
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/slot-poison.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA40210A3D8 URL: about:blank?reset-web-test</pre>

  </details>
- `accessibility/notification-listeners.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  CONSOLE MESSAGE: got Focus on slider
  CONSOLE MESSAGE: got Focus on global
  CONSOLE MESSAGE: got Blur on select
  CONSOLE MESSAGE: got Blur on global
  CONSOLE MESSAGE: got Focus on slider
  This is a testharness.js-based test.
  [FAIL] This tests that a notification listener on an element only listens to that one element, and that a global notification listener listens to all notifications.
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/openable-attribute/manual/openable-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>597 passed</summary>

- `wpt_internal/openable-attribute/idl.html`
- `wpt_internal/openable-attribute/focus.html`
- `wpt_internal/openable-attribute/revealing.html`
- `wpt_internal/openable-attribute/events.html`
- `wpt_internal/openable-attribute/rendering.html`
- `wpt_internal/openable-attribute/commands.html`
- `accessibility/aria-owns-grid.html`
- `accessibility/inline-text-textarea.html`
- `accessibility/aria-orientation.html`
- `accessibility/canvas-description-and-role.html`
- `accessibility/aria-meter-value.html`
- `accessibility/canvas-fallback-content-labels.html`
- `accessibility/name-calc-native-markup-input-buttons.html`
- `accessibility/input-mixed.html`
- `accessibility/aria-owns-deferred-restore-cycle-check.html`
- `accessibility/text-changes-with-relations.html`
- `accessibility/accessibility-object-detached.html`
- `accessibility/css-generated-content.html`
- `accessibility/aria-role-menu-with-shadow-root-parent-crashes.html`
- `accessibility/contenteditable-hidden-div.html`
- `accessibility/svg-table-role-change-detach-crash.html`
- `accessibility/duplicate-child-nodes.html`
- `accessibility/aria1.1-combo-box-with-delay.html`
- `accessibility/selection-change-notification-on-selection-removed.html`
- `accessibility/aria-modal.html`
- `accessibility/is-richly-editable.html`
- `accessibility/aria-checkbox-checked.html`
- `accessibility/noscript-name-contribution.html`
- `accessibility/selection-change-notification-statictext.html`
- `accessibility/aria-tables.html`
- `accessibility/element-internals-aria.html`
- `accessibility/set-selection-link.html`
- `accessibility/in-page-link-target.html`
- `accessibility/set-selection-child-offset.html`
- `accessibility/presentation-owned-elements.html`
- `accessibility/draw-focus-if-needed.html`
- `accessibility/aria-hidden-children-not-in-text-from-content.html`
- `accessibility/reparent-crash.html`
- `accessibility/contenteditable-caret-position.html`
- `accessibility/image-map-identifier-changed-001.html`
- `accessibility/color-changed.html`
- `accessibility/default-language.html`
- `accessibility/canvas-fallback-content.html`
- `accessibility/named-section-or-region.html`
- `accessibility/clickable-with-handler-on-window.html`
- `accessibility/accessibility-beforematch-marker-crash.html`
- `accessibility/aria-labelledby-overrides-aria-labeledby.html`
- `accessibility/non-native-image-crash.html`
- `accessibility/table-dynamic-properties.html`
- `accessibility/selection-change-notification-input.html`
- `accessibility/img-srcset-1x.html`
- `accessibility/display-table-cell-causes-crash.html`
- `accessibility/dl-role.html`
- `accessibility/scroll-to-make-visible-div-overflow.html`
- `accessibility/animation-policy-background-image.html`
- `accessibility/svg-image.html`
- `accessibility/computed-name.html`
- `accessibility/inline-text-changes.html`
- `accessibility/slider-crash.html`
- `accessibility/aria-labelledby-overrides-label.html`
- `accessibility/scroll-window-horiz-sends-notification.html`
- `accessibility/show-context-menu-crash.html`
- `accessibility/element-internals-role.html`
- `accessibility/details-summary-crash.html`
- `accessibility/multiple-text-nodes.html`
- `accessibility/table-detection.html`
- `accessibility/title-ui-element-correctness.html`
- `accessibility/language-attribute-and-meta-tag.html`
- `accessibility/content-changed-notification-causes-crash.html`
- `accessibility/css-first-letter-children.html`
- `accessibility/image-map-inserted-or-removed-001.html`
- `accessibility/editable-root.html`
- `accessibility/block-in-inline.html`
- `accessibility/listbox-enabled-states.html`
- `accessibility/scroll-to-make-visible-nested-2.html`
- `accessibility/canvas-accessibilitynodeobject.html`
- `accessibility/inline-continuations.html`
- `accessibility/textbox-role-on-contenteditable-crash.html`
- `accessibility/language-in-canvas.html`
- `accessibility/aria-slider-increment-decrement.html`
- `accessibility/insert-selected-option-into-select-causes-crash.html`
- `accessibility/table-nofirstbody.html`
- `accessibility/menu-list-sends-change-notification.html`
- `accessibility/label-for-control-hittest.html`
- `accessibility/table-modification-crash.html`
- `accessibility/aria-owns-presentational-node-edge-cases.html`
- `accessibility/name-calc-img.html`
- `accessibility/svg-path-crash.html`
- `accessibility/table-one-cell.html`
- `accessibility/scroll-window-sends-notification.html`
- `accessibility/aria-multiselect-state.html`
- `accessibility/contenteditable-notifications.html`
- `accessibility/input-date-time-default-action.html`
- `accessibility/aria-owns-dynamic-changes-2.html`
- `accessibility/table-header-column-row.html`
- `accessibility/select-option-click.html`
- `accessibility/scroll-to-global-point-nested.html`
- `accessibility/display-inline-block-crash.html`
- `accessibility/language-meta-tag-dynamically-changing.html`
- `accessibility/aria-owns-finalizing-tree-dirty-relation-cache.html`
- `accessibility/table-caption.html`
- `accessibility/table-with-rules.html`
- `accessibility/name-calc-inputs.html`
- `accessibility/aria-describedby-on-input.html`
- `accessibility/image-map-usemap-removed-crash.html`
- `accessibility/hang-in-isignored.html`
- `accessibility/svg-bounds.html`
- `accessibility/image-map-inserted-or-removed-002.html`
- `accessibility/name-calc-control-in-label.html`
- `accessibility/inline-text-bounds-for-range-br.html`
- `accessibility/anonymous-render-block-in-continuation-causes-crash.html`
- `accessibility/link-inside-label.html`
- `accessibility/aria-combo-box-with-delay.html`
- `accessibility/text-CSS-generated-content-default-action.html`
- `accessibility/aria-owns-ignores-leafs.html`
- `accessibility/button-press-action.html`
- `accessibility/description-calc-summary.html`
- `accessibility/aria-relations-should-ignore-hidden-targets.html`
- `accessibility/display-contents.html`
- `accessibility/other-aria-attribute-change-sends-notification.html`
- `accessibility/selection-dom-events.html`
- `accessibility/image-loaded-crash.html`
- `accessibility/menu-list-selection-changed.html`
- `accessibility/option-removed-from-shadow-dom-crash.html`
- `accessibility/disabled-controls-not-focusable.html`
- `accessibility/is-ignored-change-sends-notification.html`
- `accessibility/text-change-notification.html`
- `accessibility/list-with-selection.html`
- `accessibility/ariaControlsElements-with-tabs.html`
- `accessibility/aria-owns-deferred-parent-restoration.html`
- `accessibility/aria-grid-readonly-propagation.html`
- `accessibility/removed-continuation-element-causes-crash.html`
- `accessibility/aria-presentational-role.html`
- `accessibility/change-to-whitespace.html`
- `accessibility/aria-hidden-updates-alldescendants.html`
- `accessibility/table-with-aria-role.html`
- `accessibility/aria-toggle-button-with-title.html`
- `accessibility/aria-row-name.html`
- `accessibility/native-slider-synthesized-events-on-action.html`
- `accessibility/no-crash-modifying-dom-in-notification-callback.html`
- `accessibility/div-within-anchors-causes-crash.html`
- `accessibility/table-cell-for-column-and-row-crash.html`
- `accessibility/aria-hidden.html`
- `accessibility/clickable-with-handler-on-document.html`
- `accessibility/interest-for.html`
- `accessibility/textarea-selection.html`
- `accessibility/selection-states.html`
- `accessibility/table-cell-spans.html`
- `accessibility/image-map-usemap-changed-001.html`
- `accessibility/image-map-update-parent-crash.html`
- `accessibility/nochildren-elements.html`
- `accessibility/ariaActiveDescendantElement.html`
- `accessibility/first-letter-text-transform.html`
- `accessibility/computed-role.html`
- `accessibility/menu-item-crash.html`
- `accessibility/image-map-aria-owns-002.html`
- `accessibility/dirty-descendants-ignored-ancestor-gap-crash.html`
- `accessibility/table-with-hidden-head-section.html`
- `accessibility/meter-value.html`
- `accessibility/label-element-press.html`
- `accessibility/animation-policy.html`
- `accessibility/reach-and-scroll-overflow-div-without-mouse.html`
- `accessibility/table-notbody.html`
- `accessibility/table-destroyed-crash.html`
- `accessibility/computed-text-with-height-0.html`
- `accessibility/link-inside-button-accessible-text.html`
- `accessibility/button-title-uses-inner-img-alt.html`
- `accessibility/continuation.html`
- `accessibility/aria-owns-parentless-ancestor-cycle.html`
- `accessibility/disabled-controls.html`
- `accessibility/sparse-attributes.html`
- `accessibility/adopt-node-causes-crash.html`
- `accessibility/form-role-updated-after-label-change.html`
- `accessibility/slider-keydown-crash.html`
- `accessibility/aria-readonly.html`
- `accessibility/image-inside-link.html`
- `accessibility/image-map-with-indirect-area-crash.html`
- `accessibility/selection-change-notification-aria-textbox.html`
- `accessibility/inline-text-bidi-bounds-for-range.html`
- `accessibility/aria-tab-roles.html`
- `accessibility/name-calc-figure.html`
- `accessibility/name-calc-svg.html`
- `accessibility/accname-recursive-combobox.html`
- `accessibility/image-map-aria-owns-001.html`
- `accessibility/name-calc-presentational.html`
- `accessibility/inline-text-change-style.html`
- `accessibility/scroll-to-make-visible-with-subfocus.html`
- `accessibility/createAttributeNS06-crash.html`
- `accessibility/aria-controls-with-tabs.html`
- `accessibility/description-calc-inputs.html`
- `accessibility/presentational-leaf.html`
- `accessibility/description-calc-native-markup-input-buttons.html`
- `accessibility/move-before-list-marker-crash.html`
- `accessibility/chromium-only-roles.html`
- `accessibility/media-controls.html`
- `accessibility/input-type-range-value-change-event.html`
- `accessibility/aria-owns.html`
- `accessibility/listitem-presentation-inherited.html`
- `accessibility/ariaControlsElements.html`
- `accessibility/inline-text-word-boundary-causes-crash.html`
- `accessibility/aria-hidden-update.html`
- `accessibility/aria-combo-box.html`
- `accessibility/get-selection-images.html`
- `accessibility/click-event.html`
- `accessibility/insert-adjacent-html-causes-crash.xhtml`
- `accessibility/aria-checkbox-sends-notification.html`
- `accessibility/aria-none-role.html`
- `accessibility/aria-labelledby-on-input.html`
- `accessibility/nested-layout-crash.html`
- `accessibility/radio-button-title-label.html`
- `accessibility/input-type-text-selection.html`
- `accessibility/adjacent-continuations-cause-assertion-failure.html`
- `accessibility/removed-anonymous-block-child-causes-crash.html`
- `accessibility/image-map-usemap-changed-002.html`
- `accessibility/parent-is-included-in-tree.html`
- `accessibility/role-change.html`
- `accessibility/name-calc-ariaLabelledByElements.html`
- `accessibility/selection-affinity.html`
- `accessibility/continuation4.html`
- `accessibility/contenteditable-table-check-causes-crash.html`
- `accessibility/clickable-with-handler-on-body.html`
- `accessibility/description-calc-aria-describedby.html`
- `accessibility/img-alt-tag-only-whitespace.html`
- `accessibility/editable-anonymous-block.html`
- `accessibility/spinbutton-value.html`
- `accessibility/image-link-inline-cont.html`
- `accessibility/content-visibility-auto-grid-nested-size-container.html`
- `accessibility/aria1.1-combo-box.html`
- `accessibility/table-with-grid-roles.html`
- `accessibility/table-cells-with-colspan.html`
- `accessibility/image-map-usemap-removed-successive-images.html`
- `accessibility/aria-activedescendant-events.html`
- `accessibility/ellipsis-text.html`
- `accessibility/animated-image-loaded-events.html`
- `accessibility/scroll-to-make-visible-main-window.html`
- `accessibility/aria-fallback-roles.html`
- `accessibility/aria-roles.html`
- `accessibility/aria-used-on-image-maps.html`
- `accessibility/continuation2.html`
- `accessibility/set-selection-whitespace.html`
- `accessibility/input-type-range-value-change.html`
- `accessibility/contenteditable-selection-with-ignored-nodes.html`
- `accessibility/name-calc-aria-owns.html`
- `accessibility/aria-owns-modal-dialog-image-map.html`
- `accessibility/focusable-span.html`
- `accessibility/aria-labelledby-stay-within.html`
- `accessibility/description-calc-table-caption.html`
- `accessibility/name-calc-visibility.html`
- `accessibility/table-headers.html`
- `accessibility/input-type-text-caret-position.html`
- `accessibility/disabled-not-selectable.html`
- `accessibility/scroll-marker-pseudo-element-reparent-crash.html`
- `accessibility/aria-flowto.html`
- `accessibility/legend.html`
- `accessibility/font-changed.html`
- `accessibility/clickable-with-handler-on-document-element.html`
- `accessibility/aria-owns-radio-button-group-removal.html`
- `accessibility/table-with-presentation-role.html`
- `accessibility/draw-element-image-figure.html`
- `accessibility/non-data-table-cell-title-ui-element.html`
- `accessibility/inline-text-bounds-for-range.html`
- `accessibility/table-column-track-merging.html`
- `accessibility/aria-owns-modal-dialog-pruning.html`
- `accessibility/name-calc-native-markup-buttons.html`
- `accessibility/accessibility-hit-test-crash.html`
- `accessibility/children-changed-in-canvas.html`
- `accessibility/input-type-text-value-change-event.html`
- `accessibility/clickable.html`
- `accessibility/aria-checkbox-checked-mixed.html`
- `accessibility/image-map-name-changed-crash.html`
- `accessibility/not-ignore-landmark-roles.html`
- `accessibility/selection-change-notification-textarea.html`
- `accessibility/parent-element-of-detached-object-crash.html`
- `accessibility/container-node-delete-causes-crash.html`
- `accessibility/shadow-dom-detached-crash.html`
- `accessibility/table-with-th-role-gridcell-crash.html`
- `accessibility/idref-newlines.html`
- `accessibility/table-remove-cell-crash.html`
- `accessibility/presentational-elements-with-focus.html`
- `accessibility/accname-empty-textbox-with-placeholder.html`
- `accessibility/aria-label.html`
- `accessibility/option-aria-checked.html`
- `accessibility/contenteditable-selection.html`
- `accessibility/element-role-mapping-normal.html`
- `accessibility/svg-is-part-of-same-line.html`
- `accessibility/scroll-to-global-point-main-window.html`
- `accessibility/image-map-inserted-or-removed-004.html`
- `accessibility/add-to-menu-list-crashes.html`
- `accessibility/textarea-caret-position.html`
- `accessibility/selection-change-notification-contenteditable.html`
- `accessibility/input-image-alt.html`
- `accessibility/description-calc-ariaDescribedByElements.html`
- `accessibility/table-row-with-aria-role.html`
- `accessibility/img-fallsback-to-title.html`
- `accessibility/calling-accessibility-methods-with-pending-layout-causes-crash.html`
- `accessibility/updating-attribute-in-table-causes-crash.html`
- `accessibility/long-text.html`
- `accessibility/aria-hidden-with-elements.html`
- `accessibility/aria-owns-sends-notification.html`
- `accessibility/bounds-calc.html`
- `accessibility/img-aria-button-alt-tag.html`
- `accessibility/heading-level.html`
- `accessibility/name-calc-button-inside-option.html`
- `accessibility/crash-with-noelement-selectbox.html`
- `accessibility/font-size-with-zoom-enabled.html`
- `accessibility/image-map1.html`
- `accessibility/crash-on-accessing-properties-at-initial-state.html`
- `accessibility/ariaControlsElements-elementInternals-with-tabs.html`
- `accessibility/aria-disabled.html`
- `accessibility/press-works-on-text-fields.html`
- `accessibility/aria-controls.html`
- `accessibility/name-calc-aria-label.html`
- `accessibility/table-cells.html`
- `accessibility/focusable-div.html`
- `accessibility/aria-setsize-posinset.html`
- `accessibility/canvas-fallback-content-2.html`
- `accessibility/hidden-document-lang-change-on-removed-form-crash.html`
- `accessibility/img-srcset-2x.html`
- `accessibility/scroll-to-make-visible-nested.html`
- `accessibility/name-calc-aria-hidden.html`
- `accessibility/table-detection-display-flex.html`
- `accessibility/name-calc-summary.html`
- `accessibility/image-map2.html`
- `accessibility/element-internals-aria-activedescendant.html`
- `accessibility/show-context-menu.html`
- `accessibility/aria-activedescendant.html`
- `accessibility/appearance-affects-role.html`
- `accessibility/multiselect-list-reports-active-option.html`
- `accessibility/selection-follows-focus.html`
- `accessibility/anchor-linked-anonymous-block-crash.html`
- `accessibility/table-with-empty-thead-causes-crash.html`
- `accessibility/image-map-bounds.html`
- `accessibility/role-hidden-element.html`
- `accessibility/aria-hidden-hides-all-elements.html`
- `accessibility/table-with-aria-hidden-ancestor-toggle.html`
- `accessibility/aria-scrollbar-role.html`
- `accessibility/aria-option-role.html`
- `accessibility/corresponding-control-deleted-crash.html`
- `accessibility/document-element-display-none-crash.html`
- `accessibility/background-image-loaded-events.html`
- `accessibility/aria-owns-crash.html`
- `accessibility/draw-element-with-drawable-and-non-drawable.html`
- `accessibility/inline-text-box-next-on-line.html`
- `accessibility/menu-list-popup-reuses-objects.html`
- `accessibility/element-role-mapping-focusable.html`
- `accessibility/dimensions-include-descendants.html`
- `accessibility/name-calc-group-inside-treeitem.html`
- `accessibility/svg-g-not-ignored.html`
- `accessibility/input-type-range-aria-value.html`
- `accessibility/first-letter-text-transform-causes-crash.html`
- `accessibility/display-none-change.html`
- `accessibility/whitespace-in-name-calc.html`
- `accessibility/aria-treeitem-checkable.html`
- `accessibility/press-works-on-control-types-pointer-events.html`
- `accessibility/image-map-inserted-or-removed-003.html`
- `accessibility/table-row-role-crash.html`
- `accessibility/main-element.html`
- `accessibility/secure-textfield-title-ui.html`
- `accessibility/aria-labelledby-overrides-aria-label.html`
- `accessibility/crashing-a-tag-in-map.html`
- `accessibility/br-element-has-correct-title.html`
- `accessibility/crash-adopt-node-from-new-document.html`
- `accessibility/platform-name.html`
- `accessibility/crash-determining-aria-role-when-label-present.html`
- `accessibility/aria-labelledby-elements-reflection.html`
- `accessibility/svg-g-ignored.html`
- `accessibility/aria-list-and-listitem.html`
- `accessibility/press-works-on-control-types.html`
- `accessibility/image-map-title-causes-crash.html`
- `accessibility/menu-list-open.html`
- `accessibility/color-well.html`
- `accessibility/input-type-password-value-and-selection.html`
- `accessibility/image-loaded-events.html`
- `accessibility/css-styles.html`
- `accessibility/aria-slider-value.html`
- `accessibility/aria-owns-dynamic-changes.html`
- `accessibility/image-link.html`
- `accessibility/aria-owns-focus-inside-aria-hidden.html`
- `accessibility/set-selection-images.html`
- `accessibility/img-map-text-change-crash.html`
- `accessibility/input-aria-required.html`
- `accessibility/listbox-focus.html`
- `accessibility/readonly.html`
- `accessibility/name-calc-aria-labelledby.html`
- `accessibility/name-calc-recursive.html`
- `accessibility/aria-owns-hidden-owner.html`
- `accessibility/image-map-identifier-changed-002.html`
- `external/wpt/css/selectors/open-pseudo.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1d.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-infinite-loop.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1c.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1g.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-007.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-2.svg`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-scroll-to-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1b.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-004.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-005.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-fragment-navigation.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-ua-stylesheet.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1f.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-and-details.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1e.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1a.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-window-find-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-content-user-modify.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-summary-change-after-rendering.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-top-layer-elements-in-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/closed-details-layout-apis.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-ax-slot-recalc-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-keyboard-activation.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-name-exclusivity-fragment-insertion.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-details-element-fragment.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggleEvent.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute-dynamic-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/modified-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-findstring-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-cq-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-add-summary.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source-commandfor.tentative.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-hints.html`
- `external/wpt/html/semantics/popovers/chrome-392042073-crash.html`
- `external/wpt/html/semantics/popovers/input-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-during-focusing-steps.html`
- `external/wpt/html/semantics/popovers/popover-open-display.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test3`
- `external/wpt/html/semantics/popovers/toggleevent-interface.html`
- `external/wpt/html/semantics/popovers/popover-focus-across-slot.html`
- `external/wpt/html/semantics/popovers/popover-focus-blur-crash.html`
- `external/wpt/html/semantics/popovers/popover-move-documents-during-hide.html`
- `external/wpt/html/semantics/popovers/popover-hint-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree-nested.html`
- `external/wpt/html/semantics/popovers/popover-iframe-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?imperative`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test1`
- `external/wpt/html/semantics/popovers/popover-focus-4.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command.html`
- `external/wpt/html/semantics/popovers/popover-move-documents.html`
- `external/wpt/html/semantics/popovers/popover-textarea-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandforelement`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-scroll-within.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-opening-event.html`
- `external/wpt/html/semantics/popovers/popover-active-document.html`
- `external/wpt/html/semantics/popovers/popover-self-invoke.html`
- `external/wpt/html/semantics/popovers/popover-hidden-appearance.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-combinations.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-inside-popover.html`
- `external/wpt/html/semantics/popovers/popover-manual-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.tentative.html`
- `external/wpt/html/semantics/popovers/popover-synthetic-keydown.html`
- `external/wpt/html/semantics/popovers/popover-hint-loseinterest-show-child.html`
- `external/wpt/html/semantics/popovers/popover-dialog-hide-events.html`
- `external/wpt/html/semantics/popovers/popover-change-type.html`
- `external/wpt/html/semantics/popovers/popover-attribute-basic.html`
- `external/wpt/html/semantics/popovers/popover-attribute-all-elements.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-with-children.tentative.html`
- `external/wpt/html/semantics/popovers/popover-checkbox-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-touch-scroll.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandfor`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-change-type-crash.html`
- `external/wpt/html/semantics/popovers/popover-auto-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-minimum-role.html`
- `external/wpt/html/semantics/popovers/popover-nested-in-button.html`
- `external/wpt/html/semantics/popovers/popover-dialog-appearance.html`
- `external/wpt/html/semantics/popovers/popover-inside-display-none.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nested-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-overflow-visible.html`
- `external/wpt/html/semantics/popovers/popover-overlay.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-hint.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-interactions.html`
- `external/wpt/html/semantics/popovers/label-in-invoker.html`
- `external/wpt/html/semantics/popovers/popover-target-element-disabled.html`
- `external/wpt/html/semantics/popovers/popover-anchor-display-none.tentative.html`
- `external/wpt/html/semantics/popovers/popovertarget-disabled-fieldset.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.html`
- `external/wpt/html/semantics/popovers/popover-document-open.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test2`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-adopt-during-beforetoggle-crash.html`
- `external/wpt/html/semantics/popovers/popover-appearance.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting.html`
- `external/wpt/html/semantics/popovers/popover-stacking.html`
- `external/wpt/html/semantics/popovers/togglePopover.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree.html`
- `external/wpt/html/semantics/popovers/popover-open-in-beforetoggle.html`
- `external/wpt/html/semantics/popovers/popover-hidden-display.html`
- `external/wpt/html/semantics/popovers/popovertarget-reflection.html`
- `external/wpt/html/semantics/popovers/popover-alignment-001.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-button.html`
- `external/wpt/html/semantics/popovers/popover-removal.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus-navigation.html`
- `external/wpt/html/semantics/popovers/popover-focus-3.html`
- `external/wpt/html/semantics/popovers/invoker-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-close-request.html`
- `external/wpt/html/semantics/popovers/button-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-stacking-context.html`
- `external/wpt/html/semantics/popovers/popover-focus-inert-invoker.html`
- `external/wpt/html/semantics/popovers/popover-hover-active-ancestors.html`
- `external/wpt/html/semantics/popovers/popover-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-types-with-hints.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nesting.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-previous-crash.html`
- `external/wpt/html/semantics/popovers/popover-hint-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-anchor-transition.tentative.tentative.html`
- `external/wpt/html/semantics/popovers/light-dismiss-remove-target.html`
- `external/wpt/html/semantics/popovers/popover-progress-backdrop.html`
- `external/wpt/html/semantics/popovers/hide-other-popover-side-effects.html`
- `external/wpt/html/semantics/popovers/popover-focus-tabindex.html`
- `external/wpt/html/semantics/popovers/popover-focus-harness.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute-hint.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-text.html`
- `external/wpt/html/semantics/popovers/popover-backdrop-appearance.html`
- `external/wpt/html/semantics/popovers/popover-invoker-reset.html`
- `external/wpt/html/semantics/popovers/popover-root-crash.html`
- `external/wpt/html/semantics/popovers/popover-img-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-focus-form-control.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-on-scroll.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-disabled-button.html`
- `external/wpt/html/semantics/popovers/popover-contain-paint-dynamic-z-order.html`
- `external/wpt/html/semantics/popovers/popover-removal-2.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-slot.html`
- `external/wpt/html/semantics/popovers/popover-types.html`
- `external/wpt/html/semantics/popovers/popover-toggle-event-reentrancy.html`
- `external/wpt/html/semantics/popovers/popover-source-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?popovertargetelement`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command-edge-cases.html`
- `external/wpt/html/semantics/popovers/popover-anchor-multicol-display.html`
- `external/wpt/html/semantics/popovers/popover-alignment-002.html`
- `external/wpt/html/semantics/popovers/popover-slotted-host-removal-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-contextmenu.html`
- `external/wpt/html/semantics/popovers/imperative-invokers.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display-2.html`
- `external/wpt/html/semantics/popovers/popover-focus.html`
- `external/wpt/html/semantics/popovers/popover-and-svg.html`
- `external/wpt/html/semantics/popovers/popover-remove-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-removal-hides.html`
- `external/wpt/html/semantics/popovers/popover-events.html`
- `external/wpt/html/semantics/popovers/popover-toggle-source.html`
- `external/wpt/html/semantics/popovers/popover-hint-hierarchy.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-anchor.tentative.html`
- `external/wpt/html/semantics/popovers/popover-not-keyboard-focusable.html`
- `external/wpt/html/semantics/popovers/popover-undefined-remove-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-slotted.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-removes-dialog.html`
- `external/wpt/html/semantics/popovers/popover-manual-hide-does-not-close-auto.html`
- `external/wpt/html/semantics/popovers/popover-show-after-show-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/generic-eventtarget-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/fullscreen-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-close-target-non-dialog-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/toggleevent-source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-dispatch-shadow.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch-content-attribute.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/commandfor-shadow-host.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch.html`

</details>

### Regressions: Passed

600 tests ran as expected, 7 didn't: 7 of them also fail without the feature.

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

607 tests: 590 passed, 10 expected failures, 7 known failures.

#### Didn't pass or didn't run

- `external/wpt/html/semantics/popovers/popover-hide-inactive-document.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] hidePopover() hides a showing popover=auto once its iframe is removed
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  [FAIL] hidePopover() hides a showing popover=auto once its iframe navigates away
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  [FAIL] hidePopover() hides a showing popover=manual once its iframe is removed
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  [FAIL] hidePopover() hides a showing popover=manual once its iframe navigates away
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/role-attribute.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  Explicit Item 1
  Explicit Item 2
  Explicit Item 3
  Implicit Item 1
  Implicit Item 2
  Implicit Item 3
  Explicit Option 1
  Explicit Option 2
  Implicit Option 1
  Implicit Option 2
  Explicit dropdown 1
  Explicit dropdown 2
  Implicit dropdown 1
  Implicit dropdown 2
  This tests that the role attribute is not missed.</pre>

  </details>
- `accessibility/inline-text-input.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  Demonstrates that accessible inline text boxes can be found within an input type=text.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  FAIL axInlineTextBox.role should be AXRole: AXInlineTextBox. Was AXRole: AXGenericContainer.
  FAIL axInlineTextBox.name should be Value. Was .
  PASS successfullyParsed is true
  TEST COMPLETE</pre>

  </details>
- `accessibility/native-select-activedescendant.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] An active descendant should be exposed on the menu list popup when an option is selected and the select element is focused.
    assert_equals: expected 1 but got 2
  [FAIL] An active descendant should not be exposed on the menu list popup when the select element is not focused.
    assert_equals: expected 1 but got 2
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/spelling-markers.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Spelling markers should be reported in input text fields.
    assert_equals: expected 1 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/input-file-causes-crash.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [37948:40520:1225/114001.324:FATAL:third_party\blink\renderer\platform\wtf\casting.h:139] Check failed: IsA&lt;Derived&gt;(from). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffb5f706195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffb5f6e0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffb5f53eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffb5f53ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::CheckLogMessage::~CheckLogMessage [0x7ffb5f5091db+5b] (o:\base\check.cc:205)
  STDERR: 	base!logging::CheckNoreturnError::~CheckNoreturnError [0x7ffb5f508c4b+b] (o:\base\check.cc:373)
  STDERR: 	blink_modules!blink::To&lt;blink::HTMLInputElement,blink::Element&gt; [0x7ffb1a514ab8+78]
  STDERR: 	blink_modules!blink::AXNodeObject::NativeTextAlternative [0x7ffb1a4fb6b7+2357]
  STDERR: 	blink_modules!blink::AXNodeObject::TextAlternative [0x7ffb1a4f771e+b7e]
  STDERR: 	blink_modules!blink::AXObject::GetName [0x7ffb1a57152c+cc]
  STDERR: 	blink_modules!blink::AXNodeObject::GetName [0x7ffb1a4f6376+56]
  STDERR: 	blink_modules!blink::WebAXObject::GetName [0x7ffb1ac01d17+e7]</pre>

  </details>
- `external/wpt/html/semantics/popovers/popover-focus-source-contenteditable.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Focus navigation goes to popover after contenteditable source.
    assert_equals: Test with contenteditable source.: Step 4 expected Element node &lt;a href=&quot;#&quot; id=&quot;afterSource1&quot;&gt;after source1&lt;/a&gt; but got Element node &lt;div contenteditable=&quot;&quot; id=&quot;source1&quot;&gt;source1&lt;/div&gt;
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/scroll-containers.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: CRASH FAIL TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Test scroll container APIs.
    assert_true: expected true got undefined
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/customizable-select-option-hidden-text-replaced-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [14208:5248:1225/113948.333:FATAL:third_party\blink\renderer\modules\accessibility\ax_object_cache_impl.cc:4706] DCHECK failed: !ax_object-&gt;IsMissingParent(). Tree update: kChildrenChanged on &quot;GenericContainer&quot; axid#4769 &lt;slot&gt; needsToUpdateCachedValues inUserAgentShadowRoot:&lt;option.dirty#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 isMissingParent missingLayout inLabelOrDesc
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffb5f706195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffb5f6e0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffb5f53eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffb5f53ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffb5f50956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffb5f508bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_modules!blink::AXObjectCacheImpl::FireTreeUpdatedEventForAXID [0x7ffb1a5cf199+689]
  STDERR: 	blink_modules!blink::AXObjectCacheImpl::ProcessCleanLayoutCallbacks [0x7ffb1a5c46f0+350]
  STDERR: 	blink_modules!blink::AXObjectCacheImpl::CommitAXUpdates [0x7ffb1a5c1683+4d3]
  STDERR: 	blink_modules!blink::AXObjectCacheImpl::FlushLifecycleAndCommitAXUpdates [0x7ffb1a5a4e48+1c8]
  STDERR: 	blink_modules!blink::AXObjectCacheImpl::UpdateAXForAllDocuments [0x7ffb1a5a5227+127]
  STDERR: 	content_shell!content::AccessibilityController::AccessibleElementById [0x7ff68d74fb8f+3f] (o:\content\web_test\renderer\accessibility_controller.cc:290)</pre>

  </details>
- `accessibility/customizable-select-option-element-removed-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [26648:24144:1225/114053.914:FATAL:third_party\blink\renderer\modules\accessibility\ax_relation_cache.cc:465] DCHECK failed: false. Unowned child should have natural parent:
  STDERR: * Child: &quot;GenericContainer&quot; axid#2783 &lt;slot&gt; inUserAgentShadowRoot:&lt;option#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=2 missingLayout inLabelOrDesc
  STDERR: * Actual parent: &quot;MenuListOption&quot; axid#2784 &lt;option#opt&gt; focusable hasShadowRoot inMenuList isHiddenViaCSS #children=1 hasDirtyDescendants missingLayout inLabelOrDesc
  STDERR: * Natural ax parent: &lt;AXObject nullptr&gt;
  STDERR: * Natural dom parent: null #0
  STDERR: * Owners to update:
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffb5f706195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffb5f6e0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffb5f53eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffb5f53ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffb5f50956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffb5f508bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_modules!blink::AXRelationCache::IsAriaOwned [0x7ffb1a646b42+942]</pre>

  </details>
- `accessibility/slot-poison.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000057C402108440 URL: about:blank?reset-web-test</pre>

  </details>
- `accessibility/notification-listeners.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  CONSOLE MESSAGE: got Focus on slider
  CONSOLE MESSAGE: got Focus on global
  CONSOLE MESSAGE: got Blur on select
  CONSOLE MESSAGE: got Blur on global
  CONSOLE MESSAGE: got Focus on slider
  This is a testharness.js-based test.
  [FAIL] This tests that a notification listener on an element only listens to that one element, and that a global notification listener listens to all notifications.
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-video-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Unhandled rejection: The element has no supported sources.
  [FAIL] invoking video with play-pause action makes video play
    assert_false: expected false got true
  [FAIL] invoking playing video with play-pause action pauses it
    assert_false: expected false got true
  [FAIL] invoking video with play action makes video play
    assert_false: expected false got true
  [FAIL] invoking playing video with play action is a no-op
    assert_false: expected false got true
  [FAIL] invoking playing video with pause action makes it pause
    assert_false: expected false got true
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/show-context-menu-shadowdom.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: CRASH FAIL TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] can use accessibility to show context menu on element that&#39;s obscured behind another
    Cannot read properties of undefined (reading &#39;role&#39;)
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-behavior.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Unhandled rejection: The play() request was interrupted by a call to pause(). https://goo.gl/LdLk22
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/aria-combo-box-with-delay-add.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: CRASH FAIL TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] An option with an activedescendant pointing to it is selected.
    assert_true: Combo box should be focused. expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `accessibility/customizable-select-option-text-replaced-crash.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [18624:38604:1225/114109.427:FATAL:third_party\blink\renderer\modules\accessibility\ax_relation_cache.cc:465] DCHECK failed: false. Unowned child should have natural parent:
  STDERR: * Child: &quot;GenericContainer&quot; axid#2060 &lt;slot&gt; childCachedValuesNeedUpdate inUserAgentShadowRoot:&lt;option#opt&gt; inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 missingLayout
  STDERR: * Actual parent: &quot;MenuListOption&quot; axid#2061 &lt;option#opt&gt; focusable hasShadowRoot inMenuList isHiddenViaCSS needsToUpdateChildren #children=1 hasDirtyDescendants missingLayout
  STDERR: * Natural ax parent: &lt;AXObject nullptr&gt;
  STDERR: * Natural dom parent: null #0
  STDERR: * Owners to update:
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffb5f706195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffb5f6e0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffb5f53eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffb5f53ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffb5f50956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffb5f508bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_modules!blink::AXRelationCache::IsAriaOwned [0x7ffb1a646b42+942]</pre>

  </details>

<details markdown="1"><summary>590 passed</summary>

- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-005.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1g.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-scroll-to-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1b.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-004.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1d.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1e.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1f.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-fragment-navigation.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-2.svg`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1a.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-and-details.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-007.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-infinite-loop.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-ua-stylesheet.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1c.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-idl.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/modified-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggleEvent.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/display-table-with-rt-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-ax-slot-recalc-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/closed-details-layout-apis.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-cq-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/toggle-event-reentrancy.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-name-exclusivity-fragment-insertion.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-keyboard-activation.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-content-user-modify.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-summary-change-after-rendering.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source-commandfor.tentative.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/name-attribute-dynamic-removal-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-findstring-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/nested-top-layer-elements-in-details-crash.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-add-summary.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/details-toggle-source.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-details-element-fragment.html`
- `external/wpt/html/semantics/interactive-elements/the-details-element/auto-expand-window-find-crash.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-combinations.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.tentative.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-during-focusing-steps.html`
- `external/wpt/html/semantics/popovers/popover-events.html`
- `external/wpt/html/semantics/popovers/popover-self-invoke.html`
- `external/wpt/html/semantics/popovers/button-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-adopt-during-beforetoggle-crash.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute.html`
- `external/wpt/html/semantics/popovers/popover-target-element-disabled.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-scroll-within.html`
- `external/wpt/html/semantics/popovers/toggleevent-interface.html`
- `external/wpt/html/semantics/popovers/hide-other-popover-side-effects.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus-navigation.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute-hint.html`
- `external/wpt/html/semantics/popovers/popover-iframe-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-removal-2.html`
- `external/wpt/html/semantics/popovers/popover-and-svg.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting.html`
- `external/wpt/html/semantics/popovers/input-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-focus-tabindex.html`
- `external/wpt/html/semantics/popovers/popover-anchor-display-none.tentative.html`
- `external/wpt/html/semantics/popovers/popover-backdrop-appearance.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display-2.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-with-children.tentative.html`
- `external/wpt/html/semantics/popovers/invoker-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-inert-invoker.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss.html`
- `external/wpt/html/semantics/popovers/popover-hint-loseinterest-show-child.html`
- `external/wpt/html/semantics/popovers/popover-dialog-appearance.html`
- `external/wpt/html/semantics/popovers/popover-auto-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandfor`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-opening-event.html`
- `external/wpt/html/semantics/popovers/popover-invoker-reset.html`
- `external/wpt/html/semantics/popovers/popover-change-type.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?popovertargetelement`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command.html`
- `external/wpt/html/semantics/popovers/popover-open-display.html`
- `external/wpt/html/semantics/popovers/popover-alignment-001.html`
- `external/wpt/html/semantics/popovers/popover-types.html`
- `external/wpt/html/semantics/popovers/popover-focus-across-slot.html`
- `external/wpt/html/semantics/popovers/popover-document-open.html`
- `external/wpt/html/semantics/popovers/popover-textarea-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-types-with-hints.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-change-type-crash.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-anchor.tentative.html`
- `external/wpt/html/semantics/popovers/popover-removal-hides.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-interactions.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-inside-popover.html`
- `external/wpt/html/semantics/popovers/popover-alignment-002.html`
- `external/wpt/html/semantics/popovers/popover-dialog-hide-events.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?imperative`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test2`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-hints.html`
- `external/wpt/html/semantics/popovers/popover-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-toggle-event-reentrancy.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-hidden-display.html`
- `external/wpt/html/semantics/popovers/popover-active-document.html`
- `external/wpt/html/semantics/popovers/popover-source-crash.html`
- `external/wpt/html/semantics/popovers/popover-hint-crash.html`
- `external/wpt/html/semantics/popovers/popover-slotted-host-removal-crash.html`
- `external/wpt/html/semantics/popovers/togglePopover.html`
- `external/wpt/html/semantics/popovers/popover-nested-in-button.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nested-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-show-after-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-contain-paint-dynamic-z-order.html`
- `external/wpt/html/semantics/popovers/popover-overlay.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test1`
- `external/wpt/html/semantics/popovers/popover-progress-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-focus.html`
- `external/wpt/html/semantics/popovers/popover-focus-3.html`
- `external/wpt/html/semantics/popovers/popover-hint-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-button.html`
- `external/wpt/html/semantics/popovers/popover-checkbox-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-manual-hide-does-not-close-auto.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree-nested.html`
- `external/wpt/html/semantics/popovers/popover-focus-harness.html`
- `external/wpt/html/semantics/popovers/popover-inside-display-none.html`
- `external/wpt/html/semantics/popovers/popover-removal.html`
- `external/wpt/html/semantics/popovers/popover-appearance.html`
- `external/wpt/html/semantics/popovers/popover-undefined-remove-crash.html`
- `external/wpt/html/semantics/popovers/popover-open-in-beforetoggle.html`
- `external/wpt/html/semantics/popovers/popover-toggle-source.html`
- `external/wpt/html/semantics/popovers/popover-hidden-appearance.html`
- `external/wpt/html/semantics/popovers/popover-synthetic-keydown.html`
- `external/wpt/html/semantics/popovers/popovertarget-disabled-fieldset.html`
- `external/wpt/html/semantics/popovers/popover-attribute-all-elements.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-disabled-button.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-on-scroll.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command-edge-cases.html`
- `external/wpt/html/semantics/popovers/imperative-invokers.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test3`
- `external/wpt/html/semantics/popovers/popover-manual-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-4.html`
- `external/wpt/html/semantics/popovers/popovertarget-reflection.html`
- `external/wpt/html/semantics/popovers/popover-hint-hierarchy.html`
- `external/wpt/html/semantics/popovers/popover-attribute-basic.html`
- `external/wpt/html/semantics/popovers/popover-img-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-focus-form-control.html`
- `external/wpt/html/semantics/popovers/popover-stacking-context.html`
- `external/wpt/html/semantics/popovers/popover-hover-active-ancestors.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-contextmenu.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-hint.html`
- `external/wpt/html/semantics/popovers/popover-not-keyboard-focusable.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-text.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-touch-scroll.html`
- `external/wpt/html/semantics/popovers/chrome-392042073-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-slot.html`
- `external/wpt/html/semantics/popovers/label-in-invoker.html`
- `external/wpt/html/semantics/popovers/popover-minimum-role.html`
- `external/wpt/html/semantics/popovers/popover-focus-slotted.html`
- `external/wpt/html/semantics/popovers/popover-stacking.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus.html`
- `external/wpt/html/semantics/popovers/popover-focus-overflow-visible.html`
- `external/wpt/html/semantics/popovers/popover-anchor-transition.tentative.tentative.html`
- `external/wpt/html/semantics/popovers/popover-move-documents.html`
- `external/wpt/html/semantics/popovers/popover-root-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandforelement`
- `external/wpt/html/semantics/popovers/popover-focus-previous-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-blur-crash.html`
- `external/wpt/html/semantics/popovers/popover-anchor-multicol-display.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-removes-dialog.html`
- `external/wpt/html/semantics/popovers/popover-close-request.html`
- `external/wpt/html/semantics/popovers/popover-remove-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-move-documents-during-hide.html`
- `external/wpt/html/semantics/popovers/light-dismiss-remove-target.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nesting.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/fullscreen-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-close-target-non-dialog-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/command-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/generic-eventtarget-crash.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-interface.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-input-number.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-scroll-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-dialog-disconnect.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-reflection.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-invalid-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-details-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-type-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/event-dispatch-shadow.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-modal&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=show-popover&half=first`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/source-attribute-retargeting.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-popover-behavior.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/commandfor-shadow-host.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/on-audio-invalid-behavior.tentative.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/button-event-dispatch-content-attribute.html`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/invalid-element-types.html?command=--custom-event&half=second`
- `external/wpt/html/semantics/the-button-element/command-and-commandfor/toggleevent-source-attribute-retargeting.html`
- `external/wpt/css/selectors/open-pseudo.html`
- `accessibility/inline-text-box-next-on-line.html`
- `accessibility/selection-change-notification-input.html`
- `accessibility/name-calc-summary.html`
- `accessibility/dirty-descendants-ignored-ancestor-gap-crash.html`
- `accessibility/menu-list-popup-reuses-objects.html`
- `accessibility/move-before-list-marker-crash.html`
- `accessibility/inline-text-bounds-for-range.html`
- `accessibility/inline-text-changes.html`
- `accessibility/aria-owns-dynamic-changes.html`
- `accessibility/svg-g-ignored.html`
- `accessibility/name-calc-figure.html`
- `accessibility/aria-labelledby-on-input.html`
- `accessibility/selection-change-notification-aria-textbox.html`
- `accessibility/name-calc-visibility.html`
- `accessibility/aria-option-role.html`
- `accessibility/presentational-leaf.html`
- `accessibility/container-node-delete-causes-crash.html`
- `accessibility/font-size-with-zoom-enabled.html`
- `accessibility/removed-anonymous-block-child-causes-crash.html`
- `accessibility/contenteditable-table-check-causes-crash.html`
- `accessibility/aria-modal.html`
- `accessibility/focusable-div.html`
- `accessibility/aria-owns-deferred-restore-cycle-check.html`
- `accessibility/contenteditable-selection.html`
- `accessibility/scroll-to-make-visible-with-subfocus.html`
- `accessibility/content-visibility-auto-grid-nested-size-container.html`
- `accessibility/role-hidden-element.html`
- `accessibility/aria-presentational-role.html`
- `accessibility/draw-element-image-figure.html`
- `accessibility/textarea-selection.html`
- `accessibility/table-cell-for-column-and-row-crash.html`
- `accessibility/aria-grid-readonly-propagation.html`
- `accessibility/computed-text-with-height-0.html`
- `accessibility/aria-owns-modal-dialog-pruning.html`
- `accessibility/name-calc-aria-owns.html`
- `accessibility/set-selection-images.html`
- `accessibility/aria-orientation.html`
- `accessibility/legend.html`
- `accessibility/aria-disabled.html`
- `accessibility/textbox-role-on-contenteditable-crash.html`
- `accessibility/image-loaded-crash.html`
- `accessibility/image-map-name-changed-crash.html`
- `accessibility/button-press-action.html`
- `accessibility/name-calc-native-markup-input-buttons.html`
- `accessibility/table-modification-crash.html`
- `accessibility/readonly.html`
- `accessibility/input-type-range-value-change.html`
- `accessibility/element-internals-aria-activedescendant.html`
- `accessibility/selection-change-notification-statictext.html`
- `accessibility/non-data-table-cell-title-ui-element.html`
- `accessibility/table-column-track-merging.html`
- `accessibility/aria-owns-modal-dialog-image-map.html`
- `accessibility/aria-toggle-button-with-title.html`
- `accessibility/hidden-document-lang-change-on-removed-form-crash.html`
- `accessibility/aria-none-role.html`
- `accessibility/css-styles.html`
- `accessibility/scroll-to-make-visible-nested-2.html`
- `accessibility/clickable-with-handler-on-document-element.html`
- `accessibility/label-element-press.html`
- `accessibility/inline-text-change-style.html`
- `accessibility/computed-role.html`
- `accessibility/canvas-fallback-content.html`
- `accessibility/name-calc-aria-hidden.html`
- `accessibility/aria-activedescendant-events.html`
- `accessibility/set-selection-whitespace.html`
- `accessibility/text-CSS-generated-content-default-action.html`
- `accessibility/adopt-node-causes-crash.html`
- `accessibility/name-calc-button-inside-option.html`
- `accessibility/bounds-calc.html`
- `accessibility/scroll-window-horiz-sends-notification.html`
- `accessibility/scroll-to-global-point-nested.html`
- `accessibility/aria-checkbox-checked-mixed.html`
- `accessibility/input-image-alt.html`
- `accessibility/table-one-cell.html`
- `accessibility/parent-element-of-detached-object-crash.html`
- `accessibility/aria-hidden-updates-alldescendants.html`
- `accessibility/ellipsis-text.html`
- `accessibility/description-calc-aria-describedby.html`
- `accessibility/add-to-menu-list-crashes.html`
- `accessibility/input-type-range-value-change-event.html`
- `accessibility/nochildren-elements.html`
- `accessibility/aria-role-menu-with-shadow-root-parent-crashes.html`
- `accessibility/option-removed-from-shadow-dom-crash.html`
- `accessibility/input-aria-required.html`
- `accessibility/aria-owns-hidden-owner.html`
- `accessibility/heading-level.html`
- `accessibility/scroll-to-make-visible-nested.html`
- `accessibility/image-map-bounds.html`
- `accessibility/set-selection-link.html`
- `accessibility/text-changes-with-relations.html`
- `accessibility/is-richly-editable.html`
- `accessibility/title-ui-element-correctness.html`
- `accessibility/image-map-update-parent-crash.html`
- `accessibility/editable-root.html`
- `accessibility/input-type-password-value-and-selection.html`
- `accessibility/image-map-aria-owns-002.html`
- `accessibility/multiple-text-nodes.html`
- `accessibility/parent-is-included-in-tree.html`
- `accessibility/table-with-rules.html`
- `accessibility/anchor-linked-anonymous-block-crash.html`
- `accessibility/scroll-to-make-visible-div-overflow.html`
- `accessibility/crash-determining-aria-role-when-label-present.html`
- `accessibility/animated-image-loaded-events.html`
- `accessibility/description-calc-ariaDescribedByElements.html`
- `accessibility/aria-hidden-hides-all-elements.html`
- `accessibility/ariaControlsElements-elementInternals-with-tabs.html`
- `accessibility/presentation-owned-elements.html`
- `accessibility/button-title-uses-inner-img-alt.html`
- `accessibility/image-map-inserted-or-removed-001.html`
- `accessibility/inline-text-bounds-for-range-br.html`
- `accessibility/editable-anonymous-block.html`
- `accessibility/aria-checkbox-sends-notification.html`
- `accessibility/crash-adopt-node-from-new-document.html`
- `accessibility/table-cell-spans.html`
- `accessibility/svg-image.html`
- `accessibility/description-calc-native-markup-input-buttons.html`
- `accessibility/clickable-with-handler-on-window.html`
- `accessibility/aria-owns.html`
- `accessibility/scroll-to-global-point-main-window.html`
- `accessibility/meter-value.html`
- `accessibility/slider-keydown-crash.html`
- `accessibility/aria-hidden.html`
- `accessibility/continuation4.html`
- `accessibility/continuation.html`
- `accessibility/br-element-has-correct-title.html`
- `accessibility/aria-owns-finalizing-tree-dirty-relation-cache.html`
- `accessibility/nested-layout-crash.html`
- `accessibility/draw-element-with-drawable-and-non-drawable.html`
- `accessibility/first-letter-text-transform.html`
- `accessibility/aria-combo-box-with-delay.html`
- `accessibility/press-works-on-text-fields.html`
- `accessibility/slider-crash.html`
- `accessibility/option-aria-checked.html`
- `accessibility/hang-in-isignored.html`
- `accessibility/table-with-th-role-gridcell-crash.html`
- `accessibility/disabled-controls.html`
- `accessibility/menu-list-open.html`
- `accessibility/link-inside-label.html`
- `accessibility/aria-checkbox-checked.html`
- `accessibility/listitem-presentation-inherited.html`
- `accessibility/other-aria-attribute-change-sends-notification.html`
- `accessibility/image-map-identifier-changed-002.html`
- `accessibility/noscript-name-contribution.html`
- `accessibility/show-context-menu.html`
- `accessibility/table-with-hidden-head-section.html`
- `accessibility/table-detection-display-flex.html`
- `accessibility/aria-roles.html`
- `accessibility/table-with-empty-thead-causes-crash.html`
- `accessibility/table-detection.html`
- `accessibility/img-srcset-1x.html`
- `accessibility/accname-empty-textbox-with-placeholder.html`
- `accessibility/language-meta-tag-dynamically-changing.html`
- `accessibility/updating-attribute-in-table-causes-crash.html`
- `accessibility/corresponding-control-deleted-crash.html`
- `accessibility/sparse-attributes.html`
- `accessibility/set-selection-child-offset.html`
- `accessibility/table-row-with-aria-role.html`
- `accessibility/content-changed-notification-causes-crash.html`
- `accessibility/image-loaded-events.html`
- `accessibility/aria-multiselect-state.html`
- `accessibility/selection-change-notification-contenteditable.html`
- `accessibility/platform-name.html`
- `accessibility/image-link-inline-cont.html`
- `accessibility/element-role-mapping-normal.html`
- `accessibility/interest-for.html`
- `accessibility/image-map2.html`
- `accessibility/canvas-accessibilitynodeobject.html`
- `accessibility/menu-item-crash.html`
- `accessibility/table-notbody.html`
- `accessibility/aria-owns-sends-notification.html`
- `accessibility/accessibility-hit-test-crash.html`
- `accessibility/long-text.html`
- `accessibility/whitespace-in-name-calc.html`
- `accessibility/reach-and-scroll-overflow-div-without-mouse.html`
- `accessibility/image-map-with-indirect-area-crash.html`
- `accessibility/is-ignored-change-sends-notification.html`
- `accessibility/input-type-range-aria-value.html`
- `accessibility/aria-flowto.html`
- `accessibility/aria-used-on-image-maps.html`
- `accessibility/document-element-display-none-crash.html`
- `accessibility/image-map-usemap-removed-successive-images.html`
- `accessibility/table-caption.html`
- `accessibility/shadow-dom-detached-crash.html`
- `accessibility/clickable-with-handler-on-body.html`
- `accessibility/table-cells.html`
- `accessibility/aria-labelledby-overrides-aria-labeledby.html`
- `accessibility/main-element.html`
- `accessibility/table-headers.html`
- `accessibility/animation-policy.html`
- `accessibility/display-none-change.html`
- `accessibility/clickable.html`
- `accessibility/not-ignore-landmark-roles.html`
- `accessibility/selection-affinity.html`
- `accessibility/aria-owns-grid.html`
- `accessibility/disabled-not-selectable.html`
- `accessibility/disabled-controls-not-focusable.html`
- `accessibility/input-type-text-selection.html`
- `accessibility/crash-on-accessing-properties-at-initial-state.html`
- `accessibility/listbox-focus.html`
- `accessibility/dl-role.html`
- `accessibility/img-map-text-change-crash.html`
- `accessibility/contenteditable-caret-position.html`
- `accessibility/scroll-window-sends-notification.html`
- `accessibility/in-page-link-target.html`
- `accessibility/name-calc-aria-labelledby.html`
- `accessibility/table-with-aria-hidden-ancestor-toggle.html`
- `accessibility/textarea-caret-position.html`
- `accessibility/svg-g-not-ignored.html`
- `accessibility/focusable-span.html`
- `accessibility/svg-table-role-change-detach-crash.html`
- `accessibility/background-image-loaded-events.html`
- `accessibility/spinbutton-value.html`
- `accessibility/ariaActiveDescendantElement.html`
- `accessibility/language-in-canvas.html`
- `accessibility/reparent-crash.html`
- `accessibility/aria-labelledby-stay-within.html`
- `accessibility/aria-labelledby-elements-reflection.html`
- `accessibility/table-row-role-crash.html`
- `accessibility/continuation2.html`
- `accessibility/radio-button-title-label.html`
- `accessibility/font-changed.html`
- `accessibility/name-calc-group-inside-treeitem.html`
- `accessibility/aria-describedby-on-input.html`
- `accessibility/idref-newlines.html`
- `accessibility/multiselect-list-reports-active-option.html`
- `accessibility/selection-change-notification-on-selection-removed.html`
- `accessibility/change-to-whitespace.html`
- `accessibility/table-dynamic-properties.html`
- `accessibility/removed-continuation-element-causes-crash.html`
- `accessibility/input-mixed.html`
- `accessibility/table-with-grid-roles.html`
- `accessibility/element-internals-aria.html`
- `accessibility/aria1.1-combo-box-with-delay.html`
- `accessibility/insert-selected-option-into-select-causes-crash.html`
- `accessibility/css-first-letter-children.html`
- `accessibility/aria-readonly.html`
- `accessibility/selection-change-notification-textarea.html`
- `accessibility/canvas-fallback-content-2.html`
- `accessibility/image-map-usemap-changed-001.html`
- `accessibility/image-map-usemap-removed-crash.html`
- `accessibility/aria-hidden-with-elements.html`
- `accessibility/contenteditable-hidden-div.html`
- `accessibility/no-crash-modifying-dom-in-notification-callback.html`
- `accessibility/aria-owns-deferred-parent-restoration.html`
- `accessibility/press-works-on-control-types-pointer-events.html`
- `accessibility/name-calc-svg.html`
- `accessibility/aria-meter-value.html`
- `accessibility/aria-controls-with-tabs.html`
- `accessibility/image-map-title-causes-crash.html`
- `accessibility/element-role-mapping-focusable.html`
- `accessibility/aria-activedescendant.html`
- `accessibility/menu-list-selection-changed.html`
- `accessibility/svg-bounds.html`
- `accessibility/aria-label.html`
- `accessibility/native-slider-synthesized-events-on-action.html`
- `accessibility/aria-owns-radio-button-group-removal.html`
- `accessibility/role-change.html`
- `accessibility/aria1.1-combo-box.html`
- `accessibility/table-header-column-row.html`
- `accessibility/img-fallsback-to-title.html`
- `accessibility/appearance-affects-role.html`
- `accessibility/aria-row-name.html`
- `accessibility/inline-text-bidi-bounds-for-range.html`
- `accessibility/aria-controls.html`
- `accessibility/aria-tab-roles.html`
- `accessibility/aria-scrollbar-role.html`
- `accessibility/name-calc-inputs.html`
- `accessibility/block-in-inline.html`
- `accessibility/accessibility-object-detached.html`
- `accessibility/press-works-on-control-types.html`
- `accessibility/img-aria-button-alt-tag.html`
- `accessibility/name-calc-aria-label.html`
- `accessibility/form-role-updated-after-label-change.html`
- `accessibility/image-map-inserted-or-removed-002.html`
- `accessibility/display-inline-block-crash.html`
- `accessibility/div-within-anchors-causes-crash.html`
- `accessibility/table-nofirstbody.html`
- `accessibility/anonymous-render-block-in-continuation-causes-crash.html`
- `accessibility/svg-is-part-of-same-line.html`
- `accessibility/ariaControlsElements-with-tabs.html`
- `accessibility/table-with-presentation-role.html`
- `accessibility/click-event.html`
- `accessibility/get-selection-images.html`
- `accessibility/table-destroyed-crash.html`
- `accessibility/aria-hidden-children-not-in-text-from-content.html`
- `accessibility/table-with-aria-role.html`
- `accessibility/first-letter-text-transform-causes-crash.html`
- `accessibility/non-native-image-crash.html`
- `accessibility/contenteditable-selection-with-ignored-nodes.html`
- `accessibility/name-calc-img.html`
- `accessibility/display-contents.html`
- `accessibility/svg-path-crash.html`
- `accessibility/inline-continuations.html`
- `accessibility/element-internals-role.html`
- `accessibility/details-summary-crash.html`
- `accessibility/image-map-identifier-changed-001.html`
- `accessibility/aria-treeitem-checkable.html`
- `accessibility/select-option-click.html`
- `accessibility/list-with-selection.html`
- `accessibility/selection-dom-events.html`
- `accessibility/accessibility-beforematch-marker-crash.html`
- `accessibility/selection-states.html`
- `accessibility/display-table-cell-causes-crash.html`
- `accessibility/presentational-elements-with-focus.html`
- `accessibility/aria-combo-box.html`
- `accessibility/input-date-time-default-action.html`
- `accessibility/adjacent-continuations-cause-assertion-failure.html`
- `accessibility/name-calc-ariaLabelledByElements.html`
- `accessibility/inline-text-word-boundary-causes-crash.html`
- `accessibility/crashing-a-tag-in-map.html`
- `accessibility/insert-adjacent-html-causes-crash.xhtml`
- `accessibility/default-language.html`
- `accessibility/input-type-text-value-change-event.html`
- `accessibility/canvas-description-and-role.html`
- `accessibility/dimensions-include-descendants.html`
- `accessibility/listbox-enabled-states.html`
- `accessibility/aria-owns-dynamic-changes-2.html`
- `accessibility/color-well.html`
- `accessibility/color-changed.html`
- `accessibility/table-cells-with-colspan.html`
- `accessibility/calling-accessibility-methods-with-pending-layout-causes-crash.html`
- `accessibility/text-change-notification.html`
- `accessibility/aria-owns-crash.html`
- `accessibility/aria-tables.html`
- `accessibility/selection-follows-focus.html`
- `accessibility/scroll-marker-pseudo-element-reparent-crash.html`
- `accessibility/language-attribute-and-meta-tag.html`
- `accessibility/children-changed-in-canvas.html`
- `accessibility/contenteditable-notifications.html`
- `accessibility/aria-owns-presentational-node-edge-cases.html`
- `accessibility/aria-hidden-update.html`
- `accessibility/image-map-inserted-or-removed-003.html`
- `accessibility/scroll-to-make-visible-main-window.html`
- `accessibility/draw-focus-if-needed.html`
- `accessibility/link-inside-button-accessible-text.html`
- `accessibility/aria-setsize-posinset.html`
- `accessibility/table-remove-cell-crash.html`
- `accessibility/aria-slider-increment-decrement.html`
- `accessibility/aria-list-and-listitem.html`
- `accessibility/aria-slider-value.html`
- `accessibility/name-calc-presentational.html`
- `accessibility/chromium-only-roles.html`
- `accessibility/css-generated-content.html`
- `accessibility/name-calc-native-markup-buttons.html`
- `accessibility/show-context-menu-crash.html`
- `accessibility/img-srcset-2x.html`
- `accessibility/aria-owns-focus-inside-aria-hidden.html`
- `accessibility/name-calc-control-in-label.html`
- `accessibility/description-calc-inputs.html`
- `accessibility/label-for-control-hittest.html`
- `accessibility/aria-relations-should-ignore-hidden-targets.html`
- `accessibility/named-section-or-region.html`
- `accessibility/image-map-inserted-or-removed-004.html`
- `accessibility/inline-text-textarea.html`
- `accessibility/input-type-text-caret-position.html`
- `accessibility/image-link.html`
- `accessibility/aria-labelledby-overrides-label.html`
- `accessibility/computed-name.html`
- `accessibility/media-controls.html`
- `accessibility/image-map-usemap-changed-002.html`
- `accessibility/accname-recursive-combobox.html`
- `accessibility/description-calc-summary.html`
- `accessibility/aria-owns-ignores-leafs.html`
- `accessibility/clickable-with-handler-on-document.html`
- `accessibility/aria-fallback-roles.html`
- `accessibility/image-inside-link.html`
- `accessibility/description-calc-table-caption.html`
- `accessibility/image-map-aria-owns-001.html`
- `accessibility/image-map1.html`
- `accessibility/menu-list-sends-change-notification.html`
- `accessibility/name-calc-recursive.html`
- `accessibility/img-alt-tag-only-whitespace.html`
- `accessibility/secure-textfield-title-ui.html`
- `accessibility/createAttributeNS06-crash.html`
- `accessibility/crash-with-noelement-selectbox.html`
- `accessibility/aria-labelledby-overrides-aria-label.html`
- `accessibility/duplicate-child-nodes.html`
- `accessibility/aria-owns-parentless-ancestor-cycle.html`
- `accessibility/canvas-fallback-content-labels.html`
- `accessibility/ariaControlsElements.html`
- `accessibility/animation-policy-background-image.html`

</details>

### Security review: Not passed

- Not reviewed against a built patch yet.
- No new parsing: attribute presence and case-sensitive name comparison only.
- No IPC, nothing crosses origins: commands reach only `commandfor` targets.
- Per-element state is a `GCedHeapHashMap<WeakMember<HTMLElement>, Member<...>>` in a `Persistent`; the toggle task holds the element and event with `WrapPersistent`.
- Script runs from `beforetoggle`, `toggle` (a task) and `beforematch`; each step rechecks the element afterward. Attribute removal for groups runs inside `InsertedInto()`, as `HTMLDetailsElement` does; it fires no events synchronously.
- Returning focus updates style and layout from a command or method, not during layout.

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Pending**

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/openable-attribute`.

This check is still running, or hasn't run yet for this version of the patch.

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

- Independent review: ok.
- Toggle events are posted as cancellable tasks, never dispatched from attribute changes, insertion or MovedFrom.
- giving way on insertion removes only the element's own open, as details exclusivity does.
- beforematch is dispatched where upstream already does, then connection is rechecked.
- SetOpenState rechecks openable and state after beforetoggle.
- the side table is a GCed weak-keyed map.
- closing group members can't recurse.
- every hook is gated on OpenableAttribute.
- it stacks with builtin-commands (same kToggle/kOpen/kClose, different insertion gaps; checked with git merge-tree).
- Fixed: WebNode::RevealAutoExpandableAncestors updates layout after opening an openable element.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
