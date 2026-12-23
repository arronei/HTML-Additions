# `<collector>` element polyfill

A working JavaScript implementation of [The Collector Element](../spec/index.bs). It exists to show that the
spec's behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [collector-element.js](collector-element.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser has `HTMLCollectorElement` natively. |
| [demo.html](demo.html) | The polyfill demo: the spec's examples, running live on the polyfill. Each form shows the collector's value, its validity, and the submitted entries as you type. To check a browser's own implementation, with no polyfill, use the [native demo](../demo/). |
| [test.html](test.html) | Self-checking tests for the normative behavior. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="collector-element.js"></script>

<label for="phone">Phone number</label>
<collector id="phone" name="phone" required formatter="({areaCode}) {centralOfficeCode}-{lineNumber}">
  (<input type="tel" name="areaCode" maxlength="3">)
  <input type="tel" name="centralOfficeCode" maxlength="3"> -
  <input type="tel" name="lineNumber" maxlength="4">
</collector>
<!-- submits phone=(206) 555-0123 -->
```

For a collector with the `linked` attribute, also load the
[link attribute polyfill](../../linked-form-controls/polyfill/), which supplies the editing behavior:

```html
<script src="collector-element.js"></script>
<script src="../../linked-form-controls/polyfill/link-attribute.js"></script>
```

The script watches the whole document, so collectors added later work without any setup. Style errors with both
the real pseudo-class and the polyfill's attribute, in separate rules:

```css
collector:user-invalid { outline: 2px solid crimson; }
collector[data-user-invalid] { outline: 2px solid crimson; }
```

## Run the tests

Open `test.html` in a browser, or run it headless:

```sh
chrome --headless=new --dump-dom collector-element/polyfill/test.html | grep -E "PASS|FAIL"
```

All 11 tests pass in Chrome. Without the script tags, all 11 fail.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.2 Collectable elements | `isCollectable`, `collectorOwner`, `formOwner`, `candidateControls` |
| 2.3 The `formatter` attribute | `parseCollectorFormatter` |
| 2.4 Collected controls | `collectedControls`, `isCollectedControl`, `collectedValue`, `isEmpty`, `isComplete` |
| 2.5 The collector's value | `collectorValue`, `warnAboutUnmatchedPlaceholders` |
| 2.6 Linked collectors | `window.collectorPolyfill`, and `collectorGroup` in the link attribute polyfill |
| 2.7 The DOM interface | `HTMLCollectorElement`, `upgrade`, and the `createElement` wrapper |
| 3.1–3.3 Constraints, problem control, validation message | `computeState` |
| 3.4–3.5 Reporting and form validation | `refreshAll`, `reportValidity`, the `setCustomValidity`/`checkValidity`/`reportValidity` wrappers, and the `invalid` listener |
| 3.6 User validity | `hasUserValidity` and `computeState` |
| 4 Form submission | `entryCount` and the `formdata` listener |
| 5 Changes to HTML (disabled, labels) | `isCollectorDisabled`, `syncDisabled`, and the label `click` listener |
| 6 Accessibility | `reflectState` |

## Where the polyfill differs from the spec

Each difference is marked as a **limit of script** (script can't do it), a **polyfill gap** (script could, and the
polyfill doesn't yet), or a **polyfill bug** (the polyfill does the wrong thing). Most are marked `TODO:` in the
code. Run against the polyfill, 156 of the 183 conformance subtests pass; the 27 that fail are listed in
[expected-failures.json](expected-failures.json), and each one is named below with the difference that causes it:
5 are limits of script, 21 are polyfill gaps, and 1 is a polyfill bug. A difference is called a limit only where no
script could do better; for each gap, a scratch copy of the polyfill with the wrapper named below passes the
subtests. [The tests' README](../tests/README.md#with-the-polyfill) has the same list as a table.

1. **Validity through the pieces** (limit of script). An unknown element can't take part in form validation, so the
   polyfill calls `setCustomValidity()` on the collector's problem control with the collector's message. The browser
   then reports that message and focuses that control. While a collector is invalid, its problem control matches
   `:invalid` and its `validity` shows a custom error, even if the piece is fine on its own. Calling
   `checkValidity()` or `reportValidity()` on the piece directly still checks only the piece. Expected failures:
   validation.html "each collected control keeps its own validity while the collector is invalid", and
   pseudo-classes.html "a form and a fieldset are :invalid while their collector is", which also checks that each
   piece is valid on its own (it stops earlier, at difference 3).
2. **A required collector with no focusable pieces** (polyfill gap) has no problem control to carry the message,
   so the form's own validation passes and native form submission isn't blocked. The polyfill already wraps the
   form's `checkValidity()`, `reportValidity()`, and `requestSubmit()`; it could answer false there, and cancel the
   `submit` event, for such a collector. Expected failure: validation.html
   "a collector with no focusable piece has no problem control: nothing is focused, and it still blocks submission".
3. **Pseudo-classes** can't match an unknown element. The polyfill sets `data-invalid`, `data-user-invalid`, and
   `data-user-valid` instead, along with `role="group"`, `aria-required`, `aria-invalid`, and an `aria-label` copied
   from `<label for>`. User validity needs `:user-valid` support in the browser.
   - In a style sheet this is a **limit of script**: use the attributes in selectors. Expected failures:
     pseudo-classes.html "the styling example: collector:user-invalid outlines the collector and shows the message
     after it" and "styles that use :user-invalid and :user-valid follow focus moving into and out of the collector".
   - In script it is a **polyfill gap**: `matches()`, `closest()`, and `querySelector()` could be wrapped to answer
     `:valid`, `:invalid`, `:required`, `:optional`, `:enabled`, `:disabled`, `:user-valid`, and `:user-invalid` for
     a collector from the same state. Expected failures: the other 10 subtests of pseudo-classes.html (one of them,
     "a form and a fieldset are :invalid while their collector is", would then stop at difference 1), and in
     disabled.html "a collector in a disabled fieldset is disabled, unless it is in the fieldset's first legend" and
     "only the first legend child of a disabled fieldset exempts a collector", which check that the collector itself
     matches `:disabled` or `:enabled`. disabled.html "a disabled collector disables the controls inside it" stops
     here too, and would then stop at difference 10.
4. **Linked collectors need a second script.** `linked` does
   nothing unless the link attribute polyfill is loaded too. That polyfill's own differences apply, such as
   untrusted events and its stand-in for the user setting, `<html data-link-auto-advance="off">`.
5. **The console warning** (polyfill gap) for an unmatched placeholder is given when the polyfill next refreshes, not
   when the value is read.
6. **Upgrading parsed collectors.** Collectors created with `document.createElement()` are upgraded at once.
   Parsed ones are upgraded on the next refresh, which is a microtask after they're inserted. For the page's own
   parser that is a **limit of script**: script can't run while the parser inserts an element. For markup that
   script parses, with `innerHTML` and the like, it is a **polyfill gap**: those setters could be wrapped. Expected
   failure: interface.html "collector elements are HTMLCollectorElements", which uses `innerHTML`.
7. **Upgrading other collectors** (polyfill gap). A collector made by `createElementNS()`, `cloneNode()`, or
   `importNode()` is an `HTMLUnknownElement` until it is inserted and the polyfill refreshes, and collectors inside
   shadow roots aren't upgraded at all. The polyfill could wrap those methods and `attachShadow()`. Expected
   failures: interface.html "a collector element made by createElementNS() or cloneNode() is an
   HTMLCollectorElement; one in another namespace is not", and collected-controls.html "a collector in a shadow tree
   collects the controls of its own tree, and not the slotted ones".
8. **Staying current** (limit of script). The polyfill refreshes on `input`, `change`, focus, click, and key events,
   on form `checkValidity()`, `reportValidity()`, and `requestSubmit()`, and when relevant attributes change. A value
   set by script with nothing else happening isn't seen until the next of those, but reading any of the collector's
   own properties is always up to date.
9. **`labels`** (polyfill gap) is a frozen array, not a `NodeList`, and a `label`'s `control` is never the
   collector: the browser decides which elements are labelable. A `label` that wraps a collector therefore labels
   the first control inside it. The polyfill could wrap the `control` getter of `HTMLLabelElement` and the `labels`
   getters, and get a real `NodeList` from `querySelectorAll()`. Expected failures: interface.html "a collector is labelable", and labels.html "a
   label that wraps a collector labels the collector, not its first piece".
10. **Disabled collectors** (limit of script) set `disabled` on their descendant controls, which script can see.
    Expected failure: disabled.html "a disabled collector disables the controls inside it", which checks that the
    controls' own attributes are unchanged (it stops earlier, at difference 3).
11. **A form-associated custom element in a disabled collector** (polyfill gap) is not disabled: the polyfill sets
    `disabled` on `input`, `select`, `textarea`, and `button` descendants only. Expected failure: disabled.html "a
    disabled collector disables a form-associated custom element inside it".
12. **A collector inside a disabled collector** (polyfill bug). The inner collector, which has no `disabled`
    attribute of its own, turns the `disabled` property of its controls back off, so they are enabled although an
    ancestor collector is disabled. Authors must not nest collectors, so only the tests meet this. Expected failure:
    disabled.html "a disabled collector has no legend exception, and disables controls in a collector inside it".
13. **`form.elements` and `fieldset.elements`** (polyfill gap) don't include the collector, by index or by name.
    The polyfill could wrap the two `elements` getters to return a `Proxy` around the browser's list that adds the
    collectors, with `form.length` and a property on the form for each named collector. Expected failures: interface.html "a collector is a listed form-associated element" and "a collector is
    reachable by name from its form, and is in fieldset.elements".
14. **Joined submission** (polyfill gap) has to work out which control each `FormData` entry came from. Forms that
    contain form-associated custom elements are left alone, with a console warning: every control in them is
    submitted on its own, and the collector submits nothing. The formatter attribute's polyfill shows a way to do
    it, by wrapping `attachInternals()` and `setFormValue()`. Expected failure: collected-controls.html "a
    form-associated custom element inside a collector is not collectable, and is submitted on its own".
15. **The "incomplete" message** (polyfill gap) isn't localized.
16. **Performance.** Every refresh scans all collectors in the document. That's fine for forms. Cache per event if a
    page has thousands of collectors.

## Notes for browser engines

- **Validity.** The collector is a listed, submittable element whose flags are its own constraints ORed with its
  enabled collected controls' flags. Recompute lazily when a descendant control's value or validity changes, or when
  the subtree or the `formatter` attribute changes.
- **Form validation.** Skip collected controls in "statically validate the constraints", and report the collector at
  its problem control. No `invalid` event fires at the pieces.
- **Submission.** Two steps change in "construct the entry list": skip collected controls, and add the collector's
  entry. `FormData`, the `formdata` event, and navigation all pick it up.
- **Accessibility.** Map the collector to `group`, and expose its required and invalid states and its error message.
