# Highlight attribute: tests

Conformance tests for the [Highlight attribute spec](../spec/), for browsers that implement it. They test the spec, not
the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and what
  is still manual or untestable.
- [baseline-passes.json](baseline-passes.json) lists the subtests that pass in a browser without the feature: none.
  `node tools/run-tests.mjs --baseline highlight-attribute`, in a stock Chrome, fails if any subtest passes.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only, with a pass or fail for each behavior that script can see and a check by eye for the rest. |
| [Polyfill demo](../polyfill/demo.html) | Highlighted code in each language, running on the polyfill. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it.

| Test | What it checks |
| --- | --- |
| [dom.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/dom.html) | Highlighting adds no elements and changes no text, `textContent`, `innerText`, selected text, layout, role, or accessible name. It makes no DOM mutation, puts nothing in `CSS.highlights`, keeps the caret and the undo history when the user types, runs no code, fetches nothing, and never fails on broken code. |
| [drag.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/drag.html) | Dragging highlighted code writes the same text and the tokens' colors, with real pointer input through testdriver.js. |
| [find-in-page.tentative.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/find-in-page.tentative.html) | Find matches text that crosses tokens. Find in page has no API, so this uses the non-standard `window.find()` as a proxy, hence `.tentative`. |
| [copy.https.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/copy.https.html) | Copying highlighted code writes the same plain text as copying plain code. The HTML copy wraps each token, or the selected part of one, in an element whose inline color is the token's painted color, including an author theme's; it names no category or language; the document and what a `copy` listener sees don't change; and a listener that writes its own data is left alone. Also `background-color`, `text-decoration`, `light-dark()`, a change of theme, tokens that cross child elements, embedded code, a selection across several elements, cutting, and a copy after typing. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/idl.html) | `highlight` reflects its content attribute on every HTML element, and only there, with any string, and runs custom element reactions. `CSS.highlightLanguages` is a frozen, sorted, lowercase list without duplicates, returned as the same object each time, that includes `css`, `html`, `javascript`, `js`, `json`, `ts`, and `typescript`, and only names in the [language registry](../languages.md). The test has a copy of the registry, so change both together. |
| [token-pseudo-element.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/token-pseudo-element.html) | `::token()` is a valid selector for each token category and for unknown names, takes an optional language after a comma, including an unknown one, and is invalid otherwise. A language matches every name of the language, in any case. Author rules style it, properties the theme doesn't set are inherited, and the default theme colors every category but `operator` and `punctuation`, differently in light and dark color schemes, with enough contrast. The contrast is only recommended, so a browser without it gets `PRECONDITION_FAILED`, not a failure. Also the whole grammar, constructed style sheets, `getComputedStyle()` with and without a language, inheritance, properties that don't apply, and the default theme's place in the cascade, `revert` included. |

## Reftests

Script can't read tokens, so the tokenizing itself is tested by
[reftests](https://web-platform-tests.org/writing-tests/reftests.html) in
[reftests/](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/). Each test gives
every token category its own color with `::token()`, and its `-ref.html` file draws the expected result with `<span>`
elements. Where the spec leaves the tokens to the browser, both pages hide the text with `visibility: hidden`, so that
no test depends on one highlighter's choice. This repository's test runner runs them with the other tests: it takes a
screenshot of each page and of its reference and compares the two.

| Test | What it checks |
| --- | --- |
| [javascript.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/javascript.html) | JavaScript comments, keywords, functions, numbers, operators, punctuation, optional chaining, properties, literals, regular expressions, strings, template literals, and types. |
| [css.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/css.html) | CSS comments, at-rules, dimensions, selector lists, properties, hex colors, `!important`, functions, and percentages. |
| [html.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/html.html) | The doctype, tags, attributes, attribute values, comments, and `<style>` and `<script>` contents tokenized as CSS and JavaScript. |
| [json.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/json.html) | JSON property names, strings, numbers, literals, and punctuation. |
| [typescript.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/typescript.html) | TypeScript keywords such as `interface` and `readonly` before a name, `type` as an ordinary property name, and types: the names after `interface` and `as`, and predefined types such as `number`. |
| [unknown-language.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/unknown-language.html) | An unknown language, an empty value, and the attribute on `<pre>` give plain text. Language names are case-insensitive. |
| [dynamic.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/dynamic.html) | Tokens follow a change of the attribute and of the text, and a token can cross a child element. |

Each of these checks one part of the spec:

### JavaScript

| Test | What it checks |
| --- | --- |
| [js-comments.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/js-comments.html) | Comments of both kinds. |
| [js-keywords.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/js-keywords.html) | Every reserved word but the literals, and the eight contextual keywords. |
| [js-strings.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/js-strings.html) | Strings, template literals, and regular expression literals. |
| [js-numbers.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/js-numbers.html) | Numbers in every notation, and BigInt literals. |
| [js-names.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/js-names.html) | Functions, types, properties, literals, and plain identifiers. |
| [js-word-position.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/js-word-position.html) | Words that are keywords, literals, or types by name, after a dot or before a parenthesis. |
| [ts-import-as.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/ts-import-as.html) | Renamed imports and exports in TypeScript aren't types. |
| [js-operators.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/js-operators.html) | Every operator and punctuator. |

### CSS

| Test | What it checks |
| --- | --- |
| [css-comments-strings.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/css-comments-strings.html) | Comments and strings. |
| [css-at-rules.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/css-at-rules.html) | At-rule names and `!important`. |
| [css-numbers.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/css-numbers.html) | Numbers, percentages, dimensions, and hex colors. |
| [css-functions-punctuation.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/css-functions-punctuation.html) | Function names, punctuation, and the text that is in no token. |
| [css-declarations.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/css-declarations.html) | Property names, custom properties included. |
| [css-descriptors.tentative.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/css-descriptors.tentative.html) | Descriptor names, as in `@font-face`. The spec doesn't say that they count, hence `.tentative`. |
| [css-selectors.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/css-selectors.html) | Each selector in a list, nested rules included. |
| [css-selectors-commas.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/css-selectors-commas.html) | A comma inside `:is()` or an attribute value is part of the selector. |

### HTML

| Test | What it checks |
| --- | --- |
| [html-comments-doctype.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/html-comments-doctype.html) | Comments and the doctype. |
| [html-tags.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/html-tags.html) | Tag names, and text in no token. |
| [html-attributes.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/html-attributes.html) | Attribute names, values, and punctuation. |
| [html-style.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/html-style.html) | `<style>` contents as CSS. |
| [html-script-javascript.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/html-script-javascript.html) | `<script>` contents as JavaScript. |
| [html-script-legacy-types.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/html-script-legacy-types.html) | The older JavaScript MIME types. |
| [html-script-type-case.tentative.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/html-script-type-case.tentative.html) | `module`, `importmap`, and `speculationrules` in any case, as HTML matches them. The spec doesn't say so, hence `.tentative`. |
| [html-script-json.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/html-script-json.html) | `<script>` contents as JSON. |
| [html-script-other.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/html-script-other.html) | Other script types aren't tokenized. |

### JSON and TypeScript

| Test | What it checks |
| --- | --- |
| [json-values.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/json-values.html) | Property names, strings, numbers, literals, and punctuation. |
| [ts-keywords.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/ts-keywords.html) | The TypeScript keywords before a name. |
| [ts-keywords-as-identifiers.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/ts-keywords-as-identifiers.html) | The same words as ordinary identifiers. |
| [ts-types.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/ts-types.html) | Names after `as`, `enum`, and the like, and the predefined types. |
| [ts-javascript.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/ts-javascript.html) | TypeScript has JavaScript's tokens, and JavaScript doesn't have TypeScript's. |

### Which code, and when

| Test | What it checks |
| --- | --- |
| [broken-code.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/broken-code.html) | The code after an error is still tokenized. |
| [language-names.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/language-names.html) | Every required name, in any ASCII case. |
| [language-names-unsupported.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/language-names-unsupported.html) | Values that name no supported language give plain text. |
| [other-elements.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/other-elements.html) | The attribute on other elements does nothing. |
| [code-text.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/code-text.html) | Comments, line breaks, hidden text, and child elements in the code. |
| [dynamic-attribute.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/dynamic-attribute.html) | Changes of the attribute. |
| [dynamic-text.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/dynamic-text.html) | Changes of the text. |
| [dynamic-tree.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/dynamic-tree.html) | Nodes added, moved, and removed. |
| [editing.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/editing.html) | Typing in editable code. |
| [shadow-tree.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/shadow-tree.html) | Code in a shadow tree. |
| [scripting-disabled.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/scripting-disabled.html) | Code where script is turned off, in a sandboxed frame. |

### `::token()` and painting

| Test | What it checks |
| --- | --- |
| [token-language.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/token-language.html) | `::token()` with a language, embedded code included. |
| [token-cascade.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/token-cascade.html) | The cascade between rules with and without a language. |
| [token-names.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/token-names.html) | Unknown names, and the case of names. |
| [token-names-escapes.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/token-names-escapes.html) | CSS escapes and comments in `::token()`. |
| [originating-element.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/originating-element.html) | Text in a child element is styled by the child's `::token()`. |
| [properties-applied.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/properties-applied.html) | `color`, `background-color`, `text-decoration`, and `text-shadow`. |
| [background-color.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/background-color.html) | The background is painted, in a strip inside a word: how tall it is isn't defined. |
| [properties-not-applied.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/properties-not-applied.html) | Other properties do nothing. |
| [child-element.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/child-element.html) | An element in the code, such as `<mark>`, inherits the token colors of the code. |
| [color-scheme.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/color-scheme.html) | The default theme and `light-dark()` follow the code's color scheme. |
| [painting-custom-highlight.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/painting-custom-highlight.html) | `::highlight()` paints above tokens. |
| [painting-custom-highlight-priority.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/painting-custom-highlight-priority.html) | The same with the lowest priority. |
| [painting-selection.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/painting-selection.html) | `::selection` paints above tokens. |
| [painting-target-text.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/reftests/painting-target-text.html) | `::target-text` paints above tokens. |

## Manual tests

Some requirements can't be tested by script here. These pages are in WPT's manual test format: open them in the browser
and press Pass or Fail for each step. The test runner doesn't run them. Each step first checks by script that its code
is highlighted. Where it isn't, as in a browser without the feature, the step fails at once and its buttons are
disabled.

| Test | What it checks |
| --- | --- |
| [painting-manual.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/manual/painting-manual.html) | Forced colors, on the screen and in a copy, printing, spelling errors above tokens, find in page, and pasting or dragging into other apps. |
| [assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/highlight-attribute/tests/manual/assistive-technology-manual.html) | The accessibility tree, what a screen reader says, and editing with a screen reader. |

## With the polyfill

`node tools/run-tests.mjs --polyfill highlight-attribute` runs the automated tests against the polyfill, the reftests
too. 22 of the 133 subtests are expected to fail ([expected-failures.json](../polyfill/expected-failures.json)).
[REQUIREMENTS.md](REQUIREMENTS.md#expected-failures-of-the-polyfill) labels each one:

- **Limit of script**, 1: highlighting where script is turned off.
- **Polyfill gap**, 12: a script could do these, and this one doesn't. `::token()` with escapes, in constructed style
  sheets, and in its whole grammar (3), the cascade and `getComputedStyle()` with a language (3), `revert`,
  shadow trees, tokens in `CSS.highlights`, dragging, `text-decoration` in a
  copy, and TypeErrors from the getter and setter.
- **Polyfill bug**, 8: commas inside a selector, older JavaScript MIME types, page highlights with a priority below -1,
  CSS-wide keywords as names, an attribute in another namespace, cutting, and the copied color of a token in a child
  element or in code with a color of its own.
