# `tree` element polyfill

A working JavaScript implementation of [The Tree Element](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library. See
[Where the polyfill differs](#where-the-polyfill-differs-from-the-spec).

| File | What it is |
| --- | --- |
| [tree-element.js](tree-element.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser has `HTMLTreeElement`. |
| [demo.html](demo.html) | The spec's examples, running live, with a log of `toggle`, `change`, and `activate` events. Add `?polyfill=off` to see the fallback. |
| [test.html](test.html) | Self-checking tests. Open the page and it prints `PASS`/`FAIL` lines. |
| [fragments/](https://github.com/arronei/HTML-Additions/tree/main/tree-element/polyfill/fragments) | The entries that the demo's `node_modules` branch loads with `src`. |

## Use it

```html
<script src="tree-element.js"></script>

<tree selectable="single" aria-label="Files">
  <branch open>
    <label>src</label>
    <leaf><label>index.js</label></leaf>
  </branch>
  <leaf><label>readme.md</label></leaf>
</tree>
```

The script watches the document, so trees and entries added later work without any setup. The polyfill can't add
pseudo-classes, so style the states with the attributes it sets: `[aria-selected="true"]` for `:selected`,
`branch[aria-expanded="true"]` for `:open`, `[current]` for `:current-entry`, and `branch[aria-busy="true"]` for
`:loading`. The demo's stylesheet shows rules that work both ways.

## Run the tests

```sh
chrome --headless=new --virtual-time-budget=5000 --dump-dom tree-element/polyfill/test.html | grep -E "PASS|FAIL"
node tools/run-tests.mjs --polyfill tree-element
```

All 10 tests in `test.html` pass in Chrome. Without the script tag, all 10 fail. The demo's lazy branch and the
`lazy.html` conformance test fetch files, so they need a web server and don't work from `file:` addresses.

With the polyfill, the conformance tests fail 2 of 51 subtests, both in `rendering.html`: the pseudo-classes and the
pseudo-elements (items 1 and 2 below).

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2 The `tree` element | `childEntries`, `allEntries`, `selectable` |
| 2.1 The `HTMLTreeElement` interface | the `selectable`, `entries`, `selectedEntries`, `currentEntry`, `activeEntry`, `expandAll`, and `collapseAll` accessors, `collection` |
| 3 The `branch` and `leaf` elements | `treeOf`, `parentEntry`, `levelOf` |
| 3.1 Rows | `rowOf`, `rowText`, and the generated label in `renderEntries` |
| 3.2 Branches and leaves | `isFolder`, `isOpen`, `isVisible`, `visibleEntries`, `setOpen` |
| 3.3 Selected, current, and disabled | `isSelected`, `currentEntry`, `clearOthers`, `enforce`, and `handle` for new attributes |
| 3.4 Selecting entries | `selectForUser`, `toggleSelection`, `selectRange` |
| 3.5 Events | `queueToggle`, `activate`, and `change` in `selectForUser` |
| 3.6 The `HTMLTreeEntryElement`, `HTMLBranchElement`, and `HTMLLeafElement` interfaces | the `open`, `selected`, `current`, `disabled`, `parentEntry`, `entries`, and `level` accessors |
| 4.1 Focus | `activeEntry`, `focusEntry`, the `focusin` listener, and `tabindex` in `render` |
| 4.2 Keyboard | the `keydown` listener, `typeAhead` |
| 4.3 Pointer | `hit`, the `click` and `dblclick` listeners |
| 4.4 Find-in-page and fragment links | `reveal`, the `beforematch` listener, `revealHash` |
| 5 Rendering | the injected `<style>`, the toggle `<span>`, `--tree-level` and `hidden="until-found"` in `renderEntries` |
| 6 Loading a branch's entries | `maybeLoad`, `load`, and the `src`, `loadState`, and `load` accessors |
| 7 Accessibility | `render` and `renderEntries` (roles and `aria-*`) |

## Where the polyfill differs from the spec

1. **No `tree-level()`.** A script can't add a CSS function. The polyfill sets a `--tree-level` custom property on
   each entry instead, so write `var(--tree-level)` where the spec has `tree-level()`.
1. **No `:selected`, `:current-entry`, `:loading`, or `:open` on entries.** Use the attributes listed under
   [Use it](#use-it).
2. **No `::tree-toggle` or `::tree-group`.** The toggle is a real `<span data-tree-polyfill="toggle">` that the
   polyfill adds as the first child of every row, hidden from assistive technology. Style it with
   `:is(branch, leaf) > label > [data-tree-polyfill=toggle]`. There is no box around a branch's entries; style the entries.
3. **It changes the markup.** The tree gets `role="tree"`. Entries get `role`, `tabindex`, `aria-level`,
   `aria-setsize`, `aria-posinset`, `aria-labelledby`, and the other `aria-*` states, and `--tree-level` in their
   `style` attribute. Rows get an `id` if they have none. Entries in closed branches get `hidden="until-found"` and
   `data-tree-closed`, so they stay findable; entries the page hid itself are left alone. An entry without a label
   gets a generated `<label>`. Links and buttons in the rows of entries other than the active one get
   `tabindex="-1"`, with their own value kept in `data-tree-tabindex` and put back when their entry becomes active.
4. **No group role.** Nested entries are direct children of their parent entry, without an element with the
   `group` role between them. The explicit `aria-level`, `aria-setsize`, and `aria-posinset` carry the structure.
5. **Timing.** The polyfill sees markup changes a microtask late, so an entry inserted with `current`, or an
   attribute set with `setAttribute()`, updates then, and `toggle` events can come one task later than the spec's.
   The IDL attributes catch up first, so script that reads `selectedEntries` or `currentEntry` sees the spec's
   state. `toggle` fires from `setTimeout`.
6. **Synthetic input.** The polyfill answers synthetic `keydown` and `click` events the same as real ones.
7. **Type-ahead** compares with `toLowerCase()`, not by the row's language.
8. **Loaded entries aren't sanitized by the browser.** The polyfill removes `<script>` elements and `on…`
   attributes from a loaded fragment and keeps only its top-level entries. That is weaker than the spec's
   sanitizing, so load fragments only from sources you trust. `load()` doesn't announce the new entries.
9. **Detached trees.** The polyfill only watches the document. Trees outside it update when their IDL attributes
   are used.
10. **Interfaces.** `HTMLTreeElement`, `HTMLTreeEntryElement`, `HTMLBranchElement`, and `HTMLLeafElement` are stand-ins whose `prototype` is
    `HTMLUnknownElement.prototype`, which carries the new accessors; `instanceof` checks the element's name. So `'open' in leaf` is true with the polyfill,
    though `leaf.open` is `undefined`; natively a leaf has no `open`, `entries`, `src`, or `load()` at all.
    `entries` and `selectedEntries` are live array-like objects, not `HTMLCollection`s. The polyfill doesn't watch
    inside shadow roots.
11. **With the tabs polyfill.** Both polyfills define `open` and `disabled` on `HTMLUnknownElement.prototype`. This
    one passes on to an accessor that was there before it, so load `tabs-element.js` first when a page uses both.

## Notes for browser engines

- **Elements.** `tree`, `branch`, and `leaf` need no parser changes, and `label` already parses anywhere. A `label`
  that is an entry's row has no labeled control, so a click on it must not be passed to a button or input inside it.
- **Structure.** Level, set size, and position come from the DOM, as they do for list items, so they can be
  computed lazily in the accessibility tree.
- **Rendering.** `::tree-group` can be a slot in a UA shadow tree that holds the child entries, like
  `::details-content`, and `::tree-toggle` a part inside the row.
- **Hidden entries.** Reuse `details`' find-in-page and ancestor revealing support for closed branches.
- **Focus.** The roving tab stop, and taking a row's control out of the tab order while its entry isn't active, are
  new. Both are close to what `focusgroup` needs.
- **Events.** Reuse the `details` `ToggleEvent` coalescing, with a bubbling event.
- **Loading.** Reuse the fetch and sanitize steps of client-side includes.
