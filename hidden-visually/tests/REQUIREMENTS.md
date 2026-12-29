# Visually hidden content: requirements and tests

Every testable requirement in the [Visually Hidden Content
spec](https://arronei.github.io/HTML-Additions/hidden-visually/spec/), section by section, with the subtests that
check it.

It covers explicit "must" statements and the requirements the spec states as plain declaratives: definitions, the user
agent style sheet, the IDL steps, and the interactions that follow from them.

Rows from the non-normative "Interaction with other features" section are marked as derived or informative: they
follow from the normative text, or the spec states them as intended behavior.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (testdriver.js input, accessibility, or permissions, run by `tools/run-tests.mjs`)
- **reftest** (screenshot compared with a reference)
- **proxy** (an automated test through a non-standard API that stands in for the real feature; the file is
  `.tentative`)
- **manual** (a person, with a page in [manual/](manual/) or the [native demo](../demo/))

Summary: 75 requirements.

- **64 covered** (2 of them informative statements about the clipboard)
- **3 covered by a proxy** (find-in-page, through the non-standard `window.find()`, plus a manual page)
- **1 partly** (manual only: no web-exposed API)
- **0 gaps**
- **6 untestable** (authoring requirements, editorial integration, design claims, receiving editors, screen reader
  speech)
- **1 n/a** (the fallback section describes browsers without the feature)

An earlier version of this file said "0 gaps" while the spec's only "must" (#find-in-page) had no automated test at
all; it is now covered by [find-in-page.tentative.html](find-in-page.tentative.html), through a proxy.

The spec's keywords were renamed after this file was first written (`visual` and `until-focus`; earlier drafts had
`visually` and `visually-until-focus`). The rows below are checked against the current spec text. HV-75 is new: the
earlier names are not keywords. What the rename changed in existing subtests is listed under "Changes to existing
subtests".

Subtest names are quoted exactly. "(guard)" marks a subtest in [baseline-passes.json](baseline-passes.json).

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| HV-1 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#the-content-attribute) | Keyword `visual` maps to the new **Visually Hidden** state. | idl.html: "the getter returns the keyword for the visually hidden states", "feature detection from the spec's example reports support"; rendering.html: "visually hidden elements are rendered as a clipped 1px box out of the flow", "a link and a button are rendered as a clipped 1px box too, in any keyword case" | automated | covered |
| HV-2 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#the-content-attribute) | Keyword `until-focus` maps to the new **Visually Hidden Until Focus** state. | idl.html: "the getter returns the keyword for the visually hidden states"; rendering.html: "visually hidden elements are rendered as a clipped 1px box out of the flow", "a link and a button are rendered as a clipped 1px box too, in any keyword case" | automated | covered |
| HV-3 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#the-content-attribute) | "The empty string is still a keyword for the Hidden state." | idl.html: "the existing states and values behave as before" (guard), "the getter returns the keyword for the visually hidden states"; rendering.html: "the other states are unchanged, and a hidden ancestor still hides everything" (guard) | automated | covered |
| HV-4 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#the-content-attribute) | "the missing value default is still the Not Hidden state" | idl.html: "the getter returns the keyword for the visually hidden states", "the existing states and values behave as before" (guard); rendering.html: "changing the attribute between states restyles the element each time" | automated | covered |
| HV-5 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#the-content-attribute) | "the invalid value default is still the Hidden state" (incl. near misses such as <code>visual&#32;</code>, <code>&#32;visual</code>, `visuals`, `until-focused`, `until_focus`, `visually-until-found`; the earlier names are HV-75). | idl.html: "the getter returns the keyword for the visually hidden states", "the setter stores the keyword, lowercased; other values behave as before", "the setter doesn't store a keyword for near misses, and undefined removes the attribute", "near misses of visual and until-focus are not keywords for the getter or the setter"; rendering.html: "the other states are unchanged, and a hidden ancestor still hides everything" (guard), "values that are almost a visually hidden keyword are the Hidden state" (guard), "the earlier keywords visually and visually-until-focus are the Hidden state, not rendered" (`until-focused`, with controls) | automated | covered |
| HV-6 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#the-content-attribute) | "Keywords match ASCII case-insensitively." Only ASCII case folding: `VİSUAL` (U+0130), `vısual` (U+0131), `untİl-focus`, `viſual` and `until-focuſ` (U+017F) are not keywords. | idl.html: "the getter returns the keyword for the visually hidden states", "only an ASCII case-insensitive match is a keyword", "near misses of visual and until-focus are not keywords for the getter or the setter" (U+017F; the older "the setter doesn't store a keyword for near misses, and undefined removes the attribute" still has `viſually`, which after the rename is a near miss of the earlier name only); rendering.html: "visually hidden elements are rendered as a clipped 1px box out of the flow", "a link and a button are rendered as a clipped 1px box too, in any keyword case", "values that are almost a visually hidden keyword are the Hidden state" (guard); revealed.html: ":revealed matches only elements in the until-focus state" | automated | covered |
| HV-75 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#the-content-attribute), [#alt-keyword-names](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#alt-keyword-names) | Derived from the keyword table and "the invalid value default is still the Hidden state": the earlier drafts' names `visually` and `visually-until-focus` ("were the names in earlier drafts", #alt-keyword-names) are not keywords, in any ASCII case.<br><br>They are the Hidden state: not rendered, not focusable, never revealed, not in the accessibility tree; the getter returns true and the setter stores `""`; `:revealed` never matches. An implementation must not keep them as aliases. | idl.html: "the earlier keywords visually and visually-until-focus are not keywords: the getter returns true and the setter stores the empty string", "the getter returns the keyword for the visually hidden states"; rendering.html: "the earlier keywords visually and visually-until-focus are the Hidden state, not rendered", "the other states are unchanged, and a hidden ancestor still hides everything" (guard), "values that are almost a visually hidden keyword are the Hidden state" (guard); focus.html: "the earlier keyword visually-until-focus is the Hidden state: focus, the fragment, and a popover don't reveal it"; accessibility.html: "text hidden with the earlier keywords visually and visually-until-focus is not in the accessibility tree"; revealed.html: ":revealed never matches an element with the earlier keyword visually-until-focus"; native demo: "Earlier names are not keywords" | automated + testdriver | covered |
| HV-7 | [#revealed](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#revealed) | Revealed while "It matches :focus-within": the element itself has focus. | focus.html: "until-focus is shown while it has focus", "setting a visually hidden keyword on the focused element keeps focus there"; revealed.html: ":revealed matches a until-focus element while it, or a descendant, has focus" | automated + testdriver (Tab) | covered |
| HV-8 | [#revealed](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#revealed) | Revealed while "something inside it, has focus", including an element in a shadow tree inside it (`:focus-within` follows the flat tree). | focus.html: "until-focus is shown while a descendant has focus", "until-focus is shown while an element in a shadow tree inside it has focus"; revealed.html: ":revealed matches a until-focus element while it, or a descendant, has focus" | automated | covered |
| HV-9 | [#revealed](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#revealed) | Revealed while "It is the document's target element". | focus.html: "until-focus is shown while it, or a descendant, is the fragment target"; revealed.html: ":revealed matches a until-focus element while it, or a descendant, is the fragment target" | automated | covered |
| HV-10 | [#revealed](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#revealed) | Revealed while it is "an ancestor of" the target element. | same two subtests as the row above (`#inner` inside `#menu`) | automated | covered |
| HV-11 | [#revealed](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#revealed) | Revealed while "A popover that is showing has a popover trigger that is the element". | focus.html: "until-focus is shown while it is the trigger of a showing popover, even without focus"; focus.html: "until-focus stays shown until every popover it triggered has closed", "until-focus is shown while a popover it opened with command=\"show-popover\" is showing"; revealed.html: ":revealed matches a until-focus element while a popover it opened is showing", ":revealed matches while a popover opened from script with the element as its source is showing" | automated | covered |
| HV-12 | [#revealed](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#revealed) | Revealed while a showing popover's trigger is "a descendant of it", even with focus moved into the popover. | focus.html: "until-focus is shown while a popover it opened is showing" (Tab + Enter); revealed.html: ":revealed matches a until-focus element while a popover opened from inside it is showing" | automated + testdriver | covered |
| HV-13 | [#revealed](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#revealed) | Not revealed once none of the three holds (focus leaves, fragment changes, popover closes; a popover with no trigger reveals nothing). | every focus.html and revealed.html subtest above ends with this; revealed.html: ":revealed matches while a popover opened from script with the element as its source is showing" (popover with no trigger) | automated | covered |
| HV-14 | [#selectordef-revealed](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#selectordef-revealed) | `:revealed` is a pseudo-class (parses; nothing matches when nothing is revealed). | revealed.html: ":revealed parses" | automated | covered |
| HV-15 | [#selectordef-revealed](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#selectordef-revealed) | ":revealed pseudo-class matches an element whose hidden attribute is in the Visually Hidden Until Focus state while the element is revealed." | revealed.html: the four ":revealed matches …" subtests for focus, fragment, and popovers | automated | covered |
| HV-16 | [#selectordef-revealed](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#selectordef-revealed) | …and only those: never a `visual` element, an element with no `hidden` attribute, or `until-found`, even while focused, the fragment target, or a popover trigger; not the focused descendant itself ("Selectors" in #other-features restates this). | revealed.html: ":revealed matches only elements in the until-focus state", ":revealed never matches other elements, even as the fragment target or a popover's trigger", ":revealed matches a until-focus element while it, or a descendant, has focus", ":revealed never matches an element with the earlier keyword visually-until-focus" | automated | covered |
| HV-17 | [#selectordef-revealed](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#selectordef-revealed) | "It gives the user agent style sheet, and authors, one selector": usable in author style sheets, and style follows the state. | revealed.html: "authors can style the shown state with :revealed", "author styles with :revealed follow a popover opening and closing" | automated | covered |
| HV-18 | [#visually-hidden](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#visually-hidden) | Visually hidden if in the Visually Hidden state: never revealed, even while it or a descendant has focus, is the fragment target, or triggered a showing popover. | focus.html: "visually stays hidden, and focusable, while it has focus", "a visually container stays hidden while a descendant has focus, is the fragment target, or triggered a showing popover", "until-focus is shown while it, or a descendant, is the fragment target" (`#v`), "navigating to a visually element scrolls to it without revealing it" | automated | covered |
| HV-19 | [#visually-hidden](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#visually-hidden) | Visually hidden if in the Visually Hidden Until Focus state "and the element is not revealed". | focus.html: every until-focus subtest checks hidden before and after, shown while revealed; rendering.html: "visually hidden elements are rendered as a clipped 1px box out of the flow" (no focus) | automated | covered |
| HV-20 | [#visually-hidden](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#visually-hidden) | "Content that is visually hidden is being rendered. It has a box". | every check in tests/resources/helpers.js `assert_visually_hidden()` (display not none, getClientRects() non-empty); reftests/not-painted.html (it increments a counter, which only a rendered element does) | automated + reftest | covered |
| HV-21 | [#visually-hidden](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#visually-hidden) | "it is in the accessibility tree". | accessibility.html: the first five subtests | testdriver (computed role / label) | covered |
| HV-22 | [#visually-hidden](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#visually-hidden) | "it is part of the page's text". | text.html: all three subtests; copy.https.html: its one subtest | automated + testdriver (clipboard permission, bless) | covered |
| HV-23 | [#visually-hidden](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#visually-hidden) | "It is only kept from view, and from taking up space." | rendering.html: "visually hidden content takes up no space" (now with a rendered precondition), "a visually hidden block takes up no space"; reftests/not-painted.html | automated + reftest | covered |
| HV-24 | [#visually-hidden](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#visually-hidden) | "Authors must not put a focusable element in content whose hidden attribute is in the Visually Hidden state unless something visible shows where the focus is". | — | — | untestable: an authoring requirement, and "something visible shows where the focus is" needs human judgment; a conformance checker could at most warn on focusable descendants |
| HV-25 | [#rendering](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#rendering) | The `[hidden]` `display: none` rule skips `visual` and `until-focus`, in any ASCII case. | helpers.js `assert_visually_hidden()` / `assert_shown()` (display not none), used across rendering.html, focus.html, accessibility.html | automated | covered |
| HV-26 | [#rendering](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#rendering) | The rule still hides the other values, and `until-found` keeps `content-visibility: hidden`. | rendering.html: "the other states are unchanged, and a hidden ancestor still hides everything" (guard), "changing the attribute between states restyles the element each time" | automated | covered |
| HV-27 | [#rendering](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#rendering) | Visually hidden elements get `position: absolute`. | rendering.html: "visually hidden elements are rendered as a clipped 1px box out of the flow" | automated | covered |
| HV-28 | [#rendering](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#rendering) | `width: 1px; height: 1px` ("It keeps a 1px box, rather than none"). | same subtest, and "a link and a button are rendered as a clipped 1px box too, in any keyword case": the border box is checked exactly, on both axes, by `assert_visually_hidden()`. An element without padding or border is exactly 1×1px (0×0 fails). With padding and border it is 1px plus them for `box-sizing: content-box`, or the larger of 1px and them for `border-box` (a `<button>` in Chromium: 16×6px, content box 0; see Ambiguities) | automated | covered |
| HV-29 | [#rendering](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#rendering) | `overflow: hidden`. | same subtest (overflow-x and overflow-y) | automated | covered |
| HV-30 | [#rendering](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#rendering) | `clip-path: inset(50%)`. | same subtest; reftests/not-painted.html (no 1px sliver, no outline) | automated + reftest | covered |
| HV-31 | [#rendering](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#rendering) | `white-space: nowrap`. | same subtest | automated | covered |
| HV-32 | [#rendering](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#rendering) | For `until-focus` the rule has `:not(:revealed)`: it doesn't apply while revealed (all six properties back to normal). | focus.html: every "… is shown …" subtest via `assert_shown()`, which checks every property the rule sets: position static, clip-path none, overflow-x and overflow-y visible, white-space not nowrap, wider and higher than 1px; revealed.html: "authors can style the shown state with :revealed" | automated | covered |
| HV-33 | [#rendering](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#rendering) | `:not(embed)`: "The existing embed[hidden] rule still applies to embed elements in every state." | rendering.html: "embed keeps the existing embed[hidden] rule in the visually hidden states" (guard) | automated | covered |
| HV-34 | [#rendering](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#rendering) | The rules are in the user agent style sheet: "any author rule wins over them", whatever its specificity, and `revert` returns to them. | rendering.html: "author rules override the user agent rule", "author rules with zero specificity override the user agent rule" (`:where()`), "the rule is in the user agent style sheet, so revert in an author rule returns to it" | automated | covered |
| HV-35 | [#rendering](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#rendering) | Derived: a user agent style sheet rule applies to elements in shadow trees too. | rendering.html: "the rule applies inside shadow trees"; focus.html: "until-focus in a shadow tree is shown while it has focus" | automated | covered |
| HV-36 | [#rendering](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#rendering) | "clips it so nothing of it is painted or can be clicked". | rendering.html: "nothing of a visually hidden element can be hit by the pointer" (each point must hit the root element, so a point outside the viewport can't pass vacuously); reftests/not-painted.html | automated + reftest | covered |
| HV-37 | [#rendering](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#rendering) | Derived (restated in #other-features, display): the element is blockified by `position: absolute`. | rendering.html: "visually hidden elements are blockified" | automated | covered |
| HV-38 | [#rendering](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#rendering) | Derived: the state, and so the rendering, follows every change of the attribute. | rendering.html: "changing the attribute between states restyles the element each time" | automated | covered |
| HV-39 | [#the-idl-attribute](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#the-idl-attribute) | Getter: Hidden Until Found returns `"until-found"` (unchanged). | idl.html: "the getter returns the keyword for the visually hidden states", "the existing states and values behave as before" (guard) | automated | covered |
| HV-40 | [#the-idl-attribute](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#the-idl-attribute) | Getter: Visually Hidden returns `"visual"`. | idl.html: "the getter returns the keyword for the visually hidden states" | automated | covered |
| HV-41 | [#the-idl-attribute](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#the-idl-attribute) | Getter: Visually Hidden Until Focus returns `"until-focus"`. | same subtest | automated | covered |
| HV-42 | [#the-idl-attribute](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#the-idl-attribute) | Getter: attribute set otherwise returns true; absent returns false. | same subtest; "only an ASCII case-insensitive match is a keyword"; "the existing states and values behave as before" (guard) | automated | covered |
| HV-43 | [#the-idl-attribute](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#the-idl-attribute) | Setter: ASCII case-insensitive `"until-found"` stores `"until-found"` (unchanged). | idl.html: "the existing states and values behave as before" (guard) | automated | covered |
| HV-44 | [#the-idl-attribute](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#the-idl-attribute) | Setter: ASCII case-insensitive `"visual"` stores `"visual"`. | idl.html: "the setter stores the keyword, lowercased; other values behave as before", "feature detection from the spec's example reports support" | automated | covered |
| HV-45 | [#the-idl-attribute](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#the-idl-attribute) | Setter: ASCII case-insensitive `"until-focus"` stores `"until-focus"`. | idl.html: "the setter stores the keyword, lowercased; other values behave as before" | automated | covered |
| HV-46 | [#the-idl-attribute](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#the-idl-attribute) | Setter: a string that is not an ASCII case-insensitive match (e.g. U+0130, U+0131) is not a keyword. | idl.html: "only an ASCII case-insensitive match is a keyword" | automated | covered |
| HV-47 | [#the-idl-attribute](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#the-idl-attribute) | Setter: false, "", null (and undefined, which converts to null), 0, NaN remove the attribute; other values store "" (unchanged steps), also over a visually hidden keyword. | idl.html: "the setter replaces a visually hidden keyword with the old behavior for every other value", "the setter stores the keyword, lowercased; other values behave as before", "the setter doesn't store a keyword for near misses, and undefined removes the attribute" | automated | covered |
| HV-48 | [#example-idl](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#example-idl) | Example: the feature detection `probe.hidden = "visual"; probe.hidden === "visual"` reports support (informative, but the polyfill and demos depend on it). | idl.html: "feature detection from the spec's example reports support" | automated | covered |
| HV-49 | [#find-in-page](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#find-in-page) | Find-in-page "must not match text in a visually hidden element". | find-in-page.tentative.html: "find doesn't match text in a visually hidden element"; manual/find-in-page-manual.html steps 1–2; native demo: "Find-in-page doesn't find the hidden word" | proxy + manual | covered by a proxy: find-in-page has no web-exposed or WebDriver API, so the test uses the non-standard `window.find()`, which in Chromium matches clipped `.sr-only` text and skips text that isn't rendered.<br><br>Each case first checks that the text is visually hidden and rendered and that visible text is found. The manual page checks the find bar itself |
| HV-50 | [#find-in-page](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#find-in-page) | …"or its descendants". | find-in-page.tentative.html: "find doesn't match text in a descendant of a visually hidden element"; manual/find-in-page-manual.html step 3 | proxy + manual | covered by a proxy, as above |
| HV-51 | [#find-in-page](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#find-in-page) | Derived: a `until-focus` element is excluded while not revealed, and matchable while revealed (it is then not visually hidden). | find-in-page.tentative.html: "find doesn't match text in a until-focus element that isn't revealed", "find matches text in a until-focus element while it is revealed by the fragment"; manual/find-in-page-manual.html steps 4–5 | proxy + manual | covered by a proxy, as above |
| HV-52 | [#other-features](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#other-features) | Assistive technology: "It keeps its role". | accessibility.html: "visually hidden elements keep their role and name", "a visually hidden checkbox is named by its label" | testdriver | covered |
| HV-53 | [#other-features](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#other-features) | "contributes to the accessible name of its ancestors". | accessibility.html: "visually hidden text contributes to its ancestor's accessible name" | testdriver | covered |
| HV-54 | [#other-features](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#other-features) | "can be the target of aria-labelledby". | accessibility.html: "aria-labelledby can point at visually hidden text" (now with a rendered precondition) | testdriver | covered |
| HV-55 | [#other-features](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#other-features) | "…and aria-describedby". | manual/assistive-technology-manual.html step 1 (script first checks that the target is visually hidden and rendered, because aria-describedby also reads content hidden from everyone); native demo look check | manual | partly: testdriver.js has no command for the accessible description |
| HV-56 | [#other-features](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#other-features) | Focus: "A visually hidden element stays focusable, and being visually hidden doesn't change whether Tab reaches it" (focus() and the Tab order).<br><br>Two of the Tab subtests, the popover's and the checkbox's, need a platform where Tab stops at buttons and checkboxes. | focus.html: "visually stays hidden, and focusable, while it has focus", "visually is in the sequential focus order", "until-focus is shown while it has focus" | automated + testdriver | covered |
| HV-57 | [#other-features](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#other-features) | Derived from "being rendered": setting a visually hidden keyword on the focused element doesn't run focus fixup; focus stays. | focus.html: "setting a visually hidden keyword on the focused element keeps focus there" | automated | covered |
| HV-58 | [#other-features](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#other-features) | Popovers: stays shown "even when focus has moved into the popover". | focus.html: "until-focus is shown while a popover it opened is showing"; revealed.html: ":revealed matches a until-focus element while a popover it opened is showing" | automated + testdriver | covered |
| HV-59 | [#other-features](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#other-features) | Selection: "Selecting across it includes it". | text.html: "the selection includes visually hidden text" | automated | covered |
| HV-60 | [#other-features](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#other-features) | Copy: the plain text on the clipboard includes it. | copy.https.html: "copying includes visually hidden text, as plain text and as HTML that keeps the hidden attribute" | automated + testdriver (permissions, bless) | covered (informative statement) |
| HV-61 | [#other-features](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#other-features) | Copy: "The HTML keeps the element and its hidden attribute". | same subtest (copy.https.html) | automated + testdriver | covered (informative statement) |
| HV-62 | [#other-features](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#other-features) | Paste: an editor that supports the attribute keeps the text hidden; one that drops it shows it. | native demo look check "Copy and paste keeps the hidden text" | manual | untestable: depends on the receiving editor, not the user agent |
| HV-63 | [#other-features](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#other-features) | "innerText includes it too" (derived: innerText uses the rendered-text algorithm for a rendered element). | text.html: "innerText includes visually hidden text", "innerText of a visually hidden element is its rendered text" | automated | covered |
| HV-64 | [#other-features](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#other-features) | Fragment navigation: `until-focus` revealed "until the URL's fragment changes". | focus.html / revealed.html fragment-target subtests | automated | covered |
| HV-65 | [#other-features](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#other-features) | Fragment navigation to a `visual` element "scrolls to where it would be, and doesn't reveal it". | focus.html: "navigating to a visually element scrolls to it without revealing it" | automated | covered |
| HV-66 | [#other-features](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#other-features) | Nesting: visually hidden inside Hidden is not rendered and not in the accessibility tree; Hidden inside visually hidden is hidden from everyone. | rendering.html: "the other states are unchanged, and a hidden ancestor still hides everything" (guard); accessibility.html: "a hidden ancestor or descendant, aria-hidden, or display: none still remove visually hidden text from the accessibility tree" | automated + testdriver | covered |
| HV-67 | [#other-features](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#other-features) | `aria-hidden="true"` plus visually hidden: hidden from everyone. | accessibility.html: same subtest | testdriver | covered |
| HV-68 | [#other-features](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#other-features) | An author `display: none` "hides it from everyone". | accessibility.html: same subtest | testdriver | covered |
| HV-69 | [#other-features](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#other-features) | What assistive technology actually announces (reading, live regions); its own find still finds the text (note in #find-in-page). | manual/assistive-technology-manual.html steps 2–4; native demo look checks | manual | untestable automatically: needs a screen reader |
| HV-70 | [#changes-to-html](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#changes-to-html) | Integration steps: the HTML Standard's prose, keyword table, and attribute index change. | — | — | untestable: editorial; the behavior they carry is tested in the rows above |
| HV-71 | [#a11y](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#a11y) | Accessibility considerations: authoring advice (true text, speech recognition, placement of skip links, ariaNotify). | — | — | untestable: advice for authors |
| HV-72 | [#security-privacy](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#security-privacy) | "This specification exposes no new information." | — | — | untestable: a claim about the design, not a behavior |
| HV-74 | [#rendering](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#rendering) | The rule has exactly those six declarations: an implementation that also sets, say, `margin: -1px; padding: 0; border: 0` (as some `.sr-only` classes do) or `opacity: 0; pointer-events: none` doesn't match the spec. | rendering.html: "the user agent rule sets exactly the declarations in the spec, and nothing else" (every computed property of a `<button>`, a `<span>`, and an unrevealed `until-focus` link, compared with the same element styled by an author rule of exactly the six declarations) | automated | covered |
| HV-73 | [#fallback](https://arronei.github.io/HTML-Additions/hidden-visually/spec/#fallback) | User agents without support treat the keywords as Hidden (informative). | The stock-browser baseline: in such a browser only the subtests in baseline-passes.json pass | automated (by baseline) | n/a: describes user agents that don't implement the spec |

## Subtests that pass in a browser without the feature

`node tools/run-tests.mjs --baseline hidden-visually`, run in a stock Chromium, fails if any subtest passes that isn't
in [baseline-passes.json](baseline-passes.json), or a listed one fails. Before this work, three subtests passed in stock
Chromium (3 of 22). Now five pass (5 of 67), and they are exactly the ones listed, each a deliberate no-regression
guard:

| Subtest | Why it passes without the feature |
| --- | --- |
| idl.html: "the existing states and values behave as before" | Guard (new): no attribute, `""`, `until-found`, `true`, and `0` behave as the HTML Standard already says. |
| rendering.html: "the other states are unchanged, and a hidden ancestor still hides everything" | Guard (existing, cases unchanged). |
| rendering.html: "values that are almost a visually hidden keyword are the Hidden state" | Guard (new; its cases were first added inside the existing guard, and moved out): <code>visual&#32;</code>, <code>&#32;visual</code>, `VİSUAL`, and the earlier name `visually` (the rename replaced `visually-until-found` with it). |
| rendering.html: "hidden nested with a visually hidden state still hides everything" | Guard (new, moved out the same way): `until-focus` inside `hidden`, and `hidden` inside `visual`. |
| rendering.html: "embed keeps the existing embed[hidden] rule in the visually hidden states" | Guard (new): without the feature the keywords are plain `hidden`, which already applies `embed[hidden]`; the spec keeps that rule for `embed`. |

Two existing subtests used to pass vacuously in stock Chromium and no longer do: "aria-labelledby can point at
visually hidden text" and "visually hidden content takes up no space" (see the next section).

Every other subtest that could pass vacuously starts with a positive control or a "visually hidden and rendered"
precondition.

That includes the six subtests added for the rename: each one about the earlier names first shows that the current
name works, because in a browser without the feature every value is plain `hidden` and "the earlier name is hidden"
would pass.

## Changes to existing subtests (needs owner approval)

These subtests existed before this work. None was renamed, and no case was removed. Cases that were added to them at
first have been moved into new subtests with new names, so each old name still means what it meant.

What remains is listed here; each change makes the subtest stricter, and none weakens an assertion.

Every assertion message was also rewritten to say what the spec expects and which section says so, and the shared
[resources/helpers.js](resources/helpers.js) replaced each file's copy of `fixture()`, `isClipped()`, and
`assert_visually_hidden()`.

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| rendering.html: "visually hidden elements are rendered as a clipped 1px box out of the flow" | Same three elements. Size checked as "at most 1px" (so 0×0 passed), `overflow` shorthand. | Same three elements. Also requires a box (`getClientRects()`), the border box exactly 1×1px, and overflow-x and overflow-y. | "It keeps a 1px box, rather than none" (#rendering); "It has a box" (#visually-hidden). |
| rendering.html: "visually hidden content takes up no space" | Checked only that the text after the span starts where the text before ends. | First asserts the span is visually hidden and rendered. | Vacuous on stock: a `display: none` span takes up no space either. "Content that is visually hidden is being rendered" (#visually-hidden). |
| rendering.html: "author rules override the user agent rule" | Checked position and width under the author rule. | Adds a precondition that the element isn't `display: none`. | Clearer failure in a browser without the feature (it already failed there, at width); #rendering. |
| rendering.html: "the other states are unchanged, and a hidden ancestor still hides everything" | Guard. | Same cases; messages only. | — |
| focus.html: "until-focus is shown while it has focus" | "Shown" was "not clipped" (`isClipped()` false). | "Shown" is `assert_shown()`: rendered, position static, clip-path none, overflow-x/y visible, white-space not nowrap, wider and higher than 1px. "Hidden" is `assert_visually_hidden()`. | The "shown" assertions were vacuous on stock: a `display: none` element isn't clipped either. #revealed, #rendering. |
| focus.html: "until-focus is shown while a descendant has focus" | As above. | As above, plus: the container is hidden first, and the link took focus. | As above; the "shown" assertion passed on stock. |
| focus.html: "until-focus is shown while it, or a descendant, is the fragment target" | As above. | As above. | As above; both "shown" assertions passed on stock. |
| focus.html: "until-focus is shown while a popover it opened is showing" | As above. | As above, plus: focus really moved into the popover, and a cleanup closes the popover. | As above; without the focus check, the button's own focus could reveal the container. #revealed, #other-features (Popovers). |
| focus.html: "visually stays hidden, and focusable, while it has focus" | `isClipped()`. | `assert_visually_hidden()`. | Stricter: rendered and the rule's values, not just clip-path and width. #visually-hidden. |
| revealed.html: ":revealed matches only elements in the until-focus state" | Negative checks after `focus()` and `setAttribute()`. | Adds positive controls: each element took focus, the link matches `:revealed` before its keyword changes, and keeps focus after it. | Negative checks that rely on focus can pass because focus never arrived (reviewer N1). Focus staying follows from "is being rendered" (#visually-hidden; see Ambiguity 5). |
| revealed.html: ":revealed matches a until-focus element while a popover it opened is showing" | — | Adds a cleanup that closes the popover; the message of the popover-open check says it's a precondition. | Isolation only. |
| revealed.html: ":revealed parses", "… while it, or a descendant, has focus", "… is the fragment target", "authors can style the shown state with :revealed" | — | Messages only. | — |
| accessibility.html: "aria-labelledby can point at visually hidden text" | Checked the name only. | First asserts the target is visually hidden and rendered. | Vacuous on stock: aria-labelledby follows references into content hidden from everyone. #other-features. |
| accessibility.html: "visually hidden text contributes to its ancestor's accessible name", "visually hidden elements keep their role and name" | — | Messages only. | — |
| idl.html: "the getter returns the keyword for the visually hidden states", "the setter stores the keyword, lowercased; other values behave as before" | — | Messages only. | — |
| text.html: "innerText includes visually hidden text", "the selection includes visually hidden text" | — | Messages only. | — |

### After the keyword rename (spec commit a86a8ef)

The rename commit changed the tests with the spec, and didn't record it here. These are its changes to subtests that
existed, and the two made while reconciling. The six new subtests (HV-75, and the current-name near misses in HV-5
and HV-6) are new names and aren't listed.

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| **Renamed by the rename commit (16 subtests).** focus.html, nine: "visually-until-focus is shown while it has focus", "… while a descendant has focus", "… while it, or a descendant, is the fragment target", "… while a popover it opened is showing", "… while it is the trigger of a showing popover, even without focus", "… while an element in a shadow tree inside it has focus", "visually-until-focus in a shadow tree is shown while it has focus", "visually-until-focus stays shown until every popover it triggered has closed", "… while a popover it opened with command=\"show-popover\" is showing". revealed.html, five: ":revealed matches a visually-until-focus element while it, or a descendant, has focus", "… is the fragment target", "… while a popover it opened is showing", "… while a popover opened from inside it is showing", ":revealed matches only elements in the visually-until-focus state". find-in-page.tentative.html, two: "find doesn't match text in a visually-until-focus element that isn't revealed", "find matches text in a visually-until-focus element while it is revealed by the fragment". | Name began with, or contained, `visually-until-focus`. | The same name with `until-focus` in its place (so "a until-focus element"). Assertions are the same, on the new keyword. | The name quoted a keyword that no longer exists.<br><br>The template says not to rename subtests: results recorded under the old names (for example in `patch/results.json`) no longer line up.<br><br>Approve the new names, or say to restore the old ones.<br><br>Four names that use "visually" as the keyword were not renamed and now read oddly: "visually stays hidden, and focusable, while it has focus", "visually is in the sequential focus order", "navigating to a visually element scrolls to it without revealing it", "a visually container stays hidden while a descendant has focus, is the fragment target, or triggered a showing popover". They are left as they are. |
| Every other existing subtest in every file | Markup, inputs and messages used `visually` and `visually-until-focus`. | They use `visual` and `until-focus`; nothing else differs. | #the-content-attribute: the keywords are `visual` and `until-focus`. |
| idl.html: "the getter returns the keyword for the visually hidden states" | Not-a-keyword cases: <code>visually&#32;</code> (trailing space), `visual`, `until-focus`. | Not-a-keyword cases: <code>visual&#32;</code> (trailing space), `visually`, `visually-until-focus`. | The two names swapped roles: `visual` and `until-focus` were near misses and are now the keywords; the earlier names are now invalid values (#the-content-attribute, #alt-keyword-names). |
| idl.html: "the setter doesn't store a keyword for near misses, and undefined removes the attribute" | Near misses: <code>visually&#32;</code>, <code>&#32;visually</code>, <code>visually-until-focus&#32;</code>, `viſually`. | <code>visually&#32;</code>, <code>&#32;visually</code>, <code>until-focus&#32;</code>, `viſually`: only the third was converted. | Still correct (none is a keyword, so the setter stores `""`), but three of the four are now near misses of the earlier name, so the subtest no longer checks a leading space or U+017F against a current keyword.<br><br>Left as it is; the new "near misses of visual and until-focus are not keywords for the getter or the setter" checks those (#the-idl-attribute). |
| rendering.html: "the other states are unchanged, and a hidden ancestor still hides everything" (guard) | The invalid value was `hidden="visual"`. | The invalid value is `hidden="visually"`. | `visual` is a keyword now, so it can't be the invalid value (#the-content-attribute). |
| rendering.html: "values that are almost a visually hidden keyword are the Hidden state" (guard) | <code>visually&#32;</code>, <code>&#32;visually</code>, `VİSUALLY`, `visually-until-found`. | <code>visual&#32;</code>, <code>&#32;visual</code>, `VİSUAL`, `visually` (the earlier name). | Near misses of the current keyword; `visually-until-found` was dropped for the earlier name. No case was lost that matters: `visually-until-found` is still in idl.html. The reason in baseline-passes.json was stale and now names these values. |
| text.html → **copy.https.html**: "copying includes visually hidden text, as plain text and as HTML that keeps the hidden attribute" | In text.html. | Moved, under the same name and with the same assertions, to the new copy.https.html, plus a first assertion that the page is a secure context. text.html keeps its other three subtests and no longer loads testdriver.js. | An earlier review found it: `navigator.clipboard.read()` and the clipboard permissions exist only in a secure context, and web-platform-tests serves a test over HTTPS only when its name has `.https`.<br><br>In text.html the subtest fails on a WPT server whatever the browser does. (This repository's runner serves from `127.0.0.1`, which is a secure context, so it passed here.) |
| revealed.html: ":revealed matches only elements in the until-focus state" | One message read "should stop matching when the keyword changes to visually". | "… changes to visual (#selectordef-revealed)". | Message only: the code sets `visual`. |

### Approved by the owner on 2026-12-25

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| focus.html: "until-focus is shown while it has focus" | The skip link was a link. | It is a button, and both buttons have `tabindex="0"`. Same assertions. | Which elements Tab stops at is the platform's rule (#other-features), and some skip links. |

## Polyfill limits found by the new subtests

`polyfill/expected-failures.json` was regenerated with `--update-expectations`. New expected failures, each a real
limit of a script:

- focus.html: "setting a visually hidden keyword on the focused element keeps focus there". Chromium blurs an element
  as soon as its `hidden` attribute is set to any value; a script can't stop that.
- rendering.html: "the rule is in the user agent style sheet, so revert in an author rule returns to it" and "the rule
  applies inside shadow trees". The polyfill's rule is an author style sheet in the document (polyfill README,
  differences 3 and 4).
- revealed.html: the four new `:revealed` subtests, like the six already listed: a script can't add a pseudo-class.
- find-in-page.tentative.html: the three "doesn't match" subtests. A script can't change what find matches (polyfill
  README, difference 1).
- focus.html: "until-focus in a shadow tree is shown while it has focus" (the style sheet doesn't reach
  shadow trees, difference 4) and "until-focus stays shown until every popover it triggered has closed" (one
  mark per element, difference 5).

After the rename, one more expected failure, and a label for each of the 19 (limit of script: impossible in
JavaScript; polyfill gap: possible, not done; polyfill bug: wrong; there are none of those):

- revealed.html, all 11 subtests, including the new ":revealed never matches an element with the earlier keyword
  visually-until-focus": **limit of script**. A script can't add a pseudo-class, so `matches(':revealed')` throws.
- find-in-page.tentative.html, the three "doesn't match" subtests: **limit of script**.
- rendering.html: "the rule is in the user agent style sheet, so revert in an author rule returns to it": **limit of
  script** (a script can't add a rule to the user agent origin).
- focus.html: "setting a visually hidden keyword on the focused element keeps focus there": **limit of script** (the
  browser blurs the element before any script runs).
- rendering.html: "the rule applies inside shadow trees" and focus.html: "until-focus in a shadow tree is shown while
  it has focus": **polyfill gap**. The style sheet could be adopted into each shadow root.
- focus.html: "until-focus stays shown until every popover it triggered has closed": **polyfill gap**. The polyfill
  could count the showing popovers of each element.

The five other subtests added for the rename pass with the polyfill: it has the new names only, as the spec does.

## Ambiguities and possible problems in the spec

Listed for the editor; the spec is unchanged.

1. **"It keeps a 1px box."** The rule sets `width` and `height` but not `padding`, `border`, or `margin`. Chromium's
   `<button>` has `box-sizing: border-box`, so a visually hidden button has a 16×6px border box and a 0×0 content box
   (still clipped to nothing).

   The tests check what the CSS sizing rules give for the rule's declarations (exactly 1×1px without padding and
   border), not a 1px content box for every element. Either the sentence should say what box it means, or the rule
   should also zero padding and border (and then HV-74's test changes with it).
2. **Fragment wording.** The normative definition uses the document's *target element*; #other-features says revealed
   "until the URL's fragment changes". `history.pushState()`/`replaceState()` change the URL's fragment without changing
   the target element. The tests follow the normative definition.
3. **Text fragments.** #find-in-page covers find-in-page only. Scroll-to-text-fragment (`#:~:text=`) uses its own
   search, whose "search invisible" rule skips only content that isn't rendered, so it would match visually hidden
   text (not verified in a browser). It doesn't set a target element either, so it doesn't reveal a
   `until-focus` ancestor. The spec doesn't say whether that is intended.
4. **"popover trigger".** The anchor points at HTML's popover trigger.

   Whether `showPopover({source})` and `commandfor` buttons set it is HTML's business; the tests assume both do
   (`source` as HTML specifies for the `source` option, and a `command="show-popover"` button, which HTML's command
   steps pass as the source).

   I couldn't fetch the HTML Standard from this environment to confirm the term's current name.
5. **Focus fixup.** Nothing says outright that setting a visually hidden keyword on the focused element keeps focus; it
   follows from "is being rendered" and HTML's focus fixup rule. Chromium needs a special case (its hidden-attribute
   handler blurs). A sentence in #the-content-attribute would make it explicit.
6. **`until-focus` inside `visual`.** A focused inner element is revealed but its ancestor still clips it,
   so focus is invisible. It falls under the authoring requirement, but the spec could say so.
7. **embed.** By the definition, `<embed hidden="visual">` is "visually hidden", yet the rendering rule skips it and
   `embed[hidden]` gives it a 0×0 inline box. Whether it is still in the accessibility tree is not stated.
8. **Clipboard.** "Both the plain text and the HTML on the clipboard include it" and "The HTML keeps the element and its
   hidden attribute" are only in a non-normative section; copy.https.html tests them. If they are requirements, they belong
   in normative text; if not, that subtest should be marked informative or dropped.
9. **Find-in-page has no API.**

   Find-in-page has no web-exposed or WebDriver API. find-in-page.tentative.html uses `window.find()` as a proxy, but
   `window.find()` isn't standardized, and the spec doesn't say it is covered: an engine could apply #find-in-page to
   its find bar and not to `window.find()`.

   A WebDriver/testdriver extension, or a sentence that the requirement applies to `window.find()` too, would make the
   test authoritative.
10. **Popover triggers in shadow trees.** "a popover trigger that is the element or a descendant of it" uses
    "descendant", which is not shadow-including, while `:focus-within` follows the flat tree.

    So a `until-focus` shadow host is revealed while a button in its shadow tree has focus, but apparently not while a
    popover that button opened is showing and focus has moved into the popover. Not tested; the spec should say which
    it means.
11. **Focus inside an iframe.** When focus is in a document inside an `<iframe>` that is inside a
    `until-focus` element, the iframe is in the parent's focus chain, so the element probably matches
    `:focus-within` and is revealed. The spec doesn't mention it; not tested.
12. **Fragment targets in shadow trees.** Fragment navigation doesn't find elements in shadow trees, so a
    `until-focus` element in a shadow tree can be revealed by focus or a popover but never as the target.
    That follows from HTML and isn't tested.
13. **The earlier names.** #alt-keyword-names says `visually` and `visually-until-focus` "were the names in earlier
    drafts". By the enumerated-attribute rules they are now invalid values, so the Hidden state, and the tests say so
    (HV-75). The spec doesn't say it outright.

    Pages and the Chromium patch written to the earlier draft hide that content from everyone under this draft, the
    same wrong direction as the open issue on the fallback.

    A sentence in #the-content-attribute ("the earlier names are not keywords"), or a decision to keep them as aliases
    for a while, would settle it; with aliases, HV-75's tests change.
14. **Bibliography key.** The rename also changed the reference key to `[[CSS-VISIBILITY-VISUAL-HIDDEN]]`, while the
    CSS value it names is still `visibility: visually-hidden` and the proposal's folder is `visibility-visually-hidden`.
    It looks like an accident of the rename. Editorial; nothing to test.
15. **"A until-focus element".** The rename left "A `until-focus` element" in #other-features and elsewhere (the
    renamed subtest names have it too). Editorial.
16. **The fallback, as an open issue.** #fallback says that without support "nothing visible breaks"; the new open
    issue says the fallback "fails in the wrong direction" and asks whether a new attribute should be the design. If
    that changes, every row here changes with it. Nothing to test until it is settled; HV-73 stays n/a.
17. **`until-focus` beside `until-found`.** The second new open issue asks whether authors will read `until-focus` as
    hidden from everyone.

    For implementers the same pair invites a bug: giving `until-focus` the Hidden Until Found behavior
    (`content-visibility: hidden`, revealing on find).

    The tests would catch it (HV-74 compares every computed property; HV-49 to HV-51 cover find), but the spec could
    say that find-in-page never reveals it.
