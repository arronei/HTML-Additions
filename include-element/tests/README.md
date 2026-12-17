# Include element: tests

Conformance tests for the [Include Element spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it.

`resources/` has helpers and the fragments that the tests include.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/idl.html) | `HTMLIncludeElement`, and that `src` reflects as a URL, `loading` is limited to `eager` and `lazy`, `blocking` is a token list that supports `render`, and `unsafe` is a boolean. The parser keeps an include's children inside it. |
| [loading.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/loading.html) | The fragment replaces the fallback and `load` fires; `error` fires for a 404, a response that isn't HTML, a bad URL, and a cross-origin response without CORS, and the fallback stays. Loading when connected, not again when moved, again when `src` changes, and not after `src` is removed or the include is disconnected. `loading="lazy"`. |
| [fragments.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/fragments.html) | `#id` includes that element and its subtree, percent-decoded; a missing ID fails; no fragment includes everything, with leading styles kept; relative URLs resolve against the page. |
| [sanitizing.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/sanitizing.html) | Scripts, frames, event handlers, and `javascript:` URLs are removed and styles kept by default; `unsafe` keeps everything and runs scripts; nested includes in sanitized content lose `unsafe`. |
| [csp.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/csp.html) | Under a `'strict-dynamic'` policy, an unsafe include's scripts are judged as if written in the page: scripts without the nonce don't run and a script with it does, while a script that trusted script creates still runs. |
| [nesting.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/nesting.html) | Includes inside fragments load; a fragment that includes itself stops at the second level; 15 include ancestors load and 16 fail. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/rendering.html) | `include` is `display: contents`, so the fragment's elements take part in the parent's layout. |

Not covered: `blocking="render"` holding the first paint, and includes delaying the document's `load` event. Both need
a page loaded in a frame, and the polyfill can't do either.
