# Select multiple polyfill

A JavaScript implementation of [Select Multiple](../spec/index.bs). It exists to show that the spec's behavior can be built
and is useful. It isn't meant as a production library. **It hasn't been tested in a browser yet.**

| File | What it is |
| --- | --- |
| [select-multiple.js](select-multiple.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `multipletemplate` natively. |
| [demo.html](demo.html) | The polyfill demo: the spec's examples, running live on the polyfill. |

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

## Where the polyfill differs from the spec

1. **The pseudo-element.** *A limit of script.* `::overflow-count` is an attribute and `::after` instead, as above. Setting `content: none` on it hides the
   count, but not the items' overflow handling.
2. **When the count changes.** It is worked out a frame after the select or the selection changes, so the old count can show for one frame.
3. **When the template is filled.** *A polyfill gap.* It is filled in a microtask after the browser clones the options, not in the same step.
4. **When events fire.** `input` and `change` fire during the click, not in a task of their own.
5. **Shadow trees.** *A polyfill gap.* A select in a shadow tree isn't found.
6. **Stopped clicks.** *A polyfill gap.* The command runs in a `click` listener on the document, so a page that calls `stopPropagation()`
   stops it.
7. **Accessibility.** *A limit of script.* The items in the picker keep the role the browser gives them. The deselect buttons do get the item's
   text as their description.
