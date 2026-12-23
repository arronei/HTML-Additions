# Toggle buttons polyfill

A working JavaScript implementation of [Toggle Buttons](../spec/index.bs). It exists to show that the spec's behavior
can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [toggle-button.js](toggle-button.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `toggle` natively. |
| [demo.html](demo.html) | The spec's examples, running live. |
| [test.html](test.html) | Self-checking tests for what the polyfill does beyond the [conformance tests](../tests/). Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="toggle-button.js"></script>

<button type="button" toggle>Mute</button>
```

The script listens on `window` and watches the document for changes, so buttons added later work without any setup.

## Run the tests

Open `test.html` in a browser. All 6 tests pass in Chrome. The conformance tests in [tests/](../tests/) also pass with the
polyfill, except the five listed in [expected-failures.json](expected-failures.json): run
`node tools/run-tests.mjs --polyfill toggle-button` from the repository root.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2 The `toggle` attribute | `TOGGLE` and `isToggleButton` |
| 3 The `pressed` attribute | `state` and `setState` |
| 3.1 Toggling | `toggle`, `controlsBuiltInTarget`, and the `click` listener |
| 3.2 Groups | `others`, `releaseOthers`, and `handle` |
| 3.3 Forms | `remember` and the `formdata` and `reset` listeners |
| 3.4 IDL attributes | the accessors made with `define` |
| 4 Rendering | the `@layer` style sheet |
| 5 Accessibility mapping | `expose` |

## Where the polyfill differs from the spec

1. **Stopped clicks.** The button toggles in a `click` listener on `window`, so a page that calls `stopPropagation()` on
   the click stops the toggle. A click listener on `window` that was added after the polyfill's sees the new state.
2. **No `type`.** The browser still takes a toggle button without a `type` for a submit button. The polyfill cancels the
   click, so the form isn't sent, but Enter in a text field can press such a button, it takes part in constraint
   validation, and a `commandfor` on it in a form does nothing. Write `type="button"`.
3. **Order.** Toggle buttons come last in the form data, not in tree order.
4. **Timing.** New buttons, and states set with `setAttribute()`, are seen a microtask late, so two buttons in a group can
   both be pressed until then. The `pressed` IDL attribute works at once.
5. **Accessibility.** The state is exposed by writing a real `aria-pressed` attribute.
6. **Events.** `input` and `change` are dispatched by script, so their `isTrusted` is false.
7. **Shadow trees.** A button in an open shadow tree toggles, but changes the page makes to its attributes aren't watched,
   its `aria-pressed` is missing until the first click, and the default style doesn't reach it.
