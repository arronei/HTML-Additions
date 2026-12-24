# Toolbar element polyfill

A JavaScript implementation of [The Toolbar Element](../spec/index.bs). It exists to show that the spec's behavior can be built
and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [toolbar-element.js](toolbar-element.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser has `HTMLToolbarElement`. |
| [demo.html](demo.html) | The polyfill demo: the spec's examples, running live on the polyfill. |

## Use it

```html
<script src="toolbar-element.js"></script>

<toolbar aria-label="Style">
  <button type="button">Bold</button>
  <button type="button">Italic</button>
</toolbar>
```

Toolbars added later work without any setup. The polyfill is tested in Chrome 159. The lines between groups need CSS gap decorations (Chrome 149),
and the place of the More menu needs CSS anchor positioning. For styles, use what the polyfill sets:

| In the spec | With the polyfill |
| --- | --- |
| `toolbar::overflow-button` | `toolbar > [data-overflow-button]` |
| `toolbar::overflow-menu` | `toolbar > [data-overflow-menu]` |
| `toolbar:open` | `toolbar:has(> [data-overflow-menu]:popover-open)` |
| `toolbar:disabled` | `toolbar[disabled]` |

## Where the polyfill differs from the spec

1. **Attributes on the controls.** *A limit of script.* The polyfill writes `tabindex="-1"` on the controls that aren't the tab stop, and
   `disabled` on those in a disabled toolbar. It puts back what was there. Fails keyboard.html "the toolbar changes no attributes" and disabled.html
   "disabling the toolbar changes no attributes".
2. **The selectors.** *A limit of script.* They are attributes and elements, as above. Fails disabled.html ":disabled and :enabled match toolbars".
3. **The More menu.** *A limit of script.* The button and the menu are real elements at the end of the toolbar, and the controls that don't fit are moved into the menu.
   Selectors such as `toolbar > button` don't match them there. Fails more-menu.html "the document does not change".
4. **Moving controls.** Where a browser has no `moveBefore()`, a control that moves between the row and the menu loses what it was doing, such as a playing video.
   It gets its focus back.
5. **The word "More".** It is always in English.
6. **`reading-flow`.** *A polyfill gap.* The arrow keys follow the order of the document.
7. **Areas that scroll.** *A polyfill gap.* One without a `tabindex` isn't an item, though Chrome lets the keyboard focus it.
8. **Shadow trees.** *A polyfill gap.* Controls in an open shadow tree in a toolbar work. A toolbar that is itself in a shadow tree doesn't.
9. **New toolbars.** They get their properties a microtask after they are inserted, so not while they are outside the document.
10. **ARIA.** The role, the orientation, the name, and `aria-controls` are written as attributes, and an unnamed legend gets an `id`.
