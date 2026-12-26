# JSON templates patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-26 rebuilt this patch on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280), and it didn't pass every check, so the patch below stays the published one.

### Works: Pending

Couldn't run: no test results

Ran 2026-12-26 04:05 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

### Memory safety: Not passed

308 tests ran as expected, 20 didn't: New failures: wpt_internal/json-templates/shadow-and-documents.html, wpt_internal/json-templates/idl-details.html, wpt_internal/json-templates/security.html, wpt_internal/json-templates/request.https.html, wpt_internal/json-templates/template-for.html, wpt_internal/json-templates/binding.html, wpt_internal/json-templates/data-and-reload.html, wpt_internal/json-templates/idl.html, wpt_internal/json-templates/loading.html, wpt_internal/json-templates/edge-cases.html, wpt_internal/json-templates/csp-policies.html, wpt_internal/json-templates/csp.html, wpt_internal/json-templates/binding-values.html, wpt_internal/json-templates/loading-details.html, wpt_internal/json-templates/when-to-render.html, wpt_internal/json-templates/accessibility.html, wpt_internal/json-templates/csp-headers.html, wpt_internal/json-templates/rendering.html, wpt_internal/json-templates/interactions.html, wpt_internal/json-templates/in-flight.https.html

Ran 2026-12-26 04:05 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

333 tests: 307 passed, 5 skipped, 1 expected failure, 20 failed.

#### Didn't pass or didn't run

- `wpt_internal/json-templates/data-and-reload.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a list is the data, any other value is a list of one, and undefined clears it
    assert_false: precondition: setting data renders the host at once, and the fallback is gone (#json-idl-attribute) expected false got true
  [FAIL] a value that has no JSON form throws and leaves the data as it was
    assert_false: precondition: setting data renders the host at once, and the fallback is gone (#json-idl-attribute) expected false got true
  [FAIL] data is copied through JSON
    assert_false: precondition: setting data renders the host at once, and the fallback is gone (#json-idl-attribute) expected false got true
  [FAIL] the object data returns can be changed and assigned back
    assert_false: precondition: setting data renders the host at once, and the fallback is gone (#json-idl-attribute) expected false got true
  [FAIL] changing the object data returns does not change what later hosts render
    step_wait_func: precondition: a host that is added later renders Timed out waiting on condition
  [FAIL] data is null while reload() fetches
    assert_equals: and the hosts keep what they show (#json-idl-attribute) expected &quot;one&quot; but got &quot;&quot;
  [FAIL] a disconnected template has no data, and reload() does nothing for it
    assert_equals: precondition: and renders into its host (#rendering-a-template) expected &quot;control&quot; but got &quot;&quot;</pre>

  </details>
- `wpt_internal/json-templates/rendering.html`: **failed** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Timed out.
- `wpt_internal/json-templates/csp-headers.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a policy from a header
    assert_equals: its host should render expected &quot;SeattlePortland&quot; but got &quot;fallback&quot;
  [FAIL] a report-only policy blocks no template
    assert_equals: so the host of the template with no nonce should render expected &quot;SeattlePortland&quot; but got &quot;fallback&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/json-templates/accessibility.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] rendered list items are items of the host&#39;s list
    assert_false: precondition: setting data renders the host at once, and the fallback is gone (#json-idl-attribute) expected false got true
  [FAIL] bound attributes and text name elements
    assert_false: precondition: setting data renders the host at once, and the fallback is gone (#json-idl-attribute) expected false got true
  [FAIL] aria-busy on the host until load fires
    promise_test: Unhandled rejection with value: object &quot;TypeError: Failed to execute &#39;getComputedRole&#39; on &#39;Internals&#39;: parameter 1 is not of type &#39;Element&#39;.&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/json-templates/when-to-render.html`: **failed** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Timed out.
- `wpt_internal/json-templates/loading-details.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the error for a URL that can&#39;t be parsed waits for a task
    assert_equals: precondition: and renders into its host (#rendering-a-template) expected &quot;control&quot; but got &quot;&quot;
  [FAIL] JSON served as no MIME type loads
    assert_equals: and the host renders expected &quot;yes&quot; but got &quot;fallback&quot;
  [FAIL] JSON served as text/plain loads
    assert_equals: and the host renders expected &quot;yes&quot; but got &quot;fallback&quot;
  [FAIL] JSON served as text/html loads
    assert_equals: and the host renders expected &quot;yes&quot; but got &quot;fallback&quot;
  [FAIL] JSON served as image/png loads
    assert_equals: and the host renders expected &quot;yes&quot; but got &quot;fallback&quot;
  [FAIL] JSON served as application/ld+json loads
    assert_equals: and the host renders expected &quot;yes&quot; but got &quot;fallback&quot;
  [FAIL] the data is decoded as UTF-8
    assert_equals: the bytes should be decoded as UTF-8, whatever charset the response names (#loading-json-data), &quot;parse JSON bytes&quot; expected &quot;caf&#233;&quot; but got &quot;fallback&quot;</pre>

  </details>
- `wpt_internal/json-templates/binding-values.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] numbers bind as JavaScript converts them to strings, in text and in attributes
    assert_array_equals: a number should bind as the result of ToString (#binding-values, bind text) lengths differ, expected array [&quot;0&quot;, &quot;1.5&quot;, &quot;1e+21&quot;, &quot;1e-7&quot;, &quot;100000000000000000000&quot;, &quot;0.1&quot;] length 6, got [] length 0
  [FAIL] true sets an attribute to the empty string, and false and null remove one that the template gave
    assert_false: precondition: setting data renders the host at once, and the fallback is gone (#json-idl-attribute) expected false got true
  [FAIL] a list or an object as an attribute or as #text leaves what the template wrote
    assert_false: precondition: setting data renders the host at once, and the fallback is gone (#json-idl-attribute) expected false got true
  [FAIL] null, the empty string, booleans and zero as text
    assert_false: precondition: setting data renders the host at once, and the fallback is gone (#json-idl-attribute) expected false got true
  [FAIL] a value is one text node, never markup, in every kind of element that is escaped when serialized
    assert_false: precondition: setting data renders the host at once, and the fallback is gone (#json-idl-attribute) expected false got true
  [FAIL] names that are not valid attribute names are skipped, and the rest still bind
    assert_false: precondition: setting data renders the host at once, and the fallback is gone (#json-idl-attribute) expected false got true
  [FAIL] every valid attribute local name can be listed and bound
    assert_false: precondition: setting data renders the host at once, and the fallback is gone (#json-idl-attribute) expected false got true</pre>

  </details>
- `wpt_internal/json-templates/csp.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a template with the policy&#39;s nonce loads data that connect-src allows
    assert_array_equals: lengths differ, expected array [&quot;Seattle&quot;, &quot;Washington&quot;, &quot;Portland&quot;, &quot;Oregon&quot;] length 4, got [&quot;fallback&quot;] length 1
  [FAIL] the nonce can be set through the nonce IDL attribute
    assert_equals: expected 2 but got 1
  [FAIL] a bound style attribute is an inline style, which style-src blocks
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;title&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/json-templates/csp-policies.html`: **failed** (TIMEOUT FAIL FAIL FAIL). Timed out.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Connecting to &#39;http://web-platform.test:8001/wpt_internal/json-templates/resources/rows.json&#39; violates the following Content Security Policy directive: &quot;default-src &#39;none&#39;&quot;. Note that &#39;connect-src&#39; was not explicitly set, so &#39;default-src&#39; is used as a fallback. The action has been blocked.
  CONSOLE ERROR: Not allowed to load local resource: X:</pre>

  </details>
- `wpt_internal/json-templates/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] an empty list replaces the fallback with nothing
    assert_equals: an empty list renders no copies expected &quot;&quot; but got &quot;fallback&quot;
  [FAIL] numbers use the ECMAScript string form, #text can be null or a number, and content is an attribute
    assert_array_equals: lengths differ, expected array [&quot;-2&quot;, &quot;0.1&quot;, &quot;1e-7&quot;, &quot;&quot;, &quot;3&quot;, &quot;kept&quot;] length 6, got [] length 0
  [FAIL] attribute values from strings and numbers
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;getAttribute&#39;)&quot;
  [FAIL] javascript: URLs in any case, and on* in any case, are never set
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;attributes&#39;)&quot;
  [FAIL] changing json while loading uses only the new data
    assert_equals: the second data expected &quot;second&quot; but got &quot;fallback&quot;
  [FAIL] a host removed before the data loads renders when it is connected again
    step_wait_func: rendered when connected again Timed out waiting on condition
  [FAIL] moving a template loads its data again
    assert_equals: first load expected &quot;moved&quot; but got &quot;fallback&quot;</pre>

  </details>
- `wpt_internal/json-templates/loading.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] load fires at the template after its hosts have rendered
    assert_equals: expected &quot;SeattlePortland&quot; but got &quot;&quot;
  [FAIL] changing json loads the data again and renders the hosts again
    assert_equals: first expected &quot;one&quot; but got &quot;&quot;
  [FAIL] removing json forgets the data
    assert_equals: existing copies stay expected &quot;one&quot; but got &quot;&quot;
  [FAIL] a list is the data; any other value is a list of one
    assert_array_equals: expected property 0 to be &quot;12&quot; but got &quot;&quot; (expected array [&quot;12&quot;, &quot;3&quot;, &quot;&quot;] got [&quot;&quot;, &quot;&quot;, &quot;fallback&quot;])
  [FAIL] setting data renders it in every host, as if it had been loaded
    assert_equals: rendered at once, with no json attribute expected &quot;BoiseSpokane&quot; but got &quot;fallback&quot;
  [FAIL] reload() fetches the data again and renders every host
    assert_equals: script data replaces loaded data expected &quot;Mine&quot; but got &quot;&quot;
  [FAIL] reload() on a template with no json attribute
    assert_equals: and fetches nothing expected &quot;Mine&quot; but got &quot;fallback&quot;</pre>

  </details>
- `wpt_internal/json-templates/idl.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [46312:11332:1225/194551.681:FATAL:third_party\blink\renderer\core\dom\element.cc:12605] DCHECK failed: IsURLAttribute(*attribute). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6609f866a+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff660a1d80b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff660c2af33+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff660c2aa26+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff660c8bd8c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff660c8ac18+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::Element::GetURLAttribute [0x7ff664903601+681]
  STDERR: 	content_shell!blink::V8HTMLTemplateElement::InstallContextIndependentProperties [0x7ff672a3a279+51f9]
  STDERR: 	content_shell!Builtins_CallApiCallbackGeneric [0x7ff67dbfd4a0+a0]</pre>

  </details>
- `wpt_internal/json-templates/in-flight.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the window&#39;s load event doesn&#39;t wait for the data, and the fallback shows until it arrives
    assert_equals: and the host should render expected &quot;yes&quot; but got &quot;fallback&quot;
  [FAIL] changing json aborts the fetch in progress
    assert_equals: and render expected &quot;second&quot; but got &quot;fallback&quot;
  [FAIL] setting data aborts the fetch in progress
    assert_equals: data set while a fetch is in progress should render at once (#json-idl-attribute) expected &quot;mine&quot; but got &quot;fallback&quot;
  [FAIL] a value that throws does not abort the fetch in progress
    assert_equals: and its data should render expected &quot;loaded&quot; but got &quot;fallback&quot;
  [FAIL] reload() aborts the fetch in progress
    assert_equals: and the host renders expected &quot;loaded&quot; but got &quot;fallback&quot;
  [FAIL] hosts keep their copies while new data is on its way, and a host added meanwhile waits for it
    assert_equals: the copies from before should stay while the new data is on its way (#json-idl-attribute: &quot;Until then the hosts keep what they show&quot;) expected &quot;old&quot; but got &quot;fallback&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/json-templates/binding.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] strings, numbers, booleans, and null become text content
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;parentNode&#39;)&quot;
  [FAIL] every element with a matching key receives the value
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;textContent&#39;)&quot;
  [FAIL] an object sets the attributes that bindattrs lists, and its #text property sets the text
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;attributes&#39;)&quot;
  [FAIL] attributes that bindattrs does not list are neither set nor removed
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;attributes&#39;)&quot;
  [FAIL] bindattrs is a set of space-separated attribute names
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;attributes&#39;)&quot;
  [FAIL] data cannot change bindattrs, even when bindattrs lists itself
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;attributes&#39;)&quot;
  [FAIL] binding #text replaces the element&#39;s children, including keyed ones
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;innerHTML&#39;)&quot;</pre>

  </details>
- `wpt_internal/json-templates/template-for.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a template whose for names no marker loads and renders as any other
    assert_equals: and its host should render expected &quot;SeattlePortland&quot; but got &quot;fallback&quot;
  [FAIL] for does nothing on a template that script creates, and json works
    assert_equals: and its host should render expected &quot;&lt;i key=\\&quot;v\\&quot;&gt;A&lt;/i&gt;&quot; but got &quot;fallback&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/json-templates/request.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the request is one CORS GET with same-origin credentials
    assert_array_equals: precondition: both hosts render expected property 0 to be &quot;yes&quot; but got &quot;fallback&quot; (expected array [&quot;yes&quot;, &quot;yes&quot;] got [&quot;fallback&quot;, &quot;fallback&quot;])
  [FAIL] data from another origin loads if CORS allows it
    assert_equals: and its host should render expected &quot;yes&quot; but got &quot;fallback&quot;
  [FAIL] a response with a 201 status fires load
    assert_equals: and the host should render expected &quot;yes&quot; but got &quot;fallback&quot;
  [FAIL] a response with a 299 status fires load
    assert_equals: and the host should render expected &quot;yes&quot; but got &quot;fallback&quot;
  [FAIL] json is relative to the document&#39;s base URL
    assert_equals: and the host should render expected &quot;1&quot; but got &quot;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/json-templates/security.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a javascript: URL is refused in every attribute, on every element (loaded from json)
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;getAttribute&#39;)&quot;
  [FAIL] a javascript: URL is refused in every attribute, on every element (set through data)
    assert_false: precondition: setting data renders the host at once, and the fallback is gone (#json-idl-attribute) expected false got true
  [FAIL] a javascript: URL is recognized however it is spelled (loaded from json)
    assert_equals: precondition: the links are rendered expected 12 but got 0
  [FAIL] a javascript: URL is recognized however it is spelled (set through data)
    assert_false: precondition: setting data renders the host at once, and the fallback is gone (#json-idl-attribute) expected false got true
  [FAIL] values that only mention javascript: are set (loaded from json)
    assert_array_equals: only a value that the basic URL parser gives the scheme javascript is refused; these should be set as they are (#binding-values, bind an attribute) lengths differ, expected array [&quot;javascript&quot;, &quot;javascripts:x&quot;, &quot;xjavascript:x&quot;, &quot;/javascript:x&quot;, &quot;#javascript:x&quot;, &quot;?javascript:x&quot;, &quot;java script:x&quot;, &quot;java%73cript:x&quot;, &quot;&#160;javascript:x&quot;, &quot;about javascript: URLs&quot;, &quot;https://example.com/javascript:x&quot;, &quot;mailto:javascript:x&quot;, &quot;data:,javascript:x&quot;] length 13, got [] length 0
  [FAIL] values that only mention javascript: are set (set through data)
    assert_false: precondition: setting data renders the host at once, and the fallback is gone (#json-idl-attribute) expected false got true
  [FAIL] no event handler attribute is ever set, on HTML or SVG elements (loaded from json)
    assert_equals: precondition: the five elements are rendered expected 5 but got 0</pre>

  </details>
- `wpt_internal/json-templates/idl-details.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [22308:46088:1225/194525.140:FATAL:third_party\blink\renderer\core\dom\element.cc:12605] DCHECK failed: IsURLAttribute(*attribute). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6609f866a+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff660a1d80b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff660c2af33+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff660c2aa26+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff660c8bd8c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff660c8ac18+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::Element::GetURLAttribute [0x7ff664903601+681]
  STDERR: 	content_shell!blink::V8HTMLTemplateElement::InstallContextIndependentProperties [0x7ff672a3a279+51f9]
  STDERR: 	content_shell!Builtins_CallApiCallbackGeneric [0x7ff67dbfd4a0+a0]
  STDERR: 	content_shell!Builtins_LoadIC_NoFeedback [0x7ff67dc26364+1e24]
  STDERR: 	content_shell!Builtins_GetNamedPropertyHandler [0x7ff67e25f7c6+23c6]
  STDERR: 	content_shell!Builtins_InterpreterEntryTrampoline [0x7ff67dbfade9+169]</pre>

  </details>
- `wpt_internal/json-templates/shadow-and-documents.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] an ID in a shadow tree doesn&#39;t reach a template outside it
    assert_equals: precondition: the host in the template&#39;s own tree renders expected &quot;A&quot; but got &quot;fallback&quot;
  [FAIL] templateElement renders a template from an outer tree in a shadow tree
    step_wait_func: setting templateElement should render the host in the shadow tree (#when-to-render) Timed out waiting on condition
  [FAIL] setting data renders hosts in shadow trees that refer to the template
    assert_equals: a template&#39;s hosts are found &quot;among the shadow-including descendants&quot; of its root, so setting data should render the one in the shadow tree (#template-content-attribute) expected &quot;A&quot; but got &quot;fallback&quot;
  [FAIL] hosts in and around a shadow tree render in shadow-including tree order
    assert_array_equals: setting data should render the hosts in shadow-including tree order, so the one in the shadow tree comes before its shadow host&#39;s children (#template-content-attribute) lengths differ, expected array [&quot;before&quot;, &quot;shadow&quot;, &quot;b&quot;, &quot;after&quot;] length 4, got [] length 0
  [FAIL] setting data renders a host in the same shadow tree
    assert_equals: a template and a host in the same shadow tree should work as in the document (#template-content-attribute) expected &quot;A&quot; but got &quot;fallback&quot;
  [FAIL] templateElement doesn&#39;t reach into a shadow tree
    assert_equals: precondition: the host in the template&#39;s own tree renders expected &quot;A&quot; but got &quot;fallback&quot;
  [FAIL] keyed elements in a copy&#39;s shadow trees are not bound
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;querySelector&#39;)&quot;</pre>

  </details>
- `wpt_internal/json-templates/interactions.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the introduction&#39;s second example
    assert_equals: the row should be the one in #example-intro-attributes expected &quot;&lt;tr&gt;&lt;td key=\\&quot;city\\&quot;&gt;Seattle&lt;/td&gt;&lt;td&gt;&lt;a key=\\&quot;link\\&quot; bindattrs=\\&quot;href\\&quot; href=\\&quot;#wa\\&quot;&gt;Details&lt;/a&gt;&lt;/td&gt;&lt;td&gt;&lt;img key=\\&quot;photo\\&quot; bindattrs=\\&quot;src alt\\&quot; src=\\&quot;data:,\\&quot; alt=\\&quot;Seattle skyline\\&quot;&gt;&lt;/td&gt;&lt;/tr&gt;&quot; but got &quot;&quot;
  [FAIL] the list example, with defaults for missing properties
    assert_equals: the list should be the one in #example-list, and an item without a photo should keep the template&#39;s (#other-features, &quot;Missing properties&quot;) expected &quot;&lt;li&gt;&lt;img key=\\&quot;photo\\&quot; bindattrs=\\&quot;src alt\\&quot; src=\\&quot;data:,ana\\&quot; alt=\\&quot;Ana\\&quot;&gt;&lt;a key=\\&quot;name\\&quot; bindattrs=\\&quot;href\\&quot; href=\\&quot;#ana\\&quot;&gt;Ana&lt;/a&gt;, &lt;span key=\\&quot;role\\&quot;&gt;Designer&lt;/span&gt;&lt;/li&gt;&lt;li&gt;&lt;img key=\\&quot;photo\\&quot; bindattrs=\\&quot;src alt\\&quot; src=\\&quot;data:,avatar\\&quot; alt=\\&quot;\\&quot;&gt;&lt;a key=\\&quot;name\\&quot; bindattrs=\\&quot;href\\&quot;&gt;Bo&lt;/a&gt;, &lt;span key=\\&quot;role\\&quot;&gt;&lt;/span&gt;&lt;/li&gt;&quot; but got &quot;&lt;li&gt;&lt;a href=\\&quot;#team\\&quot;&gt;View the team&lt;/a&gt;&lt;/li&gt;&quot;
  [FAIL] the select example
    assert_array_equals: the options should have the values and labels in #example-select, with Washington selected lengths differ, expected array [&quot;OR Oregon false&quot;, &quot;WA Washington true&quot;] length 2, got [&quot;Loading… Loading… true&quot;] length 1
  [FAIL] the shared template example
    assert_equals: the first host should show &quot;3 cities&quot;, as in #example-shared expected &quot;&lt;span key=\\&quot;count\\&quot;&gt;3&lt;/span&gt; cities&quot; but got &quot;…&quot;
  [FAIL] a template directly inside a table
    assert_array_equals: and its rows should render into the tbody lengths differ, expected array [&quot;A&quot;, &quot;B&quot;] length 2, got [] length 0
  [FAIL] bound values are what form controls show
    assert_false: precondition: setting data renders the host at once, and the fallback is gone (#json-idl-attribute) expected false got true
  [FAIL] custom elements in the copies are connected with their data already bound
    assert_array_equals: a custom element in a copy should be connected once, with its text and its listed attributes already bound (#rendering-a-template: bound before &quot;replace all&quot;) lengths differ, expected array [&quot;connected A one &quot;, &quot;connected B two &quot;] length 2, got [] length 0</pre>

  </details>
- `external/wpt/html/dom/elements/global-attributes/dir-auto-form-associated.window.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: FAIL CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [34088:24980:1225/194512.349:FATAL:third_party\blink\renderer\core\dom\text_diff_range.cc:18] DCHECK failed: StringView(old_text, 0, offset) == StringView(new_text, 0, offset) (&quot;&quot; vs. &lt;null&gt;). &quot;\u05D0&quot; =&gt; &lt;null&gt;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6609f866a+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff660a1d80b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff660c2af33+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff660c2aa26+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff660c8bd8c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff660c8ac18+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::TextDiffRange::CheckValid [0x7ff67228dfe0+6e0]
  STDERR: 	content_shell!blink::CharacterData::SetDataAndUpdate [0x7ff66b1ab880+270]
  STDERR: 	content_shell!blink::CharacterData::setData [0x7ff66b1ab51a+1fa]</pre>

  </details>
- `wpt_internal/json-templates/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-invokes-pagehide-without-end.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-invokes-pagehide-with-end.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-pagehide-dynamic-markup-insertion.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/dom/elements/global-attributes/title-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>307 passed</summary>

- `external/wpt/html/dom/elements/global-attributes/dir-shadow-39.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-div-append-child.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-17.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-delete.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-008.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-bdi-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-07.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/translate-non-html-translation-mode.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-enumeration.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-style-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-isolate.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-28.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-29.html`
- `external/wpt/html/dom/elements/global-attributes/data_unicode_attr.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-001.html`
- `external/wpt/html/dom/elements/global-attributes/dir-assorted.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/id-name-specialcase.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-textarea-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-007.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-011.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-38.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-02.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-25.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-005.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-012.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-03.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-37.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-33.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-009.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-prototype.html`
- `external/wpt/html/dom/elements/global-attributes/lang-xyzzy.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-22.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-18.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-008.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir_auto-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-09.html`
- `external/wpt/html/dom/elements/global-attributes/translate-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-011.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-replace.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-01.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-27.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-19.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-13.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-35.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute-document-element-replacement.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-24.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-script-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-style-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-slots-directionality.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-08.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-06.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-42.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-010.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-010.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-binding.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-20.html`
- `external/wpt/html/dom/elements/global-attributes/translate-inherit-no-parent-element.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-36.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-textContent.html`
- `external/wpt/html/dom/elements/global-attributes/classlist-nonstring.html`
- `external/wpt/html/dom/elements/global-attributes/dir-bdi-script.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute-shadow.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-31.html`
- `external/wpt/html/dom/elements/global-attributes/document-dir.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-11.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-textarea-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-30.html`
- `external/wpt/html/dom/elements/global-attributes/style-01.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-bdi-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-05.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/dir-not-changed-text-input-typing.html`
- `external/wpt/html/dom/elements/global-attributes/lang-xmllang-01.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-script-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-04.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir_auto-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-41.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-dataChange.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-007.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-15.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-26.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-21.html`
- `external/wpt/html/dom/elements/global-attributes/dataset.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-009.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-set.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-12.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-006.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-34.html`
- `external/wpt/html/dom/elements/global-attributes/id-attribute.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-14.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-16.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-32.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-40.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/custom-attrs.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-23.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-004.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/cdata-dir_auto.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-10.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-get-invalid-names.html`
- `external/wpt/html/dom/elements/global-attributes/mapped-attribute-adopt-001.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-get.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-003.html`
- `external/wpt/html/dom/elements/global-attributes/id-name.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-changes.window.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-002.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN-L.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-cross-document-pagehide-parser-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-append-to-head.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-nested-patch.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-marker-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-cross-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-scripting-nested.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-multiple.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-innerHTML-within.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-namespace-customized-builtin.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-eof.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadow.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadow-root.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-document-write-null-in-marker-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-script-removes-markers-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-unclosed-at-eof-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-foster-parenting-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-nested-same-name-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-script-removes-target-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-parsing-only.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-scoped-custom-element-registry.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-start-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-sanitization.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-append-positional-pseudo-class-invalidation.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-gradual-append.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadowrootmode-not-attached.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-append-text-and-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-script-replace.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-adoption-agency-moved-target.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-multiple-cases.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-replace.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-html-setters.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-marker-malformed-attributes.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-unclosed-content.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-cross-document-dynamic-markup-insertion.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-foster-parenting.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-title.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-sanitizer-config.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-invalid.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-body-scope.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-append-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-namespace.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-navigateerror-dynamic-markup-insertion.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-duplicate-scope-and-mutations.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-style.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-case-sensitive-dom-inserted.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-replace-children-with-text.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-case-sensitive.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadow-nested.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/chained-streaming-templates-with-custom-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-empty.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-style-in-head.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-insert-adjacent-html.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-append-with-template-for.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-adopt-node.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-supersedes-invalid-shadowrootmode.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-complexity.html` (TIMEOUT TIMEOUT TIMEOUT TIMEOUT (alone: PASS))
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-script-children.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-head-scope.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-empty-hash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-only-html-001.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-innerHTML-ambiguous.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-replace-children-with-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-mutation-records.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-prepend-text.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-reverse.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-end-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-superseded-by-shadowrootmode.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-innerHTML-outside.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-prepend-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-malformed-marker.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-script-eval.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-append-has-invalidation.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-construction-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/reflect-html-for.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-table-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-parsing-xhtml-documents/node-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-parsing-xhtml-documents/template-child-nodes.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-parsing-xhtml-documents/tag-name.xhtml`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-serializing-xhtml-documents/outerhtml.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-steps-to-clone-a-node/template-clone-children.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-steps-to-clone-a-node/templates-copy-document-owner.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents-owner-document-type.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents-owner-test-002.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents-owner-test-001.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-css-user-agent-style-sheet/css-user-agent-style-sheet-test-002.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-css-user-agent-style-sheet/css-user-agent-style-sheet-test-003.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-css-user-agent-style-sheet/css-user-agent-style-sheet-test-001.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/innerhtml-on-templates/innerhtml.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/serializing-html-templates/outerhtml.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-as-a-descendant.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-descendant-body.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-element-clone-into-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-descendant-frameset.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/content-attribute.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/node-document-changes.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-construction-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-node-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-move-to-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-descendant-head.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-hierarcy.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-set-inner-html-in-inactive-document-crash.html`
- `external/wpt/custom-elements/reactions/ParentNode.html`
- `external/wpt/custom-elements/reactions/HTMLTableRowElement.html`
- `external/wpt/custom-elements/reactions/HTMLOptionElement.html`
- `external/wpt/custom-elements/reactions/HTMLOptionsCollection.html`
- `external/wpt/custom-elements/reactions/HTMLOutputElement.html`
- `external/wpt/custom-elements/reactions/NamedNodeMap.html`
- `external/wpt/custom-elements/reactions/Selection.html`
- `external/wpt/custom-elements/reactions/DOMTokenList.html`
- `external/wpt/custom-elements/reactions/DOMStringMap.html`
- `external/wpt/custom-elements/reactions/HTMLAnchorElement.html`
- `external/wpt/custom-elements/reactions/HTMLSelectElement.html`
- `external/wpt/custom-elements/reactions/ShadowRoot.html`
- `external/wpt/custom-elements/reactions/AriaMixin-element-attributes.html`
- `external/wpt/custom-elements/reactions/Animation.html`
- `external/wpt/custom-elements/reactions/HTMLTableElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLFieldSetElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLProgressElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLImageElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLDataElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLSlotElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLSourceElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLBaseElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLParamElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLEmbedElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLDetailsElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLMapElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLMeterElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLLabelElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLModElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLOListElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLOptGroupElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLStyleElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLTableColElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLLIElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLCanvasElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLInputElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLAreaElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLMetaElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLQuoteElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLButtonElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLTableCellElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLMediaElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLTimeElement.html`
- `external/wpt/custom-elements/reactions/Node.html`
- `external/wpt/custom-elements/reactions/HTMLElement.html`
- `external/wpt/custom-elements/reactions/HTMLTitleElement.html`
- `external/wpt/custom-elements/reactions/AriaMixin-string-attributes.tentative.html`
- `external/wpt/custom-elements/reactions/Document.html`
- `external/wpt/custom-elements/reactions/with-exceptions.html`
- `external/wpt/custom-elements/reactions/Element.html`
- `external/wpt/custom-elements/reactions/ElementContentEditable.html`
- `external/wpt/custom-elements/reactions/HTMLTableSectionElement.html`
- `external/wpt/custom-elements/reactions/Range.html`
- `external/wpt/custom-elements/reactions/Attr.html`
- `external/wpt/custom-elements/reactions/CSSStyleDeclaration.html`
- `external/wpt/custom-elements/reactions/ChildNode.html`
- `external/wpt/custom-elements/reactions/AriaMixin-string-attributes.html`

</details>

### Regressions: Passed

All 308 tests ran as expected.

Ran 2026-12-26 04:05 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

312 tests: 307 passed, 4 skipped, 1 expected failure.

#### Didn't pass or didn't run

- `external/wpt/html/dom/elements/global-attributes/dir-auto-form-associated.window.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: FAIL CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [45208:48048:1225/193039.597:FATAL:third_party\blink\renderer\core\dom\text_diff_range.cc:18] DCHECK failed: StringView(old_text, 0, offset) == StringView(new_text, 0, offset) (&quot;&quot; vs. &lt;null&gt;). &quot;\u05D0&quot; =&gt; &lt;null&gt;
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffbd8056195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffbd8030e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffbd7e8eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffbd7e8ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffbd7e5956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffbd7e58bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::TextDiffRange::CheckValid [0x7ffb37a9769f+19f]
  STDERR: 	blink_core!blink::CharacterData::SetDataAndUpdate [0x7ffb3787cfe7+f7]
  STDERR: 	blink_core!blink::CharacterData::setData [0x7ffb3787ce9f+9f]
  STDERR: 	blink_core!blink::BaseButtonInputType::ValueAttributeChanged [0x7ffb383e526d+6d]
  STDERR: 	blink_core!blink::HTMLInputElement::ParseAttribute [0x7ffb3a4b8695+995]
  STDERR: 	blink_core!blink::Element::AttributeChanged [0x7ffb3a423c5b+3b]</pre>

  </details>
- `external/wpt/html/dom/elements/global-attributes/title-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-invokes-pagehide-with-end.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-invokes-pagehide-without-end.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-pagehide-dynamic-markup-insertion.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>307 passed</summary>

- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-009.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/id-name-specialcase.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-dataChange.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-003.html`
- `external/wpt/html/dom/elements/global-attributes/cdata-dir_auto.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-30.html`
- `external/wpt/html/dom/elements/global-attributes/custom-attrs.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-16.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-012.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-37.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute-document-element-replacement.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-007.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-18.html`
- `external/wpt/html/dom/elements/global-attributes/id-name.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-10.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-textarea-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-slots-directionality.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-textarea-R.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-set.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-binding.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-006.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-34.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-02.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-39.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-33.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-13.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-prototype.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-19.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-005.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir_auto-L.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-delete.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-15.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-08.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-04.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-40.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-script-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute.window.html`
- `external/wpt/html/dom/elements/global-attributes/dataset.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-12.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-06.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-42.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-32.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-008.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-changes.window.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-004.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-01.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-011.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-008.html`
- `external/wpt/html/dom/elements/global-attributes/classlist-nonstring.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/document-dir.html`
- `external/wpt/html/dom/elements/global-attributes/id-attribute.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-11.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-script-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-bdi-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-14.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-28.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-07.html`
- `external/wpt/html/dom/elements/global-attributes/translate-enumerated-ascii-case-insensitive.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-29.html`
- `external/wpt/html/dom/elements/global-attributes/dir-bdi-script.html`
- `external/wpt/html/dom/elements/global-attributes/mapped-attribute-adopt-001.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-007.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-get-invalid-names.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-03.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-mixed.html`
- `external/wpt/html/dom/elements/global-attributes/lang-xyzzy.html`
- `external/wpt/html/dom/elements/global-attributes/dir-not-changed-text-input-typing.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-replace.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-001.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-textarea-script-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-31.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-style-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-21.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-enumeration.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-002.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-20.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-style-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-38.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-pre-N-between-Rs.html`
- `external/wpt/html/dom/elements/global-attributes/lang-attribute-shadow.window.html`
- `external/wpt/html/dom/elements/global-attributes/the-lang-attribute-010.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-23.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-41.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-R.html`
- `external/wpt/html/dom/elements/global-attributes/style-01.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-27.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-26.html`
- `external/wpt/html/dom/elements/global-attributes/translate-inherit-no-parent-element.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-009.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-22.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-09.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-N-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-dir_auto-R.html`
- `external/wpt/html/dom/elements/global-attributes/dataset-get.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-35.html`
- `external/wpt/html/dom/elements/global-attributes/data_unicode_attr.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-L.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-010.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-div-append-child.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-25.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-R.html`
- `external/wpt/html/dom/elements/global-attributes/translate-non-html-translation-mode.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-EN-L.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-isolate.html`
- `external/wpt/html/dom/elements/global-attributes/dir-assorted.window.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-24.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-05.html`
- `external/wpt/html/dom/elements/global-attributes/the-translate-attribute-011.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-contained-bdi-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir_auto-input-script-N-EN-R.html`
- `external/wpt/html/dom/elements/global-attributes/dir-auto-dynamic-simple-textContent.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-36.html`
- `external/wpt/html/dom/elements/global-attributes/dir-shadow-17.html`
- `external/wpt/html/dom/elements/global-attributes/lang-xmllang-01.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-replace.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-innerHTML-outside.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-only-html-001.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-body-scope.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-script-eval.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-empty-hash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-innerHTML-within.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-innerHTML-ambiguous.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-complexity.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-script-replace.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-title.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-script-removes-target-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-foster-parenting-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-document-write-null-in-marker-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-script-removes-markers-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-unclosed-at-eof-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-nested-same-name-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-superseded-by-shadowrootmode.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-replace-children-with-text.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-namespace.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-nested-patch.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-invalid.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-unclosed-content.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-duplicate-scope-and-mutations.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-append-positional-pseudo-class-invalidation.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadow-root.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-multiple-cases.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-marker-malformed-attributes.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-namespace-customized-builtin.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadow-nested.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-parsing-only.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-script-children.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-append-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-append-text-and-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-case-sensitive.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-sanitization.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-case-sensitive-dom-inserted.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-adoption-agency-moved-target.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-end-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-html-setters.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-append-to-head.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-sanitizer-config.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-multiple.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/chained-streaming-templates-with-custom-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-style.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-replace-children-with-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-prepend-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-start-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadow.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-cross-document-pagehide-parser-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-scoped-custom-element-registry.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-eof.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-cross-document-dynamic-markup-insertion.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-scripting-nested.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-navigateerror-dynamic-markup-insertion.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-style-in-head.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-mutation-records.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-gradual-append.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-insert-adjacent-html.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-malformed-marker.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-supersedes-invalid-shadowrootmode.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-append-has-invalidation.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-marker-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-foster-parenting.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadowrootmode-not-attached.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-reverse.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-append-with-template-for.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-empty.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-cross-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-head-scope.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-adopt-node.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-prepend-text.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/reflect-html-for.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-construction-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-table-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-steps-to-clone-a-node/templates-copy-document-owner.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-steps-to-clone-a-node/template-clone-children.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/serializing-html-templates/outerhtml.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents-owner-test-002.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents-owner-document-type.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents-owner-test-001.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-parsing-xhtml-documents/tag-name.xhtml`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-parsing-xhtml-documents/node-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-parsing-xhtml-documents/template-child-nodes.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/innerhtml-on-templates/innerhtml.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-serializing-xhtml-documents/outerhtml.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-descendant-head.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-node-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/content-attribute.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-move-to-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-descendant-frameset.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-descendant-body.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-element-clone-into-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-set-inner-html-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/node-document-changes.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-as-a-descendant.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-hierarcy.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-construction-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-css-user-agent-style-sheet/css-user-agent-style-sheet-test-001.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-css-user-agent-style-sheet/css-user-agent-style-sheet-test-002.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-css-user-agent-style-sheet/css-user-agent-style-sheet-test-003.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLAreaElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLProgressElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLTableCellElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLMetaElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLMapElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLLIElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLDetailsElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLImageElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLButtonElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLModElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLOptGroupElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLDataElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLMeterElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLTimeElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLStyleElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLParamElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLEmbedElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLMediaElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLTableColElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLCanvasElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLInputElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLBaseElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLOListElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLLabelElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLSlotElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLQuoteElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLFieldSetElement.html`
- `external/wpt/custom-elements/reactions/customized-builtins/HTMLSourceElement.html`
- `external/wpt/custom-elements/reactions/HTMLElement.html`
- `external/wpt/custom-elements/reactions/HTMLOptionElement.html`
- `external/wpt/custom-elements/reactions/Selection.html`
- `external/wpt/custom-elements/reactions/HTMLTableSectionElement.html`
- `external/wpt/custom-elements/reactions/AriaMixin-string-attributes.tentative.html`
- `external/wpt/custom-elements/reactions/NamedNodeMap.html`
- `external/wpt/custom-elements/reactions/Range.html`
- `external/wpt/custom-elements/reactions/HTMLAnchorElement.html`
- `external/wpt/custom-elements/reactions/DOMStringMap.html`
- `external/wpt/custom-elements/reactions/ChildNode.html`
- `external/wpt/custom-elements/reactions/AriaMixin-string-attributes.html`
- `external/wpt/custom-elements/reactions/ElementContentEditable.html`
- `external/wpt/custom-elements/reactions/HTMLOptionsCollection.html`
- `external/wpt/custom-elements/reactions/Attr.html`
- `external/wpt/custom-elements/reactions/HTMLTableElement.html`
- `external/wpt/custom-elements/reactions/ShadowRoot.html`
- `external/wpt/custom-elements/reactions/DOMTokenList.html`
- `external/wpt/custom-elements/reactions/AriaMixin-element-attributes.html`
- `external/wpt/custom-elements/reactions/Node.html`
- `external/wpt/custom-elements/reactions/HTMLOutputElement.html`
- `external/wpt/custom-elements/reactions/HTMLSelectElement.html`
- `external/wpt/custom-elements/reactions/with-exceptions.html`
- `external/wpt/custom-elements/reactions/ParentNode.html`
- `external/wpt/custom-elements/reactions/Document.html`
- `external/wpt/custom-elements/reactions/Element.html`
- `external/wpt/custom-elements/reactions/Animation.html`
- `external/wpt/custom-elements/reactions/CSSStyleDeclaration.html`
- `external/wpt/custom-elements/reactions/HTMLTableRowElement.html`
- `external/wpt/custom-elements/reactions/HTMLTitleElement.html`

</details>

### Security review: Not passed

- Data can only set or remove the attributes the template's author lists in bindattrs, and even then never a name that, in any case, starts with on or is srcdoc, is, nonce, http-equiv or bindattrs.
- Nothing at all is bound on script elements, the SVG animation elements, base, or meta with http-equiv, and no value whose URL scheme is javascript: is set, however it is spelled; these guards cover everything Trusted Types guards, so binding needs no policy.
- Scripts in each rendered copy count as parser-inserted for Content Security Policy, so they need their own nonce, hash or allowed source even under 'strict-dynamic'.
- The JSON is fetched like fetch(), with CORS, same-origin credentials and the page's connect-src, and under a policy with script nonces only a template that carries the matching nonce exactly as written, and shows no dangling-markup signs (a duplicate attribute, or &lt;script, &lt;style, &lt;link or &lt;template in an attribute), loads data.
- Independent review: ok, including the case-insensitive guard and Trusted Types changes at 4917da4.
- Text that could start a tag, comment or declaration ("&lt;" followed by a letter, !, / or ?) is never bound into style, noscript, xmp, iframe, noembed, noframes or plaintext, the elements whose text HTML serializes without escaping, so a page that serializes and reparses its rendered content can't turn bound text into markup; the independent review confirmed this matches Blink's serializer and the tokenizer's tag-open state.
- Since 8b44a9e, data also can't bind name on any meta element, or change a meta whose name is referrer.
- Independent review of the meta and tag-like-text rules (8b44a9e, 5d98647): both ok and implemented exactly.
- Data can't name a meta element or change one that has http-equiv or is named referrer, so it can't run script, set CSP, redirect the page or loosen its referrer policy; text that could start a tag is refused in every element Blink serializes without escaping.
- Independent review of f72b065: ok; data can no longer change any meta that has a name or http-equiv, or give one a name.

Ran 2026-12-26 04:05 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Pending**: Couldn't run: no test results

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/json-templates`.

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

**Not passed**

The patch writer's review against Chromium's security guidelines.

- New network fetch from markup: the json URL is fetched with a ThreadableLoader in CORS mode with same-origin credentials, so cross-origin data needs CORS approval and is subject to CSP connect checks via the JSON request context; fetches happen without script, which is new for a template attribute.
- Untrusted JSON is parsed with Blink's existing JSONParser (depth-limited) in the renderer and copied into the DOM only as text or attribute values through setTextContent and SetAttributeWithoutValidation; no markup parsing.
- Behavior-adding inputs are filtered: attribute names starting with "on" (after ASCII lowercasing on HTML elements, and case-sensitively otherwise), srcdoc, values that parse as javascript: URLs, invalid attribute names, and HTML/SVG script elements.
- SetAttributeWithoutValidation bypasses Trusted Types checks; the excluded names cover the Trusted Types sinks for attributes known to me (event handlers, iframe srcdoc, script src), but other TT-sensitive attributes (for example embed/object URLs) are not checked, hence ok:false.
- Rendering runs in posted tasks and clones the JSON data before running custom element constructors, so script that changes the data mid-render can't free it under the loop; the loader and template are GC-traced, and stale loads are dropped by a generation counter.
- No new IPC.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
