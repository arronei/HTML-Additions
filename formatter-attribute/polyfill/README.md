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

All 6 tests pass in Chrome. Without the script tag, 5 fail. The blank-field test passes either way, because a browser
without support also submits an empty value.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 Formattable elements | `isFormattable` |
| 2.2 The content attribute | `parseFormatterTemplate`, `formatValue` |
| 2.3 The IDL attribute | `formatter` getter and setter |
| 3.1 Form submission | `entryCount` and the `formdata` listener |

## Where the polyfill differs from the spec

1. **Joined submission** has to work out which control each `FormData` entry came from. Forms that contain
   form-associated custom elements are left unformatted, with a console warning: a custom element's number of
   entries can't be known from outside, so this is a limit of script. The conformance tests' expected failure
   "controls in a form with a form-associated custom element are still formatted" is this case.
2. **`new FormData(form, submitter)`** can mismatch if the submitter's name is also used by a formatted control. The
   polyfill learns the submitter only from the `submit` event, which the `FormData` constructor doesn't fire. This is
   a limitation of this polyfill, not of script: it could wrap the `FormData` constructor to see its `submitter`
   argument. Real submissions, such as `requestSubmit(submitter)` or a click, aren't affected. The conformance tests'
   expected failure "a submitter that shares its name with a formatted control is not formatted" is this case.
3. **Bug: no Web IDL brand checks.** The `formatter` getter and setter work on any element: the
   `HTMLInputElement.prototype` getter called on a `select`, `textarea`, or `div` returns its `formatter` attribute,
   and the setter sets one, where Web IDL requires a `TypeError`. This is a polyfill bug, not a limit of script:
   an `instanceof` guard in each accessor (`HTMLInputElement` or `HTMLSelectElement`, the prototype the accessor is
   on) would fix it. The conformance tests' expected failures "the HTMLInputElement formatter getter and setter throw
   a TypeError on an object that isn't an HTMLInputElement" and the same for `HTMLSelectElement` are this bug.
4. **Other polyfills that rewrite `FormData`**, such as the collector polyfill, match entries to controls the same
   way. Combining them works when names aren't shared, but a control whose entry another polyfill removed can shift
   the matching for later controls with the same name.

## Notes for browser engines

- **Submission.** Only the entry values change in "construct the entry list": format the value where the entry is
  created. `FormData`, the `formdata` event, and navigation all pick it up. Nothing else about the control changes.
