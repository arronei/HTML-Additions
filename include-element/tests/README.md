# Include element: tests

Conformance tests for the [Include Element spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and
  what is still manual or untestable.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature.
  They are deliberate no-regression guards. Every other subtest fails without the feature, so a pass means the
  browser does what the spec says. If another subtest passes in a browser without the feature, that subtest is broken:
  `node tools/run-tests.mjs --baseline include-element`, in a stock Chrome, fails and names it ("passes without the
  feature").
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature, each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the feature mustn't change), and a check by eye where it can't. It never loads the polyfill. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how. Select a
test to read it. Each new assertion message says what the spec expects and which section says so.

[resources/](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/resources/) has the fragments that the tests include, and
[fixture.js](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/resources/fixture.js). Its `control_include_loads()` is the precondition of every subtest that goes on to
say something did not load: a second include, added at the same time, has loaded. So a browser without the feature
fails there instead of passing by accident. Its `expected_sanitized()` gives what `setHTML()` makes of some markup
with the include sanitizer configuration, built from the browser's own safe default.

The files named `.https` use a service worker ([resources/sw/](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/resources/sw/)), which needs a secure context. The
worker stands in for the server: it logs every request with its mode, credentials mode, cache mode and destination, answers with
the status, type and body a test asks for, and holds a response back until the test releases it. The subtests about
the window's `load` event and the first rendering load a host page in a frame; the page records its first animation
frame, `DOMContentLoaded`, the window's `load`, and each include's event, in order.

| Test | What it checks |
| --- | --- |
| [parsing.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/parsing.html) | The parser treats `<include>` as an ordinary element, which the spec keeps: in `head` it ends the head, in a table it is moved out in front, and no tag is implied. Three of the four subtests are guards. The fourth: the element the parser makes is an `HTMLIncludeElement`. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/idl.html) | `HTMLIncludeElement`: the interface and where it is exposed, every way of creating the element, customized built-in elements and their reactions, `src` as a URL (base URL, `USVString`), `loading` limited to `eager` and `lazy`, `blocking` as a `DOMTokenList` that supports `render`, `unsafe` as a boolean, and the spec's IDL example. |
| [loading.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/loading.html) | The fragment replaces the fallback and `load` fires; `error` fires for a 404, a response that isn't HTML, a bad URL, and a cross-origin response without CORS, from a task, and the fallback stays. The events are plain and trusted. Loading when connected, not again when moved, again after a failure, when `src` is set, changed, set to the same value, or removed, and not while disconnected. |
| [in-flight.https.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/in-flight.https.html) | With responses held back by a service worker: the fallback shows until the response arrives, a new `src` aborts the fetch in progress, the previous fragment stays meanwhile and after a failure, `unsafe` is read when the content is inserted, and removing `src` or disconnecting cancels the fetch. |
| [request.https.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/request.https.html) | What the service worker sees: a CORS GET with same-origin credentials and an empty destination; no credentials and no HTTP cache for an include inside a fragment from another origin; no request for a moved, repeated, disconnected or waiting lazy include; nothing fetched for what the sanitizer removes. Statuses, `Content-Type` headers, a response that breaks off, a 204 response, the response's URL deciding "another origin", and `src` parsed with the document's encoding. |
| [response.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/response.html) | Only `text/html` is included, whatever its case or parameters; fragments are decoded as UTF-8 whatever the `charset` or `<meta>` says, a UTF-8 byte order mark is removed, invalid bytes become U+FFFD; empty and text-only fragments; `blob:` URLs. |
| [fragments.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/fragments.html) | `#id` includes that element and its subtree, percent-decoded; a missing ID fails; no fragment includes everything, with leading styles kept; relative URLs resolve against the page. |
| [inserting.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/inserting.html) | The fragment is parsed with the include as its context, with no declarative shadow roots; `#id` picks the first element in tree order, before sanitizing, and not from template contents; an unsafe fragment's scripts run when it is inserted; the fragment replaces every child. |
| [sanitizing.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/sanitizing.html) | Scripts, frames, event handlers, and `javascript:` URLs are removed and styles kept by default; `unsafe` keeps everything and runs scripts. Nine samples are compared with what `setHTML()` gives with the include sanitizer configuration, built from the browser's own safe default; one more subtest has what the safe default removes written out from the HTML Standard. `include`, `style` and `link` keep their listed attributes; `id`, `class` and `style` are kept on HTML elements only. |
| [scoped-styles.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/scoped-styles.html) | Style sheets in a sanitized fragment from another origin apply only inside the include: `style` and `link` elements, `:scope`, the nearest include as the root, moved and cloned style elements, and no scoping for the page's own origin or with `unsafe`. |
| [nesting.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/nesting.html) | Includes inside fragments load; a fragment that includes itself, and a loop through two fragments, stop at the repeated URL; URLs are compared after parsing, with their fragments; siblings don't count; eight levels load. The spec gives no number for the depth limit. |
| [lazy.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/lazy.html) | `loading="lazy"`: waits far from the viewport and loads when scrolled into view, for a fallback of elements, of text only, and of a deeper descendant; loads at once when the fallback has no box; keyword matching; changing `src` or disconnecting while waiting. |
| [load-event.https.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/load-event.https.html) | `DOMContentLoaded` doesn't wait for an include. The window's `load` event waits while an include fetches, until it loads or fails, for nested includes too, and not for a waiting lazy include, a removed include, or one that lost its `src`. |
| [render-blocking.https.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/render-blocking.https.html) | A parser-created include with `blocking="render"` holds the page's first rendering until its fragment is inserted, or it fails, is removed, or loses its `src`. Without the token, inserted by script, or reached by the parser after the first rendering, it doesn't. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/rendering.html) | `include` is `display: contents`, from the user agent style sheet, so the fragment's elements take part in the parent's layout; authors can give it a box. |
| [interactions.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/interactions.html) | The page's base URL, `setHTML()` removing and allowing includes, duplicate IDs, focus in replaced fallback, custom elements, shadow trees, templates, and includes made by `insertAdjacentHTML()` and `createContextualFragment()`. |
| [csp.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/csp.html) | Under a `'strict-dynamic'` policy, an unsafe include's scripts are judged as if written in the page: scripts without the nonce don't run and a script with it does, while a script that trusted script creates still runs (a control, and a guard). A clone of such a script is judged as script-created; the original isn't. |
| [csp-allowlist.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/csp-allowlist.html) | Under a policy that lists sources, an unsafe include's scripts run only if the policy allows them. |
| [csp-connect-src.tentative.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/csp-connect-src.tentative.html) | `connect-src` governs an include's request. Tentative: the directive is an open issue in the spec. |
| [fragment-navigation.tentative.https.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/fragment-navigation.tentative.https.html) | A page whose URL names an ID inside an include scrolls there when the include loads. Tentative: the spec says so without a step for it. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/accessibility.html) | With testdriver: the include has no role, included content has its roles and names, and list items around and inside an include belong to the list. |

## Manual test

| Test | What it checks |
| --- | --- |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/include-element/tests/manual/assistive-technology-manual.html) | With a screen reader: included list items are read as items of the list around the include, an included landmark is found, the fallback is read when the fragment fails, a fragment that arrives is not announced on its own, and inside an `aria-live` region it is. Script checks each step's include first, and the Pass and Fail buttons stay disabled in a browser without the feature. |

## With the polyfill

`node tools/run-tests.mjs --polyfill include-element` runs these tests against the polyfill: 153 of 195 pass. The 42
subtests in [expected-failures.json](../polyfill/expected-failures.json) are expected to fail. Each is labelled in
[REQUIREMENTS.md](REQUIREMENTS.md#polyfill-expected-failures) and the
[polyfill README](../polyfill/#where-the-polyfill-differs-from-the-spec):

- **Limit of script** (impossible in JavaScript), 25: holding back the first rendering (all 8 subtests of
  render-blocking.https.html), delaying the window's `load` event (5 in load-event.https.html), Content Security
  Policy treating an unsafe include's scripts as parser-inserted (2 in csp.html), the element being an
  `HTMLIncludeElement` as soon as it exists, `blocking` as a real `DOMTokenList`, and customized built-in elements
  (3 in idl.html, 1 in parsing.html), trusted events, the rule being in the user agent style sheet, and scoping a
  style sheet without rewriting it:
  the text and attributes change, linked sheets from another origin are removed, and the scope doesn't follow a
  moved or cloned style element (4 in scoped-styles.html).
- **Polyfill gap** (possible, not done), 15: sanitizing with the include sanitizer configuration instead of its own
  list (7 in sanitizing.html), parsing a sanitized fragment with the include as the context, `USVString`, parsing
  `src` with the document's encoding, failing a 204 response, a lazy fallback of text only, includes in shadow
  trees, the nearest include as the scoping root, and scrolling to the URL's fragment when it arrives (tentative).
- **Polyfill bug** (wrong), 2: `src` resolves against the page's base URL instead of the element's own document's,
  and a lazy include whose fallback has no box never loads.
