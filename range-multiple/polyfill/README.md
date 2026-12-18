# Range inputs with two thumbs: polyfill

A working JavaScript implementation of [Range Inputs with Two Thumbs](../spec/index.bs). It exists to show that the
spec's behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [range-multiple.js](range-multiple.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `values` natively. |
| [demo.html](demo.html) | The spec's examples, running live: a price filter with its submitted value, an age range, `values` set from script, and right to left. |
| [test.html](test.html) | Self-checking tests for the normative behavior. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="range-multiple.js"></script>

<label>Price
  <input type="range" name="price" min="0" max="200" step="5" value="20,80" multiple>
</label>
```

The script listens on `document` and watches it for changes, so range inputs added later work without any setup.

## How it works

The input itself is the low thumb. The polyfill adds a second range input, the high thumb, right after it, and lays it
over the first. The high thumb ignores the pointer, has no form owner, and isn't in `form.elements`. The polyfill
handles pointer input on the input itself, picks the nearer thumb, and moves it. Each thumb handles its own keys,
and the polyfill keeps them from crossing and fires the high thumb's events at the input.

It also restyles multiple ranges, with zero specificity so page styles win: 16px round thumbs, and a track that
shows the selected part between them.

## Run the tests

Open `test.html` in a browser, or run it headless. The tests wait for timers, so give Chrome a time budget:

```sh
chrome --headless=new --virtual-time-budget=5000 --dump-dom range-multiple/polyfill/test.html | grep -E "PASS|FAIL"
```

All 7 tests pass in Chrome. Without the script tag, all 7 fail. The conformance tests in [../tests/](../tests/)
also pass with the polyfill: run `node tools/run-tests.mjs --polyfill range-multiple` from the repository root.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 Multiple ranges | `isMultipleRange` |
| 2.2 The value | `sanitize`, `clampARangeNumber`, `state` |
| 2.3 Changes to attributes | `state` (re-sanitizes on every read), `forget`, the patched `multiple` setter, the `MutationObserver` |
| 3.1 The `values` attribute | `values` getter and setter |
| 3.2 Other IDL members | the patched `value` and `valueAsNumber` |
| 3.3 Stepping a thumb | `stepper`, behind the patched `stepUp()` and `stepDown()` |
| 4.1 Focus | the high thumb, inserted right after the input by `update` |
| 4.2 Keyboard, 4.4 Events | `onUserChange` |
| 4.3 Pointer | the `pointerdown` listener, `valueAt` |
| 5 Form submission | the `formdata` and `reset` listeners |
| 6 Rendering and styling | the injected style sheet, `update`, `position` |
| 8 Accessibility | `nameOf` |

## For later: a minimum gap

The spec's "For later" section describes a `mingap` attribute, and keeps its design under Alternate proposals. The
polyfill still has that design (`minimumGap`, `highestLowValue`, `lowestHighValue`, the `minGap` accessor, and the
"number that changed gives way" rule in `sanitize`), switched off. A page turns it on by setting
`window.rangeGapPolyfill = true` before the script loads, as [demo.html](demo.html) and
[../tests/mingap.html](../tests/mingap.html) do.

## Where the polyfill differs from the spec

1. **Two elements.** The high thumb is a separate `<input>`, so while it has focus, `document.activeElement` is that
   element, the input gets `blur`, and `querySelectorAll('input')` and `fieldset.elements` find it.
2. **Events from the high thumb** are copies the polyfill fires at the input, so their `isTrusted` is false.
3. **Accessibility.** The input stays one slider named by its label, so the low thumb isn't named "low" and
   there is no group. The high thumb is named after the label, plus "high". Neither thumb's `aria-valuemin` or
   `aria-valuemax` follows the other thumb.
4. **Styling.** `::slider-thumb()` and `::slider-fill` can't be polyfilled. The polyfill sets `--range-low` and
   `--range-high`, from 0 to 1, in the input's `style` attribute to draw the selected track. It doesn't draw `list`
   tick marks.
   The high thumb is a real input, so `input[data-range-high]:focus-visible` stands in for
   `::slider-thumb(high):focus-visible`, and `:focus-visible` on the input itself for the low thumb. The polyfill does nothing for a
   one-thumb range, so `::slider-thumb:hover` there has no stand-in.
5. **Pointer mapping** assumes 16px thumbs and a horizontal control. A page that resizes the thumbs, or a vertical
   writing mode, gets pointer positions that are off.
6. **Layout.** The high thumb is placed again when the input or the window resizes. A layout change that moves the
   input without resizing it leaves the high thumb behind until the next change to the value.
7. **Timing.** Attribute changes are seen at once when script reads the value, but the thumbs are drawn a microtask
   later. Removing `multiple` with `removeAttribute()`, rather than the `multiple` IDL attribute, before the value
   was ever read gives the single range's default value instead of the low value. Form reset redraws the thumbs a
   task later.
8. **Form submission** puts the value in place of the input's own entry, found by name and low number in tree
   order. Another control with the same name and value just before it would be replaced instead.
9. **Shadow roots.** The polyfill doesn't watch inside shadow roots.

## Notes for browser engines

- **Thumbs as focusable areas.** Each thumb is a focusable area anchored to the input, like the parts of a date
  control. Focus stays on the input element; the engine tracks which thumb is active.
- **Reuse the single range.** Clamping, stepping, keys, and rendering are the single range's, applied to each
  thumb, with the other thumb's value as a limit.
- **Accessibility.** Expose the input as a group with two slider children, following the ARIA multi-thumb slider
  pattern.
- **No change to submission.** The value is already the string to submit.
