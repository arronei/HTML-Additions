# Link delegation polyfill

A working JavaScript implementation of [Link Delegation](../spec/index.bs). It exists to show that the spec's behavior
can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [link-delegation.js](link-delegation.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `clickareafor` natively. |
| [demo.html](demo.html) | The polyfill demo: the spec's examples, running live on the polyfill. |
| [test.html](test.html) | Self-checking tests for what the polyfill does beyond the [conformance tests](../tests/). Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="link-delegation.js"></script>

<article clickareafor="post-123">…</article>
```

The script listens on `window`, so elements added later work without any setup. For the pseudo-classes, style these attributes, which
it sets on the link or button:

| In the spec | With the polyfill |
| --- | --- |
| `a:delegate-hover` | `a[data-delegate-hover]` |
| `a:delegate-active` | `a[data-delegate-active]` |

## Run the tests

Open `test.html` in a browser. All 6 tests pass in Chrome. Of the 48 conformance subtests in [tests/](../tests/), 44 pass with
the polyfill. The other 4 are listed in [expected-failures.json](expected-failures.json), and each has a reason below. Run
`node tools/run-tests.mjs --polyfill link-delegation` from the repository root.

## Where the polyfill differs from the spec

1. **Trusted events.** *A limit of script.* The click it sends to the target has `isTrusted` false. Fails events.html "a click by the user
   stays trusted".
2. **Pseudo-classes.** *A limit of script.* `:delegate-hover` and `:delegate-active` are attributes instead. Fails both
   subtests for them in rendering.html.
3. **Stopped clicks.** *A polyfill gap.* The delegation happens in a `click` listener on `window`, so a page that calls
   `stopPropagation()` stops it. Fails events.html "stopping propagation does not stop the delegation". A click on an area that isn't in
   the document never gets there either.
4. **The context menu and the address.** *A limit of script.* The menu has no commands for the link, and the browser doesn't show where the link
   goes.
5. **The middle button.** The link opens in a new tab with `window.open()`, which may come to the front, and ignores the link's
   other attributes.
6. **Inert links.** A link that is inert because a modal dialog is open isn't recognized as inert. The `inert` attribute is.
7. **Closed shadow trees.** The polyfill can't see what was clicked in one, so a button there doesn't keep its click.
8. **Links set by script.** After `clickAreaForElement` is set, `setAttribute('clickareafor', '')` should disconnect the link and doesn't.
9. **A button's popover.** When a press in an area closes the popover of the area's button, the browser closes it, and the polyfill then
   sends no click to the button. In the spec the button gets the click and closes the popover itself.
