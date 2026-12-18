# Click-to-load iframes: tests

Conformance tests for the [Click-to-Load Iframes spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking
tests: see [the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it.

| Test | What it checks |
| --- | --- |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/accessibility.html) | A waiting iframe is a button named by its title, or by the host it will load from, and a tab stop. Once loaded, it is no longer a button. Uses `testdriver.js`. |
| [activation.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/activation.html) | A click, Enter, Space, or `click()` loads the frame and fires its `load` event. A trusted click passes its user activation into the new document for the features that `allow` names, and for nothing else; `click()` passes none. Canceling the click keeps it waiting. Covers `srcdoc`. Uses `testdriver.js`. |
| [embed-object.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/embed-object.html) | `<embed>` and `<object>` take `loading` (`eager` or `interaction`) and `poster`. With `loading="interaction"` they load and fetch nothing, keep their size and the resource the author wrote, load on `click()` or when `loading` becomes `eager`, and wait again when pointed at another origin. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/idl.html) | `poster` reflects as a URL, `loading` returns `interaction`, and the keyword doesn't apply to `<img>`. |
| [origin.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/origin.html) | After activation, a `src` of the same origin loads at once, and a `src` of another origin waits again until the user activates it. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/rendering.html) | `:waiting-for-interaction` matches only while the iframe waits, `::poster-button` parses, and the user agent style sheet sets `object-fit: cover`. |
| [script.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/script.html) | Setting `loading` to `eager` or `lazy`, or removing it, loads the frame. Later `src` changes to the same origin load at once, and an iframe that is removed and inserted again waits again. |
| [target.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/target.html) | A link, a form, or `window.open()` that targets a waiting iframe by name loads there and ends the wait, and the element's own resource never loads. |
| [waiting.html](https://github.com/arronei/HTML-Additions/blob/main/iframe-poster/tests/waiting.html) | A parsed, inserted, or `srcdoc` iframe with `loading="interaction"` runs no document, fires no `load` event, keeps `about:blank`, and has no resource timing entry, even when its `src` changes. |

The tests check what a page can observe: that no document runs in the frame. That no request reaches the server
needs a server-side check, which this repository's static test server can't make.
<!-- TODO: arronei: in WPT, add a test that loads a stash.py URL and checks the server never saw it. -->
