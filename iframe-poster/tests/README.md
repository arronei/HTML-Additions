# Click-to-load iframes: tests

Conformance tests for the [Click-to-Load Iframes spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking
tests: see [the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and
  what is still manual or untestable.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature.
  They are deliberate no-regression guards. Every other subtest fails without the feature, so a pass means the
  browser does what the spec says. If another subtest passes in a browser without the feature, that subtest is broken:
  `node tools/run-tests.mjs --baseline iframe-poster`, in a stock Chrome, fails and names it ("passes without the
  feature").
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature, each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the feature mustn't change, and a loud PASSES WITHOUT THE FEATURE if a check is broken), and a check by eye where it can't (how the facade looks, screen readers, the network log, printing). Rows that begin "After your click" need a real click, because only that passes user activation. Checks by eye are disabled, reading NOT SUPPORTED, where the feature isn't there. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how. Select a
test to read it. Each assertion message says what the spec expects and which section says so. They share
[resources/helpers.js](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/resources/helpers.js): its `assert_waiting` is the precondition of every subtest that goes on
to say something did not happen, so a browser that loads the frame at once fails there instead of passing by accident.
The frames load [resources/frame.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/resources/frame.html), which reports what it could do. The two `.https` files
put their frames in a page that a service worker controls ([resources/sw/](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/resources/sw/)); the worker stands in
for the server and logs every request.

| Test | What it checks |
| --- | --- |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/accessibility.html) | A waiting iframe is a button named by its title, or by the host of its own URL (not the page's), and a tab stop; the poster adds nothing to the name. Once loaded, or once a navigation by name ended the wait, it has the role and name of an ordinary iframe; one that waits again is a button again; one with nothing to load never is. Uses `testdriver.js`. |
| [activation.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/activation.html) | A click anywhere on the facade, Enter, Space, `click()`, or a dispatched click loads the frame and fires its `load` event. The click the browser fires is trusted and cancelable. A trusted click passes its user activation into the new document for the features that `allow` names, and for nothing else (no popup, `isActive` false); `click()` passes none. Canceling the click keeps it waiting. Once loaded, clicks go to the frame. Covers `srcdoc`. Uses `testdriver.js`. |
| [activation-features.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/activation-features.html) | Which features the activation is passed for: every feature in `allow` with an allowlist that isn't empty (`'self'`, `*`, `'src'`, several features), never one that isn't named or that Permissions Policy doesn't enable in the frame; also for a frame on another origin and for Enter. `isActive` and `hasBeenActive` stay false, an API that consumes activation uses it up, and only the first document gets it. A canceled click, `loading = "eager"`, `click()`, and a dispatched click pass nothing, even from inside a real click on another element. Uses `testdriver.js`. |
| [activation-expiry.https.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/activation-expiry.https.html) | A document created after the transient activation duration gets no activation, and removing the iframe forgets a pending one. A service worker holds the response back, hence `.https`. |
| [target.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/target.html) | A link, a form, `window.open()`, or `location` that targets a waiting iframe by name loads there and ends the wait, and the element's own resource never loads. The activated origin is the navigation's, so a later `src` of that origin loads at once and any other waits. A waiting `object` with a `name` works the same way. |
| [target-activation.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/target-activation.html) | A link the user clicks, or a form the user submits, into a waiting frame passes the activation for the features `allow` names. A link that script clicks and `window.open()` pass none. Uses `testdriver.js`. |
| [waiting.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/waiting.html) | A parsed, inserted, or `srcdoc` iframe with `loading="interaction"` runs no document, fires no `load` event, keeps `about:blank`, has no resource timing entry, and doesn't delay the document's `load` event, also when its `src` or `srcdoc` changes, when it gets its `src` later, and in a document without script. Near misses of the keyword load at once, and an iframe with nothing to load never waits. |
| [requests.https.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/requests.https.html) | Seen from the server's side, through a service worker: no request for a waiting frame's URL (parsed, inserted, after `src` changes, on hover and focus, or when a link navigates the frame elsewhere), and the request is sent once the frame is activated. The poster is fetched only while the element waits, lazily, without delaying `load`, for `embed` and `object` too. |
| [origin.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/origin.html) | After activation, a `src` of the same origin loads at once, and a `src` of another origin waits again until the user activates it: another host of the same site, a `data:` URL after a `data:` URL, and a `srcdoc` after another origin all wait. The frame's own navigations never bring the facade back. |
| [script.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/script.html) | Setting `loading` to `eager`, `lazy`, or an invalid value, or removing it, loads the frame; `lazy` far from the viewport makes it a lazy iframe. Setting `interaction` again changes nothing. An iframe that is removed and inserted again, or moved, waits again. `display: none`, `referrerpolicy`, `credentialless`, and `sandbox` behave as the spec says. |
| [focus.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/focus.html) | The waiting iframe element takes focus itself, and its `about:blank` document doesn't. It is exactly one tab stop, forward and backward, unless `tabindex="-1"`. Enter and Space fire a cancelable `click` at it, only while it has focus. Uses `testdriver.js`. |
| [embed-object.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/embed-object.html) | `<embed>` and `<object>` take `loading` (`eager` or `interaction`, no `lazy`) and `poster`. With `loading="interaction"` they load and fetch nothing, create no content navigable, render no fallback, keep their size (300 by 150 by default) and the resource the author wrote, load on `click()` or when `loading` changes, and wait again when pointed at another origin or inserted again. |
| [embed-object-activation.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/embed-object-activation.html) | A real click, Enter, or Space loads a waiting `embed` or `object` and passes no activation; canceling the click keeps it waiting; it is one tab stop and a button named by its title or its host. Uses `testdriver.js`. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/idl.html) | The spec's feature detection. `poster` reflects as a URL on all three elements (spaces stripped, relative URLs resolved, `USVString`), `loading` returns `interaction` only for the keyword, `embed.loading` and `object.loading` are limited to `eager` and `interaction`, the setters run custom element reactions, and the keyword doesn't apply to `<img>`. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/rendering.html) | `:waiting-for-interaction` and `::poster-button` parse; the pseudo-class matches exactly while an `iframe`, `embed`, or `object` waits, and changes at once on activation, a `loading` change, a navigation by name, removal, and waiting again. The user agent style sheet sets `object-fit: cover` and `cursor: pointer`, loses to any author rule, and `revert` returns to it. Authors can style `::poster-button`. |
| [reftests/no-poster.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/reftests/no-poster.html) | Without a poster the facade is the element's own background, border, and padding, not the frame's document. |
| [reftests/poster-cover.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/reftests/poster-cover.html) | The poster fills the content box with the default `object-fit: cover`, inside the border and padding. |
| [reftests/poster-contain.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/reftests/poster-contain.html) | The poster follows the element's `object-fit` and `object-position`, and the background shows around it. |
| [reftests/poster-broken.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/reftests/poster-broken.html) | A poster that can't be loaded is not drawn. |
| [reftests/caption.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/reftests/caption.html) | The facade draws the title as a caption (a mismatch test: with and without a title must differ). |
| [reftests/caption-color.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/reftests/caption-color.html), [caption-font.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/reftests/caption-font.html) | The caption uses the element's `color` and `font` (mismatch tests). |
| [reftests/button.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/reftests/button.html), [button-style.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/reftests/button-style.html) | The facade draws the play button, `::poster-button { display: none }` removes it, and author styles change it (mismatch tests). |
| [reftests/embed-object.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/reftests/embed-object.html) | A waiting `embed` and `object` show the same facade as an iframe. |

The reftests are in [reftests/](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/reftests/), each with its `-ref.html` reference. The look of the caption and of the
play button is up to the browser, so the tests of the poster hide both, and the tests of the caption and the button
are mismatch tests.

A service worker never sees the request an `embed` or `object` makes, so "nothing is fetched" for those two is
checked through Resource Timing and by what runs, not where the request would arrive.
<!-- TODO: arronei: in WPT, add a test that loads a stash.py URL from a waiting embed and object and checks the server never saw it. -->

## Manual tests

Some requirements have no web-exposed API. These pages are in WPT's manual test format: open them in the browser
and press Pass or Fail for each step. The test runner doesn't run them. Each step first checks by script that its
element is waiting for interaction; where it isn't, as in a browser without the feature (where the frame has simply
loaded), the step fails at once and its buttons are disabled.

| Test | What it checks |
| --- | --- |
| [manual/facade-manual.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/manual/facade-manual.html) | What the facade looks like: poster, caption at the block-start edge, centered button, paint order, `object-fit`, author styles, the hand cursor, `embed` and `object`, one click replacing the facade, and printing. |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/manual/assistive-technology-manual.html) | With a screen reader: a waiting iframe and a waiting `object` are announced as buttons named by the title or the host, the facade is one stop, and Enter or Space loads it. |
| [manual/network-manual.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/manual/network-manual.html) | With the browser's network log: no DNS lookup, connection, or request for a waiting frame, also on hover and focus; exactly the frame's request on activation; and one click starts media with sound when `allow` names `autoplay`. Its player is [tone.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/manual/tone.html). |

## With the polyfill

`node tools/run-tests.mjs --polyfill iframe-poster` runs these tests against the polyfill. The subtests in
[expected-failures.json](../polyfill/expected-failures.json) are expected to fail, 48 of 213, and the 25 in
[varying-results.json](../polyfill/varying-results.json) pass in some runs and fail in others. Each is labelled in
[REQUIREMENTS.md](REQUIREMENTS.md#the-tests-against-the-polyfill) and the
[polyfill README](../polyfill/#where-the-polyfill-differs-from-the-spec):

- **Limit of script** (impossible in JavaScript), 38 expected failures: the two selectors and the user agent rule (all
  16 subtests of rendering.html and 6 reftests that need `::poster-button`), the request for an iframe in the markup
  (4 in requests.https.html), `embed` and `object` (6), a trusted click event, focus on the element itself, a
  document without script, activation for a frame on another origin or from a link, and `userActivation` not
  reporting the activation. All 25 varying results are limits of script too: 21 depend on whether Chrome carries the
  click into the new document, which the polyfill can't control, and 4 on a race to stop a load on another origin.
- **Polyfill gap** (possible, not done), 9: holding back the request of a frame that script inserts, the poster
  request being made where the page's service worker can't see it (4), sandboxed iframes, `USVString`, a link that
  targets a waiting `object`, and the activated origin after a link to another origin.
- **Polyfill bug** (wrong), 1: a poster that fails to load shows a broken-image icon (reftests/poster-broken.html).
