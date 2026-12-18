# Tree selection polyfill

A working JavaScript implementation of [Tree selection](../spec/index.bs), the second level of the
[tree element](../../tree-element/). It exists to show that the spec's behavior can be built and is useful. It
isn't meant as a production library.

| File | What it is |
| --- | --- |
| [tree-selection.js](tree-selection.js) | The script to load. It turns on the selection half of the [tree element polyfill](../../tree-element/polyfill/) and loads that script, so one file holds the focus, keyboard, and pointer handling for both documents. |
| [demo.html](demo.html) | The spec's examples, running live, with a log of `toggle`, `change`, and `activate` events. |
| [test.html](test.html) | Self-checking tests. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="tree-selection.js"></script>

<tree selectable="single" aria-label="Files">
  <branch open>
    <label>src</label>
    <leaf selected><label>index.js</label></leaf>
  </branch>
  <leaf><label>readme.md</label></leaf>
</tree>
```

Load it in place of `tree-element.js`, not as well as it, and keep the two folders side by side, because this
script finds the other by its relative address. The polyfill can't add pseudo-classes, so style the states with
the attributes it sets: `[aria-selected="true"]` for `:selected` and `[current]` for `:current-item`.

## Run the tests

```sh
chrome --headless=new --virtual-time-budget=5000 --dump-dom tree-selection/polyfill/test.html | grep -E "PASS|FAIL"
node tools/run-tests.mjs --polyfill tree-selection
```

Both tests in `test.html` pass in Chrome. With the polyfill, the conformance tests fail 1 of 23 subtests, in
`rendering.html`: the `:selected` and `:current-item` pseudo-classes.

## Where the polyfill differs from the spec

Everything listed for the [tree element polyfill](../../tree-element/polyfill/#where-the-polyfill-differs-from-the-spec)
applies here too. In addition:

1. **No `:selected` or `:current-item`.** Use the attributes listed under [Use it](#use-it).
2. **It writes ARIA attributes.** Items get `aria-selected`, the current item gets `aria-current="true"`, and a
   tree that takes several selections gets `aria-multiselectable="true"`.
3. **Timing.** An item inserted with `current` or `selected` is seen a microtask late. `selectedItems` and
   `currentItem` catch up first, so script that reads them sees the spec's state.
4. **`selectedItems`** is a live array-like object, not an `HTMLCollection`.
