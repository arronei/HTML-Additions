# `tabs` element polyfill

A working JavaScript implementation of [The Tabs Element](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library. See
[Where the polyfill differs](#where-the-polyfill-differs-from-the-spec).

| File | What it is |
| --- | --- |
| [tabs-element.js](tabs-element.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser has `HTMLTabsElement`. |
| [demo.html](demo.html) | The polyfill demo: the spec's examples, running live, with a log of `toggle` and `change` events. Add `?polyfill=off` to see the fallback. To check a browser's own implementation, use the [native demo (no polyfill)](../demo/). |
| [test.html](test.html) | Self-checking tests. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="tabs-element.js"></script>

<tabs>
  <tab open><label>Overview</label><p>…</p></tab>
  <tab><label>Specs</label><table>…</table></tab>
</tabs>
```

The script watches the document, so tabs added later work without any setup. Style the open tab's label with
`tab > label[aria-selected="true"]`, since the polyfill can't support `:open` on `tab`.

## Run the tests

```sh
chrome --headless=new --virtual-time-budget=5000 --dump-dom tabs-element/polyfill/test.html | grep -E "PASS|FAIL"
node tools/run-tests.mjs --polyfill tabs-element/
```

All 9 tests in `test.html` pass in Chrome. Without the script tag, 8 fail. The test that content the page hid itself
stays hidden passes either way.

The polyfill uses `checkVisibility()` and `:dir()`, so it needs a browser that has both (Chrome 120, Firefox 106, Safari 17.4, or later).

With the polyfill, the [conformance tests](../tests/) pass 166 of 224 subtests. The 58 in [expected-failures.json](expected-failures.json) are
1 **limit of script** (no script could pass it), 50 **polyfill gaps** (script could, the polyfill doesn't), and 7 **polyfill bugs** (what it does is
wrong). [REQUIREMENTS.md](../tests/REQUIREMENTS.md#polyfill-results) lists each one with its label. The items below say which are which.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 The selected tab | `selectedTab`, `openState`, `updateSelectedTab` |
| 2.2 Selecting a tab | `selectTab`, `selectTabForUser` |
| 2.3 The `HTMLTabsElement` interface | the `orientation`, `activation`, `tabs`, `selectedTab`, and `selectedIndex` accessors, `tabsCollection` |
| 3 The `tab` element | `tabLabel`, and the generated label in `render` |
| 3.1 Exclusivity | `closeOthers`, and `handle` for inserted tabs and new `open` attributes |
| 3.2 The `HTMLTabElement` interface | the `open` and `disabled` accessors |
| 3.3 Events | `queueToggle`, and `change` in `selectTabForUser` |
| 4.1 Focus and keyboard | `render` (`tabIndex`), the `keydown` listener |
| 4.2 Pointer | the `click` listener |
| 4.3 Find-in-page and fragment links | `reveal`, the `beforematch` listener, `revealHash` |
| 5 Rendering | the injected `<style>`, and `hidden="until-found"` in `render` |
| 6 Accessibility | `render` (roles, `aria-*`, the tablist `<span>`) |

## Where the polyfill differs from the spec

1. **No `::tab-list` or `::tab-panel`** (gap, 18 subtests, with the layout). Script can't add pseudo-elements, and it can't move the labels' boxes into a
   strip, short of rewriting the page's style sheets and moving the elements. The polyfill lays the tabs element out as a wrapping flexbox instead: each `tab` is `display: contents`,
   the labels come first with `order: 0`, and the open tab's content follows, each child on its own line. A
   `tabs::after` box fills the rest of the label row and draws the strip's line. Style the strip by styling the
   labels. So the strip always wraps, and bare text and inline elements in a panel are laid out one by one.
2. **No `:open`** (gap, 2). The polyfill sets `aria-selected="true"` on the open tab's label. It doesn't add `open` to a tab
   that is open only because it's first, so `tab[open]` doesn't match that tab, as in the spec.
3. **It changes the markup** (gap, 1). Closed tabs' child elements get `hidden="until-found"` and `data-tabs-closed`, so they
   stay findable; content the page hid itself is left alone. Labels get `role`, `aria-selected`, `aria-controls`,
   `tabindex`, and an `id` if they have none, and the open tab gets `role="tabpanel"`, `aria-labelledby`, and an `id`.
   A `<span role="tablist" data-tabs-polyfill>` is added as the first child of each tabs element and owns the labels
   with `aria-owns`. A tab without a label gets a generated `<label>` in the DOM (gap, 4), so that label is the active element while
   it has focus, where the spec says the tab is, and `click` and key events fire at it. Text directly in a tab is
   wrapped in a `<span>`, so it can be hidden.
4. **Timing** (gap, 9 with item 7 and shadow trees in item 8). The polyfill sees markup changes a microtask late, so a tab inserted with `open`, an `open` attribute
   set with `setAttribute()`, or a removed tab updates then, and its `toggle` events can come one task later than the
   spec's. The IDL attributes catch up first, so script that reads `selectedIndex` or `open` sees the spec's state.
   `toggle` fires from `setTimeout`.
5. **Vertical tabs.** With `orientation="vertical"`, the polyfill uses a grid with the labels in the first column and
   puts every child of the open tab in the second column, on top of each other. Put each tab's content in one
   element, such as a `<div>`, as the demo does.
6. **Synthetic input.** The polyfill answers synthetic `keydown` events and `click()` calls the same as real ones. A
   browser runs `click()` through the label's activation behavior too, but ignores synthetic key presses.
7. **Detached trees.** The polyfill only watches the document. Tabs elements outside it update when their IDL
   attributes are used, but exclusivity from `setAttribute('open')` waits until they're inserted.
8. **Interfaces** (gap, 3). `HTMLTabsElement` and `HTMLTabElement` are stand-ins whose `prototype` is
   `HTMLUnknownElement.prototype`, which carries the new accessors; `instanceof` checks the element's name. `tabs` is
   a live array-like object, not an `HTMLCollection`. The polyfill doesn't watch inside shadow roots.
9. **Leaving the tab strip fires focus events** (gap, 1). The spec starts Tab and Shift+Tab from the open tab's label without
   focusing it. The polyfill focuses that label in `keydown` and lets the browser carry on, so `focus` and `blur`
   fire at it on the way. The same happens when Tab reaches the strip while the open tab is disabled: its label gets
   focus for a moment before the first tab that isn't disabled.
10. **The panel stop is a stand-in** (gap, 5). The polyfill's `tab` is `display: contents`, which browsers don't focus. When a
    panel has nothing in the tab order, the polyfill focuses the panel's first element instead (with a temporary
    `tabindex="-1"`), marks the tab with `data-tabs-stop`, and makes `document.activeElement` report the tab. Focus
    events fire at that first element, `tab:focus` doesn't match, and an empty panel is not a stop.
11. **A tab label still has a labeled control** (gap, 3). `label.control` returns the control that `for` names or that is in the label, although a
    click on the label doesn't activate it.
12. **Events are not trusted** (limit of script, 1). `isTrusted` is false for `beforetoggle`, `toggle`, and `change`.
13. **Tags in the parser** (gap, 4). `<tabs>` doesn't close an open `<p>`, so write `</p>` before it. `</tab>` and `</tabs>` don't close a `<p>` or a `<div>` that is still open inside, because the browser's parser
    ignores them there. Write `</p>` at the end of a panel.
14. **Bugs** (7, where the polyfill does something wrong):
    - It writes over a `role` that the page set on a label or a tab.
    - A `table` directly in a closed tab still shows. `hidden="until-found"` works through `content-visibility`, which doesn't apply to tables.
    - A panel whose only link is inert is no Tab stop, and one whose only focusable element is `contenteditable` is one.
    - `selectedIndex` doesn't convert its value to a long, so 4294967298 isn't 2.
    - A `click` event that the page cancels still opens the tab.
    - An `open` attribute in a namespace marks a tab open.

## Notes for browser engines

- **Elements.** The `tab` start tag needs no parser change. Handle the `tabs` start tag, and the end tags of both, as those of `details`. Give `tab` the insertion, removal, and attribute change
  steps of exclusive `details`, and compute the selected tab like `option` selectedness.
- **Rendering.** The spec puts the labels' boxes in `::tab-list`. An engine could instead lay `tabs` out as a grid,
  place each tab label in the first row and each tab's panel in the second, and draw `::tab-list` as a box behind the
  first row. Each tab's panel can be a slot in a UA shadow tree, like `details`'s `::details-content`.
- **Hidden panels.** Reuse `details`' find-in-page and ancestor revealing support for closed panels.
- **Focus.** The label's focusability and roving tab index are new. A label that's a tab label must not forward
  clicks to a control.
- **Accessibility.** Expose `::tab-list` as the tablist, with the labels as its children, as if it had `aria-owns`.
- **Events.** Reuse the `details` `ToggleEvent` coalescing.
