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
- A browser without support shows a text box. `placeholder="1 to 5"` is allowed as a hint for those browsers; a browser that draws the symbols ignores it.
- While a mouse or pen is over the symbols, the control draws the rating a click would pick. The value, events, and what assistive technology reports do not change until the click. A browser may also let the user drag across the symbols and pick the rating where the drag ends, but pages can't count on it.
- A form submits `stars=4`, or nothing when there is no rating, like a radio group. `required` fails until the user
  picks a rating.
- It's exposed as a radio group with one radio per rating, named "3 of 5" or by a `<datalist>` option's label.
- `::rating-symbol { content: "♥" }` changes the symbol, `accent-color` colors the filled part, and `color` the empty
  part.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [polyfill/](polyfill/) | A working JavaScript implementation, a live demo, tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format. See [Tests](../#tests). |

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
