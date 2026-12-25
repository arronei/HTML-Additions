# Openable attribute polyfill

A working JavaScript implementation of [The Openable Attribute](../spec/index.bs). It exists to show that the spec's behavior
can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [openable-attribute.js](openable-attribute.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `openable` natively. |
| [demo.html](demo.html) | The polyfill demo: the spec's examples, running live on the polyfill. To check a browser's own implementation, use the [native demo](../demo/). |
| [test.html](test.html) | Self-checking tests for what the polyfill does beyond the [conformance tests](../tests/). Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="openable-attribute.js"></script>

<button commandfor="more" command="toggle">More</button>
<div id="more" openable>…</div>
```

The script watches the document for changes, so elements added later work without any setup. Load it in the `<head>`, so closed content doesn't flash
while the page loads. Style an open element with `[open]`, because `:open` doesn't match with the polyfill.

It has the `toggle`, `open`, and `close` commands for openable elements only. For `<details>` and the other commands, load the
[built-in commands polyfill](../../builtin-commands/polyfill/) too, in any order.

## Run the tests

Open `test.html` in a browser. All 7 tests pass in Chrome. Of the 126 conformance subtests in [tests/](../tests/), 121 pass with
the polyfill. The other 5 are listed in [expected-failures.json](expected-failures.json), and each has a reason below. Run
`node tools/run-tests.mjs --polyfill openable-attribute` from the repository root.

## Where the polyfill differs from the spec

1. **Trusted events.** *A limit of script.* The events have `isTrusted` false. Fails events.html "The events are trusted".
2. **`:open`.** *A limit of script.* Script can't make an element match a pseudo-class. Use `[open]`. Fails rendering.html "An open element
   matches :open".
3. **Changes the page makes to attributes.** *A polyfill gap.* They are seen a microtask later. So when the page opens one element of a group with the attribute, the others close
   just after, not at once. Buttons and methods do it at once. Fails groups.html "Setting the attribute closes the others at once".
4. **`hidden="until-found"`.** The browser itself finds the text, then removes the attribute, and the polyfill puts it back. While it is
   closed, the element can still get focus if it has a `tabindex`. *A polyfill gap.* Fails focus.html "A closed element with hidden=until-found is not focusable". In a browser without
   `hidden="until-found"`, only links open the element.
5. **Shadow trees and elements outside the document.** Buttons and methods work in an open shadow tree, but changes the page makes to attributes there
   aren't seen, so they fire no `toggle` event and close no others. `aria-expanded` isn't set there, and the polyfill's
   styles don't reach there, so a closed element is shown. *A polyfill gap.* Fails revealing.html "A link to slotted content opens an element in the shadow tree".
6. **ARIA attributes.** The polyfill sets `aria-expanded` on the button, which scripts can see. It leaves one that the author set alone. It doesn't set
   `aria-controls`.
7. **Click listeners run first.** The polyfill acts in a `click` listener on `window`, so a listener that calls `stopPropagation()` also stops the command.
