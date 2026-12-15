# `enabledby` attribute polyfill

A working JavaScript implementation of [The Enabledby Attribute](../spec/index.bs). It exists to show that the
spec's behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [enabledby-attribute.js](enabledby-attribute.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `enabledby` natively. |
| [demo.html](demo.html) | The spec's examples, running live, with what each form would submit. |
| [test.html](test.html) | Self-checking tests for the normative behavior. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<head>
  <script src="enabledby-attribute.js"></script>
</head>

<label><input type="checkbox" id="ship-elsewhere"> Ship to a different address</label>
<fieldset enabledby="ship-elsewhere">
  <label>Street <input name="ship-street" required></label>
</fieldset>
```

Load it in the `<head>`, before the elements it hides, so they don't flash into view. It listens on `document` and
watches it for changes, so elements added later work without any setup.

In style sheets, write `[data-dormant]` where the spec says `:dormant`:

```css
/* Native: fieldset:dormant { … } */
fieldset[data-dormant] { display: block; opacity: 0.5; }
```

In script, `matches(':dormant')`, `closest(':dormant')`, and `querySelector(':dormant')` work as they are.

## Run the tests

Open `test.html` in a browser, or run it headless. The tests wait for timers, so give Chrome a time budget:

```sh
chrome --headless=new --virtual-time-budget=5000 --dump-dom enabledby-attribute/polyfill/test.html | grep -E "PASS|FAIL"
```

All 8 tests pass in Chrome. Without the script tag, all 8 fail.

The conformance tests in [../tests/](../tests/) pass with the polyfill too, except `:dormant is a valid selector`
(see 1 below): `node tools/run-tests.mjs --polyfill enabledby-attribute` gives 28 of 29.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 The content attribute | `controllingElement` |
| 2.2 The IDL attributes | `enabledBy` and `enabledByElement` getters and setters |
| 3.1 Dormant elements | `isDormant`, `isOn`, `disabledWithoutDormancy` |
| 3.2 Changes to disabled form controls | `updateDormancy`, which adds and removes `disabled`, and the patched `disabled` IDL attributes |
| 3.3 The `:dormant` pseudo-class | `[data-dormant]`, the injected `<style>`, and `dormantSelector` |
| 3.4 Focus | `moveFocusOutOfDormantSubtrees` |

## Where the polyfill differs from the spec

1. **`:dormant` in style sheets.** Script can't add a pseudo-class, so the polyfill sets `data-dormant` on dormant
   elements. Style sheets have to use `[data-dormant]`, and `CSS.supports('selector(:dormant)')` is false. Selectors
   passed to `matches`, `closest`, `querySelector`, and `querySelectorAll` are rewritten.
2. **The `disabled` attribute.** The spec disables dormant controls without an attribute. The polyfill adds
   `disabled` to each control, and to the dormant element if it is one, and removes it later. The `disabled` IDL
   attribute hides this, but `hasAttribute('disabled')` and `[disabled]` selectors see it. A `disabled` attribute the
   author sets on a control while it's dormant is kept.
3. **The user agent style sheet.** The hiding rule is an author style sheet at the start of `<head>`, with zero
   specificity, so any author rule that sets `display` wins, as it would over the real rule. A `!important` author
   rule behaves differently.
4. **Timing.** Clicks, typing, and setting `checked`, `value`, `selectedIndex`, `selected`, or `disabled` from
   script update at once. Inserting or removing elements, and changing attributes, update a microtask late. A form
   reset updates a task late.
5. **Focus** moves as soon as dormancy changes, not in the next rendering update.
6. **Element reflection.** After `enabledByElement` is set, setting the attribute to `""` with `setAttribute` keeps
   the element instead of forgetting it.
7. **Shadow roots and form-associated custom elements.** The polyfill doesn't look inside shadow roots, and doesn't
   disable form-associated custom elements.

## Notes for browser engines

- **Dormancy** is derived state, like `:checked`. Cache it per element and invalidate on changes to the controlling
  element's checkedness, selectedness, value, or disabled state, on `id` and `enabledby` changes, and on tree changes.
  The path argument in "is dormant" only matters for cycles, which are rare; a depth limit gives the same result.
- **Disabling.** Hook into the existing "disabled" check for form controls, which already walks ancestors for
  `fieldset[disabled]`. A dormant ancestor is one more reason, with no first-`legend` exception.
- **Hiding** is one rule in the user agent style sheet, so authors can override it.
- **Focus** fits next to the focus fixup rule in "update the rendering".
- **Accessibility.** Expose the controlling element's relation to its dependents, as `aria-controls` does.
