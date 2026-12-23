# `note` element polyfill

A working JavaScript implementation of [The Note Element](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [note-element.js](note-element.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `float: footnote` natively. |
| [demo.html](demo.html) | The spec's examples, running live: one article shown as footnotes or in place, a `<notes>` element, and custom marks. |
| [test.html](test.html) | Self-checking tests for the normative behavior. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="note-element.js"></script>

<article>
  <p>Rust was first released in 2015.<note>Version 1.0.</note></p>
</article>
```

The script watches the document, so notes added later, and changes to classes and styles, work without any setup.

Sidenotes and popover notes are a second document, [Note presentations](https://github.com/arronei/CSS-Additions/tree/main/note-presentations), a CSS
proposal in CSS-Additions, which has a polyfill of its own. The code for them is still in this file, switched off:
setting `window.notePresentationsPolyfill = true` before this script loads turns it on. Without that,
`float: sidenote` and `float: popover` are dropped and the note stays a footnote.

## Run the tests

Open `test.html` in a browser, or run it headless:

```sh
chrome --headless=new --virtual-time-budget=15000 --dump-dom note-element/polyfill/test.html | grep -E "PASS|FAIL"
```

All 9 tests pass in Chrome. Without the script tag, all 9 fail. With the polyfill, all 27 conformance subtests
pass: `node tools/run-tests.mjs --polyfill note-element`.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 The `note` element: footnote scope, note number, note mark | `footnoteScope`, the numbering loop in `update`, `noteMark` |
| 2.1.1 Notes in notes | the `ordered` list in `update` (an inner note straight after its outer note), `callInText` |
| 2.2 The `notes` element: the notes area | the notes-area loop at the end of `update` |
| 3.1 Choosing a presentation | `rewrite`, `rewriteStyles`, and the `--note-float` custom property |
| 3.2–3.4 Footnotes, the call and the marker, the user agent style sheet | `STYLES`, `createRecord`, and the placement code in `update` |
| 4.1 Focus and activation | `activateCall`, `activateMarker`, and the `keydown` listener |
| 4.2 Selecting and copying | not polyfilled as such: the call and marker are real elements with generated text, which browsers don't copy (see the differences) |
| 4.3 Dynamic changes | the `MutationObserver`, and the `resize` and print listeners |
| 7 Accessibility | the `role` and `aria-labelledby` attributes set in `update` |
| [Note presentations](https://arronei.github.io/CSS-Additions/note-presentations/spec/) | everything behind `LEVEL2`: the `sidenote` and `popover` values in `MOVED`, `sidenoteStyle`, and the popover code in `activateCall`, `activateMarker`, and `update` |

## Where the polyfill differs from the spec

1. **The call and the marker are elements.** Script can't create the `::footnote-call` and `::footnote-marker`
   pseudo-elements, so the polyfill inserts a `<note-call>` element before each note and a `<note-marker>` element
   at the start of it. Style those instead of the pseudo-elements. When either has focus, `document.activeElement` is
   that element, not the note.
2. **Footnotes move.** A footnote is moved into its `<notes>` element, or into a generated `<note-area>` element at
   the end of its section, so its `parentNode` changes and selectors such as `p > note` stop matching it. Removing a
   `<notes>` element from the document therefore removes the footnotes that were moved into it.
3. **`float` is rewritten.** Browsers drop `float: footnote`, so the polyfill rewrites `float` declarations in
   `<style>` elements and `style` attributes to also set a `--note-float` custom property, and rewrites
   `@supports (float: footnote)` to match. Linked style sheets and `element.style.float` aren't rewritten: set
   `--note-float: footnote` or `--note-float: none` there instead.
4. **The polyfill sets attributes on notes.** It sets `role` and `aria-labelledby` on `<note>` elements,
   and removes them when the note is shown in place.
5. **`<note>` and `<notes>` are still `HTMLUnknownElement`s.** Script can't change the interface the parser gives
   an element.
6. **Media queries.** Presentations are rechecked when the DOM changes, when the window is resized, and before and
   after printing. When printing, the page's screen styles still choose the presentation. Print engines that support CSS GCPM footnotes don't run the polyfill.

7. **Copying.** The call's and the marker's text is generated content of the polyfill's elements, which browsers
   don't copy, so a copied sentence has no mark, where the spec says it has. The note's text is copied as displayed,
   with the notes area, because the note really is there. Writing the mark as real text would fix the copy and break
   counter styles.
8. **Notes in notes.** An inner footnote is moved out of its outer note into the notes area, so in the DOM it stops
   being a descendant of the outer note while it is shown, and `outer.textContent` leaves it out.
9. **Feature detection.** The spec's first test, `!(document.createElement("note") instanceof HTMLUnknownElement)`,
   is false with the polyfill (difference 5). Test for the polyfill's `note-call` elements, or use the `float` test.

## Notes for browser engines

- **Footnotes.** This is CSS GCPM's `float: footnote`, with the page's footnote area replaced by the notes area in
  continuous media. The box moves; the DOM doesn't.
- **Focus.** The call and the marker are focusable pseudo-elements anchored to the note, as `::scroll-marker`
  pseudo-elements are anchored to their originating element.
