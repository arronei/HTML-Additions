# `scrollsync` attribute polyfill

A working JavaScript implementation of [The Scrollsync Attribute](../spec/index.bs). It exists to show that the
spec's behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [scrollsync-attribute.js](scrollsync-attribute.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `scrollsync` natively. |
| [demo.html](demo.html) | The spec's examples, running live: a side-by-side diff, an editor and preview, and a table header that follows its body. Also the copies the spec's images are taken from. |
| [test.html](test.html) | Self-checking tests for the normative behavior. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="scrollsync-attribute.js"></script>

<div scrollsync="diff">
  <pre name="diff">…</pre>
  <pre name="diff">…</pre>
</div>
```

The script listens for `scroll` events on `document` and watches for changes, so wrappers and panes added later
work without any setup.

## Run the tests

Open `test.html` in a browser. The tests wait for animation frames, which Chrome's `--headless --dump-dom` mode
doesn't run, so run them in a visible browser, or run the conformance tests with `node tools/run-tests.mjs --polyfill
scrollsync-attribute` from the repository root. All 9 tests pass in Chrome. The conformance tests in [../tests/](../tests/)
run with the polyfill too; the subtests in [expected-failures.json](expected-failures.json) fail, for the reasons in
[Expected failures in the conformance tests](#expected-failures-in-the-conformance-tests).

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 The `scrollsync` attribute | `isWrapper` |
| 2.2 Panes: the `name` attribute | `scrollSyncWrapperOf`, `scrollSyncGroup`, `syncedBox` |
| 2.3 and 2.4 The `scrollsyncmode` and `scrollsyncaxis` attributes | `modeState`, `axisState`, `syncs`, read from the wrapper |
| 2.5 Panes in other documents | `framedDocument`, `watchFrames` |
| 2.6 The IDL attributes | the `scrollSync`, `scrollSyncMode`, and `scrollSyncAxis` getters and setters |
| 3.1 Scroll offsets | `axes`, `scrollOffsets` |
| 3.2 Synchronizing a scroll sync group | `moveAPane`, `synchronizeTheScrollSyncGroup`, `lastScrolledPane` |
| 3.3 When to synchronize | the capturing `scroll` listeners |
| 3.4 Joining a group | `lineUpPanesThatJoined`, `settledIn`, the `MutationObserver` |

## Where the polyfill differs from the spec

1. **Timing.** The spec moves the group while the source is scrolled. The polyfill moves it when the `scroll` event
   fires, at the next frame. In browsers that scroll on a separate thread, the other panes are drawn a frame behind,
   and right after `a.scrollTop = 100`, the rest of the group hasn't moved yet. This is the main reason for the
   attribute. Each step of a smooth scroll reaches the other panes a frame later too, the panes that follow fire their
   `scroll` events after the source's, and when two panes of a group are scrolled in the same frame, the polyfill sees
   only where both ended up, so it keeps the first one's position instead of the second's. For scrolls made by script,
   the polyfill could do better: it could wrap the `scrollTop` and `scrollLeft` setters and `scrollTo()` and
   `scrollBy()`, and move the group before they return. It doesn't.
2. **Snapping.** A pane that follows, or a pane that joins and is lined up, still snaps if it has `scroll-snap-type`.
   The spec says it must not.
3. **Which axes moved.** A `scroll` event doesn't say, so the polyfill compares each pane with the offsets it saw
   last. The first time it sees a pane, it counts an axis as moved if the pane isn't at its start on that axis.
4. **Shadow roots.** `scroll` events inside shadow trees don't reach the document, so groups inside them don't sync.
5. **Joining.** The polyfill learns that a pane joined from DOM changes and from changes to the `name`, `scrollsync`,
   `style`, `class`, and `hidden` attributes, and lines it up in an animation frame callback that it requests then. The
   spec lines it up in the next rendering update before any animation frame callbacks run, so a callback the page
   requested earlier still sees the pane where it was. A pane that becomes a scroll container through a style sheet
   change alone is lined up at the next scroll.
6. **Framed pages.** The polyfill listens for `scroll` in each same-origin framed document once it has loaded, and
   finds new ones when a frame fires `load` or the page changes. A framed page follows a frame behind, as in 1.
7. **IDL checks.** The `scrollSync`, `scrollSyncMode`, and `scrollSyncAxis` getters and setters work on any object,
   where Web IDL throws a `TypeError` for one that isn't an `HTMLElement`, such as an SVG element.
8. **The viewport's writing mode.** The spec takes the viewport's axes from the principal writing mode, which HTML takes
   from the `<body>` element. The polyfill reads the `<html>` element's own writing mode, so with
   `body { writing-mode: vertical-rl }` it takes the viewport's block axis to be vertical. It does the same for a
   framed page's viewport.
9. **When the group and the attributes are read.** The spec reads a pane's wrapper, its group, and the wrapper's axes
   and mode when the pane is scrolled. The polyfill reads them when the `scroll` event fires, at the next frame. So a
   change to `name`, `scrollsync`, `scrollsyncmode`, or `scrollsyncaxis` made after a scroll but before its `scroll`
   event fires applies to that scroll. The conformance tests leave a frame between such steps, so none of them fails
   for this.
10. **A pane that leaves and joins again.** The polyfill remembers which panes it has lined up, and forgets a pane when
    it leaves its group or loses its box only if the pane still has a `name` attribute. A pane whose `name` is removed
    and then given back is still taken as settled, so it isn't lined up when it joins again; the spec lines it up.

### Expected failures in the conformance tests

`node tools/run-tests.mjs --polyfill scrollsync-attribute` runs [the conformance tests](../tests/) against the polyfill.
The 13 subtests in [expected-failures.json](expected-failures.json) fail for these reasons:

- **Limit of script** (script can't do it at all):
  - sync.html "a pane follows each step of a smooth scroll" and "the panes that follow fire their scroll events in
    tree order, before the source's": script learns of a scroll only from its `scroll` event, a frame later, after the
    source's event (difference 1).
  - sync.html "a pane that follows isn't snapped" and joining.html "a pane that joins isn't snapped when it lines up":
    every scroll that script makes on a snap container ends snapped, and turning snapping off and on again snaps the
    pane again (difference 2).
- **Polyfill gaps** (script could, the polyfill doesn't):
  - sync.html "the group has moved by the time the scroll returns" and joining.html "panes that join together and are
    then scrolled end up in step": both scroll panes from script, and the polyfill could move the group before the
    scroll returns by wrapping the `scrollTop` and `scrollLeft` setters and `scrollTo()` and `scrollBy()`, which would
    also see the second of two scrolls in one frame come last. It learns of them only from their `scroll` events, a
    frame later (difference 1).
  - groups.html "a wrapper and panes in one shadow tree form a group" and "a slotted element isn't a pane of a wrapper
    in the shadow tree": the polyfill could listen for `scroll` in each shadow root, by wrapping `attachShadow()`
    (difference 4).
  - joining.html "a pane that joins is lined up in the next rendering update": the polyfill could line the pane up in
    its `MutationObserver` callback, which runs before the next frame, instead of in an animation frame callback that
    it requests after the page's (difference 5).
  - idl.html "the IDL attributes are Web IDL attributes of HTMLElement only: enumerable, configurable, with a brand
    check": the getters and setters could throw for an object that isn't an `HTMLElement` (difference 7).
- **Polyfill bug** (wrong):
  - viewport-writing-mode.html "the viewport's axes are those of the principal writing mode, taken from the body" and
    iframe.html "a framed page's viewport has the axes of that page's principal writing mode" (difference 8).
  - joining.html "a pane that leaves its group and joins again lines up again": the polyfill forgets that a pane was
    lined up only while it still has a `name` attribute, so a pane whose `name` is removed and given back isn't lined
    up again (difference 10). The same mistake is why joining.html "the pane scrolled last isn't lined up when it joins
    again" passes with the polyfill: it isn't lined up because the polyfill still takes it as settled, not because it
    is the pane scrolled last.

## Notes for browser engines

- **Threaded scrolling.** Move every pane in the group on the thread that scrolls, in the same frame, including
  during flings and smooth scrolls. Copying positions on the main thread would bring back the lag this removes.
- **Hook.** Run the synchronization wherever a scroll container's position changes and a `scroll` event is queued.
  A flag on the document stops the panes that follow from starting another round.
- **Groups.** A pane's wrapper is its nearest inclusive ancestor whose `scrollsync` equals the pane's `name`.
  Cache it on the element and clear it when either attribute changes or the tree does, as for a form owner.
- **Joining.** Line a new pane up in the rendering update, before the scroll steps, from the wrapper's last
  scrolled pane.
- **Frames.** A same-origin frame's root scroller is the pane. A frame in another process can't be one.
- **Snapping.** Skip snap selection for the scrolls that synchronization makes. Snapping the source still works,
  and the others follow it.
