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

All 10 tests in `test.html` pass in Chrome. Without the script tag, 9 fail. The test that hiding a hidden password
fires no events passes either way.

With the polyfill, the conformance tests fail 53 of 194 subtests. Each is listed, with why, in
[Expected failures in the conformance tests](#expected-failures-in-the-conformance-tests).

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.2 Masked text fields | `isMaskedTextField`, `isObscuredField`, the `data-reveal-masked` marker and its style rule, and the `copy` and `cut` listeners |
| 2.3 The revealed state | `revealedFields`, `canBeRevealed`, `revealThePassword`, `hideThePassword`, `queueARevealEventTask` |
| 2.4 The reveal button | `updateButton` |
| 2.5 Hiding the password again | the patched `value` and `type` setters, `checkEveryField`, the `MutationObserver`, and the `focusout`, `submit`, `reset`, and `visibilitychange` listeners |
| 2.6 Autofilled values | `isAutofilled`, and the `input` listener |
| 2.7 The IDL attributes | `reveal` and `revealed` getters and setters, and `warn` |
| 4 How revealing differs from changing the type | `unmask`, `mask` |

## Where the polyfill differs from the spec

1. **The type changes.** Script can't unmask a password field: Chrome ignores `-webkit-text-security: none` on one.
   So while a value shows, the field's `type` attribute is really `text`. The polyfill makes the `type` IDL
   attribute return `password` and turns off `spellcheck`, `autocapitalize`, and `autocorrect`, then restores them.
   But `[type=password]` stops matching, and password managers and input methods treat the field as a text field
   until it hides again. This is what the spec is written to avoid. The polyfill does cancel `copy` and `cut` on the
   field while the value shows.
2. **No CSS.** `::reveal` and `:revealed` can't be added from script. The button is a real `<button>` inserted
   right after the field, so it shows up in the DOM, takes its own tab stop, and is styled with `input[reveal] +
   button`. Its `aria-pressed` attribute says whether the value shows. Because it is an element of its own, focusing
   it makes it `document.activeElement` and fires `blur` at the field, where the spec's button is a part of the field
   and does neither. The value still stays as it is. Shift+Tab from the button puts the caret back where it was,
   except in an email field, whose selection script can't read, so the browser selects its whole value.
3. **Timing.** Adding or removing `reveal`, changing `type` with `setAttribute()`, disabling the field, or removing
   it hides the password a microtask late. `reveal` events fire from `setTimeout`. Setting the `reveal` IDL attribute
   to false is late too, although the polyfill defines that setter and could hide the password in it at once.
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
9. **Untrusted events.** `beforereveal` and `reveal` are dispatched by script, so their `isTrusted` is `false`.
10. **Moving a field.** A revealed field that is moved to another place in the document (removed and inserted again
    in one task) stays revealed: by the time the mutation observer runs, the field is connected again.
11. **The `value` attribute.** Changing the `value` attribute of a field the user hasn't edited changes its value,
    but the polyfill doesn't watch that attribute, so the password stays revealed.
12. **Web IDL.** `reveal` and `revealed` have no brand checks (their getters and setters don't throw on other
    objects), and `onbeforereveal` and `onreveal` are defined on `HTMLElement`, `Document`, and `window`, not on
    `SVGElement` and `MathMLElement`.
13. **A type in the same state.** `setAttribute('type', 'PASSWORD')` on a revealed field hides it, though the field
    stays in the Password state. So does writing `type` on a revealed masked text field in a way that keeps it in the
    Text state (`TEXT`, an unknown keyword, or removing the attribute): the polyfill hides whenever `type` is
    written, and the spec only when its state changes.

14. **Masked text fields.** A text field with `reveal` is masked with `-webkit-text-security: disc`, through a
    `data-reveal-masked` attribute that the polyfill sets a microtask after the field appears, so the value can show
    for a moment first. The rule is `!important`, but a page's own `!important` rule could still unmask it, which the
    spec forbids: an `!important` `-webkit-text-security: none` in the field's style attribute does. The polyfill could
    set that declaration on the field itself, and doesn't. Spell checking and form history aren't changed. The button
    is named "Show value".
15. **`masked-character`.** Not polyfilled; the masking character is always the browser's disc.
16. **A user agent's own button.** The polyfill never adds a button to a field without `reveal`.

## Expected failures in the conformance tests

`node tools/run-tests.mjs --polyfill reveal-attribute` runs [the conformance tests](../tests/) against the polyfill.
The 53 subtests in [expected-failures.json](expected-failures.json) fail for these reasons:

- **Limit of script** (38; script can't do it at all):
  - masked.html ":revealed matches a revealed masked text field" and "a reveal button hidden with ::reveal { display:
    none } is not a tab stop", and examples.html "the example that hides every reveal button": script can't add a
    pseudo-class or a pseudo-element (difference 2).
  - masked.html, the 12 `masked-character` subtests ("masked-character takes auto, the shape keywords, or a string, and
    has no value that unmasks", "masked-character is auto at first and is inherited", "a masked-character string that
    is not one visible character behaves as auto", "masked-character chooses the character that is drawn", "the
    computed value of masked-character is the specified keyword or string", "masked-character chooses the character of
    a masked text field too", "masked-character does not mask a field that is not obscured", "a revealed field with
    masked-character shows its value as plain text", "a masked-character string of one grapheme cluster made of several
    code points is one character", "a masked-character string of white space or of a character that draws nothing
    behaves as auto", "the heart keyword draws U+2665, as the string does", "masked-character animates discretely"),
    and examples.html "the masked-character example": script can't add a CSS property (difference 15).
  - masked.html "pressing Tab in a field with reveal moves to its reveal button: activeElement is still the field, no
    blur fires, and the password stays as it is": the polyfill's button is an element of its own, so it becomes
    `activeElement` and the field gets a `blur`; script can't make a focusable part of an `input` (difference 2).
    For the same reason, masked.html "pasting while the reveal button has the focus fires a paste event at the field and
    inserts nothing" (the event is fired at the polyfill's button), and "calling focus() on the field …" and "pressing
    the pointer on the field's text moves the focus from its reveal button to its text".
  - css.html, all 8 subtests ("::reveal and :revealed are supported selectors", ":revealed matches while the password
    shows", ":revealed matches only input elements whose revealed state is true", ":revealed stops matching when the
    user agent hides the password again", "author rules with :revealed apply while the password shows", "the spec's
    CSS examples are valid style rules", "user action pseudo-classes can follow ::reveal", "author rules with ::reveal
    style the reveal button, as seen by getComputedStyle()"): script can't add a pseudo-class or a pseudo-element to
    the selector parser (difference 2).
  - events.html "beforereveal and reveal fired by the user agent are trusted": events made by script aren't trusted
    (difference 9).
  - type.html "the type content attribute stays \"password\"" and "revealing changes no attribute and nothing else in
    the DOM": script can't unmask a password field, so the field is really a text field while the password shows, with `spellcheck`,
    `autocapitalize`, and `autocorrect` set (difference 1).
  - hiding.html "the password hides at once when …, and reveal fires" for the `reveal` attribute removed, the `type`
    content attribute set or removed, the field disabled, a fieldset around it disabled, the field removed, and its form
    removed (7): script has no synchronous hook for DOM mutations, so the
    mutation observer hides the password a microtask late (difference 3). A polyfill could patch some setters, but
    not every way the DOM can change.
- **Polyfill gaps** (13; script could, the polyfill doesn't):
  - masked.html "an !important rule or an !important inline style cannot switch the masking off": the polyfill's
    masking rule is in a style sheet, and an `!important` declaration in the field's style attribute beats it
    (difference 14).
  - hiding.html "the password hides at once when the reveal IDL attribute is set to false, and reveal fires": the
    polyfill's own `reveal` setter could hide the password at once, but leaves it to the mutation observer
    (difference 3).
  - hiding.html "the password hides at once when the type content attribute is set to text, and reveal fires":
    `setAttribute('type', 'text')` looks like the polyfill's own change (difference 4).
  - hiding.html "the password hides at once when the form is submitted with submit(), which fires no submit event, and
    reveal fires", "hiding when the form is submitted with submit() fires beforereveal while the password still shows,
    then reveal", and "when submit() skips the submit event, the password hides before formdata listeners run":
    `form.submit()` isn't patched (difference 4).
  - hiding.html "the password hides at once when setRangeText() changes the value, and reveal fires": `setRangeText()`
    isn't patched (difference 4).
  - hiding.html "the password hides at once when the field is moved to another place in the document, and reveal
    fires" (difference 10).
  - hiding.html "the password hides at once when the value attribute changes the value of a field the user hasn't
    edited, and reveal fires" (difference 11).
  - hiding.html "the password hides when focus leaves a field in a shadow tree": the `focusout` listener on the
    document sees the shadow host, not the field (difference 7).
  - idl.html "reveal and revealed are Web IDL attributes of HTMLInputElement only" and "onbeforereveal and onreveal are
    on SVG and MathML elements too, through GlobalEventHandlers" (difference 12).
  - idl.html "the onbeforereveal and onreveal content attributes are event handlers" (difference 8).
- **Polyfill bugs** (2; wrong):
  - hiding.html "setting the type attribute to \"PASSWORD\", the Password state in another case, leaves the password
    revealed": `setAttribute('type', 'PASSWORD')` on a revealed field hides it (difference 13).
    The polyfill could compare the new type with `password` case-insensitively.
  - masked.html "a type attribute that keeps a masked text field in the Text state leaves it revealed":
    `setAttribute('type', 'TEXT')`, an unknown keyword, and removing the attribute hide a revealed masked text field
    (difference 13). The polyfill could compare the `type` IDL attribute before and after the change.

## Notes for browser engines

- **Rendering.** Revealing is a rendering change only. Keep the field in the Password state, with its own
  autofill, spelling, input method, and clipboard behavior. Don't implement it by switching the type internally.
- **The button.** Engines that already draw one, such as Edge's `::-ms-reveal`, can reuse it. It needs a toggle
  role, a pressed state, and a localized name. On a field with `reveal` it is a tab stop straight after the field.
  Focusing it must not count as the field losing focus.
- **Masked text fields.** `reveal` on a text-like field masks it with the same painting path as a password field,
  keyed on the element, not on a CSS property, so no style can unmask it. `masked-character` only replaces the
  character that path draws.
- **The warning.** A refused `revealed = true` reports a console warning and doesn't throw.
- **Hiding.** Hook the focus update steps, the submit algorithm before the `submit` event, the visibility state
  change, and every place the value changes other than by user editing.
- **Autofill.** The engine already knows which values its autofill filled in and whether the user edited them,
  because it keeps those values from script until the user interacts. Reuse that state.
- **Events.** Reuse the popover `ToggleEvent` coalescing.
