# Range inputs with several thumbs, version 2: polyfill

A working JavaScript implementation of [the `<rangegroup>` spec](../spec/). It exists to show that the spec's behavior can
be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [range-multiple-v2.js](range-multiple-v2.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser has `HTMLRangeGroupElement` with `values`. |
| [demo.html](demo.html) | The spec's examples, running live. Add `?polyfill=off` to see what a browser without the feature shows. |
| [expected-failures.json](expected-failures.json) | The conformance tests the polyfill can't pass, explained below. |

## Use it

```html
<script src="range-multiple-v2.js"></script>

<rangegroup min="0" max="200">
  <legend>Price</legend>
  <label>From <input type="range" name="price-min" min="0" max="200" value="20"></label>
  <label>To <input type="range" name="price-max" min="0" max="200" value="80"></label>
</rangegroup>
```

Each input draws its own thumb, laid over a track that the polyfill adds after the legend. Style segments with
`[data-slider-segment="2"]`, and thumbs with the browser's own `::-webkit-slider-thumb` or `::-moz-range-thumb`.

## Run the tests

```sh
node tools/run-tests.mjs --polyfill range-multiple-v2
```

113 of the 126 subtests pass in Chrome. The other 13 are expected to fail:

- **Limits of script** (11): the pseudo-elements can't be added to CSS (5 in styling.html), an unknown element can't be in
  `form.elements`, match `:enabled` and `:disabled`, or set its legend's `form` (5 in forms.html), and events that script
  fires aren't trusted (1 in pointer.html).
- **Polyfill gaps** (2 in values.html): it writes `min` and `max` attributes on inputs that lack them or go past the group's,
  and it sees changes to the group's attributes only when script next reads a value or yields.

## Where the polyfill differs from the spec

- It adds a `<span>` to the group, and `role`, `min`, `max`, and `disabled` attributes that a browser wouldn't.
- `input` and `change` events from a pointer aren't trusted, and neither are those of a pushed thumb. Those of the thumb a
  key moves are.
- Assistive technology hears each input's own minimum and maximum, not the ones its neighbors set.
- When an input's own `min` is below the group's, its steps are counted from the group's.
- Horizontal tracks only. Thumbs are always 16 pixels wide, and the group must have no padding.
- It doesn't draw tick marks for `list`, and `new HTMLRangeGroupElement()` returns an unknown element.
