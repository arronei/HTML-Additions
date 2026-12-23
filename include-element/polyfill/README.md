# `include` element polyfill

A working JavaScript implementation of [the Include Element](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [include-element.js](include-element.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser has `HTMLIncludeElement`. |
| [demo.html](demo.html) | The polyfill demo: the spec's examples, running live on the polyfill against the fragments in [partials/](partials/). Serve the folder over HTTP to try it. To check a browser's own implementation, use the [native demo (no polyfill)](../demo/) instead. |
| [test.html](test.html) | Self-checking tests for the normative behavior. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

Load it in the `<head>`, so it sees includes as the parser reaches them and can hold the first paint for
`blocking="render"`:

```html
<head>
  <script src="include-element.js"></script>
</head>
<body>
  <include src="/partials/header.html" blocking="render"><a href="/">Home</a></include>
  …
  <include src="/partials/footer.html" loading="lazy"><p style="height: 8em">Loading…</p></include>
</body>
```

The script watches the document, so includes added later, and includes inside fragments, work without any setup.

## Run the tests

The tests load their fragments from `data:` URLs, so they run straight from disk. Open `test.html` in a browser, or
run it headless:

```sh
chrome --headless=new --virtual-time-budget=20000 --dump-dom include-element/polyfill/test.html | grep -E "PASS|FAIL"
```

All 9 tests pass in Chrome. Without the script tag, all 9 fail.

To try the demo, serve this folder and open `demo.html`:

```sh
python -m http.server
```

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.2 The DOM interface | `HTMLIncludeElement`, `blockingTokens`, `upgrade` |
| 3.1 State | `includeUrls`, `controllers` |
| 3.2 When to load | `connected`, `disconnected`, and the `MutationObserver` |
| 3.3 Updating the include | `updateTheInclude`, `isARepeatedInclude`, `failTheInclude`, `finishTheInclude` |
| 3.4 Lazy loading | `theFallbackIsNearTheViewport` |
| 3.5 Render-blocking | `blockRendering`, `unblockRendering` |
| 4 Inserting the included content | `insertTheIncludedContent`, `sanitize` |
| 5 Rendering | the `include { display: contents; }` style element |

## Where the polyfill differs from the spec

1. **Sanitizing.** The spec uses the Sanitizer's safe default configuration, an allow-list. The polyfill removes a
   list of unsafe elements (`script`, frames, plugins, `base`, `meta`, `noscript`, SVG `use`) and attributes (event
   handlers, `srcdoc`, `javascript:` URLs, `unsafe` on nested includes), and keeps everything else. So it keeps what
   the safe default removes: comments, `img`, `form`, `button`, `details`, `template`, custom elements, `data-*` and
   `aria-*` attributes, and `id`, `class` and `style` on SVG and MathML elements. (Polyfill gap.)
2. **Parsing context.** Sanitized fragments are parsed in a `<template>`, so that nothing in them loads first; the spec
   uses the include element as the context. The difference shows only for markup that depends on its context, such
   as table rows. (Polyfill gap.)
3. **Render-blocking.** The polyfill hides the page with CSS (`visibility: hidden`) while a render-blocking include
   loads, for at most 5 seconds, and only while the document is still loading. Browsers hold the first paint instead.
   (Limit of script.)
4. **The load event.** Includes don't delay the window's `load` event; script can't. (Limit of script.)
5. **Lazy loading.** The polyfill watches the fallback's elements. Fallback that is only text can't be watched, so
   such an include loads at once, as one with no fallback does. (Polyfill gap.) A fallback whose elements generate
   no box, such as `display: none`, is watched too and never comes near the viewport, so that include never loads; the
   spec loads it at once. (Polyfill bug.)
6. **Timing.** Parsed includes are found from a `MutationObserver` callback, a microtask after the parser inserts
   them. `createElement('include')` returns an `HTMLIncludeElement` at once; an include made with `innerHTML` gets its
   interface when it's connected. Until then it is an `HTMLUnknownElement`, and setting `src` on it sets an ordinary
   property: use `setAttribute()`. The same goes for `createElementNS()` and `DOMParser`. A customized built-in
   element can't extend the polyfill's `HTMLIncludeElement`. (Limit of script.)
7. **Shadow roots.** Only the document is observed. Includes inside shadow roots aren't picked up. (Polyfill gap.)
8. **`blocking`.** It returns an object with `DOMTokenList`'s methods, but not a real `DOMTokenList`, which script
   can't construct. (Limit of script.)
9. **Encoding and request.** `response.text()` decodes as UTF-8, as the spec does. `fetch()` can't set the request's
   destination, so it's left empty, as in the spec. A response with no body, such as a 204, is read as an empty
   fragment and included; the spec fails it. (Polyfill gap.)
10. **Content Security Policy.** The spec has CSP treat an unsafe include's scripts as parser-inserted, so
    `'strict-dynamic'` doesn't trust them. Scripts that the polyfill inserts count as inserted by script, so a
    `'strict-dynamic'` policy trusts them. Don't rely on the polyfill to keep injected unsafe includes from running
    script under such a policy. (Limit of script.)
11. **Styles from another origin.** The polyfill rewrites each `<style>` in a sanitized cross-origin fragment into an
   `@scope ([data-include-scope="n"]) { … }` rule and sets `data-include-scope` on the include. A style sheet
   `<link>` can't be scoped from script, so it is removed. The style element's text and the include's attributes
   change, where the spec changes neither, and the scope is fixed when the fragment is inserted: it doesn't follow a
   style element that is moved or cloned. (Limits of script.) The scoping root is the include that fetched the
   fragment, where the spec says the style element's nearest include ancestor. (Polyfill gap.)
12. **Depth.** The spec leaves the depth limit to the browser. The polyfill's is 16. It never streams.
13. **`src`.** The getter resolves against the page's `document.baseURI`, not the base URL of the element's own
    document. (Polyfill bug.) The setter doesn't convert its value to a `USVString`, and `src` is parsed with
    `new URL()`, which is always UTF-8, where the spec uses the document's encoding for the query. (Polyfill gaps.)
14. **Events.** `load` and `error` are dispatched by script, so their `isTrusted` is false. (Limit of script.)
15. **The `display: contents` rule.** It is in an author style sheet, not the user agent's. An author rule with less
    specificity, such as `:where(include)`, loses to it, and `revert` goes past it. (Limit of script.)
16. **Fragment navigation.** The page doesn't scroll to the element its URL's fragment names when that element arrives
    in an include. (Polyfill gap.)

### In the conformance tests

`node tools/run-tests.mjs --polyfill include-element` runs the [conformance tests](../tests/) against the polyfill:
153 of 195 subtests pass, and the 42 in [expected-failures.json](expected-failures.json) fail for the differences
above. By label: 25 limits of script (differences 3, 4, 6, 8, 10, 11, 14 and 15), 15 polyfill gaps (1, 2, 5, 7,
9, 11, 13 and 16) and 2 polyfill bugs (5 and 13). [REQUIREMENTS.md](../tests/REQUIREMENTS.md#polyfill-expected-failures)
names each subtest. The file changes only through `--update-expectations`, after each new failure has been read.

## Notes for browser engines

- **Loading.** The include owns its request, like an `<img>`. Abort it when the element disconnects or `src`
  changes. Don't load again when a loaded include moves.
- **Inserting.** Parse into an inert document, pick the `#id` element, sanitize, then replace the children in one
  operation, so there's one mutation and one layout. Set the include URL before inserting, so nested includes can
  detect a repeated URL as they connect.
- **Render-blocking.** Only parser-created includes, before the first paint, add themselves to the render-blocking
  element set. Use the same timeout as other render-blocking elements.
