# Line numbers polyfill

A working JavaScript implementation of [Line Numbers and Marked Lines](../spec/index.bs). It exists to show that the
spec's behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [line-numbers.js](line-numbers.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser has `HTMLElement.prototype.lineNumbers`. |
| [demo.html](demo.html) | Numbered and marked blocks, an excerpt, kinds of mark, links to lines, an author's style, a wrapped line, a bare `<code>` element, and a block to edit. |
| [test.html](test.html) | Self-checking tests for the normative behavior. Open the page and it prints `PASS`/`FAIL` lines. |
| [expected-failures.json](expected-failures.json) | The conformance tests the polyfill can't pass. See below. |

## Use it

```html
<script src="line-numbers.js"></script>
<style>
  pre::line-number { color: gray; }
  pre::marked-line { background: lightyellow; }
  pre::marked-line(step) { background: pink; }
</style>

<pre id="greet" linenumbers marklines="removed: 2; added: 3; step: 4">…</pre>
<a href="#greet:L3">line 3</a>
```

Load it before your style sheets' `<style>` elements are parsed, or anywhere if they're added later: it rewrites
`::line-number` and `::marked-line` rules in `<style>` elements, and watches the document, so text that is added or
edited later is numbered too.

## How it draws

- **Numbers** are generated content: the element's `::before` box holds every number, one to a row, and floats at the
  inline-start side. Generated content isn't selected, copied, or found, and the element's nodes don't change.
- **Marks** are background layers on the element, one for each run of marked lines, placed by measuring where each
  line's text is drawn. A wrapped line is measured too, and its number gets an empty row under it.
- **Links to lines** are read from the URL when the page loads and on `hashchange`. The polyfill scrolls to the first
  target line and marks the lines with the kind `target`.

The only change to the document is a `data-ln-id` attribute on each numbered or marked element.

## Run the tests

Open `test.html` in a browser. All 9 tests pass in Chrome. `node tools/run-tests.mjs --polyfill line-numbers` runs
the conformance tests against the polyfill: 37 of 38 pass, the reftests too, and the other one is listed in
[expected-failures.json](expected-failures.json).

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2 Lines | `sourceLines`, `firstLineNumber` |
| 3.1 to 3.3 The attributes | `shows`, `parseInteger`, `parseMarkLines`, `findMarks` |
| 3.4 The IDL attributes | the `lineNumbers`, `lineStart`, and `markLines` getters and setters |
| 4 Links to lines | `parseLineFragment`, `readFragment`, `scrollToTarget` |
| 5.1 Line numbers | `draw`, and the `::before` rule in `BASE` |
| 5.2 Marked lines | `measure`, `markRules` |
| 5.3 CSS | `toNative`, `rewriteStyle`, and the `CSS.supports()` and `getComputedStyle()` wrappers |
| 5.4 The default style sheet | `BASE` |

## Where the polyfill differs from the spec

1. **`:target` doesn't match.** Script can't make an element the document's target element, so after
   `#greet:L3` the block is scrolled to and marked, but `pre:target` doesn't match it and focus doesn't move. This is
   the one expected failure.
2. **Of a mark's style, only the background color is drawn.** A mark is a background layer on the element, so
   `border`, `outline`, `color`, and the rest of a `::marked-line` rule do nothing, and an element's own background
   image is replaced while it has marks.
3. **A rule with a kind always wins.** `::marked-line(added)` is used over `::marked-line` whatever the cascade says,
   and when a line has several kinds, the last one in the attribute that has a color wins.
4. **The pseudo-elements work only in `<style>` elements.** The browser's CSS parser drops the rules it doesn't know,
   so the polyfill rewrites `::line-number` to `::before`, and `::marked-line(x)` to a `::highlight()` name it reads
   the color from. Rules in linked style sheets, adopted style sheets, and `insertRule()` are dropped. An element's
   own `::before` content is replaced by the numbers.
5. **The gutter scrolls sideways with the text.** The spec keeps it in place.
6. **Marks on an inline element aren't drawn.** When a line fragment points at a `<code>` element inside a paragraph,
   the polyfill scrolls to the line but doesn't mark it.
7. **Lines are measured by their text.** A line whose text is taller than the others, such as one with a larger font,
   can put the numbers below it out of step.
8. **Updates come a frame late,** from a `MutationObserver` and a `ResizeObserver`, and elements in shadow trees
   aren't drawn.
9. **Nothing is exposed to assistive technologies.** The spec asks browsers to expose line numbers and marks; script
   can't.
