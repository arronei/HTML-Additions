# The enabledby attribute: requirements and tests

Every testable requirement in the [Enabledby Attribute
spec](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/), section by section, with the subtests that
check it.

It covers explicit "must" statements and the requirements the spec states as plain declaratives: definitions,
algorithm steps, the IDL, the user agent style sheet, focus, the accessibility mappings, and the notes that follow
from them.

Rows from the non-normative "Interaction with other features" section are marked as derived: they follow from the
normative text and HTML, and the spec states them as intended behavior. Statements in open issues are tested only
where they describe the current text.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (testdriver.js mouse, keyboard, or accessibility queries, run by `tools/run-tests.mjs`)
- **manual** (a person, with a page in [manual/](manual/) or the [native demo](../demo/))

Summary: 72 requirements.

- **60 covered**
- **2 proxy** (the accessibility tree is checked through an accessible name, and "not counting the condition this
  specification adds" only shows as cycles terminating)
- **3 partly** (the exposed disabled state, the controls relation, and autofill have no web-exposed or WebDriver API,
  so they are manual)
- **0 gaps**
- **7 untestable** (authoring requirements, a server requirement, rationale, an optional console message, and
  editorial integration into the HTML Standard)

The intro's "User agents that don't support this specification ignore the attribute" describes browsers without the
feature and isn't a row. The "For later" section isn't part of the specification, so it has no rows; of the alternate
proposals, only the sentences that state what this specification does have one (EB-71, EB-72).

Before this work the tests had 29 subtests, 3 of which passed in a browser without the feature (see [Subtests that
pass in a browser without the feature](#subtests-that-pass-in-a-browser-without-the-feature)). The first pass left 94.

The spec then gained the `dormantchange` event (and moved most of its open issues into "Alternate proposals" and "For
later"), with events.html and its first 6 subtests; the pass after that change checked every row against the new text
and added 22 subtests (see [After the dormantchange event](#after-the-dormantchange-event)).

Now there are 126, and only 1, a deliberate guard, passes without the feature.

IDs stay as they were given: rows EB-59 to EB-72 were added after the spec change, and sit beside the section they
belong to.

Subtest names are quoted exactly. "(guard)" marks the subtest in [baseline-passes.json](baseline-passes.json).

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| EB-1 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-content-attribute) | `enabledby` is a global attribute: it works on any HTML element (fieldset, input, p, div, label, span, button, select, textarea, li, table, img, a, section, details). | forms.html: "form controls in a dormant subtree are disabled, including in the first legend, without the disabled attribute" (fieldset, input, div); rendering.html: "the user agent rule hides a dormant element of any kind, and it has no box" (13 kinds); conditions.html: most subtests (p, div, label, button, input) | automated | covered |
| EB-2 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-content-attribute) | Authoring: "its value must be the id of an element in the same tree". | — | — | untestable: an authoring requirement, for a conformance checker; what a user agent does with every violation is EB-4 to EB-6 |
| EB-3 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-content-attribute) | Authoring: "The controlling element must not be the element itself or one of its descendants." | — | — | untestable: an authoring requirement; the user agent side is EB-15 |
| EB-4 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-content-attribute) | The controlling element is the attr-associated element: the first element in tree order whose ID is the attribute's value, matched exactly (case-sensitive, not trimmed); tree order decides. | trees.html: "the controlling element is the first element in tree order with the ID", "the ID is matched exactly: case-sensitively and without trimming"; idl.html: "enabledByElement returns the first element in tree order with the ID" | automated | covered |
| EB-5 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-content-attribute), [#security-privacy](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#security-privacy) | The ID is looked up in the element's own tree: inside a shadow root, never across a shadow boundary either way, and inside a disconnected tree ("The attribute only looks up an ID in its own tree"; it "can't … reach elements in another document or shadow tree"). | trees.html: "an ID is looked up in the element's own tree: in a shadow root, and never across a shadow boundary", "in a tree that isn't connected, the ID is looked up in that tree, and dormancy applies there too" | automated | covered |
| EB-6 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-content-attribute) | The controlling element "is null if element has no enabledby attribute, or if no element matches" (an empty value matches none). | idl.html: "enabledByElement returns the element whose ID the attribute names"; conditions.html: "other controlling elements are off, and a missing controlling element makes the element dormant" | automated | covered |
| EB-7 | [#the-idl-attributes](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-idl-attributes), [#example-idl](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#example-idl) | The partial interface adds read-write `enabledBy` (DOMString) and `enabledByElement` (Element?) to `HTMLElement`, as Web IDL accessors; feature detection is `'enabledBy' in HTMLElement.prototype`; no other interface gains them. | idl.html: "HTMLElement.prototype has enabledBy and enabledByElement", "enabledBy is a DOMString attribute on HTMLElement, found by the spec's feature detection", "no interface other than HTMLElement gains enabledBy and enabledByElement" (guard) | automated | covered |
| EB-8 | [#the-idl-attributes](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-idl-attributes) | `enabledBy` must reflect the content attribute: "" when missing, the value as given, the setter sets it, values converted to strings (`null` → "null"). | idl.html: "enabledBy reflects the enabledby content attribute", "enabledBy is a DOMString attribute on HTMLElement, found by the spec's feature detection" | automated | covered |
| EB-9 | [#the-idl-attributes](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-idl-attributes), [#example-idl](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#example-idl) | `enabledByElement` must reflect the attribute as an element: the getter returns the controlling element; setting an element sets the attribute to "" and remembers the element; `null` removes the attribute; anything else throws a `TypeError`; setting the content attribute, even to "", forgets the element. | idl.html: "enabledByElement returns the element whose ID the attribute names", "setting enabledByElement sets the content attribute to the empty string, and null removes it", "setting the content attribute to the empty string also forgets the element set through enabledByElement"; conditions.html: "dormancy follows changes to the attribute, IDs, and the tree" (set by element) | automated | covered |
| EB-10 | [#the-idl-attributes](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-idl-attributes), [#security-privacy](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#security-privacy) | Element reflection's scope: an element set through `enabledByElement` counts while it is in one of the element's shadow-including ancestors' trees; one in a shadow tree below, another document, or outside the tree gives null and no controlling element, and counts again once inserted ("follows the same rules as other element reflection"). | trees.html: "enabledByElement can name a controlling element in a shadow-including ancestor's tree", "enabledByElement naming an element outside the shadow-including ancestors' trees gives no controlling element" | automated | covered |
| EB-11 | [#the-idl-attributes](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-idl-attributes) | `[CEReactions]` on both attributes: the setters run custom element reactions before they return. | idl.html: "both setters run custom element reactions before they return" | automated | covered |
| EB-59 | [#the-idl-attributes](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-idl-attributes), [#the-dormantchange-event](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-dormantchange-event) | `partial interface mixin GlobalEventHandlers` adds the `ondormantchange` event handler IDL attribute: on HTML elements, and with the mixin on `Document`, `Window`, SVG and MathML elements; null until set; it holds one callback, which gets the event with the element as `this`, is replaced by the next one set, and is removed by null or a value that isn't an object. | events.html: "ondormantchange is an event handler IDL attribute", "the ondormantchange handler gets the event, and can be replaced and removed", "ondormantchange is on every interface that includes GlobalEventHandlers" | automated | covered |
| EB-12 | [#dormant-elements](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#dormant-elements) | Dormancy "is worked out on demand … so it is always current": `:dormant`, the controls' disabled state, and the hiding are right at once after any change (attribute, `enabledBy`/`enabledByElement`, IDs, insertion, removal, moves, `type`, `checked`/`selected` attributes, disabled state, `reset()`, script setting `checked`/`value`/`selectedIndex`, and the parser). | live-updates.html: all 8 subtests; conditions.html: "an element parsed before its controlling element is dormant until the controlling element is parsed", "dormancy follows changes to the attribute, IDs, and the tree" | automated | covered |
| EB-13 | [#dormant-elements](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#dormant-elements) | "A change is reported afterwards with an event": a change of dormancy isn't reported at the time, but later, with `dormantchange` (the details are EB-60 to EB-68). | events.html: "dormantchange fires at the element when it turns on and off, at the next rendering update" | automated | covered |
| EB-14 | [#dormant-elements](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#dormant-elements) | "is dormant" step 1: an element without the attribute is never dormant, even inside a dormant element. | conditions.html: "a checkbox is on when it is checked" (#s, #p), "dormancy follows changes to the attribute, IDs, and the tree" (attribute removed); rendering.html: ":dormant matches every dormant element, and only those" | automated | covered |
| EB-15 | [#dormant-elements](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#dormant-elements) | "is dormant" steps 2 and 5: a path detects cycles, so elements that name each other directly or through a chain, an element naming itself, and an element whose controlling element is inside it are dormant; the path is cloned per step, so an element reached twice by different routes isn't a cycle (note: "Elements that name each other … are all dormant"). | conditions.html: "elements that depend on themselves are dormant", "checked checkboxes that name each other, or themselves, are all dormant", "an element reached twice by different routes is not a cycle" | automated | covered |
| EB-16 | [#dormant-elements](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#dormant-elements) | "is dormant" steps 3 and 4: no controlling element (missing ID, empty value) makes the element dormant (note: "a typo hides the fields"). | conditions.html: "other controlling elements are off, and a missing controlling element makes the element dormant", "parsed elements are dormant or not from the start"; trees.html: "the ID is matched exactly: case-sensitively and without trimming" | automated | covered |
| EB-17 | [#dormant-elements](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#dormant-elements) | "is dormant" step 6: the element is dormant exactly when its controlling element isn't on. | every subtest that checks both states, for example conditions.html: "a checkbox is on when it is checked" | automated | covered |
| EB-18 | [#dormant-elements](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#dormant-elements) | "is on" step 1: a controlling element with any dormant inclusive ancestor is off: one that is dormant itself, one in a dormant fieldset (nesting gives "and"), an option in a dormant select, and an option outside a select in a dormant div. | conditions.html: "nesting: a controlling element in a dormant subtree is off", "a controlling element that is itself dormant, or in any dormant element, is off", "a controlling element in an element that is on, inside a dormant element, is off" (any ancestor, not only the nearest with the attribute); live-updates.html: "dormancy changes at once when the controlling element, or an earlier element with its ID, is inserted, moved, or removed" | automated | covered |
| EB-19 | [#dormant-elements](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#dormant-elements) | "is on" step 2: an option's control is its nearest select ancestor (also through an optgroup); an option with no select ancestor is its own control. | conditions.html: "a disabled controlling element is off" (#po), "a control in a disabled fieldset is off, except in its first legend, and an option follows its select", "an option outside a select is on by its own selectedness", "an option in an optgroup follows its select's disabled state" | automated | covered |
| EB-20 | [#dormant-elements](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#dormant-elements) | "is on" step 3: a disabled control is off: the `disabled` attribute, a disabled fieldset (not in its first legend, but in a second one), a disabled select for its options; an option's or optgroup's own disabled state doesn't count. | conditions.html: "a disabled controlling element is off", "a control in a disabled fieldset is off, except in its first legend, and an option follows its select", "for an option in a select, only the select's disabled state counts: a selected disabled option is on"; live-updates.html: "dormancy changes at once when the controlling element's disabled state changes" | automated | covered (see ambiguity 1) |
| EB-21 | [#dormant-elements](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#dormant-elements) | "is on" step 3: "not counting the condition that this specification adds". | conditions.html: the cycle subtests (EB-15), which need it to terminate | automated | proxy: dormancy-as-disabled of the controlling element is already covered by step 1, so the exclusion has no other observable effect |
| EB-22 | [#dormant-elements](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#dormant-elements) | "is on" step 4: a checkbox or radio button is on by its checkedness: not its value, its `checked` attribute, or indeterminate; the `type` keyword in any case. | conditions.html: "a checkbox is on when it is checked", "a checkbox is on by its checkedness: not its value, its checked attribute, or its indeterminate state", "a radio button is on when it is checked" | automated | covered |
| EB-23 | [#dormant-elements](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#dormant-elements) | "is on" step 5: an option is on by its selectedness: selected by default, by script, in a select multiple, not by the `selected` attribute. | conditions.html: "an option is on when it is selected, and a select when its value is not empty", "an option is on by its selectedness, also when selected by default or in a select multiple", "an option outside a select is on by its own selectedness" | automated | covered |
| EB-24 | [#dormant-elements](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#dormant-elements) | "is on" step 6: an input, select, or textarea is on when its `value` IDL attribute isn't "": the sanitized value (email " ", number "abc" are ""), whitespace counts, the default value counts, read-only counts, a select's value is its first selected option's, wherever that option is, and an option without a value attribute has its text as its value. | conditions.html: "other inputs, and textareas, are on when their value is not empty", "a value is read through the value IDL attribute: after sanitization, and whitespace counts", "a select is on when its value, the first selected option's value, is not empty", "a select is on by its value wherever the selected option is, and an option's value defaults to its text" | automated | covered |
| EB-25 | [#dormant-elements](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#dormant-elements), [#other-features](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#other-features), [#open-issues](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#open-issues) | Derived (Typing): "A condition on a text control's value is worked out as the user types, so a dependent element appears at the first character and goes when the control is emptied."<br><br>A number control with input it can't parse has an empty value, "so it reads as off" (the open issue states the current behavior). | user-input.html: "typing in the controlling field turns the dependent element on at the first character, and off when it is emptied", "a number field with input it can't parse is off until it holds a number" | testdriver | covered |
| EB-26 | [#dormant-elements](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#dormant-elements) | "is on" step 7: every other element is off, whatever value it has (div, an open details, button, output, form-associated custom element, data, progress, meter, li, SVG).<br><br>"For later" says the same of today's text: "Only form controls and option elements can be on." | conditions.html: "other controlling elements are off, and a missing controlling element makes the element dormant", "elements other than inputs, selects, textareas, and options are off, even with a value" | automated | covered |
| EB-27 | [#dormant-elements](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#dormant-elements) | Note: range and color inputs are always on; button inputs are on when their value isn't empty; `<button>` elements are always off. | conditions.html: "range and color inputs are always on, button inputs are on by their value, and button elements are always off" | automated | covered |
| EB-28 | [#dormant-elements](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#dormant-elements), [#open-issues](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#open-issues) | "in a dormant subtree": any DOM inclusive ancestor is dormant.<br><br>It follows the DOM tree, not the flat tree: a control in a dormant host's shadow tree, or slotted into a dormant element in a shadow tree, isn't disabled (though not rendered), so a checked checkbox there is on. | forms.html: "form controls in a dormant subtree are disabled, including in the first legend, without the disabled attribute"; trees.html: "disabling follows the DOM tree, not the flat tree: shadow-tree and slotted controls of a dormant element stay enabled, but aren't rendered", "a controlling element in a dormant host's shadow tree stays on" | automated | covered (see ambiguity 7) |
| EB-29 | [#patch-disabled](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#patch-disabled) | A button, input, select, textarea, or form-associated custom element in a dormant subtree is disabled, including in a fieldset's first legend and through nested fieldsets; `formDisabledCallback` is called. | forms.html: "form controls in a dormant subtree are disabled, including in the first legend, without the disabled attribute", "only form controls and fieldsets in a dormant subtree are disabled: not other elements, or the dormant element itself if it is neither", "a form-associated custom element in a dormant subtree is disabled", "formDisabledCallback is called when a form-associated custom element enters and leaves a dormant subtree"; live-updates.html: every subtest | automated | covered |
| EB-30 | [#patch-disabled](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#patch-disabled) | A fieldset in a dormant subtree is a disabled fieldset. | forms.html: "form controls in a dormant subtree are disabled, including in the first legend, without the disabled attribute" (#address), "only form controls and fieldsets in a dormant subtree are disabled: …" (#inner) | automated | covered |
| EB-31 | [#patch-disabled](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#patch-disabled) | Derived: only those are disabled: a dormant `p`, `label`, or `div`, and a link in a dormant subtree, don't match `:disabled` (#alt-pseudo-class: ":disabled doesn't apply to a <p>"). | forms.html: "only form controls and fieldsets in a dormant subtree are disabled: not other elements, or the dormant element itself if it is neither" | automated | covered (options not tested, see ambiguity 2) |
| EB-32 | [#patch-disabled](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#patch-disabled), [#security-privacy](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#security-privacy) | Dormant controls "are left out when constructing the entry list" ("Dormant fields aren't submitted"). | forms.html: "dormant form controls are not submitted", "a form-associated custom element in a dormant subtree is disabled"; native demo | automated | covered |
| EB-33 | [#patch-disabled](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#patch-disabled), [#other-features](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#other-features) | Dormant controls "are barred from constraint validation": `willValidate` false, neither `:valid` nor `:invalid`, the form valid, `requestSubmit()` submits, no `invalid` event. | forms.html: "dormant form controls are barred from constraint validation, and keep their values", "a dormant required field doesn't block submission or match :invalid, and its form is valid", "a form-associated custom element in a dormant subtree is disabled" | automated | covered |
| EB-34 | [#patch-disabled](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#patch-disabled) | Dormant controls "can't be focused or changed by the user", even when an author rule shows them: no focus, `click()` and real clicks do nothing (a real click doesn't focus the field), key presses after the click do nothing, a dormant submit button doesn't submit. | forms.html: "a dormant control can't be focused, changed, or activated, even when an author rule shows it"; user-input.html: "the user can't change a dormant control, even when an author rule shows it" | automated, testdriver | covered |
| EB-35 | [#patch-disabled](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#patch-disabled) | Dormant controls "match :disabled" (and not `:enabled`). | forms.html: "form controls in a dormant subtree are disabled, …" and every use of `assert_disabled()` | automated | covered |
| EB-36 | [#patch-disabled](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#patch-disabled) | "The disabled content attribute isn't added, so the disabled IDL attribute still returns false." | forms.html: "form controls in a dormant subtree are disabled, including in the first legend, without the disabled attribute", "dormancy doesn't add the disabled content attribute" | automated | covered |
| EB-37 | [#patch-disabled](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#patch-disabled), [#example-intro](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#example-intro) | "Values are kept. When the element stops being dormant, its controls come back with whatever the user entered." | forms.html: "dormant form controls are barred from constraint validation, and keep their values"; user-input.html: "what the user typed is kept while the section is dormant, and comes back" | automated, testdriver | covered |
| EB-38 | [#the-dormant-pseudo-class](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-dormant-pseudo-class) | `:dormant` "must match any element that is dormant", and is a valid selector (in `CSS.supports()`, `matches()`, `querySelectorAll()`, `closest()`, and style sheets). | forms.html: ":dormant is a valid selector"; rendering.html: ":dormant matches every dormant element, and only those", ":dormant works in style sheets, as in the spec's examples" | automated | covered |
| EB-39 | [#the-dormant-pseudo-class](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-dormant-pseudo-class) | "It matches only the element that has the enabledby attribute, not its descendants." | conditions.html: "a checkbox is on when it is checked"; rendering.html: ":dormant matches every dormant element, and only those"; native demo: ":dormant matches the element with the attribute, not its descendants" | automated | covered |
| EB-40 | [#the-dormant-pseudo-class](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-dormant-pseudo-class) | The user agent rule `:dormant { display: none; }` hides a dormant element of any kind: no box.<br><br>That includes an open popover or dialog, whatever the user agent's own rules for those; it stays open, and no toggle or close event fires (#other-features).<br><br>That a hidden modal dialog keeps the page inert and closes with Escape is HTML's own behavior, and isn't tested. | forms.html: "the user agent style sheet hides dormant elements"; rendering.html: "the user agent rule hides a dormant element of any kind, and it has no box", "an open … that becomes dormant is hidden, and stays open" (4) | automated | covered |
| EB-41 | [#the-dormant-pseudo-class](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-dormant-pseudo-class) | The rule is in the user agent style sheet (its origin): `display: revert` rolls back to it. | rendering.html: "the rule is in the user agent style sheet: display: revert gives display: none"; native demo: "The hiding rule is in the user agent style sheet: display: revert gives display: none" | automated | covered |
| EB-42 | [#the-dormant-pseudo-class](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-dormant-pseudo-class), [#example-show-disabled](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#example-show-disabled) | Any author rule that sets `display` wins, whatever its specificity (type selector, `:where()`, style attribute), and `:dormant`/`:not(:dormant)` author rules work, as in #example-show-disabled and the note's `.address:not(:dormant)`; the fields stay disabled. | forms.html: "an author display rule shows a dormant element, which stays disabled"; rendering.html: "any author rule that sets display wins over the user agent rule", ":dormant works in style sheets, as in the spec's examples" | automated | covered |
| EB-60 | [#the-dormantchange-event](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-dormantchange-event) | Reported dormancy "is initially null", and the step fires nothing when the old value is null: no event for the state an element starts in, "whether it is parsed, inserted, or given the attribute by script. The first rendering update only records it", so a change made before that update isn't reported either. | events.html: "dormantchange fires at the element when it turns on and off, at the next rendering update", "adding the attribute fires nothing; changing what it names does", "no event fires for the state a parsed element starts in", "a change before the first rendering update is not reported: that update only records the state", "an element given the attribute by script gets no event for a change before the first rendering update" | automated | covered |
| EB-61 | [#the-dormantchange-event](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-dormantchange-event) | Reported dormancy "is set to null when the element's enabledby attribute is removed": at once, so removing the attribute and adding it again (also through `enabledByElement = null`) starts over, in one task or across frames; an element that stops being dormant because its attribute is removed gets no event; nothing else sets it to null, so changing the attribute's value, or moving the element, keeps it. | events.html: "adding the attribute fires nothing; changing what it names does", "removing the attribute and adding it again before the next frame fires nothing", "removing the attribute from a dormant element fires nothing", "a moved element keeps its reported state, and every kind of change is reported" | automated | covered (see ambiguity 13 for an element that stays out of the document across a frame) |
| EB-62 | [#the-dormantchange-event](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-dormantchange-event), [#focus](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#focus), [#other-features](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#other-features) | The step runs in "update the rendering", "before the step added by" #focus: not at once, not in a microtask, after that update's animation frame callbacks (a change made in one is reported by the same update), and before focus moves to the controlling element. | events.html: "dormantchange fires at the element when it turns on and off, at the next rendering update", "dormantchange fires in the rendering update: not at once, not in a microtask, and after animation frame callbacks", "a change made in an animation frame callback is reported in the same rendering update", "dormantchange fires before focus moves to the controlling element" | automated | covered (see ambiguity 14) |
| EB-63 | [#the-dormantchange-event](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-dormantchange-event) | "For each doc of docs": the step runs for every document in the rendering update, so an element in a frame gets its event, a `ToggleEvent` of the frame's realm. | events.html: "dormantchange fires in a same-origin frame too" (a `srcdoc` iframe) | automated | covered |
| EB-64 | [#the-dormantchange-event](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-dormantchange-event) | The step visits "each element in doc that has an enabledby attribute, in tree order", and reports whether that element "is dormant": an element without the attribute gets no event, nor does one in a section that turned off whose own state didn't change (it is in a dormant subtree, not dormant); one whose own state changed does, after its ancestor; tree order holds whatever the order of insertion or of the changes; any cause of a change is reported (the controlling element is checked, removed, replaced, disabled, or enabled; the attribute names another element). | events.html: "only elements with enabledby get the event, in tree order", "in a section that turns off, only elements whose own state changed get the event; a capturing ancestor sees each one", "events fire in tree order, whatever the order of insertion or of the changes", "a moved element keeps its reported state, and every kind of change is reported", "adding the attribute fires nothing; changing what it names does" | automated | covered (see ambiguities 11 and 12) |
| EB-65 | [#the-dormantchange-event](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-dormantchange-event) | Steps 1.1 to 1.4: each element's state is worked out when the step reaches it, stored, and compared with the state last reported; "If old is null or is state, then continue".<br><br>So "Changes are gathered up": a change undone before the frame fires nothing, three changes fire one event; a change a listener makes to a later element is reported by the same update, and to an earlier one by the next. | events.html: "changes before the next frame are gathered up", "a change made by a dormantchange listener is reported: in the same update for a later element, in the next for an earlier one" | automated | covered |
| EB-66 | [#the-dormantchange-event](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-dormantchange-event) | Step 1.5: "Fire an event named dormantchange at element, using ToggleEvent", with `oldState` the state last reported and `newState` the current one ("dormant" or "enabled"); the target is the element; fired by the user agent, so trusted, and not composed; in the listener the element's dormancy and its controls' disabled state already match `newState`. | events.html: "dormantchange is a ToggleEvent that does not bubble and is not cancelable", "dormantchange fires at the element when it turns on and off, at the next rendering update", "dormantchange is fired at the element itself, whose state already matches newState", "dormantchange is fired by the user agent, so it is trusted" | automated | covered |
| EB-67 | [#the-dormantchange-event](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-dormantchange-event) | "The event does not bubble and is not cancelable." Note: "A listener that needs every case can use capture on a common ancestor." | events.html: "dormantchange is a ToggleEvent that does not bubble and is not cancelable", "only elements with enabledby get the event, in tree order" (a listener on the body gets none), "in a section that turns off, only elements whose own state changed get the event; a capturing ancestor sees each one" | automated | covered |
| EB-68 | [#the-dormantchange-event](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#the-dormantchange-event) | "the ondormantchange event handler content attribute on all HTML elements": in markup or set with `setAttribute()`, it gives the IDL attribute a function, runs with the element as `this` and the event as `event`, and goes when the attribute is removed. | events.html: "the ondormantchange content attribute is an event handler content attribute" | automated | covered |
| EB-43 | [#focus](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#focus) | The step: for the focused area's DOM anchor, walk its shadow-including inclusive ancestors that are dormant, nearest first, and focus the first controlling element that is non-null and a focusable area; skip disabled, missing, and non-focusable ones (an option, not its select); the focused element itself counts, and so does any focused element, not only a form control; two ancestors that become dormant together go to the nearest; across a shadow boundary, and inside one shadow tree. | focus.html: "focus moves to the controlling element when the focused control becomes dormant", "with nesting, focus skips a controlling element that is itself disabled", "focus moves to the nearest controlling element that can take it", "focus moves to the controlling element when the focused element itself becomes dormant", "focus skips a dormant ancestor that has no controlling element", "when the controlling element is an option, focus doesn't move to its select", "focus leaves a shadow tree whose host becomes dormant for the host's controlling element", "when nested sections become dormant together, focus goes to the nearest one's controlling element", "when a form reset makes nested sections dormant together, focus goes to the nearest one's controlling element", "focus moves out of a dormant subtree from any focused element, not only form controls", "focus skips a controlling element that isn't a focusable area: display: none or inert", "focus moves to the controlling element when both it and the dormant section are in a shadow tree" | automated | covered |
| EB-44 | [#focus](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#focus) | It runs in "update the rendering", before the focus fixup rule: not at once, not in a microtask, not before animation frame callbacks; the focusing steps fire `focus` at the controlling element. | focus.html: "focus moves in the rendering update, not at once, and fires a focus event" | automated | covered |
| EB-45 | [#focus](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#focus) | "For each doc of docs": every document that is rendered, not only the top-level one. | focus.html: "focus moves out of a dormant subtree in a same-origin frame too" (a `srcdoc` iframe) | automated | covered |
| EB-46 | [#focus](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#focus) | "If none of the controlling elements can take focus, the focus fixup rule applies"; a controlling element that isn't a focusable area (`display: none`, `inert`) is skipped; focus stays when nothing focused becomes dormant. | focus.html: "when the controlling element cannot take focus, the focus fixup rule applies", "focus skips a controlling element that isn't a focusable area: display: none or inert", "when the controlling element is an option, focus doesn't move to its select", "focus stays when the focused control is not in a dormant subtree" | automated | covered |
| EB-47 | [#focus](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#focus) | Note: when the user turns off the controlling element they are on, focus stays there; a form reset or script change moves it. | focus.html: "focus stays on the controlling element when it turns its section off", "focus moves when a form reset makes the focused control dormant" | automated | covered |
| EB-48 | [#other-features](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#other-features) | Derived: `hidden` and `disabled`/fieldset `disabled` are independent: they still apply when the condition is met, including a `disabled` attribute set while dormant. | forms.html: "the disabled and hidden attributes still apply when the condition is met", "a disabled attribute set while dormant stays after the condition is met" | automated | covered |
| EB-49 | [#other-features](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#other-features) | Derived: form reset resets the controlling element, "and dormancy follows". | conditions.html: "resetting the form resets dormancy with the controlling element"; live-updates.html: "resetting the form updates dormancy by the time reset() returns"; focus.html: "focus moves when a form reset makes the focused control dormant", "when a form reset makes nested sections dormant together, focus goes to the nearest one's controlling element" | automated | covered |
| EB-50 | [#other-features](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#other-features) | Derived: "Disabled fields aren't autofilled, so dormant fields stay empty until they are shown." | manual/autofill-manual.html; native demo: "Autofill leaves the dormant shipping address empty" | manual | partly: no web-exposed or WebDriver API starts autofill |
| EB-69 | [#other-features](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#other-features), [#open-issues](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#open-issues) | Derived (Events): "Pages that need to react in the same task can listen for input and change on the controlling element": their listeners already see the new dormancy and disabled state, and `dormantchange` follows "at the next frame, after input and change on the controlling element". | user-input.html: "input and change at the controlling element see the new state, and dormantchange follows them" | testdriver | covered |
| EB-70 | [#other-features](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#other-features), [#alt-values](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#alt-values) | Derived (Typed values): "Becoming dormant changes no values. A section that is turned off and on again shows what the user had typed. The values are not submitted while it is dormant": text, checkedness, and selection all stay, and nothing goes back to its default. | forms.html: "a section turned off and on again keeps every value, and submits them only while it is on", "dormant form controls are barred from constraint validation, and keep their values"; user-input.html: "what the user typed is kept while the section is dormant, and comes back" | automated, testdriver | covered |
| EB-51 | [#a11y](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#a11y) | "A dormant element isn't rendered, so it isn't in the accessibility tree." | accessibility.html: "a dormant element's content is left out of the accessibility tree"; manual/assistive-technology-manual.html step 1 | testdriver, manual | proxy: testdriver reads only role and name, so the subtest checks that a dormant span's text leaves a button's name; the tree itself is manual |
| EB-52 | [#a11y](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#a11y) | "If authors show it with CSS, its form controls are exposed as disabled." | manual/assistive-technology-manual.html step 2; native demo | manual | partly: no API reads the exposed disabled state (the automated proxy is `:disabled`, EB-35) |
| EB-53 | [#a11y](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#a11y) | User agents "should expose the relationship from each controlling element to the elements that depend on it, as aria-controls does". | manual/assistive-technology-manual.html step 3; native demo | manual | partly: no API reads relations |
| EB-54 | [#a11y](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#a11y) | Authoring: "Authors should put the dependent element right after its controlling element." | — | — | untestable: an authoring recommendation |
| EB-55 | [#security-privacy](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#security-privacy) | "This specification exposes no new information"; the attribute "can't run script, fetch resources". | — | — | untestable: statements of rationale; the reachable parts are EB-5 and EB-10 |
| EB-56 | [#security-privacy](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#security-privacy) | "Servers must not assume that dependent fields are absent." | — | — | untestable: a requirement on servers |
| EB-57 | [#changes-to-html](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#changes-to-html) | The edits to the HTML Standard, including `ondormantchange` in `GlobalEventHandlers` and the event handler content attributes, the index of events, and the index of element attributes. | — | — | untestable: editorial; their effects are the rows above |
| EB-58 | [#example-intro](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#example-intro), [#example-select-option](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#example-select-option), [#example-radio](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#example-radio), [#example-value](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#example-value), [#example-nested](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#example-nested), [#example-text](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#example-text) | The examples behave as described: the intro form, a select option, a radio button, a value, nesting, and a paragraph. | user-input.html: "checking and unchecking the controlling checkbox shows and hides the section", "typing in the controlling field …"; conditions.html: the checkbox, radio, option, value, and nesting subtests; native demo: the four example sections and their checks by eye | automated, testdriver, manual | covered |
| EB-71 | [#alt-missing-id](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#alt-missing-id) | "User agents may report an unmatched ID in the developer console while still treating the element as dormant." | — | — | untestable: optional, and script can't read the console; that the element is dormant is EB-16 |
| EB-72 | [#alt-legend](https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/#alt-legend) | A fieldset whose controlling checkbox is in its own legend "can never turn on: its controlling element is inside it, so it is hidden and disabled with the rest"; the first legend is no exception, as it is for the `disabled` attribute. "Authors put the checkbox before the fieldset instead." | conditions.html: "a fieldset whose controlling checkbox is in its own legend never turns on"; forms.html: "form controls in a dormant subtree are disabled, including in the first legend, without the disabled attribute" | automated | covered |

## Subtests that pass in a browser without the feature

Before this work, 3 of the 29 subtests passed in stock Chromium, because each checked only that something stayed as it
was: focus.html "focus stays when the focused control is not in a dormant subtree", and forms.html "the disabled and
hidden attributes still apply when the condition is met" and "a disabled attribute set while dormant stays after the
condition is met".

Each now first shows the feature working (the elements are dormant, then not), so it fails without it.

Now 1 of 126 passes in stock Chromium, listed in [baseline-passes.json](baseline-passes.json) with a reason: idl.html
"no interface other than HTMLElement gains enabledBy and enabledByElement". `node tools/run-tests.mjs --baseline
enabledby-attribute` exits 0.

## Changes to existing subtests (needs owner approval)

These subtests existed before this work. None was renamed, no assertion was removed or weakened, and new cases went
into new subtests. Every assertion message was rewritten to say what the spec expects and which section says so.

The shared [resources/helpers.js](resources/helpers.js) replaced each file's copy of `fixture()`: existing subtests
use its `inserted()`, which does the same (inserts the markup in a `<div>` and waits a task), and the new timing
subtests use its `fixture()`, which doesn't wait.

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| forms.html: "the disabled and hidden attributes still apply when the condition is met" | Checked the box, then that the `disabled` and `hidden` attributes still applied. | First asserts that the three elements are dormant, and, after the click, that they aren't; then the same checks. | Vacuous on stock: without the feature the attributes apply anyway. #other-features. |
| forms.html: "a disabled attribute set while dormant stays after the condition is met" | Set `disabled`, checked the box, checked `:disabled`. | First asserts that the input is dormant and `:disabled` before `disabled` is set, and not dormant after the click. | Vacuous on stock. #other-features. |
| focus.html: "focus stays when the focused control is not in a dormant subtree" | Focused a field, checked "wrap", checked focus stayed. | Asserts first that the fieldset was dormant before "gift" was checked, and that the message label goes from dormant to not dormant when "wrap" is checked. | Vacuous on stock: focus never moves there. #focus. |
| forms.html (file) | `fieldset.shown { display: block }`. | The rule also covers `input.shown` and `button.shown`, for a new subtest. | No existing subtest uses those classes. |
| conditions.html (file) | — | Two elements (`#early`, `#late`) and a short script are parsed before the main script, for a new subtest; "dormancy follows changes to the attribute, IDs, and the tree" and "resetting the form resets dormancy with the controlling element" moved to the end of the file. | Order only; the parsed elements of "parsed elements are dormant or not from the start" are unchanged. |
| conditions.html, idl.html, and the other subtests of forms.html and focus.html | — | Messages only. | — |
| user-input.html: "typing in the controlling field turns the dependent element on at the first character, and off when it is emptied" (added in the first pass) | Two messages cited the open issue "Conditions on a value while typing". | The messages cite #other-features, Typing, and quote it. No assertion changed. | The spec settled that issue: the open issue is gone, and "Typing" in #other-features now states the behavior. |
| events.html: "dormantchange is a ToggleEvent that does not bubble and is not cancelable", "ondormantchange is an event handler IDL attribute" (added with the spec change) | Seven assertions had no message, or one that named no section. | Each message says what the spec expects and cites #the-dormantchange-event or #the-idl-attributes. No assertion changed. | The template: a failure should read as a to-do. |
| events.html (file) | — | Two checkboxes and two paragraphs (`#parsed-c`, `#parsed-p`, `#parsed-c2`, `#parsed-handler`) and a short script are parsed before the main script, for two new subtests. | No other subtest uses those elements, and each subtest listens only on its own elements. |

The spec change itself (the `dormantchange` event) came with events.html and six subtests. It renamed and changed no
subtest that existed before it: the other test files were untouched.

After an independent review, three subtests that this work added (so not in the table) were changed: user-input.html
"the user can't change a dormant control, even when an author rule shows it" now clicks the dormant field and presses
keys with `test_driver.Actions` instead of `send_keys()`, which WebDriver rejects for an element that isn't
interactable; forms.html "a form-associated custom element in a dormant subtree is disabled" lost its two
`formDisabledCallback` assertions to the new subtest "formDisabledCallback is called when a form-associated custom
element enters and leaves a dormant subtree"; and conditions.html "elements other than inputs, selects, textareas, and
options are off, even with a value" checks each element's actual value, and the SVG element's text, instead of a
precondition that `undefined` passed.

## After the dormantchange event

The spec changed after the first pass:

- it gained the `dormantchange` event, `ondormantchange`, and "reported dormancy"
- "There is no event" went
- "Typed values" and "Typing" joined #other-features
- six open issues were settled and moved to "Alternate proposals" and "For later" (a missing ID, a checkbox in the
  legend, author `display` rules, other controlling elements, negation, clearing values), with the typing issue cut
  down to number controls. events.html came with that change, with six subtests.

This pass checked every row and subtest against the new text.

What was out of step, and is fixed:

- EB-13 held the whole event in one row, and said the `ondormantchange` content attribute wasn't tested. It is now
  EB-13 and EB-59 to EB-68, one requirement each, and the content attribute is tested.
- EB-25 and one subtest's messages cited an open issue that no longer exists (see the table above).
- The counts here, in the tests README, and in the polyfill README still said 94 subtests and 72 passing.
- The six event subtests met the template's rules (each fails without the feature, and each "nothing fires" assertion
  follows a check that the feature is active), except for the messages in the table above.

  They left these untested: the content attribute, the other `GlobalEventHandlers` interfaces, a parsed element, a
  change before the first rendering update, removing and adding the attribute in one task, removing it from a dormant
  element, where in the rendering update the step runs (after animation frame callbacks, before the focus step),
  frames, an element in a dormant section whose own state didn't change, tree order against insertion order, moved
  elements, changes made by a listener, and that the event is trusted.
- No subtest written before the change asserts anything the new text contradicts: the normative changes only add the
  event.

Added: 18 subtests in events.html (everything from "no event fires for the state a parsed element starts in" on), 2
in user-input.html ("input and change at the controlling element see the new state, and dormantchange follows them",
"a number field with input it can't parse is off until it holds a number"), 1 in forms.html ("a section turned off
and on again keeps every value, and submits them only while it is on"), and 1 in conditions.html ("a fieldset whose
controlling checkbox is in its own legend never turns on").

Seven of the new event subtests fail with the polyfill (see below), so the polyfill can't show that they pass in a
correct implementation.

Each was run against a copy of the polyfill, in a temporary folder, that reports from a `ResizeObserver` callback
(after animation frame callbacks, before focus moves), forgets the reported state as soon as the attribute is removed,
compiles the content attribute, and puts `ondormantchange` on the other interfaces: it passes all of them except the
frame subtest (which passes when the frame loads the polyfill too) and the trusted one.

That copy also showed that the first draft of the timing subtest was wrong: it made its change inside an animation
frame callback, where the same rendering update reports it.

The [native demo](../demo/) gained a section for the event (8 automated checks and a check by eye of a live log), and
a check that a checkbox in a fieldset's own legend can't turn it on.

One thing in it was wrong before the spec change and is fixed: the page's own `label { display: block }` rule showed
the dormant "State" and "Message" labels, since any author rule that sets `display` wins over the user agent rule
(#the-dormant-pseudo-class), so the check by eye that says "State" is not shown at first could never pass.

The rule is now written as the spec's note advises, with `:not(:dormant)`. The polyfill demo had the same rule, and
showed "State" from the start; it now uses `label:not([data-dormant])`.

## Polyfill results

Before this work the runner passed 28 of 29 subtests with the polyfill, and
[expected-failures.json](../polyfill/expected-failures.json) listed one.

It was regenerated with `--update-expectations` after every failure was triaged, in the first pass (72 of 94, 22
expected failures) and again after the `dormantchange` event: now 97 of 126 pass, and of the 29 expected failures, 28
are subtests added in this work.

Each is in the polyfill README's [differences](../polyfill/README.md#where-the-polyfill-differs-from-the-spec), which
says which kind each is:

Limits of script (5):

- events.html "dormantchange is fired by the user agent, so it is trusted": an event that script dispatches is never
  trusted (difference 12).
- forms.html ":dormant is a valid selector" (existing) and rendering.html ":dormant works in style sheets, as in the
  spec's examples": script can't add a pseudo-class (difference 1).
- forms.html "dormancy doesn't add the disabled content attribute": script can only disable a control with the
  attribute (difference 2).
- rendering.html "the rule is in the user agent style sheet: display: revert gives display: none": script can't add to
  the user agent origin (difference 3).

Polyfill gaps (22):

- events.html "dormantchange fires in the rendering update: not at once, not in a microtask, and after animation frame
  callbacks": the polyfill reports from an animation frame callback of its own, which runs before later callbacks; a
  `ResizeObserver` callback runs at the right point (difference 10).
- events.html "dormantchange fires before focus moves to the controlling element": the polyfill moves focus as soon
  as dormancy changes, so before the event (difference 5).
- events.html "dormantchange fires in a same-origin frame too": the polyfill runs only in the document that loads it
  (difference 9).
- events.html "ondormantchange is on every interface that includes GlobalEventHandlers": the polyfill adds the
  property to `HTMLElement.prototype` only, not to `Document`, `Window`, `SVGElement`, or `MathMLElement`
  (difference 10).
- events.html "the ondormantchange content attribute is an event handler content attribute": the attribute isn't
  compiled, which script could do (difference 10).
- live-updates.html, six subtests "dormancy changes at once when …" (the attribute; an ID; insertion, moves, and
  removal; `type`; the `checked` or `selected` attribute; the disabled state): the polyfill hears of attribute and
  tree changes from a `MutationObserver`, a microtask late, but its patched `matches()`, `closest()`,
  `querySelector()`, `querySelectorAll()`, and `getComputedStyle()` could take the observer's pending records and
  update first.

  A copy of the polyfill that does that passes all six (difference 4).
- live-updates.html "resetting the form updates dormancy by the time reset() returns": `reset()` could be wrapped
  (difference 4).
- focus.html "focus moves in the rendering update, not at once, and fires a focus event": a `ResizeObserver` callback
  runs at the right point (difference 5).
- trees.html "an ID is looked up in the element's own tree: in a shadow root, and never across a shadow boundary",
  "enabledByElement can name a controlling element in a shadow-including ancestor's tree", "disabling follows the DOM
  tree, not the flat tree: …", and "a controlling element in a dormant host's shadow tree stays on", focus.html "focus
  moves to the controlling element when both it and the dormant section are in a shadow tree", forms.html "a
  form-associated custom element in a dormant subtree is disabled" and "formDisabledCallback is called when a
  form-associated custom element enters and leaves a dormant subtree": open shadow roots could be watched (closed ones
  would remain a limit), and form-associated custom elements could get the `disabled` attribute like other controls
  (difference 7).
- trees.html "in a tree that isn't connected, the ID is looked up in that tree, and dormancy applies there too": the
  patched `matches()` could work dormancy out on demand for the element it is called on, in any tree (difference 8).
- focus.html "focus moves out of a dormant subtree in a same-origin frame too": the polyfill runs only in the document
  that loads it, so a frame's document has no `:dormant` and no focus step unless the frame loads it too (difference 9).

Polyfill bugs (2):

- events.html "removing the attribute and adding it again before the next frame fires nothing": the polyfill forgets
  the reported state only if the attribute is still missing when its `MutationObserver` runs, so an attribute removed
  and added again in one task keeps the old state, and the change is reported (difference 11).
- idl.html "setting the content attribute to the empty string also forgets the element set through enabledByElement":
  the polyfill keeps the element, against element reflection; its source marks this `TODO` (difference 6).

## Mutation check

Plausible wrong implementations, each a small change to a copy of the polyfill, were swapped in and the tests run with
`--polyfill` (the original was restored and checked with `cmp` after each). Every mutant below is now caught, each only
by subtests added in this work.

The first eight were caught when this work was first written:

| Mutant | Caught by |
| --- | --- |
| "is on" step 1 checks the controlling element's ancestors, not inclusive ancestors | conditions.html: "a controlling element that is itself dormant, or in any dormant element, is off", "checked checkboxes that name each other, or themselves, are all dormant", "an element reached twice by different routes is not a cycle" |
| A cycle counts as not dormant (step 2 returns false) | conditions.html: "elements that depend on themselves are dormant" (existing), "checked checkboxes that name each other, or themselves, are all dormant" |
| The path is shared, not cloned (step 5) | conditions.html: "an element reached twice by different routes is not a cycle" |
| Values are trimmed | conditions.html: "a value is read through the value IDL attribute: after sanitization, and whitespace counts", "a select is on when its value, the first selected option's value, is not empty" |
| A disabled option is off, though its select isn't | conditions.html: "for an option in a select, only the select's disabled state counts: a selected disabled option is on" |
| Focus stops at the first dormant ancestor that has no controlling element | focus.html: "focus skips a dormant ancestor that has no controlling element" |
| Focus goes to an option controller's select | focus.html: "when the controlling element is an option, focus doesn't move to its select" |
| The hiding rule has normal specificity (`[data-dormant]`) | rendering.html: "any author rule that sets display wins over the user agent rule" |

An independent review then tried nine more. Five of them (marked *) passed every subtest at first, so the earlier claim
that every plausible mutant was caught didn't hold; the subtests named for them were added so that each is caught:

| Mutant | Caught by |
| --- | --- |
| Focus moves only when the focused element is a form control | focus.html: "focus moves out of a dormant subtree from any focused element, not only form controls", "focus leaves a shadow tree whose host becomes dormant for the host's controlling element" |
| * The same, looking through shadow roots for the focused control | focus.html: "focus moves out of a dormant subtree from any focused element, not only form controls" |
| * Focus goes to the outermost dormant ancestor's controlling element first | focus.html: "when nested sections become dormant together, focus goes to the nearest one's controlling element", "when a form reset makes nested sections dormant together, focus goes to the nearest one's controlling element" |
| * A select is on unless its first option is a placeholder with an empty value and is selected (the `required` placeholder rule) | conditions.html: "a select is on by its value wherever the selected option is, and an option's value defaults to its text" |
| * An option's control is its parent select only, not its nearest select ancestor | conditions.html: "an option in an optgroup follows its select's disabled state" |
| * "is on" step 1 asks only the nearest ancestor with the attribute | conditions.html: "a controlling element in an element that is on, inside a dormant element, is off" |
| An option outside a select is off | conditions.html: "an option outside a select is on by its own selectedness", "a controlling element that is itself dormant, or in any dormant element, is off" |
| The first-legend exemption applies to any legend child of the fieldset | conditions.html: "a disabled controlling element is off", "a control in a disabled fieldset is off, except in its first legend, and an option follows its select" |
| Radio buttons are on by their value, like other inputs | conditions.html: "a radio button is on when it is checked" |

After the spec gained the `dormantchange` event, eighteen more were tried, for the event and for the designs the spec
now names as alternates. Fifteen are changes to a copy of the polyfill. Three (marked †) are changes to the copy
described under [After the dormantchange event](#after-the-dormantchange-event), because the polyfill itself fails
the subtests that would catch them. Every one is caught:

| Mutant | Caught by |
| --- | --- |
| The state an element starts in is recorded when the element is first seen, not by the first rendering update | events.html: "a change before the first rendering update is not reported: that update only records the state", "an element given the attribute by script gets no event for a change before the first rendering update" |
| Reported dormancy starts as "enabled", not null | events.html: "dormantchange fires at the element when it turns on and off, at the next rendering update", "adding the attribute fires nothing; changing what it names does", "no event fires for the state a parsed element starts in" |
| Every change is queued and fired, not gathered up | events.html: "changes before the next frame are gathered up", and two more |
| The reported state is "in a dormant subtree", not "is dormant" | events.html: "in a section that turns off, only elements whose own state changed get the event; a capturing ancestor sees each one" |
| The event bubbles | events.html: "dormantchange is a ToggleEvent that does not bubble and is not cancelable", "in a section that turns off, …", and eight more |
| The event is cancelable | events.html: "dormantchange is a ToggleEvent that does not bubble and is not cancelable" |
| Events fire in the order the elements were first seen, not tree order | events.html: "events fire in tree order, whatever the order of insertion or of the changes" |
| Reported dormancy is never forgotten when the attribute is removed | events.html: "adding the attribute fires nothing; changing what it names does" |
| Reported dormancy is forgotten when the element leaves the document | events.html: "a moved element keeps its reported state, and every kind of change is reported" |
| Removing the attribute from a dormant element reports that it turned on | events.html: "removing the attribute from a dormant element fires nothing" |
| Setting `ondormantchange` again adds a second listener | events.html: "the ondormantchange handler gets the event, and can be replaced and removed" |
| † Focus moves first, then the event fires | events.html: "dormantchange fires before focus moves to the controlling element" |
| † The report waits for the next frame's animation frame callbacks | events.html: "a change made in an animation frame callback is reported in the same rendering update", "dormantchange fires in the rendering update: …", and two more |
| † Every element's state is worked out before any event fires | events.html: "a change made by a dormantchange listener is reported: in the same update for a later element, in the next for an earlier one" |
| A section's controls are reset when it becomes dormant (#alt-values) | forms.html: "a section turned off and on again keeps every value, and submits them only while it is on", "dormant form controls are barred from constraint validation, and keep their values"; user-input.html: "what the user typed is kept while the section is dormant, and comes back" |
| The first legend of a dormant fieldset is left out, and a control in it counts as outside (#alt-legend) | conditions.html: "a fieldset whose controlling checkbox is in its own legend never turns on"; forms.html: "form controls in a dormant subtree are disabled, including in the first legend, without the disabled attribute", "dormant form controls are not submitted" |
| A value condition waits for `change` (#alt-typing) | user-input.html: "typing in the controlling field turns the dependent element on at the first character, and off when it is emptied", "a number field with input it can't parse is off until it holds a number" |
| A number control with input it can't parse counts as on (the open issue's other answer) | user-input.html: "a number field with input it can't parse is off until it holds a number" |

The polyfill as it is counts as three more: it reports from an animation frame callback that runs before later
callbacks, it moves focus before the event, and it keeps the reported state when the attribute is removed and added
again in one task; "dormantchange fires in the rendering update: …", "dormantchange fires before focus moves to the
controlling element", and "removing the attribute and adding it again before the next frame fires nothing" catch
those.

## Ambiguities and possible problems in the spec

Listed for the editor; the spec is unchanged.

1. **A disabled option.** "is on" step 3 checks only the control, which for an option is its select, so a selected
   option with its own `disabled` attribute, or in a disabled optgroup, is on. The tests follow the text. If the intent
   was that a disabled option is off, step 3 should name the option too.
2. **Options in a dormant select and `:disabled`.** #patch-disabled changes only form controls and fieldsets.

   HTML defines an option's disabled state by its own attribute and its optgroup, so an option in a dormant select
   shouldn't match `:disabled`; but stock Chromium already matches `:disabled` on options of a disabled select, so a
   native implementation would likely do the same for a dormant one. Not tested; the spec could say.
3. **Non-HTML elements.** The attribute "may be specified on any HTML element", but "is dormant" step 1 only asks
   whether the element has an `enabledby` attribute. Whether an SVG or MathML element with the attribute is dormant
   (and hidden) isn't said. Not tested.
4. **"Always current" and when.** #dormant-elements says dormancy is worked out on demand, so the tests check it
   synchronously after each change.

   `formDisabledCallback`, though, is queued when a disabled state changes, and a derived state has no moment of
   change; forms.html "formDisabledCallback is called when a form-associated custom element enters and leaves a
   dormant subtree" checks the callback a task after the change. The spec could say when the callback is queued.
5. **Focus and options.** A field controlled by an option loses focus to the focus fixup rule, because an option isn't
   a focusable area. Focusing the option's select (the control the user just changed) may be the intent, as step 2 of
   "is on" already maps an option to its select. The tests follow the text.
6. **"For each doc of docs."** The focus step runs for every document being rendered. The tests check a same-origin
   frame (EB-45); whether a frame that isn't rendered, or is throttled, runs the step isn't said, and isn't tested.
7. **Shadow trees.**

   "in a dormant subtree" uses DOM ancestors, so a control in a dormant host's own shadow tree is hidden but not
   disabled (and is submitted if it is a form-associated control of a form in that tree), while the focus step uses
   shadow-including ancestors.

   The open issue mentions only slotted controls; the host's own shadow tree is the same question. The tests follow
   the text: a checked checkbox in a dormant host's shadow tree stays on.
8. **Element reflection and "the same tree".** The authoring requirement says the ID names "an element in the same
   tree", while `enabledByElement` can name an element in a shadow-including ancestor's tree. Both follow from element
   reflection; the authoring sentence could say it applies to the attribute's value.
9. **The range/color note.** "always on" holds only while they are enabled and not in a dormant subtree; the note could
   say "always have a value".
10. **Focus on a non-control in a dormant section shown by author CSS.** A dormant section shown by an author rule
    (#example-show-disabled) keeps its links and `tabindex` elements focusable: only form controls are disabled.

    But the focus step runs in every rendering update, so if the user tabs or clicks to such a link, focus is pulled
    back to the controlling element on the next frame, and the link can never keep focus. The user sees a focusable
    link they can't stay on.

    The spec could limit the step to elements that became dormant since the last update, skip dormant elements that
    are rendered, or say that this is intended. Not tested.
11. **Which elements the report step visits.** "each element in doc that has an enabledby attribute, in tree order":
    an element in a shadow tree is connected but isn't in the document tree, and tree order doesn't cross shadow
    roots. Whether such elements get the event, and in what order (shadow-including tree order?), isn't said. Not
    tested.
12. **A listener that changes the list.** The step works out each element's state when it reaches it (tested), but
    doesn't say whether the list of elements is collected before the first event. A listener can remove a later
    element or its attribute, or give the attribute to an element the step hasn't reached. Not tested.
13. **An element that leaves the document.** Reported dormancy is set to null only when the attribute is removed, so
    an element that is taken out while enabled, and put back two frames later while its checkbox is unchecked, gets
    "enabled" to "dormant" at the first update after it is back.

    The note says no event fires for the state an element starts in when it is "inserted", which reads the other way
    for an element inserted a second time. The tests check only a move within one task, where the element never misses
    a rendering update.
14. **"Before the step added by" #focus.** The tests read it as just before, so after animation frame callbacks (and
    resize observers) and before focus moves; they check "after animation frame callbacks" and "before focus moves".

    If any earlier point in the rendering update was meant, the first of those is too strict. One result of the order:
    a `dormantchange` listener that turns the section back on keeps focus where it was, because the focus step then
    finds nothing dormant. Not tested.
15. **`ondormantchange` on documents and windows.** The IDL attribute is on `GlobalEventHandlers`, so `Document`
    and `Window` have it (tested), but the event doesn't bubble, so a handler there is never called. That matches
    other non-bubbling events in the mixin. The content attribute is "on all HTML elements", so not on SVG or MathML
    elements, which have the IDL attribute.
16. **A "may" in a non-normative section.** #alt-missing-id says user agents may report an unmatched ID in the
    console. It is the only requirement-like sentence in "Alternate proposals"; if it is meant, it could move to
    #dormant-elements.
