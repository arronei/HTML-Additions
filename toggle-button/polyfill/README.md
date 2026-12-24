# Toggle buttons polyfill

A working JavaScript implementation of [Toggle Buttons](../spec/index.bs). It exists to show that the spec's behavior
can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [toggle-button.js](toggle-button.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `toggle` natively. |
| [demo.html](demo.html) | The polyfill demo: the spec's examples, running live on the polyfill. To check a browser's own implementation, use the [native demo](../demo/). |
| [test.html](test.html) | Self-checking tests for what the polyfill does beyond the [conformance tests](../tests/). Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="toggle-button.js"></script>

<button type="button" toggle>Mute</button>
```

The script listens on `window` and watches the document for changes, so buttons added later work without any setup.

## Run the tests

Open `test.html` in a browser. All 6 tests pass in Chrome. Of the 110 conformance subtests in [tests/](../tests/), 88 pass with
the polyfill. The other 22 are listed in [expected-failures.json](expected-failures.json), and each has a reason in the
[differences](#where-the-polyfill-differs-from-the-spec) below. Run `node tools/run-tests.mjs --polyfill toggle-button` from
the repository root.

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

Each difference that fails a conformance test says which kind it is: a *limit of script* (impossible in JavaScript), a
*polyfill gap* (possible, not done), or a *polyfill bug* (wrong).

1. **Stopped clicks.** *A polyfill gap.* The button toggles in a `click` listener on `window`, so a page that calls
   `stopPropagation()` on the click stops the toggle. A click listener on `window` that was added after the polyfill's sees the
   new state, and can't cancel the change. A click on a button that isn't in the document, or is in a frame
   that doesn't load the polyfill, never gets there, so it doesn't toggle. Wrapping `click()` and `dispatchEvent()`, and moving the listener to the end, would do it. Fails toggle.html
   "stopping the click's propagation does not stop the toggle", "canceling the click anywhere on its path keeps the state",
   "a button that isn't connected toggles, and fires no events", and "a button in the document of a removed frame does not
   toggle", which toggles it in the frame first.
2. **No `type`.** *A polyfill gap.* The browser still takes a toggle button without a `type` for a submit button. The polyfill
   cancels the click, so the form isn't sent, but Enter in a text field can press such a button, it takes part in constraint
   validation, its `type` property is "submit", and a `commandfor` or `popovertarget` on it in a form does nothing. The polyfill could set `type="button"` on it, which the page
   would see. Write `type="button"`. Fails toggle.html "the command of a toggle button without a type fires in a form", "the
   popover of a toggle button without a type opens in a form", and "the user can close a popover with the toggle button that
   opened it, without a type in a form", and forms.html "a toggle button with no type is not the default
   button", "a toggle button is barred from constraint validation", "a toggle button with no type is not a submit button
   anywhere", "the type IDL attribute of a toggle button with no type is "button"", and "a custom error on a toggle button does not
   block its form".
3. **Order.** *A polyfill gap.* Toggle buttons come last in the form data, not in tree order. The `formdata` listener could
   rebuild the list. Fails forms.html "toggle buttons are submitted in tree order with the other controls".
4. **Timing.** *A polyfill gap.* New buttons, and states set with `setAttribute()`, are seen a microtask late, so two buttons in
   a group can both be pressed until then. The `pressed` IDL attribute works at once. The methods that change attributes and the
   tree could be wrapped. Fails groups.html "setting the content attribute releases the others at once" and "a pressed button
   that joins a group gives way at once".
5. **Accessibility.** The state is exposed by writing a real `aria-pressed` attribute.
6. **Events.** *A limit of script.* `input` and `change` are dispatched by script, so their `isTrusted` is false. Fails toggle.html "input and
   change are trusted".
7. **Shadow trees.** A button in an open shadow tree toggles, but changes the page makes to its attributes aren't watched,
   its `aria-pressed` is missing until the first click, and the default style doesn't reach it.
8. **Other trees.** *A polyfill gap.* Markup and attributes in a tree that isn't in the document aren't watched, so two buttons of
   a group can both be pressed there. Fails groups.html "a group works in a tree that isn't in the document".
9. **The form owner.** *A polyfill gap.* When a form is removed or its `id` changes, a button with a `form` attribute can join another group
   without a change of its own. The polyfill doesn't notice. Fails groups.html "a pressed button that joins because its form owner changes, with no change to the button, gives
   way" and "of several buttons that join when their forms are removed, the first in tree order stays pressed".
10. **Click events that aren't clicks.** *A polyfill bug.* `dispatchEvent(new Event('click'))` toggles the button. Only a `MouseEvent`
    should. Fails toggle.html "a click event that is not a MouseEvent does not toggle".
11. **Events on a removed button.** *A polyfill bug.* If a `click` listener removes the button, the polyfill still fires `input` and
    `change` at it. The spec fires neither at a button that isn't connected. Fails toggle.html "a button that a click listener
    removes toggles, and fires no events".
12. **The order of a reset.** *A polyfill bug.* The polyfill resets the buttons in tree order. The spec does those that go back to pressed
    first, so that a mixed button in the same group isn't released after it is restored. Fails forms.html "a reset restores a
    mixed button of a group, wherever it is in the tree".
