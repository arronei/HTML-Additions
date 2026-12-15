# `matchvalue` attribute polyfill

A working JavaScript implementation of [The Matchvalue Attribute](../spec/index.bs). It exists to show that the
spec's behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [matchvalue-attribute.js](matchvalue-attribute.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `matchvalue` natively. |
| [demo.html](demo.html) | The spec's examples, running live. Each form shows the confirmation field's validity as you type. |
| [test.html](test.html) | Self-checking tests for the normative behavior. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="matchvalue-attribute.js"></script>

<input type="password" id="pw" name="password" autocomplete="new-password">
<input type="password" matchvalue="pw" autocomplete="new-password">
<!-- the second field is invalid until both values are equal -->
```

The script listens on `document` and watches it for changes, so controls added later work without any setup.

## Run the tests

Open `test.html` in a browser, or run it headless:

```sh
chrome --headless=new --dump-dom matchvalue-attribute/polyfill/test.html | grep -E "PASS|FAIL"
```

All 7 tests pass in Chrome. Without the script tag, all 7 fail.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 The content attribute | `isMatchableElement` |
| 2.2 The matched control | `getTheAttrAssociatedElement`, `matchedControl` |
| 2.3 The IDL attributes | `matchValue` and `matchValueElement` getters and setters |
| 3.1 Suffering from a value mismatch | `isSufferingFromValueMismatch` |
| 3.2 The `valueMismatch` flag | `update`, the `valueMismatch` and `customError` getters, the patched `setCustomValidity` |
| 3.3 Keeping validity current | `updateAll`, the `input`, `change`, and `reset` listeners, the patched `value` setter, the `MutationObserver` |

## Where the polyfill differs from the spec

1. **The browser sees a custom error.** A mismatch is applied as a custom validity message, so the browser's own
   validation blocks submission, shows the message, and matches `:invalid`. The polyfill patches
   `validity.customError` and `setCustomValidity()` so that scripts still see the two apart, but the browser's
   developer tools, and code that reads `ElementInternals`, see a custom error.
2. **Timing.** Typing, autofill, `value` from script, and reading `validity`, `validationMessage`, `willValidate`,
   `checkValidity()`, `reportValidity()`, and the form's `checkValidity()`, `reportValidity()`, and `requestSubmit()`
   update the state at once. Changing an ID, a `type`, or the `matchvalue` attribute, or adding and removing controls,
   updates `:invalid` after a microtask. `setRangeText()` updates it at the next read.
3. **Shadow trees.** Matching controls inside shadow roots update only when they are read or edited.
4. **Setting the attribute to `""`.** In HTML, setting the attribute always forgets an element set through
   `matchValueElement`. The polyfill can't see that synchronously, so setting the attribute to `""` keeps the element.
5. **Autofill.** Whether a password manager fills both fields is up to the browser. A polyfill can't change it.

## Notes for browser engines

- **Validity.** Add a validity state next to "suffering from a pattern mismatch". It reads two values, so the
  matching control's `:valid`/`:invalid` style has to be invalidated when the matched control's value changes, and
  when the ID lookup changes. Engines that already track `list` or `form` ID references can reuse that.
- **Messages.** The default message is the only new string.
- **Autofill.** Password managers can use `matchvalue` instead of label heuristics to find the confirmation field.
