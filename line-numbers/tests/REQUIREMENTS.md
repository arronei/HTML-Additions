# Line numbers and marked lines: requirements and tests

Every testable requirement in the [Line Numbers and Marked Lines
spec](https://arronei.github.io/HTML-Additions/line-numbers/spec/), section by section, with the subtests that check
it: the "must" statements, and what the spec states as plain facts in its definitions, algorithms, tables, IDL, and
accessibility section.

The ideas for later, the alternate proposals, and the open issues describe other designs and aren't rows. The default
style sheet is non-normative; it has a row only where a normative section or an example says the same.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (testdriver.js keyboard, pointer, clipboard, or accessibility)
- **reftest** (a page in [reftests/](reftests/) compared with a reference)
- **proxy** (a non-standard API that stands in for the real feature; the file is `.tentative`)
- **manual** (a person, with a page in [manual/](manual/) or the [native demo](../demo/))

Summary: 111 requirements.

- **97 covered**
- **1 covered by a proxy** (find-in-page)
- **7 partly** (the reason is in the row; 6 of them are manual only)
- **0 gaps**
- **6 untestable** (advice and requirements for authors, edits to other documents, and that something isn't there)

The tests had 38 subtests in 8 files, and 7 of them passed in stock Chromium. Now there are 148 subtests in 46 files (113 in 11
testharness.js files and 35 reftests) and three manual tests with 9 steps. **None passes without the feature**, so
[baseline-passes.json](baseline-passes.json) is empty.

**The syntax of a link to a line is an open issue in the spec and may change** (`#greet:L3` now; a fragment directive
such as `#greet:~:line=3` "may be the better design").

Everything that uses it is kept apart, so that it can be changed or dropped as a whole: [links.html](links.html), the
reftests whose name starts with `target` ([reftests/](reftests/)), and
[manual/links-manual.html](manual/links-manual.html). No other test has a line fragment.

The kind `target` in a `marklines` attribute, which css.html and contrast.html use to read its default color, doesn't
depend on the syntax.

Script can't read a number or a mark, but it can see how much room the numbers take: the gutter gets wider when the last number gets another
digit. [resources/helpers.js](resources/helpers.js) counts an element's source lines that way.

Subtest names are quoted exactly.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| LN-1 | [#lines](https://arronei.github.io/HTML-Additions/line-numbers/spec/#lines) | A line container is a `pre` or a `code` element; the attributes "do nothing on other elements". | gutter.html: "only pre and code are numbered, and not listing or xmp, which share an interface with pre"; dom.html: "the attributes do nothing on an element that is not pre or code" | automated | covered |
| LN-2 | [#lines](https://arronei.github.io/HTML-Additions/line-numbers/spec/#lines) | The line text is the text of all descendant text nodes, in tree order; child elements don't break it, and comments aren't part of it. | lines.html: "child elements don't break lines, and a line can cross them", "several text nodes make one text", "a code element inside pre is part of the pre element's text", "a code element's lines are its own"; reftests/numbers-lines.html, reftests/marks-lines.html | automated + reftest | covered |
| LN-3 | [#lines](https://arronei.github.io/HTML-Additions/line-numbers/spec/#lines) | Source lines are the parts of the line text between line breaks. A line feed is a line break. | lines.html: "each line feed ends a source line", "a br element and a line feed after it are two line breaks"; reftests/numbers-lines.html | automated + reftest | covered |
| LN-4 | [#lines](https://arronei.github.io/HTML-Additions/line-numbers/spec/#lines) | A `br` element among the descendants is a line break. | lines.html: "a br element is a line break", "a br element deeper in the tree is a line break"; reftests/numbers.html, reftests/numbers-lines.html | automated + reftest | covered |
| LN-5 | [#lines](https://arronei.github.io/HTML-Additions/line-numbers/spec/#lines) | Nothing else is a line break. | lines.html: "a carriage return, a form feed, and U+2028 don't end a source line" | automated | covered |
| LN-6 | [#lines](https://arronei.github.io/HTML-Additions/line-numbers/spec/#lines) | "If the line text ends with a line break, there is no empty source line after it." | lines.html: "there is no source line after a final line break", "only one final line break is left out", "a final br element adds no source line"; reftests/numbers.html, reftests/numbers-lines.html | automated + reftest | covered |
| LN-7 | [#lines](https://arronei.github.io/HTML-Additions/line-numbers/spec/#lines) | An element with empty line text has no source lines. | dom.html: "an element with no text has no source lines and no numbers"; reftests/numbers-lines.html | automated + reftest | covered |
| LN-8 | [#lines](https://arronei.github.io/HTML-Additions/line-numbers/spec/#lines) | The parser drops a newline after `<pre>` and not after `<code>` (note). | lines.html: "empty lines at the start and in the middle are source lines", "a newline straight after the code start tag is kept"; reftests/numbers-lines.html | automated + reftest | covered |
| LN-9 | [#lines](https://arronei.github.io/HTML-Additions/line-numbers/spec/#lines) | A source line that wraps is one source line, with one number beside its first line box and a mark on all of its line boxes. | lines.html: "a wrapped line is one source line"; reftests/numbers-and-marks.html, reftests/numbers-baseline.html, reftests/marks-line-boxes.html | automated + reftest | covered |
| LN-10 | [#lines](https://arronei.github.io/HTML-Additions/line-numbers/spec/#lines) | The first source line's number is the first line number; each later one is one more. | reftests/numbers.html, reftests/numbers-linestart.html; lines.html: "the first line number is linestart, by the rules for parsing integers, or 1" | reftest + automated | covered |
| LN-11 | [#example-code](https://arronei.github.io/HTML-Additions/line-numbers/spec/#example-code) | A `code` element with one of the attributes "is displayed as a block of preformatted text". | dom.html: "a code element with linenumbers or marklines is a block of preformatted text", "that a code element is a block is a default that an author can override"; reftests/numbers.html, reftests/marks.html | automated + reftest | covered |
| LN-12 | [#the-linenumbers-attribute](https://arronei.github.io/HTML-Additions/line-numbers/spec/#the-linenumbers-attribute) | `linenumbers` is a boolean attribute: present, whatever its value, the numbers are drawn. | gutter.html: "linestart and marklines alone draw no numbers" (which includes `linenumbers="false"`) | automated | covered |
| LN-13 | [#the-linestart-attribute](https://arronei.github.io/HTML-Additions/line-numbers/spec/#the-linestart-attribute) | The first line number is `linestart` by the rules for parsing integers, or 1 when it is absent or parsing fails. | lines.html: "the first line number is linestart, by the rules for parsing integers, or 1"; reftests/numbers.html, reftests/numbers-linestart.html | automated + reftest | covered |
| LN-14 | [#the-linestart-attribute](https://arronei.github.io/HTML-Additions/line-numbers/spec/#the-linestart-attribute) | `linestart` "must be a valid integer". | — | — | untestable: an authoring requirement |
| LN-15 | [#the-marklines-attribute](https://arronei.github.io/HTML-Additions/line-numbers/spec/#the-marklines-attribute) | `marklines` "must be one or more mark groups", and the grammar of a group. | — | — | untestable: an authoring requirement. What user agents do with every value is in the rows on find the marks |
| LN-16 | [#the-marklines-attribute](https://arronei.github.io/HTML-Additions/line-numbers/spec/#the-marklines-attribute) | A valid mark kind starts with an ASCII alpha and goes on with ASCII alphanumerics, `-`, and `_`. | reftests/marks-kinds.html, reftests/marks.html | reftest | covered |
| LN-17 | [#the-marklines-attribute](https://arronei.github.io/HTML-Additions/line-numbers/spec/#the-marklines-attribute) | Kinds are compared case-sensitively. | reftests/marks-kinds.html, reftests/marks-default-kind.html; css.html: "a kind with no default style has the plain default mark" | reftest + automated | covered |
| LN-18 | [#the-marklines-attribute](https://arronei.github.io/HTML-Additions/line-numbers/spec/#the-marklines-attribute) | "Authors should write them in lowercase." | — | — | untestable: advice to authors |
| LN-19 | [#the-marklines-attribute](https://arronei.github.io/HTML-Additions/line-numbers/spec/#the-marklines-attribute) | Find the marks: the value is strictly split on semicolons; an empty group marks nothing and the others still count. | reftests/marks-tokens.html, reftests/marks-kinds.html | reftest | covered |
| LN-20 | [#the-marklines-attribute](https://arronei.github.io/HTML-Additions/line-numbers/spec/#the-marklines-attribute) | Find the marks: the kind is the part before the first colon, stripped of ASCII whitespace; the rest is the tokens, later colons included. | reftests/marks-kinds.html, reftests/marks.html | reftest | covered |
| LN-21 | [#the-marklines-attribute](https://arronei.github.io/HTML-Additions/line-numbers/spec/#the-marklines-attribute) | Find the marks: a group whose kind isn't valid is ignored, and not the groups after it. | reftests/marks-kinds.html, reftests/marks.html | reftest | covered |
| LN-22 | [#the-marklines-attribute](https://arronei.github.io/HTML-Additions/line-numbers/spec/#the-marklines-attribute) | Find the marks: tokens are split on ASCII whitespace, and on nothing else. | reftests/marks-tokens.html | reftest | covered |
| LN-23 | [#the-marklines-attribute](https://arronei.github.io/HTML-Additions/line-numbers/spec/#the-marklines-attribute) | Find the marks: a token that is a valid integer, negative ones included, marks the line with that number. | reftests/marks.html, reftests/marks-tokens.html | reftest | covered |
| LN-24 | [#the-marklines-attribute](https://arronei.github.io/HTML-Additions/line-numbers/spec/#the-marklines-attribute) | Find the marks: a token of two valid non-negative integers and a hyphen marks the range, both ends included; a reversed one marks nothing. | reftests/marks-tokens.html, reftests/marks.html | reftest | covered |
| LN-25 | [#the-marklines-attribute](https://arronei.github.io/HTML-Additions/line-numbers/spec/#the-marklines-attribute) | Find the marks: any other token is ignored, and not the tokens after it. | reftests/marks-tokens.html, reftests/marks.html | reftest | covered |
| LN-26 | [#the-marklines-attribute](https://arronei.github.io/HTML-Additions/line-numbers/spec/#the-marklines-attribute) | Find the marks: a group without a kind marks its lines with no kind, and a line can have several kinds. | reftests/marks-kinds.html, reftests/marks-cascade.html, reftests/target-kinds.html | reftest | covered |
| LN-27 | [#the-marklines-attribute](https://arronei.github.io/HTML-Additions/line-numbers/spec/#the-marklines-attribute) | The numbers are line numbers, "so they follow linestart". | reftests/marks.html, reftests/marks-dynamic.html, reftests/marks-lines.html | reftest | covered |
| LN-28 | [#the-marklines-attribute](https://arronei.github.io/HTML-Additions/line-numbers/spec/#the-marklines-attribute) | `marklines` works with or without `linenumbers`. | reftests/marks.html, reftests/numbers-and-marks.html; gutter.html: "linestart and marklines alone draw no numbers" | reftest + automated | covered |
| LN-29 | [#the-marklines-attribute](https://arronei.github.io/HTML-Additions/line-numbers/spec/#the-marklines-attribute) | "Numbers that match no source line mark nothing." | reftests/marks.html, reftests/marks-tokens.html | reftest | covered |
| LN-30 | [#well-known-kinds](https://arronei.github.io/HTML-Additions/line-numbers/spec/#well-known-kinds) | By default `added` is a green tint and `removed` a red one. | css.html: "by default added lines are green and removed lines are red", "the plain mark and the kinds added, removed, and target have default colors that differ" | automated | covered |
| LN-31 | [#well-known-kinds](https://arronei.github.io/HTML-Additions/line-numbers/spec/#well-known-kinds) | By default `target` has the color of `<mark>`. | css.html: "by default target lines have the color of a mark element" | automated | covered |
| LN-32 | [#well-known-kinds](https://arronei.github.io/HTML-Additions/line-numbers/spec/#well-known-kinds) | A mark with no kind, or a kind that has no default style, gets the plain default mark. | reftests/marks-default-kind.html; css.html: "a kind with no default style has the plain default mark" | reftest + automated | covered |
| LN-33 | [#the-idl-attributes](https://arronei.github.io/HTML-Additions/line-numbers/spec/#the-idl-attributes) | `lineNumbers`, `lineStart`, and `markLines` are attributes of `HTMLElement`, on every HTML element. | idl.html: "the IDL attributes are on HTMLElement", "the IDL attributes are regular attributes of HTMLElement and of nothing above it" | automated | covered |
| LN-34 | [#the-idl-attributes](https://arronei.github.io/HTML-Additions/line-numbers/spec/#the-idl-attributes) | `lineNumbers` reflects `linenumbers` as a boolean. | idl.html: "lineNumbers reflects linenumbers on pre", "lineNumbers reflects linenumbers on code", "lineNumbers reflects linenumbers on div", "markLines is a string and lineNumbers a boolean" | automated | covered |
| LN-35 | [#the-idl-attributes](https://arronei.github.io/HTML-Additions/line-numbers/spec/#the-idl-attributes) | `markLines` reflects `marklines` as a string. | idl.html: "markLines reflects marklines on pre", "markLines reflects marklines on code", "markLines reflects marklines on div", "markLines is a string and lineNumbers a boolean" | automated | covered |
| LN-36 | [#the-idl-attributes](https://arronei.github.io/HTML-Additions/line-numbers/spec/#the-idl-attributes) | `lineStart` reflects `linestart` as a `long`, with the default value 1. | idl.html: "lineStart reflects linestart on pre, with a default of 1", "lineStart reflects linestart on code, with a default of 1", "lineStart reflects linestart on div, with a default of 1", "lineStart is a long: what is written, what is out of range, and what is parsed" | automated | covered |
| LN-37 | [#the-idl-attributes](https://arronei.github.io/HTML-Additions/line-numbers/spec/#the-idl-attributes) | The three are `[CEReactions]`. | idl.html: "the setters are [CEReactions]" | automated | covered |
| LN-38 | [#the-attributes](https://arronei.github.io/HTML-Additions/line-numbers/spec/#the-attributes) | The attributes work in HTML markup in any case, and are kept by cloning and serialization (HTML). | idl.html: "the attributes work in markup in any case, and on a clone" | automated | covered |
| LN-39 | [#rendering-numbers](https://arronei.github.io/HTML-Additions/line-numbers/spec/#rendering-numbers) | An element shows line numbers while it has `linenumbers` and no ancestor line container that has it. | gutter.html: "only an ancestor line container with linenumbers takes the numbers from an element", "an inner element is numbered as soon as its ancestor is not"; dom.html: "a numbered element inside a numbered element is not numbered again"; reftests/numbers.html, reftests/numbers-nested.html | automated + reftest | covered |
| LN-40 | [#rendering-numbers](https://arronei.github.io/HTML-Additions/line-numbers/spec/#rendering-numbers) | …in a shadow tree too; an ancestor is one in the same tree. | gutter.html: "elements in a shadow tree are numbered" | automated | covered |
| LN-41 | [#rendering-numbers](https://arronei.github.io/HTML-Additions/line-numbers/spec/#rendering-numbers) | Each source line's number is drawn in decimal digits, the same digits in every language and direction (also #interaction). | reftests/numbers.html, reftests/numbers-linestart.html, reftests/numbers-rtl.html | reftest | covered |
| LN-42 | [#rendering-numbers](https://arronei.github.io/HTML-Additions/line-numbers/spec/#rendering-numbers) | The gutter is at the inline-start side: on the right in a right-to-left element, at the top in a vertical one. | gutter.html: "the gutter is on the right in a right-to-left element", "the gutter is at the top in a vertical writing mode"; reftests/numbers-rtl.html, reftests/numbers-vertical.html | automated + reftest | covered |
| LN-43 | [#rendering-numbers](https://arronei.github.io/HTML-Additions/line-numbers/spec/#rendering-numbers) | The gutter is wide enough for the widest number. | dom.html: "the gutter is as wide as the widest number"; lines.html: "the numbers follow every kind of change to the text"; reftests/numbers.html, reftests/numbers-linestart.html | automated + reftest | covered |
| LN-44 | [#rendering-numbers](https://arronei.github.io/HTML-Additions/line-numbers/spec/#rendering-numbers) | The numbers are aligned to the gutter's inline-end edge. | reftests/numbers.html, reftests/numbers-rtl.html, reftests/numbers-vertical.html, reftests/numbers-and-marks.html | reftest | covered |
| LN-45 | [#rendering-numbers](https://arronei.github.io/HTML-Additions/line-numbers/spec/#rendering-numbers) | A number is on the baseline of its source line's first line box, and not repeated on the others. | reftests/numbers-baseline.html, reftests/numbers-and-marks.html | reftest | covered |
| LN-46 | [#rendering-numbers](https://arronei.github.io/HTML-Additions/line-numbers/spec/#rendering-numbers) | Empty source lines have a number. | reftests/numbers.html, reftests/numbers-lines.html | reftest | covered |
| LN-47 | [#rendering-numbers](https://arronei.github.io/HTML-Additions/line-numbers/spec/#rendering-numbers) | The gutter takes space from the content box, so the text starts after it; the padding and the element's own box stay. | dom.html: "the gutter takes space from the content box"; gutter.html: "the gutter is inside the padding", "an element sized by its contents makes room for the gutter"; reftests/marks-content-box.html | automated + reftest | covered |
| LN-48 | [#rendering-numbers](https://arronei.github.io/HTML-Additions/line-numbers/spec/#rendering-numbers) | Wrapped text doesn't run under the numbers. | gutter.html: "wrapped text does not run under the numbers", "wrapped text does not run under the numbers, also in the last line"; reftests/numbers-and-marks.html | automated + reftest | covered |
| LN-49 | [#rendering-numbers](https://arronei.github.io/HTML-Additions/line-numbers/spec/#rendering-numbers) | When the element scrolls in the inline direction, the gutter stays in place and the text scrolls beside it. | reftests/numbers-scroll.html | reftest | covered |
| LN-50 | [#rendering-numbers](https://arronei.github.io/HTML-Additions/line-numbers/spec/#rendering-numbers) | The numbers follow a change to the text or an attribute at the next rendering update. | lines.html: "the numbers follow every kind of change to the text"; dom.html: "the numbers follow the attributes and the text"; reftests/numbers-nested.html, reftests/numbers-and-marks.html | automated + reftest | covered |
| LN-51 | [#rendering-numbers](https://arronei.github.io/HTML-Additions/line-numbers/spec/#rendering-numbers) | The numbers can't be selected. | dom.html: "the numbers are not in the selected text", "the numbers are not in the text of an ancestor, or in a selection of the whole page"; interaction.html: "dragging over the numbers selects text and no numbers"; manual/numbers-and-marks-manual.html, step 2 (that they don't look selected) | automated + testdriver + manual | covered |
| LN-52 | [#rendering-numbers](https://arronei.github.io/HTML-Additions/line-numbers/spec/#rendering-numbers) | They are not in copied data, in either format. | copy.https.html: "the numbers are not copied, as plain text or as HTML" | testdriver | covered |
| LN-53 | [#rendering-numbers](https://arronei.github.io/HTML-Additions/line-numbers/spec/#rendering-numbers) | They are not in dragged data, in either format. | manual/numbers-and-marks-manual.html, step 2 | manual | partly: manual only (testdriver.js can't drag a selection), and only the plain text |
| LN-54 | [#rendering-numbers](https://arronei.github.io/HTML-Additions/line-numbers/spec/#rendering-numbers) | Find-in-page must not match them. | find-in-page.tentative.html: "find does not match the numbers"; manual/numbers-and-marks-manual.html, step 1 | proxy + manual | proxy: the non-standard `window.find()` stands in for the find bar |
| LN-55 | [#rendering-numbers](https://arronei.github.io/HTML-Additions/line-numbers/spec/#rendering-numbers) | They are not in `textContent` or `innerText`, and the document is unchanged. | dom.html: "numbers and marks add no nodes and change no text", "the numbers are not in the text of an ancestor, or in a selection of the whole page", "drawing the numbers and marks does not change the document" | automated | covered |
| LN-56 | [#rendering-numbers](https://arronei.github.io/HTML-Additions/line-numbers/spec/#rendering-numbers) | A click on a number does nothing by default. | interaction.html: "clicking a number does nothing" | testdriver | covered |
| LN-57 | [#rendering-marks](https://arronei.github.io/HTML-Additions/line-numbers/spec/#rendering-marks) | A mark is painted behind the text and above the element's own background. | reftests/marks-content-box.html, reftests/marks.html | reftest | covered |
| LN-58 | [#rendering-marks](https://arronei.github.io/HTML-Additions/line-numbers/spec/#rendering-marks) | A mark covers every line box of its source line. | reftests/marks.html, reftests/marks-line-boxes.html, reftests/numbers-and-marks.html | reftest | covered |
| LN-59 | [#rendering-marks](https://arronei.github.io/HTML-Additions/line-numbers/spec/#rendering-marks) | A mark spans the whole content box, gutter included, and not only the text; and nothing outside it. | reftests/marks-content-box.html, reftests/numbers-and-marks.html, reftests/numbers-rtl.html, reftests/numbers-vertical.html | reftest | covered |
| LN-60 | [#rendering-marks](https://arronei.github.io/HTML-Additions/line-numbers/spec/#rendering-marks) | Marks on consecutive lines join with no gap. | reftests/marks-line-boxes.html, reftests/marks.html | reftest | covered |
| LN-61 | [#rendering-marks](https://arronei.github.io/HTML-Additions/line-numbers/spec/#rendering-marks) | A line has one mark, however many groups and kinds name it. | reftests/marks-once.html, reftests/marks-cascade.html | reftest | covered |
| LN-62 | [#rendering-marks](https://arronei.github.io/HTML-Additions/line-numbers/spec/#rendering-marks) | In an element that isn't a block container a mark covers the boxes of the line's text and nothing more. | reftests/marks-inline.html, reftests/target-inline.html | reftest | covered |
| LN-63 | [#rendering-marks](https://arronei.github.io/HTML-Additions/line-numbers/spec/#rendering-marks) | A mark is paint only: it changes no layout, no text, and no document. | gutter.html: "marks don't change layout, whatever their border, outline, and shadow"; dom.html: "drawing the numbers and marks does not change the document" | automated | covered |
| LN-64 | [#rendering-marks](https://arronei.github.io/HTML-Additions/line-numbers/spec/#rendering-marks) | Marks belong to their line: they scroll with it, and each nested line container has its own. | reftests/marks-scroll.html, reftests/marks-lines.html | reftest | covered |
| LN-65 | [#interaction](https://arronei.github.io/HTML-Additions/line-numbers/spec/#interaction) | Marks follow the attributes, and stay on their line number when the text changes. | reftests/marks-dynamic.html, reftests/numbers-and-marks.html | reftest | covered |
| LN-66 | [#interaction](https://arronei.github.io/HTML-Additions/line-numbers/spec/#interaction) | In an editable element the numbers and marks follow the text as the user types. | interaction.html: "the numbers follow the text as the user types"; reftests/marks-dynamic.html (the marks, by script) | testdriver + reftest | covered |
| LN-67 | [#css](https://arronei.github.io/HTML-Additions/line-numbers/spec/#css) | `::line-number` is valid, and takes no argument. | css.html: "::line-number, ::marked-line, and ::marked-line() with any identifier are valid selectors", "::marked-line() takes one identifier, and ::line-number takes nothing" | automated | covered |
| LN-68 | [#css](https://arronei.github.io/HTML-Additions/line-numbers/spec/#css) | `::line-number` is a tree-abiding pseudo-element: it inherits from its element, and can follow `::slotted()` and `::part()`. | css.html: "::line-number inherits from its element", "::line-number can follow ::slotted() and ::part(), as every tree-abiding pseudo-element can" | automated | covered |
| LN-69 | [#css](https://arronei.github.io/HTML-Additions/line-numbers/spec/#css) | One rule styles every number, and the properties that apply to `::marker` apply: color, fonts, and `content`. | css.html: "an author rule styles ::line-number"; reftests/numbers-style.html, reftests/numbers-content.html, reftests/numbers.html | automated + reftest | covered |
| LN-70 | [#css](https://arronei.github.io/HTML-Additions/line-numbers/spec/#css) | …and so do `background-color`, `padding`, `border`, and `opacity`. | reftests/numbers-style.html, reftests/numbers.html | reftest | covered |
| LN-71 | [#css](https://arronei.github.io/HTML-Additions/line-numbers/spec/#css) | `::marked-line` is valid, and one rule styles every mark, whatever its kinds. | css.html: "::line-number, ::marked-line, and ::marked-line() with any identifier are valid selectors", "author rules style ::marked-line and ::marked-line() with a kind of the author's"; reftests/marks-kinds.html, reftests/marks-cascade.html | automated + reftest | covered |
| LN-72 | [#selectordef-marked-line-kind](https://arronei.github.io/HTML-Additions/line-numbers/spec/#selectordef-marked-line-kind) | `::marked-line( <ident> )` takes exactly one identifier, any identifier. | css.html: "::marked-line() takes one identifier, and ::line-number takes nothing", "::marked-line() takes any CSS identifier, CSS-wide keywords and escapes included" | automated | covered |
| LN-73 | [#selectordef-marked-line-kind](https://arronei.github.io/HTML-Additions/line-numbers/spec/#selectordef-marked-line-kind) | It represents the marks of the lines that have that kind. | reftests/marks-kinds.html, reftests/marks.html, reftests/target-kinds.html; css.html: "author rules style ::marked-line and ::marked-line() with a kind of the author's" | reftest + automated | covered |
| LN-74 | [#css](https://arronei.github.io/HTML-Additions/line-numbers/spec/#css) | All the rules that match a mark cascade together with the same specificity: the last declaration of each property wins, whatever the order of the kinds in the attribute. | reftests/marks-cascade.html, reftests/target-kinds.html | reftest | covered |
| LN-75 | [#css](https://arronei.github.io/HTML-Additions/line-numbers/spec/#css) | `background` applies to a mark. | reftests/marks-image.html, reftests/marks.html | reftest | covered |
| LN-76 | [#css](https://arronei.github.io/HTML-Additions/line-numbers/spec/#css) | `box-shadow` applies to a mark. | reftests/marks-shadow.html | reftest | covered |
| LN-77 | [#css](https://arronei.github.io/HTML-Additions/line-numbers/spec/#css) | `outline` applies to a mark. | reftests/marks-outline.html | reftest | covered |
| LN-78 | [#css](https://arronei.github.io/HTML-Additions/line-numbers/spec/#css) | `border-inline-start` applies to a mark. | reftests/marks-border.html | reftest | covered |
| LN-79 | [#css](https://arronei.github.io/HTML-Additions/line-numbers/spec/#css) | `opacity` applies to a mark. | reftests/marks-opacity.html | reftest | covered |
| LN-80 | [#css](https://arronei.github.io/HTML-Additions/line-numbers/spec/#css) | Properties set on a mark inherit to the text of its line, as from `::first-line`: `color` and `font-weight`. | reftests/marks-text-style.html, reftests/marks-cascade.html | reftest | covered |
| LN-81 | [#css](https://arronei.github.io/HTML-Additions/line-numbers/spec/#css) | The pseudo-elements work in every kind of style sheet, and serialize as written (CSSOM). | css.html: "the pseudo-elements work in every kind of style sheet" | automated | covered |
| LN-82 | [#default-style-sheet](https://arronei.github.io/HTML-Additions/line-numbers/spec/#default-style-sheet) | The default numbers are quieter than the text (non-normative). | css.html: "the default numbers are quieter than the text" | automated | covered |
| LN-83 | [#line-links](https://arronei.github.io/HTML-Additions/line-numbers/spec/#line-links) | A line fragment is an ID, `:L`, a number, and optionally `-L` and a second number. It works on a `code` element too, and needs neither `linenumbers` nor `marklines`. | links.html: "a line fragment scrolls to the line", "a range scrolls to its first line", "a line fragment works on a code element", "the numbers in a line fragment are line numbers, and the element needs no linenumbers attribute"; reftests/target.html | automated + reftest | covered |
| LN-84 | [#line-links](https://arronei.github.io/HTML-Additions/line-numbers/spec/#line-links) | Parse a line fragment: the split is at the last `:L`, and the ID isn't empty. | links.html: "the ID is what comes before the last :L, after percent-decoding", "a fragment that is not a line fragment of a line container scrolls nowhere" | automated | covered |
| LN-85 | [#line-links](https://arronei.github.io/HTML-Additions/line-numbers/spec/#line-links) | Parse a line fragment: the numbers are valid non-negative integers, and the second must not be less than the first; anything else is no line fragment. | links.html: "zero, leading zeros, and a range of one line", "a fragment that is not a line fragment of a line container scrolls nowhere", "more fragments that are not links to lines" | automated | covered |
| LN-86 | [#line-links](https://arronei.github.io/HTML-Additions/line-numbers/spec/#line-links) | Parse a line fragment: the element is the first with the ID, and null when it isn't a line container. | links.html: "more fragments that are not links to lines", "a fragment that is not a line fragment of a line container scrolls nowhere" | automated | covered |
| LN-87 | [#line-links](https://arronei.github.io/HTML-Additions/line-numbers/spec/#line-links) | Select the indicated part: the line fragment is parsed from the decoded fragment. | links.html: "the ID is what comes before the last :L, after percent-decoding" | automated | covered |
| LN-88 | [#line-links](https://arronei.github.io/HTML-Additions/line-numbers/spec/#line-links) | An element found by the whole fragment, by ID or `a name`, encoded or decoded, always wins. | links.html: "an element whose ID is the whole fragment wins", "an element found by the whole fragment, encoded or by name, wins" | automated | covered |
| LN-89 | [#line-links](https://arronei.github.io/HTML-Additions/line-numbers/spec/#line-links) | The line target is set to null first, so another fragment clears the target lines, and changing the URL without navigating doesn't. | reftests/target.html, reftests/target-cleared.html, reftests/target-history.html | reftest | covered |
| LN-90 | [#line-links](https://arronei.github.io/HTML-Additions/line-numbers/spec/#line-links) | The element is the target element: `:target` matches it. | links.html: "the line container is the target element", ":target follows the latest line fragment" | automated | covered |
| LN-91 | [#line-links](https://arronei.github.io/HTML-Additions/line-numbers/spec/#line-links) | Focus and sequential focus navigation start at the element. | links.html: "focus moves as for a link to the element" | testdriver | covered |
| LN-92 | [#line-links](https://arronei.github.io/HTML-Additions/line-numbers/spec/#line-links) | Everything else is as for a link to the element: closed `details` ancestors open, a page loaded with the fragment and a link followed twice scroll. | links.html: "a closed details element around the target opens", "a page loaded with a line fragment scrolls to the line", "following a link element, twice" | automated | covered |
| LN-93 | [#line-links](https://arronei.github.io/HTML-Additions/line-numbers/spec/#line-links) | The target lines are the source lines whose numbers are in the range; they "follow the document". | reftests/target.html, reftests/target-follows.html | reftest | covered |
| LN-94 | [#line-links](https://arronei.github.io/HTML-Additions/line-numbers/spec/#line-links) | The target lines are marked with the kind `target`, along with their other kinds. | reftests/target.html, reftests/target-kinds.html, reftests/target-inline.html | reftest | covered |
| LN-95 | [#line-links](https://arronei.github.io/HTML-Additions/line-numbers/spec/#line-links) | The first target line is scrolled into view "instead of the element, at the block start of the viewport". | links.html: "a line fragment scrolls to the line", "the line is scrolled to the top, not the element", "a range that only partly exists, and a wrapped line", "a scroll box around the element scrolls to the line" | automated | covered |
| LN-96 | [#line-links](https://arronei.github.io/HTML-Additions/line-numbers/spec/#line-links) | The element's own scroll box is scrolled too, "so that the line is in view". | links.html: "the element's own scroll box scrolls to the line", "the element's own scroll box scrolls both ways" | automated | covered |
| LN-97 | [#line-links](https://arronei.github.io/HTML-Additions/line-numbers/spec/#line-links) | When no source line has a number in the range, the element is scrolled to. | links.html: "a line fragment with a number no line has scrolls to the element", "a page loaded with a line fragment scrolls to the element when no line has the number" | automated | covered |
| LN-98 | [#line-links](https://arronei.github.io/HTML-Additions/line-numbers/spec/#line-links) | A link to a line gives the element no attribute, and doesn't make a `code` element a block. | links.html: "a link to a line changes neither the element nor its display"; reftests/target-inline.html | automated + reftest | covered |
| LN-99 | [#line-links](https://arronei.github.io/HTML-Additions/line-numbers/spec/#line-links) | A fragment directive is removed first, so a URL can have both (note). | links.html: "a fragment directive after a line fragment is not part of it" | automated | partly: that the text directive also works isn't tested, because it needs a navigation with user activation |
| LN-100 | [#a11y](https://arronei.github.io/HTML-Additions/line-numbers/spec/#a11y) | Assistive technologies read a numbered element exactly as they read it without numbers. | accessibility.html: "the numbers are not part of an accessible name", "the attributes don't change an element's role or name"; manual/assistive-technology-manual.html, step 1 | testdriver + manual | covered |
| LN-101 | [#a11y](https://arronei.github.io/HTML-Additions/line-numbers/spec/#a11y) | Each source line's number should be exposed as a property of the line. | manual/assistive-technology-manual.html, step 2 | manual | partly: manual only (testdriver.js reads a role and a name, and nothing else) |
| LN-102 | [#a11y](https://arronei.github.io/HTML-Additions/line-numbers/spec/#a11y) | That a line is marked should be exposed; `added` and `removed` as `ins` and `del` are, and other kinds as a plain mark. | manual/assistive-technology-manual.html, step 3 | manual | partly: manual only, as above |
| LN-103 | [#a11y](https://arronei.github.io/HTML-Additions/line-numbers/spec/#a11y) | "authors should say in the surrounding text which lines matter and why", and show a + or − sign in a diff. | — | — | untestable: advice to authors |
| LN-104 | [#a11y](https://arronei.github.io/HTML-Additions/line-numbers/spec/#a11y) | The default marks must differ by more than hue. | manual/numbers-and-marks-manual.html, step 4 | manual | partly: manual only (the spec gives no threshold to compute) |
| LN-105 | [#a11y](https://arronei.github.io/HTML-Additions/line-numbers/spec/#a11y) | The default marks must leave the text with at least 4.5:1 contrast in both color schemes. | contrast.html: "the default plain mark leaves text with at least 4.5:1 contrast in the light color scheme", and the seven like it for the other marks and the dark scheme | automated | covered |
| LN-106 | [#a11y](https://arronei.github.io/HTML-Additions/line-numbers/spec/#a11y) | The default number color needs at least 4.5:1 contrast, also on lines with a default mark. | contrast.html: "the default numbers have at least 4.5:1 contrast in the light color scheme", "the default numbers have at least 4.5:1 contrast in the dark color scheme", "the default numbers have at least 4.5:1 contrast on every default mark in the light color scheme", "the default numbers have at least 4.5:1 contrast on every default mark in the dark color scheme" | automated | covered |
| LN-107 | [#a11y](https://arronei.github.io/HTML-Additions/line-numbers/spec/#a11y) | The default marks must be visible in forced colors mode, and should use `Mark`, `Highlight`, or an outline. | manual/numbers-and-marks-manual.html, step 3 | manual | partly: manual only (testdriver.js can't turn on forced colors) |
| LN-108 | [#a11y](https://arronei.github.io/HTML-Additions/line-numbers/spec/#a11y) | After a line fragment, reading should start at the first target line where the platform allows it. | manual/links-manual.html, step 2 | manual | partly: manual only |
| LN-109 | [#security-privacy](https://arronei.github.io/HTML-Additions/line-numbers/spec/#security-privacy) | The default `target` style differs from the default mark, and the page can restyle it. | css.html: "the plain mark and the kinds added, removed, and target have default colors that differ"; reftests/target.html, reftests/target-kinds.html; manual/links-manual.html, step 1 | automated + reftest + manual | covered |
| LN-110 | [#security-privacy](https://arronei.github.io/HTML-Additions/line-numbers/spec/#security-privacy) | The numbers and marks fetch nothing, expose nothing new to script, and store nothing; "no event says whether a line was found". | — | — | untestable: that something isn't there. What script can see of the document is covered in #rendering-numbers |
| LN-111 | [#changes-to-html](https://arronei.github.io/HTML-Additions/line-numbers/spec/#changes-to-html) | The edits to the HTML Standard and to CSS Pseudo-Elements. | — | — | untestable: edits to other documents. What they say is in the rows above |

## Changes to existing subtests (approved by the owner 2026-12-23)

No subtest was renamed or removed.

**Loosened or corrected.** Each of these could fail a browser that does what the spec says.

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| css.html "the default numbers are quieter than the text" | The computed color had to start with `rgb`. | It has to be any CSS color. That it differs from the text's is still asserted. | A default of, say, `color-mix(in srgb, …)` computes to `color(srgb …)`. #default-style-sheet: "*This section is non-normative.*" #example-intro: "The colours are the user agent's choice."<br><br>What the subtest still asks, that the computed `color` differs from the text's, is non-normative too: a browser that makes its numbers quieter with `opacity` alone would fail it. That assertion was here before and is unchanged. |
| reftests/marks.html, reftests/numbers-and-marks.html, reftests/target.html | Set only `background-color` on the marks, so any other default style of `added`, `removed`, or `target` made them fail. | A rule at the start puts the other properties of a mark (font, border, outline, shadow, opacity, text decoration, color, background image) at their initial values. The rest is the same. | #a11y: "The default marks must differ by more than hue", so a browser is expected to add something like an outline or a border. |
| reftests/numbers.html, reftests/numbers-and-marks.html | Set only the color, end padding, and digits of the numbers. | The same kind of rule for `::line-number` (font, opacity, background, border, padding). | #default-style-sheet, "*This section is non-normative*": a browser's default numbers can have a border or a background ("… `background-color`, `padding`, `border`, and `opacity`" apply, #css), or another font. |

**Strengthened, because they were vacuous**: they passed in a browser without the feature, and were listed as guards. The assertions are the same.

| Subtest | Old behavior | New behavior |
| --- | --- | --- |
| dom.html "numbers and marks add no nodes and change no text" | Passed with nothing drawn. | First, the element has a gutter and the `::marked-line` selectors parse. |
| dom.html "the numbers are not in the selected text" | As above. | First, the element has a gutter. |
| dom.html "the attributes do nothing on an element that is not pre or code" | As above. | First, a `pre` with the same attributes has a gutter. |
| dom.html "an element with no text has no source lines and no numbers" | As above. | First, a `pre` with text has a gutter. |
| css.html "::marked-line() takes one identifier, and ::line-number takes nothing" | Passed because nothing parsed. | First, the valid forms parse. |
| links.html "an element whose ID is the whole fragment wins" | Passed because no line fragment worked. | First, `#block:L3` scrolls to line 3. |
| links.html "a fragment that is not a line fragment of a line container scrolls nowhere" | As above. | As above. |

## Polyfill results

`node tools/run-tests.mjs --polyfill line-numbers`: 114 of 148 subtests pass, and the 34 in
[expected-failures.json](../polyfill/expected-failures.json) fail for these reasons (only its default colors were changed). None is a **limit of
script**: the reference model below is a script and passes them all, though it does so in ways a polyfill for real pages shouldn't.

- **Polyfill gaps** (25: script could, the polyfill doesn't):
  - After a line fragment the element doesn't become the target element, isn't focused, and closed `details` around it
    don't open (5): links.html "the line container is the target element", ":target follows the latest line fragment",
    "focus moves as for a link to the element", "a link to a line changes neither the element nor its display", and "a
    closed details element around the target opens".

    The polyfill's README said that script can't do this. It can: go to `#greet`, then put `#greet:L3` back with
    `history.replaceState()`, which leaves `:target` and the focus alone.
  - links.html "following a link element, twice" (1): it listens to `hashchange`, which doesn't fire for the same URL.
  - Only the background color of a mark is drawn, and a rule with a kind always wins (8): reftests/marks-border.html, marks-image.html, marks-opacity.html,
    marks-outline.html, marks-shadow.html, marks-text-style.html, marks-cascade.html, and target-kinds.html.
  - Marks in an inline element aren't drawn (2): reftests/marks-inline.html and target-inline.html.
  - The gutter scrolls away (1, reftests/numbers-scroll.html), marks are misplaced in vertical writing modes (1, reftests/numbers-vertical.html), and `content` on
    `::line-number` is overridden (1, reftests/numbers-content.html).
  - css.html "the pseudo-elements work in every kind of style sheet" (1): only `<style>` elements are rewritten.
  - gutter.html "elements in a shadow tree are numbered" (1).
  - dom.html "drawing the numbers and marks does not change the document" (1): it sets a `data-ln-id` attribute.
  - accessibility.html "the numbers are not part of an accessible name" (1): the numbers are generated content without alternative text (`content: "1" / ""`), so
    a name that comes from the contents has them.
  - css.html "a kind with no default style has the plain default mark" (1): the mark is drawn right, but `getComputedStyle()` says it's transparent.
  - idl.html "the IDL attributes are regular attributes of HTMLElement and of nothing above it" (1): the getters don't check what they are called on.
- **Polyfill bugs** (9, wrong):
  - gutter.html "wrapped text does not run under the numbers, also in the last line" and "an element sized by its contents makes room for the gutter" (2): the float is
    too short when the last line wraps, and isn't counted in the element's width.
  - links.html "a range that only partly exists, and a wrapped line" (a range that starts before the first line scrolls to the element) and "a scroll box around the element
    scrolls to the line" (2).
  - reftests/marks-content-box.html (1): marks cover the padding too, and take the place of the element's own background image.
  - reftests/marks-line-boxes.html and numbers-baseline.html (2): lines with larger text are measured wrong, and the numbers after them are out of step.
  - css.html "::marked-line() takes any CSS identifier, CSS-wide keywords and escapes included" (1): `--x` and comments aren't accepted.
  - idl.html "lineStart is a long: what is written, what is out of range, and what is parsed" (1): `linestart="-0"` gives -0.

## Mutation check

The polyfill fails too many subtests to catch mutants, so a reference model was built in a scratch folder: a script
that draws a copy of each element, with its numbers and marks, in a layer outside `<body>`, does the cascade itself,
and follows line fragments.

It passed all 146 subtests there were then, at 1024x768 and at Chromium's 800x600, when Chrome runs with
`--disable-ipc-flooding-protection`: the model navigates twice for each link, and without the flag Chrome drops
navigations after 200 in 10 seconds and four subtests of links.html fail.

The tests themselves make about 135, so a browser with the feature stays under the limit. Then 51 wrong
implementations, each the model changed in one plausible way, were run against every test. Each one fails at least one
subtest:

| Wrong implementation | Subtests that fail | For example |
| --- | --- | --- |
| An empty line after a final line feed is numbered | 6 | lines.html "there is no source line after a final line break" |
| A br element is not a line break | 9 | interaction.html "the numbers follow the text as the user types" |
| Only br elements that are children count | 3 | lines.html "a br element deeper in the tree is a line break" |
| A carriage return and U+2028 end a line too | 1 | lines.html "a carriage return, a form feed, and U+2028 don't end a source line" |
| Each text node starts a new line | 21 | copy.https.html "the numbers are not copied, as plain text or as HTML" |
| The gutter is as wide as the first number | 23 | dom.html "the numbers follow the attributes and the text" |
| linestart must be a valid integer as a whole | 6 | idl.html "lineStart reflects linestart on pre, with a default of 1" |
| A negative linestart is ignored, as for a non-negative integer | 5 | lines.html "the first line number is linestart, by the rules for parsing integers, or 1" |
| marklines counts lines from 1, whatever linestart is | 7 | reftests/marks-dynamic.html |
| The numbers in a line fragment count from 1 | 6 | links.html "the numbers in a line fragment are line numbers, and the element needs no linenumbers attribute" |
| A reversed range is read the other way around | 2 | reftests/marks-kinds.html |
| Commas separate tokens too | 1 | reftests/marks-tokens.html |
| A bad kind is dropped, but its lines are marked | 2 | reftests/marks-kinds.html |
| One bad token drops the whole attribute | 3 | reftests/marks-kinds.html |
| Kinds match in any case | 2 | reftests/marks-default-kind.html |
| ::marked-line(kind) is more specific than ::marked-line | 1 | reftests/marks-cascade.html |
| The last kind in the attribute decides, not the style sheet | 2 | reftests/marks-cascade.html |
| Each kind paints a mark of its own, one over the other | 1 | reftests/marks-once.html |
| A mark covers only the first line box | 4 | reftests/marks-line-boxes.html |
| A mark spans the text only, not the content box | 24 | reftests/marks-border.html |
| A mark does not cover the gutter | 5 | reftests/marks-content-box.html |
| A mark covers the padding too | 1 | reftests/marks-content-box.html |
| Marks are painted under the element's background | 1 | reftests/marks-content-box.html |
| The mark's border takes room in the line | 2 | gutter.html "marks don't change layout, whatever their border, outline, and shadow" |
| The properties of a mark do not reach its text | 2 | reftests/marks-cascade.html |
| Only a direct parent takes an element's numbers | 1 | reftests/numbers-nested.html |
| Any numbered ancestor takes them, a div too | 2 | gutter.html "only an ancestor line container with linenumbers takes the numbers from an element" |
| The outer element's numbers, looked up across shadow roots | 1 | gutter.html "elements in a shadow tree are numbered" |
| Everything with the HTMLPreElement interface is numbered | 1 | gutter.html "only pre and code are numbered, and not listing or xmp, which share an interface with pre" |
| The gutter is always on the left | 2 | gutter.html "the gutter is on the right in a right-to-left element" |
| The gutter scrolls away with the text | 1 | reftests/numbers-scroll.html |
| Numbers are at the top of the line, not on its baseline | 1 | reftests/numbers-baseline.html |
| Digits follow the language | 1 | reftests/numbers-rtl.html |
| Numbers are drawn on every element with marklines too | 21 | gutter.html "linestart and marklines alone draw no numbers" |
| The default number color is GrayText | 1 | contrast.html "the default numbers have at least 4.5:1 contrast in the light color scheme" |
| The default target mark is Mark at 50% | 1 | contrast.html "the default target mark leaves text with at least 4.5:1 contrast in the dark color scheme" |
| lineStart is unsigned, or limited to positive numbers | 4 | idl.html "lineStart reflects linestart on pre, with a default of 1" |
| A line fragment splits at the first :L | 1 | links.html "the ID is what comes before the last :L, after percent-decoding" |
| A line fragment is not percent-decoded | 1 | links.html "the ID is what comes before the last :L, after percent-decoding" |
| The line fragment is looked at before the whole ID | 2 | links.html "an element whose ID is the whole fragment wins" |
| The second L in a range is optional | 1 | links.html "a fragment that is not a line fragment of a line container scrolls nowhere" |
| A link to a line needs linenumbers | 24 | links.html "the numbers in a line fragment are line numbers, and the element needs no linenumbers attribute" |
| A line fragment works on any element | 2 | links.html "a fragment that is not a line fragment of a line container scrolls nowhere" |
| The element is scrolled to, not the line | 18 | links.html "a line fragment scrolls to the line" |
| The line is centered in the viewport | 16 | links.html "a line fragment scrolls to the line" |
| The element's own scroll box is not scrolled | 2 | links.html "the element's own scroll box scrolls to the line" |
| The target lines are fixed when the link is followed | 1 | reftests/target-follows.html |
| The target lines stay marked after the next link | 1 | reftests/target-cleared.html |
| The element does not become the target element | 6 | links.html "the line container is the target element" |
| The focus and its starting point do not move | 1 | links.html "focus moves as for a link to the element" |
| A link to a line makes a code element a block | 2 | links.html "a link to a line changes neither the element nor its display" |

## What an implementer most needs to know

There is no Chromium patch yet. In order of how much they shape the design:

1. **A source line needs a box, or something like one.** It can start in one text node and end in another, inside different elements, and span several line boxes; the mark covers all of them, and the number sits on the
   baseline of the first. Neither line boxes nor `::first-line` give that. The number's cell and the mark have the source line's extent, not the text's.
2. **The gutter is inside the content box**, beside the text and never under it, also for a wrapped last line. It counts in the element's intrinsic width. Its width depends on all the numbers. It stays put when the text
   scrolls sideways, and hides the text that scrolls under it, while marks still show behind the numbers.
3. **A mark is one box with one cascade.** `::marked-line` and `::marked-line(x)` have the same specificity, and order in the style sheet decides, not the order of the kinds. So a line's mark needs its own style
   for each set of kinds, and not one layer for each kind.
4. **Marks don't take part in layout**, `border-inline-start` included, and still their `color` and `font-weight` inherit to the line's text, as from `::first-line`.
5. **Numbers aren't text**: not in selections, either clipboard format, find-in-page, `innerText`, or accessible names. `::before`-like generated content gets the last one wrong.
6. **Only `pre` and `code`.** In Blink `listing` and `xmp` are `HTMLPreElement` too, and `code` is a plain `HTMLElement`, so neither the class nor the interface is the right check. The outermost numbered one of nested elements in the
   same tree is numbered.
7. **`linestart` uses the rules for parsing integers** (`"7px"` is 7), and numbers in `marklines` must be valid integers as a whole (`"+2"`, `"3x"` are ignored). One bad token or group never drops the others.
8. **`<ident>`, not `<custom-ident>`**: `::marked-line(inherit)` is valid.
9. **A line fragment changes what the fragment finds, and then scrolls to something else.** The element is still the indicated part, for `:target`, focus, and opening `details`; only the scroll position differs. Parse it after
   both lookups of the whole fragment, encoded and decoded. The target lines are numbers, not nodes: they are found again after every change.
10. **The default colors must meet the contrast rule**, also on a line with a default mark. The colors in the spec's style sheet do (2026-12-23).

## Ambiguities

Where the spec leaves a question open, the tests take the reading noted, or stay out of it.

1. **Settled: the suggested default colors broke the contrast rule.** `GrayText` numbers had 3.95:1 contrast on white, and text on a `Mark` 50% target
   line 3.72:1 in the dark scheme. The spec's style sheet now has colors that pass, also for numbers on marked lines, and gives
   removed lines stripes, so that they differ from added ones by more than hue (owner's decision, 2026-12-23).
2. **`code` as a block** is said only in an example and in the non-normative style sheet. The subtests that were here require it, and new ones do too. With `linestart` alone, the example ("With one of the attributes it is displayed as a block") says yes and
   the style sheet no: not tested.
3. **`getComputedStyle()` for the marks.** An element has many marks and one `::marked-line`. The tests read `getComputedStyle(pre, "::marked-line(added)")` as the style of a mark whose only kind is `added`, whether or not there is such a line. The spec doesn't say.
4. **Layout against inheritance.** "The mark is paint only. It doesn't change layout", yet its `font-weight` inherits to the text, which in a proportional font changes widths. What `font-size` does isn't said. The reftest uses `color` and a bold monospace font.
5. **`text-decoration`** isn't among the properties that apply to a mark, and it doesn't inherit, but #example-css uses it on `::marked-line(removed)`. Not tested.
6. **Where `border-inline-start` is painted.** reftests/marks-border.html takes the mark's outer edge to be the content box, because "The mark … spans the element's whole content box". It could also be read as outside that box. The test fails such a browser.
7. **`opacity`** on a mark: the mark is behind the text, so the tests' reading is that the text doesn't fade, but reftests/marks-opacity.html has no text in the marked line.
8. **The number's cell.** reftests/numbers-style.html takes a cell to be as tall as the line box and as wide as the gutter. How tall the cell of a wrapped line is isn't said, and isn't tested.
9. **`content`** applies to `::marker`, and so to `::line-number`. reftests/numbers-content.html takes that at its word: a string replaces every number.
10. **"wide enough for the widest number"**. The reftests need the gutter to be exactly that wide, plus its padding, as #example-linestart says ("as wide as its longest number"). A browser with a minimum width, of three digits for example, would
   fail the 13 reftests that show numbers of one or two digits, and satisfy the sentence.
11. **The width of an element sized by its contents.** gutter.html takes "takes space from the element's content box" to mean that such an element is wider by the gutter.
12. **Text that isn't preformatted.** With `white-space: normal` several source lines share a line box. Where their numbers go isn't said. Not tested (marks are, in an inline element). The same goes for numbers on an inline element, and for lines inside
   a `display: none` child, which count as source lines.
13. **Sideways scrolling and marks**: does a mark cover text that overflows the content box? Not tested.
14. **Large numbers.** The rules for parsing integers have no limit, so `linestart="99999999999"` numbers from there, while `lineStart` returns 1. What a browser does past its own integer limit isn't said. Only `lineStart` is tested.
15. **Negative numbers** are drawn with a hyphen-minus, as counters do, and not U+2212. The subtest that was here (reftests/numbers.html) requires it. In a right-to-left element, on which side is the sign? Not tested.
16. **Side effects in "select the indicated part".** The line target is set inside that algorithm, which the HTML Standard also runs for `<link rel=expect href="#x:L3">`, with that URL. As written, such a link would set or clear the document's
   target lines without any navigation. It would be safer to set it in "scroll to the fragment". Not tested.
17. **`scroll-margin` and `scroll-padding`** for a line: not said. Not tested (the native demo has `scroll-padding-top`, and only asks that the line is near the top).
18. **`target` as an author's kind** is allowed "as it can now" be, by an open issue. reftests/target-kinds.html uses it.
19. **Closed `details`** around the target: an open issue asks what should happen. The tests take "everything that follows from it is as for `#greet`".
20. **A line target whose element is removed** from the document, and going back in history: not said. Not tested.
21. **Marks of nested elements on the same line.** The last block of reftests/marks-lines.html takes the inner element's mark to be painted over the outer one's, as an inner element's background is. The spec only orders a mark
   against its own element's background and its line's text.
