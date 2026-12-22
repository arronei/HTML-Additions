# `tabs` element, version 2, polyfill

A working JavaScript implementation of [The Tabs Element, Version 2](../spec/index.bs). It exists to show that the
spec's behavior can be built and is useful. It isn't meant as a production library. See
[Where the polyfill differs](#where-the-polyfill-differs-from-the-spec).

| File | What it is |
| --- | --- |
| [tabs-element-v2.js](tabs-element-v2.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser has `HTMLTabPanelElement`. |
| [demo.html](demo.html) | The spec's examples, running live, with a log of `toggle` and `change` events. Add `?polyfill=off` to see the fallback. |
| [test.html](test.html) | Self-checking tests. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="tabs-element-v2.js"></script>

<tabs>
  <tabstrip>
    <tab for="overview" selected>Overview</tab>
    <tab for="specs">Specs</tab>
  </tabstrip>
  <tabpanels>
    <tabpanel id="overview">…</tabpanel>
    <tabpanel id="specs">…</tabpanel>
  </tabpanels>
</tabs>
```

The script watches the document, so tabs added later work without any setup. Style it as the spec says, with
`tab[selected]` and `tabpanel[active]`: the polyfill keeps the same two attributes a browser would.

Don't load it on a page with the [first proposal's polyfill](../../tabs-element/polyfill/). The two give `<tabs>` and
`<tab>` different meanings.

## Run the tests

```sh
chrome --headless=new --virtual-time-budget=8000 --dump-dom tabs-element-v2/polyfill/test.html | grep -E "PASS|FAIL"
node tools/run-tests.mjs --polyfill tabs-element-v2
```

All 12 tests in `test.html` pass in Chrome. With the polyfill, the conformance tests fail 1 of 77 subtests: the
`parsing.html` test that markup set with `innerHTML` is sorted (item 1 below).

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 The parts of a `tabs` element | `stripOf`, `groupOf`, `tabsOf`, `panelsOf`, `ownerOfTab`, `ownerOfPanel` |
| 2.2 Pairing tabs with panels | `panelOf`, `tabOf` |
| 2.3 The selected tab | `explicit`, `selectedTab`, `activePanel` |
| 2.4 Reflecting the selection | `reflect`, and `handle` for inserted tabs and changed attributes |
| 3.1, 4, 5.1, 6.2 The interfaces | the `define` calls and `collection` |
| 7 Selecting a tab | `select`, `selectForUser` |
| 7.1 Events | `queueToggle`, and `beforetoggle` and `change` in `selectForUser` |
| 8.1 Focus and keyboard | `reflect` (`tabindex`), the `keydown` listener |
| 8.1.2 A panel with nothing to focus | `hasTabbable`, and `tabindex` on the panel in `reflect` |
| 8.2 Pointer | the `click` listener |
| 8.3 Find-in-page and fragment links | `reveal`, the `beforematch` listener, `revealHash` |
| 9 Rendering | the injected `<style>`, which is the spec's style sheet, and `hidden="until-found"` in `reflect` |
| 10 Leaving out the wrappers | `fixUp` |
| 11 Accessibility | `reflect` (roles and `aria-*`) |

## Where the polyfill differs from the spec

This shape was chosen so that it needs nothing new from CSS, and that shows here: the polyfill uses the spec's own
style sheet and keeps the spec's own attributes, with no stand-ins for pseudo-elements. What differs:

1. **The wrappers are sorted once, in the DOM.** The spec gives the job to the HTML parser. Script can't change the
   parser, so the polyfill moves loose `<tab>` and `<tabpanel>` elements into a `<tabstrip>` and a `<tabpanels>`,
   and merges doubles, once when the page has loaded. Until then such markup shows unsorted. Markup added later, with
   `innerHTML` or otherwise, is not sorted. Content other than tabs and panels written directly in `<tabs>` stays
   where it is, where the parser would put it in the open wrapper.
2. **It adds attributes.** Besides `selected` and `active`, which the spec also writes, the strip gets `role` and
   `aria-orientation`; tabs get `role`, `aria-selected`, `aria-controls`, `aria-disabled`, `tabindex`, and an `id` if
   their panel needs one to be named; panels get `role` and `aria-labelledby`. Inactive panels get
   `hidden="until-found"` and `data-tabs-hidden`, so they stay findable; a panel the page hid itself is left alone.
3. **Timing.** The polyfill sees markup changes a microtask late, so a tab inserted with `selected`, a `selected`
   attribute set with `setAttribute()`, or an `active` attribute set by the page is dealt with then. The IDL
   attributes catch up first, so script that reads `selectedIndex`, `selected`, or `active` sees the spec's state.
   `toggle` fires from `setTimeout`.
4. **Synthetic input.** The polyfill answers synthetic `keydown` events the same as real ones. A browser ignores
   synthetic key presses.
5. **Leaving the tab strip fires focus events.** The spec starts Tab and Shift+Tab from the selected tab without
   focusing it. The polyfill focuses that tab in `keydown` and lets the browser carry on, so `focus` and `blur` fire
   at it on the way.
6. **The panel stop is a `tabindex`.** A panel with nothing in the tab order gets `tabindex="0"` and
   `data-tabs-stop`, which also makes it focusable by a click, unlike the spec. The polyfill's list of what can take
   focus is a selector, not the browser's own.
7. **Detached trees.** The polyfill only watches the document. Tabs elements outside it update when their IDL
   attributes are used. It doesn't watch inside shadow roots.
8. **Interfaces.** `HTMLTabsElement`, `HTMLTabStripElement`, `HTMLTabElement`, and `HTMLTabPanelElement` are stand-ins
   whose `prototype` is `HTMLUnknownElement.prototype`, which carries the new accessors; `instanceof` checks the
   element's name. `tabs` and `panels` are live array-like objects, not `HTMLCollection`s.

## Notes for browser engines

- **State.** One pointer per `tabs` element, the explicitly selected tab, is the whole state. The selected tab, the
  active panel, and both attributes are computed from it. Guard the attribute change steps with a flag while the
  engine writes the attributes itself.
- **Rendering.** Nothing special: the suggested style sheet is plain CSS, and no shadow tree, slot, or pseudo-element
  is needed. `:has()` is used once, for side tabs; an engine that avoids `:has()` in its style sheet can set an
  internal state on `tabs` instead.
- **Hidden panels.** Reuse `hidden="until-found"` support for inactive panels, including find-in-page and the
  ancestor revealing algorithm.
- **Focus.** The tabs' focusability and roving tab index are new, as is a panel that is a stop only while nothing in
  it can take focus.
- **Parser.** The four start-tag rules in the "in body" insertion mode are the only parser work, and can sit behind
  their own flag: everything else works with the wrappers written out.
- **Events.** Reuse the `details` `ToggleEvent` coalescing, at `tabpanel`.
