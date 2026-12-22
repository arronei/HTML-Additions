# `formatter` attribute polyfill

A working JavaScript implementation of [The Formatter Attribute](../spec/index.bs). It exists to show that the
spec's behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [formatter-attribute.js](formatter-attribute.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `formatter` natively. |
| [demo.html](demo.html) | The [polyfill demo](demo.html): the spec's examples, running live on the polyfill. Each form shows its submitted entries as you type. To check a browser's own implementation, use the [native demo (no polyfill)](../demo/). |
| [expected-failures.json](expected-failures.json) | The conformance tests' subtests that fail with the polyfill, each because of a difference below. |
| [test.html](test.html) | Self-checking tests for the normative behavior. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="formatter-attribute.js"></script>

<input type="tel" name="areaCode" maxlength="3" formatter="({value})">
<!-- the user types 206; the form submits areaCode=(206) -->
```

The script listens on `document`, so controls added later work without any setup.

## Run the tests

Open `test.html` in a browser, or run it headless:

```sh
chrome --headless=new --dump-dom formatter-attribute/polyfill/test.html | grep -E "PASS|FAIL"
```

All 11 tests pass in Chrome. Without the script tag, 10 fail. The blank-field test passes either way, because a
browser without support also submits an empty value.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 Formattable elements | `isFormattable` |
| 2.2.1 Transformations, 2.2.2 Parsing | `parsePlaceholder`, `parseFormatterTemplate` |
| 2.2.3 Formatting | `applyTransformation`, `formatValue` (which also reports unknown placeholders) |
| 2.3 Custom elements | the wrapped `customElements.define`, `attachInternals`, and `setFormValue` |
| 2.4 The IDL attributes | the `formatter` and `formattedValue` accessors |
| 3.1 Form submission | `entriesOf` and the `formdata` listener |

## Where the polyfill differs from the spec

Each difference is marked as a **limit of script** (script can't do it), a **polyfill gap** (script could, and the
polyfill doesn't yet), a **polyfill bug** (the polyfill does the wrong thing), or **allowed** (the spec leaves it to
the implementation). Differences 2, 4, and 9 each fail one conformance subtest, listed in
[expected-failures.json](expected-failures.json).

1. **Joined submission** (limit of script) has to work out which control each `FormData` entry came from. For a form-associated custom
   element the polyfill wraps `attachInternals()` and `setFormValue()` to keep a copy of the element's submission
   value, since script can't read it otherwise. A custom element that attached its internals before the polyfill
   loaded can't be followed, and a form that contains one is left unformatted, with a console warning. Load the
   polyfill before the page's custom elements are defined.
2. **`new FormData(form, submitter)`** (polyfill gap) can mismatch if the submitter's name is also used by a formatted control. The
   polyfill learns the submitter only from the `submit` event, which the `FormData` constructor doesn't fire. This is
   a limitation of this polyfill, not of script: it could wrap the `FormData` constructor to see its `submitter`
   argument. Real submissions, such as `requestSubmit(submitter)` or a click, aren't affected. The conformance tests'
   expected failure "a submitter that shares its name with a formatted control is not formatted" is this case.
3. **`static formattable`** (limit of script) is read when `customElements.define()` is called, as the spec says, but only for
   elements defined after the polyfill loaded.
4. **`textarea.formattedValue` with `wrap="hard"`** (limit of script) formats the value without the line breaks the
   browser adds when it submits. Script can see them only by constructing the form's entry list, which fires a
   `formdata` event and needs a named, enabled control in a form. The submitted value itself is right. The conformance
   tests' expected failure "textarea.formattedValue has the line breaks that wrap=hard adds, as the submitted value
   does" is this case.
5. **The console warning** (allowed) for an unknown placeholder is reported when a value is formatted, also by
   `formattedValue`, once for each value the attribute is given on an element. Setting the attribute to the value it
   already has reports nothing new. The warning gives the placeholder's text, and passes the element to
   `console.warn()` instead of naming it in the text.
6. **`pad` lengths** (allowed) above 16,777,216 are treated as an unknown placeholder. This is the polyfill's own limit: the
   spec lets a user agent refuse a length it can't support and gives no number.
7. **Form history and autofill** need nothing from the polyfill: the control's value is never changed, so the browser
   remembers what the user typed.
8. **Other polyfills that rewrite `FormData`** (limit of script), such as the collector polyfill, match entries to
   controls the same way. Combining them works when names aren't shared, but a control whose entry another polyfill
   removed can shift the matching for later controls with the same name.
9. **A hidden input named `_charset_` that has a `value` attribute** (polyfill bug) is treated as an ordinary hidden
   input, but the browser still submits the encoding's name for it, and the polyfill formats that:
   `<input type="hidden" name="_charset_" value="x" formatter="({value})">` sends `_charset_=(UTF-8)`. One with no
   `value` attribute is left alone, as the spec says. The conformance tests' expected failure "a hidden input named
   _charset_ with a value attribute never submits a formatted encoding name" is this case.

## Notes for browser engines

- **Transformations** run on the value as a string, after value sanitization, and never touch the control. Empty
  values return before any transformation runs.
- **`formattedValue`** calls the same "format a value" as submission, so the two can't drift apart.
- **Submission.** Only the entry values change in "construct the entry list": format the value where the entry is
  created. `FormData`, the `formdata` event, and navigation all pick it up. Nothing else about the control changes.
