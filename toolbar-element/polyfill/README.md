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
| `toolbar:disabled` | `toolbar[aria-disabled=true]` |

## Where the polyfill differs from the spec

1. **Attributes on the controls.** *A limit of script.* The polyfill writes `tabindex="-1"` on the controls that aren't the tab stop, and
   `disabled` on those in a disabled toolbar. It puts back what was there. Fails keyboard.html "the toolbar changes no attributes" and disabled.html
   "disabling the toolbar changes no attributes".
2. **The selectors.** *A limit of script.* They are attributes and elements, as above. Fails disabled.html ":disabled and :enabled match toolbars" and "a toolbar in a disabled fieldset",
   and more-menu.html ":open matches the toolbar while its menu is open" and "the pseudo-elements".
3. **The More menu.** *A limit of script.* The button and the menu are real elements at the end of the toolbar, and the controls that don't fit are moved into the menu.
   Selectors such as `toolbar > button` don't match them there. They also have the focus and the events, and not the toolbar. Fails more-menu.html "the document does not change"
   and "the focus and the events of the More button" and "the menu fires no toggle events", and more-menu-several.html
   "the controls do not shrink".
4. **Moving controls.** Where a browser has no `moveBefore()`, a control that moves between the row and the menu loses what it was doing, such as a playing video.
   It gets its focus back.
5. **The word "More".** It is always in English.
6. **The width of a toolbar with a More menu.** *A polyfill gap.* Its min-content size is that of all its controls, so in a flex or grid container it needs
   `min-inline-size: 0`. Fails more-menu.html "the min-content and max-content sizes".
7. **Clicks on disabled controls.** *A limit of script.* The browser sends the page no event for them, so they take the focus out of the toolbar's target. Fails target.html
   "clicks on disabled controls".
8. **Shadow trees.** *A polyfill gap.* Controls in an open shadow tree in a toolbar work. A toolbar that is itself in a shadow tree doesn't.
9. **New toolbars.** They get their properties a microtask after they are inserted, so not while they are outside the document.
10. **More menus and `order`.** *A polyfill gap.* The last controls in the document go in the menu, also where `order` puts others last. Fails
    more-menu.html "the order property changes which ones fit". Text that isn't in an element stays in
    the row.
11. **`overflow-items`.** Chrome doesn't have the property, so more-menu.html "overflow-items has no effect" can't run.
12. **Focus on a disabled toolbar.** *A polyfill gap.* One with a `tabindex` can still be focused. Fails disabled.html "a disabled toolbar with a tabindex".
13. **A shadow host that can be focused.** *A limit of script.* When the current item is in its shadow tree, the Tab key can't reach it, because the host's `tabindex="-1"`
    hides the tree. Fails items.html "the current item is in a shadow tree whose host can have the focus".
14. **`CloseWatcher`.** *A limit of script.* The polyfill can't tell that the page has one, so Esc goes back to the target at once. Fails target.html "Esc while the page has a
    CloseWatcher".
15. **ARIA.** The role, the orientation, the name, and `aria-controls` are written as attributes, and an unnamed legend gets an `id`.
