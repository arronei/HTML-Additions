# `highlight` attribute polyfill

A working JavaScript implementation of [The Highlight Attribute](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [highlight-attribute.js](highlight-attribute.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `::token()` natively, or when it lacks the CSS Custom Highlight API. |
| [demo.html](demo.html) | The polyfill demo: JavaScript, TypeScript, CSS, HTML, and JSON blocks, an editable block, inline code, a color scheme switch, and an author theme. For the browser's own implementation, open the [native demo](../demo/). |
| [test.html](test.html) | Self-checking tests for the normative behavior. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="highlight-attribute.js"></script>
<style>
  code::token(keyword) { color: purple; }
  code::token(keyword, ts) { color: teal; } /* only TypeScript keywords, whether highlight="ts" or "typescript" */
</style>

<pre><code highlight="js">const answer = add(40, 2);</code></pre>
```

`::token(name, language)` styles only tokens of one language. It matches every name of the language, in any case, and
also code embedded in HTML, such as the CSS in a `<style>` element in `<code highlight="html">`.

Load it before your style sheets' `<style>` elements are parsed, or anywhere if they're added later: it rewrites
`::token()` rules in `<style>` elements, and watches the document, so code added or edited later is highlighted too.

## Run the tests

Open `test.html` in a browser. All 12 tests pass in Chrome. `node tools/run-tests.mjs --polyfill highlight-attribute`
runs the conformance tests against the polyfill. 108 of the 131 subtests pass, and the other 23 are expected to fail
([expected-failures.json](expected-failures.json)).
[REQUIREMENTS.md](../tests/REQUIREMENTS.md#expected-failures-of-the-polyfill) labels each one a limit of script (1), a
polyfill gap (13), or a polyfill bug (9), and the list below says what differs.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 The content attribute | `highlightLanguage`, `LANGUAGES`, and `MAIN_NAME` and `mainName`, which map every name of a language to one |
| 2.2 Code text and tokens | `updateTokens`, which gets the code text and maps token offsets to `Range`s, and the `MutationObserver` that calls it |
| 2.3 Tokenizing | `tokenizeJavaScript`, `tokenizeTypeScript`, `tokenizeCSS`, `tokenizeHTML`, `tokenizeJSON`, and `scriptLanguage` for `<script>` contents. `tokenizeHTML` sets the token language of embedded code. |
| 2.4 Copying highlighted code | `copyWithColors` and `tokenStyle`, on the `copy` and `cut` events |
| 2.5 The IDL attributes | the `highlight` getter and setter, and `CSS.highlightLanguages` |
| 3.1 Syntax and matching | `toHighlight` and `rewriteStyle`, and the `CSS.supports()` wrapper |
| 3.2 Painting | one `Highlight` per category, and one per category and language, all with `priority` -1 |
| 3.3 The default theme | `THEME` |
| 3.4 `getComputedStyle()` | the `getComputedStyle()` wrapper |

## Where the polyfill differs from the spec

1. **Tokens are custom highlights.** They're registered in `CSS.highlights` as `token-keyword`, `token-string`, and so
   on, and for each language as `token-keyword-in-javascript` and so on, so script can see them, and a page highlight
   with one of those names would clash.
2. **`::token()` works only in `<style>` elements.** The browser's CSS parser drops the rules it doesn't know, so the
   polyfill rewrites `::token(x)` to `::highlight(token-x)`, and `::token(x, js)` to
   `::highlight(token-x-in-javascript)`, in each `<style>` element's text. Rules in linked style sheets, adopted style
   sheets, constructed style sheets, and `insertRule()` are dropped. It finds `::token()` with a regular expression, so
   it misses names with CSS escapes or comments, and it accepts CSS-wide keywords, such as `::token(inherit)`, which
   are invalid.
3. **A rule with a language always wins.** `::token(x, js)` and `::token(x)` are separate highlights, and the one with
   a language paints on top, whatever the cascade says. `getComputedStyle()` with a language sees only the rules with
   that language.
4. **The default theme is a page style sheet** in an anonymous cascade layer, first in the document, not a user agent
   style sheet. Unlayered page styles still win, as they would over the user agent, but `revert` skips the theme. Chrome
   paints `light-dark()` in custom highlights with the root element's color scheme, so code whose own `color-scheme`
   differs from the page's gets the wrong colors.
5. **The tokenizers are small.** They handle the cases in the spec's token table, and simple approximations elsewhere: a
   template literal is one string, including its `${}` substitutions, and a comma inside `:is()` or an attribute value
   splits a selector. `<script>` contents with an older JavaScript MIME type, such as `text/jscript`, aren't tokenized.
6. **Shadow trees aren't watched**, so code in a shadow root isn't highlighted.
7. **Tokens update from a mutation observer**, right after the script or edit that changed the code, rather than at the
   next rendering update. Both happen before the user sees the change.
8. **Copying.** The polyfill writes the clipboard itself from a `copy` or `cut` listener on `window`: the selected
   markup with a `<span style>` around each token piece. It copies only `color` and `background-color`, only the
   first range of the selection, and none of the surrounding styles (fonts, the page's colors) that a browser adds to
   copied text. Dragging isn't handled. A page listener that cancels the event is left alone. Three copies are wrong:
   `document.execCommand('cut')` leaves the text in the page, code with a color of its own is copied in black, and the
   part of a token in a child element gets the code element's color.
9. **Painting order.** Tokens have priority -1, so a page's highlight with a lower priority is painted below them.
10. **The IDL attribute** doesn't check that `this` is an HTML element, and it also reads an attribute named `highlight`
    in another namespace.
11. **Script has to be on.** Where script is turned off, nothing is highlighted. No script can change that.

## Notes for browser engines

- **Painting.** Tokens are highlights in the sense of CSS Pseudo-Elements, painted below every other highlight. An
  engine with the CSS Custom Highlight API can paint them with the same code, from a list of ranges per element that
  isn't in the page's registry.
- **Tokenizing.** Engines already have tokenizers for HTML, CSS, JavaScript, and JSON, in their parsers and in their
  developer tools. TypeScript is JavaScript's tokenizer plus the keywords and type names in the spec's TypeScript
  table. The highlighter needs to be forgiving, since code shown on a page is often incomplete, and incremental, so
  that typing in a long editable block stays fast.
- **Token languages.** Each token needs its language as well as its category, so that `::token(x, css)` can match the
  CSS in a `<style>` element inside highlighted HTML.
- **Laziness.** Only code that is rendered needs tokens, so code in `display: none` subtrees, or far off screen, can
  wait.
