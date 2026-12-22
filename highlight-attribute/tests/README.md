# Highlight attribute: tests

Conformance tests for the [Highlight attribute spec](../spec/), for browsers that implement it. They test the spec, not
the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it.

| Test | What it checks |
| --- | --- |
| [dom.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/dom.html) | Highlighting adds no elements and changes no text, `textContent`, `innerText`, selected text, layout, role, or accessible name. |
| [copy.https.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/copy.https.html) | Copying highlighted code writes the same plain text as copying plain code. The HTML copy wraps each token, or the selected part of one, in an element whose inline color is the token's painted color, including an author theme's; it names no category or language; the document and what a `copy` listener sees don't change; and a listener that writes its own data is left alone. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/idl.html) | `highlight` reflects its content attribute on every HTML element. `CSS.highlightLanguages` is a frozen, sorted, lowercase list without duplicates, returned as the same object each time, that includes `css`, `html`, `javascript`, `js`, `json`, `ts`, and `typescript`. |
| [token-pseudo-element.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/token-pseudo-element.html) | `::token()` is a valid selector for each token category and for unknown names, takes an optional language after a comma, including an unknown one, and is invalid otherwise. A language matches every name of the language, in any case. Author rules style it, properties the theme doesn't set are inherited, and the default theme colors every category but `operator` and `punctuation`, differently in light and dark color schemes. |

## Reftests

Script can't read tokens, so the tokenizing itself is tested by [reftests](https://web-platform-tests.org/writing-tests/reftests.html)
in [reftests/](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/). Each test
gives every token category its own color with `::token()`, and its `-ref.html` file draws the expected result with
`<span>` elements. This repository's test runner runs them with the other tests: it takes a screenshot of each page
and of its reference and compares the two.

| Test | What it checks |
| --- | --- |
| [javascript.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/javascript.html) | JavaScript comments, keywords, functions, numbers, operators, punctuation, optional chaining, properties, literals, regular expressions, strings, template literals, and types. |
| [css.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/css.html) | CSS comments, at-rules, dimensions, selector lists, properties, hex colors, `!important`, functions, and percentages. |
| [html.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/html.html) | The doctype, tags, attributes, attribute values, comments, and `<style>` and `<script>` contents tokenized as CSS and JavaScript. |
| [json.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/json.html) | JSON property names, strings, numbers, literals, and punctuation. |
| [typescript.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/typescript.html) | TypeScript keywords such as `interface` and `readonly` before a name, `type` as an ordinary property name, and types: the names after `interface` and `as`, and predefined types such as `number`. |
| [unknown-language.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/unknown-language.html) | An unknown language, an empty value, and the attribute on `<pre>` give plain text. Language names are case-insensitive. |
| [dynamic.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/dynamic.html) | Tokens follow a change of the attribute and of the text, and a token can cross a child element. |

## With the polyfill

`node tools/run-tests.mjs --polyfill highlight-attribute` runs the automated tests against the polyfill, and all of
them pass, the reftests too. Without the polyfill, in a browser that doesn't implement the attribute, no reftest
matches.
