# `note` element polyfill

A working JavaScript implementation of [The Note Element](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [note-element.js](note-element.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `float: footnote` natively. |
| [demo.html](demo.html) | The polyfill demo. The spec's examples, running live: one article shown as footnotes or in place, a `<notes>` element, and custom marks. |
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

All 9 tests pass in Chrome. Without the script tag, all 9 fail. Those are the polyfill's own tests. With the polyfill,
137 of the 181 [conformance subtests](../tests/) pass: `node tools/run-tests.mjs --polyfill note-element`. The other 44
are expected failures, listed in [expected-failures.json](expected-failures.json) and named under the differences
below. To check a browser's own implementation, with no polyfill, use the [native demo](../demo/).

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

Each difference that a conformance subtest meets is marked as a **polyfill gap** (script could do it, and the polyfill
doesn't) or a **polyfill bug** (the polyfill does the wrong thing). None of the 44 expected failures is a **limit of
script**: scratch scripts have passed every one of them, some by wrapping platform APIs or by laying notes out in
another way. [The tests' REQUIREMENTS.md](../tests/REQUIREMENTS.md#polyfill-differences-found-by-the-subtests) says how.

1. **The call and the marker are elements** (polyfill gap). Script can't create the `::footnote-call` and
   `::footnote-marker` pseudo-elements, so the polyfill inserts a `<note-call>` element before each note and a
   `<note-marker>` element at the start of it. Style those instead of the pseudo-elements. When either has focus,
   `document.activeElement` is that element, not the note. The polyfill could rewrite the selectors in style sheets and
   wrap `getComputedStyle()` and `activeElement`. Expected failures: calls.html, the three subtests about computed
   content, the user agent style sheet's rules, and author styles; focus.html, the two about
   `document.activeElement` and the one about `outline: auto`; and interface.html, the two about the selectors.
2. **Footnotes move.** A footnote is moved into its `<notes>` element, or into a generated `<note-area>` element at
   the end of its section, so its `parentNode` changes, it inherits from its notes area, and selectors such as
   `p > note` stop matching it (polyfill gap: the note could stay where it was written and be positioned over space
   reserved in the notes area). Expected failures: all five subtests of dom.html. Removing a `<notes>` element from the
   document removes the footnotes that were moved into it (polyfill bug: it could put them back). Expected failure:
   dynamic.html "removing a notes element moves its footnotes to the end of the scope, and inserting it again moves
   them back".
3. **`float` is rewritten.** Browsers drop `float: footnote`, so the polyfill rewrites `float` declarations in
   `<style>` elements and `style` attributes to also set a `--note-float` custom property, and rewrites
   `@supports (float: footnote)` to match. Linked style sheets, `element.style.float`, and rules inserted by script
   aren't rewritten: set `--note-float: footnote` or `--note-float: none` there instead. The computed `float` of a note
   isn't `footnote`, and `all` isn't rewritten (polyfill gaps). Expected failures: interface.html "float accepts the
   footnote keyword", dynamic.html "inserting and deleting style rules changes the presentation and the mark", and
   rendering.html "the computed float and list-style-type of a note come from the user agent style sheet" and the
   subtests with `all: initial` and `all: unset`. Three things go wrong (polyfill bugs): `float: revert` is taken for
   `none` (two subtests of rendering.html), the keyword isn't recognized in uppercase (rendering.html, the subtest
   with `float: FOOTNOTE`), and a note whose `style.float` was set to `none` and then removed stays in place
   (dynamic.html "changing float through the note's style object changes its presentation").
4. **The polyfill sets attributes on notes.** It sets `role` and `aria-labelledby` on `<note>` elements,
   and removes them when the note is shown in place. dom.html checks that a browser doesn't (difference 2).
5. **`<note>` and `<notes>` are still `HTMLUnknownElement`s** (polyfill gap). Script can't change the interface the
   parser gives an element, but it could change each element's prototype afterward. Expected failures: interface.html,
   the four subtests about the interface of `note` and `notes`.
6. **Media queries.** Presentations are rechecked when the DOM changes, when the window is resized, and before and
   after printing. When printing, the page's screen styles still choose the presentation. Print engines that support CSS GCPM footnotes don't run the polyfill.
7. **Copying** (polyfill gap). The call's and the marker's text is generated content of the polyfill's elements, which
   browsers don't copy, so a copied sentence has no mark, where the spec says it has. The note's text is copied as
   displayed, with the notes area, because the note really is there. Writing the mark as real text would fix the copy
   and break counter styles; a `copy` event listener could add the marks to the clipboard's text. Expected failures: the first four subtests of
   copying.https.html.
8. **Notes in notes.** An inner footnote is moved out of its outer note into the notes area, so in the DOM it stops
   being a descendant of the outer note while it is shown, and `outer.textContent` leaves it out.
9. **Feature detection** (polyfill gap). The spec's first test, `!(document.createElement("note") instanceof HTMLUnknownElement)`,
   is false with the polyfill (difference 5), and so is `CSS.supports("float", "footnote")`, which the polyfill doesn't
   wrap. Test for the polyfill's `note-call` elements, or use `@supports (float: footnote)` in a style sheet, which is
   rewritten. Expected failure: interface.html "the feature detection in the spec's example reports support".
10. **Shadow trees** (polyfill gap). Only the document is searched and watched, so a note in a shadow tree is shown in
    place. The polyfill could wrap `attachShadow()`. Expected failures: numbering.html, the two subtests about shadow
    trees.
11. **`list-style-type: revert`** (polyfill gap). The polyfill's `decimal` is in an author style sheet, so `revert` on
    a note goes back to the inherited value. It could be rewritten as `float` is. Expected failure: numbering.html
    "list-style-type: revert on a note returns to the user agent style sheet's decimal".
12. **A counter style defined later** (polyfill gap). Chrome doesn't update `counter()` in generated content when an
    `@counter-style` rule is added, so the marks stay in the old style until the call is laid out afresh, which the
    polyfill could force. Expected failure: dynamic.html "defining a note's counter style later changes its mark".
13. **An author's `display`** (polyfill bug). A footnote is a block whatever its `display`, but the polyfill's
    `display: block` has no specificity, so an author rule for `note` wins. It could be `!important`. Expected
    failures: rendering.html, the four subtests "a footnote is a block box even when an author rule sets
    display: …".
14. **Notes in content that isn't rendered** (polyfill bug). A footnote whose paragraph is hidden is still shown in its
    notes area, and its marker keeps focus. Expected failures: rendering.html "a note in content that is not rendered
    generates no footnote", and focus.html "focus is lost when the marker has focus and the paragraph it was written in
    stops being rendered".
15. **Script can activate a call** (polyfill bug). The listeners don't check `isTrusted`, so `click()` and dispatched
    events move focus and scroll, where the spec says only the user can. Expected failure: focus.html "events that
    script dispatches don't activate the call: only the user's click or Enter does".
16. **Other namespaces** (polyfill bug). An element named `note` that isn't an HTML element is numbered and moved too.
    Expected failure: numbering.html "an element named note in another namespace is not a note: it is not numbered and
    not moved".

## Notes for browser engines

- **Footnotes.** This is CSS GCPM's `float: footnote`, with the page's footnote area replaced by the notes area in
  continuous media. The box moves; the DOM doesn't.
- **Focus.** The call and the marker are focusable pseudo-elements anchored to the note, as `::scroll-marker`
  pseudo-elements are anchored to their originating element.
