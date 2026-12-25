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

All 9 tests pass in Chrome. Without the script tag, all 9 fail.

The conformance tests in [../tests/](../tests/) pass with the polyfill too, except the 29 subtests listed in
[expected-failures.json](expected-failures.json): `node tools/run-tests.mjs --polyfill enabledby-attribute` gives 97 of
126. Each is a **limit of script** (impossible in JavaScript), a **polyfill gap** (possible, not done), or a **polyfill
bug** (wrong); the differences below say which. 5 are limits of script, 22 polyfill gaps, and 2 polyfill bugs
(differences 6 and 11).

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 The content attribute | `controllingElement` |
| 2.2 The IDL attributes | `enabledBy` and `enabledByElement` getters and setters |
| 3.1 Dormant elements | `isDormant`, `isOn`, `disabledWithoutDormancy` |
| 3.2 Changes to disabled form controls | `updateDormancy`, which adds and removes `disabled`, and the patched `disabled` IDL attributes |
| 3.3 The `:dormant` pseudo-class | `[data-dormant]`, the injected `<style>`, and `dormantSelector` |
| 3.4 The `dormantchange` event | `queueDormancyReport`, `reported`, the `ondormantchange` property |
| 3.5 Focus | `moveFocusOutOfDormantSubtrees` |

## Where the polyfill differs from the spec

1. **`:dormant` in style sheets.** *Limit of script.* Script can't add a pseudo-class, so the polyfill sets
   `data-dormant` on dormant elements. Style sheets have to use `[data-dormant]`, and `CSS.supports('selector(:dormant)')`
   is false. Selectors passed to `matches`, `closest`, `querySelector`, and `querySelectorAll` are rewritten. Fails
   forms.html ":dormant is a valid selector" and rendering.html ":dormant works in style sheets, as in the spec's
   examples".
2. **The `disabled` attribute.** *Limit of script.* The spec disables dormant controls without an attribute. The
   polyfill adds `disabled` to each control, and to the dormant element if it is one, and removes it later. The
   `disabled` IDL attribute hides this, but `hasAttribute('disabled')` and `[disabled]` selectors see it. A `disabled`
   attribute the author sets on a control while it's dormant is kept. Fails forms.html "dormancy doesn't add the
   disabled content attribute".
3. **The user agent style sheet.** *Limit of script.* The hiding rule is an author style sheet at the start of
   `<head>`, with zero specificity, so any author rule that sets `display` wins, as it would over the real rule. A
   `!important` author rule behaves differently, and `display: revert` rolls back past the polyfill's rule instead of
   to it. Fails rendering.html "the rule is in the user agent style sheet: display: revert gives display: none".
4. **Timing.** Clicks, typing, and setting `checked`, `value`, `selectedIndex`, `selected`, or `disabled` from
   script update at once. Inserting or removing elements, and changing attributes (`enabledby`, `id`, `type`,
   `checked`, `selected`, `disabled`), update a microtask late, when the `MutationObserver` runs. *A polyfill gap*:
   script can't hear of these changes sooner, but it doesn't need to, because dormancy is only seen through
   `matches()`, `closest()`, `querySelector()`, `querySelectorAll()`, `getComputedStyle()`, and the like. The patched
   selector functions, and a patched `getComputedStyle()`, could take the observer's pending records and update first;
   a copy of the polyfill that does that passes all six. Fails six live-updates.html subtests, "dormancy changes at
   once when …". A form reset updates a task late: *a polyfill gap* too, as it could wrap
   `HTMLFormElement.prototype.reset()`. Fails live-updates.html "resetting the form updates dormancy by the time
   reset() returns".
5. **Focus** moves as soon as dormancy changes, not in the next rendering update. *A polyfill gap*: a
   `ResizeObserver` callback runs after animation frame callbacks and before the focus fixup step, so a script could
   move focus there. Because focus moves at once, it also moves before `dormantchange` fires, where the spec reports
   first. Fails focus.html "focus moves in the rendering update, not at once, and fires a focus event" and events.html
   "dormantchange fires before focus moves to the controlling element".
6. **Element reflection.** *A polyfill bug*, marked `TODO` in the source. After `enabledByElement` is set, setting
   the attribute to `""` with `setAttribute` keeps the element instead of forgetting it, against element reflection; a
   `MutationObserver` sees that change, and the setters can be wrapped. Fails idl.html "setting the content attribute to the empty string also forgets the element set
   through enabledByElement".
7. **Shadow roots and form-associated custom elements.** The polyfill doesn't look inside shadow roots, and doesn't
   disable form-associated custom elements. *Polyfill gaps*: it could observe open shadow roots (closed ones would
   still be a limit) and set `disabled` on form-associated custom elements as on other controls. Fails trees.html "an
   ID is looked up in the element's own tree: …", "enabledByElement can name a controlling element in a
   shadow-including ancestor's tree", "disabling follows the DOM tree, not the flat tree: …", and "a controlling element
   in a dormant host's shadow tree stays on", focus.html "focus moves to the controlling element when both it and the
   dormant section are in a shadow tree", and forms.html "a form-associated custom element in a dormant subtree is
   disabled" and "formDisabledCallback is called when a form-associated custom element enters and leaves a dormant
   subtree".
8. **Trees that aren't connected.** *A polyfill gap.* The polyfill only updates the document; an element in a
   detached tree never gets `data-dormant`. No script is told when such a tree changes, but the patched `matches()`
   could work out dormancy on demand for the element it is called on, in any tree. Fails trees.html "in a tree that
   isn't connected, the ID is looked up in that tree, and dormancy applies there too".
9. **Frames.** *A polyfill gap.* The polyfill runs only in the document that loads it, so a frame's document has no
   `:dormant` and no focus step unless the frame loads the polyfill too; the polyfill could also install itself in
   same-origin frames as they load. Fails focus.html "focus moves out of a dormant subtree in a same-origin frame too"
   and events.html "dormantchange fires in a same-origin frame too".
10. **The event handler, and when the event fires.** *Polyfill gaps.* `dormantchange` fires and the
    `ondormantchange` property works on HTML elements, but an `ondormantchange="…"` attribute in markup isn't
    compiled (script could compile it), and the property isn't on `Document`, `Window`, `SVGElement`, or
    `MathMLElement`, which also include `GlobalEventHandlers`. The event is reported from an animation frame callback
    of the polyfill's own, so it can fire before the page's later animation frame callbacks, where the spec's step
    runs after all of them; a `ResizeObserver` callback runs at the right point. Fails events.html "the ondormantchange
    content attribute is an event handler content attribute", "ondormantchange is on every interface that includes
    GlobalEventHandlers", and "dormantchange fires in the rendering update: not at once, not in a microtask, and after
    animation frame callbacks".
11. **Forgetting the reported state.** *A polyfill bug.* The spec sets an element's reported dormancy to null when
    its `enabledby` attribute is removed. The polyfill does that when its `MutationObserver` runs, and only if the
    attribute is still missing then, so an attribute that is removed and added again in one task keeps the old state
    and a `dormantchange` event fires for the difference. Wrapping `removeAttribute()` and the other ways to remove an
    attribute would fix it. Fails events.html "removing the attribute and adding it again before the next frame fires
    nothing".
12. **A trusted event.** *Limit of script.* The polyfill dispatches `dormantchange` itself, so its `isTrusted` is
    false. Fails events.html "dormantchange is fired by the user agent, so it is trusted".

## Notes for browser engines

- **Dormancy** is derived state, like `:checked`. Cache it per element and invalidate on changes to the controlling
  element's checkedness, selectedness, value, or disabled state, on `id` and `enabledby` changes, and on tree changes.
  The path argument in "is dormant" only matters for cycles, which are rare; a depth limit gives the same result.
- **Disabling.** Hook into the existing "disabled" check for form controls, which already walks ancestors for
  `fieldset[disabled]`. A dormant ancestor is one more reason, with no first-`legend` exception.
- **Hiding** is one rule in the user agent style sheet, so authors can override it.
- **Focus** fits next to the focus fixup rule in "update the rendering".
- **Accessibility.** Expose the controlling element's relation to its dependents, as `aria-controls` does.
