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
scrollsync-attribute` from the repository root. All 9 tests pass in Chrome.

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
   attribute.
2. **Snapping.** A pane that follows still snaps if it has `scroll-snap-type`. The spec says it must not.
3. **Which axes moved.** A `scroll` event doesn't say, so the polyfill compares each pane with the offsets it saw
   last. The first time it sees a pane, it counts an axis as moved if the pane isn't at its start on that axis.
4. **Shadow roots.** `scroll` events inside shadow trees don't reach the document, so groups inside them don't sync.
5. **Joining.** The polyfill learns that a pane joined from DOM changes and from changes to the `name`, `scrollsync`,
   `style`, `class`, and `hidden` attributes, and lines it up in the next animation frame. A pane that becomes a
   scroll container through a style sheet change alone is lined up at the next scroll.
6. **Framed pages.** The polyfill listens for `scroll` in each same-origin framed document once it has loaded, and
   finds new ones when a frame fires `load` or the page changes. A framed page follows a frame behind, as in 1.

The conformance tests' two failures with `--polyfill` are items 1 and 2.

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
