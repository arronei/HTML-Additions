# Switch element polyfill

A working JavaScript implementation of [The Switch Element](../spec/index.bs). It exists to show that the spec's behavior
can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [switch-element.js](switch-element.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `<switch>` natively. |
| [demo.html](demo.html) | The polyfill demo: the spec's examples, running on the polyfill. To check a browser's own implementation, use the [native demo (no polyfill)](../demo/). |
| [figures.html](figures.html) | The spec's figures, drawn with the polyfill. [tools/switch-screenshots.mjs](../../tools/) makes the images from it. |
| [test.html](test.html) | Self-checking tests for what the polyfill does beyond the [conformance tests](../tests/). Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="switch-element.js"></script>

<label><switch name="wifi" checked></switch> Wi-Fi</label>
```

Load it in the `<head>`, so switches don't show up unstyled first. It watches the document, so switches added later work
without any setup.

## Run the tests

Open `test.html` in a browser. All 7 tests pass in Chrome. Of the 208 subtests of the conformance tests in
[tests/](../tests/), 141 pass with the polyfill. The other 67 are listed in [expected-failures.json](expected-failures.json), and
[REQUIREMENTS.md](../tests/REQUIREMENTS.md#expected-failures-with-the-polyfill) gives the reason for each. Run
`node tools/run-tests.mjs --polyfill switch-element` from the repository root.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 State | `stateOf`, `setOn`, `isDisabled` |
| 2.2 Activation | the `click` listeners, `finishClick`, and the `keydown` and `keyup` listeners |
| 2.3 Dragging | the `pointerdown` and `pointermove` listeners and `endDrag` |
| 2.4 Labels | `labeledControl`, `labelsOf` |
| 2.5 Forms | `formOwner` and the `formdata` and `reset` listeners |
| 2.6 DOM interface, 3 The parts of a switch | `interfaces`, `upgrade` |
| 4 Rendering | the `@layer` style sheet and `toNative` |
| 5 Accessibility mapping | `expose` |

## Where the polyfill differs from the spec

Each difference says what kind it is, and how many subtests fail for it. **Limit of script**: no script can do it.
**Polyfill gap**: script could do it, and the polyfill doesn't. **Polyfill bug**: the polyfill does something the spec rules out.

1. **Stand-ins in CSS.** `switch-position` is a registered custom property, `--switch-position`. The pseudo-classes are
   attributes, such as `data-switch-checked`, and `::slider-thumb` is `::before`. The polyfill rewrites the spec's names in
   `<style>` elements, `querySelector()`, `matches()`, and `closest()`, but not in linked style sheets, `style` attributes,
   or `getComputedStyle()`. For `::slider-thumb`, the selector has to say `switch`, as in `switch.small::slider-thumb`.
   Values aren't clamped, `revert` doesn't go back to the state, and `CSS.supports()` takes `switch-position()` where a number isn't valid.
   The interfaces can't be extended, and their setters don't run custom element reactions. (Polyfill gap, 10)
2. **Forms.** Switches come last in the form data, not in tree order, and they aren't in `form.elements`. Constraint
   validation (`setCustomValidity()` and the rest) isn't there. `labels` is a plain array, and the form owner that the parser gives
   is lost. (Polyfill gap, 10)
3. **Stopped clicks.** `input` and `change` fire when the click reaches `window`. If a page stops it on the way, they fire
   a moment later, after `click()` has returned. A click on a switch that isn't in the document does nothing. (Polyfill gap, 2) A
   listener that the page adds to `window` later can't cancel the click, and any event named `click` works, not only a
   `MouseEvent`. (Polyfill bug, 2)
4. **Timing.** New switches and changed attributes are seen a microtask late, and changed attributes only in the
   document. A clone copies the state only if the switch itself is cloned, not an element around it. (Polyfill gap, 3)
5. **Accessibility.** The role, state, and name are written as real attributes (`role`, `aria-checked`, `aria-disabled`,
   `aria-labelledby`, and `tabindex`), a label without an `id` gets one, and the parts get `aria-hidden`.
   (Polyfill gap, 1)
6. **Events.** `input` and `change` are dispatched by script, so their `isTrusted` is false. So is the `click` after a key
   press, a drag, or a click on a label. (Limit of script, 1) After a drag, it could let the browser's own `click` through. (Polyfill
   gap, 2)
7. **Text directly in a switch** is shown. CSS can't hide it, but script could move it out of sight. (Polyfill gap, 2)
8. **`accent-color`** is followed only where the browser's `AccentColor` follows it, as in Chrome 159. Other browsers weren't
   tried. (No subtest fails.)
9. **Touch in vertical writing.** `touch-action` is always the one for horizontal text, so on a touch screen the browser may
   scroll in place of dragging a vertical switch. (Polyfill gap, 1)
10. **State after a reload**, or after going back, isn't restored. (Polyfill gap, 1)
11. **Shadow trees.** Switches in shadow trees aren't found. (Polyfill gap, 1)
12. **Enter** skips image buttons when it looks for the default button, does nothing when that button is disabled, where
    Chrome's checkbox presses the next one, and submits a form that has no submit button. (Polyfill bug, 3)
13. **Where a drag starts.** It starts from the state, not from where the page's style or a running transition has the thumb, and
    it takes the thumb's travel to be the inner size of the switch minus the thumb, also in a switch that is drawn larger. (Polyfill bug, 8)
14. **The end of a drag.** Disabling or removing the switch, or changing its state from script, with a form reset, or with Space, doesn't end it. (Polyfill bug, 10)
15. **SVG.** The style rules also reach the children of SVG's `switch`. (Polyfill bug, 1)
16. **An older style sheet.** The spec's was corrected later. Here a thumb that comes first in the switch is drawn behind the sides, the sides are only as high as
    their text, and every `<on>` and `<off>` in a thumb is shown, not only the first. (Polyfill bug, 5)
17. **Drag and drop.** In a `draggable` element or in selected text, or with a picture in the thumb, the browser starts a drag and drop of its own,
    which cancels the drag of the thumb. (Polyfill gap, 4)
