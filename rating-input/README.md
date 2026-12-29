# The `rating` input type

**Stage 0: Proposal.** [What the stages mean](../process/)

`<input type="rating">` is a row of symbols, stars by default, that the user picks a rating from with the mouse,
touch, or keyboard.

```html
<label>Your rating <input type="rating" name="stars" required></label>
<!-- the user clicks the fourth star; the form submits stars=4 -->

<input type="rating" name="stars" step="0.5" min="0.5">                     <!-- half stars -->
<input type="rating" aria-label="Average rating" readonly step="any" value="3.7"> <!-- a read-only average -->
```

- It starts with no rating, and its `value` is then the empty string. Clicking the current rating again, or pressing
  Delete or Backspace, clears it.
- The `clearable` attribute adds a small clear button after the last symbol. It shows only while there is a rating
  to clear, never on a read-only or disabled rating, and `::clear-icon` styles it. A click on it first fires a cancelable `beforeinput`, as every clear button does. The [clearable attribute](../clearable-attribute/)
  proposal gives the same attribute to text, date, file, and other inputs.
- `min`, `max`, and `step` default to 1, 5, and 1. `max` is the number of symbols, and `step="0.5"` gives half stars. Whole numbers are recommended but not required: for a finer scale, more symbols (`max="10"`) are easier to see, hit, and hear than halves. There is no limit on `max`, but every symbol is drawn in one row, so a long scale such as 1 to 100 belongs in `type="range"`.
- A browser without support shows a text box. `placeholder="1 to 5"`, `inputmode="numeric"`, and `pattern="[1-5]"` are allowed as hints for those browsers; a browser that draws the symbols ignores them.
- While a mouse or pen is over the symbols, the control draws the rating a click would pick, lighter than a picked one. The value, events, and what assistive technology reports do not change until the click. The `:preview` pseudo-class styles the preview, and `rating-preview: none` turns it off.
- A browser may also let the user drag across the symbols and pick the rating where the drag ends, but pages can't count on it. One that supports dragging with a finger claims movement along the row, with `touch-action: pan-block-axis`, and leaves the rest to scrolling.
- `autocomplete` takes `on` or `off`. With `off`, the browser doesn't put back an earlier rating when the page is reloaded.
- A form submits `stars=4`, or nothing when there is no rating, like a radio group. `required` fails until the user
  picks a rating.
- It's exposed as a radio group with one radio per rating, named "3 of 5" or by a `<datalist>` option's label.
- `::rating-symbol { content: "♥" }` changes the symbol, `accent-color` colors the filled part, and `color` the empty
  part. `::rating-fill` styles the filled part alone, for example with a symbol of its own: `☆` for empty and `★` for filled.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../tests/). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=rating-input), and the [patch file](patch/rating-input.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 23 automated checks read NOT SUPPORTED, the 1 check of behavior the feature mustn't change reads UNCHANGED, and the 25 checks by eye are disabled. |
| [Polyfill demo](polyfill/demo.html) | Try the feature in any browser. It runs the polyfill, so it doesn't say whether the browser implements the spec. |

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License and credit

You can use, change and share anything here under the [BSD 3-Clause License](../LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [The `rating` input type](https://github.com/arronei/HTML-Additions/tree/main/rating-input) by Arron Eicholz
