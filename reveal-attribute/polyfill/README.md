# `reveal` attribute polyfill

A working JavaScript implementation of [The Reveal Attribute](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library, and it can't keep a revealed field a
password field, which is the main point of the spec. See [Where the polyfill differs](#where-the-polyfill-differs-from-the-spec).

| File | What it is |
| --- | --- |
| [reveal-attribute.js](reveal-attribute.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `reveal` natively. |
| [demo.html](demo.html) | The spec's examples, running live, with a log of `reveal` events. |
| [test.html](test.html) | Self-checking tests for what works without a click. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="reveal-attribute.js"></script>

<input type="password" name="password" autocomplete="current-password" reveal>
```

The script watches the document, so fields added later get a button without any setup. Style the button with
`input[reveal] + button`, since the polyfill can't support `::reveal`.

## Run the tests

Revealing needs a real click, which a page can't make for itself. So `test.html` checks the button, the IDL
attributes, and the refusals, and the conformance tests in [../tests/](../tests/) check revealing and hiding, with
real clicks from the test runner:

```sh
chrome --headless=new --virtual-time-budget=5000 --dump-dom reveal-attribute/polyfill/test.html | grep -E "PASS|FAIL"
node tools/run-tests.mjs --polyfill reveal-attribute
```

All 8 tests in `test.html` pass in Chrome. Without the script tag, 7 fail. The test that hiding a hidden password
fires no events passes either way.

With the polyfill, the conformance tests fail 3 of 33 subtests, all from items 1 and 2 below: `type.html`'s check of
the `type` attribute, and both tests in `css.html`.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.2 The revealed state | `revealedFields`, `canBeRevealed`, `revealThePassword`, `hideThePassword`, `queueARevealEventTask` |
| 2.3 The reveal button | `updateButton` |
| 2.4 Hiding the password again | the patched `value` setter, `checkEveryField`, the `MutationObserver`, and the `focusout`, `submit`, `reset`, and `visibilitychange` listeners |
| 2.5 Autofilled values | `isAutofilled`, and the `input` listener |
| 2.6 The IDL attributes | `reveal` and `revealed` getters and setters |
| 4 How revealing differs from changing the type | `unmask`, `mask` |

## Where the polyfill differs from the spec

1. **The type changes.** Script can't unmask a password field: Chrome ignores `-webkit-text-security: none` on one.
   So while a value shows, the field's `type` attribute is really `text`. The polyfill makes the `type` IDL
   attribute return `password` and turns off `spellcheck`, `autocapitalize`, and `autocorrect`, then restores them.
   But `[type=password]` stops matching, and password managers, input methods, and copy and paste treat the field
   as a text field until it hides again. This is what the spec is written to avoid.
2. **No CSS.** `::reveal` and `:revealed` can't be added from script. The button is a real `<button>` inserted
   right after the field, so it shows up in the DOM, takes its own tab stop, and is styled with `input[reveal] +
   button`. Its `aria-pressed` attribute says whether the value shows.
3. **Timing.** Adding or removing `reveal`, changing `type` with `setAttribute()`, disabling the field, or removing
   it hides the password a microtask late. `reveal` events fire from `setTimeout`.
4. **Missed changes.** `form.submit()` fires no `submit` event, so it doesn't hide the password. Neither does
   `setRangeText()`, nor `setAttribute('type', 'text')`, which looks like the polyfill's own change.
5. **Autofill.** The polyfill checks `:autofill` when the button is pressed and on `input` events. Autofill that
   fires no `input` event leaves the button enabled, though pressing it does nothing.
6. **Activation.** The `revealed` setter checks `navigator.userActivation.isActive`. Browsers without it can't
   reveal from script at all. The button ignores clicks that aren't trusted, so `button.click()` from script can't
   get around the check.
7. **Shadow roots.** The polyfill doesn't watch inside shadow roots.
8. **`onbeforereveal="…"` and `onreveal="…"`.** Only the IDL attributes work; the content attributes aren't
   compiled.

## Notes for browser engines

- **Rendering.** Revealing is a rendering change only. Keep the field in the Password state, with its own
  autofill, spelling, input method, and clipboard behavior. Don't implement it by switching the type internally.
- **The button.** Engines that already draw one, such as Edge's `::-ms-reveal`, can reuse it. It needs a toggle
  role, a pressed state, a localized name, and a keyboard way to press it. Focusing it must not count as the field
  losing focus.
- **Hiding.** Hook the focus update steps, the submit algorithm before the `submit` event, the visibility state
  change, and every place the value changes other than by user editing.
- **Autofill.** The engine already knows which values its autofill filled in and whether the user edited them,
  because it keeps those values from script until the user interacts. Reuse that state.
- **Events.** Reuse the popover `ToggleEvent` coalescing.
