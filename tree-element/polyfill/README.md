# `tree` element polyfill

A working JavaScript implementation of [The Tree Element](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library. See
[Where the polyfill differs](#where-the-polyfill-differs-from-the-spec).

| File | What it is |
| --- | --- |
| [tree-element.js](tree-element.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser has `HTMLTreeElement`. |
| [demo.html](demo.html) | The spec's examples, running live, with a log of `toggle` and `activate` events. Add `?polyfill=off` to see the fallback. |
| [test.html](test.html) | Self-checking tests. Open the page and it prints `PASS`/`FAIL` lines. |
| [fragments/](https://github.com/arronei/HTML-Additions/tree/main/tree-element/polyfill/fragments) | The items that the demo's `node_modules` branch loads with `src`, an idea for later. |

## Use it

```html
<script src="tree-element.js"></script>

<tree aria-label="Files">
  <branch open>
    <label>src</label>
    <leaf><label>index.js</label></leaf>
  </branch>
  <leaf><label>readme.md</label></leaf>
</tree>
```

The script watches the document, so trees and items added later work without any setup. The polyfill can't add
pseudo-classes, so style the states with the attributes it sets: `branch[aria-expanded="true"]` for `:open`. The demo's stylesheet shows rules that work both ways.

Selection and the current item are a second document, [Tree selection](../../tree-selection/). Its half of the
polyfill is in this file too, switched off. Load
[tree-selection.js](../../tree-selection/polyfill/tree-selection.js) in place of this script to turn it on.

Loading a branch's items from `src` is an idea for later, kept under the spec's
[alternate proposals](../spec/#alt-lazy). The polyfill has it, switched off. Put
`<script>window.treeLoadingPolyfill = true</script>` before this script to turn it on, as the demo does; a branch
that is loading then has `aria-busy="true"`, which stands in for `:loading`.

## Run the tests

```sh
chrome --headless=new --virtual-time-budget=5000 --dump-dom tree-element/polyfill/test.html | grep -E "PASS|FAIL"
node tools/run-tests.mjs --polyfill tree-element
```

All 8 tests in `test.html` pass in Chrome. Without the script tag, all 8 fail. The demo's lazy branch and the
`lazy.html` conformance test fetch files, so they need a web server and don't work from `file:` addresses.

With the polyfill, the conformance tests fail 3 of 45 subtests, all in `rendering.html`: `tree-level()`, `:open`,
and the pseudo-elements (the first three items below).

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2 The `tree` element | `childItems`, `allItems` |
| 2.1 The `HTMLTreeElement` interface | the `items`, `activeItem`, `expandAll`, and `collapseAll` accessors, `collection` |
| 3 The `branch` and `leaf` elements | `treeOf`, `parentItem`, `levelOf` |
| 3.4 Rows | `rowOf`, `rowText`, and the generated label in `renderItems` |
| 3.5 Branches and leaves | `isFolder`, `isOpen`, `isVisible`, `visibleItems`, `setOpen` |
| 3.6 Disabled items | `disabled` |
| 3.7 Events | `queueToggle`, `activate` |
| 3.8 The `HTMLTreeItemElement`, `HTMLBranchElement`, and `HTMLLeafElement` interfaces | the `open`, `disabled`, `parentItem`, `items`, and `level` accessors |
| 4.1 Focus | `activeItem`, `focusItem`, the `focusin` listener, and `tabindex` in `render` |
| 4.2 Keyboard | the `keydown` listener, `typeAhead` |
| 4.3 Pointer | `hit`, the `click` and `dblclick` listeners |
| 4.4 Find-in-page and fragment links | `reveal`, the `beforematch` listener, `revealHash` |
| 5 Rendering | the injected `<style>`, the toggle `<span>`, `--tree-level` and `hidden="until-found"` in `renderItems` |
| 6 Accessibility | `render` and `renderItems` (roles and `aria-*`) |
| Alternate proposals: loading a branch's items from a URL | everything behind `LAZY`: `maybeLoad`, `load`, and the `src`, `loadState`, and `load` accessors |
| [Tree selection](../../tree-selection/spec/) | everything behind `LEVEL2`: `selectable`, `isSelected`, `currentItem`, `clearOthers`, `enforce`, `selectForUser`, `toggleSelection`, `selectRange`, `expandsOnClick` |

## Where the polyfill differs from the spec

1. **No `tree-level()`.** A script can't add a CSS function. The polyfill sets a `--tree-level` custom property on
   each item instead, so write `var(--tree-level)` where the spec has `tree-level()`.
1. **No `:open` on branches.** Use the attributes listed under
   [Use it](#use-it).
2. **No `::tree-toggle` or `::tree-group`.** The toggle is a real `<span data-tree-polyfill="toggle">` that the
   polyfill adds as the first child of every row, hidden from assistive technology. Style it with
   `:is(branch, leaf) > label > [data-tree-polyfill=toggle]`. There is no box around a branch's items; style the items.
3. **It changes the markup.** The tree gets `role="tree"`. Items get `role`, `tabindex`, `aria-level`,
   `aria-setsize`, `aria-posinset`, `aria-labelledby`, and the other `aria-*` states, and `--tree-level` in their
   `style` attribute. Rows get an `id` if they have none. Items in closed branches get `hidden="until-found"` and
   `data-tree-closed`, so they stay findable; items the page hid itself are left alone. An item without a label
   gets a generated `<label>`. Links and buttons in the rows of items other than the active one get
   `tabindex="-1"`, with their own value kept in `data-tree-tabindex` and put back when their item becomes active.
4. **No group role.** Nested items are direct children of their parent item, without an element with the
   `group` role between them. The explicit `aria-level`, `aria-setsize`, and `aria-posinset` carry the structure.
5. **Timing.** The polyfill sees markup changes a microtask late, so an item that is inserted, or an
   attribute set with `setAttribute()`, updates then, and `toggle` events can come one task later than the spec's.
   The IDL attributes catch up first, so script that reads `items` or `open` sees the spec's
   state. `toggle` fires from `setTimeout`.
6. **Synthetic input.** The polyfill answers synthetic `keydown` and `click` events the same as real ones.
7. **Type-ahead** compares with `toLowerCase()`, not by the row's language.
8. **Loaded items aren't sanitized by the browser.** This is for the `src` idea, when it is switched on. The polyfill removes `<script>` elements and `on…`
   attributes from a loaded fragment and keeps only its top-level items. That is weaker than the design's
   sanitizing, so load fragments only from sources you trust. `load()` doesn't announce the new items.
9. **Detached trees.** The polyfill only watches the document. Trees outside it update when their IDL attributes
   are used.
10. **Interfaces.** `HTMLTreeElement`, `HTMLTreeItemElement`, `HTMLBranchElement`, and `HTMLLeafElement` are stand-ins whose `prototype` is
    `HTMLUnknownElement.prototype`, which carries the new accessors; `instanceof` checks the element's name. So `'open' in leaf` is true with the polyfill,
    though `leaf.open` is `undefined`; natively a leaf has no `open`, `items`, `src`, or `load()` at all.
    `items` is a live array-like object, not an `HTMLCollection`. The polyfill doesn't watch
    inside shadow roots.
11. **With the tabs polyfill.** Both polyfills define `open` and `disabled` on `HTMLUnknownElement.prototype`. This
    one passes on to an accessor that was there before it, so load `tabs-element.js` first when a page uses both.

## Notes for browser engines

- **Elements.** `tree`, `branch`, and `leaf` need no parser changes, and `label` already parses anywhere. A `label`
  that is an item's row has no labeled control, so a click on it must not be passed to a button or input inside it.
- **Structure.** Level, set size, and position come from the DOM, as they do for list items, so they can be
  computed lazily in the accessibility tree.
- **Rendering.** `::tree-group` can be a slot in a UA shadow tree that holds the child items, like
  `::details-content`, and `::tree-toggle` a part inside the row.
- **Hidden items.** Reuse `details`' find-in-page and ancestor revealing support for closed branches.
- **Focus.** The roving tab stop, and taking a row's control out of the tab order while its item isn't active, are
  new. Both are close to what `focusgroup` needs.
- **Events.** Reuse the `details` `ToggleEvent` coalescing. Neither `toggle` nor `beforetoggle` bubbles.
- **Loading.** Reuse the fetch and sanitize steps of client-side includes.
