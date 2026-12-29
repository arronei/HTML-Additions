# `type=rating` polyfill

A working JavaScript implementation of [The Rating Input Type](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [rating-input.js](rating-input.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `type=rating` natively. |
| [demo.html](demo.html) | The polyfill demo: the spec's examples, running live. To check a browser's own implementation, use the [native demo (no polyfill)](../demo/). |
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

All 14 tests pass in Chrome. Without the script tag, all 14 fail. The conformance tests in [tests/](../tests/) run
with the polyfill: `node tools/run-tests.mjs --polyfill rating-input`, from the repository root. 175 of 242 pass; see
[Expected failures in the conformance tests](#expected-failures-in-the-conformance-tests).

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
| 3.3 Styling the preview | `preview` and `--rating-preview`; the lighter drawing in `drawTheSymbols` |
| 3.4 The `::clear-icon` pseudo-element | `--rating-clear-icon`, read by `drawTheSymbols` |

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

1. **Styling.** There is no `::rating-symbol`, `::rating-fill`, or `::clear-icon`. `--rating-symbol` and `--rating-clear-icon` take text only, not `url()` images, and the
   drawing reads the input's `color`, `accent-color`, font, and `--rating-symbol` only when it redraws: on a value or
   attribute change, a form reset, page load, and a color scheme change. Inline `style` changes and `:hover` or
   `:focus` styles don't redraw it. An `auto` accent color is drawn gold, and forced colors mode isn't handled.
   A preview's filled part is drawn lighter, but `:preview` can't be matched, so a preview can't be restyled, and
   `--rating-preview: none` stands in for the `rating-preview` property. The empty part of a preview isn't lighter.
   Dragging, and so claiming a finger's movement, isn't supported.
2. **Timing.** Ratings added to the page, and changes to `min`, `max`, `step`, or the `value` attribute, are seen a
   microtask late. A form reset is sanitized and redrawn a task late.
3. **The dirty value flag.** Snapping an out-of-range `value` attribute, such as `value="9"`, sets the value through
   the `value` setter, which marks it dirty. Later changes to the attribute don't show until the form is reset.
4. **Events.** `input` and `change` are dispatched by script, so their `isTrusted` is false. So is that of the clear button's `beforeinput`.
5. **Accessibility.** The radios aren't children of the group in the accessibility tree, and a screen reader's browse
   mode finds them at the end of the page. "of" in "3 of 5" isn't localized.
6. **Parsing.** `min`, `max`, and `step` must be valid floating-point numbers; HTML's parser would also take
   `" 3"` or `"3abc"`. More than 1000 ratings are cut off.
7. **Other gaps.** Ratings inside shadow roots aren't watched, and IME composition can't be canceled.
   `stepUp()` and `stepDown()` use a simpler algorithm than HTML's: from no rating, `stepDown()` picks the minimum instead of doing nothing,
   and `stepUp()` counts from 0 instead of picking the minimum, so with `min="0.5"` it picks 1.5.
8. **No dragging.** The spec lets a browser pick a rating by dragging across the symbols. The polyfill doesn't:
   a press released on another symbol is a click where it was released.
9. **Placeholder.** The polyfill hides a `placeholder`, but the browser still uses it as the accessible name of a
   rating that has no label, which the spec rules out. Give the rating a label.
10. **Text field leftovers.** `pattern`, `minlength`, `maxlength`, `dirname`, `:placeholder-shown`, and the text selection members still work as on a text
   field.
11. **Geometry.** Vertical writing modes aren't supported. In a box of another shape than the row, the symbols are centered in it at their own
   proportions, so they don't share the whole box. With padding, clicks are measured from the wrong edge.
12. **Entry order.** When an unrated rating has the same name as another field, the empty entry that is dropped can be the other
   field's, so the order of what is submitted changes.

### Expected failures in the conformance tests

`node tools/run-tests.mjs --polyfill rating-input`: 175 of 242 subtests pass, and the 67 in
[expected-failures.json](expected-failures.json) fail for these reasons (the polyfill was not changed):

- **Limit of script** (1): clearable.html "the clear button's events are trusted". Only the browser can fire a trusted `beforeinput`, and no
  script call makes it do so for a click.
- **Polyfill gaps** (60: script could, the polyfill doesn't):
  - `:preview`, `rating-preview`, `::rating-symbol`, `::rating-fill`, `::clear-icon`, and `:clearable` don't exist (46: 11 in styling.html, 1 in clearable.html, all 13 in preview.html,
    all 5 in rating-fill.html, 2 in dragging.html, 2 in pointer.html, and 12 reftests). A script would have to parse the page's style sheets itself, replace
    `matches()`, `CSS.supports()`, `getComputedStyle()`, and `cssRules`, and draw from the result. The reference model in
    [REQUIREMENTS.md](../tests/REQUIREMENTS.md#mutation-check) does all of that but
    `cssRules`, so it isn't impossible, but it isn't worth doing in a polyfill. The variables `--rating-symbol`, `--rating-clear-icon`, and
    `--rating-preview` stand in.
  - Attributes and members of a text input that don't apply to a rating still work (5): idl.html "the text selection members don't apply",
    "pattern, minlength, and maxlength are ignored", "a placeholder is reflected, but not shown", and "dirname doesn't apply";
    accessibility.html "a placeholder is a hint for other user agents, and does not name a rating".
  - No vertical writing modes (4): the 3 pointer.html "in writing-mode: …" subtests and reftests/fill-vertical.html.
  - The dirty value flag, timing, and parsing (4): value.html "snapping the value after min, max, or step changes doesn't make it dirty", "the
    value follows the value attribute, also after the attribute was sanitized, until it is changed", and "min, max, and step are parsed with the
    rules for parsing floating-point number values"; submission.html "a form reset sanitizes the value attribute" (it does, a task late).
  - keyboard.html "input and change are trusted" (1): in Chromium, `document.execCommand("insertText")` and then `blur()` fire a trusted
    `input` and `change`, at the cost of extra focus events.
- **Polyfill bugs** (6, wrong):
  - value.html "stepUp() from no rating picks a minimum other than 1" (with `min="0.5"` it picks 1.5) and "stepDown() from no rating leaves no
    rating" (it picks the minimum).
  - submission.html "only unrated ratings are skipped, also when other fields have the same name": it drops the first empty
    entry of that name, which can be another field's, so the order changes.
  - pointer.html "the symbols share the content box equally, whatever its size": in a box of another shape the symbols are letterboxed.
  - pointer.html "a click in the padding, outside the row of symbols, changes nothing": it counts the padding twice, so the row is misplaced.
  - reftests/preview-lighter.html: only the filled part of a preview is lighter. (The test also needs `::rating-symbol`.)

## Notes for browser engines

- **Values.** Reuse the Range state: the same `min`, `max`, and `step` handling, and the same rule that an out-of-range
  value is snapped rather than reported, except that the empty string is a valid value.
- **Accessibility.** Build the radios in the user agent shadow tree, so they are real children of the group, and
  expose the checked one as focused while the input has focus, as a `<select>` does with its selected option.
- **Rendering.** `::rating-symbol` is a part-like pseudo-element, like `::file-selector-button`. Draw each symbol
  twice, side by side: once clipped to its empty part, and once, with `::rating-fill` inside it, clipped to its filled part.
