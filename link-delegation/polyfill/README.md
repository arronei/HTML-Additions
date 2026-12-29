# Link delegation polyfill

A working JavaScript implementation of [Link Delegation](../spec/index.bs). It exists to show that the spec's behavior
can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [link-delegation.js](link-delegation.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `activates` natively. |
| [demo.html](demo.html) | The polyfill demo: the spec's examples, running live on the polyfill. |
| [test.html](test.html) | Self-checking tests for what the polyfill does beyond the [conformance tests](../tests/). Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="link-delegation.js"></script>

<article activates="post-123">…</article>
```

The script listens on `window`, so elements added later work without any setup. For the pseudo-classes, style these attributes, which
it sets on the link or button:

| In the spec | With the polyfill |
| --- | --- |
| `a:delegate-hover` | `a[data-delegate-hover]` |
| `a:delegate-active` | `a[data-delegate-active]` |

## Run the tests

Open `test.html` in a browser. All 6 tests pass in Chrome. Of the 159 conformance subtests in [tests/](../tests/), 129 pass with
the polyfill. The other 28 are listed in [expected-failures.json](expected-failures.json), and each has a reason below. Run
`node tools/run-tests.mjs --polyfill link-delegation` from the repository root.

## Where the polyfill differs from the spec

1. **Trusted events.** *A limit of script.* The click it sends to the target has `isTrusted` false. Fails events.html "a click by the user
   stays trusted".
2. **Pseudo-classes.** *A polyfill gap.* `:delegate-hover` and `:delegate-active` are attributes instead, which change when the pointer moves
   and not when the page does. Fails the six subtests for them in rendering.html.
   There is no `:delegates`, so an area whose ID is wrong has a pointer too. Fails the 12 subtests in delegates.html.
3. **Stopped clicks.** *A polyfill gap.* The delegation happens in a `click` listener on `window`, so a page that calls
   `stopPropagation()` stops it, and a click from script that doesn't bubble never gets there. Fails events.html "stopping propagation does not
   stop the delegation", "a click that is stopped at the window is delegated", and "clicks that do not bubble".
4. **Listeners on `window`.** *A polyfill bug.* One that the page adds after the polyfill runs after the delegation, and can't cancel it. Fails
   events.html "both clicks go through the whole tree" and "the first click can be canceled anywhere on its path".
5. **The context menu and the address.** *A limit of script.* The menu has no commands for the link, and the browser doesn't show where the link
   goes.
6. **The middle button.** *A polyfill gap.* The link opens in a new tab with `window.open()`, which may come to the front, and ignores the link's
   other attributes.
7. **Inert links.** *A polyfill gap.* When several modal dialogs are open, the last one in the document is taken to be the one on top.
8. **Closed shadow trees.** *A polyfill gap.* The polyfill can't see what was clicked in one, so a button there doesn't keep its click. Fails
   delegation.html "a button in a closed shadow tree keeps its click".
9. **Scroll buttons.** *A polyfill gap.* A click on a `::scroll-button()` looks like one on the scroller, and follows the link. Fails delegation.html
   "a ::scroll-button() in the area keeps its click".
10. **Links set by script.** *A polyfill gap.* After `activatesElement` is set, `setAttribute('activates', '')` should disconnect the link and
   doesn't. Fails idl.html "changing the attribute disconnects an element that script set".
11. **A button's popover.** *A polyfill gap.* When a press in an area closes the popover of the area's button, the browser closes it, and the polyfill then
   sends no click to the button. In the spec the button gets the click and closes the popover itself, and selecting text in the area leaves it open. Fails buttons.html "the
   button, not the press in the area, closes the popover", "selecting text in the area leaves the popover open", and "a press and a release that
   are not both in the area leave the popover open".
