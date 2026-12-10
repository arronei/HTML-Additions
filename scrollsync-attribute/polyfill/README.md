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

<pre scrollsync="diff">…</pre>
<pre scrollsync="diff">…</pre>
```

The script listens for `scroll` events on `document`, so panes added later work without any setup.

## Run the tests

Open `test.html` in a browser. The tests wait for animation frames, which Chrome's `--headless --dump-dom` mode
doesn't run, so run them in a visible browser, or run the conformance tests with `node tools/run-tests.mjs --polyfill
scrollsync-attribute` from the repository root. All 7 tests pass in Chrome.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 The `scrollsync` attribute | `scrollSyncGroup`, `syncedBox` |
| 2.2 and 2.3 The `scrollsyncmode` and `scrollsyncaxis` attributes | `modeState`, `axisState`, `syncs` |
| 2.4 Groups with mixed settings | `syncs`, and the `proportional` check in `synchronizeTheScrollSyncGroup` |
| 2.5 The IDL attributes | the `scrollSync`, `scrollSyncMode`, and `scrollSyncAxis` getters and setters |
| 3.1 Scroll offsets | `axes`, `scrollOffsets` |
| 3.2 Synchronizing a scroll sync group | `synchronizeTheScrollSyncGroup` |
| 3.3 When to synchronize | the capturing `scroll` listener |

## Where the polyfill differs from the spec

1. **Timing.** The spec moves the group while the source is scrolled. The polyfill moves it when the `scroll` event
   fires, at the next frame. In browsers that scroll on a separate thread, the other panes are drawn a frame behind,
   and right after `a.scrollTop = 100`, the rest of the group hasn't moved yet. This is the main reason for the
   attribute.
2. **Snapping.** A pane that follows still snaps if it has `scroll-snap-type`. The spec says it must not.
3. **Which axes moved.** A `scroll` event doesn't say, so the polyfill compares each pane with the offsets it saw
   last. The first time it sees a pane, it counts an axis as moved if the pane isn't at its start on that axis.
4. **Shadow roots.** `scroll` events inside shadow trees don't reach the document, so groups inside them don't sync.

The conformance tests' two failures with `--polyfill` are items 1 and 2.

## Notes for browser engines

- **Threaded scrolling.** Move every pane in the group on the thread that scrolls, in the same frame, including
  during flings and smooth scrolls. Copying positions on the main thread would bring back the lag this removes.
- **Hook.** Run the synchronization wherever a scroll container's position changes and a `scroll` event is queued.
  A flag on the document stops the panes that follow from starting another round.
- **Snapping.** Skip snap selection for the scrolls that synchronization makes. Snapping the source still works,
  and the others follow it.
