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
| 3.3 The automatic current state | `updateTheCurrentLinks`, `queueACurrentLinksUpdate`, `handleMutations`, the `MutationObserver`, and the URL change listeners |
| 3.4 Exposing the state to assistive technologies | the `aria-current` attribute that `updateTheCurrentLinks` writes |
| 3.5 The `:current-page` and `:current-section` pseudo-classes | the `matches()` stand-in |

## Where the polyfill differs from the spec

1. **It writes the attribute.** The spec exposes the current state inside the browser and writes nothing. Script
   can't set accessibility state on an ordinary link, so the polyfill writes a real `aria-current` attribute on each
   current link and removes it when the link stops being current. This is the "Writing `aria-current` into the
   markup" design from the spec's alternate proposals. Mutation observers see the changes, `ariaCurrent` returns the written value, a
   clone copies the attribute, and a link the page then changes is treated as the author's.
2. **No pseudo-classes.** `:current-page` and `:current-section` can't be added from script. In style sheets, use
   `a[aria-current=page]` and `a[aria-current=true]`. `link.matches(':current-page')` and
   `link.matches(':current-section')` are patched so scripts and the conformance tests can read the state, but
   `querySelector(':current-page')` doesn't see it. Script can't add a pseudo-class to the browser's selector parser,
   which drops a style sheet rule that uses one; a polyfill could approximate them by rewriting the text of same-origin
   style sheets into attribute selectors, and patching `CSS.supports()` to match, which this one doesn't.
3. **Timing.** In the spec the state is live. The polyfill writes the attribute in its mutation observer's callback
   for DOM changes, and in a microtask it queues for URL changes. The patched `matches()` brings the links up to
   date first, so its answer is never behind.
4. **URL changes in browsers without the Navigation API.** The polyfill wraps `History.prototype.pushState()` and
   `replaceState()`, and listens for `popstate` and `hashchange`. Code that saved a reference to the original methods
   before the polyfill loaded isn't seen.
5. **Performance.** Every update rescans all the links in all containers. See the `TODO: arronei:` comment.
6. **No brand check on `autoCurrent`.** The getter and setter work on any object, where Web IDL throws a `TypeError`
   for one that isn't an `HTMLElement`.
7. **Only links in this document.** The polyfill scans `document` for links. A link in another document made by
   script (such as `document.implementation.createHTMLDocument()`) never matches, though that document's tree is a
   document tree, so the spec makes the link a candidate link compared with that document's URL. Links in a container
   that isn't in a document, or in a shadow tree, aren't in a document tree, so the spec doesn't mark them either.
8. **Only the document that loads it.** An iframe's document runs the polyfill only if it loads the script itself.
9. **Selectors in other forms.** The patched `matches()` answers only for exactly `:current-page` or
   `:current-section`. Inside `:is()`, `:not()`, or `:has()`, or in `querySelector()`, `querySelectorAll()`, and
   `closest()`, the pseudo-classes are unknown.

### Expected failures in the conformance tests

`node tools/run-tests.mjs --polyfill autocurrent-attribute` runs [the conformance tests](../tests/) against the
polyfill. The subtests in [expected-failures.json](expected-failures.json) fail for these reasons:

- **Limit of script** (script can't do it at all):
  - author.html "the user agent writes no aria-current attribute" and "the user agent writes, changes, and removes no
    attribute as links become current and stop being current": script can't give an ordinary link a current state for
    accessibility APIs without writing `aria-current`, so it can't meet #exposing-the-state and write nothing at once
    (difference 1).
- **Polyfill gaps** (script could, the polyfill doesn't):
  - author.html "the pseudo-classes parse", "the pseudo-classes work in style sheets and in querySelectorAll", "style
    sheet rules with the pseudo-classes follow every change at once, both ways", and examples.html "the pseudo-class
    example: its rules style the current page, the section, and a link marked by hand": the style sheets in these
    subtests are same-origin, so rewriting their text and patching `CSS.supports()` and `querySelectorAll()` could pass
    them (difference 2).
  - author.html "ariaCurrent returns null for a link that is current automatically": the polyfill could patch the
    `ariaCurrent` and `getAttribute()` getters to hide the attribute it writes (difference 1).
  - idl.html "autoCurrent is a Web IDL attribute of HTMLElement only: enumerable, configurable, and only for HTML
    elements" (difference 6).
  - candidate-links-in-a-document-tree.html "a link in another document is compared with that document's URL, and an
    opaque path is compared whole" (difference 7).
  - matching.html "links in an iframe are compared with the iframe document's URL, not the parent's" and "a link in a
    document whose URL has an opaque path is the current page only when it is that URL, and is never a section": both
    put links in an iframe that doesn't load the polyfill (difference 8).
  - author.html "the pseudo-classes work inside :is(), :not(), and :has()" and examples.html "the sidebar example:
    details:has(a:current-page) finds the details with the current page, and follows the URL" (difference 9).
- **Polyfill bugs**: none.

## Notes for browser engines

- **URL changes.** Invalidate style and the accessibility state of candidate links from the URL and history update
  steps, fragment navigation, and same-document traversal, the places that already update `document.URL`, as is
  done for `:target`.
- **Cost.** Keep a count of elements with `autocurrent` per document, and skip the work when it is zero.
- **Accessibility.** Compute the current state where `aria-current` is read for the accessibility tree: use the
  attribute when it is there, and the automatic current state otherwise. Nothing downstream changes.
