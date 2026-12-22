# Note presentations polyfill

A working JavaScript implementation of [Note Presentations](../spec/index.bs), the second level of the
[note element](../../note-element/). It exists to show that the spec's behavior can be built and is useful. It
isn't meant as a production library.

| File | What it is |
| --- | --- |
| [note-presentations.js](note-presentations.js) | The script to load. It turns on the sidenote and popover half of the [note element polyfill](../../note-element/polyfill/) and loads that script, so one file holds the numbering, marks, and placement for both documents. It does nothing when the browser supports `float: sidenote` natively. |
| [demo.html](demo.html) | One article shown as footnotes, sidenotes, popovers, or in place. |
| [test.html](test.html) | Self-checking tests. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="note-presentations.js"></script>
<style>
  @media screen and (min-width: 60em) { note { float: sidenote; } }
</style>

<article>
  <p>Rust was first released in 2015.<note>Version 1.0.</note></p>
</article>
```

Load it in place of `note-element.js`, not as well as it, and keep the two folders side by side, because this
script finds the other by its relative address.

## Run the tests

```sh
chrome --headless=new --virtual-time-budget=15000 --dump-dom note-presentations/polyfill/test.html | grep -E "PASS|FAIL"
node tools/run-tests.mjs --polyfill note-presentations
```

All 3 tests in `test.html` pass in Chrome, and with the polyfill all 7 conformance subtests pass.

## Where the polyfill differs from the spec

Everything listed for the [note element polyfill](../../note-element/polyfill/#where-the-polyfill-differs-from-the-spec)
applies here too. In addition:

1. **`float` is rewritten.** `float: sidenote` and `float: popover` in `<style>` elements and `style` attributes
   become a `--note-float` custom property, and `@supports (float: sidenote)` is rewritten to match. Linked style
   sheets and `element.style.float` aren't rewritten: set `--note-float: sidenote` there instead.
2. **A popover note gets a `popover` attribute**, which is removed when the note leaves that presentation.
3. **A sidenote is an ordinary float** with a negative margin as wide as the note, measured by script, so it can
   lag a resize by a frame.
4. **Printing.** The page's screen styles still choose the presentation, except that popovers become footnotes.
   The polyfill doesn't place footnotes at the foot of each page.
5. **Find-in-page doesn't open a hidden popover note.** Script can't see or change what find-in-page searches, so
   a note that is a hidden popover is found only while it is open.

## Notes for browser engines

- **Sidenotes.** A float whose margin box takes no room in the line, so it always sits level with its call, and
  `clear` keeps sidenotes from overlapping.
- **Popovers.** The note behaves like an `auto` popover with its call as the invoker and implicit anchor.
