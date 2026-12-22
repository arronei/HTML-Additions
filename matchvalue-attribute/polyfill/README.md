# `matchvalue` attribute polyfill

A working JavaScript implementation of [The Matchvalue Attribute](../spec/index.bs). It exists to show that the
spec's behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [matchvalue-attribute.js](matchvalue-attribute.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `matchvalue` natively. |
| [demo.html](demo.html) | The [polyfill demo](demo.html): the spec's examples (confirm password, confirm email, type the name to confirm), running live on the polyfill. Each form shows the confirmation field's validity as you type. To check a browser's own implementation, use the [native demo (no polyfill)](../demo/). |
| [expected-failures.json](expected-failures.json) | The conformance tests' subtests that fail with the polyfill, each because of a difference below. |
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
   update the state at once. Changing an ID, a `type`, the `matchvalue` attribute, or the `value` attribute of a
   control whose value isn't dirty, or adding and removing controls, updates `:invalid` after a microtask: a script
   sees those changes only through a `MutationObserver`, so this is a real limit. The spec defines the state at every
   moment, so the tests' "at once" subtests for these changes are expected failures; their "by the next frame"
   counterparts pass.
   Two more are gaps in this polyfill, not limits of a script: resetting a form updates `:invalid` in a task after the
   `reset` event, so not yet when `reset()` returns (wrapping `reset()` would fix that for script), and
   `setRangeText()` fires no event, so it updates only at the next read (it can be wrapped like the `value` setter; see
   the `TODO`). Their "at once" subtests are expected failures. A reset has a "by the second frame" subtest, which
   passes; `setRangeText()` has none.
3. **Shadow trees.** Matching controls inside shadow roots update only when they are read or edited, so their
   `:invalid` doesn't follow a change to their matched control, and the tests' shadow-tree "at once" subtest is an
   expected failure with no "by the next frame" counterpart. This is partly a gap: the polyfill could track matching
   controls in shadow roots (wrapping `attachShadow()`) and update them when a value changes; a shadow root the parser
   creates (declarative shadow DOM) is out of its reach, and ID or tree changes inside a shadow root would still be a
   microtask late.
4. **Setting the attribute to `""`.** In HTML, setting the attribute always forgets an element set through
   `matchValueElement`. The polyfill keeps the element while the attribute is `""`, so setting it to `""` again keeps
   the element. This is a gap, not a limit: a `MutationObserver` does report an attribute set to the value it already
   has, and `setAttribute()` can be wrapped, so the polyfill could forget the element (a microtask late through the
   observer, at once through the wrapper).
5. **Autofill.** Whether a password manager fills both fields is up to the browser. A polyfill can't change it.
6. **The message never names the other field.** The spec lets a browser name the matched control in the message,
   from its accessible name ("This doesn't match New password."), and doesn't require it. The polyfill always says
   "Please enter the same value again.", which conforms, so the three subtests of the tests'
   `validation-message.optional.html` are expected failures. This is a gap in optional behavior, not a limit: a script
   can read the matched control's `labels`.

## Notes for browser engines

- **Validity.** Add a validity state next to "suffering from a pattern mismatch". It reads two values, so the
  matching control's `:valid`/`:invalid` style has to be invalidated when the matched control's value changes, and
  when the ID lookup changes. Engines that already track `list` or `form` ID references can reuse that.
- **Messages.** The default message is the only new string. A second one that names the matched control ("This
  doesn't match New password.") is optional; an engine that adds it must use the plain message when the matched
  control has no accessible name, and read the name when the message is asked for, not cache it.
- **Autofill.** Password managers can use `matchvalue` instead of label heuristics to find the confirmation field.
