# `include` element polyfill

A working JavaScript implementation of [the Include Element](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [include-element.js](include-element.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser has `HTMLIncludeElement`. |
| [demo.html](demo.html) | The spec's examples, running live against the fragments in [partials/](partials/). Serve the folder over HTTP to try it. |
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
   handlers, `srcdoc`, `javascript:` URLs, `unsafe` on nested includes), and keeps everything else.
2. **Parsing context.** Sanitized fragments are parsed in a `<template>`, so that nothing in them loads first; the spec
   uses the include element as the context. The difference shows only for markup that depends on its context, such
   as table rows.
3. **Render-blocking.** The polyfill hides the page with CSS (`visibility: hidden`) while a render-blocking include
   loads, for at most 5 seconds, and only while the document is still loading. Browsers hold the first paint instead.
4. **The load event.** Includes don't delay the window's `load` event; script can't.
5. **Lazy loading.** The polyfill watches the fallback's elements. Fallback that is only text can't be watched, so
   such an include loads at once, as one with no fallback does.
6. **Timing.** Parsed includes are found from a `MutationObserver` callback, a microtask after the parser inserts
   them. `createElement('include')` returns an `HTMLIncludeElement` at once; an include made with `innerHTML` gets its
   interface when it's connected.
7. **Shadow roots.** Only the document is observed. Includes inside shadow roots aren't picked up.
8. **`blocking`.** It returns an object with `DOMTokenList`'s methods, but not a real `DOMTokenList`, which script
   can't construct.
9. **Encoding and request.** `response.text()` decodes as UTF-8, as the spec does. `fetch()` can't set the request's
   destination, so it's left empty, as in the spec.
10. **Content Security Policy.** The spec has CSP treat an unsafe include's scripts as parser-inserted, so
    `'strict-dynamic'` doesn't trust them. Scripts that the polyfill inserts count as inserted by script, so a
    `'strict-dynamic'` policy trusts them. Don't rely on the polyfill to keep injected unsafe includes from running
    script under such a policy.
11. **Styles from another origin.** The polyfill rewrites each `<style>` in a sanitized cross-origin fragment into an
   `@scope ([data-include-scope="n"]) { … }` rule and sets `data-include-scope` on the include. A style sheet
   `<link>` can't be scoped from script, so it is removed.
12. **Depth.** The spec leaves the depth limit to the browser. The polyfill's is 16. It never streams.

## Notes for browser engines

- **Loading.** The include owns its request, like an `<img>`. Abort it when the element disconnects or `src`
  changes. Don't load again when a loaded include moves.
- **Inserting.** Parse into an inert document, pick the `#id` element, sanitize, then replace the children in one
  operation, so there's one mutation and one layout. Set the include URL before inserting, so nested includes can
  detect a repeated URL as they connect.
- **Render-blocking.** Only parser-created includes, before the first paint, add themselves to the render-blocking
  element set. Use the same timeout as other render-blocking elements.
