# Click-to-load iframes patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 174/213 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 20 tests ran as expected, 6 didn't: New failures: wpt_internal/iframe-poster/activation-features.html, wpt_internal/iframe-poster/activation.html, wpt_internal/iframe-poster/edge-cases.html, wpt_internal/iframe-poster/embed-object-activation.html, wpt_internal/iframe-poster/embed-object.html, wpt_internal/iframe-poster/target-activation.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/iframe-poster`.

Ran 2026-12-26 05:48 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

31 tests: 20 passed, 11 failed.

### Didn't pass or didn't run

- `iframe-poster/tests/activation-features.html`: **failed** (12/15 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a feature that allow does not name gets no activation, even when another feature is named
  assert_false: allow=&quot;autoplay&quot; does not name fullscreen, so the new document should not be able to go fullscreen, although a same-origin frame may use fullscreen by default (#passing-activation: &quot;Only features that the attribute names count&quot;) expected false got true
  FAIL  a frame on another origin gets the activation for a named feature
  assert_true: a frame on another origin should get the activation for a feature that allow names (#passing-activation; #example-intro-video) expected true got false
  FAIL  userActivation.isActive and hasBeenActive are false in a document that has a poster activation
  assert_false: userActivation.isActive should not report a poster activation (#passing-activation: &quot;isActive and hasBeenActive don&#39;t report it&quot;) expected false got true</pre>

  </details>
- `iframe-poster/tests/activation.html`: **failed** (15/18 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the click does not let the frame open a popup, which no feature in allow controls
  assert_false: the new document cannot open a popup expected false got true
  FAIL  userActivation.isActive is false in the new document
  assert_false: expected false got true
  FAIL  without an allow attribute, no user activation carries into the frame
  assert_false: the new document cannot go fullscreen, although the policy lets a same-origin frame use it expected false got true</pre>

  </details>
- `iframe-poster/tests/embed-object-activation.html`: **failed** (12/14 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a waiting embed is one tab stop
  assert_equals: and a second Tab should leave it: the facade is one tab stop (#a11y) expected Element node &lt;button id=&quot;after&quot;&gt;After&lt;/button&gt; but got Element node &lt;embed id=&quot;e&quot; src=&quot;http://127.0.0.1:41651/iframe-poster/t...
  FAIL  a waiting object is one tab stop
  assert_equals: and a second Tab should leave it: the facade is one tab stop (#a11y) expected Element node &lt;button id=&quot;after&quot;&gt;After&lt;/button&gt; but got Element node &lt;object id=&quot;e&quot; data=&quot;http://127.0.0.1:41651/iframe-poster...</pre>

  </details>
- `iframe-poster/tests/embed-object.html`: **failed** (11/40 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>harness TIMEOUT: null
  TIMEOUT  after activation, a embed pointed at another origin waits again
  Test timed out
  NOTRUN  a waiting embed keeps the src the author wrote
  NOTRUN  object without loading=&quot;interaction&quot; loads at once
  NOTRUN  object with loading=&quot;interaction&quot; loads nothing and keeps its size
  NOTRUN  a waiting object fetches nothing
  NOTRUN  click() loads a waiting object
  NOTRUN  canceling the click keeps a waiting object waiting
  NOTRUN  setting loading to eager loads a waiting object
  NOTRUN  changing data while a object waits keeps it waiting for the new resource
  NOTRUN  after activation, a object pointed at another origin waits again
  NOTRUN  a waiting object keeps the data the author wrote
  NOTRUN  an embed or object with nothing to load does not wait
  NOTRUN  after activation, a embed pointed at the same origin loads at once
  NOTRUN  a waiting embed is 300 by 150 without a size, and takes its size from CSS
  NOTRUN  a waiting embed has no content navigable until it loads
  NOTRUN  setting loading to lazy, which is not a keyword for it, loads a waiting embed
  NOTRUN  removing the loading attribute loads a waiting embed
  NOTRUN  setting loading to an invalid value loads a waiting embed
  NOTRUN  only the interaction keyword, in any case, makes a embed wait
  NOTRUN  an activated embed that is removed and inserted again waits again
  NOTRUN  after activation, a object pointed at the same origin loads at once
  NOTRUN  a waiting object is 300 by 150 without a size, and takes its size from CSS
  NOTRUN  a waiting object has no content navigable until it loads
  NOTRUN  setting loading to lazy, which is not a keyword for it, loads a waiting object
  NOTRUN  removing the loading attribute loads a waiting object
  NOTRUN  setting loading to an invalid value loads a waiting object
  NOTRUN  only the interaction keyword, in any case, makes a object wait
  NOTRUN  an activated object that is removed and inserted again waits again
  NOTRUN  a waiting object does not render its fallback content; after activation it does when the resource can&#39;t be shown</pre>

  </details>
- `iframe-poster/tests/target-activation.html`: **failed** (3/5 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a real click on a link that targets a waiting frame passes its activation for a feature that allow names
  assert_false: userActivation.isActive should be false in the new document (#passing-activation) expected false got true
  FAIL  without an allow attribute, a real click on a link passes no activation into the frame
  assert_false: without an allow attribute the iframe has no named features, so a link passes no activation (#passing-activation: &quot;If element has no allow attribute, then return features&quot;) expected false got true</pre>

  </details>
- `wpt_internal/iframe-poster/activation-features.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] a feature that allow does not name gets no activation, even when another feature is named
    assert_false: allow=&quot;autoplay&quot; does not name fullscreen, so the new document should not be able to go fullscreen, although a same-origin frame may use fullscreen by default (#passing-activation: &quot;Only features that the attribute names count&quot;) expected false got true
  [FAIL] a frame on another origin gets the activation for a named feature
    assert_true: a frame on another origin should get the activation for a feature that allow names (#passing-activation; #example-intro-video) expected true got false
  [FAIL] userActivation.isActive and hasBeenActive are false in a document that has a poster activation
    assert_false: userActivation.isActive should not report a poster activation (#passing-activation: &quot;isActive and hasBeenActive don&#39;t report it&quot;) expected false got true</pre>

  </details>
- `wpt_internal/iframe-poster/activation.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] the click does not let the frame open a popup, which no feature in allow controls
    assert_false: the new document cannot open a popup expected false got true
  [FAIL] userActivation.isActive is false in the new document
    assert_false: expected false got true
  [FAIL] without an allow attribute, no user activation carries into the frame
    assert_false: the new document cannot go fullscreen, although the policy lets a same-origin frame use it expected false got true</pre>

  </details>
- `wpt_internal/iframe-poster/edge-cases.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] a canceled click passes no activation to a later load
    assert_false: the canceled click passes no activation expected false got true
  [FAIL] the activation is passed only for features that allow names
    assert_false: autoplay only expected false got true
  [FAIL] a passed activation never opens a popup or shows as transient activation
    assert_false: no popup expected false got true</pre>

  </details>
- `wpt_internal/iframe-poster/embed-object-activation.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] a real click loads a waiting embed and passes no activation into it
    assert_false: and the document should not be able to open a popup (#embed-and-object: Activation) expected false got true
  [FAIL] a waiting embed is one tab stop
    assert_equals: and a second Tab should leave it: the facade is one tab stop (#a11y) expected Element node &lt;button id=&quot;after&quot;&gt;After&lt;/button&gt; but got Element node &lt;embed id=&quot;e&quot; src=&quot;http://web-platform.test:8001/wpt_inte...
  [FAIL] a real click loads a waiting object and passes no activation into it
    assert_false: and the document should not be able to open a popup (#embed-and-object: Activation) expected false got true
  [FAIL] a waiting object is one tab stop
    assert_equals: and a second Tab should leave it: the facade is one tab stop (#a11y) expected Element node &lt;button id=&quot;after&quot;&gt;After&lt;/button&gt; but got Element node &lt;object id=&quot;e&quot; data=&quot;http://web-platform.test:8001/wpt_in...</pre>

  </details>
- `wpt_internal/iframe-poster/embed-object.html`: **failed** (TIMEOUT). Timed out.
- `wpt_internal/iframe-poster/target-activation.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] a real click on a link that targets a waiting frame passes its activation for a feature that allow names
    assert_false: userActivation.isActive should be false in the new document (#passing-activation) expected false got true
  [FAIL] without an allow attribute, a real click on a link passes no activation into the frame
    assert_false: without an allow attribute the iframe has no named features, so a link passes no activation (#passing-activation: &quot;If element has no allow attribute, then return features&quot;) expected false got true</pre>

  </details>

<details markdown="1"><summary>20 passed</summary>

- `iframe-poster/tests/accessibility.html` (11/11 subtests)
- `iframe-poster/tests/activation-expiry.https.html` (2/2 subtests)
- `iframe-poster/tests/focus.html` (8/8 subtests)
- `iframe-poster/tests/idl.html` (12/12 subtests)
- `iframe-poster/tests/origin.html` (12/12 subtests)
- `iframe-poster/tests/rendering.html` (16/16 subtests)
- `iframe-poster/tests/requests.https.html` (9/9 subtests)
- `iframe-poster/tests/script.html` (19/19 subtests)
- `iframe-poster/tests/target.html` (9/9 subtests)
- `iframe-poster/tests/waiting.html` (13/13 subtests)
- `iframe-poster/tests/reftests/button-style.html` (1/1 subtests)
- `iframe-poster/tests/reftests/button.html` (1/1 subtests)
- `iframe-poster/tests/reftests/caption-color.html` (1/1 subtests)
- `iframe-poster/tests/reftests/caption-font.html` (1/1 subtests)
- `iframe-poster/tests/reftests/caption.html` (1/1 subtests)
- `iframe-poster/tests/reftests/embed-object.html` (1/1 subtests)
- `iframe-poster/tests/reftests/no-poster.html` (1/1 subtests)
- `iframe-poster/tests/reftests/poster-broken.html` (1/1 subtests)
- `iframe-poster/tests/reftests/poster-contain.html` (1/1 subtests)
- `iframe-poster/tests/reftests/poster-cover.html` (1/1 subtests)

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

- No new parsing of untrusted input in C++ beyond keyword compares, URL completion of the poster/src, and the allow attribute through the existing PermissionsPolicyParser.
- The poster is fetched through the document's ResourceFetcher as an image request (normal CORS-free image semantics, CSP img-src applies), only while the element waits.
- The facade lives in a closed user agent shadow tree with aria-hidden content; author pages reach only ::poster-button styles.
- Activation passing uses the existing Capability Delegation tokens (ReceivedDelegatedCapability + ActivateDelegatedCapability), so a frame can't get more than the page could already delegate with postMessage: no popups, no userActivation, consumable, only for features the allow attribute names, only the first regular commit in a same-process child within kActivationLifespan, and only after a trusted click while the page had transient activation; a navigation by name passes it only for a trusted-event navigation.
- Waiting again for another origin (and always for opaque origins) keeps one click from contacting a second site.
- No script runs during style or layout: loads start from the click default handler, attribute changes or LocalFrame::Navigate, and the layout object is swapped by a forced reattach.
- While waiting nothing is fetched for the frame/plugin URL and the iframe stays about:blank.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
