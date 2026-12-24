# Select multiple polyfill

A JavaScript implementation of [Select Multiple](../spec/index.bs). It exists to show that the spec's behavior can be built
and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [select-multiple.js](select-multiple.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `multipletemplate` natively. |
| [demo.html](demo.html) | The polyfill demo: the spec's examples, running live on the polyfill. |
| [figures.html](figures.html) | The page that [tools/select-multiple-screenshots.mjs](../../tools/select-multiple-screenshots.mjs) turns into the spec's images. It has real selects, and a small script of its own in place of the polyfill. |

## What the browser needs

The polyfill adds to a customizable `<select multiple size="1">`. It doesn't replace one. The browser has to open the picker and clone the
options into `<selectedcontent>` itself. In December 2026 that takes Chrome Canary with
`chrome://flags/#enable-experimental-web-platform-features` turned on. In other browsers the select still works, without the chips, the
remove buttons, or the count, and the demo says so.

## Use it

```html
<script src="select-multiple.js"></script>

<select multiple size="1">…</select>
```

Selects added later work without any setup. For the count, style this attribute, which the polyfill sets:

| In the spec | With the polyfill |
| --- | --- |
| `selectedcontent::overflow-count` | `selectedcontent[data-overflow-count]::after` |
| `counter(overflow)` | `attr(data-overflow-count)` |

## Run the tests

Of the 37 conformance subtests in [tests/](../tests/), 29 pass with the polyfill in Chrome Canary 162. The other 8 each have a reason below. To run
them there, from the repository root:

```sh
CHROME=<path to Canary> CHROME_ARGS=--enable-experimental-web-platform-features node tools/run-tests.mjs --polyfill select-multiple
```

[expected-failures.json](expected-failures.json) is for stock Chrome, which the repository's checks use. Chrome 159 doesn't have the control the
polyfill adds to, so 31 subtests are expected to fail in it, and a run in Canary reports 23 of them as unexpected passes. When stock Chrome gets the control, the
checks will report those too. Then run `node tools/run-tests.mjs --polyfill --update-expectations select-multiple`.

## Where the polyfill differs from the spec

1. **The pseudo-element.** *A limit of script.* `::overflow-count` is an attribute and `::after` instead, as above. Setting `content: none` on it hides the
   count, but not the items' overflow handling. Fails rendering.html "the default content of ::overflow-count" and reftests/overflow-count-content.html.
2. **When the count changes.** It is worked out a frame after the select or the selection changes, so the old count can show for one frame.
3. **When the template is filled.** *A polyfill gap.* It is filled in a microtask after the browser clones the options, not in the same step. Fails
   template.html "the template is filled in the same step as the options are cloned".
4. **The events.** `input` and `change` fire during the click, not in a task of their own, and their `isTrusted` is false. Fails deselect.html "input and
   change fire in a task of their own" and "input and change are trusted".
5. **Shadow trees.** *A polyfill gap.* A select in a shadow tree isn't found. Fails template.html "a select in a shadow tree".
6. **Stopped clicks.** *A polyfill gap.* The command runs in a `click` listener on the document, so a page that calls `stopPropagation()`
   stops it. Fails deselect.html "stopping propagation of the click does not stop the command".
7. **The keyword in script.** *A polyfill gap.* `button.command` returns an empty string for `deselect`. Fails deselect.html "button.command returns the keyword".
8. **Accessibility.** *A limit of script.* The items in the picker keep the role the browser gives them. The deselect buttons do get the item's
   text as their description.
