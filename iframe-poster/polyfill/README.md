# Click-to-load iframes polyfill

A working JavaScript implementation of [Click-to-Load Iframes](../spec/index.bs). It exists to show that the
spec's behavior can be built and is useful. It isn't meant as a production library: it can't keep the request from
being sent, which is half the point of the feature. See below.

| File | What it is |
| --- | --- |
| [iframe-poster.js](iframe-poster.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `poster` on iframes natively. |
| [demo.html](demo.html) | The polyfill demo: the spec's examples, running live on the polyfill. To check a browser's own implementation, use the [native demo (no polyfill)](../demo/). Its frames load [embed.html](embed.html), a stand-in for a third-party player that says whether it got user activation. |
| [test.html](test.html) | Self-checking tests for the normative behavior. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

Load it in the `<head>`, before any iframe, so it sees each iframe as the parser inserts it:

```html
<script src="iframe-poster.js"></script>

<iframe src="https://video.example/embed/123" title="Launch day keynote"
        poster="thumb.jpg" loading="interaction"></iframe>
```

The script watches the document for changes, so iframes added later work without any setup.

## Run the tests

Open `test.html` from a web server (not a `file:` URL, so the frames are same-origin), or run it headless with any
script that serves the repository and waits for the page's title to become `PASS` or `FAIL`.

All 13 tests pass in Chrome. Without the script tag, 12 fail.

The conformance tests in [../tests/](../tests/) also run against the polyfill:
`node tools/run-tests.mjs --polyfill iframe-poster`. It passes about 150 of 213. 48 failures are expected and listed in
[expected-failures.json](expected-failures.json), and 25 more subtests pass in some runs and fail in others
([varying-results.json](varying-results.json); the runner accepts either result). Each one is labelled in
[REQUIREMENTS.md](../tests/REQUIREMENTS.md#the-tests-against-the-polyfill), by subtest, and in the list below, by
cause:

- **Limit of script** (no script could do it): 38 expected failures and all 25 varying results. See 1, 2, 4, 5, 6, 8,
  9, 10, 12, and 14.
- **Polyfill gap** (a script could, this one doesn't): 9. See 8, 11, 13, 15, and 16.
- **Polyfill bug** (the polyfill does the wrong thing): 1. See 17.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 The `interaction` keyword | `isInteraction` |
| 2.3 Waiting for interaction | `waiting`, `interacted`, `activatedOrigin`, `resourceOrigin`, `willWaitForInteraction`, `forget` |
| 2.4 Changes to processing the iframe attributes | `processTheIframeAttributes`, the `MutationObserver` |
| 2.5 Activation | `loadAnIframeWaitingForInteraction`, `fireAClickEvent`, `onKey`, the `click` listener on `window` |
| 2.6 Navigating a waiting frame | `watchForNavigation` |
| 2.8 Changing the `loading` attribute | the `loading` branch of the `MutationObserver` |
| 2.9 The `embed` and `object` elements | `isPlugin`, `held`, `processThePluginAttributes`, the capturing `click` listener on `document` |
| 2.10 The IDL attributes | the `poster` and `loading` properties |
| 3.1 The facade | `renderTheFacade` |
| 6 Accessibility considerations | `exposeAsButton`, `accessibleName` |

## Where the polyfill differs from the spec

1. **The request is sent.** *Limit of script.* The browser starts loading an iframe the moment it is inserted, before any script can
   see it. The polyfill cancels the load with `contentWindow.stop()` a microtask later, so the embedded page, its
   scripts, and its subresources never load, but the server still receives the first request, with its cookies.
   The performance benefit is kept; the privacy benefit is not.
2. **The facade is drawn inside the frame.** The polyfill writes the poster, caption, and button into the frame's
   blank `about:blank` document. It copies `font`, `color`, `object-fit`, and `object-position` from the iframe
   when it draws, so later style changes show only after the next attribute change. It treats `object-fit: fill`
   as `cover`, because it can't tell the author's `fill` from the initial value.
3. **Attributes.** To make the iframe a focusable button, the polyfill sets `role="button"`, `tabindex="0"`, and
   `aria-label` on it, unless the author set them, and removes the ones it set when the frame loads. Script can
   see them with `getAttribute`.
4. **CSS.** *Limit of script.* `:waiting-for-interaction`, `::poster-button`, and the user agent style sheet's rule (`object-fit: cover`
   and `cursor: pointer`) aren't polyfilled. A rule that uses either selector is dropped by browsers without support, so style the
   facade with `iframe[loading=interaction]`; the play button can't be restyled.
5. **Activation.** *Limit of script.* The polyfill doesn't pass activation itself, and it can't limit it to the
   features that `allow` names. In Chrome, a pointer click on the facade lands in the frame's own document, and
   Chrome often keeps that frame's activation when the new document loads. When it does, the new document has the
   whole activation, whatever `allow` says, so it can also open a popup, and `userActivation` reports it. When it
   doesn't, the document has none. A document on another origin never gets any. A key press that reaches the parent
   document instead of the frame passes no activation. Which of these happens depends on timing, so the 21 subtests
   that depend on it (in activation.html, activation-features.html, and target-activation.html) pass in some runs
   and fail in others. They are listed in [varying-results.json](varying-results.json), and the test runner accepts
   either result. Two fail every time: "a frame on another origin gets the activation for a named feature" and
   "userActivation.isActive and hasBeenActive are false in a document that has a poster activation".
6. **The click event.** *Limit of script.* The `click` event at the iframe is fired by the polyfill, for the real
   click or key press inside the facade, so its `isTrusted` is false. It is checked for cancellation in a bubbling
   listener on `window`, so a listener added later on `window` can still cancel it after the frame has started
   loading.
7. **Shadow roots.** The polyfill doesn't watch inside shadow roots.
8. **Navigation by name.** The polyfill learns that a link, a form, or `window.open()` navigated a waiting iframe
   from the frame's `load` event, so the iframe stays a button until the new page has loaded. It passes no
   activation for such a navigation, and no script could (*limit of script*). It can't read the address of a document
   on another origin, so after a link to another origin it doesn't know the activated origin, and a later `src` of
   the link's origin waits where the spec loads it at once (*polyfill gap*: for a link it could read `href` at the
   click). It doesn't notice a navigation of a waiting `object` by name (*polyfill gap*).
9. **`embed` and `object`.** *Limit of script.* Script can't draw into either, and can't stop their load, so the polyfill swaps the
   element's `src` or `data` for an SVG image of the facade and keeps the author's value aside until activation.
   The first request has already been sent by then, as in 1. While the element waits, `getAttribute` returns the
   facade's `data:` URL; the `src` and `data` properties return the author's URL. The facade shows the poster, the
   title, and the button, copied when it is drawn. Clicks on it don't reach the page, so the element ignores the
   pointer and the polyfill takes clicks by their position, and the pointer shows no hand over it.
10. **Waiting again.** *Limit of script.* When a loaded iframe is pointed at another origin, the browser has already
    started that load. The polyfill replaces it with a blank document and draws the facade there, so the other server
    still receives the first request, as in 1. When the frame's current document is on another origin the polyfill
    can't call `stop()` in it, and now and then the new document starts to run before the blank one replaces it. Four
    subtests that depend on this race are in [varying-results.json](varying-results.json).
11. **Frames that script inserts.** *Polyfill gap.* The polyfill sees an inserted iframe through a
    `MutationObserver`, after its request has started. For frames that script inserts, and for `src` changes, a
    script could hold the address back by wrapping the DOM's insertion methods and the `src` setter. The polyfill
    doesn't. For an iframe in the page's markup no script can (1).
12. **Focus.** *Limit of script.* The facade is inside the frame (2), and a focused iframe gives focus to its
    document. `document.activeElement` is the iframe, as the spec says, but the frame's `about:blank` document has
    focus, where the spec says the frame "has nothing to focus".
13. **Sandboxed iframes.** *Polyfill gap.* A sandboxed frame's document is on another origin from the start, so the
    polyfill can't stop its load or draw a facade in it: a sandboxed `loading="interaction"` iframe loads at once.
14. **Documents without script.** *Limit of script.* The spec makes iframes wait where scripting is disabled. The
    polyfill doesn't run there.
15. **Where the poster is requested.** *Polyfill gap.* The poster is an `<img loading="lazy">` in the frame's blank
    document, or an image inside the SVG facade of an `embed` or `object`. It is requested from the network and
    shows, but not by the page's own document, so the page's resource timing and service worker don't see it, and
    the four poster subtests in requests.https.html can't tell when it was requested.
16. **`poster` and lone surrogates.** *Polyfill gap.* The `poster` setter doesn't convert its value to a `USVString`.
17. **A poster that fails to load.** *Polyfill bug.* The facade shows the browser's broken-image icon. The spec draws
    the poster only if the image is available.

## Notes for browser engines

- **Reuse lazy loading.** The spec patches the same places in "process the iframe attributes" that lazy loading
  does, and keeps the same resumption steps. A waiting iframe is a lazy iframe whose trigger is activation instead
  of an intersection.
- **No speculative work.** Don't preconnect, resolve DNS, or preload for a waiting iframe, including from the
  preload scanner.
- **The facade is the element's own rendering**, like a `<video>` poster: the content navigable keeps its
  `about:blank` document and isn't painted. The iframe element takes focus and hit tests itself.
- **Activation.** Store the parent's last activation timestamp on the element when a trusted click activates it,
  with the features its `allow` attribute names, and give both to the first `Window` created in the frame. Keep
  them apart from the window's ordinary activation state: only the checks made for those features consult them,
  and `userActivation.isActive` doesn't. Because the timestamp is the click's, the usual transient activation
  duration still limits it.
- **Waiting again.** Store the origin the frame loaded from at activation, or the origin of a navigation by name
  that ended the wait. Compare it in "process the iframe attributes" before starting a load, so nothing is fetched
  from another origin.
- **`embed` and `object`.** Hold back the embed element setup steps and the object's "determine what it
  represents" steps the same way, and paint the same facade in the element's own box.
- **Accessibility.** Map the waiting iframe to a button, named by `title` or by the host, and map it back to a
  frame when it loads.
