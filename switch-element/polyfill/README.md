# Switch element polyfill

A working JavaScript implementation of [The Switch Element](../spec/index.bs). It exists to show that the spec's behavior
can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [switch-element.js](switch-element.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `<switch>` natively. |
| [demo.html](demo.html) | The spec's examples, running live. |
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

Open `test.html` in a browser. All 7 tests pass in Chrome. The conformance tests in [tests/](../tests/) also pass with the
polyfill, except the four listed in [expected-failures.json](expected-failures.json): run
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

1. **Stand-ins in CSS.** `switch-position` is a registered custom property, `--switch-position`. The pseudo-classes are
   attributes, such as `data-switch-checked`, and `::slider-thumb` is `::before`. The polyfill rewrites the spec's names in
   `<style>` elements, `querySelector()`, `matches()`, and `closest()`, but not in linked style sheets, `style` attributes,
   or `getComputedStyle()`. For `::slider-thumb`, the selector has to say `switch`, as in `switch.small::slider-thumb`.
2. **Forms.** Switches come last in the form data, not in tree order, and they aren't in `form.elements`. Constraint
   validation (`setCustomValidity()` and the rest) isn't there.
3. **Stopped clicks.** `input` and `change` fire when the click reaches `window`. If a page stops it on the way, they fire
   a moment later, after `click()` has returned.
4. **Timing.** New switches and changed attributes are seen a microtask late.
5. **Accessibility.** The role, state, and name are written as real attributes (`role`, `aria-checked`, `aria-disabled`,
   `aria-labelledby`, and `tabindex`), a label without an `id` gets one, and the parts get `aria-hidden`.
6. **Events.** `input` and `change` are dispatched by script, so their `isTrusted` is false. So is the `click` after a key
   press, a drag, or a click on a label.
7. **Text directly in a switch** is shown. CSS can't hide it.
8. **`accent-color`** isn't followed. The switch uses the system's accent color.
9. **Touch in vertical writing.** `touch-action` is always the one for horizontal text, so on a touch screen the browser may
   scroll in place of dragging a vertical switch.
10. **State after a reload** isn't restored.
11. **Shadow trees.** Switches in shadow trees aren't found.
