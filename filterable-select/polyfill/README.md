# Filterable select polyfill

A JavaScript implementation of [Filterable Select](../spec/index.bs). It exists to show that the spec's behavior can be built
and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [filterable-select.js](filterable-select.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser has `HTMLSelectFilterElement`. |
| [demo.html](demo.html) | The polyfill demo: the spec's examples, running live on the polyfill. |

## What the browser needs

Base appearance for `<select>`, which the polyfill adds to and doesn't replace. The polyfill is tested in Chrome 159. In a browser without base appearance,
the selects work, with no filter. That is also what the spec asks for.

## Use it

```html
<script src="filterable-select.js"></script>

<select>
  <selectfilter placeholder="Filter fruit"></selectfilter>
  <option>Apple</option>
  …
</select>
```

Selects added later work without any setup. For styles, use what the polyfill sets:

| In the spec | With the polyfill |
| --- | --- |
| `option:filtered` | `option[data-filtered]` |
| `option:active-option` | `option[data-active-option]` |
| `select::no-matches` | `select > [data-no-matches]` |
| `selectfilter::clear-icon` | `selectfilter > [data-clear-icon]` |
| `selectfilter::placeholder` | `selectfilter > input::placeholder` |

## Where the polyfill differs from the spec

1. **The text field.** *A limit of script.* The filter has a real `<input>` in it, so a page's `input` rules apply to that, and
   `document.activeElement` and a label's `control` are the `<input>`. Fails element.html "the filter itself is the active element" and "a label around the filter".
2. **The selectors.** *A limit of script.* They are attributes and elements, as above, and `:placeholder-shown` matches the `<input>`. Fails:
   - element.html ":placeholder-shown"
   - keyboard.html ":active-option matches the highlighted option", ":filtered matches the options that are left out",
     "an option is highlighted only while the filter has the focus", "a page that shows the options that are filtered", and
     "when the highlight stays, and when it is reset"
   - message-and-clear.html "::no-matches has text by default", "a page can show an element of its own when nothing matches", "the box of ::no-matches",
     and "no ::no-matches while options that are filtered are shown"
   - rendering.html "the selectors"
3. **The events.** *A limit of script.* `isTrusted` is false. Fails events.html "the events are trusted".
4. **List boxes.** *A limit of the browser.* Chrome 159 has base appearance for them only with
   `chrome://flags/#enable-experimental-web-platform-features`. Without that flag, these fail, and with it they pass: filtering.html "a list box" and
   "a list box that is hidden and shown", and keyboard.html "the keys in a list box", "the filter of a disabled list box", and
   "when the page scrolls to the highlighted option".
5. **What scrolls.** There is no box around the options. The part of the picker with the filter, and what is before it, are `position: sticky`.
6. **The message.** It is always "No matches", in English.
7. **Accessibility.** *A limit of script*: the role and the name are the `<input>`'s, and not the filter's. Fails the three subtests in accessibility.html.
   *A polyfill gap*: the number of options that are left isn't announced. The message is.
8. **Closing the picker.** A select has no method for it. To close it after Enter, the polyfill opens another popover for a moment.
9. **Shadow trees.** Only those made with `attachShadow()` after the polyfill loads are found, and not declarative ones.
10. **Losing base appearance.** *A polyfill gap.* When a style sheet takes it away while the picker is closed, the polyfill doesn't notice until something else
    changes. Fails filtering.html "a picker that loses base appearance" and
    "when a filter that stops being in use fires beforefilter".
