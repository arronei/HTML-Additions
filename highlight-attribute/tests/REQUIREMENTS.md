# The `highlight` attribute: requirements and tests

Every testable requirement in the [Highlight Attribute
spec](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/), section by section, with the subtests that
check it. It covers explicit "must" statements and the requirements the spec states as plain declaratives: tables,
algorithms, the IDL, the default theme, and the notes that follow from them.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (testdriver.js input, accessibility, or permissions)
- **reftest** (a screenshot compared with a reference)
- **proxy** (an automated test through a non-standard API that stands in for the real feature; the file is
  `.tentative`)
- **manual** (a person, with a page in [manual/](manual/) or the [native demo](../demo/))

Script can't read tokens, so reftests check the tokenizing. Each gives every category its own color, and its reference
draws the expected colors with `<span>` elements. Where the spec leaves the tokens to the browser, the text is hidden
with `visibility: hidden` in both pages, so a test never depends on one highlighter's choice.

Summary: 126 requirements.

- **109 covered**
- **1 covered by a proxy** (find in page)
- **6 partly** (manual only: forced colors, printing, spelling errors, other apps, and assistive technology)
- **0 gaps**
- **10 untestable** (authoring and editorial statements, options, and what the spec leaves to the browser)

Subtest names are quoted exactly; a reftest file is one subtest. All 133 subtests fail in a browser without the feature,
so [baseline-passes.json](baseline-passes.json) is empty.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| HL-1 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#the-content-attribute) | If present, the value "must be" a supported highlight language name. | — | — | untestable: an authoring requirement. What a browser does with other values is HL-3 |
| HL-2 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#the-content-attribute) | The highlight language is the ASCII lowercase of the value, when that is a supported name. | reftests/language-names.html, reftests/language-names-unsupported.html, reftests/unknown-language.html | reftest | covered |
| HL-3 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#the-content-attribute) | Otherwise the element has no highlight language, and its code is plain text: an unknown name, an empty value, a value with spaces or more than one name, a character that only Unicode folds to a letter, or no attribute. | reftests/language-names-unsupported.html, reftests/unknown-language.html | reftest | covered |
| HL-4 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#the-content-attribute) | Every browser supports `css`, `html`, `javascript`, `js`, `json`, `typescript`, and `ts`. | reftests/language-names.html; idl.html: "CSS.highlightLanguages includes every required name and alias" | reftest + automated | covered |
| HL-5 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#the-content-attribute) | Other languages only under the names in the registry, and under every name it lists for them. | idl.html: "CSS.highlightLanguages has only names in the registry, and every name of each language" | automated | covered; the list in the test must be kept the same as [languages.md](../languages.md) |
| HL-6 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#the-content-attribute) | Registry entries are never removed or renamed. | — | — | untestable: a rule for the registry |
| HL-7 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#the-content-attribute) | The attribute has no effect on any element other than `<code>`: other HTML elements, a `<textarea>`, or an element named `code` in another namespace. | reftests/other-elements.html, reftests/unknown-language.html | reftest | covered |
| HL-8 | [#code-text-and-tokens](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#code-text-and-tokens) | The code text is the text of all descendant text nodes, in tree order: not comments or line break elements, but hidden text too. | reftests/code-text.html | reftest | covered |
| HL-9 | [#code-text-and-tokens](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#code-text-and-tokens) | Child elements don't break the code text: a token can start in one text node and end in another. | reftests/code-text.html, reftests/dynamic.html | reftest | covered |
| HL-10 | [#code-text-and-tokens](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#code-text-and-tokens) | Each token has one of the 13 categories. | token-pseudo-element.html: "::token() is a valid selector for every token category"; reftests/js-names.html, reftests/js-operators.html, reftests/css-selectors.html, reftests/html-tags.html | automated + reftest | covered |
| HL-11 | [#code-text-and-tokens](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#code-text-and-tokens) | The token language is the element's highlight language, or the embedded language for embedded code. | reftests/token-language.html | reftest | covered |
| HL-12 | [#code-text-and-tokens](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#code-text-and-tokens) | Text in no token is plain text. | reftests/js-names.html, reftests/css-functions-punctuation.html, reftests/html-tags.html | reftest | covered |
| HL-13 | [#code-text-and-tokens](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#code-text-and-tokens) | An element with no highlight language has no tokens. | reftests/language-names-unsupported.html, reftests/dynamic-attribute.html | reftest | covered |
| HL-14 | [#code-text-and-tokens](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#code-text-and-tokens) | When the highlight language changes, the tokens change by the next rendering. | reftests/dynamic-attribute.html, reftests/dynamic.html | reftest | covered |
| HL-15 | [#code-text-and-tokens](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#code-text-and-tokens) | When the code text changes, in any way, the tokens change by the next rendering. | reftests/dynamic-text.html, reftests/dynamic-tree.html, reftests/dynamic.html | reftest | covered |
| HL-16 | [#code-text-and-tokens](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#code-text-and-tokens) | …also when the user edits it. | reftests/editing.html; copy.https.html: "after the user types, a copy has the new tokens" | reftest + testdriver | covered |
| HL-17 | [#code-text-and-tokens](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#code-text-and-tokens) | Code in a shadow tree is highlighted (derived: nothing limits the attribute to the document tree). | reftests/shadow-tree.html | reftest | covered |
| HL-18 | [#code-text-and-tokens](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#code-text-and-tokens) | Nothing about the tokens is exposed to script. | dom.html: "tokens are not in CSS.highlights", "highlighting a code element is no DOM mutation" | automated | covered |
| HL-19 | [#code-text-and-tokens](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#code-text-and-tokens) | A browser can tokenize lazily (note). | — | — | untestable: only the painted result is defined |
| HL-20 | [#tokenizing](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#tokenizing) | Tokens don't overlap, and each kind of text in the table is one token. | reftests/js-comments.html, reftests/css-selectors-commas.html, reftests/html-comments-doctype.html | reftest | covered, as far as painting shows it: the edge between two tokens of one category can't be seen |
| HL-21 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | JavaScript comments. | reftests/js-comments.html, reftests/javascript.html | reftest | covered |
| HL-22 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | JavaScript keywords: every reserved word but `true`, `false`, and `null`, and the eight contextual keywords. | reftests/js-keywords.html, reftests/javascript.html | reftest | covered |
| HL-23 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | JavaScript strings: string, template, and regular expression literals. | reftests/js-strings.html, reftests/javascript.html | reftest | covered |
| HL-24 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | JavaScript numbers, BigInt literals included. | reftests/js-numbers.html, reftests/javascript.html | reftest | covered |
| HL-25 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | JavaScript literals. | reftests/js-names.html, reftests/javascript.html | reftest | covered |
| HL-26 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | JavaScript functions: an identifier followed by `(`, other than a keyword. | reftests/js-names.html, reftests/javascript.html | reftest | covered |
| HL-27 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | JavaScript types: an identifier after `class`, `extends`, `new`, or `instanceof`. | reftests/js-names.html, reftests/javascript.html | reftest | covered |
| HL-28 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | JavaScript properties: an identifier after `.` or `?.` that isn't followed by `(`. | reftests/js-names.html, reftests/javascript.html | reftest | covered |
| HL-125 | [#tokenizing](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#example-word-position) | A word after `.` or `?.` is a property or a function whatever its name is, and a type also when `(` follows it. | reftests/js-word-position.html, reftests/javascript.html | reftest | covered |
| HL-29 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | JavaScript operators. | reftests/js-operators.html, reftests/javascript.html | reftest | covered |
| HL-30 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | JavaScript punctuation, `?.` included. | reftests/js-operators.html, reftests/javascript.html | reftest | covered |
| HL-31 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | CSS comments. | reftests/css-comments-strings.html, reftests/css.html | reftest | covered |
| HL-32 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | CSS keywords: at-rule names and `!important`. | reftests/css-at-rules.html, reftests/css.html | reftest | covered |
| HL-33 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | CSS strings. | reftests/css-comments-strings.html, reftests/css.html | reftest | covered |
| HL-34 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | CSS numbers, percentages, dimensions with their units, and hex colors. | reftests/css-numbers.html, reftests/css.html | reftest | covered |
| HL-35 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | CSS function names. | reftests/css-functions-punctuation.html, reftests/css.html | reftest | covered |
| HL-36 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | CSS property names of declarations, custom properties included. | reftests/css-declarations.html, reftests/css-descriptors.tentative.html, reftests/css.html | reftest | covered; whether descriptors count is open: see Ambiguities, 7 |
| HL-37 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | CSS punctuation: `{ } ( ) ; : , /`, and so not `[ ]`. | reftests/css-functions-punctuation.html, reftests/css.html | reftest | covered |
| HL-38 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | CSS selectors: each selector in a style rule's list, nested rules included. | reftests/css-selectors.html, reftests/css.html | reftest | covered |
| HL-39 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | HTML comments. | reftests/html-comments-doctype.html, reftests/html.html | reftest | covered |
| HL-40 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | HTML the doctype, as a keyword. | reftests/html-comments-doctype.html, reftests/html.html | reftest | covered |
| HL-41 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | HTML attribute values with their quotes, as strings. | reftests/html-attributes.html, reftests/html.html | reftest | covered |
| HL-42 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | HTML punctuation: `<`, `</`, `>`, `/>`, and `=`. | reftests/html-attributes.html, reftests/html.html | reftest | covered |
| HL-43 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | HTML tag names. | reftests/html-tags.html, reftests/html.html | reftest | covered |
| HL-44 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | HTML attribute names. | reftests/html-attributes.html, reftests/html.html | reftest | covered |
| HL-45 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | JSON strings that aren't property names. | reftests/json-values.html, reftests/json.html | reftest | covered |
| HL-46 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | JSON numbers. | reftests/json-values.html, reftests/json.html | reftest | covered |
| HL-47 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | JSON literals. | reftests/json-values.html, reftests/json.html | reftest | covered |
| HL-48 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | JSON property names. | reftests/json-values.html, reftests/json.html | reftest | covered |
| HL-49 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | JSON punctuation. | reftests/json-values.html, reftests/json.html | reftest | covered |
| HL-50 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | A comma inside `:is()` or an attribute value belongs to the selector. | reftests/css-selectors-commas.html | reftest | covered |
| HL-51 | [#token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-table) | Text the table doesn't list isn't in a token: identifiers and keys in JavaScript, idents, operators, and brackets in CSS, text in HTML. | reftests/js-names.html, reftests/css-functions-punctuation.html, reftests/html-tags.html | reftest | covered, but for the text that a note leaves to the browser: see Ambiguities, 1 |
| HL-52 | [#typescript-tokens](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#typescript-tokens) | TypeScript has JavaScript's tokens. | reftests/ts-javascript.html, reftests/typescript.html | reftest | covered |
| HL-53 | [#typescript-tokens](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#typescript-tokens) | The additions are for TypeScript only. | reftests/ts-javascript.html, reftests/language-names.html | reftest | covered |
| HL-54 | [#typescript-token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#typescript-token-table) | The 14 TypeScript keywords, when the next token is an identifier or a keyword. | reftests/ts-keywords.html, reftests/typescript.html | reftest | covered |
| HL-55 | [#typescript-token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#typescript-token-table) | Otherwise they are ordinary identifiers: plain, a function before `(`, or a property after `.`. | reftests/ts-keywords-as-identifiers.html, reftests/typescript.html | reftest | covered |
| HL-56 | [#typescript-token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#typescript-token-table) | Types: an identifier after `as`, `enum`, `implements`, `interface`, `keyof`, `satisfies`, or the keyword `type`. | reftests/ts-types.html, reftests/typescript.html | reftest | covered |
| HL-57 | [#typescript-token-table](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#typescript-token-table) | Types: the nine predefined types, unless after `.` or `?.` or before `:`. | reftests/ts-types.html, reftests/typescript.html | reftest | covered |
| HL-58 | [#tokenizing](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#tokenizing) | In HTML, the contents of `<style>` are tokenized as CSS. | reftests/html-style.html, reftests/html.html | reftest | covered |
| HL-59 | [#tokenizing](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#tokenizing) | …of `<script>` as JavaScript, when `type` is absent, empty, `module`, or a JavaScript MIME type. | reftests/html-script-javascript.html, reftests/html-script-legacy-types.html, reftests/html-script-type-case.tentative.html, reftests/html.html | reftest | covered; the case of `module` is open: see Ambiguities, 10 |
| HL-60 | [#tokenizing](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#tokenizing) | …of `<script>` as JSON, when `type` is `importmap`, `speculationrules`, or a JSON MIME type. | reftests/html-script-json.html, reftests/html-script-type-case.tentative.html | reftest | covered |
| HL-61 | [#tokenizing](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#tokenizing) | Other script contents aren't tokenized. | reftests/html-script-other.html | reftest | covered |
| HL-62 | [#tokenizing](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#tokenizing) | Tokenizing never fails, and the rest of code with an error is still tokenized. | reftests/broken-code.html; dom.html: "tokenizing incomplete and wrong code never fails" | reftest + automated | covered |
| HL-63 | [#tokenizing](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#tokenizing) | Which tokens an error gives. | — | — | untestable: implementation-defined. The tests hide that text |
| HL-64 | [#tokenizing](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#tokenizing) | Tokenizing never runs the code. | dom.html: "highlighting runs no code and fetches nothing" | automated | covered |
| HL-65 | [#tokenizing](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#tokenizing) | The code inside a template literal's `${}`, regular expressions in every context, and other names in a type annotation (note). | — | — | untestable: left to the browser. No test shows such text |
| HL-66 | [#copying](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#copying) | `text/plain` is the same as without highlighting, for a copy. | copy.https.html: "copying highlighted code writes the same plain text as copying plain code", "a selection across several code elements and other text copies the tokens' colors and the other markup" | testdriver | covered |
| HL-67 | [#copying](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#copying) | In `text/html`, each token's text is wrapped in an element with its color as an inline style. | copy.https.html: "the HTML copy wraps each token in an element with the token's color", "the HTML copy carries the colors of the author's theme", "a token is copied with its color when the code has a color of its own", "the HTML copy carries the colors of tokens in embedded code" | testdriver | covered |
| HL-68 | [#copying](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#copying) | …or the part of the token that is selected. | copy.https.html: "a selection that covers part of a token copies that part with the token's color", "a token that crosses child elements is copied with its color in each of them" | testdriver | covered |
| HL-69 | [#copying](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#copying) | …with the other properties its styles set, such as `background-color` and `text-decoration`. | copy.https.html: "the HTML copy carries a token's background-color", "the HTML copy carries a token's text-decoration" | testdriver | covered |
| HL-70 | [#copying](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#copying) | The text and the other markup are the same as without highlighting. | copy.https.html: "a selection across several code elements and other text copies the tokens' colors and the other markup" | testdriver | covered |
| HL-71 | [#copying](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#copying) | The same for a cut. | copy.https.html: "cutting highlighted code writes the same text and the tokens' colors" | testdriver | covered |
| HL-72 | [#copying](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#copying) | The same for a drag. | drag.html: "dragging highlighted code writes the same text and the tokens' colors" | testdriver | covered |
| HL-73 | [#copying](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#copying) | The used values are the ones being painted when the user copies. | copy.https.html: "the copied colors follow a change of theme", "the part of a token in a child element is copied with the color of that element's ::token()" | testdriver | covered |
| HL-74 | [#copying](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#copying) | `light-dark()` is resolved to the color scheme in use. | copy.https.html: "light-dark() is resolved to the color scheme in use" | testdriver | covered |
| HL-75 | [#copying](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#copying) | In forced colors mode, no token styles are written. | manual/painting-manual.html, step 2 | manual | partly: manual only, because testdriver.js can't turn on forced colors |
| HL-76 | [#copying](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#copying) | The copied markup doesn't say which category or language a piece of text has. | copy.https.html: "the HTML copy says nothing about token categories or languages", "no element, attribute, or style in the HTML copy names a token category or a language" | testdriver | covered; the author's own `highlight` attribute is left out: see Ambiguities, 3 |
| HL-77 | [#copying](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#copying) | Copying doesn't change the document. | copy.https.html: "copying does not change the document or what a copy listener sees", "copying makes no DOM mutation" | testdriver | covered |
| HL-78 | [#copying](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#copying) | A `copy` or `cut` listener sees empty `clipboardData`. | copy.https.html: "copying does not change the document or what a copy listener sees", "cutting highlighted code writes the same text and the tokens' colors" | testdriver | covered |
| HL-79 | [#copying](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#copying) | Nothing is added to the data of a listener that cancels the event. | copy.https.html: "a copy listener that writes its own data is left alone", "a cut listener that writes its own data is left alone" | testdriver | covered |
| HL-80 | [#copying](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#copying) | Pasted into a document the code keeps its colors, and into a code editor it is text (example). | manual/painting-manual.html, step 6 | manual | partly: manual only, because it needs other apps |
| HL-81 | [#the-idl-attributes](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#the-idl-attributes) | `HTMLElement.highlight` exists on every HTML element, and only there. | idl.html: "HTMLElement.prototype has a highlight attribute", "highlight reflects on elements it does not apply to", "the highlight getter and setter work on HTML elements only" | automated | covered |
| HL-82 | [#the-idl-attributes](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#the-idl-attributes) | It reflects the content attribute as a DOMString. | idl.html: "code.highlight reflects the highlight content attribute", "highlight reflects any string, with no trimming, lowercasing, or limit to known values", "highlight reflects the attribute in no namespace" | automated | covered |
| HL-83 | [#the-idl-attributes](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#the-idl-attributes) | It runs custom element reactions. | idl.html: "the highlight setter runs custom element reactions" | automated | covered |
| HL-84 | [#the-idl-attributes](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#the-idl-attributes) | `CSS.highlightLanguages` is a read-only attribute. | idl.html: "CSS has a highlightLanguages attribute", "CSS.highlightLanguages is sorted in code unit order and can't be changed" | automated | covered |
| HL-85 | [#the-idl-attributes](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#the-idl-attributes) | It returns the supported names, each alias on its own, in lowercase, sorted in code unit order. | idl.html: "CSS.highlightLanguages is a frozen, sorted list of lowercase names", "CSS.highlightLanguages is sorted in code unit order and can't be changed" | automated | covered |
| HL-86 | [#the-idl-attributes](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#the-idl-attributes) | It returns the same frozen array each time. | idl.html: "CSS.highlightLanguages is a frozen, sorted list of lowercase names" | automated | covered |
| HL-87 | [#token-syntax](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-syntax) | The syntax is `::token( <custom-ident> [, <custom-ident>]? )`. | token-pseudo-element.html: "::token() needs one identifier, then optionally a comma and one more", "::token() takes an optional language, and an unknown language is still valid", "::token() accepts every form of its grammar, and nothing else", "::token() rules are kept in constructed style sheets"; reftests/token-names-escapes.html | automated + reftest | covered |
| HL-88 | [#token-syntax](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-syntax) | A `<custom-ident>` is no CSS-wide keyword and not `default` (CSS Values). | token-pseudo-element.html: "::token() takes no CSS-wide keyword as a name or a language" | automated | covered |
| HL-89 | [#token-syntax](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-syntax) | `::token(name)` is the text in tokens of that category, in any language. | reftests/js-names.html, reftests/css-selectors.html, reftests/html-tags.html, reftests/token-language.html | reftest | covered |
| HL-90 | [#token-syntax](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-syntax) | It matches only the originating element's own text: text in a child element is the child's. | reftests/originating-element.html | reftest | covered |
| HL-91 | [#token-syntax](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-syntax) | A name that isn't a category is valid and matches no text, and names are case-sensitive. | token-pseudo-element.html: "::token() with a name that is not a token category is still valid", "the category name is case-sensitive"; reftests/token-names.html | automated + reftest | covered |
| HL-92 | [#token-syntax](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-syntax) | `::token(name, language)` matches only tokens of that language, embedded ones too, under any of its names, in any ASCII case. | reftests/token-language.html; token-pseudo-element.html: "::token() with a language matches every name of the language" | reftest + automated | covered |
| HL-93 | [#token-syntax](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-syntax) | A language that isn't supported is valid and matches no text. | reftests/token-language.html, reftests/token-names.html; token-pseudo-element.html: "::token() takes an optional language, and an unknown language is still valid" | reftest + automated | covered |
| HL-94 | [#token-syntax](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-syntax) | The cascade decides between rules with and without a language (Selectors: a pseudo-element's specificity). | reftests/token-cascade.html; token-pseudo-element.html: "getComputedStyle() with ::token(name, language) has the declarations of all the rules that match" | reftest + automated | covered |
| HL-95 | [#token-syntax](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-syntax) | Highlight inheritance: a property that no rule sets comes from the parent element's `::token()`. | token-pseudo-element.html: "::token() properties that nothing else sets are inherited from the parent element (highlight inheritance)", "::token() inherits through every ancestor's ::token() of the same name, and only what no rule sets"; reftests/originating-element.html | automated + reftest | covered |
| HL-96 | [#token-syntax](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-syntax) | The applicable properties apply: `color`, `background-color`, `text-decoration`, `text-shadow`. | reftests/properties-applied.html, reftests/background-color.html | reftest | covered |
| HL-97 | [#token-syntax](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-syntax) | Other properties don't apply. | reftests/properties-not-applied.html | reftest | covered |
| HL-98 | [#token-syntax](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-syntax) | It never changes layout. | token-pseudo-element.html: "properties that would change layout have no effect in ::token()"; dom.html: "highlighting does not change layout", "highlighting doesn't change line breaks or the place of a character" | automated | covered |
| HL-99 | [#token-painting](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-painting) | `::highlight()` paints above tokens, whatever its priority, and a highlight without a color shows the token's. | reftests/painting-custom-highlight.html, reftests/painting-custom-highlight-priority.html | reftest | covered |
| HL-100 | [#token-painting](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-painting) | `::selection` paints above tokens. | reftests/painting-selection.html | reftest | covered |
| HL-101 | [#token-painting](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-painting) | `::target-text` paints above tokens. | reftests/painting-target-text.html | reftest | covered |
| HL-102 | [#token-painting](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-painting) | `::spelling-error` and `::grammar-error` paint above tokens. | manual/painting-manual.html, step 4 (spelling) | manual | partly: manual only, and for spelling only, because no test can make a browser find an error |
| HL-103 | [#default-theme](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#default-theme) | Each category but `operator` and `punctuation` "should" have a color. | token-pseudo-element.html: "the default theme colors every category except operator and punctuation" | automated | covered |
| HL-104 | [#default-theme](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#default-theme) | The colors follow the `color-scheme` of the code. | token-pseudo-element.html: "the default theme follows color-scheme", "the default theme matches code elements, and follows a change of color-scheme"; reftests/color-scheme.html | automated + reftest | covered |
| HL-105 | [#default-theme](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#default-theme) | Each "should" have a contrast ratio of at least 4.5:1 with `Canvas`, in both color schemes. | token-pseudo-element.html: "the default theme has a contrast ratio of at least 4.5:1 with Canvas in a light color scheme", "the default theme has a contrast ratio of at least 4.5:1 with Canvas in a dark color scheme" | automated | covered; it is a "should", so a browser with less contrast gets `PRECONDITION_FAILED` |
| HL-106 | [#default-theme](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#default-theme) | It is in the user agent style sheet, so any author rule wins over it, and `revert` goes back to it. | token-pseudo-element.html: "an author rule styles ::token()", "the default theme is in the user agent style sheet: any author rule overrides it", "revert in an author rule goes back to the default theme" | automated | covered |
| HL-107 | [#default-theme](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#default-theme) | It matches the `code` element, so code never inherits a color from an ancestor's `::token()`. | token-pseudo-element.html: "the default theme applies to the code element, so its color is not inherited from an ancestor's ::token()", "::token() inherits through every ancestor's ::token() of the same name, and only what no rule sets", "the default theme matches code elements, and follows a change of color-scheme"; reftests/originating-element.html | automated + reftest | covered |
| HL-126 | [#default-theme](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#default-theme) | Elements in the code inherit the colors that the code has. | token-pseudo-element.html: "an element in the code inherits the token colors of the code"; reftests/child-element.html | automated + reftest | covered |
| HL-108 | [#default-theme](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#default-theme) | The exact colors. | — | — | untestable: user agent defined. The [native demo](../demo/) shows the suggested ones |
| HL-109 | [#token-cssom](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-cssom) | `getComputedStyle()` with `::token(name)` returns the style from the rules without a language. | token-pseudo-element.html: "getComputedStyle() with ::token(name) leaves out the rules with a language" | automated | covered |
| HL-110 | [#token-cssom](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#token-cssom) | With a language, it returns the style from all the rules that match. | token-pseudo-element.html: "getComputedStyle() with ::token(name, language) has the declarations of all the rules that match", "getComputedStyle() with ::token(name, language) leaves out the rules with another language" | automated | covered |
| HL-111 | [#interaction](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#interaction) | Selecting works on the text as before. | dom.html: "selected highlighted code has the same text as plain code" | automated | covered |
| HL-112 | [#interaction](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#interaction) | Find in page works on the text as before. | find-in-page.tentative.html: "find matches text that crosses tokens"; manual/painting-manual.html, step 5 | proxy + manual | proxy: find in page has no API, so the test uses the non-standard `window.find()` |
| HL-113 | [#interaction](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#interaction) | Tokens never move the caret or change the undo history. | dom.html: "typing in editable highlighted code keeps the caret and the undo history" | testdriver | covered |
| HL-114 | [#interaction](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#interaction) | Highlighting works when script is turned off. | reftests/scripting-disabled.html | reftest | covered |
| HL-115 | [#interaction](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#interaction) | In forced colors mode, code shows in the text color. | manual/painting-manual.html, step 1 | manual | partly: manual only, because testdriver.js can't turn on forced colors |
| HL-116 | [#interaction](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#interaction) | Tokens print with their colors. | manual/painting-manual.html, step 3 | manual | partly: manual only, because the test runner here can't compare printed pages |
| HL-117 | [#a11y](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#a11y) | Highlighting adds no elements and changes no text. | dom.html: "highlighting adds no elements and changes no text", "highlighting a code element is no DOM mutation" | automated | covered |
| HL-118 | [#a11y](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#a11y) | It changes no role or name. | dom.html: "highlighted code has the same role and name as plain code", "the accessible name of an element with highlighted code in it is its text" | testdriver | covered |
| HL-119 | [#a11y](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#a11y) | It changes nothing else in the accessibility tree or in what a screen reader says, and exposes no token. | manual/assistive-technology-manual.html, all steps | manual | partly: manual only, because testdriver.js reads only roles and names |
| HL-120 | [#a11y](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#a11y) | User style sheets can restyle tokens. | — | — | untestable: a page can't install a user style sheet |
| HL-121 | [#security-privacy](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#security-privacy) | Highlighting fetches nothing. | dom.html: "highlighting runs no code and fetches nothing" | automated | covered |
| HL-122 | [#security-privacy](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#security-privacy) | `CSS.highlightLanguages` "must not" vary by user. | — | — | untestable: a page sees one user |
| HL-123 | [#security-privacy](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#security-privacy) | Tokenizing "should" take time linear in the length of the code; a browser may stop in very long code. | — | — | untestable: a "should" about speed, with a "may" that lets any result pass |
| HL-124 | [#changes-to-html](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#changes-to-html) | Where the text goes in the HTML and CSS standards. | — | — | untestable: editorial. What it changes is covered by the rows above |

## Changes to existing subtests (approved by the owner 2026-12-23)

Six existing subtests got a precondition, two of the default theme's became optional, and five reftests got new colors.
No subtest was moved or removed. One was renamed, after the owner decided that an author's token colors reach an element in the code.

| Subtest | Before | Now | Why |
| --- | --- | --- | --- |
| dom.html: "highlighting adds no elements and changes no text" | Passed in a browser without the feature, where nothing is highlighted. | First asserts that the browser highlights the element: `::token(keyword)` is supported and has the color of a rule in the test (not the default theme's, which is only a "should"), and the language is in `CSS.highlightLanguages`. The assertions are unchanged. | Vacuous without the feature. Stricter. |
| dom.html: "highlighting does not change layout" | The same. | The same precondition. | The same. |
| dom.html: "highlighted code has the same role and name as plain code" | The same. | The same precondition. | The same. |
| dom.html: "selected highlighted code has the same text as plain code" | The same. | The same precondition. | The same. |
| token-pseudo-element.html: "::token() needs one identifier, then optionally a comma and one more" | Passed without the feature, where every `::token()` is invalid. | First asserts that `::token(keyword)` is valid. The assertions are unchanged. | Vacuous without the feature. Stricter. |
| token-pseudo-element.html: "the default theme colors every category except operator and punctuation" | Passed without the feature, where `getComputedStyle()` returns no color for a pseudo-element it doesn't know, and no color isn't the code's color. | The same precondition as above. The assertions are unchanged. | Vacuous without the feature. Stricter. |
| token-pseudo-element.html: "the default theme colors every category except operator and punctuation", "the default theme follows color-scheme" | A theme without a color for a category failed. | It is `PRECONDITION_FAILED`, an optional feature. | [#default-theme](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#default-theme): "The user agent style sheet **should** give each token category except operator and punctuation a color, using light-dark()". |
| reftests/css.html, html.html, javascript.html, json.html, typescript.html | Two of the 13 colors were only 32 apart, and there was no `fuzzy` line, so Chromium's runner needed identical pixels, although `<span>` elements split the text and tokens don't. | The colors and the `fuzzy` line of the new reftests. The code and the expected tokens are the same. | The test could fail a correct browser over how it draws the edges of letters. |
| token-pseudo-element.html: "the default theme applies to every element, so its color is not inherited from an ancestor's ::token()" | The name said that the theme matches every element. | Renamed "the default theme applies to the code element, so …". The assertions are the same. | [#default-theme](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#default-theme): "The default theme matches the `code` element". |

## Expected failures of the polyfill

22 of the 133 subtests fail with the polyfill. "Limit of script" means that no script could pass the subtest;
"polyfill gap" that a script could, and this one doesn't; "polyfill bug" that the polyfill does something the spec
says is wrong.

| Subtest | Label | Why |
| --- | --- | --- |
| reftests/ts-import-as.html | polyfill bug | It takes the name after `as` in an import or an export for a type. |
| reftests/scripting-disabled.html | limit of script | Where script is off, no script can highlight. |
| reftests/shadow-tree.html | polyfill gap | It observes and styles the document only. |
| reftests/token-cascade.html | polyfill gap | A rule with a language is a separate highlight, which always paints on top. |
| reftests/token-names-escapes.html | polyfill gap | It finds `::token()` with a regular expression that doesn't read CSS escapes or comments. |
| copy.https.html: "the HTML copy carries a token's text-decoration" | polyfill gap | It copies `color` and `background-color` only. |
| dom.html: "tokens are not in CSS.highlights" | polyfill gap | Its tokens are custom highlights in the page's registry. It could wrap the registry to hide them. |
| drag.html: "dragging highlighted code writes the same text and the tokens' colors" | polyfill gap | It doesn't handle `dragstart`. |
| idl.html: "the highlight getter and setter work on HTML elements only" | polyfill gap | It doesn't check `this`. |
| token-pseudo-element.html: "::token() accepts every form of its grammar, and nothing else" | polyfill gap | The same regular expression. |
| token-pseudo-element.html: "::token() rules are kept in constructed style sheets" | polyfill gap | It rewrites `<style>` elements only. |
| token-pseudo-element.html: "getComputedStyle() with ::token(name, language) has the declarations of all the rules that match" | polyfill gap | It returns only the rules with that language. |
| token-pseudo-element.html: "getComputedStyle() with ::token(name, language) leaves out the rules with another language" | polyfill gap | The same. |
| token-pseudo-element.html: "revert in an author rule goes back to the default theme" | polyfill gap | Its theme is an author style sheet, which `revert` skips. It could rewrite `revert` too. |
| copy.https.html: "a token is copied with its color when the code has a color of its own" | polyfill bug | It writes black in place of the token's color. |
| copy.https.html: "the part of a token in a child element is copied with the color of that element's ::token()" | polyfill bug | It uses the code element's color for the whole token. |
| copy.https.html: "cutting highlighted code writes the same text and the tokens' colors" | polyfill bug | The text stays in the page after `execCommand("cut")`. |
| idl.html: "highlight reflects the attribute in no namespace" | polyfill bug | It reads an attribute with the same name in another namespace. |
| reftests/css-selectors-commas.html | polyfill bug | It splits a selector at a comma inside `:is()` or an attribute value. |
| reftests/html-script-legacy-types.html | polyfill bug | It doesn't know the older JavaScript MIME types, such as `text/javascript1.5` and `text/jscript`. |
| reftests/painting-custom-highlight-priority.html | polyfill bug | Its tokens have priority -1, so a page's highlight with a lower priority is painted below them. |
| token-pseudo-element.html: "::token() takes no CSS-wide keyword as a name or a language" | polyfill bug | It accepts `::token(inherit)`. |

To see that these tests can pass, they also ran on a scratch copy of the polyfill with the gaps mended. It passed all
but eight of the subtests that it was run on.

Four of the eight were checked against how Chrome handles the like features (`accessKey`, `::highlight()`): the two in
idl.html, the grammar, and constructed style sheets. **Nothing has passed three of the other four yet**:
reftests/scripting-disabled.html, `revert`, and the CSS-wide keywords.

The fourth, reftests/color-scheme.html, passes with the polyfill since its theme matches only `code` elements.

## Mutation check

65 broken copies of the polyfill (of the mended copy, so that the expected failures don't hide a mistake), each with
one plausible mistake, were run against these tests: a contextual keyword missed, `=` left plain, a JSON key before a
space colored as a string, a language alias missing, tokens not updated after an edit, a token cut at a child element,
a copy that names categories, and so on.

All 65 are caught. 63 were caught at first.

The other two, a setter that lowercases its value and a copy that changes the DOM for a moment, are caught by two
subtests added for them: idl.html: "highlight reflects any string, with no trimming, lowercasing, or limit to known
values", which another check used to hide, and copy.https.html: "copying makes no DOM mutation".

## Ambiguities

Questions for the spec's owner. Nothing here is tested unless it says so.

1. **Settled: text the table doesn't list** isn't in a token, except for what #tokenizing leaves to the browser: the code inside `${}`, regular
   expressions in some places, and other names in a type annotation. That is no longer only a note. The tests hide that text.
2. **Settled: text that fits two rows** goes by where the word is: after `.` or `?.` it is a property or a function, and after `new` a type, also
   before `(` (owner's decision, 2026-12-23).
3. **Settled: copying the author's own attribute.** It stays as it is; only the browser mustn't add the language or the category.
4. **Settled: the example** uses `text-decoration`, which applies to highlight pseudo-elements, and not `font-weight`.
5. **Settled: a child element inside a token** inherits the colors of the code, because the default theme matches only the `code` element
   (owner's decision, 2026-12-23).
6. **Contextual keywords used as names.** Is `from` in `const from = 1` a keyword? The JavaScript table lists the words
   with no condition, but the TypeScript one has a condition.
7. **CSS outside style rules' selectors and declarations.** What are `from` and `50%` in `@keyframes`, the parts of
   `@supports (display: grid)`, an unquoted `url(x)`, and a comment inside a selector? Is a descriptor name,
   such as `src` in `@font-face`, "the property name of a declaration"? reftests/css-descriptors.tentative.html says yes.
8. **Property names in CSS.** By the strict reading, only a declaration's own name is a property, so `--gap` in
   `var(--gap)` and `min-width` in `@media (min-width: 40em)` are plain text. The tests assert that.
9. **HTML text.** Is a `<` that starts no tag punctuation? Are the contents of `<title>` and `<textarea>` in highlighted
   HTML text, as the HTML parser says?
10. **Script types.** Settled: they are compared ASCII case-insensitively. What a parameter (`text/javascript; charset=utf-8`) does isn't said, and
    no test has one.
11. **White space before `(`.** Is `f` in `f (x)` "followed by `(`"? Is `#count` in `this.#count` an identifier after
    `.`?
12. **Nested code elements.** Is the text of a `<code highlight="css">` inside a `<code highlight="js">` in the tokens
    of both?
13. **"Should" in the default theme.** Colors for each category, their two color schemes, and the contrast are
    recommendations. The tests report a missing color or low contrast as `PRECONDITION_FAILED` (an optional feature),
    not as a failure.
14. **Which properties are copied**, and whether tokens side by side share an element, are an open issue in the spec
    (#issue-copy-markup). The tests check the color of each piece of text, `background-color`, and `text-decoration`,
    and accept any elements.
15. **The registry test.** idl.html has a copy of [languages.md](../languages.md), and has to change with it.
16. **Settled: renamed imports in TypeScript** aren't types: the row for `as` leaves out `import` and `export` declarations.
