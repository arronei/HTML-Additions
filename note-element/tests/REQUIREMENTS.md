# The note element: requirements and tests

<!-- {% raw %} The site is built with Jekyll, which could read braces below as Liquid. -->

Every testable requirement in [The Note Element spec](https://arronei.github.io/HTML-Additions/note-element/spec/),
section by section, with the subtests that check it.

It covers explicit "must" statements and the requirements the spec states as plain declaratives: the elements,
footnote scopes, note numbers and marks, notes areas, the two presentations, the call and the marker, the user agent
style sheet, focus and activation, copying, dynamic changes, the accessibility mapping, printing, and security.

Rows marked derived follow from the normative text together with HTML or CSS.

The sections "The default style sheet, and the CSS it needs", "More examples", "Alternate proposals", "For later", and
"Open issues" are not normative and have no rows. Sidenotes, popover notes, and footnotes at the foot of a printed
page are a second document, Note Presentations, in CSS-Additions, and nothing here tests them.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (testdriver.js keys, clicks, drags, the clipboard, or an element's computed role and label, run by
  `tools/run-tests.mjs`)
- **manual** (a person, with a page in [manual/](manual/) or the [native demo](../demo/))

Summary: 73 requirements.

- **62 covered** (7 of them marked derived)
- **6 partly** (the call's and the marker's role and name, a footnote's place in the accessibility tree, the user's
  language, the size of the call as a target, and printing: a person checks them, because no script or testdriver
  command can)
- **0 gaps**
- **5 untestable** (authoring requirements, reader modes, and editorial changes to other specifications)

The tests have 182 subtests in 12 files (each case of a loop counts as one). In a browser without the elements 7 pass:
the no-regression guards in [baseline-passes.json](baseline-passes.json), all in parsing.html. With the polyfill 138
pass, and the other 44 are expected failures: 0 limits of script, 31 polyfill gaps, and 13 polyfill bugs
([below](#polyfill-differences-found-by-the-subtests)).

History: the tests had 27 subtests in 6 files before the requirement-by-requirement pass of 2026-12-23. Eight of them
passed in a browser without the elements, with no reason recorded: the four parsing subtests, now listed as guards,
and four that were vacuous (see [the approval table](#changes-to-existing-subtests-needs-owner-approval)).

The pass added 154 subtests: new files calls.html, copying.https.html, dom.html, focus.html, interface.html, and
numbering.html, and new subtests in five of the six existing files (none in keyboard.html), under a comment that marks
them. It also added the four manual pages and the [native demo](../demo/).

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| NE-1 | [#the-note-element](https://arronei.github.io/HTML-Additions/note-element/spec/#the-note-element) | Categories (flow, phrasing, palpable content), "Contexts in which this element can be used", and the content model "Phrasing content". | — | — | untestable: authoring requirements, for a conformance checker. What a user agent does with phrasing content in a note is NE-3 |
| NE-2 | [#the-note-element](https://arronei.github.io/HTML-Additions/note-element/spec/#the-note-element) | `note` uses the `HTMLElement` interface, not `HTMLUnknownElement`, however it is made, and "This specification adds no new IDL" (#dom-interface). Only the element in the HTML namespace. | interface.html: "a note element uses the HTMLElement interface, not HTMLUnknownElement", "only the HTML note element is the new element: the name is lowercased, and other namespaces are unchanged" | automated | covered |
| NE-3 | [#the-note-element](https://arronei.github.io/HTML-Additions/note-element/spec/#the-note-element) | "A note can hold any phrasing content: text, links, emphasis, …": it moves with the note and keeps its styles. | nested.html: "a note can hold any phrasing content, such as time, del, and b" | automated | covered |
| NE-4 | [#the-note-element](https://arronei.github.io/HTML-Additions/note-element/spec/#the-note-element) | Note, and #changes-to-html: "The parser doesn't change. Both elements parse as ordinary elements." A `p` start tag inside a note inside a paragraph closes the note and the paragraph. | parsing.html: "a note inside a paragraph parses as an ordinary element, with its phrasing content", "the parser is unchanged: a &lt;p> start tag inside a note closes the note and the paragraph", "a notes element parses as an ordinary element", "a note inside a note parses as an ordinary element", "the parser is unchanged: a notes start tag doesn't close a paragraph, and notes is not a void element", "the parser is unchanged: block start tags inside a note in a paragraph close the paragraph", "the parser is unchanged: tables, line breaks, and serialization" | automated | covered (no-regression guards: they pass without the feature too) |
| NE-5 | [#the-note-element](https://arronei.github.io/HTML-Additions/note-element/spec/#the-note-element) | Footnote scope: "its nearest ancestor that is sectioning content": `article`, `aside`, `nav`, `section`. | numbering.html: the 8 subtests "&lt;article, aside, nav, section> is a footnote scope: its notes are numbered apart from the &lt;article, section> element around it"; rendering.html: "a note in a nested section collects at the end of that section" | automated + testdriver | covered |
| NE-6 | [#the-note-element](https://arronei.github.io/HTML-Additions/note-element/spec/#the-note-element) | Derived: nothing else is a footnote scope, though several elements are easy to take for one. | numbering.html: the 12 subtests "&lt;div, main, header, footer, blockquote, figure, fieldset, details, td, li, address, h2 in hgroup> is not a footnote scope"; rendering.html: "a note in a table cell is shown below the table, in the section's notes area" | automated + testdriver | covered (derived) |
| NE-7 | [#the-note-element](https://arronei.github.io/HTML-Additions/note-element/spec/#the-note-element) | Footnote scope: "…or a `body` element": any `body` element, not only `document.body`. | numbering.html: "the body element is the footnote scope of notes that are in no sectioning content", "a body element inside an article is the footnote scope of the notes in it"; rendering.html: "a note in no section is a footnote at the end of the body" | automated + testdriver | covered |
| NE-8 | [#the-note-element](https://arronei.github.io/HTML-Additions/note-element/spec/#the-note-element) | Footnote scope: "If there is none, it is the element's root." | numbering.html: "the shadow root is the footnote scope of notes in a shadow tree that has no sectioning content", "a section in a shadow tree is a footnote scope" | testdriver | covered, with a `notes` element in the shadow tree; where such a note is shown without one is ambiguity 2 |
| NE-9 | [#the-note-element](https://arronei.github.io/HTML-Additions/note-element/spec/#the-note-element) | Note number: "one more than the number of `note` elements that precede it in tree order and have the same footnote scope". | numbering.html: "note numbers follow tree order when the text is displayed in another order", "an element named note in another namespace is not a note: it is not numbered and not moved"; accessibility.html: "a footnote is a doc-footnote named by its number, which counts within its footnote scope" | testdriver | covered |
| NE-10 | [#the-note-element](https://arronei.github.io/HTML-Additions/note-element/spec/#the-note-element) | Derived: every `note` element counts, whatever its presentation: one in place, and one that is not rendered. | numbering.html: "a note in place still counts: the footnote after it has the next number but one", "a note that is not rendered still counts" | testdriver | covered (derived) |
| NE-11 | [#the-note-element](https://arronei.github.io/HTML-Additions/note-element/spec/#the-note-element) | Note mark: the note number "represented in the counter style given by the note's computed `list-style-type`". | numbering.html: "note marks with list-style-type: decimal", "note marks with list-style-type: lower-alpha", "note marks with list-style-type: upper-roman", "note marks with list-style-type: lower-greek", "note marks with list-style-type: decimal-leading-zero", "note marks with list-style-type: daggers", "note marks with list-style-type: symbols(cyclic "§" "¶")", "note marks with list-style-type: disc", "author rules choose the counter style: the spec's example, inherit, zero specificity, and an undefined name"; accessibility.html: "list-style-type picks the note mark used in the name"; calls.html: "the call and the marker of note 1 with list-style-type: decimal show "1"", "the call and the marker of note 5 with list-style-type: decimal show "5"", "the call and the marker of note 3 with list-style-type: upper-roman show "III"", "the call and the marker of note 4 with list-style-type: lower-alpha show "d"", "the call and the marker of note 4 with list-style-type: daggers show "**"", "the call and the marker of note 5 with list-style-type: ticks show "iiiii"" | automated + testdriver | covered |
| NE-12 | [#the-note-element](https://arronei.github.io/HTML-Additions/note-element/spec/#the-note-element) | Note mark: "without the counter style's prefix or suffix". | numbering.html: "note marks with list-style-type: wrapped", "note marks with list-style-type: wrapped-letters"; calls.html: "the call and the marker of note 2 with list-style-type: wrapped show "2"" | automated + testdriver | covered |
| NE-13 | [#the-note-element](https://arronei.github.io/HTML-Additions/note-element/spec/#the-note-element) | Note mark: "If `list-style-type` is a string, the note mark is that string." | numbering.html: "note marks with list-style-type: "∗"", "note marks with list-style-type: "see note""; calls.html: "the call and the marker of note 2 with list-style-type: "see note" show "see note"" | automated + testdriver | covered |
| NE-14 | [#the-note-element](https://arronei.github.io/HTML-Additions/note-element/spec/#the-note-element) | Note mark: "If it is `none`, the note mark is the empty string." | numbering.html: "note marks with list-style-type: none"; calls.html: "with list-style-type: none the call and the marker are empty" | automated + testdriver | covered |
| NE-15 | [#notes-in-notes](https://arronei.github.io/HTML-Additions/note-element/spec/#notes-in-notes) | A note in a note has the outer note's footnote scope and "the number after its outer note's, and the notes after them count on from there". "Notes can be nested to any depth." | numbering.html: "a note in a note has the number after its outer note, and later notes count on", "notes nested three deep are numbered in tree order in the outermost note's scope", "a note inside a note that is in place takes the number after it" | testdriver | covered |
| NE-16 | [#notes-in-notes](https://arronei.github.io/HTML-Additions/note-element/spec/#notes-in-notes) | A note in a note has its outer note's notes area. | nested.html: "a note in a note goes to its outer note's notes area", "notes nested three deep each have a box in the notes area, in tree order" | automated | covered |
| NE-17 | [#notes-in-notes](https://arronei.github.io/HTML-Additions/note-element/spec/#notes-in-notes) | "unless a `notes` element is written inside the outer note, which authors must not do." | — | — | untestable: an authoring requirement, and what a user agent does then is an open issue in the spec |
| NE-18 | [#the-notes-element](https://arronei.github.io/HTML-Additions/note-element/spec/#the-notes-element) | Categories, contexts, and the content model "Nothing" of `notes`. | — | — | untestable: authoring requirements, for a conformance checker |
| NE-19 | [#the-notes-element](https://arronei.github.io/HTML-Additions/note-element/spec/#the-notes-element) | `notes` uses the `HTMLElement` interface, however it is made, and only in the HTML namespace. | interface.html: "a notes element uses the HTMLElement interface, not HTMLUnknownElement", "only the HTML notes element is the new element: the name is lowercased, and other namespaces are unchanged" | automated | covered |
| NE-20 | [#the-notes-element](https://arronei.github.io/HTML-Additions/note-element/spec/#the-notes-element) | Notes area, step 1: "The first `notes` element in tree order that is after the note and has the same footnote scope as the note." | rendering.html: "a note goes to the first notes element after it in its scope", "each notes element collects the notes written since the one before it", "a notes element nested in divs collects the notes of its footnote scope", "a notes element in the body collects the body's notes" | automated | covered |
| NE-21 | [#the-notes-element](https://arronei.github.io/HTML-Additions/note-element/spec/#the-notes-element) | Derived: a `notes` element with another footnote scope is never the notes area, whether it is in a nested section or in the section around. | rendering.html: "a notes element in a nested section does not collect the notes of the section around it", "a notes element does not collect the notes of a nested section" | automated | covered (derived) |
| NE-22 | [#the-notes-element](https://arronei.github.io/HTML-Additions/note-element/spec/#the-notes-element) | Notes area, step 2: "The last `notes` element in tree order that has the same footnote scope as the note." | rendering.html: "a note after every notes element goes to the last one", "a single notes element shows every footnote of its scope, wherever it is" | automated | covered |
| NE-23 | [#the-notes-element](https://arronei.github.io/HTML-Additions/note-element/spec/#the-notes-element) | Notes area, step 3: "An anonymous block box that the user agent generates as the last child of the principal box of the note's footnote scope." | rendering.html: "by default a note is a footnote at the end of its footnote scope", "the generated notes area is a block box inside the scope, after its last child", "a note in no section is a footnote at the end of the body"; dynamic.html: "the generated notes area stays last when content is added at the end of the scope" | automated | covered |
| NE-24 | [#the-notes-element](https://arronei.github.io/HTML-Additions/note-element/spec/#the-notes-element) | "Note numbers don't restart at a `notes` element." | dynamic.html: "note numbers count through a scope that has more than one notes element" | testdriver | covered |
| NE-25 | [#the-notes-element](https://arronei.github.io/HTML-Additions/note-element/spec/#the-notes-element) | "A `notes` element that is no note's notes area is still rendered, with no content." | rendering.html: "a notes element is a block box, and one that is no note's notes area is rendered with no content" | automated | covered |
| NE-26 | [#presentations](https://arronei.github.io/HTML-Additions/note-element/spec/#presentations) | A computed `float` of `footnote` is the footnote presentation, and it is the default. | rendering.html: "by default a note is a footnote at the end of its footnote scope", ".case note { float: none; } .case p note { float: footnote; } shows the note as a footnote", ".case note { float: FOOTNOTE; display: inline; } shows the note as a footnote"; interface.html: "float accepts the footnote keyword", "@supports (float: footnote) matches in a style sheet" | automated | covered |
| NE-27 | [#presentations](https://arronei.github.io/HTML-Additions/note-element/spec/#presentations) | "Any other value" is in place: "rendered where it was written, like any other element". | rendering.html: "float: none shows the note in place", "a note with float: left, right, or inline-start is in place and floats like any other element", ".case note { float: none; } shows the note in place", ".case note { float: initial; } shows the note in place", ".case note { float: unset; } shows the note in place", ".case note { all: initial; } shows the note in place", ".case note { all: unset; } shows the note in place", ".case p { float: none; } .case note { float: inherit; } shows the note in place", ":where(.case note) { float: none; } shows the note in place", ".case note { float: none !important; } .case p note { float: footnote; } shows the note in place"; nested.html: "a note in place inside a footnote is shown in the footnote" | automated | covered |
| NE-28 | [#footnote-presentation](https://arronei.github.io/HTML-Additions/note-element/spec/#footnote-presentation) | A footnote "generates a block box, which is placed in its notes area after the boxes of earlier notes in tree order". | rendering.html: "footnotes are block boxes, stacked in tree order in their notes area", "a note in a table cell is shown below the table, in the section's notes area"; dynamic.html: "inserted notes take their place in tree order in the notes area" | automated | covered |
| NE-29 | [#footnote-presentation](https://arronei.github.io/HTML-Additions/note-element/spec/#footnote-presentation) | "Its `display` is `block`, whatever its computed value." | rendering.html: "a footnote is a block box even when an author rule sets display: inline", "a footnote is a block box even when an author rule sets display: inline-block", "a footnote is a block box even when an author rule sets display: inline-flex", "a footnote is a block box even when an author rule sets display: table-cell" | automated | covered for values where blockifying gives the same box; the others are ambiguity 1 |
| NE-30 | [#footnote-presentation](https://arronei.github.io/HTML-Additions/note-element/spec/#footnote-presentation) | Derived: the box is placed in the notes area, not the element. The document, inheritance, and selectors are unchanged, and the user agent makes no mutations. | dom.html: "a footnote at the end of its scope: the note stays where it was written in the document, and nothing is added", "a footnote in a notes element: the notes element stays empty in the document", "the user agent does not change the document when notes are added and restyled", "a footnote inherits from the paragraph it was written in, not from the notes element that shows it" | automated | covered (derived) |
| NE-31 | [#footnote-presentation](https://arronei.github.io/HTML-Additions/note-element/spec/#footnote-presentation) | Derived: a note in content that is not rendered generates no box, and its notes area shows only the others. | rendering.html: "a note in content that is not rendered generates no footnote" | automated | covered (derived) |
| NE-32 | [#footnote-presentation](https://arronei.github.io/HTML-Additions/note-element/spec/#footnote-presentation) | "The box of a note that is inside another note is not inside the outer note's box. It is a box of its own … straight after its outer note's box." | nested.html: "a note in a note is a footnote of its own, placed after its outer note", "a note in a note has a box of its own in the notes area, as wide as its outer note's and not indented", "notes nested three deep each have a box in the notes area, in tree order" | automated | covered |
| NE-33 | [#footnote-presentation](https://arronei.github.io/HTML-Additions/note-element/spec/#footnote-presentation) | An inner note's call "is in the outer note's box, where the inner note was written". | calls.html: "the call of a note in a note is in the outer note's box and shows the inner note's mark"; nested.html: "a note inside a note that is in place is a footnote, with its call in the running text" | automated | covered |
| NE-34 | [#calls-and-markers](https://arronei.github.io/HTML-Additions/note-element/spec/#calls-and-markers) | A note in a moved presentation has a call, `::footnote-call`: "an inline box in the note's parent, at the place where the note was written". | calls.html: "a footnote has a call where the note was written, showing the note mark"; interface.html: "::footnote-call is a pseudo-element that author style sheets can select" | automated | covered |
| NE-35 | [#calls-and-markers](https://arronei.github.io/HTML-Additions/note-element/spec/#calls-and-markers) | It has a marker, `::footnote-marker`: "an inline box at the start of the note's content". | calls.html: "a footnote has a marker at the start of its content, showing the note mark, with a 0.25em margin after it", "in right-to-left text the marker is at the right, with its margin on the inline-end side"; interface.html: "::footnote-marker is a pseudo-element that author style sheets can select" | automated | covered |
| NE-36 | [#calls-and-markers](https://arronei.github.io/HTML-Additions/note-element/spec/#calls-and-markers) | In both, "the value `normal` of the `content` property computes to the note mark". | calls.html: "content: normal on ::footnote-call and ::footnote-marker computes to the note mark" | automated | covered |
| NE-37 | [#calls-and-markers](https://arronei.github.io/HTML-Additions/note-element/spec/#calls-and-markers) | In both, "the `footnote` counter has the value of the note's note number". | calls.html: "the footnote counter has the note number in the call and in the marker, and authors can restyle both" | automated | covered |
| NE-38 | [#calls-and-markers](https://arronei.github.io/HTML-Additions/note-element/spec/#calls-and-markers) | "A note in place has no call and no marker." | calls.html: "a note in place has no call box and no marker box"; keyboard.html: "a note in place has no call to focus"; focus.html: "each footnote adds a call and a marker to the tab order, and a note in place adds nothing" | automated + testdriver | covered |
| NE-73 | [#calls-and-markers](https://arronei.github.io/HTML-Additions/note-element/spec/#calls-and-markers) | Both pseudo-elements inherit from the note, so the call's `font-size: smaller` is relative to the note's font size. | calls.html: "the call's size is relative to the note's font size, not to that of the text around it" | automated | covered |
| NE-39 | [#user-agent-styles](https://arronei.github.io/HTML-Additions/note-element/spec/#user-agent-styles) | `note { float: footnote; list-style-type: decimal; }`, in the user agent origin: `revert` returns to it, and any author rule wins over it. | rendering.html: "the computed float and list-style-type of a note come from the user agent style sheet", ".case note { float: revert; } shows the note as a footnote", ".case note { float: none; } .case note { float: revert; } shows the note as a footnote", ".case note { all: revert; } shows the note as a footnote"; numbering.html: "a note's mark is decimal by default, whatever list-style-type its ancestors have", "list-style-type: revert on a note returns to the user agent style sheet's decimal" | automated + testdriver | covered |
| NE-40 | [#user-agent-styles](https://arronei.github.io/HTML-Additions/note-element/spec/#user-agent-styles) | `notes { display: block; }` | rendering.html: "a notes element is a block box, and one that is no note's notes area is rendered with no content" | automated | covered |
| NE-41 | [#user-agent-styles](https://arronei.github.io/HTML-Additions/note-element/spec/#user-agent-styles) | The rules are for the HTML namespace only (`@namespace`). | numbering.html: "an element named note in another namespace is not a note: it is not numbered and not moved" | testdriver | covered |
| NE-42 | [#user-agent-styles](https://arronei.github.io/HTML-Additions/note-element/spec/#user-agent-styles) | The call and the marker have `vertical-align: super; font-size: smaller; line-height: normal`, and the marker `margin-inline-end: 0.25em`. | calls.html: "the user agent style sheet's rules for ::footnote-call and ::footnote-marker", "a footnote has a call where the note was written, showing the note mark", "in right-to-left text the marker is at the right, with its margin on the inline-end side"; focus.html: "in right-to-left text the marker starts at the note's right edge: its margin is on the inline-end side, and a click at that edge activates it" | automated + testdriver | covered |
| NE-43 | [#user-agent-styles](https://arronei.github.io/HTML-Additions/note-element/spec/#user-agent-styles) | The call and the marker have `outline: auto` while they match `:focus-visible`. | focus.html: "the call and the marker have outline: auto while they have focus from the keyboard" | testdriver + manual | covered; whether a ring is really drawn is manual/focus-ring-manual.html steps 1 and 2 |
| NE-44 | [#focus-and-activation](https://arronei.github.io/HTML-Additions/note-element/spec/#focus-and-activation) | The call and the marker "are each a focusable area whose DOM anchor is the `note` element" (note: `document.activeElement` is the note, and `focus` and `blur` fire at it). | focus.html: "document.activeElement is the note while its call or its marker has focus, and focus and blur fire at the note", "document.activeElement stays the note when activation moves focus between its call and its marker" | testdriver | covered |
| NE-45 | [#focus-and-activation](https://arronei.github.io/HTML-Additions/note-element/spec/#focus-and-activation) | Both are in the sequential focus navigation order: "the call at the note's place in the text, and the marker at the note's place in its notes area". | keyboard.html: "the call is in the tab order where the note was written, and the marker where it is shown", "a note in a note has its own call, inside the outer note, and its own marker"; focus.html: "with the notes element before the text, the marker comes before the call in the tab order", "Shift+Tab goes through the marker and the call in reverse" | testdriver | covered |
| NE-46 | [#focus-and-activation](https://arronei.github.io/HTML-Additions/note-element/spec/#focus-and-activation) | Activating the call, by a click or by Enter: "Scroll the note's marker into view, and run the focusing steps for it." | keyboard.html: "the call goes to the footnote, and the marker comes back"; focus.html: "Enter on the call moves focus to the marker, and Enter on the marker moves it back to the call", "a click on the call moves focus to the marker, and a click on the marker moves it back to the call" | testdriver | covered |
| NE-47 | [#focus-and-activation](https://arronei.github.io/HTML-Additions/note-element/spec/#focus-and-activation) | Activating the marker: "Scroll the note's call into view, and run the focusing steps for it." For a note in a note, that goes back into the outer note (#example-note-in-note). | focus.html: "Enter on the call moves focus to the marker, and Enter on the marker moves it back to the call", "a click on the call moves focus to the marker, and a click on the marker moves it back to the call", "the call of a note in a note goes to the inner note, and its marker comes back into the outer note" | testdriver | covered |
| NE-48 | [#focus-and-activation](https://arronei.github.io/HTML-Additions/note-element/spec/#focus-and-activation) | Derived: nothing else activates them: not the text around the call, not the note's content, not the space bar. | focus.html: "only the call and the marker are activated by a click, not the text around the call or the note's content", "the space bar does not activate the call or the marker" | testdriver | covered (derived) |
| NE-49 | [#copying](https://arronei.github.io/HTML-Additions/note-element/spec/#copying) | "A selection that the user extends across a call must include the call", and the copied plain text "must have the call's text … at the place where the call is displayed, and must not have the note's content there". | copying.https.html: "copying a sentence gives its call's mark, and not the note's text", "copying a whole paragraph gives the call's mark between the sentences, and not the note's text" | testdriver + manual | covered; that the call is highlighted is manual/copying-manual.html step 1 |
| NE-50 | [#copying](https://arronei.github.io/HTML-Additions/note-element/spec/#copying) | A footnote "is selected, and copied, as part of its notes area", and "When a selection includes the start of the note, the copied plain text must start that note with the marker's text". | copying.https.html: "copying a whole article gives the footnote with the notes area, starting with its marker's text", "copying a footnote from its start gives the marker's text and then the note" | testdriver | covered |
| NE-51 | [#copying](https://arronei.github.io/HTML-Additions/note-element/spec/#copying) | "A note in place is selected and copied where it was written, like any other element." | copying.https.html: "copying a paragraph with a note in place gives the note's text where it was written" | testdriver | covered |
| NE-52 | [#copying](https://arronei.github.io/HTML-Additions/note-element/spec/#copying) | "`Selection.toString()` and DOM ranges are unchanged." | dom.html: "DOM ranges and Selection.toString() don't include the call or the marker" | automated | covered |
| NE-53 | [#dynamic-changes](https://arronei.github.io/HTML-Additions/note-element/spec/#dynamic-changes) | "When notes are inserted, removed, or moved", numbers, marks, presentations and notes areas are updated. | dynamic.html: "inserting and removing notes renumbers the others", "the call and the marker that are displayed follow when notes are renumbered", "removing the text a note was written in removes the note", "moving a note to another footnote scope renumbers both scopes and moves its footnote", "inserted notes take their place in tree order in the notes area", "replacing a footnote's content updates the footnote and keeps its marker"; nested.html: "removing a note removes the notes written in it" | automated + testdriver | covered |
| NE-54 | [#dynamic-changes](https://arronei.github.io/HTML-Additions/note-element/spec/#dynamic-changes) | Derived: the notes areas follow when a `notes` element is inserted or removed. | rendering.html: "adding a notes element moves the notes before it"; dynamic.html: "removing a notes element moves its footnotes to the end of the scope, and inserting it again moves them back" | automated + testdriver | covered (derived) |
| NE-55 | [#dynamic-changes](https://arronei.github.io/HTML-Additions/note-element/spec/#dynamic-changes) | "…or when their styles change": classes, the `style` object, style rules, style elements, and `@counter-style` rules. | dynamic.html: "changing styles changes the presentation and the mark", "changing float through the note's style object changes its presentation", "inserting and deleting style rules changes the presentation and the mark", "adding and removing a style element changes the presentation", "defining a note's counter style later changes its mark"; accessibility.html: "the role follows the presentation" | automated + testdriver | covered |
| NE-56 | [#dynamic-changes](https://arronei.github.io/HTML-Additions/note-element/spec/#dynamic-changes) | "If its call or marker has focus when the note stops having one, the note itself loses focus, as when a focused element stops being rendered." | focus.html: "focus is lost when the call has focus and its float changes to none", "focus is lost when the marker has focus and its float changes to none", "focus is lost when the call has focus and the note is removed", "focus is lost when the marker has focus and the note is removed", "focus is lost when the call has focus and the paragraph it was written in stops being rendered", "focus is lost when the marker has focus and the paragraph it was written in stops being rendered" | testdriver | covered |
| NE-57 | [#example-feature-detection](https://arronei.github.io/HTML-Additions/note-element/spec/#example-feature-detection) | The feature detection in the example reports support. | interface.html: "the feature detection in the spec's example reports support" | automated | covered |
| NE-58 | [#a11y](https://arronei.github.io/HTML-Additions/note-element/spec/#a11y) | A note in a moved presentation maps to `doc-footnote`, named "Footnote" followed by its note mark. | accessibility.html: "a footnote is a doc-footnote named by its number, which counts within its footnote scope", "notes in notes are each a doc-footnote named by their own number" | testdriver | covered |
| NE-59 | [#a11y](https://arronei.github.io/HTML-Additions/note-element/spec/#a11y) | …"in the user's language". | — | manual | partly: manual/assistive-technology-manual.html step 7. The automated subtests run in English |
| NE-60 | [#a11y](https://arronei.github.io/HTML-Additions/note-element/spec/#a11y) | …"unless `aria-label` or `aria-labelledby` is specified". | accessibility.html: "aria-label and aria-labelledby override a footnote's name, and it stays a doc-footnote" | testdriver | covered |
| NE-61 | [#a11y](https://arronei.github.io/HTML-Additions/note-element/spec/#a11y) | "A note in place has no role, like a `span`." | accessibility.html: "a note in place has no doc-footnote role", "a note in place has the same role as a span, and no name" | testdriver | covered |
| NE-62 | [#a11y](https://arronei.github.io/HTML-Additions/note-element/spec/#a11y) | The call maps to `doc-noteref`, named "Footnote" followed by the note mark. | — | manual | partly: manual/assistive-technology-manual.html step 1. testdriver can ask only for an element's role and name, not a pseudo-element's |
| NE-63 | [#a11y](https://arronei.github.io/HTML-Additions/note-element/spec/#a11y) | The marker maps to `link`, named "Back to reference" followed by the note mark. | — | manual | partly: manual/assistive-technology-manual.html step 2, for the same reason |
| NE-64 | [#a11y](https://arronei.github.io/HTML-Additions/note-element/spec/#a11y) | "In the accessibility tree, a note in the footnote presentation is a child of its notes area, in place of where it was written". | — | manual | partly: manual/assistive-technology-manual.html step 3. testdriver can't ask for an accessibility node's parent |
| NE-65 | [#a11y](https://arronei.github.io/HTML-Additions/note-element/spec/#a11y) | "The `notes` element has no role." | accessibility.html: "the notes element has no role" | testdriver + manual | covered (and manual/assistive-technology-manual.html step 4) |
| NE-66 | [#a11y](https://arronei.github.io/HTML-Additions/note-element/spec/#a11y) | Note: "User agents should make [the call] a large enough target". | — | manual | partly: manual/focus-ring-manual.html step 3, marked as a recommendation. It is a "should" in a note, and the spec gives no size to measure |
| NE-67 | [#print-and-reader-mode](https://arronei.github.io/HTML-Additions/note-element/spec/#print-and-reader-mode) | "In paged media, a note in the footnote presentation is in its notes area, as on a screen", unless the author's styles say otherwise. | — | manual | partly: manual/print-manual.html. No runner command here gives the layout of a printed page |
| NE-68 | [#print-and-reader-mode](https://arronei.github.io/HTML-Additions/note-element/spec/#print-and-reader-mode) | "Reader modes … should keep notes and calls". | — | — | untestable: a reader mode has no API, and the spec leaves the presentation to it |
| NE-69 | [#print-and-reader-mode](https://arronei.github.io/HTML-Additions/note-element/spec/#print-and-reader-mode) | "Notes are text in the document, so translation, search, and text extraction see them where they were written." | dom.html: "a footnote at the end of its scope: the note stays where it was written in the document, and nothing is added", "DOM ranges and Selection.toString() don't include the call or the marker" | automated | covered for text extraction (`textContent`, ranges); translation and find-in-page have no API |
| NE-70 | [#security-privacy](https://arronei.github.io/HTML-Additions/note-element/spec/#security-privacy) | "Activating a call or a marker scrolls and moves focus within the document only". | focus.html: "activating the call and the marker does not navigate: the address and the history are unchanged" | testdriver | covered |
| NE-71 | [#security-privacy](https://arronei.github.io/HTML-Additions/note-element/spec/#security-privacy) | …"and only in response to the user." | focus.html: "events that script dispatches don't activate the call: only the user's click or Enter does" | testdriver | covered |
| NE-72 | [#changes-to-html](https://arronei.github.io/HTML-Additions/note-element/spec/#changes-to-html) | Where the elements go in the HTML Standard, its category lists, and its indices; and the matching edits to CSS GCPM (#changes-to-css). | — | — | untestable: editorial. Their effects are the rows above |

## Subtests that pass in a browser without the feature

The seven subtests of parsing.html, listed in [baseline-passes.json](baseline-passes.json) with a reason each: "The
parser doesn't change", so they guard against an implementation that gives the new elements parsing rules of their
own.

Every other subtest that asserts that something is absent, in place, or unchanged first asserts, in the same subtest,
that a note is shown as a footnote here (`assert_shown_as_footnote()`, or `assert_notes_supported()` with a probe
note).

## Changes to existing subtests (needs owner approval)

The 27 subtests that existed before this pass keep their names. No assertion was removed, changed, or loosened, no
expected value was changed, and none was moved to another file. Four gained a precondition, because they passed in a
browser without the elements.

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| accessibility.html: "a note in place has no doc-footnote role" | A note with `float: none` doesn't have the role `doc-footnote`. | The same assertion, after `assert_notes_supported()`: a probe note with no styles is shown as a footnote. | Vacuous on stock: no element has the role there. "A note in place has no role, like a `span`" ([#a11y](https://arronei.github.io/HTML-Additions/note-element/spec/#a11y)). |
| keyboard.html: "a note in place has no call to focus" | Tab goes past a note with `float: none`. | The same assertion, after `assert_notes_supported()`. | Vacuous on stock: no note has a call there. "A note in place has no call and no marker" ([#calls-and-markers](https://arronei.github.io/HTML-Additions/note-element/spec/#calls-and-markers)). |
| rendering.html: "a note in a nested section collects at the end of that section" | The note's box is above the paragraph after the section. | First, the note's box must be below the paragraph it was written in; then the old assertion. | Vacuous on stock: the note's text stays in the section's paragraph, which is above what follows the section. "An anonymous block box … as the last child of the principal box of the note's footnote scope" ([#the-notes-element](https://arronei.github.io/HTML-Additions/note-element/spec/#the-notes-element)). |
| rendering.html: "float: none shows the note in place" | The note is in its paragraph, after the text before it. | The same assertions, after `assert_notes_supported()`. | Vacuous on stock: every note is in place there. "Any other value: … The note is rendered where it was written" ([#presentations](https://arronei.github.io/HTML-Additions/note-element/spec/#presentations)). |
| accessibility.html, dynamic.html, keyboard.html, nested.html, rendering.html (the files) | They loaded resources/fixture.js. | They also load the new resources/helpers.js. | The preconditions and the new subtests use it. fixture.js is unchanged. |

## Polyfill differences found by the subtests

`node tools/run-tests.mjs --polyfill note-element` passes 138 of 182.

The 44 expected failures are in [polyfill/expected-failures.json](../polyfill/expected-failures.json), which is new
(written only by `--update-expectations`), and each is in the [polyfill README's
differences](../polyfill/README.md#where-the-polyfill-differs-from-the-spec). All 27 subtests from before this pass
still pass.

No subtest was dropped or weakened because the polyfill fails it, and the polyfill's JavaScript was not changed.

A failure is a **limit of script** only when no script could do what the subtest asks. That was tried, not guessed.

A scratch copy of the polyfill with about 120 more lines (wrappers around `getComputedStyle()`, `activeElement`, the
style object, `insertRule()`, `attachShadow()` and `createElement()`, a `copy` listener, more rewriting of style
sheets, and fixes for the bugs below) passes 39 of the 44 and breaks none of the other 137.

A second script, about 30 lines, leaves the notes where they were written and positions them over space reserved in
the notes area, all from one constructed style sheet; it passes the other 5, the subtests of dom.html.

So none of the 44 is a limit of script, and every one of the 182 subtests has been seen to pass.

- **Limit of script** (0).
- **Polyfill gap** (possible in script, not done; 31).
  - Pseudo-elements (6): calls.html "content: normal on ::footnote-call and ::footnote-marker computes to the note
    mark", "the user agent style sheet's rules for ::footnote-call and ::footnote-marker", and "the footnote counter has
    the note number in the call and in the marker, and authors can restyle both"; focus.html "the call and the marker
    have outline: auto while they have focus from the keyboard"; interface.html "::footnote-call is a pseudo-element
    that author style sheets can select" and "::footnote-marker is a pseudo-element that author style sheets can
    select" (difference 1).
  - `document.activeElement` is the polyfill's element (2): focus.html "document.activeElement is the note while its
    call or its marker has focus, and focus and blur fire at the note" and "document.activeElement stays the note when
    activation moves focus between its call and its marker" (difference 1).
  - The note is moved in the document (5): all of dom.html (difference 2).
  - `float` in script and in computed style (3): interface.html "float accepts the footnote keyword", rendering.html
    "the computed float and list-style-type of a note come from the user agent style sheet", and dynamic.html
    "inserting and deleting style rules changes the presentation and the mark" (difference 3).
  - `all: initial` and `all: unset` (2): the two subtests of rendering.html with those declarations (difference 3).
  - The interface (5): the four subtests of interface.html about `HTMLElement` and namespaces, and "the feature
    detection in the spec's example reports support" (differences 5 and 9).
  - Copying (4): all of copying.https.html except "copying a paragraph with a note in place gives the note's text
    where it was written" (difference 7).
  - Shadow trees (2): numbering.html "the shadow root is the footnote scope of notes in a shadow tree that has no
    sectioning content" and "a section in a shadow tree is a footnote scope" (difference 10).
  - numbering.html "list-style-type: revert on a note returns to the user agent style sheet's decimal" (difference 11).
  - dynamic.html "defining a note's counter style later changes its mark" (difference 12).
- **Polyfill bug** (the polyfill does the wrong thing; 13).
  - An author's `display` changes a footnote's box (4): rendering.html "a footnote is a block box even when an author
    rule sets display: …" (difference 13).
  - `float: revert` is taken for `float: none` (2): the two subtests of rendering.html with it (difference 3).
  - `float: FOOTNOTE` is not recognized (1): rendering.html ".case note { float: FOOTNOTE; display: inline; } shows the
    note as a footnote" (difference 3).
  - Removing `float` from a note's style object leaves the note in place (1): dynamic.html "changing float through the
    note's style object changes its presentation" (difference 3).
  - Removing a `notes` element loses its footnotes (1): dynamic.html "removing a notes element moves its footnotes to
    the end of the scope, and inserting it again moves them back" (difference 2).
  - A footnote written in a paragraph that is no longer rendered is still shown, and keeps focus (2): rendering.html "a
    note in content that is not rendered generates no footnote" and focus.html "focus is lost when the marker has focus
    and the paragraph it was written in stops being rendered" (difference 14).
  - Events that script dispatches activate a call (1): focus.html "events that script dispatches don't activate the
    call: only the user's click or Enter does" (difference 15).
  - Elements named `note` in other namespaces are taken for notes (1): numbering.html "an element named note in another
    namespace is not a note: it is not numbered and not moved" (difference 16).

## Mutation check

The polyfill was copied to a scratch folder outside the repository and broken in ways that a browser engineer might
plausibly get wrong, one at a time, and the tests ran against each copy. The repository's polyfill was never swapped:
it is byte-identical to the committed file.

Mutants m01 to m50 are copies of the polyfill itself. The polyfill fails 44 subtests, so it can't show whether those
catch anything; r01 to r20 are copies of the scratch script described above that passes 39 of them.

(m47, script events activate the call, is left out: the polyfill itself does nearly that and already fails the subtest
that catches it, so only r01 and r02 can show it.) A mutant counts as caught when a subtest that passes against the
unbroken copy fails against it.

All 69 are caught. Two led to new subtests (m28: focus.html "in right-to-left text the marker starts at the note's
right edge: …"; r01: focus.html "events that script dispatches don't activate the call: …"). The 5 subtests of dom.html
are not covered by a mutant list: the polyfill itself, which moves notes and adds elements, is the broken
implementation that they catch.

An independent review on the same day ran 32 more mutants of the scratch script. Three got through and are now caught.

One led to a stronger subtest: numbering.html "the shadow root is the footnote scope of notes in a shadow tree that
has no sectioning content" now has a `notes` element in the shadow tree and checks that the notes are in it.

Two led to new subtests in dynamic.html: the generated notes area stayed above content that was added later ("the
generated notes area stays last when content is added at the end of the scope"), and the displayed call and marker
kept the old number ("the call and the marker that are displayed follow when notes are renumbered").

A fourth isn't caught: after renumbering, `getComputedStyle()` alone still gives the old `content`, while the page
shows the right mark.

| # | Broken implementation | Caught by (one of the subtests that fail) |
| --- | --- | --- |
| m01 | numbers run through the whole document instead of restarting in each footnote scope | note-element/tests/accessibility.html: "a footnote is a doc-footnote named by its number, which counts within its footnote scope" (and 13 more) |
| m02 | blockquote, figure, details, fieldset, td and main are footnote scopes too | note-element/tests/numbering.html: "blockquote is not a footnote scope" (and 6 more) |
| m03 | only article, section and body are footnote scopes | note-element/tests/numbering.html: "aside is a footnote scope: its notes are numbered apart from the article element around it" (and 3 more) |
| m04 | the body scope is document.body, not the nearest body element | note-element/tests/numbering.html: "a body element inside an article is the footnote scope of the notes in it" |
| m05 | a note in place does not take a number | note-element/tests/numbering.html: "a note in place still counts: the footnote after it has the next number but one" (and 1 more) |
| m06 | a display: none note does not take a number, as with CSS counters | note-element/tests/numbering.html: "a note that is not rendered still counts" |
| m07 | the call and the marker show the mark with a list-style suffix, "1." | note-element/tests/calls.html: "a footnote has a call where the note was written, showing the note mark" (and 12 more) |
| m08 | a list-style-type string is not used as the mark: the number is shown | note-element/tests/calls.html: "the call and the marker of note 2 with list-style-type: "see note" show "see note"" (and 3 more) |
| m09 | list-style-type: none still shows the number | note-element/tests/accessibility.html: "list-style-type picks the note mark used in the name" (and 2 more) |
| m10 | the user agent style sheet does not set list-style-type on note, so it inherits a list's | note-element/tests/accessibility.html: "a footnote is a doc-footnote named by its number, which counts within its footnote scope" (and 40 more) |
| m11 | the first notes element of the scope shows all its footnotes (the first draft) | note-element/tests/nested.html: "a note in a note goes to its outer note's notes area" (and 3 more) |
| m12 | the last notes element of the scope shows all its footnotes | note-element/tests/nested.html: "a note in a note goes to its outer note's notes area" (and 4 more) |
| m13 | a note after every notes element goes to a generated area at the end, not to the last notes element | note-element/tests/focus.html: "with the notes element before the text, the marker comes before the call in the tab order" (and 2 more) |
| m14 | a notes element in a nested section collects the outer scope's notes | note-element/tests/rendering.html: "a notes element in a nested section does not collect the notes of the section around it" |
| m15 | notes in notes are placed after all the other notes, not straight after their outer note | note-element/tests/accessibility.html: "notes in notes are each a doc-footnote named by their own number" (and 5 more) |
| m16 | the generated notes area is the first child of the scope, not the last | note-element/tests/accessibility.html: "a note in place has no doc-footnote role" (and 49 more) |
| m17 | the generated notes area is put after the scope, not inside it | note-element/tests/accessibility.html: "a note in place has no doc-footnote role" (and 12 more) |
| m18 | activating the call scrolls to the note but does not move focus to the marker | note-element/tests/focus.html: "Enter on the call moves focus to the marker, and Enter on the marker moves it back to the call" (and 4 more) |
| m19 | the marker is not a way back: activating it does nothing | note-element/tests/focus.html: "Enter on the call moves focus to the marker, and Enter on the marker moves it back to the call" (and 6 more) |
| m20 | the call and the marker work with a click only, not with Enter | note-element/tests/focus.html: "Enter on the call moves focus to the marker, and Enter on the marker moves it back to the call" (and 4 more) |
| m21 | the marker can be clicked and focused by the call, but is not in the tab order | note-element/tests/focus.html: "Enter on the call moves focus to the marker, and Enter on the marker moves it back to the call" (and 8 more) |
| m22 | the call can be clicked but is not in the tab order | note-element/tests/focus.html: "Enter on the call moves focus to the marker, and Enter on the marker moves it back to the call" (and 14 more) |
| m23 | a note in place still has a call and a marker | note-element/tests/calls.html: "a note in place has no call box and no marker box" (and 4 more) |
| m24 | a note in place keeps the doc-footnote role | note-element/tests/accessibility.html: "a note in place has no doc-footnote role" (and 2 more) |
| m25 | the name is always "Footnote" and the mark, whatever aria-label says | note-element/tests/accessibility.html: "aria-label and aria-labelledby override a footnote's name, and it stays a doc-footnote" |
| m26 | only float: none is in place; float: left and right stay footnotes | note-element/tests/accessibility.html: "a note in place has the same role as a span, and no name" (and 4 more) |
| m27 | the call is a fragment link: activating it changes the address | note-element/tests/focus.html: "Enter on the call moves focus to the marker, and Enter on the marker moves it back to the call" (and 4 more) |
| m28 | the marker has margin-right: 0.25em, not margin-inline-end | note-element/tests/focus.html: "in right-to-left text the marker starts at the note's right edge: its margin is on the inline-end side, and a click at that edge activates it" |
| m29 | the call and the marker are not font-size: smaller | note-element/tests/calls.html: "a footnote has a call where the note was written, showing the note mark" (and 14 more) |
| m30 | the call is put at the end of the note's parent, not where the note was written | note-element/tests/calls.html: "a footnote has a call where the note was written, showing the note mark" (and 13 more) |
| m31 | removing a note does not renumber the others | note-element/tests/dynamic.html: "adding and removing a style element changes the presentation" (and 4 more) |
| m32 | a note in a note stays inside the outer note's box, indented (the middle option) | note-element/tests/calls.html: "the call of a note in a note is in the outer note's box and shows the inner note's mark" (and 4 more) |
| m33 | the marker is at the end of the note's content, not the start | note-element/tests/calls.html: "a footnote has a marker at the start of its content, showing the note mark, with a 0.25em margin after it" (and 14 more) |
| m34 | a footnote keeps its inline display in the notes area: notes run together on a line | note-element/tests/dynamic.html: "inserted notes take their place in tree order in the notes area" (and 7 more) |
| m35 | the notes element has no display: block | note-element/tests/accessibility.html: "the notes element has no role" (and 5 more) |
| m36 | when a note becomes in place its focused call keeps focus (it is only made invisible) | note-element/tests/focus.html: "each footnote adds a call and a marker to the tab order, and a note in place adds nothing" (and 3 more) |
| m37 | a change of class or style does not update presentations and marks | note-element/tests/accessibility.html: "the role follows the presentation" (and 3 more) |
| m38 | notes are numbered per notes element: numbers restart at each notes area | note-element/tests/dynamic.html: "note numbers count through a scope that has more than one notes element" |
| m39 | the accessible name has the note number, "Footnote 2", whatever the mark is | note-element/tests/accessibility.html: "list-style-type picks the note mark used in the name" (and 13 more) |
| m40 | a footnote maps to the ARIA note role, not doc-footnote | note-element/tests/accessibility.html: "a footnote is a doc-footnote named by its number, which counts within its footnote scope" (and 5 more) |
| m41 | the notes element is given a role, as a list of notes | note-element/tests/accessibility.html: "the notes element has no role" |
| m42 | a click anywhere in the footnote goes back to the call, not only a click on its marker | note-element/tests/focus.html: "only the call and the marker are activated by a click, not the text around the call or the note's content" (and 1 more) |
| m43 | the call has the 0.25em margin as well as the marker | note-element/tests/calls.html: "a footnote has a call where the note was written, showing the note mark" (and 10 more) |
| m44 | the call and the marker inherit line-height instead of line-height: normal | note-element/tests/calls.html: "a footnote has a call where the note was written, showing the note mark" |
| m45 | the call and the marker are not vertical-align: super | note-element/tests/calls.html: "a footnote has a call where the note was written, showing the note mark" |
| m46 | a note goes to the first notes element after it, whatever footnote scope that element has | note-element/tests/rendering.html: "a notes element does not collect the notes of a nested section" (and 1 more) |
| m48 | activating the marker scrolls the call into view but leaves focus on the marker | note-element/tests/focus.html: "Enter on the call moves focus to the marker, and Enter on the marker moves it back to the call" (and 4 more) |
| m49 | the space bar activates the call and the marker, as it does a button | note-element/tests/focus.html: "the space bar does not activate the call or the marker" |
| m50 | a table is treated as a footnote scope: its notes are collected in it | note-element/tests/numbering.html: "td is not a footnote scope" (and 1 more) |
| r01 | click() and dispatched events on the note activate its call | note-element/tests/focus.html: "events that script dispatches don't activate the call: only the user's click or Enter does" |
| r02 | an Enter key event that script dispatches activates the focused call | note-element/tests/focus.html: "events that script dispatches don't activate the call: only the user's click or Enter does" |
| r03 | a copied sentence has no mark | note-element/tests/copying.https.html: "copying a sentence gives its call's mark, and not the note's text" (and 2 more) |
| r04 | a copied footnote has no mark | note-element/tests/copying.https.html: "copying a footnote from its start gives the marker's text and then the note" (and 1 more) |
| r05 | the copied sentence has the note text where it was written | note-element/tests/copying.https.html: "copying a sentence gives its call's mark, and not the note's text" (and 2 more) |
| r06 | document.activeElement is the body while a call has focus | note-element/tests/focus.html: "Enter on the call moves focus to the marker, and Enter on the marker moves it back to the call" (and 14 more) |
| r07 | no blur event fires at the note | note-element/tests/focus.html: "document.activeElement is the note while its call or its marker has focus, and focus and blur fire at the note" |
| r08 | revert gives float: none, as with no rule in the user agent style sheet | note-element/tests/interface.html: "float accepts the footnote keyword" (and 2 more) |
| r09 | an author display applies to a footnote | note-element/tests/rendering.html: "a footnote is a block box even when an author rule sets display: inline" (and 3 more) |
| r10 | a note in a hidden paragraph is still shown as a footnote | note-element/tests/focus.html: "focus is lost when the marker has focus and the paragraph it was written in stops being rendered" (and 1 more) |
| r11 | a shadow tree uses the footnote scope of its host | note-element/tests/numbering.html: "the shadow root is the footnote scope of notes in a shadow tree that has no sectioning content" |
| r12 | elements named note in any namespace are notes | note-element/tests/numbering.html: "an element named note in another namespace is not a note: it is not numbered and not moved" |
| r13 | margin-right on the marker | note-element/tests/calls.html: "the user agent style sheet's rules for ::footnote-call and ::footnote-marker" (and 1 more) |
| r14 | the computed content has the suffix | note-element/tests/calls.html: "content: normal on ::footnote-call and ::footnote-marker computes to the note mark" |
| r15 | removing a notes element loses its footnotes | note-element/tests/dynamic.html: "removing a notes element moves its footnotes to the end of the scope, and inserting it again moves them back" |
| r16 | note and notes have an interface of their own | note-element/tests/interface.html: "a note element uses the HTMLElement interface, not HTMLUnknownElement" (and 1 more) |
| r17 | a rule inserted by script does not update presentations | note-element/tests/dynamic.html: "inserting and deleting style rules changes the presentation and the mark" |
| r18 | all: initial and all: unset leave a footnote a footnote | note-element/tests/rendering.html: ".case note { all: initial; } shows the note in place" (and 1 more) |
| r19 | a counter style defined later does not change the marks that use it | note-element/tests/dynamic.html: "defining a note's counter style later changes its mark" |
| r20 | no focus ring | note-element/tests/focus.html: "the call and the marker have outline: auto while they have focus from the keyboard" |

## Ambiguities

Questions for the spec's owner. The spec was not edited, and the subtests take no side on them, except on 8 and 11,
where the text (with CSS Display, for 8) supports the reading that they take.

1. **`display` values that blockify to something other than `block`, and `display: none`.** "Its `display` is `block`,
   whatever its computed value"
   ([#footnote-presentation](https://arronei.github.io/HTML-Additions/note-element/spec/#footnote-presentation)). Read
   literally, a note with `display: flex` or `grid` is laid out as a block, and one with `display: none` is still
   shown.

   A float only blockifies: `flex` stays `flex`, and `none` generates nothing. The subtests use only values for which
   both readings give the same box. numbering.html does check that a `display: none` note still counts, since the note
   number counts elements.
2. **A footnote scope with no principal box.** With no `notes` element the notes area is "the last child of the
   principal box of the note's footnote scope".

   A shadow root, a document (for a note that is a child of `html`), and an `article` with `display: contents` have
   none.

   The subtest for a shadow root as the footnote scope has a `notes` element in the shadow tree, so step 1 of the
   notes area applies and this case doesn't come up.
3. **`content: normal ". "`** in [#example-call-styles](https://arronei.github.io/HTML-Additions/note-element/spec/#example-call-styles)
   is not valid CSS: `normal` is a value on its own and can't be combined with a string. As written, the declaration is
   dropped and the marker shows `1`, not <code>1.&#32;</code>. The subtests use the example's call rule, and `counter(footnote, …)` in the marker.
4. **`focus()` on a note.** The note is the DOM anchor of two focusable areas. Does `note.focus()` focus the call, the
   marker, or nothing?
5. **Links and other focusable content inside a footnote.** The spec places the call and the marker in the tab order,
   but not the note's own content. Does a link in a footnote come after its marker, where it is shown, or after its
   call, where it was written?
6. **`focus` and `blur` when activation moves focus between a note's call and its marker.** Both have the same DOM
   anchor. Do a `blur` and a `focus` fire at the note, or nothing? The subtests check only that `activeElement` is still
   the note.
7. **`float: footnote` on an element that isn't a `note`.** The spec gives a presentation only to notes, and its
   changes to CSS GCPM say the value "applies in continuous media too, where a note goes to its notes area". What a
   `span` with it does isn't said.
8. **Hidden calls.** "If its call or marker has focus when the note stops having one": the subtests take a note whose
   paragraph stops being rendered to have neither, and to have no box in its notes area, because in CSS Display the
   descendants of an element with `display: none` generate no boxes, and nothing in this spec makes a note an
   exception. The spec could say so.
9. **Case and spacing of the name with an empty mark.** With `list-style-type: none` the name is "Footnote" followed by
   an empty mark. The subtests accept "Footnote" with or without the space.
10. **Copied marker and note.** The example has "1 Version 1.0.", with a space, but the marker's text is only "1". The
    subtests accept both.

11. **Numbers from CSS counters.** The note number counts every `note` element in the scope, and the subtests follow
    that. The non-normative sketch in [#css](https://arronei.github.io/HTML-Additions/note-element/spec/#css) uses
    `counter-increment: footnote` instead, which would skip a note with `display: none` and let an author's
    `counter-reset` change the numbers. The two should agree.

The spec's own open issues also bear on tests: a `notes` element inside a note, whether `:focus-visible` matches the
pseudo-element or the note, copying as HTML, and `Selection.toString()`. No subtest depends on how they are settled,
except that `Selection.toString()` is checked to be unchanged, as #copying says today.

<!-- {% endraw %} -->
