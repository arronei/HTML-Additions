# `type=rating` polyfill

A working JavaScript implementation of [The Rating Input Type](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [rating-input.js](rating-input.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `type=rating` natively. |
| [demo.html](demo.html) | The spec's examples, running live. |
| [test.html](test.html) | Self-checking tests for what the polyfill does beyond the [conformance tests](../tests/). Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="rating-input.js"></script>

<label>Your rating <input type="rating" name="stars"></label>
```

The script listens on `document` and watches it for changes, so ratings added later work without any setup. To change
the symbol, set `--rating-symbol` where the spec uses `::rating-symbol`:

```css
input[type=rating].love { accent-color: crimson; --rating-symbol: "♥"; } /* spec: .love::rating-symbol { content: "♥"; } */
```

## Run the tests

Open `test.html` in a browser, or run it headless:

```sh
chrome --headless=new --virtual-time-budget=5000 --dump-dom rating-input/polyfill/test.html | grep -E "PASS|FAIL"
```

All 14 tests pass in Chrome. Without the script tag, all 14 fail. The conformance tests in [tests/](../tests/) also
pass with the polyfill, except the three listed in [expected-failures.json](expected-failures.json): run
`node tools/run-tests.mjs --polyfill rating-input` from the repository root.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 Values | `minimum`, `maximum`, `step`, `symbolCount`, `ratingValues`, `snapARating`, `sanitize`, and `update`, which re-snaps the value |
| 2.2 User interaction | `setTheRating`; the `keydown`, `beforeinput`, `mousedown`, and `click` listeners; `pickedAt`; `preview` and the `pointermove`, `pointerout`, and `pointercancel` listeners; `drawnBox` |
| 2.3 The `clearable` attribute | `hasClearButton`, `clearButtonShown`, `slotCount`, and the slot check in the `click` listener |
| 2.4 Form submission and constraint validation | the `formdata` listener; `required` is the text input's own |
| 2.5 Content attributes, IDL members, and events | the patched `type`, `value`, `valueAsNumber`, `stepUp()`, and `stepDown()`, and `clearable` |
| 2.6 Accessibility mapping | `exposeTheRadios`, `radioName`, and the radio `click` listener |
| 3.1 Rendering | `drawTheSymbols` and the `:where()` style sheet |
| 3.2 The `::rating-symbol` pseudo-element | `--rating-symbol`, read by `drawTheSymbols` |
| 3.3 The `::clear-icon` pseudo-element | `--rating-clear-icon`, read by `drawTheSymbols` |

## How it works

A browser without support makes `<input type="rating">` a text input. The polyfill keeps it a text input, so focus,
labels, `required`, `readonly`, `disabled`, and reset keep working, and changes what script can't reach:

- **Drawing.** The symbols are an SVG image in the input's `background-image`, redrawn when the value changes. The
  text is transparent.
- **Input.** It handles the keys and clicks the spec lists, and cancels typing, pasting, and dropping.
- **Accessibility.** The input gets `role="radiogroup"`. An `<input>` can't have children in the accessibility tree,
  so the radios are visually hidden `<span role="radio">`s at the end of the document, and the input points at the
  checked one with `aria-activedescendant`. Kept next to the input, they would add to a wrapping `<label>`'s name.

## Where the polyfill differs from the spec

1. **Styling.** There is no `::rating-symbol` or `::clear-icon`. `--rating-symbol` and `--rating-clear-icon` take text only, not `url()` images, and the
   drawing reads the input's `color`, `accent-color`, font, and `--rating-symbol` only when it redraws: on a value or
   attribute change, a form reset, page load, and a color scheme change. Inline `style` changes and `:hover` or
   `:focus` styles don't redraw it. An `auto` accent color is drawn gold, and forced colors mode isn't handled.
   A preview's filled part is drawn lighter, but `:preview` can't be matched, so a preview can't be restyled, and
   `--rating-preview: none` stands in for the `rating-preview` property. These are two of the expected failures.
   Dragging, and so claiming a finger's movement, isn't supported.
2. **Timing.** Ratings added to the page, and changes to `min`, `max`, `step`, or the `value` attribute, are seen a
   microtask late. A form reset is redrawn a task late.
3. **The dirty value flag.** Snapping an out-of-range `value` attribute, such as `value="9"`, sets the value through
   the `value` setter, which marks it dirty. Later changes to the attribute don't show until the form is reset.
4. **Events.** `input` and `change` are dispatched by script, so their `isTrusted` is false.
5. **Accessibility.** The radios aren't children of the group in the accessibility tree, and a screen reader's browse
   mode finds them at the end of the page. "of" in "3 of 5" isn't localized.
6. **Parsing.** `min`, `max`, and `step` must be valid floating-point numbers; HTML's parser would also take
   `" 3"` or `"3abc"`. More than 1000 ratings are cut off.
7. **Other gaps.** Ratings inside shadow roots aren't watched, IME composition can't be canceled, and
   `stepUp()` and `stepDown()` use a simpler algorithm than HTML's that gives the same results for ratings.
8. **No dragging.** The spec lets a browser pick a rating by dragging across the symbols. The polyfill doesn't:
   a press released on another symbol is a click where it was released.
9. **Placeholder.** The polyfill hides a `placeholder`, but the browser still uses it as the accessible name of a
   rating that has no label, which the spec rules out. Give the rating a label.

## Notes for browser engines

- **Values.** Reuse the Range state: the same `min`, `max`, and `step` handling, and the same rule that an out-of-range
  value is snapped rather than reported, except that the empty string is a valid value.
- **Accessibility.** Build the radios in the user agent shadow tree, so they are real children of the group, and
  expose the checked one as focused while the input has focus, as a `<select>` does with its selected option.
- **Rendering.** `::rating-symbol` is a part-like pseudo-element, like `::file-selector-button`. Draw each symbol
  twice, the second time clipped to its filled fraction.
