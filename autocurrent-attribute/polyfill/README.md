# `autocurrent` attribute polyfill

A working JavaScript implementation of [The Autocurrent Attribute](../spec/index.bs). It exists to show that the
spec's behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [autocurrent-attribute.js](autocurrent-attribute.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `autocurrent` natively. |
| [demo.html](demo.html) | A pretend site with a header and a section sidebar. Its links change the URL with `history.pushState()`, and the polyfill marks them. |
| [test.html](test.html) | Self-checking tests for the normative behavior. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="autocurrent-attribute.js"></script>

<nav autocurrent>
  <a href="/">Home</a>
  <a href="/docs/">Docs</a>
</nav>
```

The script watches the document for changes and the page's URL for same-document navigations, so links added later,
and single-page app routing, work without any setup.

## Run the tests

Open `test.html` from a web server, not from a `file:` URL, since the tests change the page's path with
`history.replaceState()`.

All 7 tests pass in Chrome. Without the script tag, 6 fail. The test that a link leaving its container loses its
`aria-current` passes either way, because a browser without support never sets it.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 The content attribute | `autocurrentState`, `isLink`, `container` |
| 2.2 The IDL attribute | `autoCurrent` getter and setter |
| 3.1 Comparing URLs | `trim`, `isTheCurrentPage`, `isASectionOf` |
| 3.2 The current value of a link | `currentValue` |
| 3.3 Updating the current links | `updateTheCurrentLinks`, `queueACurrentLinksUpdate`, `handleMutations`, the `MutationObserver`, and the URL change listeners |

## Where the polyfill differs from the spec

1. **Timing.** The spec queues its update when the change happens. The polyfill updates in its mutation observer's
   callback for DOM changes, and in a microtask it queues for URL changes. Both are microtasks, but they can run in a
   different order relative to the page's own microtasks and mutation observers.
2. **URL changes in browsers without the Navigation API.** The polyfill wraps `History.prototype.pushState()` and
   `replaceState()`, and listens for `popstate` and `hashchange`. Code that saved a reference to the original methods
   before the polyfill loaded isn't seen.
3. **Encoding.** Links are parsed as UTF-8, not in the document's encoding, so a query with non-ASCII characters in a
   page that isn't UTF-8 can compare differently.
4. **Performance.** Every update rescans all the links in all containers. See the `TODO: arronei:` comment.

## Notes for browser engines

- **URL changes.** Queue the update from the URL and history update steps, fragment navigation, and same-document
  traversal, the places that already update `document.URL`.
- **Own changes.** Mark the `aria-current` changes the update makes, so the attribute change steps can tell them from
  the author's. They are still ordinary mutations, and mutation observers see them.
- **Cost.** Keep a count of elements with `autocurrent` per document, and skip the update when it is zero.
- **Accessibility.** The result is a real `aria-current` attribute, so the accessibility tree needs no changes.
